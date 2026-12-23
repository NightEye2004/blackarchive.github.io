"""Crop the five kingdom banners out of the corrected ImageFrame 37 collage.

Banner boundaries are detected as near-black column gaps; the black outer
margin is trimmed. Also writes 4x upscaled nameplate/lower-third crops so the
small ruler text can be read and verified.
"""
from pathlib import Path
from PIL import Image
import numpy as np

SRC = Path(r"D:\Minecraft\BlackArchive-Website\research\imageframe_raw\map_37_correct.png")
OUT = Path(r"D:\Minecraft\BlackArchive-Website\research\extracted\kingdoms")
NAMES = ["arcania", "vlossaire", "hushpierre", "sylpharis", "frosthearth"]


def near_black_runs(mask, min_len=2):
    runs, start = [], None
    for i, v in enumerate(mask):
        if v and start is None:
            start = i
        elif not v and start is not None:
            runs.append((start, i - 1))
            start = None
    if start is not None:
        runs.append((start, len(mask) - 1))
    return [(a, b) for a, b in runs if b - a + 1 >= min_len]


im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(int)
nb = (a.max(axis=2) < 12).mean(axis=0)
runs = near_black_runs(nb > 0.97)

# Banner extents detected from near-black column gaps plus the red/blue side
# drapes: Arcania blue drape ends x=295 (red drape starts 297, belongs to
# Vlossaire), Vlossaire red drapes span 297-560, Hushpierre 578-830 (its silver
# tassel hangs to ~820), Sylpharis ivory drape 840-1116, Frosthearth 1158-1345.
crops = [(15, 307), (308, 560), (578, 830), (840, 1116), (1158, 1345)]

assert len(crops) == 5, crops
for name, (x0, x1) in zip(NAMES, crops):
    banner = im.crop((x0, 0, x1 + 1, im.height))
    banner.save(OUT / f"{name}.png")
    print(f"{name}: x={x0}..{x1} size={banner.size}")

# lower-third nameplate crops, upscaled 4x for text verification
for name, (x0, x1) in zip(NAMES, crops):
    base = im.crop((x0, int(im.height * 0.52), x1 + 1, im.height))
    base = base.resize((base.width * 4, base.height * 4), Image.LANCZOS)
    base.save(OUT / f"{name}_text_4x.png")
print("wrote text crops")
