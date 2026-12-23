"""Compute verification statistics for the cosmetics catalogue."""
import json
import os
import collections

SITE = r"D:\Minecraft\BlackArchive-Website"
DATA = os.path.join(SITE, "research", "cosmetics.json")


def main():
    data = json.load(open(DATA, encoding="utf-8"))
    recs = data["cosmetics"]
    print("total records:", len(recs))
    print("\ncategories:")
    for c in data["categories"]:
        print(f"  {c['name']}: {c['count']}")
    avail = collections.Counter(r["availability"] for r in recs)
    print("\navailability:", dict(avail))
    rar = collections.Counter(r["rarity"] for r in recs)
    print("\nrarity:", dict(rar))
    withprev = sum(1 for r in recs if r["preview"])
    print(f"\npreviews: {withprev}/{len(recs)}; missing {len(recs)-withprev}")
    print("\nmissing previews:")
    for r in recs:
        if not r["preview"]:
            print(" ", r["slug"], "|", r["name"], "|", r["previewNote"])
    variants = sum(len(r["variants"]) for r in recs)
    print("\nvariant entries:", variants)
    dup_model = collections.defaultdict(list)
    for r in recs:
        if r.get("model"):
            dup_model[r["model"]].append(r["slug"])
    print("\nshared models (possible duplicates):")
    for m, s in sorted(dup_model.items()):
        if len(s) > 1:
            print(" ", m, "->", s)
    colls = collections.defaultdict(lambda: {"total": 0, "crate": 0})
    for r in recs:
        c = colls[r["collection"]]
        c["total"] += 1
        if r["availability"] == "crate-active":
            c["crate"] += 1
    print("\ncollections with no crate-linked record:")
    for c, v in sorted(colls.items()):
        if v["crate"] == 0:
            print(" ", c, v)


if __name__ == "__main__":
    main()
