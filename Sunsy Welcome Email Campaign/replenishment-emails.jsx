// replenishment-emails.jsx
// 1-email anniversary nudge sent ~2.5 years after purchase.
// Angle: warm "almost 3 years of sunshine!" celebration + soft restock nudge.
// No incentive — trusting the brand.

/* eslint-disable no-undef */

const REPLENISH_PRODUCT = {
  name: "Shine A19",
  sub: "The Sunlight Bulb · 2700K",
  image: IMG.stylized2700,
  qty: 3,
  unit: 25,
  subtotal: 75,
};

function ReplenishEmail1() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Hard to believe · but here we are</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Almost <span className="eh-accent">three years</span> of sunshine.
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          You picked up your first Sunsy bulb a while back. Two and a half years and tens of thousands of hours later — that little guy has done some honest work.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.stylized2700} alt="Sunsy Shine bulb still glowing after years of use" />
      </div>

      {/* The little anniversary tally */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 22, textAlign: "center" }}>What your bulb's been up to</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 14 }}>
          <div style={{ background: "var(--cream-100)", borderRadius: 14, padding: "16px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 24, color: "var(--ink-900)" }}>~22k</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 2 }}>Hours lit</div>
          </div>
          <div style={{ background: "var(--cream-100)", borderRadius: 14, padding: "16px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 24, color: "var(--ink-900)" }}>~915</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 2 }}>Days bright</div>
          </div>
          <div style={{ background: "var(--cream-100)", borderRadius: 14, padding: "16px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 24, color: "var(--ink-900)" }}>0</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 2 }}>Flickers</div>
          </div>
        </div>
        <p style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "var(--warm-500)" }}>
          (Rough math, assuming about 3 hours a day. Your mileage may vary.)
        </p>
      </div>

      {/* The actual nudge */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>How to tell when it's time for a fresh one</h3>
        <p style={{ marginTop: 10, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Our bulbs are rated for about 25,000 hours — three years of normal use. Yours might still be glowing strong, or you might be starting to notice things:
        </p>
        <div style={{ marginTop: 14 }}>
          <Benefit emo="🪫" title="A slow fade" desc="The room feels a touch darker than it used to. Often the first sign." />
          <Benefit emo="🎨" title="Colors looking off" desc="Skin and food look a little less vibrant than they did when it was new." />
          <Benefit emo="💡" title="A flickery moment" desc="Even our bulbs eventually get tired. If it's stuttering, it's done its tour." />
        </div>
      </div>

      {/* Product card */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 20, textAlign: "center" }}>Time for a refresh?</h3>
        <div style={{ marginTop: 14, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 20, padding: 16, display: "flex", gap: 14, alignItems: "center", boxShadow: "var(--shadow-sm)" }}>
          <div style={{ width: 88, height: 88, flexShrink: 0, borderRadius: 12, overflow: "hidden", background: "var(--cream-100)" }}>
            <img src={REPLENISH_PRODUCT.image} alt={REPLENISH_PRODUCT.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--ink-900)" }}>
              {REPLENISH_PRODUCT.name}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-700)", marginTop: 2 }}>{REPLENISH_PRODUCT.sub}</div>
            <div style={{ marginTop: 6, fontSize: 12, color: "var(--warm-500)" }}>The same bulb that's been with you all this time.</div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, color: "var(--ink-900)" }}>
              ${REPLENISH_PRODUCT.unit}
            </div>
            <div style={{ fontSize: 11, color: "var(--warm-500)" }}>each</div>
          </div>
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Restock my Shine →</CTA>
        <p style={{ marginTop: 12, fontSize: 13, color: "var(--warm-500)" }}>
          Free shipping. Still 60-day returns. Still 3-year warranty on the new ones.
        </p>
      </div>

      {/* Warranty reassurance */}
      <div className="em-section" style={{ paddingTop: 14 }}>
        <div style={{ background: "var(--sun-50)", border: "1px solid var(--sun-200)", borderRadius: 16, padding: 18, display: "flex", alignItems: "flex-start", gap: 14 }}>
          <div style={{ fontSize: 22, lineHeight: 1 }}>🛡️</div>
          <div style={{ flex: 1, fontSize: 14, color: "var(--ink-800)", lineHeight: 1.55 }}>
            <b>Did your bulb call it quits before now?</b> Our 3-year warranty doesn't have an asterisk. <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>Hit reply</a> and we'll send a replacement, free.
          </div>
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 16 }}>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 17, color: "var(--ink-700)", textAlign: "center", padding: "8px 16px", lineHeight: 1.5 }}>
          "Whether you restock or not — thanks for keeping a little piece of the Sun in your home. It's been a good run."
        </p>
        <p style={{ textAlign: "center", marginTop: 10, color: "var(--ink-700)" }}>
          ☀️ — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

Object.assign(window, { ReplenishEmail1 });
