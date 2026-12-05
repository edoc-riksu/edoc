"""Paintings for the Conditions, Strings and Lists modules.

Drawn in code (NumPy + PIL), same world as modules/loops.jpg: Planet Python's
teal / emerald sky, a big planet low in the frame, and one glowing motif that
says what the module is about. Run from edoc-galaxy/:

    python3 scripts/generate_module_art_extra.py

Writes public/art/modules/{conditions,strings,lists}.jpg (1376 x 768).
"""
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1376, 768
TEAL = (94, 234, 212)
DEEP = (6, 20, 32)
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "art", "modules")


def fbm(rng, shape, octaves=6):
    """Cheap multi-octave value noise in 0..1."""
    h, w = shape
    total = np.zeros(shape, dtype=np.float32)
    amp, norm = 1.0, 0.0
    for o in range(octaves):
        gh, gw = 3 * 2 ** o, 4 * 2 ** o
        g = rng.random((gh + 1, gw + 1)).astype(np.float32)
        img = Image.fromarray((g * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        total += amp * np.asarray(img, dtype=np.float32) / 255.0
        norm += amp
        amp *= 0.55
    return total / norm


def sky(seed, tint=(0, 0, 0)):
    rng = np.random.default_rng(seed)
    n = fbm(rng, (H, W))
    n2 = fbm(rng, (H, W), 4)
    base = np.zeros((H, W, 3), dtype=np.float32)
    base[:] = DEEP
    glow = np.clip((n - 0.42) * 2.2, 0, 1) ** 1.6
    neb = np.stack([TEAL[0] * 0.10 + tint[0], TEAL[1] * 0.38 + tint[1], TEAL[2] * 0.42 + tint[2]], -1)
    base += glow[..., None] * neb * 1.05
    base += (np.clip((n2 - 0.5) * 2, 0, 1) ** 2)[..., None] * np.array([14, 52, 70], dtype=np.float32)
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(img)
    for _ in range(900):
        x, y = rng.integers(0, W), rng.integers(0, H)
        b = int(90 + 165 * rng.random() ** 3)
        r = 0 if rng.random() < 0.92 else 1
        d.ellipse((x - r, y - r, x + r, y + r), fill=(b, b, min(255, b + 10)))
    for _ in range(14):
        x, y = rng.integers(40, W - 40), rng.integers(30, H - 30)
        s = int(5 + 7 * rng.random())
        d.line((x - s, y, x + s, y), fill=(190, 240, 235), width=1)
        d.line((x, y - s, x, y + s), fill=(190, 240, 235), width=1)
    return img


def planet(img, cx, cy, r, seed, light=(-0.55, -0.45)):
    """Diffuse sphere with a thin atmosphere rim, drawn straight into img."""
    rng = np.random.default_rng(seed)
    S = 2 * r + 160
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    x, y = (xx - S / 2) / r, (yy - S / 2) / r
    rr = np.sqrt(x * x + y * y)
    inside = rr <= 1
    z = np.sqrt(np.clip(1 - rr * rr, 0, 1))
    lx, ly = light
    lz = math.sqrt(max(0.0, 1 - lx * lx - ly * ly))
    diff = np.clip(x * lx + y * ly + z * lz, 0, 1)
    tex = fbm(rng, (S, S), 6)
    blobs = (tex > 0.56).astype(np.float32)
    col = np.zeros((S, S, 3), dtype=np.float32)
    deep = np.array([18, 74, 78], dtype=np.float32)
    lite = np.array([52, 150, 140], dtype=np.float32)
    col[:] = deep + (lite - deep) * tex[..., None] * 1.1
    col -= blobs[..., None] * np.array([10, 26, 24], dtype=np.float32)
    col *= (0.10 + 1.0 * diff ** 0.9)[..., None]
    rim = np.clip(1 - z, 0, 1) ** 3
    col += rim[..., None] * np.array([40, 150, 140], dtype=np.float32) * (0.35 + 0.65 * diff[..., None])
    layer = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8))
    mask = Image.fromarray((inside * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    # corona behind the planet
    halo = np.clip(1 - (rr - 1) / 0.14, 0, 1) ** 2 * (rr > 1)
    halo_img = Image.fromarray((halo * 150).astype(np.uint8))
    glow = Image.new("RGB", (S, S), TEAL)
    pos = (int(cx - S / 2), int(cy - S / 2))
    img.paste(glow, pos, halo_img.filter(ImageFilter.GaussianBlur(6)))
    img.paste(layer, pos, mask)


def glow_layer(draw_fn, blur=10, strength=1.0):
    """Draw with draw_fn on a black canvas, return (sharp, glow) for additive blending."""
    sharp = Image.new("RGB", (W, H), (0, 0, 0))
    draw_fn(ImageDraw.Draw(sharp))
    g = sharp.filter(ImageFilter.GaussianBlur(blur))
    return sharp, g


def add(img, layer, k=1.0):
    a = np.asarray(img, dtype=np.float32) + np.asarray(layer, dtype=np.float32) * k
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def finish(img, name):
    # soft vignette, then save
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    v = 1 - 0.35 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2
    a = np.asarray(img, dtype=np.float32) * v[..., None]
    out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    os.makedirs(OUT, exist_ok=True)
    out.save(os.path.join(OUT, name + ".jpg"), quality=88, optimize=True)


def font(size):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", "/usr/share/fonts/dejavu/DejaVuSansMono-Bold.ttf"):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def bez(p0, p1, p2, p3, n=60):
    pts = []
    for i in range(n + 1):
        t = i / n
        u = 1 - t
        pts.append((u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
                    u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1]))
    return pts


def conditions():
    img = sky(11)
    planet(img, 1230, 700, 330, 5)

    def art(d):
        start, gate = (110, 470), (470, 400)
        d.line(bez(start, (230, 470), (330, 400), gate), fill=TEAL, width=5)
        # lit branch (condition true) rises to a station, dim branch (false) falls away
        up = bez(gate, (620, 400), (700, 230), (930, 215))
        down = bez(gate, (620, 400), (700, 560), (930, 585))
        d.line(up, fill=TEAL, width=5)
        d.line(down, fill=(30, 90, 90), width=3)
        for i in range(0, len(down) - 1, 3):
            pass
        # gate diamond
        gx, gy = gate
        d.polygon([(gx, gy - 38), (gx + 38, gy), (gx, gy + 38), (gx - 38, gy)], outline=(190, 250, 240), width=4)
        d.ellipse((gx - 9, gy - 9, gx + 9, gy + 9), fill=(220, 255, 250))
        # end stations
        for (x, y, lit) in ((930, 215, True), (930, 585, False)):
            c = (190, 250, 240) if lit else (40, 110, 110)
            d.ellipse((x - 20, y - 20, x + 20, y + 20), outline=c, width=4)
            if lit:
                d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=(220, 255, 250))
        # probe travelling the lit branch
        px, py = up[38]
        d.ellipse((px - 12, py - 12, px + 12, py + 12), fill=(220, 255, 250))
        for k in range(1, 9):
            qx, qy = up[38 - k * 3]
            r = 9 - k
            d.ellipse((qx - r, qy - r, qx + r, qy + r), fill=(int(94 * (1 - k / 10)), int(234 * (1 - k / 10)), int(212 * (1 - k / 10))))
        f = font(30)
        d.text((gx - 20, gy - 88), "?", font=font(44), fill=(220, 255, 250))
        d.text((990, 196), "True", font=f, fill=(190, 250, 240))
        d.text((990, 566), "False", font=f, fill=(50, 130, 130))

    sharp, g = glow_layer(art, 12)
    img = add(add(img, g, 1.1), sharp, 0.95)
    finish(img, "conditions")


def strings():
    img = sky(23, (4, 0, 8))
    planet(img, 190, 740, 300, 9, light=(0.55, -0.45))

    def art(d):
        text = "HELLO"
        f = font(64)
        x0, y = 330, 330
        step = 118
        pts = []
        for i, ch in enumerate(text):
            cx = x0 + i * step + 45
            cy = y + 45 + int(18 * math.sin(i * 0.9))
            pts.append((cx, cy))
        d.line(pts + [(pts[-1][0] + 120, pts[-1][1] - 30)], fill=(40, 120, 115), width=4)
        d.line([(pts[0][0] - 140, pts[0][1] + 40), pts[0]], fill=(40, 120, 115), width=4)
        for i, ch in enumerate(text):
            cx, cy = pts[i]
            d.rounded_rectangle((cx - 45, cy - 48, cx + 45, cy + 48), radius=14, outline=(190, 250, 240), width=4,
                                fill=(10, 50, 56))
            bb = d.textbbox((0, 0), ch, font=f)
            d.text((cx - (bb[2] - bb[0]) / 2 - bb[0], cy - (bb[3] - bb[1]) / 2 - bb[1] - 2), ch, font=f, fill=TEAL)
            fi = font(22)
            lab = str(i)
            bb2 = d.textbbox((0, 0), lab, font=fi)
            d.text((cx - (bb2[2] - bb2[0]) / 2, cy + 58), lab, font=fi, fill=(70, 170, 160))
        # opening and closing quotes
        q = font(90)
        d.text((x0 - 120, y - 6), "“", font=q, fill=(220, 255, 250))
        d.text((x0 + 5 * step - 20, y - 6), "”", font=q, fill=(220, 255, 250))
        # slice bracket under letters 1..3
        bx0, bx1, by = pts[1][0] - 45, pts[3][0] + 45, 520
        d.line([(bx0, by - 18), (bx0, by), (bx1, by), (bx1, by - 18)], fill=(220, 255, 250), width=4)
        d.text(((bx0 + bx1) / 2 - 42, by + 12), "[1:4]", font=font(30), fill=(190, 250, 240))

    sharp, g = glow_layer(art, 12)
    img = add(add(img, g, 1.0), sharp, 0.95)
    finish(img, "strings")


def lists():
    img = sky(37, (0, 4, 4))
    planet(img, 1180, 760, 300, 13)

    def art(d):
        vals = ["3", "7", "1", "9", "4"]
        f = font(54)
        x0, y = 190, 300
        w, h, gap = 140, 130, 22
        for i, v in enumerate(vals):
            x = x0 + i * (w + gap)
            hot = i == 2
            col = (220, 255, 250) if hot else (110, 210, 198)
            d.rounded_rectangle((x, y, x + w, y + h), radius=10, outline=col, width=5 if hot else 4,
                                fill=(16, 78, 78) if hot else (8, 40, 46))
            bb = d.textbbox((0, 0), v, font=f)
            d.text((x + w / 2 - (bb[2] - bb[0]) / 2 - bb[0], y + h / 2 - (bb[3] - bb[1]) / 2 - bb[1]), v, font=f,
                   fill=(235, 255, 252) if hot else TEAL)
            fi = font(26)
            lab = str(i)
            bb2 = d.textbbox((0, 0), lab, font=fi)
            d.text((x + w / 2 - (bb2[2] - bb2[0]) / 2, y + h + 18), lab, font=fi, fill=(70, 170, 160))
        # square brackets either side
        bx0, bx1 = x0 - 38, x0 + 5 * (w + gap) - gap + 38
        for bx, dirn in ((bx0, 1), (bx1, -1)):
            d.line([(bx + dirn * 22, y - 20), (bx, y - 20), (bx, y + h + 20), (bx + dirn * 22, y + h + 20)],
                   fill=(220, 255, 250), width=6)
        # a cursor pointing at index 2 from above
        cx = x0 + 2 * (w + gap) + w / 2
        d.polygon([(cx, y - 24), (cx - 18, y - 62), (cx + 18, y - 62)], fill=(220, 255, 250))
        d.line([(cx, y - 62), (cx, y - 120)], fill=(220, 255, 250), width=5)
        d.text((cx + 22, y - 138), "nums[2]", font=font(30), fill=(190, 250, 240))
        # an item being appended, drifting in from the right
        ax = x0 + 5 * (w + gap) + 50
        d.rounded_rectangle((ax, y + 20, ax + 90, y + h - 20), radius=10, outline=(40, 120, 115), width=3)
        d.text((ax + 22, y + 44), "+", font=font(48), fill=(60, 150, 140))

    sharp, g = glow_layer(art, 12)
    img = add(add(img, g, 1.0), sharp, 0.95)
    finish(img, "lists")


if __name__ == "__main__":
    conditions()
    strings()
    lists()
    print("ok")
