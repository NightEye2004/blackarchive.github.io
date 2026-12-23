---
title: Economy and Trade
category: gameplay-systems
summary: Money, resource points, vote points, the auction house, chest shops, banknotes, and how to earn and move value on BlackArchive.
updated: 2026-12-23
order: 4
featured: false
tags: [economy, money, auction house, chest shop, banknotes, resource points, trade]
related: [kingdoms-and-politics, crates-and-daily-rewards, voting-and-rewards, skills-and-progression]
---

BlackArchive does not use a single currency. Money pays for everyday trade, resource points drive kingdom growth, vote points come from supporting the server, and crate keys open rewards. Understanding which currency does what will save you from bad trades.

## The four stores of value

| Currency | Where it comes from | What it is for |
| --- | --- | --- |
| **Money ($)** | Starting balance of $5,000, selling goods, voting, rewards | Auction House, chest shop rent, buying resource points, player trade |
| **Resource Points (RP)** | Converting items, buying at $5 each, voting (+5), Noble Title rewards | Claims, invasions, upgrades, defenses |
| **Vote points** | One point per vote through VotingPlugin | Vote rewards and the vote shop |
| **Crate keys** | Crates, voting, daily rewards, store bundles, events | Opening the matching crate |

Money uses EssentialsX economy through Vault. The starting balance is **$5,000**, with a recorded maximum balance of 10,000,000,000,000.

## Resource points

RP is the currency that matters most to a kingdom. Members can convert items into RP, or buy RP from the server at **$5 per point** and sell it back at **$0.50 per point**. Voting adds **+5 RP** per vote directly to your kingdom, and Noble Titles include large RP bundles.

Every claim costs **100 RP and $100**. Invasions cost **50 RP**, and losing a nexus chunk can cost half of a kingdom's RP and bank. Treat RP as a strategic reserve, not spare change.

## Auction House

The PlayerAuctions auction house is enabled under `/ah`, `/auctionhouse`, and `/auction`.

- Listings expire after **2,880 minutes** (two days).
- Creating a listing has a **5-second cooldown**.
- Some items are blacklisted, including vanilla writable books and items with binding or vanishing curses.
- The auction house is disabled in the Nether.

## Chest shops

ExcellentShop's **chest shop** module is enabled, with aliases `/chestshop`, `/cshop`, `/playershop`, and `/pshop`. Players can rent shops: rent runs up to 60 days, the maximum listed price is $10,000, and the default allowance is 10 shops per player (20 for `vip`, unlimited for `admin`).

The virtual server shop and ExcellentShop's auction module are **disabled**. The server-shop YAML files that ship with the plugin are not active, so do not expect a fixed admin shop catalogue.

## Banknotes

BnoteV2 lets players withdraw money as banknotes, from **$10** up to **$1,000,000**. Right-click to redeem a banknote. Banknotes make large trades and gifts easier, but they are still items: do not carry notes you cannot afford to lose.

## Earning in practice

- **Vote daily.** Each vote pays $500, +5 RP, a Vote Key, and a Piñata Party entry.
- **Claim daily rewards.** The 31-day cycle pays escalating money and keys.
- **Use your skills.** Farming, Mining, Fishing, and the other AuraSkills and EcoSkills tracks produce sellable goods and resources.
- **Fight in events.** KOTH, Piñata Party, and seasonal events pay money, keys, and RP.
- **Trade honestly.** Scamming other players is covered by the server rules, including IRL scamming and stealing.

## What is not in the economy

There is **no jobs plugin** and **no quest plugin**. Money does not come from a wage or quest reward chain; it comes from playing the systems above and trading with other players.

The vote shop exists (`/vote shop`), but the shipped example stock is only a placeholder. The live catalogue of vote-shop items was not verifiable from the files, so this archive does not list it as fact. Check `/vote shop` in-game for the current offers.
