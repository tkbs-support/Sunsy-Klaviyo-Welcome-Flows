// sunset-emails.jsx
// 3-email sunset flow for subscribers who never purchased after 60 days.
// Arc: re-engage → 10% off comeback → final goodbye.
// Tone: warm and humble.

/* eslint-disable no-undef */

// ============================================================
// SUNSET 1 — Re-engage (sent at day 60)
// ============================================================
function SunsetEmail1() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Are we still on?</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Things have gotten a little <span className="eh-accent">dim</span> around here.
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          It's been a couple of months without a peep. Inboxes are busy places — we get it.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.stylized2700} alt="Sunsy Shine 2700K bulb on a wooden surface" />
      </div>

      <div className="em-section">
        <p style={{ color: "var(--ink-700)", lineHeight: 1.7 }}>
          We just wanted to check in. You signed up a little while ago, and we haven't heard back, so we figured we'd say hi properly.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          A quick reminder of what we're up to: we make light bulbs that feel like sunlight. Full spectrum, flicker-free, easy on the eyes. Made by two people (us, hi 👋) who got tired of harsh LEDs.
        </p>
      </div>

      <div className="em-section">
        <h3 className="eh" style={{ fontSize: 22, textAlign: "center" }}>
          A few bright spots since we last talked
        </h3>
        <div style={{ marginTop: 14 }}>
          <Benefit emo="☀️" title="2700K Gentle Sun is back in stock" desc="The warm one. Folks kept asking — we listened." />
          <Benefit emo="📰" title="Wirecutter shined a light on us" desc="They called Shine the best full-spectrum bulb they tested. We blushed." />
          <Benefit emo="🛏️" title="Customers are catching better z's" desc="Turns out warmer evening light + zero flicker = a calmer wind-down." />
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Keep the lights on →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Or, <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>turn the brightness down</a> on what you hear from us.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)" }}>
          ☀️ — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

// ============================================================
// SUNSET 2 — Incentive (sent at day 67)
// ============================================================
function SunsetEmail2() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">A spark, on us</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Maybe this is the <span className="eh-accent">bright idea.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          We don't usually do discounts. But if a little something would tip the scales — here's a spark.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Coupon
          code="HELLOAGAIN10"
          label="10% OFF — YOUR FIRST ORDER"
          fine="One-time use. Auto-applies at checkout. Free U.S. shipping included. Expires in 7 days."
        />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 12 }}>
        <CTA>Use HELLOAGAIN10 →</CTA>
      </div>

      <div className="em-hero-wrap" style={{ margin: "16px 24px 8px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.allThree} alt="All three Sunsy Shine bulbs — 2700K, 4000K, 5700K" />
      </div>

      <div className="em-section">
        <h3 className="eh" style={{ fontSize: 20 }}>Why folks finally screw one in:</h3>
        <div style={{ marginTop: 12 }}>
          <Benefit emo="☀️" title="Light that actually feels like sunlight" desc="Patented full-spectrum diodes — no harsh blue spike." />
          <Benefit emo="💡" title="Flicker-free, even while dimmed" desc="No headaches. No eye strain. Just steady, sun-like light." />
          <Benefit emo="🛡️" title="60 days to send it back" desc="No questions, even if you've used it." />
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 8 }}>
        <Review
          quote="Living in Chicago, where winter darkness hits by 4 p.m., these bulbs have been an absolute game-changer for my mood and energy."
          avatar={IMG.avLeah}
          name="Ash B."
        />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Light one up — 10% off →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Code expires in 7 days. No pressure, just a heads-up.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)" }}>
          ☀️ — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

// ============================================================
// SUNSET 3 — Final goodbye (sent at day 74)
// ============================================================
function SunsetEmail3() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Before we dim the lights</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          We'll <span className="eh-accent">see ourselves out.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          If we don't hear back, this'll be the last note you get from us. No hard feelings — promise.
        </p>
      </div>

      <div className="em-section">
        <p style={{ color: "var(--ink-700)", lineHeight: 1.7 }}>
          We don't want to crowd anyone's inbox. So if you'd rather we keep the porch light on, just tap the button below. Either choice is the right one.
        </p>
      </div>

      {/* Two-button decision */}
      <div className="em-section" style={{ paddingTop: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <a href="#" className="em-cta" style={{
            display: "block",
            textAlign: "center",
            width: "100%",
            padding: "18px 24px",
            fontSize: 17,
            boxSizing: "border-box",
          }}>
            ☀️ Keep the lights on
          </a>
          <a href="#" style={{
            display: "block",
            textAlign: "center",
            width: "100%",
            padding: "16px 24px",
            fontSize: 15,
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            color: "var(--ink-700)",
            background: "transparent",
            border: "1px solid var(--border-strong)",
            borderRadius: 999,
            textDecoration: "none",
            boxSizing: "border-box",
          }}>
            Flip the switch off — no hard feelings
          </a>
        </div>
        <p style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "var(--warm-500)" }}>
          Or, <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>turn the brightness down</a> instead.
        </p>
      </div>

      {/* A farewell card from the founders */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <div style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 18,
          padding: 22,
        }}>
          <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 18, color: "var(--ink-900)", lineHeight: 1.5 }}>
            "Either way — thanks for letting us shine our light, even briefly. May the rest of your week be a sunny one."
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
            <img src={IMG.founders} alt="Derek and Malissa" style={{ width: 44, height: 44, borderRadius: 999, objectFit: "cover" }} />
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14, color: "var(--ink-900)" }}>
              Derek &amp; Malissa
              <div style={{ fontWeight: 600, fontSize: 12, color: "var(--ink-700)" }}>Founders, Sunsy</div>
            </div>
          </div>
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <p style={{ textAlign: "center", color: "var(--warm-500)", fontSize: 12 }}>
          The lights stay off unless you flip the switch above. ☀️
        </p>
      </div>
    </>
  );
}

Object.assign(window, {
  SunsetEmail1, SunsetEmail2, SunsetEmail3,
});
