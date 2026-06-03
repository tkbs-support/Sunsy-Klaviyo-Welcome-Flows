// emails-v2.jsx
// Welcome Flow v2 — science & authority/teaching focus.
// No coupons. Five educational emails that build trust through knowledge
// rather than discounts. Reuses shared helpers from email-shared.jsx
// (Wordmark, CTA, Benefit, Review, etc.) but defines its own bodies.
//
// Arc:
//   01 · Welcome (teaching frame)
//   02 · Why light matters (biology)
//   03 · The science of spectrum & color
//   04 · The science of flicker & comfort
//   05 · Light & your day (how to use color temperature)

/* eslint-disable no-undef */

// --- Small repeated UI for v2 -------------------------------------

// Educational "did you know" callout — used across science emails to
// build authority without leaning on price/incentive copy.
function FactCard({ stat, label, source }) {
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 14,
      padding: "14px 16px",
    }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 26, color: "var(--ink-900)", lineHeight: 1.05 }}>
        {stat}
      </div>
      <div style={{ marginTop: 6, fontSize: 14, color: "var(--ink-700)", lineHeight: 1.5 }}>
        {label}
      </div>
      {source && (
        <div style={{ marginTop: 8, fontSize: 11, color: "var(--warm-500)", fontStyle: "italic" }}>
          — {source}
        </div>
      )}
    </div>
  );
}

// Glossary / definition line — used to teach a single term.
function Glossary({ term, def }) {
  return (
    <div style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
      <div style={{
        flexShrink: 0,
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: 14,
        color: "var(--sun-700)",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
        width: 86,
      }}>
        {term}
      </div>
      <div style={{ flex: 1, fontSize: 14, color: "var(--ink-700)", lineHeight: 1.55 }}>
        {def}
      </div>
    </div>
  );
}

// Up-next teaser shown at the foot of every educational email.
function UpNext({ next }) {
  return (
    <div style={{
      background: "var(--cream-100)",
      borderRadius: 14,
      padding: 16,
      display: "flex",
      gap: 12,
      alignItems: "center",
    }}>
      <div style={{ fontSize: 22 }}>📩</div>
      <div style={{ flex: 1, fontSize: 14, color: "var(--ink-700)", lineHeight: 1.5 }}>
        <b style={{ color: "var(--ink-900)" }}>Coming up:</b> {next}
      </div>
    </div>
  );
}

// ============================================================
// V2 · EMAIL 1 — Welcome (highlight reel + founder intro)
// ============================================================
function EmailV2_1() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Welcome to Sunsy</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          Most of us have never been <span className="eh-accent">taught about light.</span>
        </h1>
        <p className="lede" style={{ marginTop: 14 }}>
          Here's the short version — what makes Sunsy different, in three things you can see, feel, and measure.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ marginTop: 10 }}>
        <img className="em-hero" src={IMG.stylized2700} alt="Sunsy Shine 2700K bulb" />
      </div>

      {/* HIGHLIGHT 1 — Circadian / how you feel (→ Email 2) */}
      <div className="em-section" style={{ paddingTop: 20 }}>
        <span className="eyebrow">🌙 Built for your body</span>
        <h3 className="eh" style={{ fontSize: 22, marginTop: 8 }}>
          Better sleep. More energy. Less eye strain.
        </h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Supporting your circadian rhythm yields better sleep, natural daytime energy, reduced eye strain, and improved mood. Three color temperatures let you match what the sun does naturally — warm in the evening, bright during the day.
        </p>
        <div style={{ marginTop: 14 }}>
          <ColorTempRow />
        </div>
      </div>

      {/* HIGHLIGHT 2 — Spectrum / true color (→ Email 3) */}
      <div className="em-section" style={{ paddingTop: 24 }}>
        <span className="eyebrow">☀️ True color</span>
        <h3 className="eh" style={{ fontSize: 22, marginTop: 8 }}>
          Same fruit. Two bulbs. No filter.
        </h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Most LEDs have a sharp blue spike and miss half the spectrum. Sunsy Shine uses SunLike diodes to mimic the actual visible spectrum of sunlight — CRI 97, where cheap LEDs sit at 80.
        </p>
      </div>
      <div className="em-compare" style={{ margin: "0 24px" }}>
        <div className="col">
          <img src={IMG.criLow} alt="Generic LED CRI 85" />
          <div className="cap">Generic LED<span className="sub">CRI 85</span></div>
        </div>
        <div className="col">
          <img src={IMG.criHigh} alt="Sunsy Shine CRI 97" />
          <div className="cap">Sunsy Shine<span className="sub">CRI 97</span></div>
        </div>
      </div>

      {/* HIGHLIGHT 3 — Flicker-free (→ Email 4) */}
      <div className="em-section" style={{ paddingTop: 24 }}>
        <span className="eyebrow">💡 Zero flicker</span>
        <h3 className="eh" style={{ fontSize: 22, marginTop: 8 }}>
          Most lights flicker 120 times per second. Ours don't.
        </h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Though imperceptible, your brain processes that flicker — causing fatigue, eye strain, and headaches. Shine bulbs use premium drivers maintaining under 1% flicker, making them gentler for headache-prone or light-sensitive individuals.
        </p>
        <p style={{ marginTop: 16, fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 18, color: "var(--ink-700)", textAlign: "center", padding: "8px 0", lineHeight: 1.5 }}>
          "After all, the Sun doesn't flicker. Neither should your lights."
        </p>
        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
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

      {/* Primary CTA */}
      <div className="em-section" style={{ textAlign: "center", paddingTop: 20 }}>
        <CTA href="https://sunsy.co/products/shine-full-spectrum-light-bulb">Shop Sunsy Shine →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Free shipping. 60-day returns. 3-year warranty.
        </p>
      </div>

      {/* Founder note */}
      <div className="em-section" style={{ paddingTop: 14 }}>
        <div style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 18,
          padding: 20,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}>
          <img src={IMG.founders} alt="Derek and Malissa" style={{ width: 64, height: 64, borderRadius: 999, objectFit: "cover", flexShrink: 0 }} />
          <p style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 15, color: "var(--ink-800)", lineHeight: 1.55 }}>
            "We love the Sun. Its warmth, its energy, and the way it brightens everything around us. When we couldn't find quality lighting that captured that natural, sunlit feeling, we decided to create our own. That's how Sunsy was born — and now we'd like to share what we learned getting here."<br />
            <span style={{ color: "var(--ink-900)", fontWeight: 600, marginTop: 4, display: "inline-block" }}>— Derek &amp; Malissa, founders</span>
          </p>
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 0 }}>
        <UpNext next="Over the next few days, we'll go deeper on each of these — the science, the specs, and how to use light in your home." />
      </div>
    </>
  );
}

// ============================================================
// V2 · EMAIL 2 — Why light matters (biology)
// ============================================================
function EmailV2_2() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Lesson 1 of 4 · biology</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 40 }}>
          Why we're wired for <span className="eh-accent">sunlight.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          Light isn't just illumination. It's the cue our bodies have used to keep time for the last few million years.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.northernForest} alt="Sunlight streaming through a northern forest" />
      </div>

      <div className="em-section">
        <p style={{ color: "var(--ink-700)", lineHeight: 1.7 }}>
          Step outside on a clear morning and you don't just see the sun — you <b>feel</b> it. Your alertness lifts. Your mood does too. Your eyes relax.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          That's not a coincidence. Your body's circadian rhythm — the internal clock that controls sleep, energy, and mood — is set by the light around you. Supporting that rhythm yields <b>better sleep, natural daytime energy, reduced eye strain, and improved mood.</b>
        </p>
      </div>

      <div className="em-section">
        <h3 className="eh" style={{ fontSize: 22 }}>What we lose indoors</h3>
        <p style={{ marginTop: 10, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Most of us spend the vast majority of our time indoors, under artificial light that doesn't come close to sunlight. It's missing wavelengths the sun has in abundance. And it doesn't shift across the day the way sunlight does.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Your body still <b>expects</b> sunlight. When it doesn't get it, the consequences are quiet but real: harder sleep, lower mood, foggier days.
        </p>
      </div>

      <div className="em-section" style={{ background: "var(--cream-100)", margin: "8px 24px", borderRadius: 20, padding: 24 }}>
        <span className="eyebrow">Our mission</span>
        <p style={{ marginTop: 8, fontFamily: "var(--font-accent)", fontStyle: "italic", fontSize: 22, lineHeight: 1.35, color: "var(--ink-900)" }}>
          To craft lighting products that mimic the full spectrum of natural sunlight, so you can feel the warmth and vibrance of the Sun in your home.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "16px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.hero} alt="Sunsy Shine bulb glowing warmly" />
      </div>
      <div className="em-section" style={{ paddingTop: 4 }}>
        <div style={{ marginTop: 0 }}>
          <ColorTempRow />
        </div>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 14 }}>
        <CTA secondary href="https://sunsy.co/products/shine-full-spectrum-light-bulb">Browse Sunsy Shine →</CTA>
      </div>

      <div className="em-section" style={{ paddingTop: 0 }}>
        <UpNext next="Tomorrow — what makes light look 'right.' Spectrum, CRI, and why most LEDs make a tomato look gray." />
      </div>
    </>
  );
}

// ============================================================
// V2 · EMAIL 3 — Spectrum & color rendering
// ============================================================
function EmailV2_3() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Lesson 2 of 4 · spectrum</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          What "<span className="eh-accent">full spectrum</span>" actually means.
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          White light isn't one color — it's all of them, mixed. The way a bulb mixes those colors decides everything else.
        </p>
      </div>

      {/* Glossary */}
      <div className="em-section" style={{ paddingTop: 12 }}>
        <h3 className="eh" style={{ fontSize: 20 }}>Three terms worth knowing</h3>
        <div style={{ marginTop: 10 }}>
          <Glossary
            term="Spectrum"
            def="The mix of wavelengths a bulb emits. Sunlight is smooth across the rainbow. Most LEDs have a sharp blue spike and big gaps in the cyan and red."
          />
          <Glossary
            term="CRI Ra"
            def="Color Rendering Index — a 0-100 score of how accurately a bulb shows colors versus sunlight. Cheap LEDs sit at 80. Sunsy Shine measures 97."
          />
          <Glossary
            term="TM-30 Rf"
            def="The newer, stricter standard. Uses 99 reference colors (CRI uses 8). Sunsy Shine scores 94 — exceptional."
          />
        </div>
      </div>

      {/* Spectral graph */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>What a bulb's spectrum actually looks like</h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Two bulbs can hit the same brightness and the same color temperature, but emit completely different spectra. That difference is why one room feels alive and another feels fluorescent.
        </p>
      </div>
      <div className="em-hero-wrap" style={{ margin: "0 24px", borderRadius: 14, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.spectral} alt="Spectral comparison: generic LED vs Sunsy Shine vs sunlight" />
      </div>
      <div className="em-section" style={{ paddingTop: 8 }}>
        <p style={{ fontSize: 13, color: "var(--warm-500)", textAlign: "center", lineHeight: 1.55 }}>
          Top: a typical LED. Notice the blue spike and the dip in the cyan-red band — the missing wavelengths your eyes use to judge true color. <br />
          Bottom: Sunsy Shine. Smooth across the visible spectrum, like sunlight.
        </p>
      </div>

      {/* The fruit demo */}
      <div className="em-section" style={{ paddingTop: 20 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>You can see the difference</h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Same fruit. Same camera. No filter. The only difference is the bulb shining on it.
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

      {/* Why most "full-spectrum" claims don't mean much */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>A small warning</h3>
        <p style={{ marginTop: 8, color: "var(--ink-700)", lineHeight: 1.7 }}>
          "Full spectrum" isn't a regulated term. Anyone can print it on a box.
        </p>
        <p style={{ marginTop: 12, color: "var(--ink-700)", lineHeight: 1.7 }}>
          The honest version is to publish the actual test data — CRI, TM-30, the spectral chart. We do, for every bulb we sell.
        </p>
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 14 }}>
        <CTA href="https://sunsy.co/products/shine-full-spectrum-light-bulb">See our lab reports + shop →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Free shipping. 60-day returns. 3-year warranty.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 14 }}>
        <UpNext next="In a couple of days — the invisible flicker hiding in your kitchen, and what it's been doing to your eyes." />
      </div>
    </>
  );
}

// ============================================================
// V2 · EMAIL 4 — Flicker & the nervous system
// ============================================================
function EmailV2_4() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Lesson 3 of 4 · flicker</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          The hidden noise <span className="eh-accent">in your lights.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          Most LEDs flicker around 120 times per second. You can't consciously see it. Your nervous system can.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "0 24px", borderRadius: 14, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.flicker} alt="Flicker comparison: generic LED waveform vs Sunsy Shine's flat output" />
      </div>
      <div className="em-section" style={{ paddingTop: 8 }}>
        <p style={{ fontSize: 13, color: "var(--warm-500)", textAlign: "center", lineHeight: 1.55 }}>
          Top: a typical LED, pulsing roughly 120 times per second. <br />
          Bottom: Sunsy Shine, measured at less than 1% flicker. Effectively a flat line.
        </p>
      </div>

      <div className="em-section">
        <h3 className="eh" style={{ fontSize: 22 }}>Why this happens</h3>
        <p style={{ marginTop: 10, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Wall current alternates 60 times a second. Cheap LED drivers convert that to DC poorly — so the light "flicks" with the AC waveform. Though imperceptible, your brain processes it, causing fatigue.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 4 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>What it does</h3>
        <p style={{ marginTop: 10, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Most LEDs have invisible flicker that causes eye strain — making them harder on headache-prone or light-sensitive individuals.
        </p>
        <div style={{ marginTop: 12 }}>
          <Benefit emo="🥴" title="Eye strain & fatigue" desc="Invisible flicker forces your eyes to constantly adjust. They get tired." />
          <Benefit emo="🤕" title="Headaches & migraines" desc="A known trigger, especially for people who are light-sensitive." />
        </div>
      </div>

      <div className="em-section" style={{ paddingTop: 14 }}>
        <FactCard
          stat="< 1%"
          label="Sunsy Shine's measured flicker percentage. Our premium drivers maintain under 1% flicker, mimicking natural sunlight stability."
        />
      </div>

      {/* Even while dimmed */}
      <div className="em-section" style={{ paddingTop: 14 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>A note on dimming</h3>
        <p style={{ marginTop: 10, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Many bulbs that pass flicker tests at full brightness fail dramatically when dimmed. That's because most dimmers chop the AC waveform. We use a constant-current driver — flat at 100%, flat at 10%.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "16px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.benefits2700} alt="Sunsy Shine 2700K benefits" />
      </div>

      <div className="em-section" style={{ textAlign: "center", paddingTop: 14 }}>
        <CTA href="https://sunsy.co/products/shine-full-spectrum-light-bulb">Try flicker-free light →</CTA>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          60-day risk-free trial. Not for you? Send it back.
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 14 }}>
        <UpNext next="The last lesson — color temperature, your body clock, and which Sunsy goes where in your house." />
      </div>
    </>
  );
}

// ============================================================
// V2 · EMAIL 5 — How to use light (color temperature)
// ============================================================
function EmailV2_5() {
  return (
    <>
      <div className="em-section" style={{ paddingBottom: 8, textAlign: "center" }}>
        <span className="eyebrow">Lesson 4 of 4 · the practical part</span>
        <h1 className="eh" style={{ marginTop: 10, fontSize: 38 }}>
          A short field guide to <span className="eh-accent">using light.</span>
        </h1>
        <p className="lede" style={{ marginTop: 12 }}>
          You know the biology and the science now. Here's how to actually apply it in your home.
        </p>
      </div>

      <div className="em-hero-wrap" style={{ margin: "8px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.allThree} alt="All three Sunsy Shine bulbs — 2700K, 4000K, 5700K" />
      </div>

      {/* Circadian intro */}
      <div className="em-section">
        <h3 className="eh" style={{ fontSize: 22 }}>The simple rule</h3>
        <p style={{ marginTop: 10, color: "var(--ink-700)", lineHeight: 1.7 }}>
          Sunlight shifts across the day. Cool and blue at noon. Warm and golden in the evening. Your body uses that shift to time everything from alertness to sleep.
        </p>
        <p style={{ marginTop: 14, color: "var(--ink-700)", lineHeight: 1.7 }}>
          So: <b>cooler light during the day, warmer light in the evening.</b> Match what's outside.
        </p>
      </div>

      {/* Three temperatures */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>The three temperatures we make</h3>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
          <TempCard
            k="2700K"
            name="Gentle Sun"
            sw="var(--ct-2700k)"
            tag="Sunset to bedtime"
            desc="Warm, golden, the color of incandescent light. The right call for living rooms, bedrooms, and anywhere you wind down. Helps you wind down before sleep."
          />
          <TempCard
            k="4000K"
            name="Soft Daylight"
            sw="var(--ct-4000k)"
            tag="Mid-day & working"
            desc="Neutral white. The all-rounder. Great for kitchens, offices, bathrooms — anywhere you need to see clearly without it feeling clinical."
          />
          <TempCard
            k="5700K"
            name="Real Sunlight"
            sw="var(--ct-5700k)"
            tag="Mornings & focused work"
            desc="Cool, bright, the color of midday sun. Use it where you need full alertness — workshops, studios, garages, or your morning desk."
          />
        </div>
      </div>

      {/* One-room cheat sheet */}
      <div className="em-section" style={{ paddingTop: 18 }}>
        <h3 className="eh" style={{ fontSize: 22 }}>A room-by-room cheat sheet</h3>
        <div style={{ marginTop: 12, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
          <RoomRow room="🛏️ Bedroom" temp="2700K Gentle Sun" />
          <RoomRow room="🛋️ Living room" temp="2700K Gentle Sun" />
          <RoomRow room="🍽️ Kitchen" temp="4000K Soft Daylight" />
          <RoomRow room="🚿 Bathroom" temp="4000K Soft Daylight" />
          <RoomRow room="💼 Home office" temp="4000K or 5700K" />
          <RoomRow room="🔧 Garage / studio" temp="5700K Real Sunlight" last />
        </div>
      </div>

      <div className="em-hero-wrap" style={{ margin: "16px 24px", borderRadius: 20, overflow: "hidden" }}>
        <img className="em-hero" src={IMG.allProducts} alt="Sunsy Shine full product lineup" />
      </div>

      {/* The soft CTA — no urgency, no coupon */}
      <div className="em-section" style={{ paddingTop: 22, textAlign: "center" }}>
        <h3 className="eh" style={{ fontSize: 26 }}>
          That's the whole curriculum.
        </h3>
        <p className="lede" style={{ marginTop: 10, color: "var(--ink-700)" }}>
          You now know more about light than 95% of people who buy bulbs. If you'd like to put any of it into practice, our store has every test report attached.
        </p>
        <div style={{ marginTop: 22 }}>
          <CTA>Explore Sunsy Shine →</CTA>
        </div>
        <p style={{ marginTop: 14, fontSize: 13, color: "var(--warm-500)" }}>
          Free shipping. 60-day returns. 3-year warranty. <a href="https://sunsy.co/products/shine-full-spectrum-light-bulb" style={{ color: "var(--sun-700)", fontWeight: 700 }}>Read the lab reports first →</a>
        </p>
      </div>

      <div className="em-section" style={{ paddingTop: 14 }}>
        <p style={{ textAlign: "center", marginTop: 8, color: "var(--ink-700)" }}>
          ☀️ — <span style={{ fontFamily: "var(--font-accent)", fontStyle: "italic", color: "var(--ink-900)" }}>Derek &amp; Malissa</span>
        </p>
      </div>
    </>
  );
}

function TempCard({ k, name, sw, tag, desc }) {
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border)",
      borderRadius: 16,
      padding: 16,
      display: "flex",
      gap: 14,
      alignItems: "flex-start",
    }}>
      <div style={{
        width: 56, height: 56, flexShrink: 0,
        borderRadius: 999,
        background: sw,
        boxShadow: `0 0 24px ${sw}`,
      }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 18, color: "var(--ink-900)" }}>{k}</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--ink-700)" }}>{name}</div>
          <span style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, color: "var(--sun-700)", textTransform: "uppercase", letterSpacing: "0.06em", background: "var(--sun-50)", padding: "3px 8px", borderRadius: 999 }}>
            {tag}
          </span>
        </div>
        <p style={{ marginTop: 6, fontSize: 13, color: "var(--ink-700)", lineHeight: 1.55 }}>{desc}</p>
      </div>
    </div>
  );
}

function RoomRow({ room, temp, last }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      padding: "12px 16px",
      borderBottom: last ? "none" : "1px solid var(--border)",
      fontSize: 14,
    }}>
      <div style={{ flex: 1, color: "var(--ink-900)", fontWeight: 600 }}>{room}</div>
      <div style={{ color: "var(--ink-700)", fontWeight: 600 }}>{temp}</div>
    </div>
  );
}

Object.assign(window, {
  EmailV2_1, EmailV2_2, EmailV2_3, EmailV2_4, EmailV2_5,
  FactCard, Glossary, UpNext, TempCard, RoomRow,
});
