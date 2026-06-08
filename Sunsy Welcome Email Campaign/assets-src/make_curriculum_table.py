"""
Render the success-step curriculum 'table' as a standalone PNG.
Transparent canvas + self-contained white card, so it reads on any
form background. Pure Pillow. Supersampled 3x for crisp text.
Fonts: Segoe UI Semibold/Bold (local stand-in for Manrope/Nunito).
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SS = 3
W = 820 * SS
PAD = 16 * SS                 # outer margin (shadow room)
RADIUS = 22 * SS
ROW_H = 78 * SS
SIDE = 26 * SS                # inner left/right padding
CHIP_D = 44 * SS
N = 5

NUM_F  = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 26 * SS)
LES_F  = ImageFont.truetype(r"C:\Windows\Fonts\seguisb.ttf", 28 * SS)
NOW_F  = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 15 * SS)

WHITE      = (255, 255, 255, 255)
BORDER     = (235, 223, 199, 255)
ROW1_BG    = (253, 240, 219, 255)
CHIP_BG    = (253, 232, 200, 255)
NUM_COL    = (180, 83, 9, 255)
LES_COL    = (16, 34, 64, 255)
DIVIDER    = (242, 232, 216, 255)
PILL_BG    = (245, 158, 11, 255)
SHADOW     = (122, 80, 20, 70)

ROWS = [
    ("1", "Welcome — the highlight reel", True),
    ("2", "Why we’re wired for sunlight", False),
    ("3", "What “full spectrum” really means", False),
    ("4", "The hidden flicker in your lights", False),
    ("5", "A field guide to using light", False),
]

card_w = W - 2 * PAD
card_h = ROW_H * N
H = card_h + 2 * PAD
x0, y0 = PAD, PAD
x1, y1 = PAD + card_w, PAD + card_h

img = Image.new("RGBA", (W, H), (0, 0, 0, 0))

# --- soft drop shadow ---
sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
ImageDraw.Draw(sh).rounded_rectangle([x0, y0 + 5 * SS, x1, y1 + 5 * SS],
                                     radius=RADIUS, fill=SHADOW)
sh = sh.filter(ImageFilter.GaussianBlur(9 * SS))
img = Image.alpha_composite(img, sh)

d = ImageDraw.Draw(img)

# --- card ---
d.rounded_rectangle([x0, y0, x1, y1], radius=RADIUS, fill=WHITE,
                    outline=BORDER, width=max(1, SS))

# --- row 1 highlight (top corners rounded only) ---
bw = SS
d.rounded_rectangle([x0 + bw, y0 + bw, x1 - bw, y0 + ROW_H],
                    radius=RADIUS - bw, fill=ROW1_BG,
                    corners=(True, True, False, False))

# --- dividers ---
for i in range(1, N):
    yy = y0 + ROW_H * i
    d.line([(x0 + SIDE, yy), (x1 - SIDE, yy)], fill=DIVIDER, width=max(1, SS))

# --- rows ---
for i, (num, text, is_now) in enumerate(ROWS):
    rc = y0 + ROW_H * i + ROW_H // 2          # row center y
    # number chip
    cx = x0 + SIDE + CHIP_D // 2
    d.ellipse([cx - CHIP_D // 2, rc - CHIP_D // 2, cx + CHIP_D // 2, rc + CHIP_D // 2],
              fill=CHIP_BG)
    d.text((cx, rc + SS), num, font=NUM_F, fill=NUM_COL, anchor="mm")
    # lesson text
    tx = x0 + SIDE + CHIP_D + 20 * SS
    d.text((tx, rc), text, font=LES_F, fill=LES_COL, anchor="lm")
    # NOW pill
    if is_now:
        label = "NOW"
        bb = d.textbbox((0, 0), label, font=NOW_F)
        tw, th = bb[2] - bb[0], bb[3] - bb[1]
        ph = 28 * SS
        pw = tw + 28 * SS
        px1 = x1 - SIDE
        px0 = px1 - pw
        py0 = rc - ph // 2
        d.rounded_rectangle([px0, py0, px1, py0 + ph], radius=ph // 2, fill=PILL_BG)
        d.text(((px0 + px1) // 2, rc), label, font=NOW_F, fill=WHITE,
               anchor="mm")

out = img.resize((W // SS, H // SS), Image.LANCZOS)
out.save("sunsy-popup-curriculum-table.png")
print("wrote sunsy-popup-curriculum-table.png", out.size)
