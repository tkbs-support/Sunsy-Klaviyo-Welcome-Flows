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

// Real product imagery hot-linked from Sunsy's Shopify CDN
// (Standalone build: rewritten to read from window.__resources[id] so
//  super_inline_html can inline each image. URLs are declared in the
//  <head> of the host HTML as <meta name="ext-resource-dependency">.)
const R = window.__resources || {};
const IMG = {
  hero:           R.hero,
  stylized2700:   R.stylized2700,
  benefits:       R.benefits,
  spectral:       R.spectral,
  flicker:        R.flicker,
  allThree:       R.allThree,
  founders:       R.founders,
  spectrumSmooth: R.spectrumSmooth,
  northernForest: R.northernForest,
  review1:        R.review1,
  review2:        R.review2,
  review3:        R.review3,
  review4:        R.review4,
  review5:        R.review5,
  criLow:         R.criLow,
  criHigh:        R.criHigh,
  avGreg:         R.avGreg,
  avRick:         R.avRick,
  avLeah:         R.avLeah,
  avKim:          R.avKim,
  badgeSun:       R.badgeSun,
  badgeFlicker:   R.badgeFlicker,
  badgeMood:      R.badgeMood,
  badgeEye:       R.badgeEye,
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
function EmailBar({ children = "🚚 Free shipping · 60-day risk-free trial · 3-year warranty" }) {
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
  return (
    <div className="ct-row">
      <div className="ct-pill">
        <div className="sw" style={{ ['--sw']: 'var(--ct-2700k)' }} />
        <div className="k">2700K</div>
        <div className="n">Gentle Sun</div>
      </div>
      <div className="ct-pill">
        <div className="sw" style={{ ['--sw']: 'var(--ct-4000k)' }} />
        <div className="k">4000K</div>
        <div className="n">Soft Daylight</div>
      </div>
      <div className="ct-pill">
        <div className="sw" style={{ ['--sw']: 'var(--ct-5700k)' }} />
        <div className="k">5700K</div>
        <div className="n">Real Sunlight</div>
      </div>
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
