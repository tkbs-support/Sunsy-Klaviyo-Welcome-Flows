// review-app.jsx — canvas wrapping the 2 review-request emails
/* eslint-disable no-undef */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "view": "both",
  "product": "a19"
}/*EDITMODE-END*/;

function EmailArtboardBody({ subject, preheader, when, dark, view, children, contentKey }) {
  const showDesktop = view === "both" || view === "desktop";
  const showMobile  = view === "both" || view === "mobile";
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "var(--canvas-bg, #f0eee9)",
      padding: 32, display: "flex", gap: 32,
      alignItems: "flex-start", justifyContent: "center", overflow: "auto",
    }}>
      {showDesktop && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <DeviceTag label="Desktop · 600w" />
          <EmailPreview width={600} subject={subject} preheader={preheader} when={when} dark={dark} key={"d-" + contentKey}>{children}</EmailPreview>
        </div>
      )}
      {showMobile && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <DeviceTag label="Mobile · 375w" />
          <div style={{ position: "relative", padding: 12, background: "#22201d", borderRadius: 38, boxShadow: "0 18px 50px -16px rgba(0,0,0,0.35)" }}>
            <div style={{ height: 18, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 18px", color: "#fff", fontFamily: "-apple-system, system-ui, sans-serif", fontSize: 10, fontWeight: 600, opacity: 0.8 }}>
              <span>9:41</span>
              <span style={{ display: "flex", gap: 4 }}><span>•••</span><span>📶</span><span>🔋</span></span>
            </div>
            <div style={{ marginTop: 4, borderRadius: 26, overflow: "hidden", background: "#fff" }}>
              <EmailPreview width={375} subject={subject} preheader={preheader} when={when} dark={dark} key={"m-" + contentKey}>{children}</EmailPreview>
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
      fontFamily: "-apple-system, system-ui, sans-serif",
      fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
      color: "rgba(60,50,40,0.55)", padding: "4px 10px",
      background: "rgba(255,255,255,0.6)", borderRadius: 999,
    }}>{label}</div>
  );
}

function ReviewApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const product = REVIEW_PRODUCTS[t.product] || REVIEW_PRODUCTS.a19;
  const productLabel = { a19: "Shine A19", br30: "Shine BR30", gu10: "Shine GU10" }[t.product] || "Shine A19";

  const artboardWidth = t.view === "both" ? 1080 : (t.view === "desktop" ? 720 : 480);
  const contentKey = `${t.product}-${t.view}-${t.dark ? 1 : 0}`;
  const heights = { r1: 2700, r2: 2400 };

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="review-flow"
          title="Sunsy · Review Generation"
          subtitle="2-email post-purchase request, sent ~14 days after delivery. Warm voice, no incentive, embedded star widget linking out to the full review form. Mocked product is switchable via Tweaks."
        >
          <DCArtboard id="r1" label={`01 · How's the glow? · Day 14 · ${productLabel}`} width={artboardWidth} height={heights.r1}>
            <EmailArtboardBody
              subject="How's your Shine been shining?"
              preheader="Two weeks in — we'd love to hear how it's going."
              when="14 days later"
              dark={t.dark} view={t.view}
              contentKey={contentKey + "-r1"}
            >
              <ReviewEmail1 product={product} />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="r2" label={`02 · Gentle reminder · Day 24 · ${productLabel}`} width={artboardWidth} height={heights.r2}>
            <EmailArtboardBody
              subject="One last flicker — a quick review?"
              preheader="No pressure. Even one star helps."
              when="24 days later"
              dark={t.dark} view={t.view}
              contentKey={contentKey + "-r2"}
            >
              <ReviewEmail2 product={product} />
            </EmailArtboardBody>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Which bulb is being reviewed">
          <TweakRadio
            label="Product"
            value={t.product}
            onChange={(v) => setTweak("product", v)}
            options={[
              { value: "a19",  label: "A19" },
              { value: "br30", label: "BR30" },
              { value: "gu10", label: "GU10" },
            ]}
          />
          <p style={{ fontSize: 11, color: "rgba(60,50,40,0.6)", margin: 0, lineHeight: 1.5 }}>
            Updates the "your bulb" line item across both emails.
          </p>
        </TweakSection>

        <TweakSection label="Preview view">
          <TweakRadio
            label="Devices"
            value={t.view}
            onChange={(v) => setTweak("view", v)}
            options={[
              { value: "both",    label: "Both" },
              { value: "desktop", label: "Desktop" },
              { value: "mobile",  label: "Mobile" },
            ]}
          />
        </TweakSection>

        <TweakSection label="Dark mode preview">
          <TweakToggle label="Render emails in dark mode" value={t.dark} onChange={(v) => setTweak("dark", v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ReviewApp />);
