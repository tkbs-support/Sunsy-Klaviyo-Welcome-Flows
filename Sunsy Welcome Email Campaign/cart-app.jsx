// cart-app.jsx — canvas wrapping the 3 cart-abandonment emails
/* eslint-disable no-undef */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "dark": false,
  "view": "both",
  "product": "a19"
}/*EDITMODE-END*/;

// Reused from main app — desktop + mobile previews side-by-side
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

function CartApp() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const product = CART_PRODUCTS[t.product] || CART_PRODUCTS.a19;
  const productLabel = { a19: "Shine A19", br30: "Shine BR30", gu10: "Shine GU10" }[t.product] || "Shine A19";

  const artboardWidth = t.view === "both" ? 1080 : (t.view === "desktop" ? 720 : 480);
  const contentKey = `${t.product}-${t.view}-${t.dark ? 1 : 0}`;

  const heights = { c1: 2200, c2: 2700, c3: 2400 };

  return (
    <>
      <DesignCanvas>
        <DCSection
          id="cart-flow"
          title="Sunsy · Cart Abandonment"
          subtitle="3-email cart recovery sequence. Soft reminder → reviews + FAQ → 10% off last call. Mocked product is switchable via Tweaks."
        >
          <DCArtboard id="c1" label={`01 · Reminder · 1 hr after · ${productLabel}`} width={artboardWidth} height={heights.c1}>
            <EmailArtboardBody
              subject={`Forgot something? Your ${product.name} is waiting.`}
              preheader="We saved your cart in case you got pulled away."
              when="1 hour later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-c1"}
            >
              <CartEmail1 product={product} />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="c2" label={`02 · Reviews + FAQ · 24 hrs later · ${productLabel}`} width={artboardWidth} height={heights.c2}>
            <EmailArtboardBody
              subject="Still thinking about Shine?"
              preheader="Real answers, real reviews — and a quick reminder of what's in your cart."
              when="1 day later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-c2"}
            >
              <CartEmail2 product={product} />
            </EmailArtboardBody>
          </DCArtboard>

          <DCArtboard id="c3" label={`03 · Last call · 10% off · ${productLabel}`} width={artboardWidth} height={heights.c3}>
            <EmailArtboardBody
              subject="⏰ 10% off your cart — expires in 24 hours"
              preheader="One last little nudge. Code COMEBACK10 ends tomorrow."
              when="3 days later"
              dark={t.dark}
              view={t.view}
              contentKey={contentKey + "-c3"}
            >
              <CartEmail3 product={product} />
            </EmailArtboardBody>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Cart contents">
          <TweakRadio
            label="Product in cart"
            value={t.product}
            onChange={(v) => setTweak("product", v)}
            options={[
              { value: "a19",  label: "A19" },
              { value: "br30", label: "BR30" },
              { value: "gu10", label: "GU10" },
            ]}
          />
          <p style={{ fontSize: 11, color: "rgba(60,50,40,0.6)", margin: 0, lineHeight: 1.5 }}>
            Cycles the recovered cart between Sunsy's three Shine SKUs. Product image, color temp, quantity, and price update across all three emails.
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

ReactDOM.createRoot(document.getElementById("root")).render(<CartApp />);
