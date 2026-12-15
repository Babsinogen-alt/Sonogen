// Structural regression: hash the rendered DOM of the main panels and compare
// with the committed baselines. This is NOT a pixel test (there is no browser in
// the sandbox) — it catches unintended structure changes: a card that stops
// rendering, a list that loses items, a control that disappears after a
// refactor. Volatile parts (today's date, timestamps, generated ids) are
// normalised out so the hash is stable between runs.
// Usage: node tools/snapshot.js [--update]
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader } = require("./banks-helper");
const ROOT = path.join(__dirname, "..");
const SNAP_DIR = path.join(__dirname, "snaps");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const PANELS = ["home", "exam", "report", "dating", "biometry", "doppler", "anomaly", "impress", "follicle", "organ", "log", "quiz", "cases", "refs", "about", "protocol", "weeks"];

function normalise(s) {
  return String(s)
    .replace(/\d{4}-\d{2}-\d{2}T[\d:.]+Z?/g, "<ISO>")
    .replace(/\d{4}-\d{2}-\d{2}/g, "<DATE>")
    .replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, "<TIME>")
    .replace(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, "<UUID>")
    .replace(/\b(t|d|f|r|q|c|w)_[a-z0-9]{6,}\b/gi, "<ID>")
    .replace(/\b\d+(\.\d+)? (KB|MB)\b/g, "<SIZE>")
    .replace(/\b\d+(\.\d+)? ?%/g, "<PCT>")
    .replace(/\b\d+ (minutes?|hours?|days?) ago\b/g, "<AGO>")
    .replace(/\b\d+ saved reports?\b/g, "<N> saved reports")
    .replace(/\b\d+ drafts?\b/g, "<N> drafts")
    .replace(/\/"title":"[^"]*\"/g, "")
    /* The log panel stamps wall-clock times ("just now", "1 min ago",
       "hh:mm:ss"), which a fixed normaliser cannot match. Strip the whole
       timestamp column rather than the numbers around it. */
    .replace(/\b\d+ (second|sec|min|minute|hour|hr)s? ago\b/g, "<AGO>")
    .replace(/\bjust now\b/g, "<AGO>")
    .replace(/\b\d{2}:\d{2}:\d{2}\b/g, "<CLOCK>")
    /* Two harness-internal marker attributes are written by whichever path
       wires the control first, so their ORDER varies between runs while the
       markup is identical (data-wired then data-a11y, or the reverse). That
       produced a "drift" that was really attribute ordering — caught by
       diffing the two hashed strings, not by guessing. Drop both. */
    .replace(/\sdata-(wired|a11y)="1"/g, "")
    .replace(/\b\d+ of \d+ abbreviations shown\b/, "<COUNT> abbreviations shown")
    /* "Case of the day" rotates on the day index (Date.now()/86400000), so its
       title and hook change with the calendar, not with the app. Keep the card
       and its affordances in the hash; drop only the day's payload. */
    .replace(/(<div class="card-title">Case of the day<\/div>)<p><strong>[^<]*<\/strong><\/p><p class="note">[^<]*<\/p>/, "$1<CASE-OF-THE-DAY>")
    /* The follicle form defaults its scan date to today, so the echoed line
       under the form changes at midnight even with every input pinned. */
    .replace(/This scan: \d{1,2} [A-Z][a-z]+ \d{4}/, "This scan: <DATE>")
    .replace(/\s+/g, " ")
    .trim();
}

(async () => {
  const update = process.argv.includes("--update");
  if (!fs.existsSync(SNAP_DIR)) fs.mkdirSync(SNAP_DIR, { recursive: true });
  const errs = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errs.push(String(e && e.message).slice(0, 160)));
  const dom = new JSDOM(html, {
    runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
    installBanksReader(w);
      w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
      w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
      w.scrollTo = () => {}; w.confirm = () => true; w.alert = () => {}; w.prompt = () => "AB";
      w.URL.createObjectURL = () => "blob:snap";
      w.HTMLElement.prototype.scrollIntoView = function () {};
    }
  });
  const w = dom.window, d = w.document;
  await new Promise((r) => setTimeout(r, 900));
  // A deterministic working set, so panel content is stable between runs.
  const prep = () => {
    try {
      const put = (id, v) => { const el = d.getElementById(id); if (el) { el.value = v; el.dispatchEvent(new w.Event("input", { bubbles: true })); el.dispatchEvent(new w.Event("change", { bubbles: true })); } };
      put("d-lmp", "2026-03-02"); put("b-bpd", "8.4"); put("b-hc", "30.2"); put("b-ac", "28.9"); put("b-fl", "6.5");
      put("dp-wk", "32"); put("dp-uapi", "1.1"); put("dp-mcapi", "1.6"); put("dp-mcapsv", "55");
      /* The scan date defaults to today, which moves EDD, GA-at-scan and the
         follicle "This scan:" line every midnight — the drift that used to
         make a correct build fail the day after it was baselined. Pin it the
         same way LMP is pinned: a fixed input, not a masked output. */
      put("ex-date", "2026-12-14"); put("d-scandate", "2026-12-14"); put("f-scan-date", "2026-12-14");
      w.eval("if (typeof SNAP_IDS !== 'undefined') 0;");
    } catch (e) {}
  };
  prep();
  const drift = [];
  const results = [];
  /* Panels that render in two passes (the log writes its timeline, then its
     backup card) can be caught between passes by a fixed sleep: that produced a
     hash that alternated between two 6,229-character states and looked like
     drift. Wait for the text to stop changing instead of guessing a delay. */
  async function settled(read, maxMs) {
    let last = "", stable = 0;
    const t0 = Date.now();
    while (Date.now() - t0 < (maxMs || 2500)) {
      await new Promise((r) => setTimeout(r, 120));
      const now = read();
      if (now === last) { if (++stable >= 2) return now; } else { stable = 0; last = now; }
    }
    return last;
  }
  for (const name of PANELS) {
    w.__showTab(name);
    await new Promise((r) => setTimeout(r, 200));
    const view = d.getElementById("view-" + name);
    const text = await settled(() => normalise(view ? (view.querySelector(".card, .layout, div") ? view.innerHTML : view.textContent) : ""));
    const hash = crypto.createHash("sha1").update(name + "|" + text).digest("hex").slice(0, 16);
    const chars = text.length;
    const file = path.join(SNAP_DIR, name + ".sha");
    const prevLine = fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim() : "";
    const [prevHash, prevChars] = prevLine.split(" ");
    if (update) fs.writeFileSync(file, hash + " " + chars + "\n");
    else if (prevHash && prevHash !== hash) drift.push({ panel: name, was: prevHash, now: hash, chars: chars + "/" + prevChars });
    else if (!prevHash) drift.push({ panel: name, was: "(none)", now: hash, chars: String(chars) });
    results.push({ panel: name, chars, hash, baseline: update ? "written" : (prevHash || "none") });
  }
  const real = errs.filter((e) => !/createObjectURL|Not implemented/.test(e));
  const out = { panels: results.length, drift, realErrors: real.slice(0, 5), chars: results.reduce((a, r) => a + r.chars, 0), ok: drift.length === 0 && real.length === 0 };
  console.log(JSON.stringify(out, null, 2));
  process.exit(out.ok ? 0 : 1);
})();
