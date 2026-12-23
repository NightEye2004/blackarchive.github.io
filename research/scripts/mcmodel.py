"""Resolve and render Minecraft JSON item models from the BlackArchive resource packs.

Only reads assets from the server resource pack (read-only source). Renders the
actual model geometry with its actual texture atlas; no invented imagery.
"""
import json
import math
import os
from PIL import Image

DEFAULT_PACK = r"D:\Minecraft\BlackArchive 1.21.11\plugins\Nexo\pack\assets"
EXTRA_PACKS = [
    r"D:\Minecraft\BlackArchive 1.21.11\plugins\EcoItems\pack\assets",
]

_cache = {}


def _search_roots(pack):
    roots = [pack or DEFAULT_PACK] + EXTRA_PACKS
    seen = []
    for r in roots:
        if r not in seen and os.path.isdir(r):
            seen.append(r)
    return seen


def find_asset(kind, ref, pack=None):
    """kind: 'models' or 'textures'. ref like 'ns:path' or 'path'. Returns path or None."""
    if not ref:
        return None
    if ":" in ref:
        ns, path = ref.split(":", 1)
    else:
        ns, path = "minecraft", ref
    exts = [""] if kind == "textures" else [".json"]
    if kind == "textures":
        ext = os.path.splitext(path)[1]
        exts = [""] if ext else [".png", ".png.mcmeta"]
    for root in _search_roots(pack):
        for ext in exts:
            cand = os.path.join(root, ns, kind, path + ext)
            if os.path.isfile(cand):
                return cand
    # fallback: same path under minecraft namespace (common for merged packs)
    for root in _search_roots(pack):
        for ext in exts:
            cand = os.path.join(root, "minecraft", kind, path + ext)
            if os.path.isfile(cand):
                return cand
    return None


def load_model(ref, pack=None, depth=0):
    if depth > 12:
        raise RuntimeError("model parent chain too deep: " + ref)
    path = find_asset("models", ref, pack)
    if not path:
        raise FileNotFoundError("model not found: " + ref)
    if path in _cache:
        return json.loads(json.dumps(_cache[path]))
    data = json.load(open(path, encoding="utf-8-sig"))
    parent_ref = data.get("parent")
    if parent_ref:
        try:
            parent = load_model(parent_ref, pack, depth + 1)
        except FileNotFoundError:
            parent = {}
        merged = dict(parent)
        merged.update({k: v for k, v in data.items() if k != "parent"})
        tex = dict(parent.get("textures") or {})
        tex.update(data.get("textures") or {})
        merged["textures"] = tex
        if "elements" not in data and "elements" in parent:
            merged["elements"] = parent["elements"]
    else:
        merged = data
    _cache[path] = merged
    return json.loads(json.dumps(merged))


def resolve_texture(model, tex, pack=None, depth=0):
    """Resolve a face texture reference ('#0' or 'ns:path') to an image path."""
    textures = model.get("textures") or {}
    if tex is None:
        return None
    if tex.startswith("#") and depth < 8:
        key = tex[1:]
        if key == "missing":
            return None
        return resolve_texture(model, textures.get(key), pack, depth + 1)
    return find_asset("textures", tex, pack)


def texture_size(model, img, uv=None):
    """Minecraft always maps UV 16 -> full texture extent. Blockbench's
    texture_size is editor metadata only, so it is used only when the UVs
    themselves clearly exceed the 16-unit space."""
    ts = model.get("texture_size")
    if uv and max(uv) > 16.5 and ts and len(ts) == 2:
        return ts
    return [16, 16]


_frame_cache = {}


def load_texture(path):
    """Load PNG, cropping animated textures to their first frame."""
    if path in _frame_cache:
        return _frame_cache[path]
    img = Image.open(path).convert("RGBA")
    meta_path = path + ".mcmeta"
    if os.path.isfile(meta_path):
        try:
            meta = json.load(open(meta_path, encoding="utf-8-sig"))
            anim = meta.get("animation") or {}
            fw = anim.get("width")
            fh = anim.get("height")
            if fw and fh:
                img = img.crop((0, 0, fw, fh))
            elif img.height > img.width and img.height % img.width == 0:
                img = img.crop((0, 0, img.width, img.width))
        except Exception:
            pass
    _frame_cache[path] = img
    return img


FACE_CORNERS = {
    # face: list of (u1v1, u2v1, u2v2, u1v2) in 3D
    "south": lambda x1, y1, z1, x2, y2, z2: [(x1, y2, z2), (x2, y2, z2), (x2, y1, z2), (x1, y1, z2)],
    "north": lambda x1, y1, z1, x2, y2, z2: [(x2, y2, z1), (x1, y2, z1), (x1, y1, z1), (x2, y1, z1)],
    "east": lambda x1, y1, z1, x2, y2, z2: [(x2, y2, z2), (x2, y2, z1), (x2, y1, z1), (x2, y1, z2)],
    "west": lambda x1, y1, z1, x2, y2, z2: [(x1, y2, z1), (x1, y2, z2), (x1, y1, z2), (x1, y1, z1)],
    "up": lambda x1, y1, z1, x2, y2, z2: [(x1, y2, z1), (x2, y2, z1), (x2, y2, z2), (x1, y2, z2)],
    "down": lambda x1, y1, z1, x2, y2, z2: [(x1, y1, z2), (x2, y1, z2), (x2, y1, z1), (x1, y1, z1)],
}


def default_uv(face, x1, y1, z1, x2, y2, z2):
    if face in ("north", "south"):
        return [x1, y1, x2, y2]
    if face in ("east", "west"):
        return [z1, y1, z2, y2]
    return [x1, z1, x2, z2]


def _rot(p, angle, axis, origin):
    if not angle:
        return p
    a = math.radians(angle)
    ca, sa = math.cos(a), math.sin(a)
    x, y, z = p[0] - origin[0], p[1] - origin[1], p[2] - origin[2]
    if axis == "x":
        y, z = y * ca - z * sa, y * sa + z * ca
    elif axis == "y":
        x, z = x * ca + z * sa, -x * sa + z * ca
    else:
        x, y = x * ca - y * sa, x * sa + y * ca
    return (x + origin[0], y + origin[1], z + origin[2])


def _project(p, yaw, pitch):
    x, y, z = p
    ca, sa = math.cos(yaw), math.sin(yaw)
    x1 = x * ca + z * sa
    z1 = -x * sa + z * ca
    cb, sb = math.cos(pitch), math.sin(pitch)
    y2 = y * cb - z1 * sb
    z2 = y * sb + z1 * cb
    return x1, -y2, z2  # screen x, screen y (down positive), depth


def render_model(model, size=256, pack=None, yaw=math.radians(-35), pitch=math.radians(-22), scale_mult=1.0, bg=None):
    """Render a loaded model dict to an RGBA image."""
    elements = model.get("elements") or []
    faces = []
    for el in elements:
        x1, y1, z1 = el["from"]
        x2, y2, z2 = el["to"]
        rot = el.get("rotation") or {}
        for face, fdata in (el.get("faces") or {}).items():
            if face not in FACE_CORNERS:
                continue
            tex_ref = fdata.get("texture")
            tex_path = resolve_texture(model, tex_ref, pack)
            if not tex_path:
                continue
            corners = FACE_CORNERS[face](x1, y1, z1, x2, y2, z2)
            if rot.get("angle"):
                corners = [_rot(c, rot["angle"], rot.get("axis", "y"), rot.get("origin", [8, 8, 8])) for c in corners]
            uv = fdata.get("uv") or default_uv(face, x1, y1, z1, x2, y2, z2)
            proj = [_project(c, yaw, pitch) for c in corners]
            # backface culling: front faces wind clockwise on screen (negative area)
            area = sum(proj[i][0] * proj[(i + 1) % 4][1] - proj[(i + 1) % 4][0] * proj[i][1] for i in range(4)) / 2.0
            if area >= 0:
                continue
            depth = sum(p[2] for p in proj) / 4.0
            faces.append({"proj": proj, "uv": uv, "tex": tex_path, "depth": depth})
    if not faces:
        return None
    # bounding box
    xs = [p[0] for f in faces for p in f["proj"]]
    ys = [p[1] for f in faces for p in f["proj"]]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    pad = 0.08 * size
    scale = (size - 2 * pad) / max(w, h, 1e-6) * scale_mult
    cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    img = Image.new("RGBA", (size * 2, size * 2), (0, 0, 0, 0))
    # sort far -> near (depth larger = farther if z grows away; verify visually)
    faces.sort(key=lambda f: f["depth"])
    SS = 2  # supersample factor baked into size*2 canvas
    for f in faces:
        tex = load_texture(f["tex"])
        u1, v1, u2, v2 = f["uv"]
        tw, th = texture_size(model, tex, f["uv"])
        px1 = max(0, min(tex.width, round(u1 / tw * tex.width)))
        px2 = max(0, min(tex.width, round(u2 / tw * tex.width)))
        py1 = max(0, min(tex.height, round(v1 / th * tex.height)))
        py2 = max(0, min(tex.height, round(v2 / th * tex.height)))
        if px2 == px1 or py2 == py1:
            continue
        crop = tex.crop((min(px1, px2), min(py1, py2), max(px1, px2), max(py1, py2)))
        if (u2 < u1) != (v2 < v1):
            # one axis reversed: rotate 180 keeps both axes consistent with the
            # (u1,v1)->top-left convention except for the mirror, so flip the
            # reversed axis explicitly
            if u2 < u1:
                crop = crop.transpose(Image.FLIP_LEFT_RIGHT)
            else:
                crop = crop.transpose(Image.FLIP_TOP_BOTTOM)
        elif u2 < u1 and v2 < v1:
            crop = crop.transpose(Image.ROTATE_180)
        pts = [((p[0] - cx) * scale * SS + size, (p[1] - cy) * scale * SS + size) for p in f["proj"]]
        p0, p1, p3 = pts[0], pts[1], pts[3]
        sw, sh = crop.width, crop.height
        # affine: src(0,0)->p0 ; src(sw,0)->p1 ; src(0,sh)->p3
        a = (p1[0] - p0[0]) / sw
        b = (p3[0] - p0[0]) / sh
        c = p0[0]
        d = (p1[1] - p0[1]) / sw
        e = (p3[1] - p0[1]) / sh
        f_ = p0[1]
        det = a * e - b * d
        if abs(det) < 1e-9:
            continue
        # invert 2x2
        ia = e / det
        ib = -b / det
        ic = (b * f_ - e * c) / det
        id_ = -d / det
        ie = a / det
        if_ = (d * c - a * f_) / det
        layer = crop.transform(img.size, Image.AFFINE, (ia, ib, ic, id_, ie, if_), resample=Image.BILINEAR)
        from PIL import ImageDraw
        mask = Image.new("L", img.size, 0)
        ImageDraw.Draw(mask).polygon(pts, fill=255)
        img.paste(layer, (0, 0), Image.composite(layer.getchannel("A"), Image.new("L", img.size, 0), mask))
    img = img.resize((size, size), Image.LANCZOS)
    if bg is not None:
        base = Image.new("RGBA", img.size, bg)
        base.alpha_composite(img)
        return base
    return img


def render_item(ref, size=256, pack=None, **kw):
    model = load_model(ref, pack)
    if not (model.get("elements")):
        # flat item: use first texture layer
        tex = resolve_texture(model, (model.get("textures") or {}).get("layer0"))
        if tex:
            img = load_texture(tex)
            out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
            scale = min(size / img.width, size / img.height)
            im2 = img.resize((max(1, int(img.width * scale)), max(1, int(img.height * scale))), Image.NEAREST)
            out.paste(im2, ((size - im2.width) // 2, (size - im2.height) // 2), im2)
            return out, "flat:" + tex
        return None, None
    return render_model(model, size=size, pack=pack, **kw), "model"
