# Sunsy Welcome Pop-up — Klaviyo Build Sheet

**Goal:** rebuild [Sunsy Welcome Popup.html](Sunsy%20Welcome%20Popup.html) inside Klaviyo's Form Builder so it captures emails into **"Email List" (ID `Sar4p9`)** — the trigger for the v2 welcome flow.

> ⚠️ **This editor has no Custom CSS.** Klaviyo's redesigned form builder styles everything through visual controls in the **Styles** panel and per-block settings — there is no `</>` code box (that only existed in the legacy editor). This sheet maps every element to the actual control you'll click. Anything that truly needs CSS (the animated sun-glow) is handled with a pre-rendered image instead.

---

## 0 · Before you start — assets & values

**Hosted images** (use these exact URLs — already public):
| Use | URL |
|---|---|
| Wordmark (Klaviyo-hosted) | `https://d3k81ch9hvuctc.cloudfront.net/company/Ukdtvw/images/2ccee9be-96b2-469f-871c-92eaead54550.png` |
| Glowing bulb (left panel) | `https://sunsy.co/cdn/shop/files/2700k_hero_image.webp?v=1776688351&width=1200` |
| Derek & Malissa (success) | `https://sunsy.co/cdn/shop/files/photo_of_derek_and_malissa.webp?v=1732988308&width=900` |

> **Side-panel glow:** the original mockup's radial glow + rotating sun-rays were pure CSS, which this editor can't do. Workaround: either (a) use one of the side-image options below on a warm flat background, or (b) pre-render a glow-behind-bulb composite as a single PNG and use it as the side image / background image. Flag to Claude if you want the composite generated.

**Side image options** (pick one for the left panel — all live on the Sunsy CDN):
| Option | Mood | URL |
|---|---|---|
| 2700K hero (default) | Warm, cozy — bulb on cloud/steps | `https://sunsy.co/cdn/shop/files/2700k_hero_image.webp?v=1776688351&width=1200` |
| All three bulbs lit | Shows the full range — warm/white/cool color temps | `https://sunsy.co/cdn/shop/files/all_three_sunsy_shine_light_bulbs_lit_up_on_a_white_background_shwoing_thier_orange_white_and_blue_color_temperatures.webp?v=1737943307&width=1600` |
| 2700K stylized A19 | Clean product shot — bulb + packaging on wood | `https://sunsy.co/cdn/shop/files/2700k_a19_stylized.webp?v=1776688351&width=1200` |
| 4000K hero | Brighter, neutral — bulb in pink cart + clouds | `https://sunsy.co/cdn/shop/files/4000k_hero_image.webp?v=1776688648&width=1200` |
| 5700K hero | Cool, energetic — bulb on clouds w/ foliage | `https://sunsy.co/cdn/shop/files/5700k_hero_image.webp?v=1776688351&width=1200` |
| Northern forest | Lifestyle/nature — "sunlight inside" feel, no product | `https://sunsy.co/cdn/shop/files/northern-forest.jpg?v=1739284980&width=1600` |

> Recommendation: **2700K hero** (warmest, most on-brand for a welcome) or **All three bulbs** if you want to telegraph the product range up front. WebP renders fine in the on-site popup (browser context, not email).

**Brand colour tokens** (paste hex into Klaviyo's colour pickers — no `#` needed, it's prefilled):
| Token | Hex | Where in the editor |
|---|---|---|
| Sun 500 (primary) | `f59e0b` | Button fill |
| Sun 600 (hover) | `d97706` | Accent italic words; button hover if available |
| Sun 700 | `b45309` | Link colour; eyebrow text |
| Sun 400 (focus) | `fbab23` | Input focus border |
| Cream 50 | `fffaf2` | Form background |
| Cream 100 | `fdf3e3` | Curriculum "NOW" row highlight |
| Navy 900 (ink) | `0a2240` | Headings; overlay colour |
| Navy 700 | `1e3a64` | Body text |
| Border | `efe2c9` | Input + card borders |
| Warm 500 | `7a6a55` | Fine print |
| Placeholder | `a99b85` | Input placeholder text |

**Fonts — must be ADDED to the account first (they are not in Klaviyo's default list).** Klaviyo's hosted fonts are only: Abril Fatface, Bebas Neue, Caveat Brush, Inter, Kanit, Knewave, Nunito Sans, Poppins. Note that's "Nunito **Sans**" — a different, less-rounded face than our **Nunito**. All three brand fonts are Google Fonts and must be imported before they'll appear in the form's font picker. **Do this in §6 BEFORE styling any text.** Target families:
- **Nunito** (700/800/900) — headings + button label
- **Manrope** (400–700) — body, inputs, fine print
- **Newsreader** italic 400 — accent words

---

## 1 · Create the form

1. Klaviyo left nav → **Sign-up forms** → **Create form** → **Create from scratch**.
2. Form type: **Pop-up**. Name it `Sunsy — Welcome (v2 educational)`.
3. Target list — set the form to subscribe to **Email List (`Sar4p9`)**. *(This is what fires the welcome flow. Do not point it at a different list.)*
4. Opt-in process: **Single opt-in** (the welcome flow is the confirmation experience — no double opt-in).

---

## 2 · Form-level styling (Styles panel)

Open the **Styles** panel (the one in your screenshots) and set, top to bottom:

| Control | Value | Notes |
|---|---|---|
| **Form type** | Popup | |
| **Width** | Custom → **880px** | ✅ already set |
| **Min height** | 400px | |
| **Side image** | **Left image**, size **Medium** | ⭐ this *is* the two-column layout — image left, content right. On mobile Klaviyo stacks it (image top). |
| → Side image source | Bulb URL from §0 (or glow composite) | Set under the side-image / image block |
| **Background color** | `fffaf2` | ✅ already set |
| **Overlay color** | `0a2240` | ⛔ currently `141414` — change to brand navy. Set opacity ~**55%** if there's an opacity slider. |
| **Drop shadow** | on, keep soft | colour can stay dark; it's low-opacity |
| **Corner radius** | **26** | ✅ already set |
| **Padding** | 20 / 20 | fine as-is, or bump to 24 |
| **Focus outline** | leave default | input focus is styled separately below |

---

## 3 · Typography & shared element styles (Styles panel, lower half)

This is the **"Text and headings"**, **"Links"**, and **"Input field"** sections of the Styles panel — they set global defaults for every block, so do them once here.

### Text and headings
- **Text element** dropdown → **Heading**: Font **Nunito**, colour `0a2240`, letter-spacing `-0.5`–`-1px` (the dropdown is per-element, so repeat for each).
- **Text element** → **Body**: Font **Manrope**, size 16, colour `1e3a64`, line-height 1.5.
- ⛔ Currently both show **Arial** — change them.

### Links
- Link colour `b45309` (⛔ currently `0066CC`), decoration **Underline**.

### Input field text
- Font **Manrope** (⛔ currently Helvetica), size 16.
- Text colour `0a2240`, Label colour `0a2240`, Placeholder `a99b85` (⛔ currently `767676`).

### Input field styles
- Background `ffffff`.
- Border colour `efe2c9` (⛔ currently `606A72`).
- Focus border colour `fbab23` (⛔ currently `000000`).
- Corner radius **14** (⛔ currently 0).
- Input field height **48–52px** ✅.

---

## 4 · STEP 1 — Capture (block-by-block)

Build the **right column** top-to-bottom. Drag each block in this order. Per-block font/colour usually inherits the §3 globals; override on the block only where noted.

| # | Block | Setting / content |
|---|---|---|
| 4.1 | **Image** (wordmark) | URL from §0. Width ~108px, left-aligned. Alt: `sunsy` |
| 4.2 | **Text** (eyebrow) | `WELCOME TO SUNSY` · uppercase · Manrope 700 · 12px · letter-spacing 0.12em · colour `b45309` |
| 4.3 | **Text** (headline) | `Most of us have never been taught about light.` — Nunito 900, 33px, `0a2240`, line-height 1.07. Select **"taught about light."** → font **Newsreader**, italic, colour `d97706`. *(If Newsreader unavailable: keep italic in the nearest serif, or leave as Nunito and just colour it `d97706`.)* |
| 4.4 | **Text** (subhead) | `Join 8,000+ Sun lovers and we'll fix that. Five short emails on what sunlight does for your body, the science most bulbs hope you never learn, and how to use light in your home.` — Manrope 400, 15.5px, `1e3a64`. Bold **8,000+ Sun lovers** in `0a2240` |
| 4.5 | **Email field** | Single email input. Placeholder `you@email.com`. Required: yes. (Border/radius come from §3.) |
| 4.6 | **Submit button** | Label `Teach me about light →`. In the button block's own styles: Font Nunito 800, 17px, text `ffffff`, fill `f59e0b`, corner radius **999** (full pill), full width. *(Hover state isn't controllable without CSS — the flat orange is fine.)* |
| 4.7 | **Text** (trust row) | `🚚 Free US shipping   ↩️ 60-day returns   🛡️ 3-yr warranty` — Manrope 600, 12px, `1e3a64` |
| 4.8 | **Text** (fine print) | `No coupons, no spam — just the good stuff about light. Unsubscribe anytime.` — Manrope 400, 11px, `7a6a55` |
| 4.9 | **Text → link** (decline) | `No thanks, I'll stay in the dark` — 12.5px, `a99b85`, underlined. Set action to **Close form**. *(If the editor can't make text close the form, rely on the × and keep this as plain styled text.)* |

### Left column / Side image
- The **Side image** set in §2 fills this panel. If you want the caption from the mockup, the side-image area may not accept a text block — if it does, add **Text**: `"The Sun doesn't flicker. Neither should your lights."` — Newsreader italic, 16px, `7a4a12`, centered. If it doesn't, skip it (the line already lives in the emails).

---

## 5 · STEP 2 — Success (the welcome hand-off)

Add a **second step**: Klaviyo → **+ Add step → Success**. Shows after submit; bridges into Email 1.

| # | Block | Setting / content |
|---|---|---|
| 5.1 | **Text** (eyebrow) | `☀️ YOU'RE IN` — same eyebrow style as 4.2 |
| 5.2 | **Text** (headline) | `Welcome, Sun lover.` — Nunito 900, 33px. Italicise **"Sun lover."** in Newsreader, `d97706` |
| 5.3 | **Text** (subhead) | `Lesson 1 is on its way to your inbox right now. Here's the short course you just signed up for:` — Manrope, 15.5px, `1e3a64` |
| 5.4 | **Curriculum list** | Klaviyo has no Table/List block — build it from **live text** (never an image; an image bakes its colours and can't adapt). Full recipe in **§5a** below. |
| 5.5 | **Image + Text** (founders) | Founders photo (small, ~46px — round if the image block has a radius option) + text: `Keep an eye on your inbox — Derek & Malissa wrote you a note to kick things off. ☀️` Bold the names |
| 5.6 | **Button** | `Or skip ahead — shop Shine →` → links to `https://sunsy.co/products/shine-full-spectrum-light-bulb`. Same orange pill style as 4.6 |

> No coupon code anywhere — the v2 flow is no-discount. The "reward" is the curriculum + founder note, which is exactly what Email 1 delivers.

### 5a · Building the curriculum "table" manually (no image, dark-mode-safe)

Klaviyo has no table or list block, so you fake it with **live text**. Live text recolours with the form and stays sharp at any zoom; an image can't. Pick the method your editor supports.

**Content (copy-paste, one lesson per line):**
```
①  Welcome — the highlight reel        SENT NOW
②  Why we're wired for sunlight
③  What "full spectrum" really means
④  The hidden flicker in your lights
⑤  A field guide to using light
```
*(The ①–⑤ are real characters — copy them straight from here. They're text, so they recolour with the theme. If you'd rather, plain `1.` `2.` … works too.)*

#### Method A — One Text block (fastest, bulletproof)
1. Drag **one Text block** into the success step where the list goes.
2. Paste the five lines above (press **Enter** between each so they're separate lines).
3. Select all → **Manrope**, **14px**, **line-height ~1.9**, colour `102a4c`.
4. Drag-select just the **①–⑤** glyphs → **bold**, colour `b45309` (the sun orange). *(Quick way: select each number, apply; or select the whole block and colour the numbers one by one — there are only five.)*
5. On line 1, select **`SENT NOW`** → **bold**, **11px**, colour `b45309`. That's your "now" tag.
6. Optional: put 2–3 spaces (or a Tab) before `SENT NOW` so it sits to the right.

That's it — no container, no borders, but it's clean, on-brand, and renders correctly on any background.

#### Method B — Boxed "card" look (only if your editor exposes Section/Container styling)
Use this if the success-step canvas lets you wrap blocks in a **Section/Container** (or a single-column **row** with style options):
1. Add the Section → **Background** `ffffff`, **Border** 1px `efe2c9`, **Corner radius** 16, **Padding** 6 / 14.
   - **Dark-mode note:** set the background *and* every text colour **explicitly** (don't leave any on "auto/default"). Explicit hex values don't invert, so the card holds its look no matter what.
2. Inside it, add **5 Text blocks** — one lesson each (same content/styling as Method A, minus the line breaks).
3. Put a **Divider** block between each row → colour `efe2c9`, thickness **1px**, full width.
4. **Row 1 highlight:** give that first Text block its own **background** `fdf3e3`, and append `SENT NOW` styled as in A5.

> The numbered "chips" (orange circles) from the HTML mock need CSS, which this editor doesn't have — the ①–⑤ glyphs are the no-CSS stand-in and read the same. Don't rebuild the list as an image to get the chips back; you'd lose the dark-mode safety you just gained.

---

## 6 · Fonts — add them to the account FIRST (do this before §3)

Nunito, Manrope, and Newsreader are **not** in Klaviyo's default font list — that only has Nunito Sans, Poppins, Inter, etc. They're all free Google Fonts, so import each one into your account; it then appears at the top of every font dropdown in the form editor.

**Where:** **Content → Images & Brand → Fonts** tab.

**Per font:**
1. In the **Font name** dropdown, pick the Google Font (it lists fonts not already in your account).
2. Click the arrow next to the variant count and tick the **weights/styles** you need (table below).
3. Choose a **web-safe fallback** from the dropdown.
4. Click **Add font**. It now shows under "Your Fonts."

| Font | Weights/styles to tick | Fallback |
|---|---|---|
| **Nunito** | 700, 800, 900 | Arial / Helvetica |
| **Manrope** | 400, 500, 600, 700 | Arial / Helvetica |
| **Newsreader** | **Italic 400** (select the italic variant, not normal) | Georgia |

**Then** go to §3 and §4 and pick these from the block font dropdowns. (Custom fonts render in the editing canvas but may show as the fallback in the small left-panel preview — that's cosmetic; the published form uses the real font.)

**Gotchas from Klaviyo's docs:**
- Custom-added fonts **can't be set as the brand *default*** for email templates — but they *do* appear in the sign-up-form and template font dropdowns, which is all we need here.
- Make sure you grab **Nunito**, not the look-alike **Nunito Sans** that's already in the hosted list.
- If for any reason Newsreader's italic can't be added, fall back to **Georgia italic** for the accent words (or drop italic and just colour them `d97706`) — stay consistent.

---

## 7 · Targeting & behaviour

Form editor → **Targeting & Behaviors**:
- **Show on:** all pages (or homepage + collection/product pages).
- **Trigger:** show after **5 seconds** OR at **50% scroll**, whichever first. Add **exit-intent** (desktop) as a second trigger if available.
- **Frequency:** if dismissed, don't show again for **15 days**; if submitted, **never show again**.
- **Device:** both. (Mobile uses the stacked layout automatically.)
- **Smart targeting:** exclude already-subscribed profiles (Klaviyo does this by default when the form targets a list).

---

## 8 · QA checklist before publishing

- [ ] Form subscribes to **Email List (`Sar4p9`)** — confirm in form settings.
- [ ] Submit a test email → it lands in that list → the **v2 welcome flow fires** (check Flows → Welcome → new recipient shows).
- [ ] Success step renders the curriculum + founders (not the capture step).
- [ ] Desktop = side-image left + content right; resize to mobile = stacks, image on top, text readable.
- [ ] Fonts: headings render Nunito, body Manrope; note whether Newsreader resolved or fell back.
- [ ] Brand colours applied (overlay navy, links sun-700, inputs cream border) — none left on Klaviyo defaults.
- [ ] × (and the "stay in the dark" text) close the form.
- [ ] No coupon/discount language anywhere.
- [ ] Trigger timing + 15-day re-show frequency set.

---

## 9 · Publish
Form editor → **Publish**. Klaviyo serves it via your existing on-site embed (Shopify ⇄ Klaviyo). If on-site forms aren't active yet, install the **Klaviyo Shopify** integration's on-site snippet (Account → Web feeds / Onsite) — no theme code needed for the Shopify app.

---

## What changed from the CSS version (for reference)
This editor has **no custom CSS box**, so these mockup details were adapted:
- **Animated sun-glow / rotating rays** → use a pre-rendered glow image as the side image, or a flat warm background.
- **Button hover state** → not controllable; flat orange pill instead.
- **Number badges in circles** (curriculum) → plain numbered prefixes.
- **Newsreader italic** → only if it's in Klaviyo's font list; otherwise nearest serif or coloured Nunito.
Everything else (layout, colours, copy, fonts, two-column, success step) is fully reproducible with the visual controls.
