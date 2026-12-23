# BlackArchive Server Systems Inventory

**Source:** `D:\Minecraft\BlackArchive 1.21.11` (read-only research copy)
**Prepared:** 2026-12-23
**Method:** direct inspection of server configs, plugin data, world metadata (`level.dat` NBT read via read-only decompression), logs, and plugin JAR versions. No file in the server directory was created, edited, or deleted.

**Sensitive-data note:** several configs contain credentials, tokens, webhook URLs, database addresses, or license strings. None of those values are reproduced in this report or in `server-facts.json`. Facts below are cited by file and, where useful, line number.

---

## 1. World & Access

### Server software and version
- Minecraft **1.21.11** on **Purpur** `1.21.11-2568-HEAD@f57bd86` (2026-04-04 build). Source: `version_history.json` line 1; `logs/latest.log` lines 18-20.
- Runs on **Java 25**. Source: `logs/latest.log` line 1.
- Server brand: **BlackArchive**, continent/world name **Sepherune**. Sources: MOTD in `plugins/AdvancedServerList/profiles/default.yml` lines 55-56; `plugins/DecentHolograms/holograms/welcome.yml` line 15; `king1.yml` line 15.
- MOTD (server list): `[1.8] ❘---=---[ ʙʟᴀᴄᴋᴀʀᴄʜɪᴠᴇ ]---=---❘ [1.21]` / `ᴏᴘᴇɴ ʟᴏʀᴇ ❘ ᴋɪɴɢᴅᴏᴍꜱ ❘ ʀᴏʟᴇᴘʟᴀʏ`. Source: `plugins/AdvancedServerList/profiles/default.yml` lines 55-56.

### Player capacity and difficulty
- **Max players: 50** (`server.properties` line 40). Geyser's own visual max is 100 but it passes through the Java counts (`plugins/Geyser-Spigot/config.yml` lines 102-107).
- **Difficulty: hard** in `server.properties` line 9. Multiverse overrides per world: overworld, nether and end are `hard`; bosses, concert, events, ghastwars, pinata, pvp, spawn2, spawn3 and void are `easy` (`plugins/Multiverse-Core/worlds.yml`, `difficulty` entries).
- Survival mode, structures enabled, view distance 12, simulation distance 6 (`server.properties` lines 20-21, 64, 71).

### Java and Bedrock connectivity
- Java clients: server is 1.21.11 with **ViaVersion 5.12.2 + ViaBackwards 5.12.2** installed (`plugins/ViaVersion-5.12.2.jar`, `plugins/ViaBackwards-5.12.2.jar`); MOTD advertises 1.8-1.21. The exact supported client range is *not* stated in config (`plugins/ViaVersion/config.yml` line 18 leaves `block-versions: []`).
- Bedrock: **Geyser-Spigot 2.12.2-SNAPSHOT** with **Floodgate 2.2.5**. Geyser listens on Bedrock port `18055`, uses `nethernet` transport, and authenticates Bedrock players through Floodgate (`plugins/Geyser-Spigot/config.yml` lines 15-32, 90).
- Floodgate has an **empty username prefix** and replaces spaces with `_` (`plugins/floodgate/config.yml` lines 9-12), so Bedrock names join without a dot prefix.
- Java authentication: `online-mode=false` (`server.properties` line 45), with **AuthMe 6.0.1** handling `/register` and `/login`; sessions last 300 minutes and at most 3 registrations per IP are allowed (`plugins/AuthMe/config.yml` lines 103-113, 156-158, 293+).
- Proximity voice: **Simple Voice Chat 2.6.20**, UDP port `12027` (`plugins/voicechat/voicechat-server.properties` lines 4-9).

### Resource packs
- Nexo generates `plugins/Nexo/pack/pack.zip` and sends it on join with a prompt; `send_on_join: true`, `send_pre_join: false` (`plugins/Nexo/settings.yml` lines 63-91).
- ModelEngine ships its own resource pack (`plugins/ModelEngine/resource pack.zip`) and MythicHUD generates a HUD pack (`logs/latest.log` line 1626; `plugins/MythicHUD/config.yml` line 10).
- Geyser converts/serves packs for Bedrock; `force-resource-packs` is false (`plugins/Geyser-Spigot/config.yml` lines 164-171). The vanilla `server.properties` resource-pack fields are empty (`server.properties` lines 56-60).

### Worlds
Registered with Multiverse-Core (`plugins/Multiverse-Core/worlds.yml`): `bosses`, `concert`, `events`, `ghastwars`, `overworld` (`world`), `pinata`, `pvp`, `spawn2`, `spawn3`, `the_end`, `the_nether`, `void`.
Additional world folders on disk not listed there: `tower` (has its own `level.dat`), `arenas` (region/data folders but no `level.dat`), and `concert/Concert Arena` (nested world folder). Treat `arenas` as incomplete/unverified.
Hub/spawn is **spawn3** (`plugins/Essentials/spawn.yml`; `plugins/Essentials/warps/spawn.yml`). Multiverse world generators: `VoidGen` for bosses, ghastwars, pvp, spawn2, spawn3; normal generation elsewhere (`worlds.yml` `generator` entries).

### Session / maintenance
- Automatic restart daily at **11:00** with a 5-minute countdown, bossbar and Discord announcement hooks (`plugins/BAcore/modules/restart.yml` lines 47-55); maintenance mode can enable the whitelist (`lines 57-61`).

---

## 2. Kingdoms & Politics

Core plugin: **KingdomsX 1.17.28** plus **Kingdoms Addon: Admin Tools 1.2.3.3** and **Kingdoms Addon: EngineHub 1.6.1** (`plugins/KingdomsX-1.17.28.jar`, `Kingdoms-Addon-*.jar`).

### The four kingdoms
The `/kingdoms` command opens a kingdom picker (`plugins/Skript/scripts/allias.sk` lines 3-5; menu `plugins/DeluxeMenus/gui_menus/kingdom_pick.yml`). Its options are:
- **Sylpharis** - eastern Sepherune; deserts, badlands, volcanic fields, canyons; values secrecy, knowledge and intrigue (lines 61-74).
- **Arcania** - southern Sepherune; volcanic ridges, obsidian fields, canyons, cave systems; values innovation and ambition (lines 88-103).
- **Frosthearth** - harsh mountainous western Sepherune, occupying former Hushpierre lands; snow, ice and granite peaks; values strength, resilience and discipline (lines 115-131).
- **Vlossaire** - northern Sepherune; ancient forests, misty river valleys, sacred groves, crystal rivers; values tradition and mysticism (lines 144-159).

The welcome hologram tells players to "choose your allegiance with `/kingdoms`" (`welcome.yml` line 29), while the lore hologram says every player is "randomly assigned" to a kingdom and that the choice is PERMANENT (`king1.yml` lines 44-57). **These two statements conflict**; the picker menu itself is a manual choice. Which process is current is not verifiable from files alone.

Hushpierre is a fifth name that appears in older lore text and LuckPerms (`king1.yml` line 36; group `hushpierre`), while the picker offers Frosthearth instead. The in-game badge script maps both (`plugins/Skript/scripts/KingdomBadge.sk` lines 7-16). Treat the current active roster as **four pickable kingdoms with a legacy Hushpierre identity**.

### Kingdom ranks and noble titles
- Kingdom ranks (highest to lowest): **King, Queen, Advisor, Citizen** (`plugins/Kingdoms/ranks.yml` lines 89-124). Nation ranks: **Emperor, Duke, Viscount, Member** (lines 126-158).
- Custom rank editing is enabled: up to 20 ranks and 10 claims per rank, with permissions such as BUILD, INVADE, TURRETS, WITHDRAW, FLY, NEXUS_CHEST, MANAGE_RANKS (lines 7-22, 160-199).
- LuckPerms holds the permission groups. From the groups section of the LuckPerms export (users were not read): staff **founder, owner, co-owner, dev, admin, moderator, helper**; noble/royal titles **king, queen, advisor, count, countess, viscount, viscountess, baron, baroness, knight**; kingdom groups **arcania, frostheart, hushpierre, sylpharis, vlossaire**; plus **citizen, default, streamer**. Prefix weights order the titles (queen 61, king 60, advisor 50, count 41, viscount 31, viscountess 30, baron 21, baroness 20, countess 17, citizen 10, default/guest 0; staff weights 994-1000). Storage is H2 (`plugins/LuckPerms/luckperms-h2-v2.mv.db`; `logs/latest.log` lines 444-445).
- Noble titles are permission-group titles; they are **not** the Kingdoms plugin's in-kingdom ranks, even though both use words like King/Queen. The two systems should be explained separately on the website.

### Kingdoms economy, members and land
- Kingdom max members **100**, nation max members **30** (`plugins/Kingdoms/config.yml` lines 943-945).
- Kingdom bank limit **1,000,000**, nation bank **100,000,000** (`config.yml` lines 1218-1222).
- Kingdom levels go up to **5** (`config.yml` lines 149-161 comments).
- Claims are only in the overworld: `disabled-worlds: [ world_nether, world_the_end ]` (`plugins/Kingdoms/claims.yml` line 76); claiming in another world requires an outpost (line 80).
- Claim cost is **100 resource points + $100** (claims.yml lines 233-253). Unclaim refunds 100 of each (lines 237-249).
- Max-claims equation is effectively unlimited (`default: "1000000"`, claims.yml lines 175-178), but rank and misc-upgrade limits apply.
- Claim connection radius is effectively unlimited (`connection-radius: 100000`, line 55); minimum distance between kingdoms is 0 (line 73).
- `build-in-claimed-only` only blocks placing (not breaking) outside claims (lines 182-197).
- Claim restoration is disabled (line 277).

### Invasions, war and raids
- One simultaneous invasion by default (`plugins/Kingdoms/invasions.yml` line 22); `/k invade` takes a 1-chunk radius (3x3) by default (lines 30-38).
- Invasion cost: **50 resource points** (40 during ransack / 0 during MassWar per the equation, lines 244-249).
- Winning an invasion takes **1/5 of the defender's resource points and 1/10 of their bank**; losing the nexus chunk takes **1/2 of RP and 1/2 of bank** (lines 65-73, 224-235).
- Pacifism: pacifist kingdoms have PvP disabled; cooldown 10 days, 30 days after an invasion (lines 252-268).
- Shields protect kingdoms from invasion and can be damaged by siege cannons; buying is cooldown-limited after siege hits (6h), attacks (1 day) or defenses (6h) (lines 270-304).
- New kingdoms get **1 day** of newbie protection (config.yml lines 1470-1476).
- MassWar is configured (12h interval, 1h duration, break time, bossbar) but **disabled** (`invasions.yml` lines 333-335, 366-429).
- Invasion teleportation (`/k teleport`) has a 5-second, damage/movement-cancelled warmup (`invasions.yml` lines 429-446).

### Relations and peace treaties
- Relation types: **Neutral, Enemy, Truce, Ally, Nation** (`plugins/Kingdoms/relations.yml` line 7). Truce and Ally are each limited to 10 relations (lines 123, 141).
- Kingdoms PvP mode is `normal` - relation attributes decide who can fight (line 40). In foreign lands, survival mode is forced unless the relation has ceasefire (line 69).
- Peace treaties use **war points** (max 100): kill +1, invade +5, break turret +2, break structure +3; the other side loses half (peace-treaties.yml lines 15-34).
- Treaty terms include vassalization (with scutage, treaty annulment, structure/turret/claim limits, misc-upgrade control), war reparations ($1,000-$10,000), taking resource points (1,000-100,000), keeping lands, and leaving a nation (peace-treaties.yml lines 44-111+).
- A treaty can be forced if the proposer leads by **100 war points** (lines 9-13).

### Power-ups, turrets and structures
- Power-ups: damage reduction, arrow boost, regeneration boost are enabled; damage boost is disabled; each up to level 70-100 (plugins/Kingdoms/powers.yml lines 16-54). A Factions-style power system is present but disabled (lines 65-66).
- Turrets (11 types, `plugins/Kingdoms/Turrets/`): Arrow, Chemical Mine, Explosive Mine, Flame, Healing, Heatbeam, HellFire, Inferno, Psionic Turret, Soldier, Spring.
- Structures (8 types, `plugins/Kingdoms/Structures/`): Extractor, National Nexus, Nexus, Outpost, Powercell, Regulator, Siege Cannon, Warp pad.
- Turret limit per land = `misc_upgrades_max_turrets + 5` (`turrets.yml` lines 21-27); structures total 100 and 10 per land (`structures.yml` lines 25-30).

### Misc upgrades (Nexus)
Verified upgrade keys in `plugins/Kingdoms/misc-upgrades.yml`: invasions (disabled), invasion-teleportation (disabled), anti-explosion, anti-trample, nexus-guards, guards, insanity, glory, chest-size, **max-claims** (+2/level, max 10), **max-members** (+5/level, max 10), **max-turrets** (max 5), **flight** (max 1), **keep-inventory** (max 3), custom-misc-upgrade (lines 9-349).
- Keep-inventory levels: 1 keeps armor/main-hand/off-hand except suffocation/suicide, 2 adds hotbar, 3 keeps all items; costs scale at 50,000 per level (lines 278-301).

### Champion
- Each kingdom can have a champion that fights in invasions, with its own upgrades (health, resistance, speed, strength, throw, drag, death-duel, damage cap, thor, plow, fangs, reinforcements, focus, burst) and mob equipment types (`champion-upgrades.yml` lines 7-330).

### Custom kingdom commands (Skript)
From `plugins/Skript/scripts/kcustomcommands.sk`:
- `/ktp <player>` - king/queen teleport to a kingdom member (line 93).
- `/invsee`, `/ecsee`, `/pvsee`, `/death` - king/queen access to member inventories, ender chests, vaults and last-death time (lines 101-142).
- Kingdom **shop point**: `/setshop`, `/remshop`, `/shop [kingdom]` (lines 191-236).
- `/quarantine` / `/unquarantine` - confine a citizen to kingdom claims (lines 238-265).
- Kingdom **jail**: `/setjail`, `/remjail`, `/jail <player> <time>`, `/unjail`; jailed players are in adventure mode and cannot run commands (lines 267-396).
- `/kchat` toggles kingdom chat (lines 398-420).

---

## 3. Combat & PvP

- Global `pvp` gamerule is **true** in every world inspected (all `level.dat` files).
- Kingdoms uses relation-based PvP (`relations.yml` line 40). Pacifist kingdoms can disable PvP against them (`invasions.yml` line 259-260).
- **Keep inventory is off** in the overworld/nether/end, spawns, pvp, bosses, events, concert, tower and void; it is **on** only in **ghastwars** and **pinata** worlds (`level.dat` gamerules; source worlds `plugins/Multiverse-Core/worlds.yml`).
- Death handling: **AxGraves 1.32.2** stores items and XP in graves instead of dropping them. Graves last **600 seconds**, drop items when they expire, allow instant shift-right-click pickup, keep 100% XP, and unlimited graves per player (`plugins/AxGraves/config.yml` lines 1-79). It does not override keep-inventory (line 24).
- **Resource-point death penalty:** a kingdom loses **25 RP** when a member dies (`plugins/Kingdoms/resource-points.yml` lines 9-14).
- **PvP zone** (`pvp` world, `/warp pvp`): the in-game guide states PvP is fully enabled, dropped items can be stolen, no safe zones, leaving/disconnecting while combat-tagged causes automatic death, combat logging is prohibited, and potion/ability/teleport cooldowns stay active (`plugins/DecentHolograms/holograms/pvpguide.yml` lines 13-41). WorldGuard regions in that world are layered: a warp/safe region with PvP denied and item drop/pickup denied, a large lower region with PvP allowed and keep-inventory true, and a vertical `pvp` region with PvP denied (`plugins/WorldGuard/worlds/pvp/regions.yml` lines 21-103). The effective overlap result is **not verifiable from files**; the hologram may be outdated.
- Mass PvP via MassWar is disabled. KOTH in the pvp world is a separate competitive activity (see Events).
- Custom combat power sources: 202 AdvancedEnchantments enchantments, MMOItems weapons/abilities, AuraSkills combat skills, Kingdoms turrets/champions, soulweaver and wing abilities via Skript.
- `/k pvp` toggles personal PvP flag per Kingdoms (`config.yml` help order line 574); the exact semantics are governed by the relations config.

---

## 4. Economy & Trade

### Currencies
- **Money ($)** via EssentialsX economy (Vault). Starting balance **5,000**, currency symbol `$`, max 10,000,000,000,000 (`plugins/Essentials/config.yml` lines 831-856).
- **Resource Points (RP)** - the Kingdom currency, earned by converting items, spent on claims/upgrades/invasions; can be bought at 5 money each or sold for 0.5 each (`plugins/Kingdoms/config.yml` lines 1224-1235).
- **Vote points** - VotingPlugin, 1 point per vote (`plugins/VotingPlugin/Config.yml` line 196).
- **Crate keys** - per-crate key items (`plugins/ExcellentCrates/keys/`).

### Ways money/items move
- **Auction House** - PlayerAuctions 1.34.2, aliases `/ah`, `/auctionhouse`, `/auction` (`plugins/PlayerAuctions/config.yml` lines 11-15). Listings expire on a configured timer (value 2880), short cooldowns between auction actions, blacklisted items include vanilla writable books and binding/vanishing curses; disabled in the nether (lines 117-181).
- **Chest shops** - ExcellentShop `chest_shop` module enabled (`plugins/ExcellentShop/modules.yml` lines 27-51); aliases `/chestshop`, `/cshop`, `/playershop`, `/pshop`. Rent is enabled (max 60 duration, $10,000 max price), default 10 shops per player, `vip` 20, `admin` unlimited (`plugins/ExcellentShop/chest_shop/settings.yml` lines 1-75).
- Virtual shop and the ExcellentShop auction module are **disabled** (`modules.yml` lines 2-57), so the server-shop YAML files are not active.
- **Banknotes** - BnoteV2 lets players withdraw money as cheques ($10-$1,000,000), redeemable by right-click (`plugins/BnoteV2/config.yml` lines 7-58).
- **Crates** - 22 crates: Bees, Berserker, Crimson, Elite, Gator, Goat, Gundam, Heroic, Luminary, Michael, Moth, Orichalcum, Premiere, Radiance, Sakura, Spawner, Summer, Tamaraw, Toyknight, Ultimate, Unicorn, Vote (`plugins/ExcellentCrates/crates/*.yml`). The Vote crate block is verified at spawn3 (`vote.yml` line 5); crates are opened from placed crate blocks with keys.
- **Daily rewards** - 31 days of escalating money and crate keys; day 31 gives a Heroic key (`plugins/DailyRewardsPlus/Rewards.yml` lines 41-405). Streak resets when the 31-day cycle completes (`Config.yml` lines 67-69).
- **Vote shop** - `/vote shop` GUI enabled, but the shipped `Shop.yml` still contains only an example diamond for 3 points (`plugins/VotingPlugin/Shop.yml` lines 45-103); the live catalogue is unverified.
- **EXP sinks** - the `/enchanter` checkout menus buy AdvancedEnchantments books with EXP (e.g. Elite: 2,500 EXP for 1 book up to 160,000 for 64; `plugins/DeluxeMenus/gui_menus/elite_checkout.yml` lines 5-93).
- **AFK zone** - rewards every 180 seconds, 3 rolls, iron/diamond examples (`plugins/AxAFKZone/zones/afkzone.yml` lines 16-30).

### Jobs / quests
- **No jobs plugin** was found in the plugin list or configs, and no quest plugin. These systems should be marked absent/unknown rather than invented.

---

## 5. Progression & Skills

- **AuraSkills 2.4.0**: 11 skills (Farming, Foraging, Mining, Fishing, Excavation, Archery, Defense, Fighting, Agility, Alchemy, Enchanting), each max level **100** (`plugins/AuraSkills/skills.yml` lines 1-146); mana abilities per skill (`mana_abilities.yml`), stats including Strength, Health, Regeneration, Luck, Wisdom, Toughness, Crit Chance/Damage and Speed (`stats.yml`).
- **EcoSkills**: 9 skills (Alchemy, Armory, Combat, Enchanting, Exploration, Farming, Fishing, Mining, Woodcutting), 8 stats (Attack Speed, Crit Chance, Crit Damage, Defense, Ferocity, Health, Speed, Strength, Wisdom), 26 effects, and a mana magic type (`plugins/EcoSkills/skills/`, `stats/`, `effects/`, `magic_types/`).
- **MMOItems 6.10.1**: 35 item-type files and ~220 top-level item entries (counted from `plugins/MMOItems/item/*.yml`), with tiers, gems, abilities and crafting.
- **AdvancedEnchantments 9.24.13**: 202 custom enchantments (counted) across groups Simple, Unique, Elite, Ultimate, Legendary, Soul and more (`enchantments.yml`, `groups.yml`).
- **HarvestEXP**: bonus XP from harvesting crops (`plugins/HarvestEXP/config.yml`).
- **Kingdoms progression**: kingdom levels I-V, Nexus misc upgrades, champion upgrades, rank permissions, war points, top-kingdom rewards (top 10 get 5,000 RP/rank and 300 bank/rank; `plugins/Kingdoms/config.yml` lines 905-910).
- **Vote levels**: 5, 15, 30, 50, 75, 100 and 150 all-time votes unlock `votelevel1`-`votelevel7` (`plugins/DeluxeMenus/gui_menus/voterewards.yml` lines 54-420).

---

## 6. Custom Content & Cosmetics

- **Nexo 1.31**: 1,708 `itemname` entries across `plugins/Nexo/items/` (counted), in four trees: `01_Cosmetics` (60 cosmetic sets - weapon/armor sets such as Sakura, Berserker, Bloodrose Vampire, Eternal God Paradisium, Golden Fracture, Eagle Ascendant...), `02_Bakery` (Cooking Expansion food and wearables), `03_GUI`, `04_Misc` (RPG Class Awakened Archer, Dragon, Gale Glaive, Katana Set, Liono's Weaponry vols 5-7, Nazgul Weaponry vol 7, Ribbon Bows, Royal Court Cosmetics, Sushi Set, fantasy elytras, Valentine/Xmas cosmetics).
- **ModelEngine R4.1.0**: 216 `.bbmodel` blueprints (counted) including animals (bear, deer, crab, penguin, owl...), mobs (goblins, slimes, ghoul, specter, wildfire, wendigo), dragons, ships, furniture (cooking pot), and VFX for gale/earthquake abilities (`plugins/ModelEngine/blueprints/`).
- **MythicMobs 5.12.1** with **159 top-level mob entries** across `plugins/MythicMobs/mobs/*.yml` (counted), including dragons (`Terravore_Drake`, `Skywhisper_Wyvern`), a full slime family, goblins, ghouls/undead, cave mobs, and a Gale Glaive/RPG Archer pack.
- **MCPets 4.1.11**: one pet, `celestial_thunderlord`, a dragon (`plugins/MCPets/Pets/Dragon/celestial_thunderlord.yml`); one active pet and one mount max (`config.yml` lines 47-48).
- **Custom HUD**: MythicHUD 1.3.4 with a `kingdom_hud` layout (`plugins/MythicHUD/layouts/kingdom_hud-layouts.yml`); HUD is disabled for Geyser/Bedrock players (`config.yml` line 17).
- **Balloons**: BAcore balloon companion module, 16 active balloons max (`plugins/BAcore/modules/balloon.yml` lines 28-35).
- **Cosmetic wing abilities** via Skript: `/shockwave`, `/gundamswing`, `/gundamtheme`, `/gundamblock`, `/luminous` (Luminous Form, 60 s) (`plugins/Skript/scripts/cosmewingsabilities.sk`).
- **Skins** via SkinsRestorer; player heads via HeadDatabase; images via ImageFrame.
- **EcoItems**: custom items and rarities, including boss/world content (`wendboss`), elemental staffs, veilmatter/veilspecter, min/max items, time shards, enchanted item recipes and cosmetics (`plugins/EcoItems/items/`, `rarities/`, `recipes/`).

---

## 7. Events & Bosses

Worlds exist for each activity and are registered in Multiverse (`plugins/Multiverse-Core/worlds.yml`): `bosses`, `events`, `concert` (+ `concert/Concert Arena` nested world), `ghastwars`, `pinata`, `pvp`, plus `tower` and `void` folders. Event-specific gamerules: `keep_inventory` is on in ghastwars and pinata; time is frozen (`advance_time=0`) in concert, ghastwars, pinata, tower and spawn2; mob spawning is off in `events`.

- **KOTH (AxKoth)**: one arena, `plains`, SCORE mode, 20-minute cap, zone in the `pvp` world, minimum 8 players, hologram/bossbar/scoreboard enabled (`plugins/AxKoth/koths/plains.yml` lines 10-121).
- **Pinata Party**: vote-driven party events (`listen-for-votes: true`, `plugins/PinataParty/config.yml` line 45); the pinata world has keep-inventory; a hologram at the pinata arena explains Kingdom-wide piñata rewards and RP, with a votes-needed progress display (`plugins/DecentHolograms/holograms/pinataparty.yml` lines 15-27).
- **Ghast Wars**: dedicated world with WorldGuard maze/ghast/champion/finish regions (`plugins/WorldGuard/worlds/ghastwars/regions.yml`), keep-inventory on, and a Discord event asset (`research/discord-assets/core/ghastwars_event.png`).
- **Bosses**: dedicated `bosses` world (VoidGen) plus MythicMobs dragon/slime/undead bosses with ModelEngine models; a `Dragon` MCPets pet exists. Exact boss roster and schedules are **not documented in configs**.
- **Concert**: `concert` world with a `Concert Arena` sub-world; `advance_time` frozen; event art exists (`act1_banner.jpg`, `act2_banner.png`). Schedule unknown.
- **Tower / Void**: worlds exist; the overworld also contains a `tower` WorldGuard region (`plugins/WorldGuard/worlds/world/regions.yml` lines 41-49). What the events actually are is **unknown** from files.
- Discord assets in the website research folder also evidence past **Halloween**, **Christmas** and **1K players** milestones (`research/discord-assets/core/`).

---

## 8. Voting

Voting stack: **VotingPlugin 7.1.1**, **Votifier (NuVotifier) 2.7.3**, and PinataParty vote listeners.

- **11 vote sites enabled** in `plugins/VotingPlugin/VoteSites.yml`: TopG.org, Minecraft.Buzz, MinecraftIPList, Minecraft-MP.com, MCSL, Minecraft Server List, MinecraftServers.org, MinecraftPocket-Servers.com, play-minecraft-servers.com, Minecraft Menu, Minerank (lines 190-310). Each has a 24-hour delay. The `VoteURL` values are still placeholders (`VoteURL`), so the real links are **not in the files**.
- Per-site rewards are only a thank-you message (`VoteSites.yml` lines 198-200 and equivalents); there is no item/command reward configured per site, and `EverySiteReward` is empty (line 315).
- 1 vote point per vote; vote shop enabled; vote party **disabled** (`SpecialRewards.yml` line 121); vote reminders enabled.
- Vote milestone menu `/voterewards` unlocks levels at 5/15/30/50/75/100/150 votes (`DeluxeMenus/gui_menus/voterewards.yml`).
- VotingPlugin's Bedrock prefix is `.` (`Config.yml` line 176) while Floodgate has an empty prefix (`floodgate/config.yml` line 9); this mismatch is a **risk/unknown** for Bedrock vote attribution.
- Top voter hologram uses ajLeaderboards (`topvotes.yml`).

---

## 9. Quality of Life

- Player vaults: AxVaults (`/pv`, `/vault`, `/axvault`...), 6-row vaults, permission-based; EnderChestVault replaces ender chests with a personal vault (`plugins/AxVaults/config.yml`; `plugins/EnderChestVault/config.yml`).
- Graves (AxGraves), player auction, chest shops, banknotes, daily rewards, vote rewards, AFK zone, KOTH, crates.
- Essentials: warps (`afk`, `basic`, `collector`, `crates`, `monarch`, `pinata`, `prestige`, `pvp`, `spawn`, `staff`), homes, tpa, back-on-death, nicknames, kits (default Essentials examples), auto-AFK after 300 s (`plugins/Essentials/config.yml` lines 487-493).
- Chat: Kingdoms chat channels (`global`, `kingdom`, `nation`, `truce`, `ally`...), InteractiveChat, DiscordSRV bridge, TAB prefixes with kingdom badge (`plugins/TAB/groups.yml`).
- TimeVote: players vote to set day/night (35 s vote, GUI/scoreboard/bossbar; disabled in nether/end) (`plugins/TimeVote/Config.yml`).
- Sitting (GSit), voice chat, skins, leaderboards (ajLeaderboards), HUD (MythicHUD), client map claims (BAcore `kingdoms-map` module: client-mod provider enabled, `plugins/BAcore/modules/kingdoms-map.yml` lines 3-7).
- Nature stacking: RoseStacker; crop XP: HarvestEXP.
- Dropped-item cleanup: DivineDrop removes ground items after a 70-second timer with a countdown display (`plugins/DivineDrop/config.yml` lines 33-42); pickup-on-sneak is off.
- QuickShop-Hikari is installed but only a cache file was present; no QuickShop shop database was found, so treat it as inactive/unverified (the active player-shop system is ExcellentShop chest shops).

---

## 10. Rules / Mechanics (verified from files)

- **Welcome book rules** (shown to new players): No spamming or advertising; be respectful to staff; no racism, toxicity, harassment or threats; no leaking personal information; no all-caps/shouting/begging for attention (`plugins/DeluxeAnnounce/welcome/welcome.yml` lines 130-139).
- **PvP zone rules**: fight at your own risk; items can be stolen; combat logging prohibited; leaving/disconnecting in combat = automatic death (per hologram, `pvpguide.yml` lines 13-41).
- **Keep-inventory**: off in survival worlds; on in ghastwars and pinata; buyable up to level 3 in Kingdoms.
- **Death penalties**: grave-based item/XP recovery, 25 RP kingdom loss.
- **Land claims**: overworld-only, 100 RP + $100, invasion-based raiding, build flags.
- **Raid/siege**: invasion costs and loot percentages above; shields, pacifism, newbie protection, siege cannon.
- **AFK**: Essentials auto-AFK at 300 s; AFK zone rewards every 180 s.
- **Auctions/shops**: 2-day auctions, chest shops with rent.
- **Economy currency**: dollar sign via Essentials, separate RP and vote points.
- **Jobs**: none found.

---

## 11. Explicit Unknowns / Risks

1. **Kingdom live stats and ownership** are stored in an H2 database (`plugins/Kingdoms/data/data.mv.db`) and a configured MySQL database; the config holds live credentials (not reproduced). Data was not opened. `world-kingdoms.md` covers this.
2. **Kingdom picker vs hologram conflict** (choice vs random assignment; Frosthearth vs Hushpierre).
3. **PvP world region overlap** - flags conflict; effective behavior unverified.
4. **Vote URLs** are placeholders; real links and the live vote shop catalogue are unknown.
5. **Store ranks and prices** are not verified. The DeluxeAnnounce donation config is a template (example VIP/MVP prices, placeholder store URL); it should not be published as real offers.
6. **Noble title acquisition** (purchase vs staff grant) is unknown - only the LuckPerms groups are verified.
7. **Exact Java/Bedrock client version range** is not stated; only the MOTD advertisement and Via/Geyser presence.
8. **Event schedules** for bosses, concert, tower, void and ghast wars are not in the files.
9. **Rules source of truth** is likely Discord; the only in-file rules are the welcome book and PvP hologram.
10. **Database-backed plugin data** (crates openings, auctions, votes, player data) was not read, so per-player or live counts are unknown.
11. Some plugins are installed but disabled (`MMOCore-1.13.1-.jar.disable`, `MythicCrucible-5.13.0.jar.disable`); TerraformGenerator is installed but no Multiverse world lists it as generator.
12. `arenas` world folder has no `level.dat` - likely incomplete; don't document it as a working world.
13. The `prestige` and `monarch` warps exist, but their actual systems are not documented in configs.

---

## 12. Wiki Article Candidates

- Getting Started: How to Join (Java & Bedrock)
- The World of Sepherune (lore overview)
- The Four Kingdoms (Sylpharis, Arcania, Frosthearth, Vlossaire; Hushpierre history)
- Choosing a Kingdom (and the permanence question)
- Kingdoms: Ranks and Permissions
- Kingdoms: Claiming Land
- Kingdoms: Resource Points
- Kingdoms: Invasions, Shields and War
- Kingdoms: Turrets and Structures
- Kingdoms: Peace Treaties and Relations
- Kingdoms: Champion and Power-ups
- Kingdom Jail, Quarantine and Kingdom Shop (custom commands)
- Skills: AuraSkills (11 skills, mana abilities)
- Skills: EcoSkills stats and effects
- MMOItems and Custom Gear
- Custom Enchantments (AdvancedEnchantments)
- Crates and Keys
- Daily Rewards (31-day cycle)
- Voting and Vote Levels
- Economy: Money, Banknotes, Auction House, Chest Shops
- Events: KOTH
- Events: Pinata Party
- Events: Ghast Wars
- Events: Bosses
- Events: Concert
- PvP Zone Rules
- AFK Zone
- Noble Titles and Staff Ranks
- Voice Chat and HUD
- World & Game Rules (keep-inventory, PvP, claims)
- Commands Directory
- Server Rules
