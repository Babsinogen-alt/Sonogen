// Colour-contrast audit, computed from the app's own stylesheet.
//
// There is no browser in this sandbox, so contrast was never tested. It was
// wrong: in the LIGHT theme every piece of accented text — the dock labels, the
// 11 px chips, the search-result tags, and the "Decision support only…"
// disclaimer — was drawn in #C45C4A, which measures 3.68:1 on the page and
// 4.10:1 on a card. WCAG AA needs 4.5:1 for text that size. The dark theme was
// fine all along, which is why it went unnoticed.
//
// This parses the two palettes out of index.html, applies the same thresholds a
// browser audit would, and fails if a token pairing drops below them.
//
// Usage: node tools/contrast.js
const fs = require("fs"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const css = html.slice(html.indexOf("<style>"), html.indexOf("</style>"));

function tokens(selector) {
  const i = css.indexOf(selector);
  if (i < 0) return {};
  const open = css.indexOf("{", i), close = css.indexOf("}", open);
  const body = css.slice(open + 1, close);
  const out = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})/g)) out[m[1]] = m[2];
  return out;
}
function lum(hex) {
  const h = hex.replace("#", "");
  const ch = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function ratio(a, b) {
  const la = lum(a), lb = lum(b);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

const AA_TEXT = 4.5;    // body-size text
const AA_LARGE = 3.0;   // >=18.66 px bold or >=24 px, and for non-text UI

const light = tokens(":root");
const darkOverrides = tokens('html[data-theme="dark"]');
const dark = Object.assign({}, light, darkOverrides);

// Every pairing that actually renders characters, and the threshold that
// applies to the smallest size it is used at.
const PAIRS = [
  ["ink", "bg", "body text", AA_TEXT],
  ["ink", "panel", "body text on a card", AA_TEXT],
  ["muted", "bg", "muted text", AA_TEXT],
  ["muted", "panel", "muted text on a card", AA_TEXT],
  ["accent-text", "bg", "accent text on the page", AA_TEXT],
  ["accent-text", "panel", "accent text on a card", AA_TEXT],
  ["accent2", "panel", "secondary accent text", AA_TEXT],
  ["signal-text", "bg", "warning text on the page", AA_TEXT],
  ["signal-text", "panel", "warning text on a card", AA_TEXT],
  ["danger", "panel", "danger text on a card", AA_TEXT],
  ["ok", "panel", "success text on a card", AA_TEXT],
  ["on-accent", "accent-fill", "text on a filled button", AA_TEXT],
  // Non-text: focus rings, borders and large numerals only need 3:1.
  ["accent", "bg", "brand accent as a mark on the page", AA_LARGE],
  ["accent", "panel", "brand accent as a mark on a card", AA_LARGE],
];

const checks = [];
for (const [themeName, pal] of [["light", light], ["dark", dark]]) {
  for (const [fg, bg, label, min] of PAIRS) {
    if (!pal[fg] || !pal[bg]) { checks.push({ ok: false, name: `[${themeName}] ${label}: tokens ${fg}/${bg} exist`, extra: "missing token" }); continue; }
    const r = ratio(pal[fg], pal[bg]);
    checks.push({ ok: r >= min, name: `[${themeName}] ${label} ${pal[fg]} on ${pal[bg]} ${r.toFixed(2)} >= ${min}`, extra: r < min ? r.toFixed(2) : undefined });
  }
}

/* Tinted backgrounds are where contrast quietly dies: a badge or an active
   dock item is text on an accent/signal tint of the card, not on the card. */
function mix(fg, bg, pct) {
  const p = (h) => [0, 2, 4].map((i) => parseInt(h.replace("#", "").slice(i, i + 2), 16));
  const [r1, g1, b1] = p(fg), [r2, g2, b2] = p(bg);
  const blend = (a, b) => Math.round(a * pct + b * (1 - pct));
  return "#" + [blend(r1, r2), blend(g1, g2), blend(b1, b2)].map((v) => v.toString(16).padStart(2, "0")).join("");
}
const TINTS = [
  ["accent-text", "accent", "panel", 0.14, "active dock item", AA_TEXT],
  ["signal-text", "signal", "panel", 0.12, "warning badge", AA_TEXT],
  ["ok", "ok", "panel", 0.12, "success badge", AA_TEXT],
  ["danger", "danger", "panel", 0.12, "danger badge", AA_TEXT],
  ["ink", "accent", "panel", 0.10, "selected quiz option", AA_TEXT],
];
for (const [themeName, pal] of [["light", light], ["dark", dark]]) {
  for (const [fgTok, tintTok, bgTok, pct, label, min] of TINTS) {
    if (!pal[fgTok] || !pal[tintTok] || !pal[bgTok]) continue;
    const bg = mix(pal[tintTok], pal[bgTok], pct);
    const r = ratio(pal[fgTok], bg);
    checks.push({ ok: r >= min, name: `[${themeName}] ${label} ${pal[fgTok]} on ${bg} ${r.toFixed(2)} >= ${min}`, extra: r < min ? r.toFixed(2) : undefined });
  }
}

/* The tokens must actually be USED. A safe token that nothing references is a
   comment, not a fix — this is what catches a future edit reverting a rule. */
const smallTextAccent = [
  ".dock button.on { color: var(--accent-text)",
  ".note.flag { color: var(--signal-text)",
  ".footer .disclaimer { margin-top: 8px; color: var(--signal-text)",
];
for (const needle of smallTextAccent) {
  checks.push({ ok: html.includes(needle), name: "small text uses the text-safe token: " + needle.slice(0, 46) });
}
const filled = html.match(/background:\s*var\(--accent\);\s*color:\s*var\(--on-accent\)/g) || [];
checks.push({
  ok: filled.length === 0,
  name: "no control puts --on-accent text on the undarkened --accent fill",
  extra: filled.length ? filled.length + " occurrence(s)" : undefined
});

/* The page is white, at the operator's request (3.68.0): the cream stock of
   3.64.0 is retired and every surface — page, cards, note boxes, hairlines —
   reads neutral, separated by borders. This intent is pinned exactly as
   tightly as the cream was: exact hex on page, card and ink page; a neutral
   hue with no warmth left in any of the four surface tokens; the body still
   painting --ink-page; no gradient wash; and the dark theme keeping its own
   background. (History: white in 3.56.0, cream in 3.64.0, white again now —
   each reversal re-pinned with equal rigour.) */
{
  checks.push({ ok: light.bg === "#FFFFFF", name: "light page background is white (" + light.bg + ")" });
  checks.push({ ok: light.panel === "#FFFFFF", name: "cards stay pure white (" + light.panel + ")" });
  checks.push({ ok: light["ink-page"] === "#FFFFFF", name: "the ink page token is white (" + light["ink-page"] + ")" });
  checks.push({ ok: dark.bg !== "#F8F4EF" && dark.bg !== "#FFFFFF", name: "dark theme keeps its own background (" + dark.bg + ")" });
  const bodyRule = css.slice(css.indexOf("html, body {"), css.indexOf("}", css.indexOf("html, body {")));
  checks.push({ ok: /background:\s*var\(--ink-page\)/.test(bodyRule), name: "the page paints the page token" });
  const bodyStart = css.indexOf("  body {");
  const bodyBlock = bodyStart < 0 ? "" : css.slice(bodyStart, css.indexOf("\n  }", bodyStart));
  checks.push({
    ok: !/radial-gradient/.test(bodyBlock),
    name: "no page wash: the body carries no radial gradient",
    extra: (bodyBlock.match(/radial-gradient[^;]*/g) || []).slice(0, 2).join(" / ") || undefined
  });
  /* Neither the page, the card, the secondary surface nor the hairline may
     carry warmth: high red at the expense of blue is the cream this release
     retired. Every surface token must read as a neutral grey or white. */
  const neutral = (v) => {
    const r = parseInt(v.slice(1, 3), 16), g = parseInt(v.slice(3, 5), 16), b = parseInt(v.slice(5, 7), 16);
    return Math.abs(r - g) <= 4 && Math.abs(g - b) <= 4 && Math.abs(r - b) <= 6;
  };
  checks.push({ ok: neutral(light.bg), name: "the page token is neutral (no cream tint)" });
  checks.push({ ok: neutral(light.panel), name: "the card token is neutral white" });
  checks.push({ ok: neutral(light.panel2), name: "the secondary surface token is neutral" });
  checks.push({ ok: neutral(light.line), name: "the hairline token is neutral" });
}

const fails = checks.filter((c) => !c.ok);
console.log(JSON.stringify({ checks: checks.length, fails: fails.map((f) => f.name + (f.extra !== undefined ? " → " + JSON.stringify(f.extra) : "")) }, null, 2));
process.exit(fails.length ? 1 : 0);
