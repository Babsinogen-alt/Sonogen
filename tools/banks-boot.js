// Cold-start contract for the lazy teaching banks (3.48.0).
//
// The banks left the boot path: index.html no longer contains the quiz, the
// cases or the glossary. That buys a much smaller script, but it creates four
// ways to get it wrong, and this file checks each one in a real jsdom page:
//
//   1. boot does not wait for the banks, and the shell is usable before they
//      arrive;
//   2. a search typed before they arrive is not a silent miss — it is redone;
//   3. the quiz, cases and glossary panels fill in once they land;
//   4. a failed fetch is explained in the UI and the rest of the app lives on.
//
// The failure case is the one that matters most clinically: a quiz that shows
// nothing without saying why looks like an empty bank.
//
// Usage: node tools/banks-boot.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const { BANKS_TEXT } = require("./banks-helper");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const banks = JSON.parse(BANKS_TEXT);

const checks = [];
function ok(cond, name, extra) { checks.push({ ok: !!cond, name, extra }); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// `fetch` behaviour is the knob under test: null = never resolves (in flight),
// "fail" = rejects, object = resolves with the bank JSON.
function boot(mode) {
  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push("jsdomError: " + String(e && e.message).slice(0, 200)));
  vc.on("error", (...a) => errors.push("console.error: " + a.map(String).join(" ").slice(0, 200)));

  const dom = new JSDOM(html, {
    runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
      w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
      w.requestIdleCallback = (cb) => { w.setTimeout(() => cb({ didTimeout: false, timeRemaining: () => 50 }), 0); return 1; };
      w.scrollTo = () => {}; w.confirm = () => true; w.alert = () => {}; w.print = () => {};
      w.HTMLElement.prototype.scrollIntoView = function () {};

      if (mode === "fail") {
        w.fetch = () => Promise.reject(new Error("offline"));
        return;
      }
      /* "held" serves the same real file, just later. */
      const payload = banks;
      let released = false;
      let release;
      const gate = new Promise((r) => { release = r; });
      /* The app only calls ensureBanks() after first paint, so the release
         button may be pressed before the request exists: latch it. */
      w.__releaseBanks = () => { released = true; release(payload); };
      w.fetch = (url) => {
        if (String(url).indexOf("banks.v1.json") === -1) return Promise.reject(new Error("no network: " + url));
        if (mode === "ok") return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(payload) });
        // "held": in flight until the test lets it go
        if (released) return Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(payload) });
        return gate.then((p) => (p ? { ok: true, status: 200, json: () => Promise.resolve(p) } : Promise.reject(new Error("no"))));
      };
    }
  });
  return { win: dom.window, doc: dom.window.document, errors, dom };
}

(async () => {
  /* ---------- 1 + 2 + 3: normal load, but the banks are held back ---------- */
  {
    const { win, doc, errors } = boot("held");
    await sleep(700);

    ok(win.__booted === true, "the app boots without the teaching banks");
    ok(win.__banksReady() === false, "the banks are not in memory at first paint");
    ok(!/QUIZ_BANK/.test(html.slice(0, 400000)), "the question bank is not inlined in index.html");

    // The shell is usable while the fetch is in flight.
    win.__showTab("biometry");
    ok(doc.getElementById("view-biometry").classList.contains("on") || win.__currentTab === "biometry",
      "a panel opens before the banks arrive", win.__currentTab);

    // Search typed before the data lands: must say so, not claim "nothing".
    const box = doc.getElementById("jump-q");
    box.value = "oligohydramnios";
    box.dispatchEvent(new win.Event("input", { bubbles: true }));
    await sleep(120);
    const statusMid = (doc.getElementById("jump-status").textContent || "");
    ok(!/No module matches/i.test(statusMid) || /teaching banks/i.test(statusMid),
      "a search before the load does not claim the banks are empty", statusMid.slice(0, 90));
    ok(/teaching banks/i.test(statusMid), "the search says the banks are still loading", statusMid.slice(0, 90));

    // The quiz must not latch an empty state.
    win.__showTab("quiz");
    await sleep(120);
    ok(win.__banksReady() === false, "opening the quiz does not fabricate answers");

    // Now let the fetch complete.
    win.__releaseBanks();
    const t0 = Date.now();
    while (!win.__banksReady() && Date.now() - t0 < 4000) await sleep(20);
    ok(win.__banksReady() === true, "the banks arrive when the fetch resolves");

    ok((win.__glossary || []).length === banks.glossary.length,
      "the glossary is populated from the fetched file", (win.__glossary || []).length);
    ok((win.__bankIndex() || []).length > 400, "the search index is built from the fetched file",
      (win.__bankIndex() || []).length);

    // The search that was typed mid-flight is re-run, so the acronym is found.
    await sleep(200);
    const statusLate = (doc.getElementById("jump-status").textContent || "");
    const bankHost = doc.getElementById("jump-bank");
    ok(bankHost && !bankHost.hidden && /oligohydramnios/i.test(bankHost.textContent || ""),
      "the mid-flight search is redone once the banks land", (bankHost && bankHost.textContent || "").slice(0, 80));

    // The quiz panel now has its questions.
    win.__showTab("quiz");
    await sleep(200);
    const quizText = doc.getElementById("view-quiz").textContent || "";
    ok(quizText.length > 200, "the quiz panel renders questions after the load", quizText.length);
    win.__showTab("cases");
    await sleep(250);
    ok(win.__casesReady === true, "the case panel reports ready once the banks are in");
    const casesText = doc.getElementById("view-cases").textContent || "";
    ok(/forty-five|45/i.test(casesText), "the case panel knows how many cases it has", casesText.replace(/\s+/g, " ").slice(0, 90));
    ok((win.__casesReady && /case of the day/i.test(casesText)) || casesText.length > 400,
      "the case panel renders a case after the load", casesText.length);

    // An acronym is findable before the refs panel has ever been opened.
    const hits = win.__bankHitsByKind("EFW", 3) || [];
    const kinds = hits.map((h) => h.kind || (h.hit && h.hit.kind) || "?");
    ok(kinds.indexOf("gloss") !== -1, "an acronym is searchable without opening the refs panel", kinds.join(","));

    ok(errors.length === 0, "holding the banks back causes no errors", errors.slice(0, 3));
  }

  /* ---------- 4: the fetch fails ---------- */
  {
    const { win, doc, errors } = boot("fail");
    await sleep(900);
    ok(win.__booted === true, "the app still boots when the banks cannot be fetched");
    ok(win.__banksReady() === false, "a failed fetch does not fake a ready state");
    ok(errors.length === 0, "a failed bank fetch is not an uncaught error", errors.slice(0, 3));

    // The reason reaches the person.
    const said = (doc.body.textContent || "") + " " + (doc.getElementById("live-region") ? doc.getElementById("live-region").textContent : "");
    ok(/could not be loaded/i.test(said), "the failure is announced to the reader", said.slice(0, 120));

    // And the rest of the app is intact.
    win.__showTab("biometry");
    ok(win.__currentTab === "biometry", "the rest of the app works after a failed bank fetch");
    const crl = doc.getElementById("d-crl");
    ok(!!crl, "the measurement panels are still present");
  }

  const fails = checks.filter((c) => !c.ok);
  console.log(JSON.stringify({ checks: checks.length, fails: fails.map((f) => f.name + (f.extra !== undefined ? " → " + JSON.stringify(f.extra) : "")) }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", (e && e.stack || e).toString().slice(0, 1500)); process.exit(1); });
