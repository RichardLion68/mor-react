# -*- coding: utf-8 -*-
"""
Spy Network + Spymaster skill class - installer for Masters of Raana / Slavemasters of Haalu (SugarCube, 0.8.5.x)

Adds to your game:
  * the SPY NETWORK (Household Overview > page 2 > "spy network"): appoint a Spy Chief (NPC Titles menu), put spies on
    taverns, the Docks, the Market, the Academy, the Palace and the factions, read reports, tips, warnings, operations and
    leverage, and play the story of the Spyder (a rival spy chief).
  * the SPYMASTER skill class (Character creation > Skill Classes > page 2): 3 tiers, with an Expert trait that boosts the network.
  * optional flavour pictures for reports: put them in Pics/Spy/<place>/1.jpg, 2.jpg, ...

How to use (Python 3.8+ needed, nothing else):
  1. Put this file in your game folder, next to start_game.html (or start_game_mod.html if you use House Wars).
  2. Run:        python Spy_Network_installer.py
     (macOS/Linux: python3 Spy_Network_installer.py)
  3. Open the new file it creates (start_game_spy.html / start_game_mod_spy.html). Your original file is never changed.

Options:
  python Spy_Network_installer.py FILE.html        patch that file instead of searching the folder
  python Spy_Network_installer.py --out NAME.html  name of the new file
  python Spy_Network_installer.py --check          only check that everything can be installed; write nothing
  python Spy_Network_installer.py --art-only NEW.html   after adding or removing pictures in Pics/Spy, refresh the picture list
  python Spy_Network_installer.py --uninstall-info      how to go back (just use your original file)

Always start from a CLEAN start_game.html (or the House Wars output) - never from a file this installer already patched.
The Spyder fight and the cargo ambush reuse the House Wars travel-ambush combat. Without House Wars the rest of the
network works, and those two features are simply not offered.
"""
from __future__ import annotations

import base64
import html
import json
import os
import re
import sys
import zlib

PAYLOAD_B64 = """__PAYLOAD_B64__"""
VERSION = "1.0"
BEGIN = "/* SPY-NETWORK:BEGIN"
END = "/* SPY-NETWORK:END */"
ART_RE = re.compile(r"window\.__SPY_ART_COUNTS = [^;]*;")

payload = json.loads(base64.b64decode("".join(PAYLOAD_B64.split())).decode("utf-8"))


# ------------------------------------------------------------------ helpers
def die(msg: str, code: int = 1):
    print("\nERROR: " + msg)
    sys.exit(code)


PASSAGE_RE = re.compile(
    r'(<tw-passagedata pid="(?P<pid>\d+)" name="(?P<name>[^"]*)" tags="(?P<tags>[^"]*)"(?P<rest>[^>]*)>)(?P<body>.*?)(</tw-passagedata>)',
    re.S,
)


class Doc:
    """The game file: passages by name, user script, user stylesheet."""

    def __init__(self, text: str):
        self.text = text
        self.log: list[str] = []

    def passage(self, name: str):
        for m in PASSAGE_RE.finditer(self.text):
            if html.unescape(m.group("name")) == name:
                return m
        return None

    def get(self, name: str):
        m = self.passage(name)
        return None if m is None else html.unescape(m.group("body"))

    def set(self, name: str, body: str):
        m = self.passage(name)
        assert m is not None
        esc = html.escape(body, quote=True).replace("&#x27;", "&#39;")
        self.text = self.text[: m.start("body")] + esc + self.text[m.end("body") :]

    def next_pid(self) -> int:
        return max(int(m.group("pid")) for m in PASSAGE_RE.finditer(self.text)) + 1

    def add_passage(self, name: str, tags: list[str], body: str, index: int):
        pid = self.next_pid()
        esc = html.escape(body, quote=True).replace("&#x27;", "&#39;")
        pos = f"{150 + (index % 8) * 125},{3200 + (index // 8) * 125}"
        tag = f'<tw-passagedata pid="{pid}" name="{html.escape(name)}" tags="{" ".join(tags)}" position="{pos}" size="100,100">{esc}</tw-passagedata>'
        i = self.text.rindex("</tw-storydata>")
        self.text = self.text[:i] + tag + "\n" + self.text[i:]

    def _block(self, ident: str):
        m = re.search(r'(<(script|style)[^>]*id="%s"[^>]*>)(.*?)(</\2>)' % ident, self.text, re.S)
        if not m:
            die(f"cannot find the {ident} block in the game file - is this a Twine/SugarCube story?")
        return m

    def append_block(self, ident: str, add: str):
        m = self._block(ident)
        self.text = self.text[: m.end(3)] + add + self.text[m.end(3) :]

    def block_text(self, ident: str) -> str:
        return self._block(ident).group(3)

    def replace_block(self, ident: str, new: str):
        m = self._block(ident)
        self.text = self.text[: m.start(3)] + new + self.text[m.end(3) :]


class Patch:
    def __init__(self, passage, what, pattern, repl, *, required=True, count=1, only_if=None, flags=0):
        self.passage, self.what, self.required, self.count, self.only_if = passage, what, required, count, only_if
        self.rx = re.compile(pattern, flags)
        self.repl = repl  # str (may use \1) or callable(match)

    def apply(self, body: str):
        n = len(self.rx.findall(body))
        if n == 0:
            return body, 0
        if isinstance(self.repl, str):
            repl = self.repl
        else:
            repl = self.repl
        return self.rx.sub(repl, body, count=0 if self.count == "all" else self.count), n


def lit(s: str) -> str:
    """Escape a string for use as a regex replacement."""
    return s.replace("\\", "\\\\")


SP = r"[ \t]*\r?\n?[ \t]*"  # optional whitespace/newline

# Every change to the game's own passages. Each is small: it adds a line or wraps a block, and calls <<spyui "...">> (see spy-network.js).
PATCHES = [
    # ---- Talk > Ask: "About the Spyder" with the Spy Chief
    Patch("Talk", "ask the Spy Chief about the Spyder",
          r'(<<if \$girlid is 45 and \$quest_stacey is 199 and _blockrelic is undefined>>\[\[About relic\|M2Scaving\]\[[^\]]*\]\]<</if>>)',
          lambda m: m.group(1) + '\n<<spyui "TalkLink">>'),
    # ---- the Spyder as a household member: her Background and Hopes and dreams
    Patch("GirlHistory", "the Spyder's background",
          r'(/\* END OF KATERYNA \*/)',
          lambda m: m.group(1) + '\n<<if _girlid is 57>><<spyui "SpyderBackground">><</if>>'),
    Patch("GirlHistory", "the Spyder's hopes and dreams",
          r'(/\* END OF HOPES AND DREAMS \*/)',
          lambda m: '<<if _npc.girlid is 57>><<spyui "SpyderHopes">><</if>>\n' + m.group(1)),
    # ---- Household Overview: spy network on page 2 of the menu
    Patch("EcoList", "page arrows beside the banner",
          r'<div class="paddstory2">\s*<div class="headsign">HOUSEHOLD OVERVIEW</div>\s*</div>\s*<br>',
          lit('<<spyui "EcoHeader">>')),
    Patch("EcoList", "page 2 of the menu: spy network",
          r'(<div class="row">\s*)(<div class="vendorleft">\s*<<if \$action isnot 0>>)',
          lambda m: m.group(1) + '<<if $ecomenu is 2>><<spyui "EcoPage2">><<else>>' + m.group(2)),
    Patch("EcoList", "close the page-1 block",
          r'(<p class="ulvendoriown">power</p><</if>>\s*</div>)',
          lambda m: m.group(1) + "<</if>>"),
    # ---- every morning: surveillance, exposure, reports
    Patch("WeatherTimeEffect2", "daily spy tick",
          r'(<<if \$cashtot gte -999999999999>><<set \$cash\+=\$cashtot>><</if>>)',
          lambda m: m.group(1) + "\n<<run SpyUI.daily()>>"),
    # ---- wages
    Patch("Economy2", "spy wages",
          r'(<<set _caitlinbus=\$inve\.cat\.yield>>\s*<</if>>)',
          lambda m: m.group(1) + "\n<<set _spywages to SpyUI.wages()>><<if _spywages gt 0>><<set $cashtot -= _spywages>><</if>>"),
    # ---- Home news
    Patch("Home", "news box",
          r'(<<if \$newsoff isnot true and _stopfoode isnot true and \$masterhunger gte 1 and _evicting isnot true>>)',
          lambda m: m.group(1) + '\n<<spyui "HomeNews">>'),
    # ---- daily report
    Patch("ShowReport", "daily report block",
          r'(<center><h2>_title</h2></center>\s*<hr>)',
          lambda m: m.group(1) + '\n<<spyui "ReportBlock">>'),
    # ---- journal
    Patch("ChrSheet", "journal entries",
          r'(<div class="journalholder">\s*<<if \$tutorial is 0>>\s*<div class="written">)',
          lambda m: m.group(1) + '\n<<spyui "JournalEntries">>'),
    # ---- NPC titles menu: spy chief
    Patch("AbSlaves3", "spy chief title row",
          r'(/\* QUARTER ENDS \*/)',
          lambda m: m.group(1) + '\n<div class="tex3px"><br></div>\n<<spyui "TitleRow">>'),
    Patch("AbSlaves3", "spy chief title name",
          r'(<<if _title is 13>><<set _titled to "Skulduggerist">><</if>>)',
          lambda m: m.group(1) + '\n<<if _title is 14>><<set _titled to "Spy chief">><</if>>'),
    Patch("MasterChange", "appoint the spy chief",
          r'(<<if \$titlechange is 3>><<set \$qtech to _npc\.tech>><<set \$quarter to _npc\.girlid>><</if>>)',
          lambda m: m.group(1) + "\n<<if $titlechange is 14>><<set $spychief to _npc.girlid>><</if>>"),
    Patch("MasterChange", "revoke the spy chief",
          r'(<<if _npc\.title is 3>><<set \$quarter to 0>><<unset \$qtech>><</if>>)',
          lambda m: m.group(1) + "\n<<if _npc.title is 14>><<set $spychief to 0>><</if>>", count="all"),
    Patch("ClearSlot", "spy chief leaves",
          r'(<<if _npc\.title is 3>><<set \$quarter to 0>><<unset \$qtech>><</if>>)',
          lambda m: m.group(1) + "\n<<if _npc.title is 14>><<set $spychief to 0>><</if>>", count="all"),
    # ---- House Wars travel ambush (the Spyder's trap and cargo ambushes)
    Patch("RaanaTravelAmbushEn", "our ambush opening", r'<<if \$raanaAmbushStealthSuccess is true>>',
          lambda m: '<<if SpyUI.ours()>><<spyui "AmbushIntro">><<elseif $raanaAmbushStealthSuccess is true>>', required=False),
    Patch("RaanaTravelAmbushEn", "the Spyder's guards", r'(<<set _pausemusic to true>>\s*)$',
          lambda m: "<<if SpyUI.hunting()>><<run SpyUI.huntEnemies()>><</if>>\n" + m.group(1), required=False),
    # ---- Spymaster skill class
    Patch("Social", "class defaults", r'\A',
          lambda m: "<<if $back_spy is undefined>><<set $back_spy to 0>><</if>><<if $classpage is undefined>><<set $classpage to 1>><</if>>\n"),
    Patch("Social", "count the class",
          r'(<<if \$back_bus gte 1>><<set _out to false>><<set _nuso\+=1>><</if>>)',
          lambda m: m.group(1) + "\n<<if $back_spy gte 1>><<set _out to false>><<set _nuso+=1>><</if>>"),
    Patch("Social", "page 2 (start)", r'(<div class="socialholder3">)',
          lambda m: m.group(1) + '\n<<spyui "ClassArrows">><<if $classpage gte 2>><<spyui "ClassPage2">><<else>>'),
    Patch("Social", "page 2 (end)", r'(</div>\s*/\* SOCIAL HOLDER 3 ENDS \*/)',
          lambda m: "<</if>>\n" + m.group(1)),
    Patch("Chini", "start with no Spymaster", r'(<<set \$back_bus to 0>>)',
          lambda m: m.group(1) + "\n<<set $back_spy to 0>>", count="all"),
    Patch("Chini", "refund level 1", r'(<<if \$back_bus is 1>><<set _lvl1\+=20>><</if>>)',
          lambda m: m.group(1) + "\n<<if $back_spy is 1>><<set _lvl1+=20>><</if>>"),
    Patch("Chini", "refund level 2", r'(<<if \$back_bus is 2>><<set _lvl2\+=80>><</if>>)',
          lambda m: m.group(1) + "\n<<if $back_spy is 2>><<set _lvl2+=80>><</if>>"),
    Patch("Chini", "refund level 3", r'(<<if \$back_bus is 3>><<set _lvl3\+=200>><</if>>)',
          lambda m: m.group(1) + "\n<<if $back_spy is 3>><<set _lvl3+=200>><</if>>"),
    Patch("Chini", "class bonuses", r'(<<if \$back_slave gte 1>><<set \$kisskill_cr\+=5>>)',
          lambda m: (
              "<<if $back_spy gte 1>><<set $masterstealth_cr+=10>><<set $manipulate_cr+=10>><<set $mastercharm_cr+=5>><<set $cash_cr+=500>><</if>>\n"
              "<<if $back_spy gte 2>><<set $masterstealth_cr+=10>><<set $manipulate_cr+=10>><<set $mastercharm_cr+=5>><<set $masterint_cr+=5>><<set $masterwill_cr+=5>><<set $credit_cr+=400>><<set $cash_cr+=1000>><</if>>\n"
              "<<if $back_spy gte 3>><<set $masterstealth_cr+=15>><<set $manipulate_cr+=20>><<set $mastercharm_cr+=10>><<set $masterint_cr+=10>><<set $masterwill_cr+=10>><<set $credit_cr+=800>><<set $cash_cr+=1500>><</if>>\n"
              + m.group(1))),
    Patch("RanTexts", "class description", r'(<<if _out is true>>\s*While classes are completely optional)',
          lambda m: '<<spyui "ClassText">>\n' + m.group(1)),
    Patch("Bio", "title", r'(<<if \$back_bus gte 3>><<set _title to "Entrepreneur">><</if>>)',
          lambda m: m.group(1) + '\n<<if $back_spy gte 3>><<set _title to "Spymaster">><</if>>'),
    Patch("MCTraits", "trait", r'(<<if \$back_bus gte 3>><<run \$traitsList\.push\(\{name: "Business Competence".*?\}\)>><</if>>)',
          lambda m: m.group(1) + '\n<<if $back_spy gte 3>><<run $traitsList.push({name: "Spymaster", tip: "+10% intel from Spy Network operations,<br> 25% lower chance of exposure<br> and a rating bonus for your Spy Chief."})>><</if>>',
          flags=re.S),
    Patch("Creation4", "intro line", r"(<<else>>\s*You've lived a rather vagrant life)",
          lambda m: ("<<elseif $back_spy gte 3>>\nYou've spent the last years collecting secrets and keeping the people who bring them to you alive. "
                     "It paid well, but you've never had a place where nobody could listen at the door.\n") + m.group(1)),
]


# ------------------------------------------------------------------ picture folders
def art_counts(pics_dir: str) -> dict:
    counts = {}
    for place in payload["folders"]:
        d = os.path.join(pics_dir, "Spy", place)
        n = 0
        while os.path.exists(os.path.join(d, f"{n + 1}.jpg")):
            n += 1
        counts[place] = n
    return counts


def make_folders(pics_dir: str):
    base = os.path.join(pics_dir, "Spy")
    for place in payload["folders"]:
        os.makedirs(os.path.join(base, place), exist_ok=True)
    readme = os.path.join(base, "README.txt")
    if not os.path.exists(readme):
        with open(readme, "w", encoding="utf-8") as f:
            f.write(payload["readme"])


def art_line(counts: dict) -> str:
    return "window.__SPY_ART_COUNTS = " + json.dumps(counts, separators=(",", ":")) + ";"


# ------------------------------------------------------------------ main
def find_input(args) -> str:
    folder = os.path.dirname(os.path.abspath(__file__))
    for a in args:
        if not a.startswith("-") and a.lower().endswith(".html"):
            return a
    for name in ("start_game_mod.html", "start_game.html"):
        p = os.path.join(folder, name)
        if os.path.exists(p):
            return p
    die("no start_game.html found next to this installer. Put the installer in your game folder, or give the file name:\n"
        "    python Spy_Network_installer.py path/to/start_game.html")


def main(argv):
    args = argv[1:]
    if "--uninstall-info" in args:
        print("Nothing to uninstall: the installer never changes your original file. Delete the *_spy.html file and keep playing the original.")
        return
    out_name = None
    if "--out" in args:
        out_name = args[args.index("--out") + 1]
    check = "--check" in args
    art_only = "--art-only" in args
    src = find_input([a for a in args if a != out_name])
    print(f"Spy Network + Spymaster installer {VERSION}")
    print(f"Game file: {src}")
    with open(src, "r", encoding="utf-8") as f:
        text = f.read()
    doc = Doc(text)
    if "<tw-storydata" not in text or 'format="SugarCube"' not in text:
        die("this does not look like a Twine/SugarCube story file.")
    pics_dir = os.path.join(os.path.dirname(os.path.abspath(src)), "Pics")

    # ---- refresh pictures only
    if art_only:
        if BEGIN not in doc.block_text("twine-user-script"):
            die("this file does not have the Spy Network installed yet. Run the installer without --art-only first.")
        counts = art_counts(pics_dir)
        script = doc.block_text("twine-user-script")
        if not ART_RE.search(script):
            die("picture list not found in the script.")
        doc.replace_block("twine-user-script", ART_RE.sub(lambda m: art_line(counts), script, count=1))
        with open(src, "w", encoding="utf-8") as f:
            f.write(doc.text)
        print("Picture list refreshed: " + ", ".join(f"{k} {v}" for k, v in counts.items() if v) if any(counts.values()) else "No pictures found in Pics/Spy yet.")
        return

    if BEGIN in doc.block_text("twine-user-script") or doc.passage("SpyNetwork"):
        die("the Spy Network is already installed in this file. Start again from a clean file (your original start_game.html).")
    has_hw = doc.passage("RaanaTravelAmbushEn") is not None
    print("House Wars detected: the Spyder fight and cargo ambushes will be available." if has_hw else
          "House Wars not detected: the Spyder fight and cargo ambushes are not offered (everything else works).")

    # ---- patches to existing passages
    failed, applied = [], 0
    bodies: dict[str, str] = {}
    for p in PATCHES:
        body = bodies.get(p.passage)
        if body is None:
            body = doc.get(p.passage)
            if body is None:
                if p.required:
                    failed.append(f"{p.passage}: passage not found ({p.what})")
                else:
                    print(f"  skipped  {p.passage}: {p.what} (passage not in this game)")
                continue
        new, n = p.apply(body)
        if n == 0:
            if p.required:
                failed.append(f"{p.passage}: could not find the place for '{p.what}'")
            else:
                print(f"  skipped  {p.passage}: {p.what}")
            continue
        bodies[p.passage] = new
        applied += 1
        print(f"  ok       {p.passage}: {p.what}" + (f" (x{n})" if n > 1 else ""))
    if failed:
        print("\nThe installer could not patch these places (your game may be a different version than 0.8.5.x):")
        for f in failed:
            print("  - " + f)
        die("nothing was written.")
    for name, body in bodies.items():
        doc.set(name, body)

    # ---- new passages, script, stylesheet
    for i, p in enumerate(payload["passages"]):
        doc.add_passage(p["name"], p["tags"], p["text"], i)
    counts = art_counts(pics_dir)
    block = f"\n{BEGIN} v{VERSION} (added by Spy_Network_installer; do not edit) */\n{art_line(counts)}\n{payload['js']}\n{END}\n"
    doc.append_block("twine-user-script", block)
    doc.append_block("twine-user-stylesheet", f"\n/* SPY-NETWORK:BEGIN */\n{payload['css']}\n/* SPY-NETWORK:END */\n")

    if check:
        print(f"\nCheck passed: {applied} patches would apply, {len(payload['passages'])} passages would be added. Nothing written.")
        return
    base, ext = os.path.splitext(src)
    out = out_name or (base + "_spy" + ext)
    if os.path.abspath(out) == os.path.abspath(src):
        die("the output file would overwrite the original. Use --out with another name.")
    with open(out, "w", encoding="utf-8") as f:
        f.write(doc.text)
    make_folders(pics_dir)
    print(f"\nINSTALLATION COMPLETE\n  new file: {out}\n  picture folders: {os.path.join(pics_dir, 'Spy')}")
    print("Open the new file in your browser. Start a new game or load a save: Household Overview > page 2 > spy network.")
    print("Spymaster class: Character creation > Skill Classes > page 2.")
    if any(counts.values()):
        print("Pictures found: " + ", ".join(f"{k} {v}" for k, v in counts.items() if v))
    else:
        print("No report pictures yet. Add them to Pics/Spy/<place>/1.jpg ... then run: python Spy_Network_installer.py --art-only " + os.path.basename(out))


if __name__ == "__main__":
    main(sys.argv)
