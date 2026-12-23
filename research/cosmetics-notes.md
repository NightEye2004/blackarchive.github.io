# BlackArchive cosmetics catalogue - research notes

Generated 2026-12-23 from the live server files at `D:\Minecraft\BlackArchive 1.21.11`
(read-only source). All output was written to `D:\Minecraft\BlackArchive-Website` only.

Deliverables:

- `research/cosmetics.json` - 215 cosmetic records (see schema below)
- `research/cosmetics-notes.md` - this document
- `research/cosmetics_contact_sheet.jpg` - every preview with its slug, for visual verification
- `public/images/cosmetics/*.webp` - 214 real previews
- `research/scripts/` - reproducible build scripts (`build_cosmetics.py`, `mcmodel.py`,
  `make_contact_sheet.py`, `analyze_cosmetics.py`)

## Scope: what counts as a cosmetic

The catalogue is limited to **wearable / display cosmetics**:

- wings, elytra / capes
- hats, crowns, masks, glasses, cosmetic helmets, antennae
- backpacks and plushies worn on the back
- balloons, parasols, bouquets and other held/offhand props
- cloaks
- pets

Sources read:

| Source | Content | Contribution |
| --- | --- | --- |
| `plugins/Nexo/items/01_Cosmetics` (60 yml, 1,449 item keys) | cosmetic collections: wings, hats, backpacks, weapons, armor, furniture | wings/hats/backpacks |
| `plugins/Nexo/items/04_Misc` | `fantasy_elytras.yml`, `valentines_cosmetics_2026.yml`, `royal_court_cosmetics/`, `ero_xmas_mini_costume.yml`, `ribbon_bows/`, `Sushi_Set/` | elytra, hats, backpacks, accessories, cloaks |
| `plugins/EcoItems/items/cosmetics` (11 yml) | wearable wing overlays with lore, skills and effects | lore/slot/effects for 11 records |
| `plugins/MCPets/Pets` | pet definitions | 1 pet |
| `plugins/ExcellentCrates/crates` (22 crates) | reward pools with rarity and weight | obtain + rarity evidence |

Deliberately **excluded** (documented instead of padded in):

- Functional weapons, tools, armor pieces and furniture from the same cosmetic
  collections. Example: `biblical_angel_sword` has `GENERIC_ATTACK_DAMAGE` attributes -
  it is a gameplay item with a custom skin, not a cosmetic. Armor pieces such as
  `biblical_angel_helmet` (chainmail, armor attributes, no model) were excluded the same way.
- Crate keys, storage chests and furniture from cosmetic sets.
- `plugins/HeadDatabase` heads (a general head library, not a server cosmetic system).
- `plugins/MMOItems` / `plugins/MythicMobs/Items` gear (gameplay items).
- `plugins/ModelEngine` mob models, except the pet texture noted below.
- `plugins/Kingdoms` GUIs - searched, no cosmetic menu exists there.
- `plugins/Nexo/items/03_GUI` - menu icons (page arrows, skill icons), not cosmetics.
- `plugins/Nexo/items/02_Bakery` hats/wearables (`cookhat`, `kitchenmitt`, `dark_woodenspoon`) -
  decorative bakery props (slime block / feather base, no equippable or hat mechanic).

## Method

1. **Extraction.** All YAML was parsed with PyYAML. Every item was classified using
   tokens from its ID and model path plus its `Mechanics`, `Components` and material.
2. **Variant grouping.** Items such as `arcanist_cosmetics_wings_self_2` are display
   variants of `arcanist_wings`. Variants (`cosmetics`/`cosmetic`, `self`, `normal_2`,
   `thirdperson`) are grouped into one record and listed in its `variants` array
   (89 variant entries across 34 records). The base item is the non-variant ID when one
   exists.
3. **EcoItems merge.** The 11 EcoItems cosmetics point at a Nexo item
   (`item: nexo:<id> ...`). Their display name, lore, offhand slot and effects were merged
   into the matching record instead of creating duplicates. One (`toyknightwings`) has no
   Nexo base - its base item is plain `paper`.
4. **Previews.** For every record the `Pack.model` was resolved through
   `pack/assets/<namespace>/models/<path>.json`, every face texture resolved to the real
   PNG, and the model was rendered with a custom orthographic Pillow renderer at
   256x256 with transparency. Flat item models (no elements) are copied from their
   `layer0` texture. Animated textures are cropped to their first frame. No stock or
   unrelated Minecraft images are used. All previews are <= 500x500.
5. **Obtain and rarity.** Parsed from ExcellentCrates reward entries:
   `ItemsData -> Provider: nexo|ecoitems` plus `nexo:id` / `ecoitems:item` embedded in
   serialized NBT values, together with each reward's `Rarity` and `Weight`.
6. **Restrictions.** Taken from the item's `permission`, `Components.equippable.slot`,
   `Mechanics` (`hat`, `backpack`), EcoItems `slot`/effects and the presence of
   `AttributeModifiers`.

## Counts

215 records:

| Category | Count |
| --- | --- |
| Wings | 81 |
| Elytra | 21 |
| Hat | 70 |
| Backpack | 12 |
| Accessory | 23 |
| Cloak | 7 |
| Pet | 1 |

Other figures:

- 214 of 215 records have a preview; 1 is `null` (see below).
- 24 records are `crate-active` (documented crate obtain), 191 are
  `configured-unreferenced`.
- Rarity: 17 Common, 7 Legendary, 191 Unknown.
- 133 records carry a permission restriction.
- 12 records have lore (11 EcoItems wings + 1 pet); the Nexo-only items have no lore in
  the source files, so their `description` is `null` rather than invented.
- 67 distinct collections/folders contribute records.

## Obtain and rarity evidence

- ExcellentCrates has 22 crates. Only **24 of the 215 cosmetics** are referenced by a
  crate reward. For example: `Sakura Crate` gives `sakura_wing` and `sakura_hat`
  (common), `Radiance Crate` gives `radiance_wings` (legendary), `Tamaraw Crate` gives
  `azgad_weapon_wings` and `azgad_weapon_helmet` (legendary/common).
- Where a crate documents an item, `rarity` comes from the reward's `Rarity` field and
  `obtain[]` records crate, reward ID, rarity, weight and crate file.
- Crate keys themselves are sold for EXP in DeluxeMenus checkout menus
  (`elite_checkout`, `heroic_checkout`, ...), but those menus do not name individual
  cosmetics.
- Every other cosmetic has `"howToObtain": "Not documented in the server files"` and
  `"rarity": "Unknown"`. Permissions (e.g. `elitecreatures.use`,
  `little_unicorn_set.wings`) are the only gating evidence, and no readable config maps
  those permissions to ranks or stores. LuckPerms data is an H2 database, so rank grants
  could not be verified without touching player data.
- Four IDs referenced by crate NBT no longer exist in the item files:
  `black_cape`, `blueflame_wings`, `necros_wings`, `orichalcum_aura`. They are stale crate
  entries and are not in the catalogue.

## Duplicates, legacy and active status

- **Display variants.** 89 variant entries exist: 80 `_cosmetics`-style items, 5 `_self`
  and 4 `_thirdperson` items. Their naming and POTION material match
  the CosmeticsCore pattern, but no CosmeticsCore jar or Nexo mechanic is installed, so
  their intended renderer could not be verified. They are grouped as variants, not
  treated as separate cosmetics.
- **Shared model.** `summer-mask` and `summer-cosmeticscore-mask` use the same model
  (`summerset/mask`); they are kept as two records because they are two item IDs.
- **Wing pairs.** Many collections define both `wing` and `wing_1` (e.g. biblical angel,
  candy cane carnival). They are separate item IDs with separate models, so both are
  kept.
- **Active status.** All source files sit in the live server plugin folder, so they are
  configured/loaded. Documented obtain exists only for the 24 crate-active items.
  `availability` therefore says `crate-active` or `configured-unreferenced` per record.
  Collections with no crate-linked record in this catalogue include biblical_angel,
  bloodrose_vampire, candy_cane_carnival, divine_zephyr or royal_court_cosmetics -
  their cosmetics are configured but not documented as obtainable.

## Missing previews

- `eco-toyknightwings` (✦ Toyknight Wings ✦): the EcoItems item is plain
  `paper fire_resistant max_stack_size:1` with no `Pack`, model or matching texture, so
  `preview` is `null` and `previewNote` explains it. The Toyknight crate also contains a
  separate Nexo item (`royal_wings`), catalogued under its own record.

## What still needs confirmation

- Obtain paths and rarity for 191 cosmetics (most likely rank/store grants that are not in
  readable files).
- The renderer for the `_cosmetics` display variants.
- How wings/hats without a `hat`/`backpack` mechanic are equipped (probably an external
  cosmetics plugin or the offhand slot).
- MCPets icon mapping: the pet icon is a brick with `CustomModelData: 2579`, while the
  Nexo `icon_celestial_thunderlord` model uses CMD 1000. The pet preview therefore uses the
  matching ModelEngine `celestial_thunderlord` model texture, which is verified by name,
  not the brick icon.
- Previews are representative renders, not exact in-game screenshots: the renderer does
  per-face affine texture mapping, ignores display transforms and applies simple painter
  sorting, so very thin overlapping geometry can sort imperfectly.
- Bakery hats would need a product decision before being added as player cosmetics.

## Record schema (`research/cosmetics.json`)

```json
{
  "id": "sakura-wing", "slug": "sakura-wing",
  "name": "✦ Sakura Wings ✦",
  "category": "Wings",
  "description": "Petals that dance upon the spring breeze. ...",
  "lore": ["Petals that dance upon the spring breeze.", "..."],
  "howToObtain": "Obtainable from the Sakura Crate crate(s) via ExcellentCrates",
  "obtain": [{"crate": "Sakura Crate", "reward": "sakura_wing", "rarity": "common", "weight": 2.1, "crateFile": "plugins/ExcellentCrates/crates/sakura.yml"}],
  "rarity": "Common",
  "raritySource": "ExcellentCrates reward rarity",
  "availability": "crate-active",
  "restrictions": {"permission": "elitecreatures.use", "slot": "offhand", "mechanics": [], "attributeModifiers": false},
  "sourceFiles": ["plugins/EcoItems/items/cosmetics/sakura_wing.yml", "plugins/Nexo/items/01_Cosmetics/sakura/sakura.yml", "plugins/ExcellentCrates/crates/sakura.yml"],
  "nexoId": "sakura_wing",
  "model": "elitecreatures/sakura/wing",
  "textureIdentifiers": ["minecraft:textures/elitecreatures/sakura/sakura_animation_01.png", "minecraft:textures/elitecreatures/sakura/sakura_animation_02-export.png", "minecraft:textures/elitecreatures/sakura/sakura_texture.png"],
  "preview": "public/images/cosmetics/sakura-wing.webp",
  "previewNote": null,
  "variants": [],
  "collection": "sakura",
  "skills": ["Sakura Essence"],
  "ecoItemsId": "sakura_wing"
}
```

(The example is edited for brevity - `lore` and `textureIdentifiers` shortened - the JSON
file contains the exact values.)
