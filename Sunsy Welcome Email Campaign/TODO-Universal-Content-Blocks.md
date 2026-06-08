# TODO — Universal Content Blocks for Sunsy Emails

A future task to set up **edit-once, propagate-everywhere** shared sections
(header + footer) across all Sunsy Klaviyo templates. Right now every
template carries its own copy of the chrome, so a change like "new social
link" means re-uploading every template. Universal Content blocks fix that.

**Status:** Not started. Existing flows work fine as-is — this is an
optimization for the growing template library, not a blocker.

---

## Why

- Many more flows are coming (welcome and cart abandonment are live; review,
  sunset, replenishment, etc. are drafted).
- Shared chrome — promo bar, header logo, trust row, footer — is identical
  across every email.
- Editing that chrome today = re-upload N templates. With universal blocks =
  edit one block in the Klaviyo UI, every template updates automatically.

## The catch (read before starting)

- **Universal blocks cannot be created via API/MCP.** They must be built once
  in the Klaviyo email editor UI and "Saved as Universal Content."
- They render properly only inside **hybrid templates** (custom HTML body +
  drag-and-drop regions), not pure-CODE templates. So adopting them means a
  one-time rebuild of each template from CODE → hybrid.

---

## Step-by-step

### Phase 1 — Create the blocks (UI, ~10 min) — **JOSH**
- [ ] In Klaviyo, open the email editor and build the **footer** block to match
      the current design (white logo, "Bringing Sunlight Inside.", Instagram ·
      Facebook, contact line, unsubscribe).
- [ ] Save it as Universal Content. Name it `Sunsy — Footer`.
- [ ] Repeat for the **header** block (promo top bar + wordmark). Name it
      `Sunsy — Header`.
- [ ] (Optional) Do the same for the **trust row** (Free Shipping / 60-Day /
      3-Year / Lab Data). Name it `Sunsy — Trust Row`.
- [ ] Copy each block's ID and paste them below.

**Block IDs (fill in):**
```
Header    block_id: ____________________
Footer    block_id: ____________________
Trust Row block_id: ____________________  (optional)
```

### Phase 2 — Build the repo skeleton — **CLAUDE**
- [ ] Create a canonical hybrid boilerplate (`_skeleton/email-base.html`) with
      the body as an editable region and clearly-marked slots for the universal
      block IDs.
- [ ] Document the design-system tokens (fonts, colors) inline so every new
      email starts identical.

### Phase 3 — Wire IDs into templates — **CLAUDE**
- [ ] Convert each existing template from CODE → hybrid, referencing the
      universal blocks via `<div data-klaviyo-universal-block="<block_id>"></div>`
      and `hasEditableRegions: true`.
- [ ] Re-test each in Klaviyo (send a test, confirm fonts + layout render).

### Phase 4 — Going forward
- [ ] All new flows start from `_skeleton/email-base.html`.
- [ ] Shared-chrome edits happen once, in the Klaviyo UI, on the universal block.

---

## Reference: what's shared across every Sunsy email

| Section | Content |
|---|---|
| Promo top bar | 🚚 Free shipping · 60-day risk-free trial · 3-year warranty |
| Header | Sunsy wordmark, links to sunsy.co |
| Trust row | Free US Shipping / 60-Day Returns / 3-Year Warranty / Lab Test Data |
| Footer | White logo, "Bringing Sunlight Inside.", Instagram · Facebook, `hello@sunsy.co · sunsy.co`, unsubscribe |

Social URLs:
- Instagram: `https://www.instagram.com/sunsylighting/`
- Facebook: `https://www.facebook.com/profile.php?id=61572605444073`

See the Obsidian note **Klaviyo Email Templates** for the reusable pattern and
the broader template gotchas.
