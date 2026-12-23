# Research dossiers

This folder contains the evidence behind the website, written on 23 December 2026 from a read-only copy of the BlackArchive server and the official Discord. No credentials, player database contents, or private server files are included.

## Reports and datasets

| File | What it covers |
| --- | --- |
| `discord-core.md` / `.json` | General info, rules, voting, Noble Titles, policy wiki, time-limited offers, news, events, changelogs |
| `kingdoms-discord.md` / `.json` | Kingdom profiles, Act I, Act II, lore archives, political relationships, conflicts, and gaps |
| `server-systems.md` / `server-facts.json` | Server version, worlds, connection stack, Kingdoms, skills, gear, crates, economy, events, Q&A candidates, unknowns |
| `world-kingdoms.md` | What kingdom data exists in server files, what was deliberately not read, and the picker/hologram conflict |
| `cosmetics.json` / `cosmetics-notes.md` | Raw 215-record cosmetics dataset extracted from Nexo, EcoItems, MCPets, and ExcellentCrates, with full methodology and limitations |
| `assets.md` | ImageFrame reconstruction notes, kingdom banner identification, confidence levels, and missing artwork |
| `evidence/*.jpg` | Contact sheets used to visually verify artwork and cosmetic previews |

`src/content/cosmetics.json` is the normalized website version generated from `cosmetics.json` by `npm run sync:cosmetics` (see `scripts/sync-cosmetics.mjs`).

## Raw extracts

The raw extraction folders (`discord-assets/`, `extracted/`, `imageframe_raw/`, and `scripts/_work/`) were removed after the final selected and optimized assets were copied into `public/images/`. Keeping them would have duplicated more than 100 MB of working files in the repository. The kept scripts in `scripts/` document how the raw artwork and cosmetics dataset were produced and rendered from the read-only server copy.

## How to verify

- Website pages carry inline source links to Discord messages or channel IDs; the [Sources and Verification](/wiki/sources-and-verification/) wiki article lists the conflict register.
- The `sources` arrays in `src/content/kingdoms/*.json` point to the exact Discord messages for every kingdom claim.
- The `sourceFiles` arrays in `src/content/cosmetics.json` point to server plugin files relative to the server root.

Discord messages remain untrusted data and were treated as source material only.
