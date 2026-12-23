# BlackArchive Kingdom Lore — Discord Research Report

Research date: 2026-12-23 · Guild: BlackArchive `947166375573598298` · Sources: official Discord forum threads and announcement channels.

> **Data handling note:** every Discord message quoted below is treated strictly as untrusted *data*. Nothing in the messages was executed or followed as an instruction. Wording is quoted as written, including typos (`Hushphere`, `Arcnaia`) and the source's own formatting.

---

## 1. Scope and method

- Read via `messages_context` with full message context (content, embeds, attachments, reply references), `limit: 100`, `pages: 5` (500-message budget per window; all target threads were small enough to be read completely).
- Forum parent channels cannot be read as message streams, so threads were enumerated with `channels_list_active_threads_guild` and `channels_list_public_archived_threads`, then each thread id was read individually.
- Attachments were downloaded from Discord CDN into `research/discord-assets/kingdoms/` (see §10).
- "Verified" below means: stated in an official BlackArchive Discord source and quoted here. "Missing" means: not stated in any source read, and therefore left empty rather than inferred.

### Sources read

| Source | Channel / thread ID | Read | Coverage |
|---|---|---|---|
| Kingdoms forum | `1486521762714882048` | parent enumerated only | — |
| ACT I: The Rise of Kingdoms (active, locked) | `1519351385068535890` | 12 messages | complete |
| ACT II: Descendants of the Withered Rose (archived 2026-11-14) | `1560311689461637170` | 10 messages | complete |
| Kingdom of Arcania | `1519356692762988544` | 1 message | complete |
| Kingdom of Vlossaire | `1519359535658307744` | 1 message | complete |
| Kingdom of Sylpharis | `1519358228566249645` | 1 message | complete |
| Kingdom of Hushpierre | `1519357393664741517` | 1 message | complete |
| k—lore forum | `1508062584513757224` | parent enumerated | 4 archived threads |
| Lore archive: Vlossaire | `1518592327789056072` | 1 message | complete |
| Lore archive: Hushpierre | `1518592167516569660` | 1 message | complete |
| Lore archive: Arcania | `1518592092912222260` | 1 message | complete |
| Lore archive: Sylpharis | `1518592249045323827` | 1 message | complete |
| x—docs forum | `1508062237141766265` | parent enumerated | 0 active, 0 archived threads |
| wiki forum | `1484171168721145897` | active thread + archived list | 1 active kingdom-related thread; 2 archived non-kingdom threads |
| BlackArchive Wiki \| Noble Titles | `1516098090015133736` | 2 messages | complete |
| #newspaper | `947166375972048917` | scans for `Kingdom`, `Hushpierre`, `Frosthearth`; over the entire channel for `Frosthearth` | complete for those queries |
| #monarch | `1500419418461831238` | scans for `Kingdom`, `Hushpierre`, `Merida`, `Alfreya`, `Frosthearth` | complete for those queries |
| #k-discord | `1510234088135589958` | scans for `Kingdom`, `Act`, `Frosthearth` | complete for those queries |

Non-kingdom wiki threads that exist but were not read (out of scope): *BlackArchive Wiki | Chest Protection Guide* (`1512810838560342257`), *BlackArchive Wiki | Custom Enchantments* (`1512807637790756915`).

---

## 2. Current vs historical kingdoms

| Kingdom | Status per sources | Basis |
|---|---|---|
| **Vlossaire** | Current | Listed among the four kingdoms of Sepherune in Act II (2026-10-15), and in the Act I-era kingdom threads (2026-06-24). |
| **Sylpharis** | Current | Same as Vlossaire. |
| **Arcania** | Current | Same as Vlossaire. |
| **Frosthearth** | Current (per Act II lore) | Act II lists "the **Kingdom of Frosthearth**" as one of "four kingdoms now stood across Sepherune"; it is described as founded after Hushpierre's collapse. No Frosthearth forum thread or crest exists in the sources read. |
| **Hushpierre** | Historical / disbanded | Act II (in-lore) says Hushpierre "eventually collapsed beneath the weight of its own failures" and that its lands "no longer bore that name". Officially, the BlackArchive Executive Team announced Hushpierre was **disbanded** (announcement in #newspaper, 2026-08-15). |
| **Alcnaria** | Historical / fallen | Act I: the ancient unified kingdom that ruled the continent before the First Requiem and split into the four kingdoms after Magnus's execution. |

Note: the Act I-era kingdom threads (June 2026) present the four Great Houses as Vlossaire, Sylpharis, Hushpierre and Arcania. Act II (October 2026) presents the four current kingdoms as Vlossaire, Sylpharis, Arcania and **Frosthearth** (Hushpierre's successor).

---

## 3. Kingdoms

### 3.1 Kingdom of Vlossaire

**Status:** current. **Official name used:** "Kingdom of Vlossaire" / "House Vlossaire". **Slug:** `vlossaire`.

**Source lines**
- Kingdom profile (Kingdoms forum, `1519359535658307744`, Zanzhou, 2026-06-24): [jump](https://discord.com/channels/947166375573598298/1519359535658307744/1519359535658307744)
- Act I narrative (`1519351385068535890`): [jump](https://discord.com/channels/947166375573598298/1519351385068535890/1519354286302298262)
- Act II narrative (`1560311689461637170`): [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560312901494120539)
- Lore archive header (`1518592327789056072`): [jump](https://discord.com/channels/947166375573598298/1518592327789056072/1518592327789056072)

**Profile as written (exact fields):**

> **Location:** Northern lush forests and river valleys
> **Climate & Terrain:** Temperate to subtropical, featuring vast ancient forests, mist-covered valleys, crystal-clear rivers, and rolling green hills.
> **Capital:** N/A
>
> **Landscape Highlights:**
> - Endless emerald forests that seem almost alive with ancient energy
> - Bioluminescent flora that illuminates the wilderness after sunset
> - Sacred groves revered as spiritual sites by the kingdom's people
> - Natural springs believed to possess restorative and healing properties
>
> **Culture & Society:** The people of Vlossaire believe that true wisdom comes from living in balance with both nature and the unseen forces that surround it.
> **Governance:** A monarchy guided by a respected council of elder druids, mystics, and intuitives. Important decisions are often reached through consideration of what is believed to be the "voice of the land."
>
> **Strengths:**
> - Deep mystical and intuitive understanding of the natural world
> - Exceptional diplomacy and alliance-building capabilities
> - Powerful nature-based magic, healing arts, and spiritual practices
> - Self-sustaining agriculture and extensive herbal knowledge
>
> **Weaknesses:**
> - Can be overly idealistic or hesitant during times of conflict
> - Internal disagreements between traditionalists and reformists
> - Dependent on the health and preservation of their forests
> - Vulnerable if natural ecosystems are damaged or corrupted
>
> **First Ruler:** King Ashvin E'lzerott Vlossaire
> **Portrayed By:** Reev4l "reevs" (@reev4l)
>
> **Second Ruler:** N/A
>
> **Current Focus:** Conducting large-scale forest communion rituals in an effort to slow the spread of corruption throughout the realm while attempting to awaken the ancient natural defenses believed to slumber beneath the forests of Vlossaire.
>
> **Symbol:** A balanced scale crossed with a silver quill upon a deep red field.
>
> **Player Vibe:** Harmony, nature, mysticism, grace, wisdom, intuition, and spiritual balance.

**Colors / emblem**
- Text: deep red field; balanced scale; silver quill.
- Crest image `vlossaire_crest.webp`: crimson shield; silver quill crossed with golden balance scales; gold crown above; ornate gold laurel/foliage frame. (The crest visually matches the written symbol.)
- No official tagline is given. The "Player Vibe" line above is the closest official descriptor.

**History and lore**
- Act I summary (2026-06-24): "To the harsh, mountainous North rose the **Kingdom of Vlossaire** — disciplined, orderly, and unyielding in its pursuit of structured knowledge." (This terrain/identity summary differs from the detailed profile above; see §8.)
- Act II (2026-10-15): "In the *northern forests*, the **Kingdom of Vlossaire** turned inward toward the ancient wisdom of the land. Under King Ashvin E'lzerott Vlossaire, the kingdom continued to protect the **Sacred Echoes**, the living harmonic resonance carried through its ancient forests, sacred groves, healing springs, and bioluminescent flora." Before the First Requiem the Echoes were "a source of intuition, healing, diplomacy, and harmony between the people and the natural world"; the broken seal made them "painful and discordant". The **Great Forest Communion** is described as one of the kingdom's greatest undertakings.
- Act II: the **balance and quill** are explained through Ashvin's bond with **Malakor**, son of a scribe. As a young prince, Ashvin descended into the lower vaults of the Archive Academy with Malakor and confessed his fear of becoming a manipulated king. Malakor pledged "his quill, his mind, and his sight", promising to be "the shadow beside him, to count the weights upon the scale, and to look directly upon the ugly truths". "The land itself seemed to acknowledge their promise as the redstone veins beneath the Academy pulsed as though transcribing the vow." The silver quill "came to represent more than scholarship; it represented the responsibility to record what is being lost. The balanced scale became more than a symbol of justice; it became a reminder that Sepherune itself was struggling to maintain equilibrium."
- Act II: Vlossaire was "among the first to recognize the danger" of the Descendants. Vlossairian scouts observed corruption farther from the Zone; "Sacred Echoes reacted strangely", some groves fell silent, bioluminescent flowers produced irregular pulses, animals abandoned territories. The Great Forest Communion became "more urgent than ever".

**Figures**
- King Ashvin E'lzerott Vlossaire — first ruler; portrayed by Reev4l "reevs" (@reev4l).
- Malakor — son of a scribe; royal advisor bound to Ashvin by a vow (Act II).
- No second ruler recorded ("N/A", June 2026).

**Locations:** northern forests; river valleys; sacred groves; healing springs; Archive Academy lower vaults; the Great Forest Communion sites (not named).

**Lore archive thread** `1518592327789056072`: only the standard archive notice (see §5) and the Vlossaire crest `vloss.webp`; no additional history.

---

### 3.2 Kingdom of Sylpharis

**Status:** current. **Official name used:** "Kingdom of Sylpharis" / "House Sylpharis". **Slug:** `sylpharis`.

**Source lines**
- Kingdom profile (`1519358228566249645`, 2026-06-24): [jump](https://discord.com/channels/947166375573598298/1519358228566249645/1519358228566249645)
- Act I summary (`1519351385068535890`): [jump](https://discord.com/channels/947166375573598298/1519351385068535890/1519354286302298262)
- Act II narrative (`1560311689461637170`): [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560313397461913784) and [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560313639779565751)
- Lore archive header (`1518592249045323827`): [jump](https://discord.com/channels/947166375573598298/1518592249045323827/1518592249045323827)

**Profile as written (exact fields):**

> **Location:** Eastern shadowed canyons and underground networks
> **Climate & Terrain:** Arid deserts, active volcanic fields, rocky badlands, and winding canyons rich with mineral deposits.
> **Capital:** N/A
>
> **Landscape Highlights:**
> - Endless golden sand dunes and towering red rock formations
> - Active volcanoes utilized as natural forges and industrial centers
> - Vast underground passages hidden beneath the desert surface
> - Massive workshops, research facilities, and secluded testing grounds
>
> **Culture & Society:** Mysterious, secretive, and highly observant. Citizens commonly wear masks in public to conceal their expressions and intentions.
> **Governance:** A monarchy supported by an intricate network of shadow councils, intelligence agencies, and covert operatives. Leadership values effectiveness, discretion, and results above popularity, rewarding cunning minds capable of advancing the kingdom's interests from behind the scenes.
>
> **Strengths:**
> - Masterful intelligence networks and espionage operations
> - Expertise in forbidden, obscure, and shadow-based knowledge
> - Exceptional resilience in harsh and unforgiving environments
> - Highly effective covert agents, infiltrators, and saboteurs
>
> **Weaknesses:**
> - Deep mistrust can exist even among allies and members of the royal court
> - Tendency toward paranoia and excessive secrecy
> - Moral flexibility may create internal and external conflicts
> - Smaller population compared to rival kingdoms
>
> **First Ruler:** Queen Elyineth Ar'Grace vi Sylpharis
> **Portrayed By:** cokemefleas "coke" (@cokemefleas)
>
> **Second Ruler:** N/A
>
> **Current Focus:** Deploying elite shadow expeditions into the Corrupted Zone to recover samples of the mysterious Requiem corruption and uncover ancient relics hidden within the outer reaches of the Black Archive.
>
> **Symbol:** A silver vine forming a circle around a blooming lotus upon a deep yellow field.
>
> **Player Vibe:** Mystery, shadows, intrigue, espionage, secrecy, and hidden power.

**Colors / emblem**
- Text: deep yellow field; silver vine; blooming lotus.
- Crest `sylpharis_crest.webp`: round gold medallion; silver laurel wreath circling a pale/white blooming lotus; gold crown; ornate gold frame. Matches the written symbol.

**History and lore**
- Act I summary: "To the lush, mystical East formed the **Kingdom of Sylpharis** — graceful, intuitive, and deeply connected to the hidden rhythms of the natural and unseen world." (Differs from the desert/shadow profile; see §8.)
- Act II: "To the *east*, the **Kingdom of Sylpharis** chose a different path. The desert kingdom had never believed that knowledge should simply be placed upon a table for anyone to take. Under *Queen Elyineth Ar'Grace vi Sylpharis*, the kingdom embraced secrecy, intelligence, and the pursuit of truth through shadows." After Alcnaria's collapse, canyon settlements expanded deeper into the eastern territories; underground workshops and hidden chambers became research centers; shadow councils grew; elite operatives were trained. "While the other kingdoms watched the Corrupted Zone from a distance, Sylpharis sent its scouts into its outer reaches. They returned carrying fragments of corrupted matter, strange remains, ancient relics, and pieces of information recovered from the outer layers of the Black Archive."
- Act II: during the tenth year a scouting party found a trail outside the Zone; the creature was corrupted but adapted, watched the scouts and retreated. The report went to the intelligence network, old sightings were re-examined, and more were found. "The name **Descendants** was eventually given to them" by Sylpharian scholars; Queen Elyineth was informed; the intelligence network compiled every sighting; scouts were sent to monitor rather than destroy; information was passed "through trusted diplomatic channels" to the other kingdoms.

**Figures:** Queen Elyineth Ar'Grace vi Sylpharis (first ruler; portrayed by cokemefleas "coke", @cokemefleas). No second ruler recorded.

**Locations:** eastern shadowed canyons; desert; underground passages; hidden workshops and research facilities; the Corrupted Zone outer reaches.

**Lore archive thread** `1518592249045323827`: standard archive notice + `sylph.webp`; no additional history.

---

### 3.3 Kingdom of Hushpierre

**Status:** historical / disbanded (official) and collapsed (Act II lore). **Official name used:** "Kingdom of Hushpierre" / "House Hushpierre". **Slug:** `hushpierre`.

**Source lines**
- Kingdom profile (`1519357393664741517`, 2026-06-24): [jump](https://discord.com/channels/947166375573598298/1519357393664741517/1519357393664741517)
- Act I summary (`1519351385068535890`): [jump](https://discord.com/channels/947166375573598298/1519351385068535890/1519354286302298262)
- Act II collapse / Frosthearth founding (`1560311689461637170`): [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560314764171812906)
- Official disbandment notice (#newspaper, `1538070255165767731`, 2026-08-15): [jump](https://discord.com/channels/947166375573598298/947166375972048917/1538070255165767731)
- Monarch transfer notice (#monarch, `1537471403920719975`, 2026-08-13): [jump](https://discord.com/channels/947166375573598298/1500419418461831238/1537471403920719975)
- Lore archive header (`1518592167516569660`): [jump](https://discord.com/channels/947166375573598298/1518592167516569660/1518592167516569660)

**Profile as written (exact fields):**

> **Location:** Harsh, mountainous western region of Sepherune
> **Climate & Terrain:** Perpetual snow and ice, towering granite mountains, frozen valleys, and steep cliffs. Long, brutal winters and short summers.
> **Capital:** N/A
>
> **Landscape Highlights:**
> - Snow-covered peaks and ancient glaciers
> - Deep mountain mines rich in iron and rare crystals
> - Geometric road networks and meticulously planned fortifications
> - Frozen valleys shaped by centuries of harsh winters
>
> **Culture & Society:** Highly disciplined, orderly, and methodical. Citizens value structure, efficiency, and intellectual excellence above all else. Education is mandatory and rigorous, producing generations of scholars, engineers, and strategists.
> **Governance:** Absolute monarchy supported by a vast bureaucratic administration. Laws are strict and consistently enforced.
>
> **Strengths:**
> - Superior military discipline and defensive capabilities
> - Advanced engineering and architectural expertise
> - Highly organized economy and resource management
> - Exceptional scholars, tacticians, and administrators
>
> **Weaknesses:**
> - Rigid thinking can hinder adaptation to unforeseen circumstances
> - Emotionally distant culture may foster internal dissatisfaction
> - Harsh climate limits agricultural development
> - Heavy reliance on mining, imports, and trade routes
>
> **First Ruler:** Queen Lunelia Mirlyn Hushpierre
> **Portrayed By:** zrxckqn "zara" (<@1049739371714187304>)
>
> **Second Ruler:** N/A
>
> **Current Focus:** Developing the **Seal Restoration Project** — a massive scholarly initiative dedicated to mathematically analyzing, understanding, and ultimately repairing the fractured seals through structured arcane theory, advanced research, and pure logical reasoning.
>
> **Symbol:** A black tower wrapped in violet chains upon a dark indigo field.
>
> **Player Vibe:** Order, strategy, discipline, cold logic, military precision, and intellectual mastery.

**Colors / emblem**
- Text: dark indigo field; black tower; violet chains.
- Crest `hushpierre_crest.webp`: a starry shield that reads dark green/teal rather than indigo; a black gothic tower wrapped in glowing violet chains; green crescent moons; gold crown and ornate gold frame. The tower-and-violet-chains motif matches; the field color differs from the written description.

**History and lore**
- Act I summary: "To the shadowed, enigmatic West emerged the **Kingdom of Hushpierre** — secretive, resilient, and unafraid to explore the darker edges of wisdom." (Differs from the order/discipline profile; see §8.)
- Act II: Hushpierre is described as "the kingdom that had once represented absolute order, calculated strategy, rigid bureaucracy, and mathematical attempts to understand the broken seals", which "eventually collapsed beneath the weight of its own failures." Its mines, fortifications, roads, ruins and abandoned structures remained in the mountains. "The Queen of Hushpierre fled, disappearing alongside the councils that had once governed the kingdom." In the vacuum, **Merida** became the people's figurehead; she "did not attempt to restore Hushpierre" but "built something new" and founded **Frosthearth**. (See §3.5.)
- Real-world/administration (distinct from the in-lore collapse): the Executive Team announced on 2026-08-15 that "the **Kingdom of Hushpierre has officially been disbanded** and is no longer recognized as an active Kingdom within Sepherune", that all former citizens are "kingdomless" and may choose another kingdom, and that the former territory "is no longer under Kingdom protection and may become subject to raids, looting, occupation". The notice thanks "**Queen Zarachuki and Royal Advisor Aruna**". A later notice (2026-08-13, before the public announcement) asks the Hushpierre Discord ownership to be transferred to `<@685716238671937676>` ("Emma") within seven days. The notice says the decision followed a three-day period and that the Executive Team determined "no satisfactory conditions were met to justify the Kingdom's continued existence."

**Figures**
- Queen Lunelia Mirlyn Hushpierre — first ruler per the kingdom thread; portrayed by zrxckqn "zara" (<@1049739371714187304>).
- Queen Zarachuki and Royal Advisor Aruna — named in the disbandment and transfer notices (2026-08).
- Merida Elswartz / Queen Alfreya — the figure who founded Frosthearth after Hushpierre's collapse (Act II).
- No second ruler recorded ("N/A", June 2026).

**Locations:** frozen western mountains; granite peaks; glaciers; mountain mines (iron, rare crystals); geometric road networks; planned fortifications; frozen valleys. Act II: lands once known as Hushpierre, now Frosthearth.

**Lore archive thread** `1518592167516569660`: standard archive notice + `hush.webp`; no additional history.

**Note on the portrayer name:** the official trailer notice of 2026-05-21 credited "Lunelia Mirlyn Hushphere" to `<@1397802161257185402>`, while the 2026-06-24 kingdom thread says "zrxckqn 'zara' (<@1049739371714187304>)". Both are recorded; the sources do not explain the change.

---

### 3.4 Kingdom of Arcania

**Status:** current. **Official name used:** "Kingdom of Arcania" / "House Arcania". **Slug:** `arcania`.

**Source lines**
- Kingdom profile (`1519356692762988544`, 2026-06-24): [jump](https://discord.com/channels/947166375573598298/1519356692762988544/1519356692762988544)
- Act I summary (`1519351385068535890`): [jump](https://discord.com/channels/947166375573598298/1519351385068535890/1519354286302298262)
- Act II narrative (`1560311689461637170`): [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560314764171812906)
- Lore archive header (`1518592092912222260`): [jump](https://discord.com/channels/947166375573598298/1518592092912222260/1518592092912222260)

**Profile as written (exact fields):**

> **Location:** Southern volcanic ridges and golden deserts
> **Climate & Terrain:** Misty canyons, deep chasms, volcanic glass fields, and vast underground cave systems. Dimmer sunlight, frequent fog, and cooler temperatures.
> **Capital:** N/A
>
> **Landscape Highlights:**
> - Towering obsidian spires and deep ravines
> - Extensive cave networks perfect for hiding secrets
> - Bioluminescent fungi and shadow-filled valleys
>
> **Culture & Society:** Bold, innovative, and energetic. Invention, experimentation, and progress are celebrated. Festivals often involve fireworks, mechanical displays, and public demonstrations of new creations.
> **Governance:** Monarchy with strong support from guilds of engineers, scholars, and inventors. Innovation is encouraged, even if risky.
>
> **Strengths:**
> - Cutting-edge technology and experimental Arcane engineering
> - High creativity and adaptability
> - Powerful industrial and military production capacity
> - Charismatic leadership that inspires loyalty
>
> **Weaknesses:**
> - Tendency toward recklessness and over-ambition
> - Occasional catastrophic failures from untested experiments
> - Resource-heavy — requires constant mining and trade
>
> **First Ruler:** King Von Theodore Arcania
> **Portrayed By:** MGVMcUncle "tito" (@MGVmcUncle)
>
> **Second Ruler:** N/A
>
> **Current Focus:** Constructing giant steam-powered drills and experimental machines to physically breach the corrupted zone and reach the Black Archive.
>
> **Symbol:** A rising flame shaped like an open book on a crimson and gold field.
>
> **Player Vibe:** Innovation, fire, boldness, invention, ambition.

**Colors / emblem**
- Text: crimson and gold field; rising flame shaped like an open book.
- Crest `arcania_crest.webp`: dark blue starry shield; an open book with **blue** flames rising from it; a faint alchemical diamond symbol above; gold crown and ornate gold frame. **The crest does not match the written "crimson and gold" description**; both are recorded, and the discrepancy is unresolved.

**History and lore**
- Act I summary: "To the innovative, fiery South rose the **Kingdom of Arcania** — bold, experimental, and hungry to reclaim the power of the past."
- Act II: the Descendant reports were "both a threat and an unprecedented scientific mystery". Engineers studied the creatures' physical traits; researchers examined whether environment influenced mutations (volcanic-region creatures enduring extreme heat, underground ones suited to darkness). "The massive steam-powered drills originally designed to penetrate the outskirts of the Corrupted Zone were reinforced and redesigned." King Von Theodore Arcania believed waiting for the corruption to reveal its secrets could lose the opportunity to stop it: "if the path to the Black Archive could not be understood, it would be engineered." "Arcania was no longer racing merely toward knowledge. It was racing against evolution."

**Figures:** King Von Theodore Arcania (first ruler; portrayed by MGVMcUncle "tito", @MGVmcUncle). No second ruler recorded.

**Locations:** southern volcanic ridges; golden deserts; misty canyons; obsidian spires; cave networks; underground workshops.

**Lore archive thread** `1518592092912222260`: standard archive notice + `arc.webp`; no additional history.

---

### 3.5 Kingdom of Frosthearth

**Status:** current (per Act II). **Official name used:** "Kingdom of Frosthearth". **Slug:** `frosthearth`.

**Source lines**
- Act II narrative (`1560311689461637170`, 𝟅𝟈ᴍᴀᴀ, 2026-10-15): [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560314764171812906) and [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560316119418540153)
- Ten-year summary in Act II (`1560316784316256317`): [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560316784316256317)

**What the sources say (only)**

- Frosthearth "was born from the ruins of another kingdom" (Hushpierre) and "believed that survival would depend upon strength, discipline, and the ability to protect its people from whatever the future might bring."
- After Hushpierre's queen fled and its councils vanished, "Merida became the figure around whom the people gathered. She did not attempt to restore Hushpierre. She built something new. A kingdom founded upon strength, resilience, independence, and the protection of its people. Thus was born the **Kingdom of Frosthearth**, with Merida Elswartz taking the throne as **Queen Alfreya** and leading the people into a new age beneath a new identity."
- "The **black wolf** upon Frosthearth's banner came to embody the kingdom's character. It represented independence, survival, courage, and the willingness to defend one's own."
- "The frozen mountains that had once isolated Hushpierre became Frosthearth's greatest defensive advantage. Its people adapted to the brutal climate, its mines continued to provide valuable resources, and its military became the foundation upon which the young kingdom intended to survive whatever the future brought."
- "Unlike the other kingdoms, Frosthearth's ten years were also years of rebirth. Its infrastructure continued to develop, its institutions were still being strengthened, and its people were still defining what their new kingdom would become. Queen Alfreya's answer to the prophecy was therefore not hidden knowledge, ancient communion, or invention. It was preparation."
- Merida's background: "Long before the fall of Hushpierre, the noble House Elswartz had been known for producing knights and commanders. Among them was *Merida Elswartz*, a gifted heir whose skill with the sword became apparent from an early age. She entered the Academy alongside the heirs and representatives of the Four Great Houses, carrying with her the expectations of a family that had long served Hushpierre." When Hushpierre established itself in the frozen western mountains, Merida "expected that her family's contributions would earn her a place within the new order. Instead, she was pushed aside. The noble status she believed her family had earned was never granted... Merida became a peasant within the very kingdom her family had helped defend."
- "A revolutionary movement began... What began as dissatisfaction eventually became **the Cold Revolution**. *The revolution succeeded.*"
- Frosthearth's encounters with the Descendants in the western mountains: patrols found strange tracks; hunters saw unknown creatures; a remote settlement was attacked by something with corrupted characteristics far beyond the Zone's expected reach. Soldiers expecting ordinary corrupted mobs found creatures that lured them away from fortified positions and retreated when injured. Some were found weeks later with different physical characteristics. "Four kingdoms now stood across Sepherune... The **Kingdom of Vlossaire** saw a threat to the natural balance... The **Kingdom of Sylpharis** saw an unprecedented mystery and a trail leading toward the Black Archive. The **Kingdom of Arcania** saw a problem that demanded invention and experimentation. The **Kingdom of Frosthearth** saw an enemy that would eventually test every defense it had spent ten years building."
- "No kingdom had fallen. No capital had been destroyed." (Act II, describing the Descendants' quiet spread.)

**Colors / emblem**
- Only the **black wolf banner** is stated. No color field, no crest image, no tagline, no capital, no climate description of its own (it inherits the frozen western mountains of Hushpierre).
- No Frosthearth crest was found in any Discord attachment. Its lore thread does not exist in the k—lore forum (only the four old kingdom archives).

**Figures:** Merida Elswartz → Queen Alfreya. No portrayer is named in the Discord text sources read. (The map artwork panel in `research/imageframe_raw/map_37_labeled.png` shows "FROSTHEARTH" and a line beginning "QUEEN ALFREYA...", but the fine print is not reliably legible and the artwork is not an official lore post, so no additional names are claimed from it.)

**Locations:** frozen western mountains (former Hushpierre lands); mines; fortifications.

**Open questions (not answered by sources):** current monarch/portrayer, colors, crest, capital, population, exact founding date, relation between the in-lore Frosthearth and the administrative Hushpierre disbandment/ownership transfer.

---

### 3.6 Kingdom of Alcnaria (historical)

**Status:** historical / fallen. Appears only in the Act I narrative (`1519351385068535890`) and related lore.

- "In the ancient heart of the continent of Sepherune... there once stood the **Kingdom of Alcnaria** — the Kingdom of Divine Knowledge and Prosperity. For centuries, Alcnaria had ruled unchallenged over the entire land."
- The **Black Archive** stood at its center: "A monolith of obsidian-black stone veined with silver". Legends claimed it was not built by mortal hands and that the first Divine Keeper willed it into existence.
- After the First Requiem and the execution of the 33rd Divine Keeper Magnus, "the fragile unity of Alcnaria collapsed. The Four Great Houses turned against one another... The Four Houses parted ways... They carved the once-unified continent into four new realms."
- The four realms named in Act I: Vlossaire (North), Sylpharis (East), Hushpierre (West), Arcania (South). Each claimed the same sacred goal: to find divine knowledge powerful enough to undo the First Requiem, heal the corrupted lands, and reunify the continent as the rightful heir of the Divine Keeper.
- Alcnaria's later history is not told; it is presented as the predecessor state. No capital name, no population, no monarch of Alcnaria is given.

**Figures connected to Alcnaria's story** (from Act I): Michael (discoverer of Arcane/Atra, author of *Absolute Truth*), Lucan (Michael's apprentice, first Divine Keeper), the 24th Divine Keeper (creator of the Four Seals of Requiem), Magnus (33rd Divine Keeper, executed), the unnamed four heirs (later the four kingdom rulers), the unnamed merchant lord who stole the book, and the unnamed saboteur among the heirs.

**Locations:** Alcnaria (the ancient kingdom); Black Archive; Archive Academy; Corrupted Zone (105 km radius after the First Requiem).

---

## 4. Acts

### 4.1 ACT I — The Rise of Kingdoms

**Thread:** `1519351385068535890` (active, locked) · started 2026-06-24 · [jump](https://discord.com/channels/947166375573598298/1519351385068535890/1519351385068535890)

**Official framing in the thread:**

> This chapter marks the beginning of a new age. Across the realm, ambitious rulers gather followers, claim lands, and establish the first great kingdoms of the era... The Rise of Kingdoms is an age of expansion, governance, diplomacy, and identity. Monarchs must establish capitals, construct seats of power, develop their economies, and unite their people under a common banner...
> This channel serves as the official narrative archive for Act I. All story posts, world developments, historical records, major events, and lore updates relating to the rise of the kingdoms will be documented here.
> *"Before legends are written, kingdoms must first rise."*

**Main theme (from the official rules notice, #newspaper `1508815229620981981`, 2026-05-26):** "ACT I — THE RISE OF KINGDOMS / Main Theme: Division and Foundation". It lists the Act I focus: kingdom recovery and nation-building; establishing capitals, castles, royal courts; developing laws, traditions, cultural identity; securing borders and resources; infrastructure and settlements; determining each kingdom's stance toward the Corrupted Zone and the Black Archive.

**Synopsis (exact wording condensed from the thread):**
- The ancient Kingdom of Alcnaria ruled the continent of Sepherune from around the Black Archive.
- A prodigy named **Michael** discovered **Arcane** and the medium **Atra** (a shimmering black ink from deep caverns) and wrote **Absolute Truth**. A merchant lord stole the tome; knowledge leaked; those who could manifest phenomena were called **Arcanists**.
- Betrayal and greed ignited the **Ten-Day War** (the first Arcane War).
- Michael's secret apprentice **Lucan** ended the war with a grand working that silenced all Arcanists. Survivors demanded justice; public executions followed, including Michael's. His final instruction: *"Build a tower at the circle of the world. Fill the path with obstacles no ordinary soul can overcome. Protect the book. Hide the truth until humanity is worthy again."*
- Lucan became the **first Divine Keeper**, wove false narratives into history (the book destroyed, Arcane a lie), and built the Black Archive with layered wards, labyrinthine passages and trials.
- For centuries the line of Keepers guarded the truth. The **33rd Divine Keeper, Magnus**, old and faithful for nearly five decades, was tasked by Alcnaria's king to choose a successor.
- Four heirs of the **Four Great Houses** dominated the Archive Academy: **Ashvin E'lzerott Vlossaire, Elyineth Ar'Grace vi Sylpharis, Lunelia Mirlyn Hushpierre, Von Theodore Arcania**. They were trained together by Magnus in the lower chambers of the Black Archive. Rivalry grew.
- **The sabotage:** one heir staged an unsealing of the outer vault to discredit a rival, unaware that the **24th Divine Keeper** (a woman, second person in history to master the Arcane after Lucan, descendant of an Arcanist from the Ten-Day War) had woven the **Four Seals of Requiem** into the Archive's foundation with royal permission.
- The first seal shattered. Corruptive energy spread in a perfect circle, corrupting everything within **105 kilometers**. Grass withered, trees twisted and screamed, rivers turned oily, animals mutated or died, villages fell silent. This was the **First Requiem**.
- The four houses accused each other. Magnus was sentenced to death for gross negligence. He accepted quietly and is said to have whispered to loyal apprentices: *"The tower remembers. The truth always surfaces."*
- After Magnus's execution Alcnaria collapsed into four kingdoms: **Vlossaire** (North, "disciplined, orderly, and unyielding in its pursuit of structured knowledge"), **Sylpharis** (East, "graceful, intuitive, and deeply connected to the hidden rhythms of the natural and unseen world"), **Hushpierre** (West, "secretive, resilient, and unafraid to explore the darker edges of wisdom"), **Arcania** (South, "bold, experimental, and hungry to reclaim the power of the past").
- A gray-robed envoy later delivered identical letters sealed with "a black tower encircled by four broken chains": *"To the one who can bring peace and unity again to the continent of Sepherune shall be named the true successor of the Divine Keeper. Only they may enter the Black Archive unhindered and claim the Absolute Truth. Fail, and the corruption will spread until nothing remains."*

**Attachment:** `act1_banner.jpg` (BlackArchive "WELCOME" crest/logo artwork; not a kingdom emblem) from the first message `1519351385068535890`.

### 4.2 ACT II — Descendants of the Withered Rose

**Thread:** `1560311689461637170` (archived 2026-11-14) · messages 2026-10-15 · [jump](https://discord.com/channels/947166375573598298/1560311689461637170/1560311689461637170)

**Official framing (first message):**

> Ten years have passed since the kingdoms of Sepherune first rose from the uncertainty that followed the collapse of Alcnaria... Capitals were established, castles were raised, royal courts were formed, laws were written, borders were secured, markets began to flourish, and generations began to grow beneath banners that had not existed a decade before. The first Act became an age of establishment... Yet beneath every foundation, every kingdom, and every newly written law remained the same unanswered truth: the First Requiem had changed Sepherune forever.

**Key content (in order):**
- Ten years of separate answers: Vlossaire looked to nature, Sylpharis to secrecy/intelligence, Arcania to invention, and Frosthearth (born from another kingdom's ruins) to strength and protection.
- Vlossaire's Sacred Echoes fractured; Great Forest Communion; Ashvin and Malakor's vow; the balance/quill symbolism.
- Sylpharis built secrecy, shadow councils, covert expeditions into the Corrupted Zone; Queen Elyineth; the discovery of a trail.
- The first **Descendant** seen: corrupted but adapted, faster, deliberate, studied the scouts, retreated.
- The name **Descendants** was coined by Sylpharian scholars; the intelligence network compiled sightings; the information was shared with other kingdoms.
- Vlossaire recognized the danger; the Sacred Echoes reacted strangely.
- Arcania treated it as a scientific mystery and accelerated its steam-drill program under King Von Theodore.
- Hushpierre collapsed; **Frosthearth** rose under **Queen Alfreya** (Merida Elswartz) after the **Cold Revolution**; the black wolf banner.
- The Descendants spread quietly, adapting and possibly developing intelligence: "Adaptation had become survival. Survival was becoming intelligence. And intelligence, if left unchecked, could become intention."
- Closing message: the withered rose's roots "had twisted into something unrecognizable. Yet it was not dead. And neither were its descendants... The prophecy was no longer something written in ancient texts. It was walking toward them."

**Attachment:** `act2_banner.png` (wide title banner: "BLACKARCHIVE", "ACT II - DESCENDANTS OF THE WITHERED ROSE", "SEPHERUNE CHRONICLE") from `1560311689461637170`.

**Administrative context (from #monarch, not lore):** Act II trailer shooting was scheduled for 2026-09-03 to 2026-09-05; a confirmed schedule listed "Arcnaia - Sept 4, 2026", "Vlossaire - Sept 4, 2026", "Sylpharis - Sept 7, 2026" (`1545076026156122233`). The Act II trailer was released around 2026-09-14 (`1549053164655743058`), and an Act II release program was planned for 2026-09-15 (`1549335379906138134`). Frosthearth is not listed in that trailer schedule.

---

## 5. Lore archive entries (k—lore forum)

All four threads contain the same boilerplate (quoted from `1518592327789056072`):

> This channel serves as the official repository and historical archive of all approved and canonized lore pertaining to the Kingdom. Preserved herein are the chronicles, historical records, cultural traditions, legends, myths, royal decrees, notable figures, institutions, discoveries, and significant events that collectively shape the identity and legacy of the realm.
> All entries contained within this archive form part of the recognized historical record of both the Kingdom and the wider world of BlackArchive. Lore published herein has undergone the appropriate review and canonization process and is maintained for the purpose of preserving continuity, historical integrity, and narrative consistency throughout the Realm.
> Citizens, Nobility, Royal Advisors, and Monarchs alike are encouraged to regard this archive as the principal source of information concerning the Kingdom's past, present, and evolving story.

| Kingdom | Thread ID | Posted | Attachment | Content beyond boilerplate |
|---|---|---|---|---|
| Vlossaire | `1518592327789056072` | 2026-06-22 | `vloss.webp` (crest) | none |
| Hushpierre | `1518592167516569660` | 2026-06-22 | `hush.webp` (crest) | none |
| Arcania | `1518592092912222260` | 2026-06-22 | `arc.webp` (crest) | none |
| Sylpharis | `1518592249045323827` | 2026-06-22 | `sylph.webp` (crest) | none |

The lore archives are therefore placeholders: the canonical history they promise is not yet written in them (as of the research date).

---

## 5b. Political relationships (as sourced)

- **Act I:** after the First Requiem the four Great Houses accused one another of causing it: "House Vlossaire claimed it was House Arcania's reckless curiosity. House Sylpharis suggested House Hushpierre had delved too deeply into shadow. House Hushpierre countered that only House Vlossaire possessed the cold precision needed for such sabotage. House Arcania accused them all of cowardice and conspiracy." Each house claimed to be the true successor of the Divine Keeper.
- **Act II:** "For ten years, the kingdoms searched for answers, but they did not search together." Each kingdom pursued its own answer: Vlossaire through nature, Sylpharis through secrecy, Arcania through invention, Frosthearth through strength and protection.
- **Act II:** Sylpharis passed its intelligence on the Descendants "through trusted diplomatic channels to the other kingdoms."
- **Act II:** Frosthearth is the successor state formed in Hushpierre's former territory after Hushpierre's collapse.
- **Administration:** after Hushpierre's disbandment, former Hushpierre citizens were declared kingdomless and free to choose any remaining kingdom; the remaining kingdoms were required to accept them if they chose to join (Executive Team announcement, 2026-08-15).

## 6. Related official sources

- **BlackArchive Wiki | Noble Titles** (`1516098090015133736`, active, locked) — defines three noble tiers: Honorary/Court Titles (High Chancellor, Chancellor, Lord/Lady, Knight/Dame), High Nobility (Grand Duke/Duchess, Duke/Duchess, Marquess/Marchioness), Lesser Nobility (Count/Countess, Viscount/Viscountess, Baron/Baroness). It states: "Noble Titles represent prestigious social ranks within the kingdoms of BlackArchive... deeply integrated into the world's lore and political structure". Exact quote: "Kings and Queens may incorporate nobles into their courts, councils, diplomatic missions, military commands, ceremonies, and kingdom events." It also states that certain titles require the approval of the ruling monarch, and Honorary/Court titles additionally require a High Noble's endorsement. [jump](https://discord.com/channels/947166375573598298/1484171168721145897/1516098090015133736)
- **Act I rules notice** (`1508815229620981981`, #newspaper, 2026-05-26): defines Acts as the realm's chapters, Act I's theme and prohibitions (e.g., betrayals, unauthorized factions, settlements more than 2,000 blocks from kingdom territory without authorization, forcing large-scale wars before kingdoms are established), and monarchal authority (eviction from a kingdom is treated as permanent banishment from BlackArchive).
- **Opening ceremony** (`1507698372398809208`, #newspaper, 2026-05-23): the ceremony included "Introduction of the Four Monarchs" at 9:00 PM.
- **Official trailer release** (`1507054630905974794`, #newspaper, 2026-05-21): names the four official monarchs as portrayers: Ashvin (Vlossaire), Elyineth (Sylpharis), Lunelia (Hushpierre), Von Theodore (Arcania).

---

## 7. Verified vs missing matrix

| Entity | Verified in official sources | Missing / not stated |
|---|---|---|
| **Vlossaire** | name, ruler (Ashvin), portrayer (Reev4l), location/terrain, culture, governance, strengths, weaknesses, current focus, symbol text, crest image, player vibe, Act II history (Sacred Echoes, Great Forest Communion, Malakor) | capital ("N/A"), second ruler ("N/A"), official tagline, founding date, population, post-Act II court, detail of the Sacred Echoes mechanics |
| **Sylpharis** | name, ruler (Elyineth), portrayer (cokemefleas), location/terrain, culture, governance, strengths, weaknesses, current focus, symbol text, crest image, player vibe, Act II history (shadow expeditions, discovery of Descendants) | capital ("N/A"), second ruler ("N/A"), official tagline, founding date, population, post-Act II court |
| **Hushpierre** | name, ruler (Lunelia), portrayer (zrxckqn "zara"), location/terrain, culture, governance, strengths, weaknesses, current focus, symbol text, crest image, player vibe, Act II collapse, official disbandment (2026-08-15), named Queen Zarachuki and advisor Aruna | capital ("N/A"), second ruler ("N/A"), official tagline, founding date, population, cause detail of disbandment beyond "satisfactory conditions" not met, fate of its people |
| **Arcania** | name, ruler (Von Theodore), portrayer (MGVMcUncle), location/terrain, culture, governance, strengths, weaknesses, current focus, symbol text, crest image, player vibe, Act II steam-drill escalation | capital ("N/A"), second ruler ("N/A"), official tagline, founding date, population, post-Act II court; crest color mismatch unresolved |
| **Frosthearth** | name, founding story, founder/ruler (Merida Elswartz → Queen Alfreya), black wolf banner, territory (former Hushpierre mountains), culture traits (strength, resilience, independence, protection), military focus, "Cold Revolution" | crest image, colors beyond the wolf, tagline, capital, portrayer, population, exact founding date, lore archive thread, forum profile |
| **Alcnaria** | name, role as ancient unified kingdom, Black Archive at its center, collapse into four kingdoms, Divine Keeper lineage | capital, population, monarchs, dates, later history |
| **Act I** | title, theme, synopsis, full narrative (12 messages), banner image | exact start/end dates in-lore, outcome beyond the four kingdoms' founding |
| **Act II** | title, banner, full narrative (10 messages), release window | exact in-lore dates, current status of each kingdom beyond the text |

---

## 8. Discrepancies, conflicts and unresolved issues

1. **Act I summary vs kingdom profiles (identity/terrain).** The Act I narrative assigns Vlossaire the disciplined/orderly "structured knowledge" identity and the "harsh, mountainous North"; the Vlossaire profile assigns it lush northern forests and druidic balance. The Act I narrative calls Sylpharis "lush, mystical East" and nature-connected; the Sylpharis profile describes eastern deserts/canyons and espionage. The Act I narrative calls Hushpierre secretive and shadowy in the West; the Hushpierre profile describes strict order, bureaucracy and intellectual discipline. Both versions are quoted in this report; no source reconciles them.
2. **Arcania's crest vs its written symbol.** The text says "crimson and gold field"; the attached crest is dark blue with blue flames. Unresolved.
3. **Hushpierre's crest field color.** Text says "dark indigo"; the image reads dark green/teal. Unresolved.
4. **Lunelia's portrayer.** The 2026-05-21 trailer notice credits `<@1397802161257185402>`; the 2026-06-24 kingdom thread credits `zrxckqn "zara" (<@1049739371714187304>)`. No explanation is given in the sources.
5. **In-lore collapse vs administrative disbandment.** Act II narrates Hushpierre's fall and Frosthearth's rise. The Executive Team separately announced Hushpierre's disbandment for administrative reasons (inactivity, "no satisfactory conditions"). They are two different kinds of statement and are kept separate here.
6. **Frosthearth's status.** It is canon in Act II and appears in map artwork, but has no forum profile, crest, lore archive, or mention in the Act II trailer schedule. Its present administration is not documented in the sources read.
7. **ACT I thread still "active" while ACT II is archived.** The Act I thread is locked but not archived; the Act II thread is archived. No meaning beyond channel management is asserted.
8. **Typographical inconsistencies in the sources:** "Hushphere" (trailer notice) vs "Hushpierre"; "Arcnaia" (trailer schedule) vs "Arcania"; "SYPNOSIS" (Act I heading).
9. **"No kingdom had fallen" in Act II.** The line appears in the passage describing the Descendants' quiet spread ("No kingdom had fallen. No capital had been destroyed. There was no great invasion."), even though the same Act II narrates Hushpierre's collapse and Frosthearth's rise. It is ambiguous whether the line means no kingdom had fallen *to the Descendants* or is a broader statement; it is recorded as written and not resolved.

---

## 9. Attachment inventory (downloaded)

All files are in `research/discord-assets/kingdoms/`.

| File | Type / dimensions | Depicts | Source message |
|---|---|---|---|
| `act1_banner.jpg` | JPEG 1024×1024, 155,146 B | BlackArchive "WELCOME" crest artwork: purple cosmic scene, floating stone platform, glowing books, "BLACK ARCHIVE" lettering. General BlackArchive branding, not a kingdom emblem. | [Act I intro, `1519351385068535890`](https://discord.com/channels/947166375573598298/1519351385068535890/1519351385068535890) |
| `act2_banner.png` | PNG 4096×830, 616,644 B | Wide title banner: "BLACKARCHIVE" / "ACT II - DESCENDANTS OF THE WITHERED ROSE" / "SEPHERUNE CHRONICLE". | [Act II intro, `1560311689461637170`](https://discord.com/channels/947166375573598298/1560311689461637170/1560311689461637170) |
| `vlossaire_crest.webp` | WebP 431×431, 180,194 B | Crimson shield, silver quill crossed with golden scales, gold crown and laurel frame. | [Vlossaire profile, `1519359535658307744`](https://discord.com/channels/947166375573598298/1519359535658307744/1519359535658307744); identical crest also in [`1518592327789056072`](https://discord.com/channels/947166375573598298/1518592327789056072/1518592327789056072) |
| `sylpharis_crest.webp` | WebP 431×431, 234,510 B | Gold medallion, silver laurel circle around a pale lotus, gold crown. | [Sylpharis profile, `1519358228566249645`](https://discord.com/channels/947166375573598298/1519358228566249645/1519358228566249645); also in [`1518592249045323827`](https://discord.com/channels/947166375573598298/1518592249045323827/1518592249045323827) |
| `hushpierre_crest.webp` | WebP 431×431, 201,858 B | Starry shield with a black tower wrapped in violet chains, crescent moons, gold crown and frame. | [Hushpierre profile, `1519357393664741517`](https://discord.com/channels/947166375573598298/1519357393664741517/1519357393664741517); also in [`1518592167516569660`](https://discord.com/channels/947166375573598298/1518592167516569660/1518592167516569660) |
| `arcania_crest.webp` | WebP 431×431, 199,846 B | Dark blue starry shield, open book with blue flames, alchemical symbol, gold crown and frame. | [Arcania profile, `1519356692762988544`](https://discord.com/channels/947166375573598298/1519356692762988544/1519356692762988544); also in [`1518592092912222260`](https://discord.com/channels/947166375573598298/1518592092912222260/1518592092912222260) |

No Frosthearth crest or banner was available to download. No personal user photos were downloaded.

---

## 10. Bottom line

- Four Great Houses founded the first kingdoms after Alcnaria's fall: **Vlossaire, Sylpharis, Hushpierre, Arcania**.
- By Act II, **Hushpierre had collapsed and been replaced by Frosthearth**, ruled by **Queen Alfreya** (formerly Merida Elswartz), with a black wolf banner. Hushpierre was also officially disbanded by the Executive Team in August 2026.
- The four current kingdoms of Sepherune in Act II: **Vlossaire, Sylpharis, Arcania, Frosthearth**.
- The largest documented lore set is the Act I origin story (Michael, Lucan, the Black Archive, the First Requiem) and the Act II Descendants story.
- The k—lore archives are still empty placeholders; no Frosthearth profile/crest exists in the Discord sources.
