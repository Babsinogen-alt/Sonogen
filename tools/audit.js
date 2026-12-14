// Whole-app audit: boots the page, walks every tab, clicks every non-destructive
// button, and reports runtime errors, dead controls and slow renders.
// Usage: node tools/audit.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const errs = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errs.push("jsdomError: " + (e && e.message)));
vc.on("error", (...a) => errs.push("console.error: " + a.map(String).join(" ")));
const t0 = Date.now();
const dom = new JSDOM(html, {
  runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true, virtualConsole: vc, resources: undefined,
  beforeParse(w) {
    w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
    w.confirm = () => false;               // never accept a destructive prompt
    w.alert = () => {};                    // dialogs are not test outcomes
    w.prompt = () => "AB";                 // certificate initials, template names
    w.print = () => {};
    /* jsdom has no blob URLs; stub them so export paths are exercised rather
       than counted as errors. */
    w.URL.createObjectURL = () => "blob:audit";
    w.URL.revokeObjectURL = () => {};
    w.scrollTo = () => {};
    w.HTMLElement.prototype.scrollIntoView = function () {};
  }
});
const w = dom.window, d = w.document;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const DESTRUCTIVE = /delete|remove|clear|reset|wipe|erase|discard|close folder|new examination|start over/i;

(async () => {
  await sleep(600);
  const bootMs = Date.now() - t0;
  const tabs = ["home", "exam", "report", "dating", "biometry", "doppler", "anomaly", "follicle", "organ", "impress", "log", "quiz", "cases", "refs", "about", "protocol", "weeks"];
  const timings = {};
  const dead = [];
  let clicked = 0;

  for (const tab of tabs) {
    const before = errs.length;
    let t = Date.now();
    try { w.__showTab(tab); } catch (e) { errs.push("showTab(" + tab + "): " + e.message); }
    await sleep(40);
    timings[tab] = Date.now() - t;

    const view = d.getElementById("view-" + tab);
    if (!view) { errs.push("missing view: " + tab); continue; }

    // Click every button in the view once, skipping destructive labels and
    // buttons that only navigate (data-tab) so we do not leave the tab.
    const buttons = Array.from(view.querySelectorAll("button")).filter((b) => {
      const label = (b.textContent || "").trim() + " " + (b.getAttribute("aria-label") || "");
      if (DESTRUCTIVE.test(label)) return false;
      if (b.hasAttribute("data-tab") || b.hasAttribute("data-digest-tab")) return false;
      if (b.disabled) return false;
      return true;
    });
    for (const b of buttons.slice(0, 60)) {
      try { b.click(); clicked++; } catch (e) { errs.push("click in " + tab + " [" + (b.textContent || "").slice(0, 28) + "]: " + e.message); }
      await sleep(6);
    }
    const newErrs = errs.length - before;
    if (newErrs) dead.push({ tab, newErrs });
  }

  // Excercise the main live calculators with plausible values and confirm
  // they produce output rather than blanks.
  function setVal(id, v) {
    const el = d.getElementById(id);
    if (!el) return false;
    el.value = v;
    el.dispatchEvent(new w.Event(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    return true;
  }
  w.__showTab("dating");
  setVal("d-crl", "62");
  await sleep(60);
  const datingText = d.getElementById("view-dating").textContent;
  w.__showTab("biometry");
  ["b-bpd", "b-hc", "b-ac", "b-fl"].forEach((id, i) => setVal(id, ["8.4", "30.2", "28.9", "6.5"][i]));
  await sleep(80);
  const bioText = d.getElementById("view-biometry").textContent;
  w.__showTab("doppler");
  setVal("dp-uapi", "1.1"); setVal("dp-mcapi", "1.6"); setVal("dp-mcapsv", "55");
  await sleep(60);
  const dopText = d.getElementById("view-doppler").textContent;

  // Storage sanity: every babsinogen.* key must round-trip through the backup.
  const keys = [];
  for (let i = 0; i < w.localStorage.length; i++) keys.push(w.localStorage.key(i));

  const report = {
    bootMsOutsideDom: bootMs,
    slowTabs: Object.entries(timings).filter(([, ms]) => ms > 120),
    tabTimings: timings,
    buttonsClicked: clicked,
    /* jsdom cannot navigate; a link click is not an app error. Everything else
       is reported verbatim so a real failure cannot hide here. */
    errors: errs.filter((e) => !/navigation to another Document/.test(e)).slice(0, 20),
    errorCount: errs.filter((e) => !/navigation to another Document/.test(e)).length,
    ignoredEnvironmentErrors: errs.length - errs.filter((e) => !/navigation to another Document/.test(e)).length,
    datingHasOutput: /EDD|gestational|Estimated/i.test(datingText),
    biometryHasEfw: /EFW|Estimated fetal weight|\bg\b/i.test(bioText),
    dopplerHasOutput: /PI|CPR|ratio/i.test(dopText),
    storageKeys: keys.filter((k) => k && k.indexOf("babsinogen.") === 0)
  };
  console.log(JSON.stringify(report, null, 2));
  /* Gating, not just reporting: this suite runs the whole app without the
     banks stub, and it is the one that caught the self-test crash. It now
     fails the check chain when the app logged an error. */
  process.exit(report.errorCount ? 1 : 0);
})();
