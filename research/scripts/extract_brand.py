"""Brand asset extraction.

Sources (read-only server copy):
  server-icon.png                                      64x64   server list icon
  plugins/AdvancedServerList/favicons/blackarchive.png  1024x1024 (JPEG data!)
  tower/icon.png                                       64x64   world icon

The AdvancedServerList "png" is actually JPEG data, so it is re-saved as a
real PNG for website use.
"""
from pathlib import Path
from PIL import Image

SERVER = Path(r"D:\Minecraft\BlackArchive 1.21.11")
OUT = Path(r"D:\Minecraft\BlackArchive-Website\research\extracted\brand")
OUT.mkdir(parents=True, exist_ok=True)

fav = Image.open(SERVER / "plugins/AdvancedServerList/favicons/blackarchive.png").convert("RGB")
print("favicon source:", fav.size, fav.format)
fav.save(OUT / "blackarchive_logo_1024.png")

# wide banner crop around the wordmark (keeps the "BLACK ARCHIVE" lettering)
wide = fav.crop((0, 250, 1024, 826))
wide.save(OUT / "blackarchive_logo_wide_1024x576.png")
print("wide crop:", wide.size)

icon = Image.open(SERVER / "server-icon.png").convert("RGBA")
icon.save(OUT / "blackarchive_servericon_64.png")
print("server icon:", icon.size)

tower = Image.open(SERVER / "tower/icon.png").convert("RGBA")
tower.save(OUT / "tower-icon.png")
print("tower icon:", tower.size)
