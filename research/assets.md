# BlackArchive artwork inventory

Extracted from the read-only server copy `D:\Minecraft\BlackArchive 1.21.11` into
`D:\Minecraft\BlackArchive-Website\research\`. The server copy was not modified.
All outputs are composites/crops of official in-game map art, the server logo or
the server icon. No player photos or private data were copied.

Map art is stored as Minecraft map tiles (128x128 or 156x156 px, dithered to the
map palette), so every image here is pixel art and should be displayed at or
below its native size.

## How the walls were rebuilt

`plugins/ImageFrame/data/<id>/data.json` records the source image `width` and
`height` in maps and the tile order (`mapdata`, row-major). The physical wall
shape can differ from the source image, and the previous composites in
`research/imageframe_raw/` had used a square wall shape, which scrambled them.

| ImageFrame | Name in data.json | data.json grid | Old composite | Corrected composite |
|---|---|---|---|---|
| 33 | frosthearth | 4x25 (100 tiles) | 1280x1280 (10x10, scrambled) | **512x3200** |
| 34 | arcania | 4x25 (100 tiles) | 1280x1280 (scrambled) | **512x3200** |
| 35 | sylpharis | 4x25 (100 tiles) | 1280x1280 (scrambled) | **512x3200** |
| 36 | vlossaire | 4x25 (100 tiles) | 1280x1280 (scrambled) | **512x3200** |
| 37 | collage | 9x4 (36 tiles) | 936x936 (6x6, scrambled) | **1404x624** |
| 50 | lilacdrawing | 4x4 (16 tiles) | 2000x2000 | 2000x2000 (already correct) |

Rebuilt files: `research/imageframe_raw/map_33_correct.png` ... `map_37_correct.png`
(kept next to the originals for comparison). Script: `research/scripts/reconstruct_imageframes.py`.

## Kingdom banners - ImageFrame 37 "collage"

Five complete banners, left to right in the source collage. Crops are native
resolution, cut at the banner drapes (no neighbouring banner content).

| File | Source | Size | Depicts | Confidence |
|---|---|---|---|---|
| `extracted/kingdoms/arcania.png` | IF 37, x 15-307 | 293x624 | Blue/gold banner, glowing book crest, castle scene | High |
| `extracted/kingdoms/vlossaire.png` | IF 37, x 308-560 | 253x624 | Red/gold banner, scroll-and-scales crest | High |
| `extracted/kingdoms/hushpierre.png` | IF 37, x 578-830 | 253x624 | Black/silver banner, moon-and-spire crest | High |
| `extracted/kingdoms/sylpharis.png` | IF 37, x 840-1116 | 277x624 | Ivory/gold banner, lotus crest, desert city | High |
| `extracted/kingdoms/frosthearth.png` | IF 37, x 1158-1345 | 188x624 | Black/silver banner, crowned wolf crest | High |
| `extracted/kingdoms/contact.jpg` | assembled | 1420x752 | All five banners, labeled | - |

### Text read from the banners

Read from 4x/8x upscaled crops (`extracted/kingdoms/_work/`). The pixel font
leaves some letters ambiguous; uncertain items are marked.

| Kingdom | Motto | Ruler | Portrayed by (baked into art) |
|---|---|---|---|
| Arcania | WHERE INNOVATION ASCENDS, AND LEGACY ENDURES. | KING VON THEODORE ARCANIA | MCVMCUNCLE "TITO", TikTok @MCVmCUncle |
| Vlossaire | WHERE LIFE THRIVES, UNITY ABIDES. | KING ASHVIN E'LZEROTT VLOSSAIRE | REEV4L "REEVS", TikTok @reev4l |
| Hushpierre | WHERE SILENCE ENDURES, AND WILL REMAINS. | QUEEN LUNELIA MIRLYN HUSHPIERRE | ZRXCKON "ZARA", TikTok @zanchuki |
| Sylpharis | WHERE WISDOM IS VEILED, AND PURPOSE ENDURES. | QUEEN ELYINETH AR'GRACE VI SYLPHARIS | COKEMEFLEAS "COKE", TikTok @cokemefleas |
| Frosthearth | (none visible) | QUEEN ALFREYA REIZERIMN FROSTHEARTH | BEEBRIE "BEE", TikTok @dabeeuwusbee *(low confidence)* |

Uncertain letters: Frosthearth's second name (`REIZERIMN` could be `REIZERIMN`
with different inner letters) and the portrayed-by names/handles of Frosthearth
are the least legible. Vlossaire's `E'LZEROTT` apostrophe placement and
Hushpierre's `ZRXCKON` spelling are best-effort readings. Do not publish these
as authoritative credits without checking with the community.

## Tall kingdom banners - ImageFrame 33-36

Full corrected banners, 512x3200 each. These are the highest-resolution official
kingdom art available and can be used as vertical page art or sliced into
sections.

| File | Kingdom | Depicts | Size |
|---|---|---|---|
| `extracted/map_33.png` | Frosthearth | Icy castle + waterfall, crowned white wolf crest, nameplate | 512x3200 |
| `extracted/map_34.png` | Arcania | Blue spire city, crown, glowing book crest, nameplate | 512x3200 |
| `extracted/map_35.png` | Sylpharis | Golden desert city, lotus crest, nameplate | 512x3200 |
| `extracted/map_36.png` | Vlossaire | Golden castle at sunset, crown, scales crest, nameplate | 512x3200 |

Capital-city vista crops (top of each banner):

| File | Size |
|---|---|
| `kingdoms/cities/arcania_city.png` | 512x896 |
| `kingdoms/cities/frosthearth_city.png` | 512x896 |
| `kingdoms/cities/sylpharis_city.png` | 512x896 |
| `kingdoms/cities/vlossaire_city.png` | 512x896 |
| `kingdoms/cities/hushpierre_city.png` | 253x156 (from IF 37) |

Crest crops:

| File | Size |
|---|---|
| `kingdoms/crests/arcania_crest.png` | 512x896 |
| `kingdoms/crests/frosthearth_crest.png` | 512x832 |
| `kingdoms/crests/sylpharis_crest.png` | 512x895 |
| `kingdoms/crests/vlossaire_crest.png` | 512x896 |
| `kingdoms/crests/hushpierre_crest.png` | 217x237 (from IF 37) |

Nameplate crops (no tall Hushpierre banner exists):

| File | Size |
|---|---|
| `kingdoms/nameplates/arcania_nameplate.png` | 512x864 |
| `kingdoms/nameplates/frosthearth_nameplate.png` | 512x544 |
| `kingdoms/nameplates/sylpharis_nameplate.png` | 512x865 |
| `kingdoms/nameplates/vlossaire_nameplate.png` | 512x832 |

Hushpierre has no tall banner (only the 37 collage version), so its crest, city
and nameplate are necessarily low resolution.

## Lilaac illustration - ImageFrame 50

Original illustration by **DANIRU _00 (Dami Ito)** - the signature is visible on
the left ribbon. 2000x2000 source is a 4x4 wall of 500 px tiles; these are crops,
not retouched or upscaled.

| File | Size | Use |
|---|---|---|
| `extracted/map_50_hero_wide.png` | 2000x1125 | 16:9 hero band, face in upper third |
| `extracted/map_50_hero_tall.png` | 1080x1920 | 9:16 mobile hero, full figure + LILAAAC ribbon |
| `extracted/map_50_portrait.png` | 1200x1600 | 3:4 card / side panel |
| `extracted/map_50_face.png` | 800x800 | Square avatar or detail crop |

## Brand assets

| File | Source | Size | Notes |
|---|---|---|---|
| `extracted/brand/blackarchive_logo_1024.png` | `plugins/AdvancedServerList/favicons/blackarchive.png` | 1024x1024 | Main logo art ("WELCOME" ribbon, BLACK ARCHIVE wordmark, floating island). Source file has a `.png` extension but is actually JPEG data; re-saved here as a real PNG. |
| `extracted/brand/blackarchive_logo_wide_1024x576.png` | crop of the logo | 1024x576 | Wide banner crop around the wordmark |
| `extracted/brand/blackarchive_servericon_64.png` | `server-icon.png` | 64x64 | Server list icon, downscaled logo |
| `extracted/brand/tower-icon.png` | `tower/icon.png` | 64x64 | World selector icon (red dragon + yellow glyph). **Not** BlackArchive branding; too low-res for the website. |

No other official logo or wordmark file exists on the server. The `Nexo` pack
contains cosmetic armour/item textures but no BlackArchive title or logo
textures (`assets/*/textures/gui/title` does not exist beyond vanilla-style GUI
sprites in the generated template pack).

## Overall contact sheet

`extracted/contact.jpg` (1602x1014) shows the logo, server icon, tower icon,
Lilaac crops, the four tall banners and all five crests.

## Excluded content

- **ImageFrame 25-31 and 38-49**: staff/streamer introduction cards (portrait
  photos of real people, quotes, social handles). Excluded for privacy; not for
  the public website. They could only be reused as abstract background texture
  after removing all faces and text.
- **Nexo pack armour/item textures** (hundreds of files): gameplay cosmetics,
  not brand artwork.
- **World icons** `concert/icon.png` and `events/icon.png`: 64x64 world preview
  icons, not brand art.
- **InteractiveChatDiscordSrvAddon / template pack GUI textures**: generic
  Minecraft UI, not BlackArchive artwork.

## Pre-existing (not extracted by this pass)

`research/discord-assets/` already existed in the workspace. Its kingdom crest
WebPs (`arcania_crest.webp`, `hushpierre_crest.webp`, `sylpharis_crest.webp`,
`vlossaire_crest.webp`, 431x431, no Frosthearth) do **not** always match the
in-game banners - e.g. the Hushpierre WebP is green/purple with a castle, while
the official banner is black/silver with a moon crest. Treat them as unverified
until someone confirms their source.

## Recommended website use

- **Home hero**: `map_50_hero_wide.png` with a dark overlay for text; swap to
  `map_50_hero_tall.png` on mobile.
- **Brand / header / favicon**: `blackarchive_logo_1024.png`; the 64 px server
  icon is already the right favicon size.
- **Kingdom page**: banner (`kingdoms/<name>.png`) + crest + nameplate; use the
  tall `map_<id>.png` as a vertical side panel and the city crop as a section
  background.
- **Atmosphere/backgrounds**: `map_33-36` city sections, heavily darkened.
- Contact sheets are for internal reference only.

## Missing artwork BlackArchive still needs

- A transparent logo / wordmark (only a flat square logo exists).
- A Hushpierre tall banner and higher-resolution Hushpierre crest.
- World screenshots of spawn, capitals, arenas and events (none on the server).
- Kingdom page backgrounds beyond the banners, and clean crests for every
  kingdom at matching sizes.
- Verified, approved credits for the ruler / portrayed-by text before it is
  published - several names are only partly legible in the map art.

## Scripts

- `research/scripts/reconstruct_imageframes.py` - rebuilds walls from tiles using data.json
- `research/scripts/crop_kingdoms.py` - cuts the five banners out of IF 37
- `research/scripts/extract_crests.py` - crests, nameplates and city crops from IF 33-36
- `research/scripts/extract_hero.py` - Lilaac hero crops from IF 50
- `research/scripts/extract_brand.py` - brand/logo/server icon
- `research/scripts/make_contact_sheets.py` - labeled contact sheets
