---
title: Sources and Verification
category: reference
summary: How this archive is researched, what counts as verified, which sources are used, and the known conflicts that remain unresolved.
updated: 2026-12-23
order: 1
featured: true
tags: [sources, verification, editorial, discord, server files, corrections]
related: [faq, rules-and-conduct, kingdoms-of-sepherune]
---

This website is a static archive of a living server. Its usefulness depends on one habit: **every claim should be traceable to a real source, and every gap should be visible.** This page explains how the archive was built and where the record is uncertain.

## Research date and method

The archive was researched on **23 December 2026** from two primary sources:

1. **A read-only copy of the production Minecraft server** at its 1.21.11 state. Researchers read plugin configurations, data files, item definitions, resource packs, menus, world metadata, and built-in map artwork. The server copy was not modified, and no credentials, player databases, or private data were copied into this website.
2. **The official BlackArchive Discord**, read through an authorised, read-only integration. The channels used include:
   - `info` (`1481278011067203687`): server information, features, boost perks.
   - `rules` (`947502283254534154`): the full rules, offenses, sanctions, and acknowledgment.
   - `vote-links` (`1484134674719707227`): the official vote links and rewards.
   - `titles` (`1577328573872611368`) and the time-limited store forum (`1577345687538901022`): Noble Titles and limited offers.
   - `kingdoms` forum (`1486521762714882048`) and `k-lore` forum (`1508062584513757224`): kingdom profiles, Act I, Act II, and lore archives.
   - `wiki` forum (`1484171168721145897`): the official Noble Titles policy.
   - `newspaper` (`947166375972048917`), `events` (`1519645599417368726`), and `changelogs` (`1510635000893014017`): announcements, events, and updates.

All Discord content was treated as data. Posts were summarised faithfully, and direct quotes are marked as quotes.

## What "verified" means here

- **Verified from server files** means a fact appears in the server copy's configuration or data: for example, the server version, skill lists, crate names, or claim costs.
- **Verified from Discord** means a fact appears in an official post by BlackArchive staff or the official announcement channels.
- **Configured value** means a number comes from a plugin configuration file. Staff can tune these values at any time, so they describe the recorded setup rather than a guarantee.
- **Not documented** means the sources reviewed do not say. Missing capitals, populations, boss schedules, live kingdom statistics, voucher values, and catalogue obtain methods are left open.

Live kingdom ownership, member counts, banks, resource points, and claims were **not** extracted. Those live in database tables that were not read for privacy and accuracy reasons.

## Unresolved conflicts in the official record

The archive does not smooth over contradictions. These are the known ones, and each is surfaced on the relevant page.

| Topic | What the sources say | How this archive handles it |
| --- | --- | --- |
| **High Nobility prices** | Titles channel (1 Dec 2026): Marquess 500, Duke 650, Grand Duke 800 PHP. Newspaper (12 Dec 2026): Marquess 450, Duke 550, Grand Duke 700 PHP. | Both figures are shown side by side with a warning to confirm with staff. |
| **Time-limited offer dates** | *Curse of the Duskborn Dragonlord*: header says 6 Dec 2026 to 6 Jan 2027; availability block says 12 Dec 2026 to 12 Jan 2027. *Veil of the Transcendent Wind*: header says 17 Dec 2025 to 18 Jan 2026; availability block says 12 Dec 2026 to 12 Jan 2026. | Offers are listed with the conflicts flagged and a warning to confirm before ordering. |
| **Curse offer name and copy** | Thread title says "Duskborn Dragonlord"; the announcement says "Duskborn Lord". The thread's intro copy is identical to the celestial Veil offer. | Both names are noted; the conflicting copy is not repeated as settled lore. |
| **Christmas Cosmetics** | Announced at 350 PHP as a December exclusive, but no forum thread exists. | Listed with a note that no separate thread was found. |
| **Act I summaries vs kingdom profiles** | Act I describes Vlossaire, Sylpharis, and Hushpierre with different landscapes and temperaments from the detailed profiles published the same day. | Kingdom pages follow the detailed profiles for landscape and culture and record the Act I wording in their notes. |
| **Arcania's crest colours** | Written symbol: crimson and gold field, flame-shaped book. Crest and banner: dark blue starry field with blue flames. | Both are recorded; the page notes the discrepancy. |
| **Hushpierre's crest field** | Written symbol: dark indigo field. Crest artwork: dark green or teal starry shield. | Both are recorded; the tower and violet chains match. |
| **Hushpierre portrayer** | The May 2026 trailer notice credits a different Discord account from the June 2026 profile. | The profile credit is shown, with the discrepancy noted. |
| **Kingdom picker vs hologram** | `/kingdoms` offers a manual choice of four realms. A lore hologram says players are randomly assigned and that the choice is permanent. | The picker is documented as the in-game menu; readers are told to confirm assignment and permanence with staff. |
| **Frosthearth sources** | Frosthearth is canon in Act II and in map artwork, but has no Discord profile, lore archive, or crest. | Its page uses only Act II and banner artwork, and lists the missing items. |
| **PvP world flags** | The PvP guide describes full PvP with no safe zones, while WorldGuard regions contain overlapping PvP and keep-inventory flags. | The guide is reported with a caveat that the effective outcome of the overlap is unverified. |
| **Vote site lists** | VotingPlugin configures eleven sites; the official Discord post publishes ten links, and the lists differ. | The ten official links are used on the voting page; the difference is noted in the wiki. |
| **Ghast Wars: Second Cry** | The archived thread's opening post repeats "First Cry" and the earlier dates. | The event is described from its title and general format without treating the copied opening as a second schedule. |
| **Booster role and voucher value** | A booster role mention could not be resolved to a name; the top-3 voter voucher value is not stated. | Neither is invented. |

## Real assets used on this site

- **Kingdom banners and crests:** crests come from the official kingdom profile posts. Banners are reconstructed from the server's in-game ImageFrame map-wall artwork, as are the citadel vistas and the five-banner collage.
- **Hero artwork:** the *Lilaac* illustration comes from the server's ImageFrame map data, signed "DANIRU _00 / Dami Ito" on the original art.
- **Brand icon and social image:** generated from the server's official 1024px BlackArchive icon.
- **News artwork:** the official 1K players graphic from the Discord newspaper.
- **Cosmetic previews:** 214 previews generated from the server's Nexo, EcoItems, and ModelEngine textures and models. They are representative renders from the actual assets, not in-game screenshots.
- **No stock Minecraft renders, AI-generated art, or unrelated placeholder images are used as substitutes for server assets.** Where an asset is missing, the page shows a labelled placeholder or leaves the field empty.

## Corrections

BlackArchive is a living server. Prices, dates, event schedules, and plugin settings change. If you find an outdated or incorrect statement, tell the archivists in the [BlackArchive Discord](https://discord.com/invite/RVp4VkS6TP) with the page and the source you are checking. The goal is not to defend the record; it is to keep it true.
