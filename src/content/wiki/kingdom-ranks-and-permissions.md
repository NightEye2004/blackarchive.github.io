---
title: Kingdom Ranks and Permissions
category: ranks
summary: The difference between in-kingdom ranks, Noble Titles, and staff roles, and what each in-kingdom rank can do.
updated: 2026-12-23
order: 2
featured: false
tags: [ranks, permissions, kingdoms, advisor, citizen, noble titles, staff]
related: [noble-titles, kingdoms-and-politics, choosing-a-kingdom]
---

BlackArchive uses the word "rank" for three different things. Keeping them separate will save you a lot of confusion.

| System | Examples | What it is |
| --- | --- | --- |
| **In-kingdom ranks** | King, Queen, Advisor, Citizen | Your role inside a kingdom through the Kingdoms plugin |
| **Noble Titles** | Baron, Count, Duke, Knight, Chancellor | Lore-based aristocratic titles recognised across the realm |
| **Staff roles** | Founder, Owner, Co-owner, Developer, Admin, Moderator, Helper | Server team members who enforce rules and run the server |

A Duke is not automatically a kingdom's King. An Advisor is not automatically a Noble. The permissions behind each system are separate, even though the names come from the same medieval vocabulary.

## In-kingdom ranks

KingdomsX defines four standard kingdom ranks, from highest to lowest:

1. **King**
2. **Queen**
3. **Advisor**
4. **Citizen**

Nations, which group kingdoms under one banner, have their own ranks: **Emperor, Duke, Viscount, and Member**. A nation rank is a position in a multi-kingdom political structure, not the same thing as a purchased Noble Title.

Kingdoms can edit ranks. The configuration allows up to **20 custom ranks** and **10 claims per rank**, with permissions such as:

- building in claimed land;
- starting invasions;
- managing turrets and structures;
- withdrawing from the kingdom bank;
- flying within claims;
- opening the nexus chest;
- managing ranks and inviting or removing members.

## What rulers can do

BlackArchive adds custom kingdom commands through Skript. Rulers (King and Queen) have access to tools such as:

- `/ktp <player>` to teleport to a kingdom member;
- `/invsee`, `/ecsee`, `/pvsee`, and `/death` to inspect member inventories, ender chests, vaults, and last death time;
- `/setshop`, `/remshop`, and `/shop` to manage and visit a kingdom shop point;
- `/quarantine` and `/unquarantine` to confine or release a citizen within claims;
- `/setjail`, `/remjail`, `/jail <player> <time>`, and `/unjail` to run a kingdom jail. Jailed players are placed in adventure mode and cannot run commands.

Every member can use `/kchat` to toggle kingdom chat. Kingdom chat is separate from global chat and is the usual place to coordinate claims, invasions, and diplomacy.

> **Power comes with accountability.** These commands are easy to abuse. The server rules on harassment, threats, and staff discretion apply to kingdom leadership as much as to chat.

## Noble Titles are separate

Noble Titles are described in the official wiki as deeply integrated into the world's lore and political structure. They are not the same as an in-kingdom rank. A title holder may be invited into a monarch's court, council, diplomatic mission, or military command, and a monarch may also revoke a title for misconduct.

Read [Noble Titles](/wiki/noble-titles/) for the full hierarchy, store prices, and policy.

## Staff roles

Staff members hold permission groups such as founder, owner, co-owner, developer, admin, moderator, and helper. They enforce the [rules](/rules/), handle appeals and support, and run events. Do not ask staff for free ranks or titles; asking to be granted roles is explicitly against the text chat rules.

## Kingdom identity groups

The permissions system also contains groups named after the realms: Arcania, Frosthearth, Hushpierre, Sylpharis, and Vlossaire. These groups identify a player's kingdom affiliation and connect to the in-game kingdom badge. The Frosthearth permission group is spelled `frostheart` internally even though the kingdom displays as Frosthearth. Hushpierre remains as a legacy group even though it is no longer offered by the `/kingdoms` picker.
