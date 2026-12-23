"""Create research/cosmetics_contact_sheet.jpg from the built catalogue."""
import json
import os
from PIL import Image, ImageDraw, ImageFont

SITE = r"D:\Minecraft\BlackArchive-Website"
DATA = os.path.join(SITE, "research", "cosmetics.json")
OUT = os.path.join(SITE, "research", "cosmetics_contact_sheet.jpg")

COLS = 9
CELL_W, CELL_H = 150, 176
THUMB = 128
PAD = 6

BG = (16, 17, 20)
CARD = (28, 30, 36)
TEXT = (220, 222, 228)
MUTED = (150, 150, 160)

FONT_PATH = r"C:\Windows\Fonts\arial.ttf"
FONT_PATH_BOLD = r"C:\Windows\Fonts\arialbd.ttf"


def get_font(size, bold=False):
    for p in ([FONT_PATH_BOLD] if bold else []) + [FONT_PATH]:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            pass
    return ImageFont.load_default()


def main():
    data = json.load(open(DATA, encoding="utf-8"))
    recs = data["cosmetics"]
    rows = (len(recs) + COLS - 1) // COLS
    W = COLS * CELL_W
    H = rows * CELL_H
    sheet = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(sheet)
    f_label = get_font(10)
    f_small = get_font(9)
    for idx, rec in enumerate(recs):
        cx = (idx % COLS) * CELL_W
        cy = (idx // COLS) * CELL_H
        draw.rounded_rectangle([cx + 2, cy + 2, cx + CELL_W - 2, cy + CELL_H - 2], 6, fill=CARD)
        if rec.get("preview"):
            p = os.path.join(SITE, rec["preview"].replace("/", os.sep))
            if os.path.isfile(p):
                img = Image.open(p).convert("RGBA")
                img.thumbnail((THUMB, THUMB))
                ox = cx + (CELL_W - img.width) // 2
                oy = cy + 8 + (THUMB - img.height) // 2
                sheet.paste(img, (ox, oy), img)
            else:
                draw.text((cx + 10, cy + 60), "missing file", font=f_small, fill=MUTED)
        else:
            draw.rectangle([cx + 12, cy + 12, cx + CELL_W - 12, cy + 12 + THUMB - 12], outline=MUTED)
            draw.text((cx + 18, cy + 60), "no preview", font=f_small, fill=MUTED)
        # labels
        slug = rec["slug"]
        label = slug if len(slug) <= 26 else slug[:25] + "\u2026"
        draw.text((cx + 6, cy + CELL_H - 32), label, font=f_label, fill=TEXT)
        cat = rec["category"]
        name = rec["name"]
        if len(name) > 26:
            name = name[:25] + "\u2026"
        draw.text((cx + 6, cy + CELL_H - 19), f"{cat} \u00b7 {name}", font=f_small, fill=MUTED)
    sheet.save(OUT, "JPEG", quality=88, optimize=True)
    print("wrote", OUT, sheet.size)


if __name__ == "__main__":
    main()
