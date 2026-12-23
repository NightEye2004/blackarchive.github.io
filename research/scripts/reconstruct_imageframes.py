"""Rebuild ImageFrame map walls from their individual map tiles.

Tile order in data.json mapdata is row-major for the *source* image, using the
width/height recorded there -- not the physical wall shape. Rebuilding with the
metadata dimensions restores the original artwork.

Usage: python reconstruct_imageframes.py
Reads the read-only server copy, writes only into the website research folder.
"""
from pathlib import Path
from PIL import Image
import json

SERVER = Path(r"D:\Minecraft\BlackArchive 1.21.11\plugins\ImageFrame\data")
OUT = Path(r"D:\Minecraft\BlackArchive-Website\research\imageframe_raw")

# index -> output filename; dimensions come from each data.json
JOBS = {
    33: "map_33_correct.png",
    34: "map_34_correct.png",
    35: "map_35_correct.png",
    36: "map_36_correct.png",
    37: "map_37_correct.png",
}


def rebuild(index: int, out_name: str) -> None:
    meta = json.loads((SERVER / str(index) / "data.json").read_text(encoding="utf-8"))
    cols, rows = meta["width"], meta["height"]
    entries = meta["mapdata"]
    assert len(entries) == cols * rows, (index, len(entries), cols, rows)

    first = Image.open(SERVER / str(index) / entries[0]["image"])
    tw, th = first.size
    canvas = Image.new("RGBA", (cols * tw, rows * th), (0, 0, 0, 0))

    for i, entry in enumerate(entries):
        tile = Image.open(SERVER / str(index) / entry["image"]).convert("RGBA")
        if tile.size != (tw, th):
            tile = tile.resize((tw, th), Image.NEAREST)
        x = (i % cols) * tw
        y = (i // cols) * th
        canvas.paste(tile, (x, y))

    target = OUT / out_name
    canvas.save(target)
    print(f"map {index}: {cols}x{rows} tiles of {tw}x{th} -> {canvas.size}  {target.name}")


if __name__ == "__main__":
    for idx, name in JOBS.items():
        rebuild(idx, name)
