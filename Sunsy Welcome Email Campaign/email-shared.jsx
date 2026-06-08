// email-shared.jsx
// Shared scaffolding for all 5 Sunsy welcome emails.
// Each email is just a function that returns the <EmailShell> body.
// <EmailPreview> wraps a body in inbox chrome at a fixed width (mobile / desktop).

const { useState } = React;

// --- Constants pulled from sunsy.co --------------------------------
const SUNSY = {
  email: "hello@sunsy.co",
  url: "https://sunsy.co",
  cdn: "https://sunsy.co/cdn/shop/files",
  founders: "Derek & Malissa",
};

// Real product imagery hot-linked from Sunsy's Shopify CDN.
// In the standalone bundle, these get rewritten by the bundler:
// window.__resources[id] is set from <meta name="ext-resource-dependency">
// tags in the HTML head. In dev/online mode that map is empty {}, so we
// fall back to the live sunsy.co CDN URL.
const R = (typeof window !== "undefined" && window.__resources) || {};
const IMG = {
  hero:           R.hero           || `${SUNSY.cdn}/2700k_hero_image.webp?v=1776688351&width=1200`,
  stylized2700:   R.stylized2700   || `${SUNSY.cdn}/2700k_a19_stylized.webp?v=1776688351&width=1200`,
  benefits:       R.benefits       || `${SUNSY.cdn}/2700k_benefits.webp?v=1776688351&width=1200`,
  spectral:       R.spectral       || `${SUNSY.cdn}/sunsy_shine_spectral_comparison.webp?v=1733066756&width=1400`,
  flicker:        R.flicker        || `${SUNSY.cdn}/flicker_comparison_graphs.webp?v=1733066802&width=1400`,
  allThree:       R.allThree       || `${SUNSY.cdn}/all_three_sunsy_shine_light_bulbs_lit_up_on_a_white_background_shwoing_thier_orange_white_and_blue_color_temperatures.webp?v=1737943307&width=1600`,
  founders:       R.founders       || `${SUNSY.cdn}/photo_of_derek_and_malissa.webp?v=1732988308&width=900`,
  spectrumSmooth: R.spectrumSmooth || `${SUNSY.cdn}/Smooth_spectrum.webp?v=1733496659&width=1400`,
  criLow:         R.criLow         || `${SUNSY.cdn}/low_cri_fruit.webp?v=1739287281&width=640`,
  criHigh:        R.criHigh        || `${SUNSY.cdn}/high_cri_fruit.webp?v=1739287281&width=640`,
  northernForest: R.northernForest || `${SUNSY.cdn}/northern-forest.jpg?v=1739284980&width=1600`,
  // Customer review avatars (real Sunsy site)
  avGreg: R.avGreg || `${SUNSY.cdn}/pexels-thomas-richard-945930195-20094341_100x100_67ff2312-84ad-4fbd-9b89-d41668c3e8d0.webp?v=1736978244&width=100`,
  avRick: R.avRick || `${SUNSY.cdn}/pexels-pessoas-uem-503045317-16160861_100x100_29637b19-c4a9-4f4d-b49d-cc8acd60581a.webp?v=1736978244&width=100`,
  avLeah: R.avLeah || `${SUNSY.cdn}/pexels-doquyen-1520760_100x100_e570f13b-623d-4f17-a991-0b82a1f7d027.webp?v=1736978244&width=100`,
  avKim:  R.avKim  || `${SUNSY.cdn}/pexels-godisable-jacob-226636-871495_100x100_fba96a64-1706-458d-836f-bd42c90ac02a.jpg?v=1736978244&width=100`,
  // Feature badges
  badgeSun:     R.badgeSun     || `${SUNSY.cdn}/sun_icon_cce13a03-f1e0-48de-96ce-3008b0d49705.webp?v=1766677855&width=400`,
  badgeFlicker: R.badgeFlicker || `${SUNSY.cdn}/flicker_icon_13e5a4ff-1dbc-45f7-9542-f662a30d4339.webp?v=1766677855&width=400`,
  badgeMood:    R.badgeMood    || `${SUNSY.cdn}/mood_icon_aafbceaf-0882-4442-870f-9d0fd12cc2df.webp?v=1766677855&width=400`,
  badgeEye:     R.badgeEye     || `${SUNSY.cdn}/eye_icon_62b9864d-ff36-4386-ad9a-27a57288e753.webp?v=1766677855&width=400`,
  // Customer photos from sunsy.co reviews
  review1: R.review1 || `${SUNSY.cdn}/review_image_1.webp?v=1769185399&width=750`,
  review2: R.review2 || `${SUNSY.cdn}/review_image_2.webp?v=1769185399&width=750`,
  review3: R.review3 || `${SUNSY.cdn}/review_image_3.webp?v=1769185399&width=750`,
  review4: R.review4 || `${SUNSY.cdn}/review_image_4.webp?v=1769185399&width=750`,
  review5: R.review5 || `${SUNSY.cdn}/review_image_5.webp?v=1769185399&width=750`,
  // Local assets (not on CDN yet)
  allProducts:    R.allProducts    || "/assets/All_products.png",
  benefits2700:   R.benefits2700   || "/assets/2700k_benefits.jpg",
};

// --- Inbox preview chrome -----------------------------------------
function PreviewTab({ subject, preheader, when }) {
  return (
    <div className="preview-tab">
      <div className="sender-dot">s</div>
      <div className="meta">
        <div className="row1">
          <span className="sender">Sunsy</span>
          <span className="when">{when}</span>
        </div>
        <div className="subject">{subject}</div>
        <div className="preheader">{preheader}</div>
      </div>
    </div>
  );
}

// --- Reusable email pieces ----------------------------------------
function EmailBar({ children = "🚚 Free shipping · ↩️ 60-day risk-free trial · 🛡️ 3-year warranty" }) {
  return <div className="em-bar">{children}</div>;
}

function Wordmark({ size = 32 }) {
  return (
    <div className="em-header">
      <span className="em-wordmark" style={{ fontSize: size }}>sunsy<span className="dot">.</span></span>
    </div>
  );
}

function CTA({ children, secondary, href = "#", style }) {
  return (
    <a className={`em-cta${secondary ? " secondary" : ""}`} href={href} style={style}>
      {children}
    </a>
  );
}

function Coupon({ code = "WELCOMESUN", label = "FREE SHIPPING — YOUR FIRST ORDER", fine = "Auto-applies at checkout. U.S. orders. No minimum." }) {
  return (
    <div className="em-coupon">
      <span className="eyebrow">{label}</span>
      <div className="code">{code}</div>
      <p className="fine">{fine}</p>
    </div>
  );
}

function Benefit({ emo, title, desc }) {
  return (
    <div className="em-benefit">
      <div className="emo">{emo}</div>
      <div className="copy">
        <div className="t">{title}</div>
        <div className="d">{desc}</div>
      </div>
    </div>
  );
}

function ColorTempRow() {
  const base = "https://sunsy.co/products/shine-full-spectrum-light-bulb";
  return (
    <div className="ct-row">
      <a href={`${base}?variant=2700k`} className="ct-pill" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="sw" style={{ ['--sw']: 'var(--ct-2700k)' }} />
        <div className="k">2700K</div>
        <div className="n">Gentle Sun</div>
      </a>
      <a href={`${base}?variant=4000k`} className="ct-pill" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="sw" style={{ ['--sw']: 'var(--ct-4000k)' }} />
        <div className="k">4000K</div>
        <div className="n">Soft Daylight</div>
      </a>
      <a href={`${base}?variant=5700k`} className="ct-pill" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="sw" style={{ ['--sw']: 'var(--ct-5700k)' }} />
        <div className="k">5700K</div>
        <div className="n">Real Sunlight</div>
      </a>
    </div>
  );
}

function Review({ stars = "★★★★★", quote, avatar, name, badge = "Verified customer" }) {
  return (
    <div className="em-review">
      <div className="stars">{stars}</div>
      <div className="quote">{quote}</div>
      <div className="who">
        <img src={avatar} alt={name} />
        <div>
          <div className="nm">{name}</div>
          <div className="vc">{badge}</div>
        </div>
      </div>
    </div>
  );
}

function TrustRow() {
  return (
    <div className="trust-row">
      <div className="ti"><div className="e">🚚</div><div className="l">Free US<br />Shipping</div></div>
      <div className="ti"><div className="e">↩️</div><div className="l">60-Day<br />Returns</div></div>
      <div className="ti"><div className="e">🛡️</div><div className="l">3-Year<br />Warranty</div></div>
      <div className="ti"><div className="e">🔬</div><div className="l">Lab<br />Test Data</div></div>
    </div>
  );
}

function EmailFooter() {
  return (
    <div className="em-footer">
      <span className="em-foot-word">sunsy.</span>
      <div>Bringing Sunlight Inside.</div>
      <div className="socials">
        <a href="#">Instagram</a> · <a href="#">YouTube</a> · <a href="#">Facebook</a>
      </div>
      <div style={{ marginTop: 8 }}>
        Sunsy · {SUNSY.email} · <a href="#">sunsy.co</a>
      </div>
      <div className="unsub">
        You're getting this because you joined our list. <a href="#">Unsubscribe</a> · <a href="#">View in browser</a>
      </div>
    </div>
  );
}

// --- Shell: wraps any email body with brand bar, header, footer ----
function EmailShell({ children, dark, hideTopBar }) {
  return (
    <div className={`em${dark ? " dark" : ""}`}>
      {!hideTopBar && <EmailBar />}
      <Wordmark />
      <div className="em-body">{children}</div>
      <TrustRow />
      <EmailFooter />
    </div>
  );
}

// --- Email Preview: chrome + email body at fixed width -------------
function EmailPreview({ subject, preheader, when, width, dark, children }) {
  return (
    <div className="preview-chrome" style={{ width }}>
      <PreviewTab subject={subject} preheader={preheader} when={when} />
      <div style={{ width: "100%", overflow: "hidden" }}>
        <EmailShell dark={dark}>{children}</EmailShell>
      </div>
    </div>
  );
}

// expose
Object.assign(window, {
  SUNSY, IMG,
  PreviewTab, EmailBar, Wordmark, CTA, Coupon, Benefit,
  ColorTempRow, Review, TrustRow, EmailFooter,
  EmailShell, EmailPreview,
});
