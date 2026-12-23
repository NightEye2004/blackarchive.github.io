# World & Kingdoms - what the server data actually says

**Source root:** `D:\Minecraft\BlackArchive 1.21.11` (read-only)
**Companion files:** `server-systems.md`, `server-facts.json`

## Where kingdom data lives

| Source | What it contains | Usable for the website? |
| --- | --- | --- |
| `plugins/Kingdoms/data/data.mv.db` | H2 database (likely historized kingdom/player data) | **Not opened.** Database contents are private and could contain player data. |
| `plugins/Kingdoms/config.yml` (database section) | Live MySQL connection settings (credentials omitted) | No - sensitive. |
| `plugins/Kingdoms/logs/*.log` | Daily activity logs with player names (joins, leaves, admin actions) | No - personal data. Not reproduced. |
| `plugins/Kingdoms/maps/*.yml` | Web-map display config, not kingdom data | Yes for map feature notes only. |
| `plugins/DeluxeMenus/gui_menus/kingdom_pick.yml` | Public kingdom picker with names and lore | Yes - best public lore source. |
| `plugins/DecentHolograms/holograms/king1.yml`, `welcome.yml` | Public in-world lore text | Yes. |
| LuckPerms groups (`arcania`, `frostheart`, `hushpierre`, `sylpharis`, `vlossaire`) | Permission-group identities | Group names only; no member lists read. |
| `plugins/Skript/scripts/KingdomBadge.sk` | Maps kingdom tags to badge glyphs | Yes. |
| `research/discord-assets/kingdoms/` and `research/extracted/kingdoms/` (website repo) | Crest and banner artwork | Yes - already collected. |

## Verified kingdom roster

Four kingdoms are offered in the in-game picker (`kingdom_pick.yml`):

- **Sylpharis** - eastern continent; deserts, badlands, volcanic fields, canyons; secrecy, knowledge, intrigue. Badge `ꑻ`.
- **Arcania** - southern continent; volcanic ridges, obsidian fields, canyons, cave systems; innovation and ambition. Badge `ꑸ`.
- **Frosthearth** - western mountains; snow, ice, granite; strength, resilience, discipline. Its lore says it occupies the former lands of Hushpierre. Badge `ζ`.
- **Vlossaire** - northern continent; forests, river valleys, sacred groves; tradition and mysticism. Badge `ꑹ`.

**Hushpierre** is a legacy name: it appears in the older `king1.yml` lore hologram, in the LuckPerms groups, and in the badge script (`ꑺ`), and its crest exists in `research/discord-assets/kingdoms/hushpierre_crest.webp`. It is not an option in the current picker. This is consistent with Frosthearth having replaced it, but the exact history is not written down in the server files.

## What is NOT published

- No kingdom owners/rulers, member counts, bank, resource points, claims, level or war points are published here. They are only in the database and in game; the files do not expose them safely.
- Player handles in the lore menus ("portrayed by", "royal advisor") are intentionally omitted from the reports.
- No kingdom statistics were extracted from the H2 database. Reading it would risk copying player data and it has not been verified as the live data source (the config points at MySQL).

## Known discrepancies to resolve with the server team

1. `king1.yml` says players are **randomly assigned** to a kingdom and that the choice is permanent; `welcome.yml` and the picker menu present a **manual choice** via `/kingdoms`. Both texts exist.
2. `king1.yml` lists **Hushpierre**; the picker lists **Frosthearth**.
3. The LuckPerms group is spelled `frostheart`, the kingdom display is `Frosthearth`.

## Recommendation for the website

Use the four picker kingdoms as the public roster, add Hushpierre only as a "legacy/history" entry, use the crest/banner assets already extracted in the website research folder, and do **not** publish rulers, member counts or economy figures until the server team supplies verified current data.
