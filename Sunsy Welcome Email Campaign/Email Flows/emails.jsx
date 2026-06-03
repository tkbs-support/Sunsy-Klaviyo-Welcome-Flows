// emails.jsx
// All five email bodies (with 3 variants for email 1).
// Each <EmailNX> renders the body content of <EmailShell> — the shell
// (sunsy wordmark + trust row + footer) is added by <EmailPreview>.

/* eslint-disable no-undef */

// ============================================================
// EMAIL 1 — WELCOME (three variants)
// ============================================================

// 1A · Combined: welcome + coupon + a short note from Derek & Malissa (default)
function Email1A() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Welcome to Sunsy</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Light that feels like <span className="eh-accent">sunlight.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          You just joined <b>8,000+ Sun lovers</b> who think their lights should feel as good as a sunny afternoon. We're so glad you're here.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8, paddingBottom: 8 }}>
        <Coupon
          code="WELCOMESUN"
          label="A LITTLE THANK-YOU"
          fine="Free shipping on your first order. U.S. only · no minimum · expires in 5 days."
        />
      </div>

      <div className="em-section" style={{ paddingTop: 12, textAlign: "center" }}>
        <CTA>Shop Sunsy Shine →</CTA>
      </div>

      <div className="em-hero-wrap" style={{ marginTop: 12 }}>
        <img className="em-hero" src={IMG.hero} alt="Sunsy Shine bulb on a cloud" />
      </div>

      {/* A short note from the founders, with their photo */}
      <div className="em-section">
        <span className="eyebrow">A note from the founders</span>
        <h3 className="eh" style={{ marginTop: 8 }}>
          Hi, we're <span className="eh-accent">Derek &amp; Malissa.</span>
        </h3>
        <div className="em-hero-wrap" style={{ marginTop: 14, borderRadius: 18, overflow: "hidden" }}>
          <img className="em-hero" src={IMG.founders} alt="Derek and Malissa, founders of Sunsy" />
        </div>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          We started Sunsy for a pretty simple reason — we love the Sun, and we couldn't find a bulb that actually felt like it. So we made some.
        </p>
        <p style={{ marginTop: 12, color: "var(--ink-700)", lineHeight: 1.7 }}>
          We obsessed over the diodes. We measured the flicker. We tortured prototypes until they came out the way the Sun does — <b>warm, true, and steady.</b>
        </p>
        <p style={{ marginTop: 12, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Over the next week we'll share a few short notes — the story behind Sunsy, the science, what our customers think. We hope you stick around.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 18, color: "var(--ink-700)", textAlign: "center", padding: "8px 0" }}>
          "After all, the Sun doesn't flicker. Neither should your lights."
        </p>
        <p style={{ textAlign: "center", marginTop: 12, color: "var(--ink-700)" }}>
          ☀️ Welcome aboard,<br />
          <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 18, color: "var(--ink-900)" }}>
            Derek &amp; Malissa
          </span>
        </p>
      </div>
    </>
  );
}

// 1B · Founder note
function Email1B() {
  return (
    <>
      <div className="em-section" style={{ textAlign: "center", paddingBottom: 8 }}>
        <span className="eyebrow">A note from the founders</span>
      </div>

      <div className="em-hero-wrap" style={{ margin: "0 24px", borderRadius: 18, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.founders} alt="Derek and Malissa, founders of Sunsy" />
      </div>

      <div className="em-section">
        <h1 className="eh" style={{ fontSize: 36, textAlign: "center" }}>
          Hi, we're <span className="eh-accent">Derek &amp; Malissa.</span>
        </h1>
        <p style={{ marginTop: 16, fontSize: 16, color: "var(--ink-700)", lineHeight: 1.7 }}>
          We started this whole thing for a pretty simple reason: we love the Sun, and we couldn't find a single bulb that actually felt like it. So we made some.
        </p>
        <p style={{ marginTop: 14, fontSize: 16, color: "var(--ink-700)", lineHeight: 1.7 }}>
          We obsessed over the diodes. We measured the flicker. We tortured prototypes until they came out the way the Sun does — <b>warm, true, and steady.</b>
        </p>
        <p style={{ marginTop: 14, fontSize: 16, color: "var(--ink-700)", lineHeight: 1.7 }}>
          To say thanks for joining us, here's free shipping on your first order. It's the least we can do.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 0, paddingBottom: 8 }}>
        <Coupon
          code="WELCOMESUN"
          label="ON US — FREE SHIPPING"
          fine="No minimum. U.S. orders. Expires in 5 days — we'll remind you."
        />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 12 }}>
        <CTA>See what we made →</CTA>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)", marginTop: 8 }}>
          ☀️ Talk soon,<br />
          <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 20, color: "var(--ink-900)" }}>
            Derek &amp; Malissa
          </span>
        </p>
      </div>
    </>
  );
}

// 1C · Visual / minimal
function Email1C() {
  return (
    <>
      <div className="em-hero-wrap" style={{ position: "relative" }}>
        <img className="em-hero" src={IMG.stylized2700} alt="Sunsy Shine bulb glowing among clouds" />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 28 }}>
        <span className="eyebrow">Welcome to Sunsy</span>
        <h1 className="eh" style={{ marginTop: 12, fontSize: 56, lineHeight: 1 }}>
          Hello, <span className="eh-accent">sunshine.</span>
        </h1>
        <p className="lede" style={{ marginTop: 16, maxWidth: 420, marginLeft: "auto", marginRight: "auto" }}>
          You're in. Here's a thank-you on us — free shipping on your first order.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <Coupon
          code="WELCOMESUN"
          label="FREE SHIPPING · YOUR FIRST ORDER"
          fine="Auto-applies at checkout. Expires in 5 days."
        />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16, paddingBottom: 32 }}>
        <CTA>Browse Shine →</CTA>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 17, color: "var(--ink-700)", marginTop: 24 }}>
          Light that feels like sunlight. ☀️
        </p>
      </div>
    </>
  );
}

// ============================================================
// EMAIL 2 — STORY · Why we made Sunsy
// ============================================================
function Email2() {
  return (
    <>
      <div className="em-section" style={{ textAlign: "center", paddingBottom: 8 }}>
        <span className="eyebrow">Why we made Sunsy · email 2 of 5</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 40 }}>
          Bringing <span className="eh-accent">Sunlight Inside.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          The Sun does something to us that no other light does. We thought our homes deserved a little of that, too.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.northernForest} alt="Sunlight streaming through a northern forest" />
      </div>

      <div className="em-section">
        <p style={{ color: "var(--ink-700)", lineHeight: 1.7 }}>
          Think about how you feel when you step outside on a clear morning. Or when the afternoon sun streams through a window. Or when the sky turns golden in the evening.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          That isn't magic — it's <b>biology.</b> Our circadian rhythms, our moods, our energy, even the way our skin looks in the mirror — all of it is shaped by the light we're under.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          And yet most of us spend <b>~90% of our lives indoors,</b> under bulbs that flicker, miss half the spectrum, and make a tomato look gray.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          That felt like a problem worth solving.
        </p>
      </div>

      <div className="em-section" style={{ background: "var(--cream-100)", margin: "8px 24px", borderRadius: 20, padding: 24 }}>
        <span className="eyebrow">Our mission</span>
        <p style={{ marginTop: 8, fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 22, lineHeight: 1.35, color: "var(--ink-900)" }}>
          To craft lighting that mimics the full spectrum of natural sunlight — so you can feel the warmth and vibrance of the Sun, in your home.
        </p>
      </div>

      <div className="em-section">
        <h3 className="eh" style={{ fontSize: 22 }}>What that took.</h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          A few years of obsessing over diodes. Test reports we actually believe. A constant-current driver that refuses to flicker. Cooling thick enough to last. Packaging that hurts to throw away (sorry).
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          More on the science in a couple of days. For now — thanks for letting us tell you why.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "0 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.stylized2700} alt="Sunsy Shine 2700K bulb on a warm wooden surface beside plants" />
      </div>
      <div className="em-section" style={{ paddingTop: 10 }}>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 16, color: "var(--ink-700)", textAlign: "center", lineHeight: 1.5 }}>
          What we ended up with: a little bit of sunlight, ready to screw into any lamp in your house.
        </p>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 8 }}>
        <CTA secondary href="#">Read the full story →</CTA>
      </div>

      <div className="em-section" style={{ paddingTop: 8 }}>
        <p style={{ textAlign: "center", color: "var(--ink-700)" }}>
          Next: <b>the science.</b> Two graphs that explain why Shine feels different the moment you flip it on.
        </p>
        <p style={{ textAlign: "center", marginTop: 18, color: "var(--ink-700)" }}>
          ☀️ — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

// ============================================================
// EMAIL 3 — SCIENCE (+ coupon reminder)
// ============================================================
function Email3() {
  return (
    <>
      <div className="em-section" style={{ textAlign: "center", paddingBottom: 8 }}>
        <span className="eyebrow">The science · email 3 of 5</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          The Sun doesn't flicker. <span className="eh-accent">Neither should your lights.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          Two graphs that explain why Shine feels different the moment you flip it on.
        </p>
      </div>

      {/* PART 1 — Full Spectrum */}
      <div className="em-section" style={{ paddingTop: 8 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>
          ☀️ Mimicking sunlight is what we do best.
        </h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)" }}>
          We use the world's best <b>broad-spectrum diodes</b> — which means no harsh blue spike, and more of the healthy red light your eyes actually want.
        </p>
      </div>
      <div className="em-hero-wrap" style={{ margin: "0 24px", borderRadius: 14, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.spectral} alt="Spectral comparison: generic LED vs Sunsy Shine" />
      </div>
      <div className="em-section" style={{ paddingTop: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          <div style={{ background: "var(--cream-100)", borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, color: "var(--ink-900)" }}>97</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>CRI Ra</div>
          </div>
          <div style={{ background: "var(--cream-100)", borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, color: "var(--ink-900)" }}>94</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>TM-30 Rf</div>
          </div>
          <div style={{ background: "var(--cream-100)", borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, color: "var(--ink-900)" }}>{"<1%"}</div>
            <div style={{ fontSize: 11, color: "var(--ink-700)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Flicker</div>
          </div>
        </div>
      </div>

      {/* PART 2 — Flicker */}
      <div className="em-section" style={{ paddingTop: 20 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>
          💡 Goodbye flicker, hello comfort.
        </h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)" }}>
          Most LEDs (and even incandescents) flicker invisibly — many times per second. That's headaches, eye strain, fatigue. <em className="accent">Shine</em> is engineered to be <em className="accent">flicker-free</em> even while dimmed.
        </p>
      </div>
      <div className="em-hero-wrap" style={{ margin: "0 24px", borderRadius: 14, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.flicker} alt="Flicker comparison: generic LED waveform vs Sunsy Shine's flat output" />
      </div>

      {/* PART 3 — Color rendering */}
      <div className="em-section" style={{ paddingTop: 20 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>
          🎨 See your world in true color.
        </h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)" }}>
          Same fruit, two bulbs. No filter, no funny business — just the difference between CRI 85 and CRI 97.
        </p>
        <div className="em-compare" style={{ marginTop: 14 }}>
          <div className="col">
            <img src={IMG.criLow} alt="Generic LED CRI 85" />
            <div className="cap">Generic LED<span className="sub">CRI 85</span></div>
          </div>
          <div className="col">
            <img src={IMG.criHigh} alt="Sunsy Shine CRI 97" />
            <div className="cap">Sunsy Shine<span className="sub">CRI 97</span></div>
          </div>
        </div>
      </div>

      {/* Coupon reminder */}
      <div className="em-section" style={{ paddingTop: 22 }}>
        <div style={{ background: "var(--sun-50)", border: "1px solid var(--sun-200)", borderRadius: 16, padding: "16px 18px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 28 }}>☀️</div>
          <div style={{ flex: 1, fontSize: 14, color: "var(--ink-800)", lineHeight: 1.5 }}>
            <b>Quick reminder —</b> your welcome code <b style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}>WELCOMESUN</b> is still good. Free shipping on your first order, no minimum.
          </div>
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Shop Shine A19 →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Full lab reports are on the product page — TM-30, flicker percent, the whole nerd buffet.
        </p>
      </div>
    </>
  );
}

// ============================================================
// EMAIL 4 — SOCIAL PROOF
// ============================================================
function Email4() {
  return (
    <>
      <div className="em-section" style={{ textAlign: "center", paddingBottom: 8 }}>
        <span className="eyebrow">Customer love ❤️ · email 4 of 5</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Our customers <span className="eh-accent">tell it better than we do.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          8,000+ Sun lovers. 5-star average. A handful of our favorite recent notes — and a peek inside their homes.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.review5} alt="Sunsy Shine bulbs installed in a customer's home" />
      </div>
      <div className="em-section" style={{ paddingTop: 10, paddingBottom: 4 }}>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 16, color: "var(--ink-700)", textAlign: "center", lineHeight: 1.5 }}>
          "Living in Chicago, where winter darkness hits by 4 p.m., these bulbs have been an absolute game-changer." — Ash
        </p>
      </div>

      <div className="em-section" style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 8 }}>
        <Review
          quote="Recently purchased two light bulbs and I cannot say enough about them. I have owned variations of full-spectrum light bulbs over the years, but these are by far the best!"
          avatar={IMG.avGreg}
          name="Greg E."
        />
        <Review
          quote="I struggle with eye strain and headaches in the evening, but with Sunsy, I noticed an immediate difference — no more strain, no flicker! 100% worth it if you deal with eye strain or headaches."
          avatar={IMG.avLeah}
          name="Leah D."
        />
        <Review
          quote="I absolutely love my Sunsy bulb! It creates such a warm and inviting atmosphere in our living room."
          avatar={IMG.avRick}
          name="Rick R."
        />
      </div>

      {/* vs others comparison */}
      <div className="em-section" style={{ paddingTop: 20 }}>
        <h3 className="eh" style={{ fontSize: 22, textAlign: "center" }}>
          Sunsy vs. the rest
        </h3>
        <p style={{ textAlign: "center", color: "var(--ink-700)", marginTop: 6, fontSize: 14 }}>
          How does <b>Shine</b> compare to other "full-spectrum" bulbs and generic LEDs?
        </p>

        <table className="cmp" style={{ marginTop: 14 }}>
          <thead>
            <tr>
              <th></th>
              <th className="sunsy-col">Sunsy<br />Shine™</th>
              <th>Other<br />"Full-Spec"</th>
              <th>Generic<br />LED</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>☀️ Mimics Sunlight</td>
              <td className="sunsy-col y">✓</td>
              <td className="n">Sometimes*</td>
              <td className="n">✗</td>
            </tr>
            <tr>
              <td>💡 Flicker-Free</td>
              <td className="sunsy-col y">✓</td>
              <td className="n">Sometimes**</td>
              <td className="n">Sometimes**</td>
            </tr>
            <tr>
              <td>🚚 Free 60-day Returns</td>
              <td className="sunsy-col y">✓</td>
              <td className="n">✗</td>
              <td className="n">✗</td>
            </tr>
            <tr>
              <td>🛡️ 3-yr Warranty</td>
              <td className="sunsy-col y">✓</td>
              <td className="n">✗</td>
              <td className="n">✗</td>
            </tr>
            <tr>
              <td>🔬 Provides Test Data</td>
              <td className="sunsy-col y">✓</td>
              <td className="n">Limited</td>
              <td className="n">✗</td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: 11, color: "var(--warm-500)", marginTop: 10, lineHeight: 1.5 }}>
          * "Full-spectrum" often means nothing without published test data. ** Some bulbs are flicker-free at full brightness but flicker when dimmed.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 12 }}>
        <h3 className="eh" style={{ fontSize: 20, textAlign: "center" }}>From our customers' homes</h3>
        <p style={{ textAlign: "center", color: "var(--ink-700)", marginTop: 6, fontSize: 14 }}>
          Tag us <a href="#" style={{ color: "var(--sun-700)", fontWeight: 700 }}>@sunsylighting</a> and we'll feature you.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 14 }}>
          <img src={IMG.review1} alt="Sunsy customer home #1" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 12 }} />
          <img src={IMG.review3} alt="Sunsy customer home #2" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 12 }} />
          <img src={IMG.review4} alt="Sunsy customer home #3" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", borderRadius: 12 }} />
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 14 }}>
        <CTA>Try Shine, risk-free →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          60 days to send it back if it's not for you. Even if you've used it. We'll keep the lights on.
        </p>
      </div>
    </>
  );
}

// ============================================================
// EMAIL 5 — THE PITCH (24-hour warning)
// ============================================================
function Email5() {
  return (
    <>
      <div className="em-urgent">
        ⏰ <span className="red">24 hours left</span> — your free-shipping code expires tomorrow.
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingBottom: 8 }}>
        <span className="eyebrow">The final note · email 5 of 5</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 40 }}>
          It's time to meet <span className="eh-accent">Shine.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          Full spectrum. Zero flicker. $25. Free shipping if you order before tomorrow.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.allThree} alt="All three Sunsy Shine bulbs — 2700K, 4000K, 5700K" />
      </div>

      {/* Product card */}
      <div className="em-section" style={{ paddingTop: 16 }}>
        <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 20, padding: 20, boxShadow: "var(--shadow-sm)" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <h3 className="eh" style={{ fontSize: 22 }}>Shine A19 — The Sunlight Bulb</h3>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 22, color: "var(--sun-700)", marginLeft: "auto" }}>$25</span>
          </div>
          <p style={{ marginTop: 8, fontSize: 14, color: "var(--ink-700)" }}>
            670 lumens · 11W · E26 · dimmable · three color temperatures.
          </p>
          <div style={{ marginTop: 14 }}>
            <ColorTempRow />
          </div>
        </div>
      </div>

      {/* Reasons */}
      <div className="em-section" style={{ paddingTop: 16 }}>
        <Benefit emo="☀️" title="Instant mood & energy boost" desc="Patented light that mimics a sunny afternoon." />
        <Benefit emo="💡" title="Zero eye strain or headaches" desc="Flicker-free, even while dimmed." />
        <Benefit emo="🌙" title="Wake up refreshed" desc="Syncs your natural circadian rhythm." />
        <Benefit emo="❤️" title="Built to last" desc="60-day trial · 3-year unlimited warranty. Even if your dog decides it's a chew toy." />
      </div>

      {/* Final coupon */}
      <div className="em-section" style={{ paddingTop: 8 }}>
        <Coupon
          code="WELCOMESUN"
          label="EXPIRES IN 24 HOURS"
          fine="Free shipping on your first order. No minimum. U.S. only."
        />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 16 }}>
        <CTA>Get my bulbs →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Or, browse the full collection — there's a Shine for every fixture in your house.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 8 }}>
        <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 17, color: "var(--ink-700)", textAlign: "center", padding: "8px 16px", lineHeight: 1.5 }}>
          P.S. — your free-shipping code expires in 24 hours. After that we'll be sad. Don't make us sad. ☀️
        </p>
        <p style={{ textAlign: "center", marginTop: 8, color: "var(--ink-700)" }}>
          — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

// expose
Object.assign(window, { Email1A, Email1B, Email1C, Email2, Email3, Email4, Email5 });
