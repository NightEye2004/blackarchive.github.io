---
title: Cosmetics in BlackArchive
category: cosmetics
summary: How the cosmetics wardrobe works, what the 215 catalogue entries cover, and which obtain methods are actually documented.
updated: 2026-12-23
order: 1
featured: true
tags: [cosmetics, wings, hats, elytra, backpacks, resource pack, wardrobe]
related: [crates-and-daily-rewards, connection-guide, noble-titles, sources-and-verification]
---

BlackArchive's wardrobe is large. The [cosmetics catalogue](/cosmetics/) records **215 cosmetic entries** across seven categories, each with a preview taken from the server's own resource packs where a matching texture or model exists. This article explains what is in that catalogue, how cosmetics reach players, and what the server files cannot tell us.

## What counts as a cosmetic

The catalogue includes items whose purpose is appearance or companion display:

| Category | Entries | Examples |
| --- | --- | --- |
| **Wings** | 81 | Arcanist Wings, Sakura Wings, Dreadwyrm Wings, Frostveil Genesis Wing |
| **Hats & Headwear** | 70 | Sakura Hat, Little Unicorn Helmet, Dreadwyrm crowns, caps, and masks |
| **Accessories** | 23 | balloons, off-hand trinkets, and held cosmetics |
| **Elytras** | 21 | butterfly, moth, leaf, and blossom elytras |
| **Backpacks** | 12 | packs, baskets, and back-mounted ornaments |
| **Cloaks** | 7 | capes and cloaks |
| **Pets** | 1 | the Celestial Thunderlord dragon from MCPets |

Functional weapons, tools, armor sets, and furniture made by the same artists are excluded. Some of those items appear in loot or crates, but they are gameplay equipment, not cosmetics.

## Where the data comes from

The catalogue was built from the server copy's own files:

- **Nexo cosmetic sets** under `plugins/Nexo/items/01_Cosmetics/` and related cosmetic files, with textures from the Nexo pack;
- **EcoItems cosmetics** under `plugins/EcoItems/items/cosmetics/`, including the seasonal wings;
- **MCPets** for the Celestial Thunderlord;
- **ExcellentCrates** reward data, which is the only source in these files that links specific cosmetics to crates and rarities.

Previews are copied from flat textures or rendered from the actual model geometry and texture atlas. **214 of 215 entries have a preview.** Toyknight Wings is the single exception: its EcoItems definition is plain paper with no model or matching texture, so its page shows an honest placeholder rather than a substitute. Previews are representative renders, not in-game screenshots.

## How cosmetics are obtained

Only part of the wardrobe has a documented source in the files reviewed for this archive.

### Documented in crate reward data

**24 cosmetics** are referenced by ExcellentCrates rewards. They are marked **Crate-active** in the catalogue, and their rarity comes from the crate's reward rarity:

- **Legendary (7):** Azgad Weapon Wings, Berserker Animated Weapon Set Wings, Imperial Drakegoat Armaments Wing, Plny Luminite Set Wings, Radiance Wings, Star Light Wings, Summer Mask.
- **Common (17):** Crimson Wings, Gator's Domain Wings, Gundam Wings, Moth Wings, Rainbow Unicorn Wings, Sakura Wings, Summer Wings, Toyknight Wings, and the associated hats and helmets in the same crate pools.

The crates involved are Tamaraw, Berserker, Goat, Luminary, Radiance, Michael, Crimson, Gator, Gundam, Moth, Unicorn, Sakura, Summer, and Toyknight. See [Crates, Keys and Daily Rewards](/wiki/crates-and-daily-rewards/) for the full crate list.

### Documented in official Discord announcements

- **Time-limited store cosmetics:** the Discord store forum lists *Curse of the Duskborn Dragonlord* and *Veil of the Transcendent Wind* at 450 PHP, and the 12 December 2026 newspaper announcement lists Christmas Cosmetics (Seasonal) at 350 PHP. The forum posts contain date and naming inconsistencies, which the [Noble Titles page](/ranks/) records. The Christmas wings item lore and the time-limited threads both point to seasonal releases.
- **Event rewards:** the Christmas Build Competition and Halloween maze event both listed full cosmetic sets among their top prizes. See [Events and Bosses](/wiki/events-and-bosses/).
- **Discord boosts:** the official Booster Info post lists "Free 1x Regular Cosmetics (Armor + Wings)" among the additional perks for boosting the server twice. Booster perks are described as subject to change.

### Not documented in the files

**191 entries** are configured in the cosmetic files but are not referenced by crate reward data or another obtain source reviewed here. Their catalogue pages say **Source undocumented** and leave rarity unknown. They may come from rotating store offers, seasonal events, staff rewards, or a cosmetics menu whose configuration was not present in the server copy. This archive does not guess.

## Wings with lore and abilities

Twelve entries carry configured in-game lore, including wing skills. Examples include:

- **2026 Christmas Wings:** Frostguard and Holiday Cheer.
- **Crimson Wings:** Rupture and Bleed Strike.
- **Divine Zephyr Wings:** Zephyr Guard and Calming Light.
- **Dreadwyrm Wings:** Dread Pulse and Shadowbind Strike.
- **Gator's Domain Wings:** Aqua Dominion.
- **Gundam Wings:** Metal Body and Luminous Form.
- **Moth Wings:** Touch of Death.
- **Rainbow Unicorn Wings:** Unicorn Fairy Body and Charm.
- **Sakura Wings:** Sakura Essence.
- **Summer Wings:** Summer Sunlight and Summer Aura.
- **Toyknight Wings:** Plot Armor and Striking Ensemblence.
- **Celestial Thunderlord:** a pet dragon companion.

Each detail page reproduces the configured lore and lists any permission, slot, or effect restrictions found on the item. The server also has Skript-driven wing abilities including `/shockwave`, `/gundamswing`, `/gundamtheme`, `/gundamblock`, and `/luminous`.

## Resource pack notes

Cosmetic models and textures arrive through the server resource pack. If items look like missing textures, check [Java, Bedrock and Resource Packs](/wiki/connection-guide/) for the `/nexo multipack` and `/pickpack` presets.

The custom MythicHUD layout is disabled for Bedrock players, but cosmetic items themselves are served through Geyser's resource pack handling.

## Browse the wardrobe

Open the [Cosmetics Catalogue](/cosmetics/) to search by name, filter by category, availability, or rarity, and open a detail page for every entry.
