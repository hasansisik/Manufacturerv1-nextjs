"""Build data/products.generated.json + an image job list from the photo folders.
usage: python -I gen.py <photo-root> <project-root> <jobs.json>
"""
import json, os, re, sys, unicodedata
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from catalog import P, FEATURED, SKIP

root, project, jobs_path = sys.argv[1:4]
MAX_IMAGES = 5

# Turkish colour name -> (English, hex)
C = {
 "beyaz": ("White", "#f4f4f1"), "siyah": ("Black", "#141414"), "lacivert": ("Navy", "#1d2647"),
 "laci": ("Navy", "#1d2647"), "koyu laci": ("Dark Navy", "#141a33"), "koyu lacivert": ("Dark Navy", "#141a33"),
 "gri": ("Grey", "#9a9da3"), "açık gri": ("Light Grey", "#c9cbcf"), "koyu gri": ("Dark Grey", "#4b4e54"),
 "gri melanj": ("Grey Marl", "#b2b4b8"), "grimelanj": ("Grey Marl", "#b2b4b8"), "grimelanj": ("Grey Marl", "#b2b4b8"),
 "antrasit": ("Anthracite", "#383b40"), "antra melanj": ("Anthracite Marl", "#56595e"),
 "antramelaj": ("Anthracite Marl", "#56595e"), "antramelanj": ("Anthracite Marl", "#56595e"),
 "antramenaj": ("Anthracite Marl", "#56595e"), "antra melaj": ("Anthracite Marl", "#56595e"),
 "füme": ("Smoke", "#5c5f65"), "haki": ("Khaki", "#5f6541"), "bej": ("Beige", "#d5c6a6"),
 "ekru": ("Ecru", "#ece3cf"), "vizon": ("Taupe", "#8b7a69"), "kahverengi": ("Brown", "#6b4a33"),
 "bordo": ("Burgundy", "#6e1a29"), "mürdüm": ("Plum", "#5b2341"), "kırmızı": ("Red", "#c3161d"),
 "kirmizi": ("Red", "#c3161d"), "mercan": ("Coral", "#f27a67"), "fuşya": ("Fuchsia", "#d6247c"),
 "pembe": ("Pink", "#f0a1be"), "açık pembe": ("Light Pink", "#f6c9d6"), "pudra": ("Powder Pink", "#e8c3bc"),
 "mor": ("Purple", "#6a3d8f"), "lila": ("Lilac", "#b9a2d6"), "menekşe": ("Violet", "#7d4fa0"),
 "royal": ("Royal Blue", "#2446b4"), "saks": ("Saxe Blue", "#2f6db4"), "mavi": ("Blue", "#3a7dd8"),
 "gökmavi": ("Sky Blue", "#6fb3e6"), "indigo": ("Indigo", "#2e3a87"), "ındigo": ("Indigo", "#2e3a87"), "turkuaz": ("Turquoise", "#1eb4af"),
 "turkuvaz": ("Turquoise", "#1eb4af"), "zümrüt": ("Emerald", "#0f7a5a"), "petrol": ("Petrol", "#1d5c63"),
 "petrol yeşili": ("Petrol Green", "#1f5a4c"), "yeşil": ("Green", "#2f8f46"), "koyu yeşil": ("Dark Green", "#1f4c2e"),
 "fıstık yeşili": ("Pistachio", "#a6cf6a"), "mint yeşili": ("Mint", "#9fdcc3"), "mint": ("Mint", "#9fdcc3"),
 "su yeşili": ("Aqua Green", "#8fd2c1"), "çimne yeşili": ("Grass Green", "#5cb73a"), "sarı": ("Yellow", "#f2c12f"),
 "limon sarı": ("Lemon Yellow", "#f1e54a"), "hardal": ("Mustard", "#c8961c"), "turuncu": ("Orange", "#ef7a1a"),
 "kavuniçi": ("Melon", "#f59a6b"), "destina": ("Mauve", "#b0739a"), "çingene": ("Hot Pink", "#df457b"),
 "back": ("Black", "#141414"), "kareli kırmızı": ("Red Plaid", "#c3161d"), "benekli": ("Speckled", None),
 "çizgili": ("Striped", None), "çok renkli": ("Multicolour", "#e0457b"),
}
PACK = {"2 adet": ("2'li Paket", "2-Pack"), "3 adet": ("3'lü Paket", "3-Pack"), "5 adet": ("5'li Paket", "5-Pack"),
        "set-1": ("Set", "Set"), "_": ("Ana Görseller", "Main")}

def tr_lower(s):
    return s.replace("İ", "i").replace("I", "ı").lower()

def tr_title(s):
    def cap(w):
        if not w: return w
        f = w[0]
        f = "İ" if f == "i" else "I" if f == "ı" else f.upper()
        return f + w[1:]
    s = re.sub(r"\s+", " ", tr_lower(s)).strip()
    return re.sub(r"[^\s/+\-]+", lambda m: cap(m.group(0)), s)

def slugify(s):
    s = tr_lower(unicodedata.normalize("NFC", s)).replace("'s ", "s ").replace("’s ", "s ")
    s = s.translate(str.maketrans("çğıöşüâ", "cgiosua"))
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

KEYS = sorted(C, key=lambda k: -len(k.split()))
unknown = set()

def parse_colour(folder):
    folder = unicodedata.normalize("NFC", folder)
    low = tr_lower(folder).strip()
    if low in PACK:
        tr, en = PACK[low]
        return tr, en, []
    parts = [p.strip() for p in re.split(r"[+_]|(?<=\w)-(?=\w)| - ", low) if p.strip()]
    names, hexes = [], []
    for part in parts:
        words = part.split()
        i = 0
        while i < len(words):
            for k in KEYS:
                n = len(k.split())
                if " ".join(words[i:i + n]) == k:
                    en, hx = C[k]
                    names.append(en)
                    if hx: hexes.append(hx)
                    i += n
                    break
            else:
                unknown.add((folder, words[i]))
                names.append(words[i].capitalize())
                i += 1
    return tr_title(folder.replace("_", " / ").replace("+", " + ")), " / ".join(names), hexes[:3]

cat = {c[0]: c for c in P}
folders = sorted(d for d in os.listdir(root) if os.path.isdir(os.path.join(root, d)))
missing = [d for d in folders if d not in cat and d not in SKIP]
assert not missing, f"no catalogue entry: {missing}"

products, jobs, used = [], [], set()
for code, tr, en, gender, category, fabric in P:
    base = os.path.join(root, code)
    groups = []
    direct = sorted(f for f in os.listdir(base) if f.lower().endswith(".jpg"))
    if direct: groups.append(("_", base, direct))
    for c in sorted(os.listdir(base)):
        cp = os.path.join(base, c)
        if os.path.isdir(cp):
            imgs = sorted(f for f in os.listdir(cp) if f.lower().endswith(".jpg"))
            if imgs: groups.append((c, cp, imgs))
    slug = slugify(f"{en} {code}")
    assert slug not in used, slug
    used.add(slug)
    colours = []
    for folder, path, imgs in groups:
        ctr, cen, hexes = parse_colour(folder)
        ckey = slugify(folder if folder != "_" else "main") or "main"
        images = []
        for n, f in enumerate(imgs[:MAX_IMAGES], 1):
            rel = f"/products/{slug}/{ckey}-{n}.webp"
            jobs.append({"src": os.path.join(path, f), "dest": os.path.join(project, "public" + rel)})
            images.append(rel)
        colours.append({"key": ckey, "name": {"tr": ctr, "en": cen}, "hex": hexes, "images": images})
    products.append({"code": code, "slug": slug, "name": {"tr": tr, "en": en}, "gender": gender,
                     "category": category, "fabric": fabric, "colours": colours})

order = {c: i for i, c in enumerate(FEATURED)}
products.sort(key=lambda p: (order.get(p["code"], 999)))
for p in products:
    p["featured"] = p["code"] in order

json.dump(products, open(os.path.join(project, "data/products.json"), "w"), ensure_ascii=False, indent=1)
json.dump(jobs, open(jobs_path, "w"))
print(len(products), "products,", len(jobs), "images")
print("unknown colour words:", sorted(unknown))
