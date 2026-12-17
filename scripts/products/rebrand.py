"""
Give every catalogue style a house model name and a new style code, and move
its images to the new slug folder.

    python3 -I scripts/products/rebrand.py <project-root> <mapping-out.json>

Run once after gen.py + images.mjs. Codes: <category prefix>-<number>, e.g. TS-104.
Writes data/products.json in place and a {old code: new code} mapping.
"""
import json, os, re, sys, unicodedata

root, mapping_out = sys.argv[1], sys.argv[2]
path = os.path.join(root, "data", "products.json")
products = json.load(open(path, encoding="utf-8"))

WORDS = """Apex Atlas Bolt Summit Vertex Nova Orbit Pulse Stride Tempo Velocity Drift Echo Flux Forge Glide
Halo Ignite Jet Kinetic Lumen Motion Nimbus Onyx Pace Quest Rally Sprint Titan Ultra Vector Wave Zenith Aero
Blaze Core Dash Edge Flex Grid Hyper Icon Jolt Kite Lynx Meridian Nexus Origin Peak Ridge Strive Trail Union
Vista Wolf Axis Breeze Crest Delta Ember""".split()
SERIES = ["", " Pro", " Lite"]
PREFIX = {"sets": "TS", "tops": "TP", "bottoms": "JG", "activewear": "AW", "outerwear": "OW", "plus-size": "PS", "kids": "KD", "footwear": "FW"}
BRAND = re.compile(r"\s*\bFore Sport\b", re.I)


def slugify(s):
    s = unicodedata.normalize("NFKD", s.replace("'s ", "s ")).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


counters, mapping = {}, {}
for i, p in enumerate(products):
    model = WORDS[i % len(WORDS)] + SERIES[(i // len(WORDS)) % len(SERIES)]
    pre = PREFIX[p["category"]]
    counters[pre] = counters.get(pre, 100) + 1
    code = f"{pre}-{counters[pre]}"
    en = BRAND.sub("", p["name"]["en"]).strip()
    tr = BRAND.sub("", p["name"]["tr"]).strip()
    slug = slugify(f"{model} {en} {code}")
    old_dir = os.path.join(root, "public", "products", p["slug"])
    new_dir = os.path.join(root, "public", "products", slug)
    if os.path.isdir(old_dir) and old_dir != new_dir:
        os.rename(old_dir, new_dir)
    for c in p["colours"]:
        c["images"] = [img.replace(f"/products/{p['slug']}/", f"/products/{slug}/") for img in c["images"]]
    mapping[p["code"]] = code
    p.update(code=code, slug=slug, model=model, name={"en": f"{model} {en}", "tr": f"{model} {tr}"})

json.dump(products, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(mapping, open(mapping_out, "w"), indent=1)
print(len(products), "styles renamed")
