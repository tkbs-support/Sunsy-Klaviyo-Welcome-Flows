"""
Generate the Sunsy welcome-popup SIDE PANEL as a flat PNG.
Recreates the CSS art panel (radial glow + sun-rays + luminous bulb) so it
can be dropped into Klaviyo's side-image slot, which can't run CSS.

Pure numpy + Pillow. Renders at 2x then downsamples for clean edges.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 900, 1200          # output size (portrait, ~3:4 for a popup side image)
SS = 2                    # supersample
W2, H2 = W * SS, H * SS


def hex2rgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], dtype=np.float64)


def lerp(a, b, t):
    return a + (b - a) * t[..., None]


def radial_gradient(cx, cy, stops, max_r):
    """stops: list of (pos0-1, hexcolor). Returns HxWx3 float 0-255."""
    yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float64)
    r = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / max_r
    r = np.clip(r, 0, 1)
    out = np.zeros((H2, W2, 3))
    pos = [s[0] for s in stops]
    cols = [hex2rgb(s[1]) for s in stops]
    for i in range(len(stops) - 1):
        p0, p1 = pos[i], pos[i + 1]
        m = (r >= p0) & (r <= p1)
        t = np.zeros_like(r)
        denom = (p1 - p0) or 1e-6
        t[m] = (r[m] - p0) / denom
        seg = lerp(cols[i], cols[i + 1], t)
        out[m] = seg[m]
    out[r <= pos[0]] = cols[0]
    out[r >= pos[-1]] = cols[-1]
    return out


def sun_rays(cx, cy, n_rays=22, strength=0.10, max_r=None):
    """Soft white angular rays, faded at center and far edge. Returns add-layer."""
    yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float64)
    ang = np.arctan2(yy - cy, xx - cx)
    rad = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    if max_r is None:
        max_r = np.hypot(W2, H2) * 0.5
    rnorm = np.clip(rad / max_r, 0, 1)
    wedge = 0.5 + 0.5 * np.sin(ang * n_rays)
    wedge = wedge ** 2.2                       # crisper rays
    radial_fade = np.sin(np.clip(rnorm, 0, 1) * np.pi) ** 0.8  # 0 at center & edge
    layer = wedge * radial_fade * strength
    return layer[..., None] * 255.0


def glow_bloom(cx, cy, r, color, intensity=1.0):
    yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float64)
    d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    g = np.exp(-(d ** 2) / (2 * (r ** 2)))
    return g[..., None] * hex2rgb(color) * intensity


def draw_bulb(cx, cy, scale, glass_top, glass_core, base_col, filament_col):
    """Draw a stylized lit A19 bulb on a transparent overlay (supersampled)."""
    ov = Image.new("RGBA", (W2, H2), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    rg = int(120 * scale * SS)                 # glass radius
    gx, gy = int(cx), int(cy)

    # --- screw base (Edison E26) below the glass ---
    base_w = int(rg * 1.05)
    base_top = gy + int(rg * 0.78)
    base_h = int(rg * 1.05)
    bx0, bx1 = gx - base_w // 2, gx + base_w // 2
    # neck (glass -> base trapezoid)
    d.polygon([(gx - int(rg * 0.62), gy + int(rg * 0.55)),
               (gx + int(rg * 0.62), gy + int(rg * 0.55)),
               (bx1, base_top + int(base_h * 0.06)),
               (bx0, base_top + int(base_h * 0.06))],
              fill=base_col)
    # threads
    th = base_h // 6
    for i in range(5):
        y0 = base_top + i * th
        inset = int(base_w * 0.05 * (i / 5))
        col = tuple(int(c * (0.82 + 0.04 * (i % 2))) for c in base_col[:3]) + (255,)
        d.rounded_rectangle([bx0 + inset, y0, bx1 - inset, y0 + int(th * 0.78)],
                            radius=th // 2, fill=col)
    # base tip
    d.ellipse([gx - int(base_w * 0.16), base_top + base_h - int(th * 1.2),
               gx + int(base_w * 0.16), base_top + base_h + int(th * 0.4)],
              fill=tuple(int(c * 0.7) for c in base_col[:3]) + (255,))

    # --- glass globe (luminous, warm) ---
    # warm outer halo to seat the bulb in the glow
    rh0 = int(rg * 1.35)
    d.ellipse([gx - rh0, gy - rh0, gx + rh0, gy + rh0], fill=glass_top + (70,))
    # glass body
    d.ellipse([gx - rg, gy - rg, gx + rg, gy + rg], fill=glass_top + (255,))
    # inner warm glow (amber, emissive — not white)
    rc = int(rg * 0.66)
    d.ellipse([gx - rc, gy - rc, gx + rc, gy + rc], fill=glass_core + (255,))
    # hot center
    rc2 = int(rg * 0.34)
    d.ellipse([gx - rc2, gy - rc2, gx + rc2, gy + rc2], fill=(255, 250, 235, 255))
    # bright specular highlight (upper-left)
    rhh = int(rg * 0.24)
    hx, hy = gx - int(rg * 0.40), gy - int(rg * 0.40)
    d.ellipse([hx - rhh, hy - rhh, hx + rhh, hy + rhh], fill=(255, 255, 255, 130))

    # --- filament: a small radiant sun motif ---
    fr = int(rg * 0.26)
    d.ellipse([gx - fr, gy - fr, gx + fr, gy + fr],
              outline=filament_col + (255,), width=max(2, int(4 * SS)))
    for k in range(8):
        a = k * np.pi / 4
        x0 = gx + np.cos(a) * fr * 1.25
        y0 = gy + np.sin(a) * fr * 1.25
        x1 = gx + np.cos(a) * fr * 1.85
        y1 = gy + np.sin(a) * fr * 1.85
        d.line([(x0, y0), (x1, y1)], fill=filament_col + (255,), width=max(2, int(3 * SS)))

    ov = ov.filter(ImageFilter.GaussianBlur(SS * 0.6))
    return ov


def compose(path, palette):
    cx, cy = W2 * 0.5, H2 * 0.42
    max_r = np.hypot(W2, H2) * 0.62
    bg = radial_gradient(cx, cy, palette["stops"], max_r)
    bg += sun_rays(cx, cy, n_rays=palette.get("rays", 22),
                   strength=palette.get("ray_strength", 0.10), max_r=max_r)
    bg += glow_bloom(cx, cy, r=W2 * palette.get("bloom_r", 0.32), color=palette["bloom"],
                     intensity=palette.get("bloom_i", 0.55))
    bg = np.clip(bg, 0, 255).astype(np.uint8)
    img = Image.fromarray(bg, "RGB").convert("RGBA")

    bulb = draw_bulb(cx, cy, palette.get("bulb_scale", 1.0),
                     palette["glass_top"], palette["glass_core"],
                     palette["base"], palette["filament"])
    img = Image.alpha_composite(img, bulb)

    # tiny vignette to seat the bulb
    img = img.convert("RGB").resize((W, H), Image.LANCZOS)
    img.save(path)
    print("wrote", path, img.size)


WARM = {  # 2700K Gentle Sun — default welcome mood
    "stops": [(0.0, "#ffedc7"), (0.40, "#ffdfa0"), (0.72, "#f6cd84"), (1.0, "#e7b86a")],
    "bloom": "#fff2d6", "bloom_i": 0.42, "bloom_r": 0.30, "rays": 22, "ray_strength": 0.085,
    "glass_top": (255, 198, 110), "glass_core": (255, 224, 158),
    "base": (170, 130, 84, 255), "filament": (199, 96, 9), "bulb_scale": 1.05,
}

COOL = {  # 5700K Real Sunlight — cooler, energetic
    "stops": [(0.0, "#eaf5fd"), (0.42, "#cfe6ff"), (0.74, "#a9cdf0"), (1.0, "#86b4e2")],
    "bloom": "#f3faff", "bloom_i": 0.42, "bloom_r": 0.30, "rays": 22, "ray_strength": 0.085,
    "glass_top": (193, 222, 255), "glass_core": (226, 240, 255),
    "base": (150, 150, 160, 255), "filament": (29, 99, 145), "bulb_scale": 1.05,
}


def compose_trio(path):
    """Three lit orbs — warm / neutral / cool — telegraphing the color-temp range."""
    cx, cy = W2 * 0.5, H2 * 0.5
    max_r = np.hypot(W2, H2) * 0.62
    bg = radial_gradient(cx, cy, [(0.0, "#fff1d4"), (0.5, "#ffe1ad"),
                                  (1.0, "#ead7c0")], max_r)
    bg += sun_rays(cx, cy, n_rays=24, strength=0.06, max_r=max_r)
    bg = np.clip(bg, 0, 255).astype(np.uint8)
    img = Image.fromarray(bg, "RGB").convert("RGBA")
    temps = [
        (H2 * 0.30, (255, 184, 102), (255, 150, 60), "2700K"),
        (H2 * 0.50, (255, 241, 212), (245, 215, 150), "4000K"),
        (H2 * 0.70, (207, 230, 255), (150, 200, 255), "5700K"),
    ]
    for (cyo, top, core, _name) in temps:
        ov = Image.new("RGBA", (W2, H2), (0, 0, 0, 0))
        d = ImageDraw.Draw(ov)
        rg = int(150 * SS)
        # bloom (toned down so orbs stay distinct)
        b = glow_bloom(W2 * 0.5, cyo, r=W2 * 0.16, color="#%02x%02x%02x" % top, intensity=0.3)
        img = Image.fromarray(np.clip(np.asarray(img.convert("RGB")) + b, 0, 255).astype(np.uint8)).convert("RGBA")
        # defining ring so each orb separates from the glow
        ring = tuple(int(c * 0.78) for c in top)
        d.ellipse([W2*0.5 - rg, cyo - rg, W2*0.5 + rg, cyo + rg],
                  fill=top + (255,), outline=ring + (255,), width=int(2.5 * SS))
        rc = int(rg * 0.6)
        d.ellipse([W2*0.5 - rc, cyo - rc, W2*0.5 + rc, cyo + rc], fill=core + (255,))
        # specular dot upper-left
        rs = int(rg * 0.18)
        d.ellipse([W2*0.5 - int(rg*0.40) - rs, cyo - int(rg*0.34) - rs,
                   W2*0.5 - int(rg*0.40) + rs, cyo - int(rg*0.34) + rs],
                  fill=(255, 255, 255, 150))
        ov = ov.filter(ImageFilter.GaussianBlur(SS * 0.5))
        img = Image.alpha_composite(img, ov)
    img.convert("RGB").resize((W, H), Image.LANCZOS).save(path)
    print("wrote", path)


if __name__ == "__main__":
    compose("sunsy-popup-side-2700k.png", WARM)
    compose("sunsy-popup-side-5700k.png", COOL)
    compose_trio("sunsy-popup-side-trio.png")
