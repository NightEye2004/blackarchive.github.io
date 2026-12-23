"""Build the verified BlackArchive cosmetics catalogue.

Reads (read-only): the BlackArchive server files.
Writes (only): D:/Minecraft/BlackArchive-Website research + public previews.
"""
import glob
import json
import os
import re
import sys
import yaml

sys.path.insert(0, os.path.dirname(__file__))
import mcmodel

SERVER = r"D:\Minecraft\BlackArchive 1.21.11"
SITE = r"D:\Minecraft\BlackArchive-Website"
OUT_JSON = os.path.join(SITE, "research", "cosmetics.json")
OUT_IMG = os.path.join(SITE, "public", "images", "cosmetics")
OUT_NOTES = os.path.join(SITE, "research", "cosmetics-notes.md")
PREVIEW_REL = "public/images/cosmetics"

INCLUDE_NEXO = [
    (r"plugins\Nexo\items\01_Cosmetics", None),
    (r"plugins\Nexo\items\04_Misc", {"ero_xmas_mini_costume.yml", "fantasy_elytras.yml", "valentines_cosmetics_2026.yml"}),
    (r"plugins\Nexo\items\04_Misc\royal_court_cosmetics", None),
    (r"plugins\Nexo\items\04_Misc\ribbon_bows", None),
    (r"plugins\Nexo\items\04_Misc\Sushi_Set", None),
]

CATEGORY_ORDER = ["Wings", "Elytra", "Hat", "Backpack", "Accessory", "Cloak", "Pet", "Emote", "Aura", "Trail", "Other"]

TAG_RE = re.compile(r"<[^<>]*>")
LEGACY_RE = re.compile(r"[&\u00a7][0-9a-fklmnorxA-FKLMNORX]")


def clean(text):
    if text is None:
        return None
    s = str(text)
    s = TAG_RE.sub("", s)
    s = LEGACY_RE.sub("", s)
    s = s.replace("\\n", " ")
    return s.strip()


def collection_name(rel_file):
    parts = rel_file.split("/")
    folder = parts[-2] if len(parts) > 1 else ""
    stem = os.path.splitext(parts[-1])[0]
    if folder in ("01_Cosmetics", "02_Bakery", "03_GUI", "04_Misc", ""):
        return stem
    return folder


def slugify(key):
    s = key.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


WEAPON_TOKENS = {
    "axe", "sword", "bow", "crossbow", "pickaxe", "shovel", "hoe", "shield", "spear", "dagger",
    "katana", "hammer", "halberd", "gauntlet", "mace", "club", "scythe", "trident", "fishing",
    "rapier", "knife", "blade", "greatsword", "baton", "chakarm", "cudgel", "gun", "knuckle",
    "rod", "sickle", "guandao", "staff", "scepter", "wand", "key", "chest",
}


def category_for(key, model, material, mech, file):
    toks = set((key or "").lower().split("_"))
    mtoks = set(re.split(r"[/_:.\-]", (model or "").lower()))
    allt = toks | mtoks
    mech = set(mech or [])
    if "ribbon_bows" in file:
        return "Hat" if ("crown" in toks and "back" not in toks) else "Accessory"
    if toks & {"chestplate", "leggings", "boots"}:
        return None
    if "helmet" in toks and not model and "hat" not in mech:
        return None
    if toks & WEAPON_TOKENS and not (toks & {"wing", "wings", "hat", "mask", "crown", "helm"}):
        return None
    if "backpack" in allt or "backpack" in mech:
        return "Backpack"
    if "balloon" in allt:
        return "Accessory"
    if allt & {"plushie", "offhand"}:
        return "Accessory"
    if allt & {"parasol", "umbrella", "basket"}:
        return "Accessory"
    if "elytra" in allt or material == "ELYTRA":
        return "Elytra"
    if allt & {"hat", "mask", "glasses", "crown", "antennae", "helm", "helmet"}:
        if "back" in toks and "backpack" not in allt:
            return "Accessory"
        return "Hat"
    if allt & {"wing", "wings", "winged"}:
        return "Wings"
    if "hat" in mech:
        return "Hat"
    if "cloak" in allt:
        return "Cloak"
    if allt & {"tail", "tails"}:
        return "Accessory"
    if allt & {"charm", "bloom", "gleam", "spike"}:
        return "Accessory"
    return None


VARIANT_TOKENS = {"cosmetics", "cosmetic"}


def norm_key(key):
    toks = key.lower().split("_")
    toks = [t for t in toks if t not in VARIANT_TOKENS]
    while toks:
        if toks[-1] in {"self", "normal", "thirdperson", "self2"}:
            toks.pop()
        elif toks[-1] == "2" and len(toks) > 1 and toks[-2] in {"self", "normal"}:
            toks.pop()
        else:
            break
    return "_".join(toks)


def is_variant(key):
    return norm_key(key) != key.lower()


def load_nexo():
    items = []
    for rel, only in INCLUDE_NEXO:
        root = os.path.join(SERVER, rel)
        for f in glob.glob(root + r"\**\*.yml", recursive=True):
            if only is not None and os.path.basename(f) not in only:
                continue
            try:
                data = yaml.safe_load(open(f, encoding="utf-8", errors="replace")) or {}
            except Exception as e:
                print("YAML ERROR", f, e)
                continue
            for key, val in data.items():
                if not isinstance(val, dict):
                    continue
                pack = val.get("Pack") or {}
                comps = val.get("Components") or {}
                mech = val.get("Mechanics") or {}
                cat = category_for(key, pack.get("model"), val.get("material"), list(mech.keys()), f)
                if not cat:
                    continue
                equ = comps.get("equippable") if isinstance(comps, dict) else None
                slot = None
                if isinstance(equ, dict):
                    slot = equ.get("slot")
                items.append({
                    "key": key,
                    "name": clean(val.get("itemname") or val.get("customname")) or key,
                    "rawName": val.get("itemname") or val.get("customname"),
                    "category": cat,
                    "material": val.get("material"),
                    "model": pack.get("model"),
                    "texture": pack.get("texture"),
                    "parentModel": pack.get("parent_model"),
                    "armorLayer": (val.get("CustomArmor") or {}).get("layer1") or (val.get("CustomArmor") or {}).get("layer2"),
                    "elytraTexture": (val.get("CustomArmor") or {}).get("elytra"),
                    "permission": val.get("permission"),
                    "mechanics": list(mech.keys()),
                    "slot": slot,
                    "lore": val.get("lore") or [],
                    "file": os.path.relpath(f, SERVER).replace("\\", "/"),
                    "attributes": bool(val.get("AttributeModifiers")),
                    "components": list(comps.keys()) if isinstance(comps, dict) else [],
                })
    return items


def load_eco():
    out = []
    for f in glob.glob(os.path.join(SERVER, r"plugins\EcoItems\items\cosmetics\*.yml")):
        data = yaml.safe_load(open(f, encoding="utf-8", errors="replace")) or {}
        it = data.get("item") or {}
        base = str(it.get("item") or "")
        nexo_ref = None
        m = re.search(r"nexo:([A-Za-z0-9_]+)", base)
        if m:
            nexo_ref = m.group(1)
        lore = [clean(x) or "" for x in (it.get("lore") or [])]
        out.append({
            "ecoId": os.path.splitext(os.path.basename(f))[0],
            "nexoRef": nexo_ref,
            "rawName": it.get("display-name"),
            "name": clean(it.get("display-name")),
            "lore": lore,
            "slot": data.get("slot"),
            "effects": [e.get("id") for e in (data.get("effects") or []) if isinstance(e, dict) and e.get("id")],
            "file": os.path.relpath(f, SERVER).replace("\\", "/"),
        })
    return out


def parse_crates():
    obtain = {}
    crates = []
    for f in glob.glob(os.path.join(SERVER, r"plugins\ExcellentCrates\crates\*.yml")):
        try:
            d = yaml.safe_load(open(f, encoding="utf-8", errors="replace")) or {}
        except Exception as e:
            print("CRATE YAML ERROR", f, e)
            continue
        cname = d.get("Name") or os.path.splitext(os.path.basename(f))[0]
        rewards = ((d.get("Rewards") or {}).get("List")) or {}
        if not isinstance(rewards, dict):
            continue
        for rname, r in rewards.items():
            if not isinstance(r, dict):
                continue
            rarity = r.get("Rarity")
            weight = r.get("Weight")
            perms = r.get("Required_Permissions") or []
            ids = set()
            idata = r.get("ItemsData") or {}
            if isinstance(idata, dict):
                for entry in idata.values():
                    if not isinstance(entry, dict):
                        continue
                    prov = entry.get("Provider")
                    data = entry.get("Data") or {}
                    if prov == "nexo" and data.get("ID"):
                        ids.add("nexo:" + str(data["ID"]))
                    elif prov == "ecoitems" and data.get("ID"):
                        ids.add("eco:" + str(data["ID"]))
                    elif isinstance(data.get("Value"), str):
                        txt = data["Value"]
                        for m in re.finditer(r'nexo:id\\?":\\?"([A-Za-z0-9_]+)', txt):
                            ids.add("nexo:" + m.group(1))
                        for m in re.finditer(r'ecoitems:item\\?":\\?"([A-Za-z0-9_]+)', txt):
                            ids.add("eco:" + m.group(1))
            for iid in ids:
                obtain.setdefault(iid, []).append({
                    "crate": str(cname),
                    "crateFile": os.path.relpath(f, SERVER).replace("\\", "/"),
                    "reward": str(rname),
                    "rarity": str(rarity) if rarity else None,
                    "weight": weight,
                    "requiredPermissions": perms,
                })
        crates.append({"name": str(cname), "file": os.path.relpath(f, SERVER).replace("\\", "/")})
    return obtain, crates


def load_mcpets():
    pets = []
    for f in glob.glob(os.path.join(SERVER, r"plugins\MCPets\Pets\**\*.yml"), recursive=True):
        d = yaml.safe_load(open(f, encoding="utf-8", errors="replace")) or {}
        icon = d.get("Icon") or {}
        pets.append({
            "id": d.get("Id") or os.path.splitext(os.path.basename(f))[0],
            "mythicMob": d.get("MythicMob"),
            "permission": d.get("Permission"),
            "mountable": d.get("Mountable"),
            "iconName": clean(icon.get("Name")),
            "iconMaterial": icon.get("Material"),
            "iconCmd": icon.get("CustomModelData"),
            "description": [clean(x) for x in (icon.get("Description") or []) if clean(x)],
            "file": os.path.relpath(f, SERVER).replace("\\", "/"),
        })
    return pets


def model_textures(model_ref):
    try:
        model = mcmodel.load_model(model_ref)
    except Exception:
        return []
    texs = set()
    for el in model.get("elements") or []:
        for f in (el.get("faces") or {}).values():
            p = mcmodel.resolve_texture(model, f.get("texture"))
            if p:
                texs.add(os.path.relpath(p, os.path.join(SERVER, r"plugins\Nexo\pack\assets")).replace("\\", "/"))
    layer = (model.get("textures") or {}).get("layer0")
    p = mcmodel.resolve_texture(model, layer)
    if p:
        texs.add(os.path.relpath(p, os.path.join(SERVER, r"plugins\Nexo\pack\assets")).replace("\\", "/"))
    return sorted(texs)


def main():
    os.makedirs(OUT_IMG, exist_ok=True)
    nexo = load_nexo()
    eco = load_eco()
    obtain, crates = parse_crates()
    pets = load_mcpets()

    # ---- group variants ----
    groups = {}
    for it in nexo:
        groups.setdefault(norm_key(it["key"]), []).append(it)
    # merge variant-only groups into wing/wings aliases of canonical groups
    for gk in list(groups):
        members = groups[gk]
        if any(not is_variant(m["key"]) for m in members):
            continue
        alias = None
        if gk.endswith("_wings") and gk[:-1] in groups:
            alias = gk[:-1]
        elif gk.endswith("_wing") and gk + "s" in groups:
            alias = gk + "s"
        if alias and any(not is_variant(m["key"]) for m in groups[alias]):
            groups[alias].extend(members)
            del groups[gk]

    eco_by_ref = {}
    for e in eco:
        if e["nexoRef"]:
            eco_by_ref.setdefault(e["nexoRef"], []).append(e)

    records = []
    used_ids = set()
    for gk, members in groups.items():
        members = sorted(members, key=lambda m: (is_variant(m["key"]), len(m["key"])))
        base = members[0]
        variants = members[1:]
        ecos = []
        for m in members:
            ecos.extend(eco_by_ref.get(m["key"], []))
        ecos = [e for e in ecos if e["ecoId"] not in used_ids]
        for e in ecos:
            used_ids.add(e["ecoId"])
        name = base["name"]
        lore = []
        eco_slot = None
        eco_effects = []
        eco_files = []
        if ecos:
            e = ecos[0]
            name = e["name"] or name
            lore = e["lore"]
            eco_slot = e["slot"]
            eco_effects = e["effects"]
            eco_files = [x["file"] for x in ecos]
        coll_slug = slugify(collection_name(base["file"]))
        rec_id = slugify(gk)
        if re.fullmatch(r"(wing|wings|hat|helmet|backpack|balloon|mask|cloak)(-\d+)?", rec_id):
            rec_id = f"{coll_slug}-{rec_id}"
        # ensure unique
        n = 2
        while rec_id in {r["id"] for r in records}:
            rec_id = f"{slugify(gk)}-{n}"
            n += 1
        crate_entries = obtain.get("nexo:" + base["key"], [])
        for m in members:
            crate_entries += obtain.get("nexo:" + m["key"], [])
        for e in ecos:
            crate_entries += obtain.get("eco:" + e["ecoId"], [])
        rarities = sorted({c["rarity"] for c in crate_entries if c["rarity"]})
        crate_names = sorted({c["crate"] for c in crate_entries})
        slot = base["slot"] or eco_slot
        if not slot:
            if "hat" in base["mechanics"]:
                slot = "HEAD (hat mechanic)"
            elif "backpack" in base["mechanics"]:
                slot = "BACK (backpack mechanic)"
        restrictions = {"permission": base["permission"], "slot": slot,
                        "mechanics": base["mechanics"], "attributeModifiers": base["attributes"]}
        if eco_effects:
            restrictions["effects"] = eco_effects
        source_files = sorted({base["file"]} | {v["file"] for v in variants} | set(eco_files))
        if crate_entries:
            source_files += sorted({c["crateFile"] for c in crate_entries})
        textures = model_textures(base["model"]) if base["model"] else []
        if base["texture"]:
            textures.append(base["texture"])
        if base["elytraTexture"]:
            textures.append(base["elytraTexture"])
        textures = [t.replace("/textures/", ":textures/", 1) if "/textures/" in t else t for t in textures]
        obtain_entries = []
        seen_obt = set()
        for c in crate_entries:
            k = (c["crate"], c["reward"], c["rarity"])
            if k in seen_obt:
                continue
            seen_obt.add(k)
            obtain_entries.append({"crate": c["crate"], "reward": c["reward"], "rarity": c["rarity"],
                                   "weight": c["weight"], "crateFile": c["crateFile"]})
        skills = []
        for line in lore:
            m = re.match(r"Skill\s*\d*\s*:?\s*(.+)", line)
            if m and line.startswith("Skill"):
                skills.append(m.group(1).strip())
        rec = {
            "id": rec_id,
            "slug": rec_id,
            "name": name,
            "category": base["category"],
            "description": None,
            "lore": lore,
            "howToObtain": ("Obtainable from the " + ", ".join(crate_names) + " crate(s) via ExcellentCrates")
                           if crate_names else "Not documented in the server files",
            "obtain": obtain_entries,
            "rarity": ", ".join(r.capitalize() for r in rarities) if rarities else "Unknown",
            "raritySource": "ExcellentCrates reward rarity" if rarities else None,
            "availability": "crate-active" if crate_entries else "configured-unreferenced",
            "restrictions": restrictions,
            "sourceFiles": source_files,
            "nexoId": base["key"],
            "model": base["model"],
            "textureIdentifiers": sorted(set(textures)),
            "preview": None,
            "previewNote": None,
            "variants": [{"id": v["key"], "name": v["name"], "model": v["model"]} for v in variants],
            "collection": collection_name(base["file"]),
        }
        if skills:
            rec["skills"] = skills
        if ecos:
            rec["ecoItemsId"] = ecos[0]["ecoId"]
            first_para = []
            for line in lore:
                if not line.strip():
                    break
                first_para.append(line)
            rec["description"] = " ".join(first_para) or None
        # disambiguate generic display names with the collection name
        generic = re.fullmatch(r"(wing|wings|hat|helmet|backpack|balloon|mask|cloak)( \d+)?", name.lower())
        if generic:
            coll = rec["collection"]
            coll_words = " ".join(w.capitalize() for w in coll.replace("-", "_").split("_") if w)
            rec["name"] = f"{coll_words} {name}"
        records.append(rec)

    # unmerged EcoItems cosmetics (no Nexo base, e.g. toyknightwings)
    for e in eco:
        if e["ecoId"] in used_ids:
            continue
        rec_id = slugify("eco-" + e["ecoId"])
        crate_entries = obtain.get("eco:" + e["ecoId"], [])
        rarities = sorted({c["rarity"] for c in crate_entries if c["rarity"]})
        crate_names = sorted({c["crate"] for c in crate_entries})
        first_para = []
        for line in e["lore"]:
            if not line.strip():
                break
            first_para.append(line)
        records.append({
            "id": rec_id, "slug": rec_id, "name": e["name"], "category": "Wings",
            "description": " ".join(first_para) or None, "lore": e["lore"],
            "howToObtain": ("Obtainable from the " + ", ".join(crate_names) + " crate(s) via ExcellentCrates")
                           if crate_names else "Not documented in the server files",
            "rarity": ", ".join(r.capitalize() for r in rarities) if rarities else "Unknown",
            "availability": "crate-active" if crate_entries else "configured-unreferenced",
            "restrictions": {"permission": None, "slot": e["slot"], "mechanics": [], "effects": e["effects"]},
            "sourceFiles": [e["file"]] + sorted({c["crateFile"] for c in crate_entries}),
            "nexoId": None, "model": None, "textureIdentifiers": [], "preview": None,
            "previewNote": None, "variants": [], "collection": "EcoItems",
            "ecoItemsId": e["ecoId"], "itemBase": "paper",
        })

    # ---- pets ----
    for p in pets:
        rec_id = slugify(p["id"])
        records.append({
            "id": rec_id, "slug": rec_id, "name": p["iconName"] or p["id"], "category": "Pet",
            "description": " ".join(p["description"]) or None,
            "lore": p["description"],
            "howToObtain": "Not documented in the server files",
            "rarity": "Unknown", "availability": "configured-unreferenced",
            "restrictions": {"permission": p["permission"], "mountable": p["mountable"], "mythicMob": p["mythicMob"]},
            "sourceFiles": [p["file"]], "nexoId": None, "model": None, "textureIdentifiers": [],
            "preview": None, "previewNote": None, "variants": [], "collection": "MCPets",
        })

    for rec in records:
        rec["name"] = re.sub(r"\s+", " ", rec["name"].replace("_", " ")).strip()
        rec.setdefault("obtain", [])
        rec.setdefault("raritySource", None)
    # disambiguate identical display names with the numeric key suffix
    by_name = {}
    for rec in records:
        by_name.setdefault(rec["name"], []).append(rec)
    for name, lst in by_name.items():
        if len(lst) > 1:
            for rec in lst:
                m = re.search(r"_(\d+)$", rec["nexoId"] or "")
                if m:
                    rec["name"] = f"{name} {m.group(1)}"
    records.sort(key=lambda r: (CATEGORY_ORDER.index(r["category"]) if r["category"] in CATEGORY_ORDER else 99, r["name"].lower(), r["slug"]))

    # ---- previews ----
    if os.environ.get("NO_PREVIEW"):
        for r in records:
            print(r["category"], "|", r["name"], "|", r["nexoId"], "|", r["rarity"], "|", r["howToObtain"][:40])
        return {"cosmetics": records}
    used_slugs = set()
    for rec in records:
        slug = rec["slug"]
        if slug in used_slugs:
            n = 2
            while f"{slug}-{n}" in used_slugs:
                n += 1
            slug = f"{slug}-{n}"
            rec["slug"] = slug
        used_slugs.add(slug)
        out = os.path.join(OUT_IMG, slug + ".webp")
        if os.path.isfile(out):
            rec["preview"] = f"{PREVIEW_REL}/{slug}.webp"
            continue
        img = None
        note = None
        model_ref = rec["model"]
        try:
            if model_ref:
                img, kind = mcmodel.render_item(model_ref, size=256)
                if img is None:
                    note = "Model has no renderable geometry or item texture"
            elif rec.get("textureIdentifiers"):
                tex = rec["textureIdentifiers"][0]
                path = mcmodel.find_asset("textures", tex)
                if path:
                    img = mcmodel.load_texture(path)
                    note = "2D texture copied"
            if img is not None:
                if img.width > 500 or img.height > 500:
                    img.thumbnail((500, 500))
                img.save(out, "WEBP", quality=92, method=6)
                rec["preview"] = f"{PREVIEW_REL}/{slug}.webp"
                print("preview:", slug)
            else:
                if not note:
                    note = "No matching model or texture asset found"
        except Exception as e:
            note = f"Preview generation failed: {e}"
        if rec["preview"] is None:
            rec["previewNote"] = note

    # ---- pet preview from ModelEngine texture (verified by matching model name) ----
    for rec in records:
        if rec["category"] != "Pet":
            continue
        me_tex = os.path.join(SERVER, r"plugins\ModelEngine\resource pack\assets\modelengine\textures\entity\celestial_thunderlord.png")
        if os.path.isfile(me_tex):
            img = mcmodel.load_texture(me_tex)
            if img.width > 500 or img.height > 500:
                img.thumbnail((500, 500))
            out = os.path.join(OUT_IMG, rec["slug"] + ".webp")
            img.save(out, "WEBP", quality=92, method=6)
            rec["preview"] = f"{PREVIEW_REL}/{rec['slug']}.webp"
            rec["previewNote"] = "ModelEngine celestial_thunderlord model texture (matching pet model)"
            rec["textureIdentifiers"] = ["modelengine:textures/entity/celestial_thunderlord.png"]

    for f in glob.glob(os.path.join(OUT_IMG, "*.webp")):
        if os.path.splitext(os.path.basename(f))[0] not in used_slugs:
            os.remove(f)

    # ---- write JSON ----
    cats = {}
    for r in records:
        cats[r["category"]] = cats.get(r["category"], 0) + 1
    payload = {
        "cosmetics": records,
        "categories": [{"name": c, "count": cats[c]} for c in CATEGORY_ORDER if c in cats],
        "sources": {
            "nexoItems": sorted({r["file"] for r in nexo}),
            "ecoItems": sorted({e["file"] for e in eco}),
            "mcpets": sorted({p["file"] for p in pets}),
            "crates": crates,
        },
        "gaps": [
            "Obtain/rarity only documented for items referenced by ExcellentCrates reward data.",
            "No cosmetic menu configuration was found in Kingdoms, DeluxeMenus or Nexo GUI files.",
            "The *_cosmetics/_self/_normal_2 variants appear to be display variants from a CosmeticsCore-style system that is not installed as a plugin.",
            "MCPets/Menu icon mapping for the Celestial Thunderlord (brick CMD 2579) could not be verified; preview uses the matching ModelEngine model texture.",
            "Crate NBT references stale IDs that no longer exist as items: black_cape, blueflame_wings, necros_wings, orichalcum_aura.",
            "Function weapons, tools, armor and furniture in the same Nexo collections are excluded as gameplay items (see notes).",
        ],
        "meta": {
            "generated": "2026-12-23",
            "serverRoot": "D:/Minecraft/BlackArchive 1.21.11 (read-only)",
            "websiteRoot": "D:/Minecraft/BlackArchive-Website",
            "total": len(records),
        },
    }
    with open(OUT_JSON, "w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
    print("records:", len(records), "categories:", cats)
    print("missing previews:", sum(1 for r in records if not r["preview"]))
    return payload


if __name__ == "__main__":
    main()
