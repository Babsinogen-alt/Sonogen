// Boot resilience: does the app still work when the device holds a payload of
// the WRONG SHAPE?
//
// The reported symptom was "many icons and sections are not responding". The
// cause was storage shape, not the render path: a value that parsed to an
// object where an array belonged reached `.forEach` inside a panel render,
// threw, and left a fully drawn screen with blank result cards, inert buttons
// and no timers. Nothing was visible to the clinician and nothing recovered.
//
// This suite boots the real file against six hostile payloads and demands, in
// each one: zero runtime errors, every panel reachable, both dock sheets
// populated, and every sheet item actually navigating.
//
// Usage: node tools/resilience.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader } = require("./banks-helper");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

const KEYS = [
  "babsinogen.cases.v1", "babsinogen.draft.v1", "babsinogen.drafts.v1", "babsinogen.errors.v1",
  "babsinogen.exams.v1", "babsinogen.facility.v1", "babsinogen.follicle.v1", "babsinogen.follicle.v2",
  "babsinogen.fs", "babsinogen.jump.v1", "babsinogen.pop.v1", "babsinogen.protoChecks.v1",
  "babsinogen.quiz.progress.v1", "babsinogen.region", "babsinogen.searchlog", "babsinogen.splash",
  "babsinogen.templates.v1", "babsinogen.theme", "babsinogen.worksheets.v1"
];
const PANELS = ["home", "exam", "report", "dating", "biometry", "doppler", "anomaly", "impress",
  "follicle", "organ", "log", "quiz", "cases", "refs", "about", "protocol", "weeks"];

const PAYLOADS = {
  "objects where arrays belong": JSON.stringify({ items: [{ id: "x" }] }),
  "arrays everywhere": "[1,2,3]",
  "scalars": "42",
  "strings": '"hello"',
  "booleans": "true",
  "json null": "null"
};

function boot(seed) {
  const errs = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errs.push("jsdomError: " + String(e && e.message).slice(0, 140)));
  const dom = new JSDOM(html, {
    runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
    installBanksReader(w);
      w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
      w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
      w.requestIdleCallback = (cb) => { w.setTimeout(() => cb({ didTimeout: false, timeRemaining: () => 50 }), 0); return 1; };
      w.scrollTo = () => {}; w.confirm = () => true; w.alert = () => {}; w.prompt = () => "AB";
      w.print = () => {}; w.URL.createObjectURL = () => "blob:local";
      w.HTMLElement.prototype.scrollIntoView = function () {};
      w.console.error = function () { errs.push("console.error: " + [].slice.call(arguments).map(String).join(" ").slice(0, 200)); };
      const st = Object.assign({}, seed);
      Object.defineProperty(w, "localStorage", {
        configurable: true,
        value: {
          get length() { return Object.keys(st).length; },
          key: (i) => (Object.keys(st)[i] === undefined ? null : Object.keys(st)[i]),
          getItem: (k) => (k in st ? st[k] : null),
          setItem: (k, v) => { st[k] = String(v); },
          removeItem: (k) => { delete st[k]; },
          clear: () => { for (const k in st) delete st[k]; }
        }
      });
    }
  });
  return { dom, errs };
}

const checks = [];
function ok(c, name, extra) { checks.push({ ok: !!c, name, extra }); }

(async () => {
  for (const [label, payload] of Object.entries(PAYLOADS)) {
    const seed = {};
    KEYS.forEach((k) => { seed[k] = payload; });
    const { dom, errs } = boot(seed);
    const w = dom.window, d = w.document;
    await new Promise((r) => setTimeout(r, 1500));

    const errors = errs.filter((e) => !/scrollTo|createObjectURL|Not implemented/.test(e));
    ok(errors.length === 0, "[" + label + "] boots without a runtime error", errors.slice(0, 2));

    // Every panel must open. A panel that throws here is one the user cannot use.
    const dead = [];
    PANELS.forEach((t) => {
      const before = errors.length;
      try { w.__showTab(t); } catch (e) { dead.push(t + " threw"); return; }
      if (errs.length > before) dead.push(t + " error");
    });
    ok(dead.length === 0, "[" + label + "] every panel opens", dead.slice(0, 3));

    // Both dock sheets are generated from MODULES; an empty one is a live
    // button that opens an empty box.
    const measureItems = d.querySelectorAll("#measure-sheet [data-tab]").length;
    const moreItems = d.querySelectorAll("#more-sheet [data-tab]").length;
    ok(measureItems > 0, "[" + label + "] the Measure sheet is populated", measureItems);
    ok(moreItems > 0, "[" + label + "] the More sheet is populated", moreItems);

    // And every item in them must actually navigate.
    const navFails = [];
    [...d.querySelectorAll("#measure-sheet [data-tab], #more-sheet [data-tab]")].forEach((el) => {
      const tab = el.getAttribute("data-tab");
      try { el.click(); } catch (e) { navFails.push(tab + " threw"); return; }
      const active = (d.querySelector(".panel-view.active") || {}).id;
      if (active !== "view-" + tab) navFails.push(tab + " -> " + active);
    });
    ok(navFails.length === 0, "[" + label + "] every sheet item navigates", navFails.slice(0, 3));

    // The dock itself must move the app.
    const dockFails = [];
    [...d.querySelectorAll(".dock button")].forEach((b) => {
      try { b.click(); } catch (e) { dockFails.push(b.getAttribute("data-dock") + " threw"); }
    });
    ok(dockFails.length === 0, "[" + label + "] no dock button throws", dockFails.slice(0, 3));

    dom.window.close();
  }

  const fails = checks.filter((c) => !c.ok);
  console.log(JSON.stringify({ checks: checks.length, fails: fails.map((f) => f.name + (f.extra !== undefined ? " → " + JSON.stringify(f.extra) : "")) }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", (e && e.stack) || e); process.exit(1); });
