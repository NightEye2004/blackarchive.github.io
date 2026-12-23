---
title: PvP, Death and Graves
category: gameplay-systems
summary: Where PvP is enabled, what happens when you die, how graves work, and the rules of the PvP world.
updated: 2026-12-23
order: 7
featured: false
tags: [pvp, death, graves, keep inventory, combat, war]
related: [world-of-sepherune, kingdoms-and-politics, rules-and-conduct, events-and-bosses]
---

Combat on BlackArchive sits inside the kingdom system. Global PvP is enabled, but who can attack whom depends on kingdom relations, the world you are in, and the flags attached to a region.

## The short version

- Keep-inventory is **off** in the overworld, Nether, End, PvP, bosses, events, concert, tower, and void worlds. It is **on** in Ghast Wars and Piñata Party.
- On death, a grave stores your items and XP for **600 seconds**. Shift-right-click the grave to recover them. After ten minutes, the grave drops its contents.
- Every kingdom member death costs the kingdom **25 resource points**.
- In the dedicated PvP world, the PvP guide warns that dropped items can be stolen and that leaving or disconnecting while combat-tagged counts as an automatic death.

## Kingdom warfare

Kingdoms use relation-based PvP. The relation types are Neutral, Enemy, Truce, Ally, and Nation. In foreign territory, survival mode is enforced unless the relation includes a ceasefire.

Invasions are the formal war system. They cost resource points, target a chunk radius, and transfer RP and bank money from the defender to the winner. Winning an invasion takes one fifth of the defender's RP and one tenth of their bank; losing the nexus chunk costs half of both. New kingdoms get one day of protection, and pacifist kingdoms disable PvP against themselves.

## The PvP world

The `pvp` warp takes you to a dedicated PvP world. The in-game PvP guide states:

- PvP is fully enabled.
- Dropped items can be stolen.
- There are no safe zones.
- Leaving or disconnecting while combat-tagged causes automatic death.
- Combat logging is prohibited.
- Potion, ability, and teleport cooldowns continue to run.

> **A technical caveat.** The PvP world's WorldGuard regions contain overlapping flags, including areas that deny PvP and a lower region with keep-inventory enabled. The files alone do not prove which flag wins in every zone. Follow the in-game guide and watch for announcements if the rules of the PvP world change.

KOTH also runs in the PvP world in the `plains` arena: SCORE mode, 20-minute cap, minimum eight players. See [Events and Bosses](/wiki/events-and-bosses/).

## Graves and recovery

AxGraves keeps 100% of your XP and your items in a grave. You can have unlimited graves, and instant shift-right-click pickup is enabled. Graves do not override keep-inventory, so they only matter in worlds where keep-inventory is off.

When you die:

1. Note the coordinates in chat.
2. Check whether the area is safe. A grave in a war zone or the PvP world can be camped.
3. Bring gear you can afford to lose, or ask allies for an escort.
4. Shift-right-click your grave within ten minutes.

## Kingdoms can soften the fall

Kingdoms can purchase keep-inventory upgrades through the Nexus. The recorded levels are:

- **Level 1:** keeps armor, main-hand, and off-hand items, except for deaths from suffocation or suicide.
- **Level 2:** adds the hotbar.
- **Level 3:** keeps everything.

Each level costs 50,000 at the recorded rate. A kingdom's upgrade only helps while you belong to it and it remains active.

## The rules still apply

PvP does not suspend the [server rules](/rules/). Hacking, exploiting bugs, griefing outside the war system, insiding, and harassment remain offences with published action sequences. Fight hard inside the mechanics; do not take disputes into chat or private messages.
