// app.jsx — assembles the design canvas, tweaks panel, and emails.
/* eslint-disable no-undef */

const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "view": "both",
  "variant": "A"
}/*EDITMODE-END*/;

// ----------------------------------------------------------------
// EmailArtboardBody — desktop preview + mobile preview side-by-side
// ----------------------------------------------------------------
function EmailArtboardBody({ subject, preheader, when, dark, view, children, contentKey }) {
  const showDesktop = view === "both" || view === "desktop";
  const showMobile  = view === "both" || view === "mobile";
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "var(--canvas-bg, #f0eee9)",
        padding: 32,
        display: "flex",
        gap: 32,
        alignItems: "flex-start",
        justifyContent: "center",
        overflow: "auto",
      }}
    >
      {showDesktop && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <DeviceTag label="Desktop · 600w" />
          <EmailPreview
            width={600}
            subject={subject}
            preheader={preheader}
            when={when}
            dark={dark}
            key={"d-" + contentKey}
          >
            {children}
          </EmailPreview>
        </div>
      )}
      {showMobile && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <DeviceTag label="Mobile · 375w" />
          <div style={{ position: "relative", padding: "12px", background: "#22201d", borderRadius: 38, boxShadow: "0 18px 50px -16px rgba(0,0,0,0.35)" }}>
            {/* tiny phone status bar */}
            <div style={{ height: 18, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 18px", color: "#fff", fontFamily: "-apple-system, system-ui, sans-serif", fontSize: 10, fontWeight: 600, opacity: 0.8 }}>
              <span>9:41</span>
              <span style={{ display: "flex", gap: 4 }}>
                <span>•••</span><span>📶</span><span>🔋</span>
              </span>
            </div>
            <div style={{ marginTop: 4, borderRadius: 26, overflow: "hidden", background: "#fff" }}>
              <EmailPreview
                width={375}
                subject={subject}
                preheader={preheader}
                when={when}
                dark={dark}
                key={"m-" + contentKey}
              >
                {children}
              </EmailPreview>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DeviceTag({ label }) {
  return (
    <div style={{
      fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif",
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "rgba(60,50,40,0.55)",
      padding: "4px 10px",
      background: "rgba(255,255,255,0.6)",
      borderRadius: 999,
    }}>
      {label}
    </div>
  );
}

// ----------------------------------------------------------------
// Main App
// ----------------------------------------------------------------
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Welcome variant selection
  const WelcomeBody = { A: Email1A, B: Email1B, C: Email1C }[t.variant] || Email1A;
  const variantLabel = { A: "Default", B: "Founder", C: "Visual" }[t.variant] || "Default";
  const variantSubject = {
    A: { subject: "Welcome to the sun side ☀️", preheader: "Plus: free shipping on your first order, on us." },
    B: { subject: "A note from Derek & Malissa", preheader: "We're really glad you're here. Here's a thank-you." },
    C: { subject: "Hello, sunshine — your shipping's on us", preheader: "Free shipping on your first order. Welcome to Sunsy." },
  }[t.variant] || {};

  // Artboard heights — sized for the taller (mobile) preview, with
  // a comfortable bottom margin. Desktop sits left of mobile inside.
  const heights = {
    e1: 2900,
    e2: 3000,
    e3: 2900,
    e4: 3200,
    e5: 2500,
  };

  // When "desktop only" / "mobile only", trim the artboard width.
  const artboardWidth = t.view === "both" ? 1080 : (t.view === "desktop" ? 720 : 480);

  // ContentKey forces remount when variant/view/dark changes so layout settles
  const contentKey = `${t.variant}-${t.view}-${t.dark ? 1 : 0}`;

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="welcome-flow"
          title="Sunsy · Welcome Email Flow"
          subtitle="Five emails introducing new subscribers to Sunsy, with a free-shipping coupon. Desktop (600w) + mobile (375w) previews side-by-side. Email 1 has three variants — switch via Tweaks."
        >
          <DCArtboard id="e1" label={`01 · Welcome · ${variantLabel}`} width={artboardWidth} height={heights.e1}>
            <EmailArtboardBody
              subject={variantSubject.subject}
              preheader={variantSubject.preheader}
              when="just now"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-e1"}
            >
              <WelcomeBody />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="e2" label="02 · Why we made Sunsy · Day 2" width={artboardWidth} height={heights.e2}>
            <EmailArtboardBody
              subject="Bringing sunlight inside"
              preheader="How a couple of sun-lovers ended up making light bulbs."
              when="2 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-e2"}
            >
              <Email2 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="e3" label="03 · The Science · Day 4 (coupon reminder)" width={artboardWidth} height={heights.e3}>
            <EmailArtboardBody
              subject="The science of light that feels good"
              preheader="Full spectrum. Zero flicker. Real numbers behind it."
              when="4 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-e3"}
            >
              <Email3 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="e4" label="04 · Customer Love · Day 6" width={artboardWidth} height={heights.e4}>
            <EmailArtboardBody
              subject="8,000+ Sun lovers can't be wrong"
              preheader="Real customers, real comments, real lab data."
              when="6 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-e4"}
            >
              <Email4 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="e5" label="05 · Last Call · Day 7 (24-hour warning)" width={artboardWidth} height={heights.e5}>
            <EmailArtboardBody
              subject="⏰ 24 hours left — your free shipping expires"
              preheader="Last chance — your welcome code WELCOMESUN ends in 24 hours."
              when="7 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-e5"}
            >
              <Email5 />
            </EmailArtboardBody>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Email 1 — Welcome variant">
          <TweakRadio
            label="Variant"
            value={t.variant}
            onChange={(v) => setTweak("variant", v)}
            options={[
              { value: "A", label: "Default" },
              { value: "B", label: "Founder" },
              { value: "C", label: "Visual" },
            ]}
          />
          <p style={{ fontSize: 11, color: "rgba(60,50,40,0.6)", margin: 0, lineHeight: 1.5 }}>
            <b>Default</b>: welcome + coupon + short founder note (with photo). <b>Founder</b>: longer personal letter from Derek &amp; Malissa. <b>Visual</b>: minimal — product hero, almost no copy.
          </p>
        </TweakSection>

        <TweakSection label="Preview view">
          <TweakRadio
            label="Devices"
            value={t.view}
            onChange={(v) => setTweak("view", v)}
            options={[
              { value: "both", label: "Both" },
              { value: "desktop", label: "Desktop" },
              { value: "mobile", label: "Mobile" },
            ]}
          />
        </TweakSection>

        <TweakSection label="Dark mode preview">
          <TweakToggle
            label="Render emails in dark mode"
            value={t.dark}
            onChange={(v) => setTweak("dark", v)}
          />
          <p style={{ fontSize: 11, color: "rgba(60,50,40,0.6)", margin: 0, lineHeight: 1.5 }}>
            Mimics how a client (Gmail, Apple Mail) would adjust the email for a user with dark mode on.
          </p>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
