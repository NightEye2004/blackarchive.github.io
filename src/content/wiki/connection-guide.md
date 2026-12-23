---
title: Java, Bedrock & Resource Packs
category: getting-started
summary: Addresses, versions, login, resource pack presets, and what to do when the custom pack misbehaves on Java or Bedrock.
updated: 2026-12-23
order: 3
featured: false
tags: [java, bedrock, resource pack, nexo, geyser, connection]
related: [getting-started, world-of-sepherune, faq]
---

BlackArchive runs one shared world for Java and Bedrock players. This page collects the technical details a player needs to connect cleanly, drawn from the official Discord information posts and the server's live configuration.

## Server details

| Item | Detail |
| --- | --- |
| Java address | `play.blackarchive.fun` (alternate: `blackarchive.usga.me`) |
| Bedrock address | `play.blackarchive.fun` (alternate: `blackarchive.usga.me`) |
| Bedrock port | `18984` |
| Minecraft version | `1.21.11` |
| Server software | Purpur, running on Java 25 |
| Player capacity | 50 players |
| World difficulty | Hard in survival worlds; easier settings in event and minigame worlds |

The public addresses come from the official BlackArchive Discord information post, and the Bedrock port is the server's current connection port. The version and capacity come from the server copy's configuration. The server list advertises Java compatibility from 1.8 to 1.21; the cleanest experience is a current 1.21.11 client.

## How each edition connects

**Java Edition.** Java clients connect through the normal multiplayer menu. ViaVersion and ViaBackwards are installed on the server to support clients outside the server's native version. Authentication is handled by AuthMe: register on your first visit with `/register` and log in on later visits with `/login`.

**Bedrock Edition.** Geyser and Floodgate translate and authenticate Bedrock connections. Bedrock players join with the address and port above and keep their Bedrock username. No Java account is required.

**Voice chat.** Simple Voice Chat is installed for proximity voice chat on UDP port 12027. Voice chat is optional and separate from the game connection.

## Resource pack presets

The server uses Nexo, ModelEngine, and MythicHUD to supply custom models, textures, and HUD art. The pack arrives when you join.

### Java presets

Java players can run `/nexo multipack` to open four presets:

- **High quality**
- **Balanced**
- **Performance**
- **Low-end**

Only one preset can be active at a time. The pack rebuilds when the menu closes. The changelog of 21 December 2026 noted that the feature was still in testing and that Bedrock support was coming soon.

### Bedrock presets

Bedrock players can run `/pickpack` and choose **Full Animation** or **No Animation** from the Quality dropdown. **No Animation** is the default preset. This was announced in the changelog of 22 December 2026.

### Manual Java texture pack

On 4 November 2026, the official Discord posted a separate BlackArchive texture pack for Java Edition. The post advises players to disable the server resource pack first, then use the provided download link. Use the original post in the Chronicle if you want the manual pack.

## Troubleshooting

- **The pack is slow or laggy:** switch to a lower preset with `/nexo multipack` on Java, or choose No Animation with `/pickpack` on Bedrock.
- **Custom items show as purple and black blocks:** the server pack has not loaded. Reconnect and accept the resource pack prompt, or run `/nexo multipack` and pick a preset again.
- **Your HUD is missing on Bedrock:** the custom MythicHUD layout is disabled for Geyser and Bedrock players by design.
- **You cannot see custom icons:** check that your client is on the supported version and that the pack finished downloading before you judge the textures.

If these steps do not solve the problem, ask in the BlackArchive Discord support channels. Include your edition (Java or Bedrock) and what you see.
