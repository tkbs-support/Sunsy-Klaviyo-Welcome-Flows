// replenishment-app.jsx — canvas wrapping the single replenishment email
/* eslint-disable no-undef */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "view": "both"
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

function ReplenishApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const artboardWidth = t.view === "both" ? 1080 : (t.view === "desktop" ? 720 : 480);
  const contentKey = `${t.view}-${t.dark ? 1 : 0}`;

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="replenish-flow"
          title="Sunsy · Replenishment Reminder"
          subtitle="A single, warm anniversary nudge sent ~2.5 years after purchase. Celebrates the bulb's long run, lays out the practical 'is yours ready for retirement?' signs, and offers a straightforward restock with no incentive — trusting the product to sell itself."
        >
          <DCArtboard id="rp1" label="01 · Almost 3 years of sunshine · Day ~912" width={artboardWidth} height={3300}>
            <EmailArtboardBody
              subject="Almost three years of sunshine ☀️"
              preheader="Your Sunsy bulb has done some honest work. Time to think about a fresh one?"
              when="~2.5 years later"
              dark={t.dark} view={t.view}
              contentKey={contentKey + "-rp1"}
            >
              <ReplenishEmail1 />
            </EmailArtboardBody>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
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

ReactDOM.createRoot(document.getElementById("root")).render(<ReplenishApp />);
