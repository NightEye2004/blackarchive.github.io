"""Hero crops from the Lilaac illustration (ImageFrame 50, 2000x2000).

All crops are taken from the existing 4x4 composite in imageframe_raw; nothing
is generated or retouched.
"""
from pathlib import Path
from PIL import Image

SRC = Path(r"D:\Minecraft\BlackArchive-Website\research\imageframe_raw\map_50.png")
OUT = Path(r"D:\Minecraft\BlackArchive-Website\research\extracted")
OUT.mkdir(parents=True, exist_ok=True)

im = Image.open(SRC)
CROPS = {
    # name: (left, top, right, bottom)
    "map_50_hero_wide.png": (0, 100, 2000, 1225),      # 16:9, head in upper third
    "map_50_hero_tall.png": (460, 40, 1540, 1960),     # 9:16 portrait
    "map_50_portrait.png": (400, 250, 1600, 1850),     # 3:4 card art
    "map_50_face.png": (560, 150, 1360, 950),          # square face detail
}
for name, box in CROPS.items():
    im.crop(box).save(OUT / name)
    print(name, im.crop(box).size)
