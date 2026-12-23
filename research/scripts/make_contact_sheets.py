"""Build labeled contact sheets and copy the corrected tall banners.

Outputs:
  research/extracted/map_33.png .. map_36.png   full corrected tall banners
  research/extracted/kingdoms/contact.jpg       five kingdom banners, labeled
  research/extracted/contact.jpg                overview of all extracted art
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(r"D:\Minecraft\BlackArchive-Website\research")
RAW = ROOT / "imageframe_raw"
OUT = ROOT / "extracted"
KINGDOMS = OUT / "kingdoms"
BRAND = OUT / "brand"

SERIF = Path(r"C:\Windows\Fonts\georgia.ttf")
SERIF_BOLD = Path(r"C:\Windows\Fonts\georgiab.ttf")


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    path = SERIF_BOLD if bold else SERIF
    if path.exists():
        return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


# --- full corrected tall banners -------------------------------------------------
for idx in (33, 34, 35, 36):
    src = RAW / f"map_{idx}_correct.png"
    dst = OUT / f"map_{idx}.png"
    Image.open(src).save(dst)
    print("wrote", dst.name, Image.open(dst).size)

# --- kingdom contact sheet --------------------------------------------------------
BANNERS = [
    ("ARCANIA", "King Von Theodore Arcania", "arcania.png"),
    ("VLOSSAIRE", "King Ashvin E'Lzerott Vlossaire", "vlossaire.png"),
    ("HUSHPIERRE", "Queen Lunelia Mirlyn Hushpierre", "hushpierre.png"),
    ("SYLPHARIS", "Queen Elyineth Ar'Grace VI Sylpharis", "sylpharis.png"),
    ("FROSTHEARTH", "Queen Alfreya Reizerimn Frosthearth", "frosthearth.png"),
]
GAP = 26
LABEL_H = 76
PAD = 26
ims = [Image.open(KINGDOMS / f).convert("RGB") for _, _, f in BANNERS]
W = sum(i.width for i in ims) + GAP * (len(ims) - 1) + PAD * 2
H = max(i.height for i in ims) + LABEL_H + PAD * 2
sheet = Image.new("RGB", (W, H), (16, 14, 20))
d = ImageDraw.Draw(sheet)
x = PAD
for (title, ruler, _), im in zip(BANNERS, ims):
    sheet.paste(im, (x, PAD))
    d.text((x + im.width // 2, PAD + im.height + 10), title, font=font(24, True),
           fill=(232, 208, 158), anchor="ma")
    d.text((x + im.width // 2, PAD + im.height + 42), ruler, font=font(15),
           fill=(190, 180, 170), anchor="ma")
    x += im.width + GAP
sheet.save(KINGDOMS / "contact.jpg", quality=92)
print("kingdoms contact", sheet.size)

# --- overall contact sheet --------------------------------------------------------
CELL_W, CELL_H, MARGIN = 260, 330, 8
COLS, ROWS = 6, 3
GAPC = 6
grid_w = COLS * CELL_W + (COLS + 1) * GAPC
grid_h = ROWS * CELL_H + (ROWS + 1) * GAPC
overview = Image.new("RGB", (grid_w, grid_h), (16, 14, 20))
od = ImageDraw.Draw(overview)

items = [
    (BRAND / "blackarchive_logo_1024.png", "brand logo 1024", "logo"),
    (BRAND / "blackarchive_servericon_64.png", "server icon 64", "server icon"),
    (BRAND / "tower-icon.png", "tower icon 64", "tower world icon"),
    (OUT / "map_50_face.png", "Lilaac face detail", "map_50_face 800x800"),
    (OUT / "map_50_hero_wide.png", "Lilaac hero wide", "map_50_hero_wide"),
    (OUT / "map_50_hero_tall.png", "Lilaac hero tall", "map_50_hero_tall"),
    (OUT / "map_50_portrait.png", "Lilaac portrait", "map_50_portrait"),
    (OUT / "map_33.png", "Frosthearth banner", "map_33.png"),
    (OUT / "map_34.png", "Arcania banner", "map_34.png"),
    (OUT / "map_35.png", "Sylpharis banner", "map_35.png"),
    (OUT / "map_36.png", "Vlossaire banner", "map_36.png"),
    (KINGDOMS / "crests" / "arcania_crest.png", "Arcania crest", "crests/arcania"),
    (KINGDOMS / "crests" / "vlossaire_crest.png", "Vlossaire crest", "crests/vlossaire"),
    (KINGDOMS / "crests" / "hushpierre_crest.png", "Hushpierre crest", "crests/hushpierre"),
    (KINGDOMS / "crests" / "sylpharis_crest.png", "Sylpharis crest", "crests/sylpharis"),
    (KINGDOMS / "crests" / "frosthearth_crest.png", "Frosthearth crest", "crests/frosthearth"),
]
for n, (path, caption, sub) in enumerate(items):
    r, c = divmod(n, COLS)
    cx = GAPC + c * (CELL_W + GAPC)
    cy = GAPC + r * (CELL_H + GAPC)
    im = Image.open(path).convert("RGB")
    box_w, box_h = CELL_W - 16, CELL_H - 54
    scale = min(box_w / im.width, box_h / im.height)
    im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.LANCZOS)
    overview.paste(im, (cx + (CELL_W - im.width) // 2, cy + 8 + (box_h - im.height) // 2))
    od.text((cx + CELL_W // 2, cy + CELL_H - 36), caption, font=font(15, True),
            fill=(232, 208, 158), anchor="ma")
    od.text((cx + CELL_W // 2, cy + CELL_H - 18), sub, font=font(12),
            fill=(160, 150, 145), anchor="ma")
overview.save(OUT / "contact.jpg", quality=90)
print("overview contact", overview.size)
