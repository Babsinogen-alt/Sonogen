// Local jsdom harness for Sonogen (index.html). Not shipped to GitHub Pages.
// Usage: node tools/harness.js [--verbose]
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader } = require("./banks-helper");

const root = path.join(__dirname, "..");
const file = path.join(root, "index.html");
const html = fs.readFileSync(file, "utf8");
const errors = [];
const logs = [];

const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errors.push("jsdomError: " + (e && e.message) + "\n" + (e && e.stack)));
vc.on("error", (...a) => errors.push("console.error: " + a.map(String).join(" ")));
vc.on("warn", (...a) => logs.push("warn: " + a.map(String).join(" ")));
vc.on("log", (...a) => logs.push("log: " + a.map(String).join(" ")));

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  resources: undefined,
  url: "http://localhost/index.html",
  pretendToBeVisual: true,
  virtualConsole: vc,
  beforeParse(win) {
    installBanksReader(win);
    win.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    win.requestAnimationFrame = (cb) => win.setTimeout(() => cb(Date.now()), 0);
    win.confirm = () => true;
    win.print = () => {};
    win.scrollTo = () => {};
    win.HTMLElement.prototype.scrollIntoView = function () {};
    win.URL.createObjectURL = () => "blob:local";
  }
});

const win = dom.window;
const doc = win.document;

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

(async () => {
  await sleep(400);
  const report = [];
  const tabs = ["home", "exam", "report", "dating", "biometry", "doppler", "anomaly", "follicle", "organ", "impress", "log", "quiz", "cases", "refs", "about", "protocol", "weeks"];
  for (const t of tabs) {
    const before = errors.length;
    try { win.__showTab(t); } catch (e) { errors.push("showTab(" + t + "): " + e.message); }
    await sleep(30);
    const view = doc.getElementById("view-" + t);
    const active = view && view.classList.contains("active");
    const text = view ? view.textContent.replace(/\s+/g, " ").trim() : "";
    report.push({ tab: t, active, chars: text.length, newErrors: errors.length - before });
  }
  // Self test
  const btn = doc.getElementById("self-test");
  if (btn) { try { btn.click(); } catch (e) { errors.push("self-test click: " + e.message); } }
  await sleep(200);
  const st = doc.getElementById("self-test-out");
  const stText = st ? st.textContent : "";
  const fails = stText.split("\n").filter((l) => l && l.indexOf("FAIL") !== -1);

  console.log(JSON.stringify({ report, errorCount: errors.length, errors: errors.slice(0, 12), fails: fails.slice(0, 20), selfTestLines: stText ? stText.split("\n").length : 0 }, null, 2));
  if (process.argv.includes("--verbose")) console.log(logs.join("\n"));
  /* A printed failure is not a failed check. Any boot error or any FAIL line
     in the self-test must fail the chain that runs this harness. */
  process.exit(errors.length || fails.length ? 1 : 0);
})();
