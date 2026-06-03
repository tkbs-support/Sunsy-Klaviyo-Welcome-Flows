// cart-emails.jsx
// 3-email cart abandonment flow.
// Arc: 1) Soft reminder · 2) Address objections (reviews + FAQs) · 3) 10% off last call

/* eslint-disable no-undef */

// ============================================================
// Cart configuration — switched via Tweaks. The "product picker"
// changes which product appears in the recovered cart.
// ============================================================
const CART_PRODUCTS = {
  a19: {
    name: "Shine A19",
    sub: "The original Sunlight Bulb",
    image: IMG.stylized2700,
    color: "2700K · Gentle Sun",
    swatch: "var(--ct-2700k)",
    qty: 3,
    unit: 25,
    subtotal: 75,
  },
  br30: {
    name: "Shine BR30",
    sub: "Sunlight for cans & recessed cans",
    image: IMG.allThree,
    color: "4000K · Soft Daylight",
    swatch: "var(--ct-4000k)",
    qty: 4,
    unit: 28,
    subtotal: 112,
  },
  gu10: {
    name: "Shine GU10",
    sub: "Sunlight for track & spotlight fixtures",
    image: IMG.benefits,
    color: "5700K · Real Sunlight",
    swatch: "var(--ct-5700k)",
    qty: 6,
    unit: 22,
    subtotal: 132,
  },
};

// Mini product line item used in all 3 cart emails
function CartLineItem({ product, discountedSubtotal }) {
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 16,
      padding: 16,
      display: "flex",
      gap: 14,
      alignItems: "center",
    }}>
      <div style={{
        width: 88, height: 88,
        flexShrink: 0,
        borderRadius: 12,
        overflow: "hidden",
        background: "var(--cream-100)",
      }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--ink-900)" }}>
          {product.name}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{product.sub}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
          <span style={{ width: 14, height: 14, borderRadius: 999, background: product.swatch, boxShadow: `0 0 8px ${product.swatch}` }} />
          <span style={{ fontSize: 12, color: "var(--ink-700)", fontWeight: 600 }}>{product.color}</span>
          <span style={{ fontSize: 12, color: "var(--warm-500)", marginLeft: "auto" }}>Qty {product.qty}</span>
        </div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        {discountedSubtotal != null ? (
          <>
            <div style={{ fontSize: 13, color: "var(--warm-500)", textDecoration: "line-through" }}>${product.subtotal}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 20, color: "var(--sun-700)" }}>
              ${discountedSubtotal}
            </div>
          </>
        ) : (
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 20, color: "var(--ink-900)" }}>
            ${product.subtotal}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// CART EMAIL 1 — Soft reminder (sent ~1 hour after abandonment)
// ============================================================
function CartEmail1({ product }) {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Looks like you left the light on</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Your <span className="eh-accent">Shine</span> is still glowing.
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          We kept your cart lit up in case you got pulled away. (We've all been there.)
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <CartLineItem product={product} />
      </div>

      {/* Cart total bar */}
      <div className="em-section" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div style={{
          background: "var(--cream-100)",
          borderRadius: 12,
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 14,
        }}>
          <span style={{ color: "var(--ink-700)" }}>Subtotal · shipping is on us 🚚</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 18, color: "var(--ink-900)" }}>
            ${product.subtotal}
          </span>
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Flip the switch →</CTA>
        <p style={{ marginTop: 12, fontSize: 13, color: "var(--warm-500)" }}>
          Your cart stays plugged in for 7 days.
        </p>
      </div>

      {/* Tiny reassurance — three pillars */}
      <div className="em-section" style={{ paddingTop: 12, paddingBottom: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22 }}>🚚</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-900)", marginTop: 4 }}>Free shipping</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", marginTop: 2 }}>On every U.S. order</div>
          </div>
          <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22 }}>↩️</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-900)", marginTop: 4 }}>60-day trial</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", marginTop: 2 }}>Not for you? Send it back.</div>
          </div>
          <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 14, textAlign: "center" }}>
            <div style={{ fontSize: 22 }}>🛡️</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-900)", marginTop: 4 }}>3-yr warranty</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", marginTop: 2 }}>Even chew-toy incidents.</div>
          </div>
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)", fontSize: 14 }}>
          Not sure which shade of sunshine is yours? <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>We'll help you pick →</a>
        </p>
        <p style={{ textAlign: "center", marginTop: 16, color: "var(--ink-700)" }}>
          ☀️ — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

// ============================================================
// CART EMAIL 2 — Reviews + FAQ (sent ~24 hours later)
// ============================================================
function CartEmail2({ product }) {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Let's shed a little light</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 36 }}>
          Still <span className="eh-accent">in the dark</span> on this?
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          Totally fair. Here's what other folks asked — and what they said once the lights came on.
        </p>
      </div>

      {/* Mini cart reminder */}
      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <CartLineItem product={product} />
      </div>

      {/* Reviews */}
      <div className="em-section" style={{ paddingTop: 16, paddingBottom: 8 }}>
        <h3 className="eh" style={{ fontSize: 20 }}>What folks said after the lights came on</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
          <Review
            quote="Recently purchased two light bulbs and I cannot say enough about them. I have owned variations of full-spectrum light bulbs over the years, but these are by far the best!"
            avatar={IMG.avGreg}
            name="Greg E."
          />
          <Review
            quote="I struggle with eye strain and headaches in the evening, but with Sunsy, I noticed an immediate difference — no more strain, no flicker!"
            avatar={IMG.avLeah}
            name="Leah D."
          />
        </div>
      </div>

      {/* FAQ */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 20 }}>Three questions, illuminated</h3>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 14 }}>
          <Faq q="Will it actually fit my fixture?" a="Shine A19 is a standard E26 base — same as most household lamps. If you're not sure, hit reply and we'll check for you." />
          <Faq q="Is it really worth $25 a bulb?" a="Honestly? Only if you care how your home feels. The diodes are pricier than the ones in a $4 LED — but they're also the difference between &lsquo;light&rsquo; and &lsquo;sunlight.&rsquo;" />
          <Faq q="What if I don't like it?" a="Send it back. 60 days, even if it's been used. We'll refund you, no questions, no hard feelings." />
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 18 }}>
        <CTA>Switch it back on →</CTA>
        <p style={{ marginTop: 14, fontSize: 12, color: "var(--warm-500)" }}>
          PS — tomorrow we've got one more spark for you. ☀️
        </p>
      </div>
    </>
  );
}

function Faq({ q, a }) {
  return (
    <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 14, padding: "14px 16px" }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 15, color: "var(--ink-900)", display: "flex", alignItems: "flex-start", gap: 8 }}>
        <span style={{ color: "var(--sun-600)" }}>Q.</span>
        <span>{q}</span>
      </div>
      <div style={{ fontSize: 14, color: "var(--ink-700)", lineHeight: 1.55, marginTop: 6, paddingLeft: 22 }} dangerouslySetInnerHTML={{ __html: a }} />
    </div>
  );
}

// ============================================================
// CART EMAIL 3 — Last call · 10% off (sent ~48-72 hours later)
// ============================================================
function CartEmail3({ product }) {
  const discounted = Math.round(product.subtotal * 0.9);
  return (
    <>
      <div className="em-urgent">
        ⏰ <span className="red">24 hours till lights out</span> — your cart and 10% off expire tomorrow.
      </div>

      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Before the sun sets on this</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 40 }}>
          One last <span className="eh-accent">spark.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          If now's not the moment, no worries. We just didn't want you to miss <b>10% off</b> before we dim the lights.
        </p>
      </div>

      {/* The coupon */}
      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Coupon
          code="COMEBACK10"
          label="10% OFF · A LITTLE WATTAGE ON US"
          fine="Expires in 24 hours. Auto-applies at checkout. Free U.S. shipping included."
        />
      </div>

      {/* Cart line item — with discount shown */}
      <div className="em-section" style={{ paddingTop: 12, paddingBottom: 8 }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14, color: "var(--ink-700)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
          Your cart (with COMEBACK10 applied)
        </div>
        <CartLineItem product={product} discountedSubtotal={discounted} />
      </div>

      {/* Totals breakdown */}
      <div className="em-section" style={{ paddingTop: 0 }}>
        <div style={{
          background: "var(--cream-100)",
          borderRadius: 12,
          padding: "14px 16px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontSize: 14,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-700)" }}>
            <span>Subtotal</span><span>${product.subtotal}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--sun-700)", fontWeight: 700 }}>
            <span>COMEBACK10 (10% off)</span><span>−${product.subtotal - discounted}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-700)" }}>
            <span>Shipping</span><span>FREE 🚚</span>
          </div>
          <div style={{ borderTop: "1px solid var(--border-strong)", marginTop: 4, paddingTop: 8, display: "flex", justifyContent: "space-between", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 16, color: "var(--ink-900)" }}>
            <span>Total</span><span>${discounted}</span>
          </div>
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Light it up — use COMEBACK10 →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          And if you do change your mind — that's okay too. We'll keep the porch light on. ☀️
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8 }}>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 17, color: "var(--ink-700)", textAlign: "center", padding: "8px 16px", lineHeight: 1.5 }}>
          P.S. — your cart and 10% off both expire in 24 hours. After that we'll quietly dim the lights and pack everything away.
        </p>
        <p style={{ textAlign: "center", marginTop: 8, color: "var(--ink-700)" }}>
          — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

Object.assign(window, {
  CART_PRODUCTS,
  CartLineItem,
  CartEmail1, CartEmail2, CartEmail3,
});
