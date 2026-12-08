// Inert-divider regression: a modal must never make ITSELF unclickable.
//
// The bug this exists for: `openDialog` marked every `document.body` child
// `inert` except the dialog element. The Measure and More sheets live inside
// <div id="app">, so opening one marked its own ancestor inert and the browser
// then suppressed every click inside the sheet it had just opened. "Everything
// under Measure is not responding to clicks." Search worked, because its
// overlay sits outside #app.
//
// jsdom does not implement `inert`, which is why the existing suites were
// blind to this. This file implements the part of the spec that matters —
// an activation event is not delivered to a node with an inert ancestor —
// and then demands that every dialog can actually be used.
//
// Usage: node tools/inert.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader } = require("./banks-helper");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

const dom = new JSDOM(html, {
  runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true,
  virtualConsole: new VirtualConsole(),
  beforeParse(w) {
    installBanksReader(w);
    w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
    w.requestIdleCallback = (cb) => { w.setTimeout(() => cb({ didTimeout: false, timeRemaining: () => 50 }), 0); return 1; };
    w.scrollTo = () => {}; w.confirm = () => true; w.alert = () => {}; w.prompt = () => "AB";
    w.print = () => {}; w.URL.createObjectURL = () => "blob:local";
    w.HTMLElement.prototype.scrollIntoView = function () {};
    w.console.error = function () {};
  }
});
const w = dom.window, d = w.document;

/* Spec behaviour: an event in an inert subtree is never dispatched to it. */
function inertAncestor(node) {
  let n = node.parentNode;
  while (n && n !== d) {
    if (n.hasAttribute && n.hasAttribute("inert")) return n.id || n.tagName;
    n = n.parentNode;
  }
  return null;
}
function clickable(node) { return inertAncestor(node) === null; }

const checks = [];
function ok(c, name, extra) { checks.push({ ok: !!c, name, extra }); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  await sleep(700);

  /* Every dialog in the app: opening it must leave its own contents clickable. */
  const DIALOGS = ["measure-sheet", "more-sheet", "jump-overlay", "err-overlay"];
  for (const id of DIALOGS) {
    const el = d.getElementById(id);
    ok(!!el, "the " + id + " exists");
    if (!el) continue;
    try { w.__openDialog(id, d.body); } catch (e) { ok(false, id + " opens without throwing", String(e).slice(0, 80)); }
    await sleep(40);

    ok(el.getAttribute("data-open") === "1", id + " reports itself open", el.getAttribute("data-open"));
    ok(inertAncestor(el) === null, id + " is not inside an inert subtree", inertAncestor(el));

    const controls = [...el.querySelectorAll("button, input, select, textarea, summary, a[href]")].filter((n) => !n.closest("[hidden]"));
    ok(controls.length > 0, id + " actually contains controls", controls.length);
    const blocked = controls.filter((n) => !clickable(n));
    ok(blocked.length === 0, id + " has no control trapped behind inert", blocked.length ? blocked.slice(0, 3).map((n) => n.id || n.className || n.tagName) : undefined);

    // The real thing: a click inside the dialog must do its job.
    if (id === "measure-sheet" || id === "more-sheet") {
      const item = [...el.querySelectorAll("[data-tab]")][0];
      ok(!!item, id + " offers at least one destination");
      if (item) {
        const want = item.getAttribute("data-tab");
        ok(clickable(item), id + " destination is clickable", inertAncestor(item));
        item.click();
        await sleep(60);
        const active = (d.querySelector(".panel-view.active") || {}).id;
        ok(active === "view-" + want, id + " item navigates to " + want, active);
      }
    }
    try { w.__closeDialog(id); } catch (e) {}
    await sleep(30);
  }

  /* Inert must be fully undone when every dialog closes, or the next screen
     is dead in a subtler way. */
  const stillInert = [...d.body.children].filter((c) => c.hasAttribute("inert")).map((c) => c.id || c.tagName);
  ok(stillInert.length === 0, "closing every dialog leaves nothing inert", stillInert);

  /* And the dock still works afterwards. */
  for (const which of ["measure", "more"]) {
    const btn = d.querySelector('.dock button[data-dock="' + which + '"]');
    btn.click();
    await sleep(40);
    const sheet = d.getElementById(which + "-sheet");
    ok(sheet.getAttribute("data-open") === "1", "the dock reopens " + which + " after a full cycle");
    const item = sheet.querySelector("[data-tab]");
    ok(item && clickable(item), which + " is usable on the second open", item && inertAncestor(item));
    try { w.__closeDialog(which + "-sheet"); } catch (e) {}
  }

  const fails = checks.filter((c) => !c.ok);
  console.log(JSON.stringify({ checks: checks.length, fails: fails.map((f) => f.name + (f.extra !== undefined ? " → " + JSON.stringify(f.extra) : "")) }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", (e && e.stack) || e); process.exit(1); });
