// app-v2.jsx — canvas for the V2 (science / authority) welcome flow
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

function AppV2() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const artboardWidth = t.view === "both" ? 1080 : (t.view === "desktop" ? 720 : 480);
  const contentKey = `${t.view}-${t.dark ? 1 : 0}`;

  const heights = {
    e1: 3000,
    e2: 3000,
    e3: 3300,
    e4: 3400,
    e5: 3700,
  };

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="welcome-v2-flow"
          title="Sunsy · Welcome Flow v2 (Science & Teaching)"
          subtitle="An education-first reframing of the 5-email welcome. No coupons or urgency anywhere — each email teaches one thing about light, building trust through expertise. Final email's CTA is soft."
        >
          <DCArtboard id="v2e1" label="01 · Welcome (teaching frame) · Day 0" width={artboardWidth} height={heights.e1}>
            <EmailArtboardBody
              subject="A short course on light, in five emails ☀️"
              preheader="Most of us were never taught about the bulbs in our houses. Let's fix that."
              when="just now"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-v2e1"}
            >
              <EmailV2_1 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="v2e2" label="02 · Why light matters (biology) · Day 2" width={artboardWidth} height={heights.e2}>
            <EmailArtboardBody
              subject="Lesson 1 — why we're wired for sunlight"
              preheader="A tiny set of retinal cells, 90% indoors, and what we lose by it."
              when="2 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-v2e2"}
            >
              <EmailV2_2 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="v2e3" label="03 · Spectrum & color rendering · Day 4" width={artboardWidth} height={heights.e3}>
            <EmailArtboardBody
              subject="Lesson 2 — what 'full spectrum' actually means"
              preheader="Spectrum, CRI, TM-30. The three numbers worth knowing."
              when="4 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-v2e3"}
            >
              <EmailV2_3 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="v2e4" label="04 · Flicker & comfort · Day 6" width={artboardWidth} height={heights.e4}>
            <EmailArtboardBody
              subject="Lesson 3 — the hidden noise in your lights"
              preheader="The 120-Hz flicker most LEDs hide. What it does to you."
              when="6 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-v2e4"}
            >
              <EmailV2_4 />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="v2e5" label="05 · How to use light · Day 8" width={artboardWidth} height={heights.e5}>
            <EmailArtboardBody
              subject="Lesson 4 — a short field guide to using light"
              preheader="Cooler by day, warmer at night. A room-by-room cheat sheet."
              when="8 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-v2e5"}
            >
              <EmailV2_5 />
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

ReactDOM.createRoot(document.getElementById("root")).render(<AppV2 />);
