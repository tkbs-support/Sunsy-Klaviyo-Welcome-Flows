// sunset-app.jsx — canvas wrapping the 3 sunset (win-back) emails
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
          <EmailPreview width={600} subject={subject} preheader={preheader} when={when} dark={dark} key={"d-" + contentKey}>
            {children}
          </EmailPreview>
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
              <EmailPreview width={375} subject={subject} preheader={preheader} when={when} dark={dark} key={"m-" + contentKey}>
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
      fontFamily: "-apple-system, system-ui, sans-serif",
      fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
      color: "rgba(60,50,40,0.55)", padding: "4px 10px",
      background: "rgba(255,255,255,0.6)", borderRadius: 999,
    }}>
      {label}
    </div>
  );
}

function SunsetApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const artboardWidth = t.view === "both" ? 1080 : (t.view === "desktop" ? 720 : 480);
  const contentKey = `${t.view}-${t.dark ? 1 : 0}`;

  const heights = { s1: 2400, s2: 2700, s3: 2100 };

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="sunset-flow"
          title="Sunsy · Sunset Flow"
          subtitle="3-email win-back for subscribers who haven't purchased after 60 days. Warm and humble — re-engage → 10% off → final goodbye."
        >
          <DCArtboard id="s1" label="01 · Re-engage · Day 60" width={artboardWidth} height={heights.s1}>
            <EmailArtboardBody
              subject="Are we still on?"
              preheader="It's been a couple of months. Just checking in."
              when="60 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-s1"}
            >
              <SunsetEmail1 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="s2" label="02 · 10% off comeback · Day 67" width={artboardWidth} height={heights.s2}>
            <EmailArtboardBody
              subject="Maybe this is the nudge — 10% off"
              preheader="One-time welcome-back. Code HELLOAGAIN10 expires in 7 days."
              when="67 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-s2"}
            >
              <SunsetEmail2 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="s3" label="03 · Final goodbye · Day 74" width={artboardWidth} height={heights.s3}>
            <EmailArtboardBody
              subject="We'll see ourselves out"
              preheader="Our last note (unless you tell us otherwise)."
              when="74 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-s3"}
            >
              <SunsetEmail3 />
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

ReactDOM.createRoot(document.getElementById("root")).render(<SunsetApp />);
