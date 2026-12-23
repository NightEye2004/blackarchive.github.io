# BlackArchive Visual Identity

**Design Read:** A fantasy roleplay community portal and living archive for Minecraft players and lore readers, in an illuminated-archive visual language. Dial: **ENERGY 2 / RHYTHM 3 / MOTION 2**.

## Identity in one line

BlackArchive is presented as a living chronicle recovered from a moonlit archive: ink-dark stone and vellum parchment, engraved Roman capitals, gilded rules, heraldic banners, and real artwork from the server's own map walls.

## Dials and how the site expresses them

| Dial | Setting | Expression |
| --- | --- | --- |
| ENERGY | 2 (Balanced) | The homepage opens with a cinematic split hero and an illuminated plate, while inner pages read like chapters of a reference codex. Dramatic type, restrained decoration. |
| RHYTHM | 3 (Varied) | Sections change composition with their content: split hero, editorial prologue, ledger rows, hanging banners, a chronicle timeline, and a wax-seal call to action. No repeated card grid as a page-wide default. |
| MOTION | 2 (Balanced) | Motion serves orientation: a slow drift in the hero halo, subtle reveal of folio sections as they enter view, and tactile hover and focus states. All non-essential motion stops under `prefers-reduced-motion: reduce`. |

## Color system

| Token | Value | Purpose |
| --- | --- | --- |
| `--ink-950` | `#07090e` | Page abyss, header and footer ground. |
| `--ink-900` | `#0b0e15` | Primary dark background. |
| `--ink-800` | `#121620` | Raised dark surfaces and input wells. |
| `--ink-700` | `#1c2130` | Hairlines and borders on dark. |
| `--vellum-100` | `#f4ecdc` | Primary text on dark and parchment surfaces. |
| `--vellum-200` | `#e8dcc4` | Secondary display text. |
| `--vellum-300` | `#cfc3ac` | Body text on dark (contrast checked against `--ink-900`). |
| `--vellum-400` | `#a99f8d` | Muted labels on dark. |
| `--ink-text` | `#211b14` | Body text on parchment. |
| `--seasoned-ink` | `#54483a` | Muted text on parchment. |
| `--gilt-400` | `#d8b56c` | Primary accent: rules, links, illuminated details. |
| `--gilt-300` | `#ecd19a` | Accent hover and highlight. |
| `--gilt-600` | `#9a773c` | Deep gilding for borders and pressed states. |
| `--wax-500` | `#8f3038` | Wax seal and solemn warnings only. |
| `--parchment-100` | `#f1e8d7` | Parchment panel ground. |
| `--parchment-200` | `#e7dbc4` | Parchment panel edge and recessed band. |

Each kingdom adds one heraldic accent drawn from its banner artwork; those accents are scoped to kingdom records and never replace the global gilt system.

## Typography

| Face | Role | Reason |
| --- | --- | --- |
| **Cinzel Variable** | Wordmark, page titles, section headings, Roman numerals | Engraved Roman capitals give the site its archival, chiselled voice. |
| **Cormorant Garamond Variable** | Pull quotes, ledes, heraldic display subtitles | A high-contrast Renaissance serif supplies the manuscript and lore voice without sacrificing readability at large sizes. |
| **Spectral** | Body copy, navigation, controls, tables | A screen-first serif with sturdy strokes keeps long wiki articles and tables comfortable on dark and parchment. |

No page uses more than these three families. Headings use fluid `clamp()` sizes capped at 2.5 times their minimum.

## Layout and surface rules

- Content sits in a `min(100% - 2.5rem, 76rem)` measure, with wider `88rem` plates for the homepage hero and kingdom banners.
- Dark pages use generous negative space, hairline rules, and a faint archival vignette. Parchment appears only where a document metaphor earns it: rules, parts of the prologue, rank charters, and wiki callouts.
- Borders are mostly 1px double rules or corner ornaments. Radius stays at 2px to 6px except circular seals and portrait medallions.
- Shadows are reserved for elevated plates over dark ground and the open mobile menu. No glass panels.
- Ornament is drawn from one system: the folio rule, four-point star, wax seal, and corner bracket. The same motifs repeat across pages so the site reads as one archive.

## Component and page reasons

- **Header:** A slim, dark archive spine with the wordmark left, section links centre, and a "Join the Realm" action. Current page is marked with gilding and a small diamond rule, never colour alone.
- **Hero:** Asymmetric split. The left half carries the name and invitation; the right half displays the server's own 2000px map-wall illustration "Lilaac" like an illuminated plate behind a gilded arch. This is the single focal point and uses the real asset rather than a stock Minecraft render.
- **Prologue:** An editorial open-spread with a drop cap and a factual sidebar. It establishes the world before listing features, avoiding a generic hero-plus-cards opening.
- **Feature ledger:** Numbered rows with short titles and specifics, separated by hairlines. Rows vary in width and emphasis because features differ in weight; not all are equally important.
- **Featured kingdoms:** Hanging banner plates using the reconstructed kingdom map artwork. Each carries its own heraldic accent and a short verified line, with the roster kept asymmetric.
- **Chronicle:** A dated editorial timeline of official news and changelogs. No fabricated posts.
- **Community and voting plate:** A parchment broadside with a wax seal gathers the Discord invite and the concrete voting offer. It is the page's single most action-oriented moment after the hero.
- **Cosmetics catalogue:** Artefact plates on dark velvet: each preview sits on a consistent neutral plinth, with crisp item metadata. Search and filter bar behaves like an index card tray. Detail pages show the asset large with provenance, category, availability, and source notes.
- **Kingdoms pages:** Banner-first chapter openings, followed by a two-column chronicle: main lore and a margin ledger for ruler, status, values, and related lore. Each kingdom gets a heraldic accent, not a different layout language.
- **Ranks page:** A royal charter: an introductory notice, a comparison ledger of verified titles and prices, and a clear purchase-policy panel. Unknown or unavailable offers are not displayed as purchasable.
- **Voting page:** A commonwealth roll: numbered list of verified vote sites with daily rhythm instructions, reward ledger, and external-link labels.
- **Rules page:** A codex with a table of contents, category sections, and the enforcement ladder in readable tables. Wording stays faithful to the Discord source.
- **404 page:** "Lost in the Stacks" with real paths back to the catalogue, kingdoms, wiki, and home.

## Motion

- Hero halo and plate reveal on load with short, staggered fades. A slow ambient drift in the halo is the only looping motion and stops for reduced motion.
- Sections below the fold reveal with opacity and a small translate using `IntersectionObserver`; content remains fully visible without JavaScript.
- Links and buttons animate underline offsets and border colours on hover/focus. No bouncing, scaling cards, or parallax.

## Accessibility commitments

- Skip link to main content on every page.
- Semantic landmarks, one `h1` per page, sequential headings, labelled navigation regions.
- Keyboard-operable native controls, visible `:focus-visible` rings, 44px minimum tap targets.
- Text contrast at WCAG AA or better on both ink and parchment surfaces.
- Native popover mobile navigation with a clear, always-visible close/trigger state; inline navigation at wider sizes.
- Search and filters update a live result count and show explicit empty states.
- Every image has dimensions and meaningful alt text; the hero image is eager with `fetchpriority="high"`.
