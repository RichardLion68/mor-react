# Differential testing: original SugarCube game vs this port

The strongest check we have is rendering **every passage** in both engines from the **same save**, with the same
seeded random numbers, and comparing the resulting DOM. This is how the port reached ~99% identical output on your
three real saves. Everything lives in `tools/`.

## One-time setup (3 terminals)

```bash
# 1. the port
cd react-app && npm run dev                       # http://localhost:5173
# 2. the original game (file:// is blocked in the browser pane, so serve it)
cd .. && python3 -m http.server 8081 --bind 127.0.0.1   # http://localhost:8081/operations.html
# 3. a tiny relay so the two pages can hand data to each other and to the scripts
node react-app/tools/relay.mjs                    # http://127.0.0.1:8082
```

Load the harness data into the relay once (saves are decompressed with `lz-string`):

```bash
node -e '
const LZ=require("lz-string"),fs=require("fs");
for (const f of fs.readdirSync("..").filter(x=>x.endsWith(".save"))) {
  const id=f.match(/(\d{8}-\d{6})/)[1];
  fs.writeFileSync(`/tmp/sv-${id}.json`, LZ.decompressFromBase64(fs.readFileSync("../"+f,"utf8")));
}
const d=JSON.parse(fs.readFileSync("public/passages.json"));
fs.writeFileSync("/tmp/names.json", JSON.stringify(d.passages.map(p=>p.name)));'
curl -s -X POST --data-binary @/tmp/names.json http://127.0.0.1:8082/names
curl -s -X POST --data-binary @tools/diff-harness.js http://127.0.0.1:8082/harness.js
curl -s -X POST --data-binary @/tmp/sv-<id>.json http://127.0.0.1:8082/sv-<id>   # once per save
```

## Run a comparison

In the browser console of **each** page (port and original), run:

```js
eval(await (await fetch('http://127.0.0.1:8082/harness.js')).text());
__bg('port', '<id>')   // in the port tab;  __bg('orig', '<id>') in the original tab
```

Then, when both post `done-<kind>-<id>` to the relay:

```bash
python3 tools/diff-compare.py <id>          # summary: identical / same-failure / DIFFERENT
python3 tools/diff-detail.py PassageName    # token diff for one passage (after __h.get(...) posted s-orig-/s-port-)
```

Interpreting results:

- **identical** - same normalized DOM.
- **both-error** - the passage fails in both engines because it needs context a link normally provides (e.g. `_npc`). Same failure, different error markup.
- **DIFFERENT** - investigate. Known benign ones: `StoryInit` (the original refuses `<<newmeter>>` after start) and the few passages whose output
  depends on random numbers, because the original consumes one extra `Math.random()` per passage load.

## Random-walk bot (port only)

`__fuzz(saveJson, steps, seed)` clicks real links/buttons from a save and reports engine errors with the path that led to them.
Last run: 3 saves x 1500 steps, 56-77 distinct passages each, 0 engine errors.

## Rendered-HTML comparison of one screen

`tools/dom-diff.py orig.html mine.html` compares two `#passages` innerHTML dumps (attribute-order and tooltip-position insensitive).
