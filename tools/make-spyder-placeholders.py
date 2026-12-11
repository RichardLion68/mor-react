#!/usr/bin/env python3
"""Placeholder art for the Spyder (household member av57): public/Pics/Av57/.

Draws a plain hooded-silhouette card for every picture the game asks for on its ordinary (non-sexual) screens: the 310x520
character portraits (inter_*, inspect*, combat, ...), the education pictures, and a few wide story pictures.
Each card carries its own file name so you can see which picture is being shown. Real art dropped into the folder with
the same file names replaces them (the script never overwrites a file that is not one of its own placeholders; use --force to).

Usage:  python3 tools/make-spyder-placeholders.py [--force]
Needs Pillow (pip install pillow).
"""
import os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "Pics", "Av57")
SRC = os.path.join(ROOT, "public", "Pics", "Av56")  # same file names as another unique character (sizes are copied from it)
MARK = "placeholder-spyder"  # stored in the PNG/JPEG comment so the script knows its own files

WIDE = ["arenabad", "arenaok", "badend", "dine", "gym", "happy", "happyend", "normalacro", "normaldancing",
        "normalend", "normalstudy", "mem1", "mar", "mission", "refuse", "pleading"]


def font(size):
    for p in ("/System/Library/Fonts/Helvetica.ttc", "/System/Library/Fonts/Supplemental/Arial.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "C:/Windows/Fonts/arialbd.ttf"):
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            pass
    return ImageFont.load_default()


def silhouette(d, cx, top, h, color):
    """A hooded figure: head, hood, shoulders and coat, scaled to height h."""
    u = h / 100.0
    d.ellipse([cx - 13 * u, top, cx + 13 * u, top + 28 * u], fill=color)  # head / hood
    d.polygon([(cx - 15 * u, top + 22 * u), (cx + 15 * u, top + 22 * u), (cx + 34 * u, top + 40 * u),
               (cx + 38 * u, top + h), (cx - 38 * u, top + h), (cx - 34 * u, top + 40 * u)], fill=color)  # shoulders + coat
    # a thin lighter hood edge so it reads as a face-in-shadow
    d.ellipse([cx - 8 * u, top + 7 * u, cx + 8 * u, top + 22 * u], fill=(48, 40, 64, 255) if len(color) == 4 else (36, 28, 48))


def card(w, h, label, transparent):
    S = 2  # draw at 2x, shrink for smooth edges
    W, H = w * S, h * S
    if transparent:
        im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([4 * S, 4 * S, W - 4 * S, H - 4 * S], radius=14 * S, fill=(62, 48, 84, 200),
                            outline=(160, 130, 200, 255), width=2 * S)
        fig = (28, 20, 40, 255)
    else:
        im = Image.new("RGB", (W, H), (62, 48, 84))
        d = ImageDraw.Draw(im)
        for y in range(H):  # soft vertical gradient
            k = y / H
            d.line([(0, y), (W, y)], fill=(int(70 - 30 * k), int(54 - 26 * k), int(92 - 34 * k)))
        fig = (22, 16, 32)
    fh = h * 0.6 * S
    if w >= 600:  # wide scene: figure on the left third, text on the right
        silhouette(d, W * 0.27, H * 0.14, H * 0.8, fig)
        tx = W * 0.5
        f1, f2 = font(30 * S), font(15 * S)
        d.text((tx, H * 0.36), "THE SPYDER", font=f1, fill=(230, 215, 250))
        d.text((tx, H * 0.36 + 42 * S), "placeholder art", font=f2, fill=(190, 170, 215))
        d.text((tx, H * 0.36 + 66 * S), label, font=f2, fill=(150, 130, 180))
    else:
        small = w < 200
        silhouette(d, W / 2, H * (0.12 if small else 0.17), fh * (0.95 if small else 1), fig)
        if small:  # thumbnails: no room for text
            return im.resize((w, h), Image.LANCZOS)
        f1 = font(max(12, w // 14) * S)
        f2 = font(max(9, w // 22) * S)
        for i, (txt, f, col) in enumerate((("THE SPYDER", f1, (240, 228, 255)), ("placeholder art", f2, (200, 182, 225)),
                                           (label, f2, (160, 140, 190)))):
            tw = d.textlength(txt, font=f)
            d.text(((W - tw) / 2, H * (0.76 if h < 400 else 0.82) + i * (f1.size * 1.3)), txt, font=f, fill=col)
    return im.resize((w, h), Image.LANCZOS)


def main():
    force = "--force" in sys.argv
    os.makedirs(OUT, exist_ok=True)
    made = kept = 0
    for name in sorted(os.listdir(SRC)):
        stem, ext = os.path.splitext(name)
        try:
            w, h = Image.open(os.path.join(SRC, name)).size
        except Exception:
            continue
        ok = (ext == ".png" and (w, h) in ((310, 520), (250, 300), (75, 90), (150, 140))) or (ext == ".jpg" and stem in WIDE)
        if not ok:
            continue
        dest = os.path.join(OUT, name)
        if os.path.exists(dest) and not force:
            with Image.open(dest) as ex:
                if MARK not in str(ex.info.get("comment", b"")) and MARK not in str(ex.info.get("Comment", "")) \
                        and MARK not in " ".join(str(v) for v in ex.info.values()):
                    kept += 1  # somebody's own art: leave it
                    continue
        im = card(w, h, stem, ext == ".png")
        if ext == ".png":
            from PIL.PngImagePlugin import PngInfo
            meta = PngInfo(); meta.add_text("Comment", MARK)
            im.save(dest, pnginfo=meta)
        else:
            im.save(dest, quality=88, comment=MARK.encode())
        made += 1
    print(f"{made} placeholder pictures written to {OUT} ({kept} existing pictures left alone)")


if __name__ == "__main__":
    main()
