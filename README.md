# BlackArchive Website

A complete static website for **BlackArchive**, the Minecraft 1.21.11 fantasy roleplay server. It presents the realm as a living archive: its kingdoms and lore, its gameplay systems, its real cosmetics wardrobe, Noble Titles, voting, rules, and server news.

Built with **Astro 7** and plain CSS/TypeScript. The output is a fully static `dist/` folder designed for GitHub Pages, with no backend, no paid services, and no runtime dependencies beyond static files.

## What is included

| Area | Route | Highlights |
| --- | --- | --- |
| Landing page | `/` | Cinematic hero with original *Lilaac* map-wall artwork, server address and version, feature ledger, featured kingdoms, latest news, voting and Discord calls to action, and a join section with copyable Java/Bedrock addresses |
| Wiki | `/wiki/` | 21 structured articles across 9 categories, live search, category filters, shareable URL parameters, empty states, table of contents, related articles |
| Kingdoms | `/kingdoms/` | Four current realms (Vlossaire, Sylpharis, Arcania, Frosthearth) plus fallen Hushpierre and ancient Alcnaria; banners, crests, citadel vistas, history, culture, figures, landmarks, heraldry, record notes, and missing-information lists |
| Cosmetics catalogue | `/cosmetics/` | 215 real cosmetic entries extracted from the server files with 214 previews rendered from actual models/textures; search, category, availability, rarity, sorting, "show more" pagination, and a detail page for every entry |
| Noble Titles | `/ranks/` | Six peerages with prices, privileges, benefits, server perks, included rewards, purchase route, policy, time-limited offers, and explicit price-conflict warnings |
| Voting | `/voting/` | All ten official vote links, instructions, copyable server address, rewards, and caveats |
| Rules | `/rules/` | Official Discord rules organised by category, full chat and in-game sanction sequences, enforcement policy, and acknowledgment |
| Chronicle | `/news/` | Dated news, changelogs, maintenance notices, events, and milestones with links back to the official Discord, plus an RSS feed at `/news/feed.xml` |
| 404 | `/404.html` | "Lost in the Stacks" with real routes back into the archive |

Static extras: `sitemap-index.xml`, `robots.txt`, RSS feed, canonical/Open Graph/Twitter metadata, JSON-LD on key pages, `.nojekyll`, favicons and social image.

## Verified content, not invented lore

Every server claim comes from a read-only copy of the production server (`D:\Minecraft\BlackArchive 1.21.11`) or the official BlackArchive Discord. The production copy was never modified. The research dossiers are kept in [`research/`](research/):

- `research/discord-core.md` / `.json`: information, rules, voting, Noble Titles, time-limited offers, news, events, changelogs
- `research/kingdoms-discord.md` / `.json`: kingdom profiles, Act I, Act II, lore archives, attachments
- `research/server-systems.md` / `server-facts.json` / `world-kingdoms.md`: plugins, configs, mechanics, worlds, events, and explicit unknowns
- `research/cosmetics-notes.md`: methodology and limitations behind the cosmetics dataset

Where the official sources conflict or are silent, the site says so instead of guessing. The full editorial standard and conflict register are published in the wiki article **Sources and Verification** (`/wiki/sources-and-verification/`). Key examples:

- High Nobility prices differ between the titles channel and the 12 December 2026 newspaper announcement. Both are shown.
- Time-limited offer dates and names conflict internally in the official forum threads. Warnings are shown.
- Act I's opening summary and the detailed kingdom profiles describe several realms differently. Both are recorded.
- Arcania and Hushpierre crest colours differ from their written symbols. Both are recorded.
- The `/kingdoms` picker is a manual choice, while an older hologram says assignment is random and permanent. Players are told to confirm with staff.
- Live kingdom owners, populations, banks, and member counts were not extracted from databases.
- 191 of 215 cosmetics have no documented obtain method or rarity in the readable files. Their pages say "Source undocumented" rather than inventing one.
- Boss schedules, loot tables, and exact client version range are not documented publicly.

## Tech stack

- [Astro 7](https://astro.build/) static output
- TypeScript + Astro components
- Hand-written CSS design system (`src/styles/global.css`) and `DESIGN.md`
- Self-hosted fonts via `@fontsource-variable/cinzel`, `@fontsource-variable/cormorant-garamond`, and `@fontsource/spectral`
- `marked` + `gray-matter` for wiki markdown
- `@astrojs/sitemap` for sitemaps
- `playwright-core` + local Chrome/Chromium + `axe-core` for browser QA

No UI framework, CSS framework, analytics, tracking, or third-party runtime scripts are used.

## Requirements

- **Node.js 22.23.4 or newer** (Astro 7's requirement). Tested on Node 24.
- npm
- For browser QA: Chrome or Chromium installed, or set `CHROME_PATH` to a Chromium-based browser executable.

## Local development

```bash
npm install
npm run dev
```

Open the printed URL (by default `http://localhost:4321/`). The dev server updates live as files change.

```bash
npm run build      # static production build into dist/
npm run preview    # serve the production build locally
npm run check      # Astro + TypeScript diagnostics
```

## Quality assurance

```bash
npm run qa:static    # checks every built HTML page, internal link, asset, image dimension/alt, metadata, duplicates, em dashes, content counts
npm run qa:browser   # loads 43 pages at desktop + mobile, tests navigation, copy buttons, wiki search/filters, cosmetics filters/pagination, 404, console errors, broken images, viewport escapes, and axe-core WCAG A/AA scans
npm run qa           # runs both
npm run qa:visual    # captures visual audit screenshots into qa-artifacts/visual/
```

Reports are written to `qa-artifacts/` (ignored by git):

- `qa-artifacts/static-qa-report.md`
- `qa-artifacts/browser-qa-report.md`
- `qa-artifacts/visual/` (screenshots)

The browser suite serves `dist/` with GitHub Pages style directory routing and a 404 fallback, so it validates refresh and deep-link behaviour, not just the dev server.

To test a project-page base path locally:

```powershell
# PowerShell
$env:BASE_PATH = '/BlackArchive-Website/'
npm run build
node scripts/qa.mjs --base /BlackArchive-Website/
node scripts/qa-browser.mjs --base /BlackArchive-Website/
Remove-Item Env:BASE_PATH
```

```bash
# bash
BASE_PATH=/BlackArchive-Website/ npm run build
node scripts/qa.mjs --base /BlackArchive-Website/
node scripts/qa-browser.mjs --base /BlackArchive-Website/
```

## Project structure

```text
.
├─ .github/workflows/
│  ├─ deploy.yml              # GitHub Pages build + deploy
│  └─ ci.yml                  # build + static QA + browser QA
├─ public/
│  ├─ .nojekyll
│  ├─ favicon.ico, favicon-32.png, apple-touch-icon.png
│  └─ images/
│     ├─ art/                 # Lilaac hero artwork (from server map wall)
│     ├─ brand/               # official server icon, social card, icons
│     ├─ cosmetics/           # 214 WebP previews rendered from server models/textures
│     ├─ kingdoms/            # banners, crests, citadel vistas, Act I banner, custom Act II archive title plate
│     └─ news/                # official 1K players and Christmas event graphics
├─ research/                  # source dossiers, schemas, methodology, editorial evidence
├─ scripts/
│  ├─ sync-cosmetics.mjs      # research/cosmetics.json -> src/content/cosmetics.json
│  ├─ qa.mjs                  # static build QA
│  ├─ qa-browser.mjs          # Playwright + axe browser QA
│  ├─ visual-audit.mjs        # viewport screenshot capture helper
│  └─ shoot.mjs               # single-page screenshot helper
├─ src/
│  ├─ components/             # BaseHead, SiteHeader, SiteFooter, PageHero, CopyField, BrandMark, OrnamentRule...
│  ├─ content/
│  │  ├─ kingdoms/*.json      # one structured record per realm
│  │  ├─ site/*.json          # settings, voting, rules, ranks, announcements, wiki categories
│  │  ├─ wiki/*.md            # one markdown file per wiki article
│  │  └─ cosmetics.json       # generated, normalized catalogue (do not edit by hand)
│  ├─ layouts/BaseLayout.astro
│  ├─ lib/                    # content loaders, markdown renderer, URL helper, types
│  ├─ pages/                  # routes (static + dynamic getStaticPaths)
│  └─ styles/global.css       # design tokens and shared components
├─ astro.config.mjs
├─ DESIGN.md                  # visual identity, dials, purposes, accessibility commitments
└─ package.json
```

## Editing content

### Add or edit a wiki article

Create a markdown file in `src/content/wiki/<slug>.md`:

```md
---
title: My New Article
category: gameplay-systems
summary: One or two sentences shown in search results and meta descriptions.
updated: 2026-12-23
order: 9
featured: false
tags: [example, topic]
related: [kingdoms-and-politics, faq]
---

## First heading

Body copy. Link to other pages root-relatively, for example [Kingdoms](/kingdoms/).
```

- `category` must be an `id` from `src/content/site/wiki-categories.json`.
- Headings `##` and `###` automatically build the table of contents and anchor IDs.
- Markdown tables are automatically wrapped in a keyboard-focusable horizontal scroll region.
- Root-relative links are automatically prefixed with Astro's `base` at render time.
- The wiki index, search index, article route, sitemap, and RSS-independent navigation update automatically on the next build.

### Edit a kingdom

Each kingdom is one JSON file in `src/content/kingdoms/` (`vlossaire`, `sylpharis`, `arcania`, `frosthearth`, `hushpierre`, `alcnaria`). The shape is defined in `src/lib/kingdoms.ts`.

- `status`: `current`, `fallen`, or `ancient`.
- `accent`, `accentSoft`, `accentDeep`: heraldic colours used for that realm's tags, glows, and rules.
- `profile`: structured `location`, `climate`, `capital`, `highlights`, `culture`, `governance`, `strengths`, `weaknesses`, `currentFocus`, and `values`, or `null` when no profile exists (Frosthearth, Alcnaria).
- `history`, `culture`, `figures`, `locations`, `heraldry`, `recordNotes`, `gaps`, `sources`.
- Put new images in `public/images/kingdoms/` and reference them as `/images/kingdoms/<file>`.

### Update the cosmetics catalogue

The catalogue is generated in two stages so the source evidence stays separate from display cleanup:

1. `research/cosmetics.json` is the raw extraction dataset. Its schema and method are documented in `research/cosmetics-notes.md`.
2. Run `npm run sync:cosmetics` to write `src/content/cosmetics.json`. The sync step:
   - tidies decorative symbols, underscores, and casing in display names;
   - adds a `(Variant II)` or category suffix where names collide;
   - normalizes availability and rarity labels;
   - maps `public/images/cosmetics/...` to web paths and checks that files exist;
   - computes category/filter counts.

Do not hand-edit `src/content/cosmetics.json`; edit the raw dataset (or the sync script) and re-run it. Pages are generated automatically from the normalized file.

### Edit Noble Titles, voting, rules, news, or site settings

All are plain JSON in `src/content/site/`:

- `settings.json`: server addresses, port, version, edition, social links, review date.
- `ranks.json`: peerage tiers, policy, price-conflict warning, time-limited offers, disclaimers.
- `voting.json`: vote links, reminders, rewards, notes.
- `rules.json`: categories, rule groups, sanction tables, enforcement, acknowledgment.
- `announcements.json`: dated news entries; also powers the homepage news list and `/news/feed.xml`.
- `wiki-categories.json`: wiki category names, descriptions, and order.

If the homepage feature ledger copy, hero copy, or "realm at a glance" facts need editing, they live at the top of `src/pages/index.astro` in the `features` array (and nearby markup). The kingdom gallery, news list, vote count, and join addresses are generated from content data.

## Deploying to GitHub Pages

The repository includes `.github/workflows/deploy.yml`. Nothing was pushed or deployed during development.

1. Push the project to a GitHub repository with `main` as the default branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run **Deploy to GitHub Pages** from the Actions tab.

For local builds without environment variables, `astro.config.mjs` defaults `SITE_URL` to `https://blackarchive.fun` and `BASE_PATH` to `/`. The deploy workflow always overrides both with the real GitHub Pages origin and base path, so canonical URLs, Open Graph URLs, sitemap, robots.txt, and RSS links match wherever you publish it.

The workflow:

- checks out the repo and sets up Node 24;
- runs `actions/configure-pages`, which provides the correct origin and base path for either a project page (`https://user.github.io/repo/`) or a custom domain (`https://your-domain/`);
- builds with `SITE_URL` and `BASE_PATH` set from those values;
- uploads `dist/` and deploys it with `actions/deploy-pages`.

To use a custom domain, set it under **Settings → Pages → Custom domain** after the first deploy; `configure-pages` will then supply the domain origin and an empty base path on the next build.

### GitHub Pages compatibility notes

- `output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`: every route emits `<route>/index.html`, so deep links and refreshes work without SPA rewrites.
- `public/.nojekyll` prevents Jekyll from interfering with built assets.
- All internal links and assets go through `src/lib/url.ts` or the markdown renderer's base-path rewrite. The whole site was tested at both `/` and `/BlackArchive-Website/`.
- 404 handling uses `404.html`, which GitHub Pages serves for unknown routes.
- Search, filters, pagination, copy buttons, and navigation are client-side JavaScript with no API calls. Without JavaScript, all content remains visible and readable; filter toolbars and copy buttons are hidden so no inactive controls are shown, and addresses remain selectable by hand.
- No server-side APIs, forms, databases, or payment processing are used. Purchase links point to the official Discord channels.

## Assets and credits

All artwork comes from BlackArchive's own server copy or official Discord posts:

- **Hero and section art:** *Lilaac* illustration from the server's in-game ImageFrame map data, signed "DANIRU _00 / Dami Ito" on the original art.
- **Kingdom banners and citadel vistas:** reconstructed from the server's ImageFrame map-wall artwork, rebuilt in metadata order. Crests come from the official kingdom profile posts.
- **Act II archive title plate:** original vector illustration and typography created for this site (`scripts/build-act2-plate.mjs`) to replace the pixel-style Discord title banner. It is labelled as an archive illustration on the site, not as official Discord artwork.
- **Brand icon, favicons, and social card:** derived from the server's official 1024px BlackArchive icon.
- **News images:** official 1K players and Christmas event graphics from the Discord newspaper/events channels.
- **Cosmetic previews:** 214 representative renders/previews generated from actual Nexo, EcoItems, and ModelEngine models and textures.

No stock Minecraft renders, generic AI art, or unrelated images are presented as BlackArchive content.

### Still missing from the source record

These gaps are marked on the relevant pages rather than filled with guesses:

- A transparent BlackArchive wordmark/logo and high-resolution official world screenshots.
- A Hushpierre long-banner/citadel vista (only the five-banner collage version exists).
- A Frosthearth crest, forum profile, lore archive, capital, and portrayer credit in Discord.
- Documented obtain methods and rarities for 191 configured cosmetics; intended renderer/equip flow for several display variants.
- Verified live boss schedules, event calendars, vote-shop catalogue, and top-voter voucher value.
- Capital names, second rulers, founding dates, and populations for the original kingdoms.

## Rights

BlackArchive's names, lore, artwork, and cosmetic models belong to BlackArchive and their respective artists. This project was built for BlackArchive; no open-source license has been added, so add one before publishing the source as a reusable template. Not affiliated with Mojang Studios or Microsoft.
