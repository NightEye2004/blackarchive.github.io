---
title: Kingdoms and Politics
category: gameplay-systems
summary: How claims, resource points, invasions, treaties, turrets, champions, and kingdom ranks work on BlackArchive.
updated: 2026-12-23
order: 1
featured: true
tags: [kingdoms, claims, invasions, treaties, diplomacy, resource points, champion]
related: [choosing-a-kingdom, pvp-and-death, noble-titles, act-ii-descendants-of-the-withered-rose]
---

Kingdoms are the centre of BlackArchive's gameplay. The server runs **KingdomsX** with its Admin Tools and EngineHub addons, plus custom kingdom commands written for BlackArchive. A kingdom is a claim on the overworld, a bank, a hierarchy of ranks, a set of defenses, and a political actor that can make war, peace, and alliances.

> **Config values change.** The numbers below come from the server copy's Kingdoms configuration. Treat them as the recorded defaults, not as promises that staff will never tune them.

## Joining and ranks

Use `/kingdoms` to open the realm picker. The four current realms are described in [Choosing a Kingdom](/wiki/choosing-a-kingdom/).

Inside a kingdom, the rank ladder runs from highest to lowest: **King, Queen, Advisor, Citizen**. A nation, which groups kingdoms together, has its own ranks: **Emperor, Duke, Viscount, Member**. Custom rank editing is enabled, and ranks carry permissions such as building, invading, managing turrets, withdrawing from the bank, flying, using the nexus chest, and managing ranks.

These in-kingdom ranks are separate from **Noble Titles**. A purchased or granted Noble Title is a realm-wide lore rank recognised in the social hierarchy; it is not the same thing as being King or Advisor inside the Kingdoms plugin. See [Noble Titles](/wiki/noble-titles/).

## Land and claims

- Claims exist **only in the overworld**. The Nether and End are disabled for claims; claiming in another world requires an outpost.
- Claiming land costs **100 resource points and $100**. Unclaiming refunds the same amounts.
- Outside claims, the server blocks **placing** blocks, not breaking them, so ruins and wilderness can still be explored and cleared.
- Minimum distance between kingdoms is 0 and claim connection radius is effectively unlimited in the recorded configuration. Rank permissions and misc upgrades still limit how much a kingdom can hold.
- Claim restoration is disabled. A lost claim is not restored automatically by the plugin.

## Resource points and the kingdom bank

**Resource points (RP)** are the kingdom currency. Members can earn RP by converting items, and RP can be bought for money at **$5 each** or sold back at **$0.50 each**. RP pays for claims, invasions, upgrades, and defenses.

The kingdom bank holds money up to a recorded limit of **1,000,000**; a nation bank caps at **100,000,000**. A kingdom can hold up to **100 members** and levels up to **Level 5**. Nation membership is capped at 30 in the recorded configuration.

## Invasions and war

War is not a free-for-all. Kingdoms use an invasion system built around chunks, resource points, and shields.

- Only **one invasion** can run at a time by default.
- `/k invade` starts an invasion on a **1-chunk radius** (a 3 by 3 chunk area) unless expanded.
- An invasion costs **50 resource points** (40 during ransack).
- **Winning an invasion** takes **1/5 of the defender's resource points** and **1/10 of their bank**.
- **Losing your nexus chunk** costs **1/2 of your resource points** and **1/2 of your bank**.
- New kingdoms receive **one day** of newbie protection.

### Shields, pacifism and teleporting

Kingdoms can raise shields that block invasions. Siege cannons can damage shields, and buying a new shield has cooldowns after recent siege hits, attacks, or defenses. A kingdom can declare **pacifism**, disabling PvP against it, with a 10-day cooldown that rises to 30 days after an invasion.

`/k teleport` has a **five-second warmup** that cancels if you take damage or move. The recorded configuration has **MassWar disabled**; it is not a live feature.

## Diplomacy and peace treaties

Kingdoms can hold one of five relation types: **Neutral, Enemy, Truce, Ally, or Nation**. Truce and Ally are each limited to 10 relations. PvP follows those relations, so who you can fight depends on the political map.

Wars are settled through **peace treaties** built on war points, capped at 100. War points are earned by killing enemies, invading, breaking turrets, and breaking structures; the other side loses half. A treaty can be forced if the proposer leads by 100 war points.

Treaty terms can include:

- vassalisation, with scutage, treaty annulment rights, structure, turret, and claim limits, and control of misc upgrades;
- war reparations between **$1,000 and $10,000**;
- taking between **1,000 and 100,000 resource points**;
- keeping lands, or leaving a nation.

## Defenses and upgrades

A kingdom can build **11 turret types**: Arrow, Chemical Mine, Explosive Mine, Flame, Healing, Heatbeam, HellFire, Inferno, Psionic Turret, Soldier, and Spring. It can also build **8 structure types**: Extractor, National Nexus, Nexus, Outpost, Powercell, Regulator, Siege Cannon, and Warp Pad.

Nexus misc upgrades include anti-explosion, anti-trample, nexus guards, guards, chest size, max claims, max members, max turrets, flight, and keep-inventory. Keep-inventory has three levels, costing 50,000 per level at the recorded rate.

Each kingdom can also field a **Champion** that fights in invasions. Champions have their own upgrade tree and equipment, covering health, resistance, speed, strength, and special attacks.

## Custom kingdom commands

BlackArchive adds commands through Skript for kingdom rulers and members. The most commonly documented are:

| Command | Purpose |
| --- | --- |
| `/kchat` | Toggle kingdom chat |
| `/shop [kingdom]` | Visit a kingdom's shop point; rulers set or remove it with `/setshop` and `/remshop` |
| `/jail <player> <time>` | Jail a player inside kingdom claims; jailed players are in adventure mode and cannot run commands |
| `/quarantine` / `/unquarantine` | Confine or release a citizen within kingdom claims |
| `/ktp <player>` | Teleport to a kingdom member (King and Queen) |
| `/invsee`, `/ecsee`, `/pvsee`, `/death` | Ruler tools for inspecting member inventories, ender chests, vaults, and last death time |

These are powerful tools. Use them according to the [rules](/rules/); abusive kingdom leadership can fall under the server's rules on harassment, griefing, and staff discretion.
