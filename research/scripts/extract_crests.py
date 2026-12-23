"""Extract crest and nameplate crops from the corrected tall kingdom banners.

The four tall banners (ImageFrame 33-36) share a template but the emblems sit
at slightly different heights, so each range was measured visually on a 10%
grid (see tall_grid_sheet.png). Hushpierre has no tall banner; its crest comes
from the 37 collage crop.
"""
from pathlib import Path
from PIL import Image

RAW = Path(r"D:\Minecraft\BlackArchive-Website\research\imageframe_raw")
OUT = Path(r"D:\Minecraft\BlackArchive-Website\research\extracted")
CRESTS = OUT / "kingdoms" / "crests"
PLATES = OUT / "kingdoms" / "nameplates"
CRESTS.mkdir(parents=True, exist_ok=True)
PLATES.mkdir(parents=True, exist_ok=True)

# name -> (imageframe index, crest top%, crest bottom%, nameplate top%, nameplate bottom%)
TALL = {
    "frosthearth": (33, 0.56, 0.82, 0.81, 0.98),
    "arcania": (34, 0.33, 0.61, 0.61, 0.88),
    "sylpharis": (35, 0.30, 0.58, 0.57, 0.84),
    "vlossaire": (36, 0.32, 0.60, 0.59, 0.85),
}

CITIES = OUT / "kingdoms" / "cities"
CITIES.mkdir(parents=True, exist_ok=True)

for name, (idx, c0, c1, p0, p1) in TALL.items():
    im = Image.open(RAW / f"map_{idx}_correct.png")
    w, h = im.size
    crest = im.crop((0, int(h * c0), w, int(h * c1)))
    crest.save(CRESTS / f"{name}_crest.png")
    plate = im.crop((0, int(h * p0), w, int(h * p1)))
    plate.save(PLATES / f"{name}_nameplate.png")
    city = im.crop((0, int(h * 0.05), w, int(h * 0.33)))
    city.save(CITIES / f"{name}_city.png")
    print(name, "crest", crest.size, "nameplate", plate.size, "city", city.size)

# Hushpierre crest from the 37 collage crop (no tall banner exists)
hush = Image.open(OUT / "kingdoms" / "hushpierre.png")
w, h = hush.size
crest = hush.crop((int(w * 0.08), int(h * 0.30), int(w * 0.94), int(h * 0.68)))
crest.save(CRESTS / "hushpierre_crest.png")
print("hushpierre crest", crest.size)
city = hush.crop((0, int(h * 0.03), w, int(h * 0.28)))
city.save(CITIES / "hushpierre_city.png")
print("hushpierre city", city.size)
