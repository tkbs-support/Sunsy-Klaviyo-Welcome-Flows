// review-emails.jsx
// 2-email review request flow.
// E1: 14 days after delivery — warm ask, embedded star rating widget
// E2: ~10 days later — gentle reminder, shorter

/* eslint-disable no-undef */

// Bulb a customer is reviewing (mocked — switchable via Tweaks)
const REVIEW_PRODUCTS = {
  a19: { name: "Shine A19", sub: "The Sunlight Bulb", image: IMG.stylized2700, color: "2700K · Gentle Sun", swatch: "var(--ct-2700k)" },
  br30: { name: "Shine BR30", sub: "For cans & recessed fixtures", image: IMG.allThree, color: "4000K · Soft Daylight", swatch: "var(--ct-4000k)" },
  gu10: { name: "Shine GU10", sub: "For track & spotlight fixtures", image: IMG.benefits, color: "5700K · Real Sunlight", swatch: "var(--ct-5700k)" },
};

// Embedded star-rating widget — looks tappable, each star links to a review form
function StarPicker({ label = "How's it been so far?" }) {
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 18,
      padding: 22,
      textAlign: "center",
    }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--ink-900)" }}>
        {label}
      </div>
      <div style={{ marginTop: 14, display: "flex", justifyContent: "center", gap: 10 }}>
        {[1, 2, 3, 4, 5].map(n => (
          <a key={n} href="#" style={{
            width: 44, height: 44,
            borderRadius: 999,
            background: "var(--cream-100)",
            border: "1px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--sun-500)",
            fontSize: 22,
            textDecoration: "none",
            lineHeight: 1,
          }}>★</a>
        ))}
      </div>
      <div style={{ marginTop: 10, fontSize: 12, color: "var(--warm-500)" }}>
        Tap a star — takes 30 seconds.
      </div>
    </div>
  );
}

// "Your bulb" line item used in both emails
function ReviewedBulb({ product }) {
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
        width: 80, height: 80, flexShrink: 0,
        borderRadius: 12, overflow: "hidden",
        background: "var(--cream-100)",
      }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--warm-500)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Your bulb
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--ink-900)", marginTop: 4 }}>
          {product.name}
        </div>
        <div style={{ fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{product.sub}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: product.swatch, boxShadow: `0 0 6px ${product.swatch}` }} />
          <span style={{ fontSize: 12, color: "var(--ink-700)", fontWeight: 600 }}>{product.color}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// REVIEW EMAIL 1 — The ask (~14 days after delivery)
// ============================================================
function ReviewEmail1({ product }) {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Two weeks in · how's the glow?</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Has your <span className="eh-accent">Shine</span> been shining?
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          You've had it about two weeks — long enough to know if it's lighting up your day or just lighting up the lamp. Tell us either way?
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <ReviewedBulb product={product} />
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <StarPicker label="How's it been so far?" />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Leave a full review →</CTA>
        <p style={{ marginTop: 12, fontSize: 13, color: "var(--warm-500)" }}>
          Honest reviews help us — and the next person trying to figure out which bulb to buy.
        </p>
      </div>

      {/* Why it matters */}
      <div className="em-section" style={{ paddingTop: 14 }}>
        <div style={{ background: "var(--cream-100)", borderRadius: 16, padding: 20 }}>
          <h3 className="eh" style={{ fontSize: 18 }}>Why we ask</h3>
          <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.6, fontSize: 14 }}>
            We're a small operation. Honest reviews are how the rest of the world finds out about us. Even one line helps — and if it's not good news, we'd really like to hear that first.
          </p>
        </div>
      </div>

      {/* Not happy path */}
      <div className="em-section" style={{ paddingTop: 14 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)", fontSize: 14 }}>
          Not the right bulb? <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>We'll swap it</a> — even after you've used it. 60-day promise.
        </p>
        <p style={{ textAlign: "center", marginTop: 20, color: "var(--ink-700)" }}>
          ☀️ Thanks for shining with us,<br />
          <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

// ============================================================
// REVIEW EMAIL 2 — Gentle reminder (~10 days later)
// ============================================================
function ReviewEmail2({ product }) {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">No pressure · still curious</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          A quick <span className="eh-accent">flash</span> of your thoughts?
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          We poked you about a review a couple weeks ago — and we know inboxes are bright places. So we'll keep this one short.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <ReviewedBulb product={product} />
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <StarPicker label="One tap is all we need:" />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 12 }}>
        <CTA secondary>Write a few words instead →</CTA>
      </div>

      {/* Founder line */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <div style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 18,
          padding: 20,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}>
          <img src={IMG.founders} alt="Derek and Malissa" style={{ width: 56, height: 56, borderRadius: 999, objectFit: "cover", flexShrink: 0 }} />
          <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 15, color: "var(--ink-800)", lineHeight: 1.55 }}>
            "Even a single line helps us — and helps the next person trying to figure out if a 'sunlight bulb' is for real."
          </p>
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 14 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)", fontSize: 14 }}>
          Or if you'd rather <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>just reply to this email</a> — we read every one.
        </p>
        <p style={{ textAlign: "center", marginTop: 18, fontSize: 12, color: "var(--warm-500)" }}>
          This is the last we'll bug you about reviews. Promise. ☀️
        </p>
      </div>
    </>
  );
}

Object.assign(window, {
  REVIEW_PRODUCTS,
  StarPicker, ReviewedBulb,
  ReviewEmail1, ReviewEmail2,
});
