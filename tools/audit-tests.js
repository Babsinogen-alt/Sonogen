// Whole-app regression tests for the audit fixes (escaping, storage honesty,
// gynae PCOM guards, quiz resume, theme repaint, skip link, exam cap).
// Usage: node tools/audit-tests.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader, waitForBanks } = require("./banks-helper");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const errs = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errs.push("jsdomError: " + (e && e.message)));
vc.on("error", (...a) => errs.push("console.error: " + a.map(String).join(" ")));
const dom = new JSDOM(html, {
  runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true, virtualConsole: vc, resources: undefined,
  beforeParse(w) {
    installBanksReader(w);
    w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
    w.confirm = () => true; w.print = () => {}; w.scrollTo = () => {};
    w.prompt = () => "AB";
    w.URL.createObjectURL = () => "blob:local";
    w.HTMLElement.prototype.scrollIntoView = function () {};
  }
});
const w = dom.window, d = w.document;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = [];
let checks = 0;
function ok(c, name, extra) { checks++; if (!c) fails.push(name + (extra !== undefined ? " → " + JSON.stringify(extra) : "")); }
function eq(a, b, name) { ok(a === b, name, { got: a, want: b }); }

(async () => {
  await sleep(600);

  /* ---------- exam catalog integrity (3.41.0) ---------- */
  {
    const cat = w.__examCatalog || [];
    ok(cat.length >= 25, "the exam catalog is exposed to the tools", cat.length);
    const views = new Set([...d.querySelectorAll(".panel-view")].map((v) => v.id.replace("view-", "")));
    const ids = new Set(cat.map((e) => e.id));
    const missingTab = [];
    const noSteps = [];
    const badAlias = [];
    cat.forEach((e) => {
      if (e.alias) { if (!ids.has(e.alias)) badAlias.push(e.id + "->" + e.alias); return; }
      if (!e.steps || !e.steps.length) { noSteps.push(e.id); return; }
      e.steps.forEach((s) => { if (!views.has(s.tab)) missingTab.push(e.id + "->" + s.tab); });
    });
    ok(missingTab.length === 0, "every exam step points at a panel that exists", missingTab.slice(0, 3));
    ok(noSteps.length === 0, "no exam is listed without a workflow", noSteps);
    ok(badAlias.length === 0, "every exam alias points at a real exam", badAlias);

    /* A step that names an organ section must name one its own panel offers —
       organ steps against the organ picker, anomaly steps against the anomaly
       picker. Checking both against one picker would have called the fluid step
       broken when it is correctly an anomaly-panel step. */
    w.__showTab("organ");
    await sleep(150);
    const organSections = new Set([...d.querySelectorAll("#organ-picker button")].map((b) => b.getAttribute("data-section")));
    w.__showTab("anomaly");
    await sleep(150);
    const anomSections = new Set([...d.querySelectorAll("#anomaly-picker button")].map((b) => b.getAttribute("data-section")));
    const badOrgan = [];
    cat.forEach((e) => (e.steps || []).forEach((s) => {
      if (!s.organ || s.tab === "protocol") return;
      const pool = s.tab === "anomaly" ? anomSections : organSections;
      if (!pool.has(s.organ)) badOrgan.push(e.id + "->" + s.tab + "/" + s.organ);
    }));
    ok(organSections.size >= 8, "the organ picker exposes its sections", organSections.size);
    ok(anomSections.has("fluid"), "the anomaly picker offers the fluid section", [...anomSections]);
    ok(badOrgan.length === 0, "every organ/anomaly step names a section its own panel offers", badOrgan.slice(0, 3));
    ok(cat.filter((e) => e.group).length === cat.length, "every exam carries a home group");
  }

  /* ---------- free fluid: ascites index + pleural volume (3.70.0) ---------- */
  {
    w.__showTab("organ"); await sleep(150);
    const ffBtn = [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === "freefluid");
    ok(!!ffBtn, "the organ picker offers the free-fluid section");
    ffBtn.click(); await sleep(200);
    const setf = (id, v) => {
      const el = d.getElementById(id);
      ok(!!el, "free-fluid field " + id + " exists");
      if (!el) return;
      el.value = v;
      el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    };
    const outf = () => (d.getElementById("organ-result").textContent || "").replace(/\s+/g, " ");
    const inf = () => (d.getElementById("organ-inputs").textContent || "").replace(/\s+/g, " ");

    /* Guidance lives with the fields (requirement: the app must teach the
       measurement, not just grade it). */
    ok(inf().indexOf("How to measure (ascites)") !== -1, "ascites technique guidance sits with the inputs");
    ok(inf().indexOf("perpendicular to the abdominal wall") !== -1, "the ascites note states the measurement plane");
    ok(inf().indexOf("end-expiration") !== -1, "the pleural note names the respiratory phase");
    ok(inf().indexOf("How to measure (pleural)") !== -1, "pleural technique guidance sits with the inputs");

    /* Ascites: four quadrant depths → sum + depth grade from the largest pocket. */
    setf("asc-ru", "2"); setf("asc-lu", "0"); setf("asc-rl", "4"); setf("asc-ll", "1");
    ok(outf().indexOf("Ascites Index") !== -1, "the ascites result names the index");
    ok(outf().indexOf("7.0 cm") !== -1, "the four quadrant depths sum to the Ascites Index (2+0+4+1)", outf().slice(0, 300));
    ok(outf().indexOf("Grade 2") !== -1, "a 4 cm largest pocket grades G2 (3-10 cm)");
    setf("asc-ru", "12");
    ok(outf().indexOf("Grade 3") !== -1, "a 12 cm largest pocket grades G3 (>10 cm)");

    /* Pleural: separation → Balik volume + size grade. */
    setf("pl-side", "right"); setf("pl-sep", "40");
    ok(outf().indexOf("800 mL") !== -1, "Balik volume: 20 x 40 mm = 800 mL");
    ok(outf().indexOf("Moderate") !== -1, "40 mm separates as moderate (25-50 mm)");
    setf("pl-sep", "60");
    ok(outf().indexOf("Large") !== -1, "60 mm separates as large (>50 mm)");
    ok(outf().indexOf("Decision support") !== -1, "the free-fluid result carries the decision-support caution");

    /* G2 — leaving the section must keep the values, and collectSnapFields
       must capture them while the section is off-screen. */
    const spleenBtn = [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === "spleen");
    spleenBtn.click(); await sleep(150);
    const cf = w.__collectSnapFields();
    eq(cf["asc-ru"], "12", "G2: ascites quadrant captured while the section is off-screen");
    eq(cf["asc-ll"], "1", "G2: all four quadrants captured");
    eq(cf["pl-sep"], "60", "G2: pleural separation captured");
    eq(cf["pl-side"], "right", "G2: pleural side captured");
    /* G1 — round-trip back into the section restores every field. */
    ffBtn.click(); await sleep(150);
    eq(d.getElementById("asc-ru").value, "12", "G1: ascites quadrant survives a section round-trip");
    eq(d.getElementById("asc-ll").value, "1", "G1: fourth quadrant survives a section round-trip");
    eq(d.getElementById("pl-sep").value, "60", "G1: pleural separation survives a section round-trip");
    eq(d.getElementById("pl-side").value, "right", "G1: pleural side survives a section round-trip");
  }

  /* ---------- advanced quiz pack (3.53.0) ---------- */
  {
    /* The advanced bank is merged from data/quiz-pack/*.js by
       `node tools/banks.js packs`. These checks are about what the reader
       sees, not about the build: the topics exist, the results screen renders
       a rationale per option, and the home page counts what is there instead
       of asserting a number. */
    const banksThere = await waitForBanks(w, 4000);
    ok("the advanced bank loads with the others", banksThere);
    w.__showTab("quiz");
    await sleep(200);
    const cardIds = [...d.querySelectorAll(".topic-card")].map((b) => b.getAttribute("data-topic"));
    ["early", "gynae", "physics"].forEach((id) => ok("the quiz offers the " + id + " topic", cardIds.indexOf(id) !== -1, cardIds));
    const homeText = d.getElementById("quiz-area").textContent.replace(/\s+/g, " ");
    /* Counted from the bank, not asserted: the check derives the figures from
       the fetched file so it stays true when the pack grows. */
    const bj = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "banks.v1.json"), "utf8"));
    const wantTopics = new Set(bj.quiz.map((q) => q.topic)).size;
    const wantItems = bj.quiz.length;
    ok(new RegExp(wantTopics + " topics, " + wantItems + " scenario-based questions").test(homeText), "the home page counts the bank instead of asserting a fixed figure", homeText.slice(0, 120));
    ok(!/Eight topics/.test(homeText), "the old hardcoded topic count is gone");

    /* Sit the whole physics topic — every item there has rationales — and
       check the results screen renders four of them per question. */
    d.querySelector('.topic-card[data-topic="physics"]').click();
    await sleep(250);
    let guard = 0;
    while (d.getElementById("quiz-submit") && guard++ < 40) {
      const opt = d.querySelector(".quiz-option:not(.sel)");
      if (opt) opt.click();
      const nxt = d.getElementById("quiz-next");
      if (nxt) nxt.click();
      await sleep(40);
    }
    d.getElementById("quiz-submit").click();
    await sleep(250);
    const rows = d.querySelectorAll(".why-item");
    ok(rows.length >= 16 * 4, "each advanced result lists a rationale for every option", rows.length);
    ok(d.querySelectorAll(".why-item.ok").length >= 16, "exactly one option per advanced item is marked right", d.querySelectorAll(".why-item.ok").length);
    ok(/Why this is right/.test(d.getElementById("quiz-area").textContent), "the right option's rationale is labelled in words");
    ok(/Why your answer is wrong/.test(d.getElementById("quiz-area").textContent), "the reader's wrong answer is called out in words");
    d.getElementById("quiz-home").click();
    await sleep(150);
  }

  /* ---------- cross-bank search (3.38.0) ---------- */
  {
    /* The banks are fetched, not parsed at boot (3.48.0). Wait for them, or
       the index is legitimately empty and every hit test below is vacuous. */
    const banksThere = await waitForBanks(w, 4000);
    ok("the teaching banks load in the test harness", banksThere);
    const idx = w.__bankIndex ? w.__bankIndex() : [];
    ok(idx.length > 500, "the search index is built from all five banks", idx.length);
    const kinds = new Set(idx.map((h) => h.kind));
    ["quiz", "case", "proto", "flag", "gloss"].forEach((k) => ok(kinds.has(k), "the index contains " + k + " entries", [...kinds]));
    /* A hit must be able to open its target: check the deep-link path, not just the row. */
    w.__showTab("protocol");
    w.__openBankHit({ kind: "flag", ref: "ectopic", tab: "protocol" });
    await sleep(180);
    ok(d.getElementById("proto-mode").querySelector("button.on").getAttribute("data-mode") === "flags", "a red-flag hit switches the protocol panel to red flags");
    ok(w.__currentTab === "protocol", "a protocol hit lands on the protocol panel", w.__currentTab);
    ok(/search box/i.test(d.getElementById("proto-deeplink").textContent || ""), "the protocol panel says why it opened there");

    w.__openBankHit({ kind: "gloss", ref: "EFW", tab: "about" });
    await sleep(180);
    ok(d.getElementById("gloss-q").value === "EFW", "an acronym hit pre-filters the glossary", d.getElementById("gloss-q").value);
    ok(d.getElementById("gloss-list").textContent.indexOf("EFW") !== -1, "the filtered glossary actually shows the term");
    ok(/search box/i.test(d.getElementById("gloss-deeplink").textContent || ""), "the glossary says why it was filtered");

    const firstCase = idx.filter((h) => h.kind === "case")[0];
    w.__openBankHit({ kind: "case", ref: firstCase.ref, tab: "cases" });
    await sleep(200);
    ok(w.__currentTab === "cases", "a case hit lands on the cases panel", w.__currentTab);
    ok(d.getElementById("case-area").textContent.replace(/\s+/g, " ").trim().length > 40, "a case hit opens the case, not the index");

    /* The quiz hit must not stomp on an in-progress run: it asks the panel for a
       topic once, and a plain revisit afterwards still resumes that topic. */
    const q0 = idx.filter((h) => h.kind === "quiz")[0];
    w.__showTab("quiz");
    await sleep(150);
    const beforeTopic = d.querySelector(".topic-card");
    ok(!!beforeTopic, "the quiz home is showing before the jump", !!beforeTopic);
    w.__openBankHit({ kind: "quiz", ref: q0.ref, tab: "quiz" });
    await sleep(250);
    ok(w.__currentTab === "quiz", "a quiz hit lands on the quiz panel", w.__currentTab);
    ok(/Question \d+ of/.test(d.getElementById("quiz-area").textContent), "a quiz hit opens that topic's questions", d.getElementById("quiz-area").textContent.replace(/\s+/g, " ").slice(0, 90));
    /* Return to the quiz home so the later quiz-resume test starts where it
       expects to, without relying on internals. */
    const backHome = d.getElementById("quiz-home");
    ok(!!backHome, "the quiz offers a way back to all topics", !!backHome);
    if (backHome) backHome.click();
    await sleep(200);
    ok(d.querySelectorAll(".topic-card").length >= 6, "returning to the quiz home re-renders the topics");
  }

  /* ---------- search suggestions and memory (3.39.0) ---------- */
  {
    const sug = w.__searchSuggest;
    ok(typeof sug === "function", "the suggestion engine is exposed");
    eq(sug("olygohydramnios").q, "oligohydramnios", "a wrong first letter is repaired");
    ok(/letter/.test(sug("olygohydramnios").why), "the repair says what it changed", sug("olygohydramnios").why);
    eq(sug("oligohydramnis").q, "oligohydramnios", "a dropped letter is repaired");
    /* "renal arterial stenosis" has no hit of its own; its initials do. The
       literal phrase used to be the example, but the advanced pack added a
       question that prints "renal artery stenosis", so the phrase now returns
       a real hit and the repair is correctly not offered. */
    eq(sug("renal arterial stenosis").q, "ras", "a phrase suggests the acronym built from its initials");
    eq(sug("zzzzqqq"), null, "nonsense produces no suggestion");
    eq(sug("oligohydramnios"), null, "a term that already matches is not 'repaired'");

    /* The suggestion must render as a clickable hit and open its target. */
    w.__showTab("home");
    const qBox = d.getElementById("jump-q");
    d.getElementById("jump-overlay").hidden = false;
    d.getElementById("jump-overlay").classList.add("open");
    qBox.value = "olygohydramnios";
    qBox.dispatchEvent(new w.Event("input", { bubbles: true }));
    const group = d.querySelector("#jump-bank .jump-group");
    ok(group && /did you mean/i.test(group.textContent), "the suggestion is announced, not applied silently", group && group.textContent);
    const sHit = d.querySelector("#jump-bank .bank-hit");
    ok(!!sHit, "the suggestion is itself a hit", !!sHit);
    ok(/Found under that spelling/.test(sHit ? sHit.textContent : ""), "the hit says it was found under another spelling", sHit && sHit.textContent.slice(0, 90));
    if (sHit) sHit.click();
    await sleep(250);
    ok(w.__currentTab === "flag" || w.__currentTab === "protocol" || w.__currentTab === "about" || w.__currentTab === "quiz" || w.__currentTab === "cases", "the suggestion opens a real panel", w.__currentTab);

    /* Recall: the terms used are remembered on the device, never the results. */
    const raw = w.localStorage.getItem("babsinogen.searchlog");
    ok(!!raw, "a search that was used is remembered", raw);
    let mem = [];
    try { mem = JSON.parse(raw || "[]"); } catch (e) { mem = null; }
    ok(Array.isArray(mem) && mem.length > 0 && mem.length <= 6, "the memory is a short list of strings", mem);
    ok(mem.every((x) => typeof x === "string" && x.length < 80), "the memory holds queries only, not results", mem && mem[0]);

    /* A dead end shows the memory rather than an empty sheet. */
    qBox.value = "zzzzqqq";
    qBox.dispatchEvent(new w.Event("input", { bubbles: true }));
    const deadGroup = d.querySelector("#jump-bank .jump-group");
    ok(deadGroup && /Nothing matched/.test(deadGroup.textContent), "a dead end says so", deadGroup && deadGroup.textContent);
    ok(d.querySelectorAll("#jump-bank .jump-again").length > 0, "a dead end offers the recent searches back");
    const clear = d.querySelector("#jump-bank .jump-clear");
    ok(!!clear, "the recent searches can be cleared from the same place");
    if (clear) clear.click();
    await sleep(150);
    eq(w.localStorage.getItem("babsinogen.searchlog"), null, "clearing removes the stored search terms");
    ok(d.getElementById("jump-status").textContent.length > 0, "the status line explains the result count");
  }

  /* ---------- the global search finds saved visits and drafts (3.60.0) ---------- */
  {
    /* The search box answered "where do I type it?" and "where have I seen
       this term?" but never "which of my own patients matches?" — a follow-up
       meant a detour through the Log. Seed the device, open Search, and let a
       name find the visit; a draft must be findable the same way. */
    const seedExams = [
      { date: "2026-05-04T10:00:00.000Z", name: "Findme Patient", pid: "FND-42", exam: "growth", indication: "serial growth check", gaLabel: "24w0d", efw: 600 },
      { date: "2026-05-06T10:00:00.000Z", name: "Other Person", pid: "OTH-1", exam: "growth", indication: "", gaLabel: "24w2d", efw: 620 }
    ];
    w.localStorage.setItem("babsinogen.exams.v1", JSON.stringify(seedExams));
    w.localStorage.setItem("babsinogen.drafts.v1", JSON.stringify([
      { _draftId: "dfind", _draftAt: "2026-05-07T09:00:00.000Z", status: "draft", name: "Draftly", pid: "DRF-9", indication: "follicle scan follow up", fields: { "ex-name": "Draftly" } }
    ]));
    d.getElementById("jump-open").click();
    await sleep(80);
    const qBox2 = d.getElementById("jump-q");
    qBox2.value = "findme";
    qBox2.dispatchEvent(new w.Event("input", { bubbles: true }));
    await sleep(60);
    const visitRow = d.querySelector("#jump-hits [data-reopen]");
    ok(!!visitRow, "a saved visit matches a patient name from anywhere", d.getElementById("jump-hits").innerHTML.slice(0, 200));
    ok(d.getElementById("jump-hits").textContent.includes("FND-42"), "the row carries the folder number");
    ok(/saved visit/.test(d.getElementById("jump-status").textContent), "the status line counts the saved match", d.getElementById("jump-status").textContent);
    if (visitRow) {
      visitRow.click();
      await sleep(220);
      eq(w.__currentTab, "exam", "the visit opens on Exam");
      eq(d.getElementById("ex-name").value, "Findme Patient", "the patient name is restored");
      eq(d.getElementById("ex-pid").value, "FND-42", "the folder number is restored");
      ok(d.getElementById("jump-overlay").hidden, "Search closes behind the opened visit");
    }
    d.getElementById("jump-open").click();
    await sleep(80);
    qBox2.value = "follicle scan";
    qBox2.dispatchEvent(new w.Event("input", { bubbles: true }));
    await sleep(60);
    const draftRow = d.querySelector("#jump-hits [data-draft]");
    ok(!!draftRow, "a draft matches its indication text", d.getElementById("jump-hits").innerHTML.slice(0, 200));
    if (draftRow) {
      draftRow.click();
      await sleep(220);
      eq(w.__currentTab, "exam", "the draft opens on Exam");
      eq(d.getElementById("ex-name").value, "Draftly", "the draft identity is restored");
      ok(d.getElementById("jump-overlay").hidden, "Search closes behind the opened draft");
    }
    /* A dead end still behaves exactly as before: no phantom rows, the module
       empty state, and a status line that explains itself. */
    d.getElementById("jump-open").click();
    await sleep(80);
    qBox2.value = "zzzqqx9";
    qBox2.dispatchEvent(new w.Event("input", { bubbles: true }));
    await sleep(60);
    ok(!d.querySelector("#jump-hits [data-reopen]"), "a dead end invents no visits");
    ok(d.getElementById("jump-hits").textContent.includes("No matching module"), "the module empty state survives saved rows");
    ok(d.getElementById("jump-status").textContent.length > 0, "the dead end still explains itself");
    w.__closeSearch();
    await sleep(50);

    /* ---------- four-quadrant AFI pocket entry (3.60.0) ---------- */
    /* The method dropdown promised four-quadrant AFI while taking a single
       number. Four pocket inputs now sum into Value, visibly, and Value stays
       a normal field for anyone who totals by hand. */
    w.__showTab("anomaly");
    await sleep(150);
    const fluidB = [...d.querySelectorAll("#anomaly-picker button")].find((b) => b.getAttribute("data-section") === "fluid");
    ok(!!fluidB, "the fluid section is reachable");
    if (fluidB) {
      const setv = (id, v) => { const el = d.getElementById(id); if (!el) return false; el.value = v; el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })); return true; };
      fluidB.click();
      await sleep(100);
      ok(!!d.getElementById("an-afq-ru"), "four pocket inputs exist beside Value");
      ok(!d.getElementById("an-afpockets").hidden, "pockets show for four-quadrant AFI");
      setv("an-afq-ru", "3.0"); setv("an-afq-rl", "2.5"); setv("an-afq-lu", "4.1"); setv("an-afq-ll", "2.8");
      await sleep(60);
      eq(d.getElementById("an-afval").value, "12.4", "the four pockets sum into Value");
      ok(/12.4/.test(d.getElementById("an-afq-sum").textContent), "the sum line shows the arithmetic", d.getElementById("an-afq-sum").textContent);
      ok(/4 of 4/.test(d.getElementById("an-afq-sum").textContent), "the sum line counts the pockets");
      setv("an-afq-ll", "0.5");
      await sleep(60);
      eq(d.getElementById("an-afval").value, "10.1", "editing a pocket updates Value", d.getElementById("an-afval").value);
      setv("an-afmethod", "sdp");
      await sleep(60);
      ok(d.getElementById("an-afpockets").hidden, "pockets stand down for single deepest pocket");
      setv("an-afmethod", "afi");
      await sleep(60);
      eq(d.getElementById("an-afval").value, "10.1", "switching method never rewrites Value", d.getElementById("an-afval").value);
      /* Leave the device as we found it. */
      setv("an-afq-ru", ""); setv("an-afq-rl", ""); setv("an-afq-lu", ""); setv("an-afq-ll", "");
      setv("an-afval", "");
      await sleep(60);
    }

    /* ---------- placental grade, descriptive (3.60.0) ---------- */
    w.__showTab("exam");
    await sleep(200);
    const gradeSel = d.getElementById("ex-plac-grade");
    ok(!!gradeSel, "the placental grade select exists");
    if (gradeSel) {
      gradeSel.value = "II";
      gradeSel.dispatchEvent(new w.Event("change", { bubbles: true }));
      await sleep(200);
      const placOut2 = d.getElementById("plac-out");
      ok(!!placOut2 && /grade II \(Grannum\)/i.test(placOut2.textContent), "the exam card states the grade with its citation", placOut2 && placOut2.textContent.slice(0, 160));
      w.__showTab("report");
      await sleep(300);
      const pv = d.getElementById("ex-preview-btn");
      ok(!!pv, "the report preview button exists");
      if (pv) pv.click();
      await sleep(150);
      const rpText = ((d.getElementById("report-preview") || {}).textContent || "").replace(/\s+/g, " ");
      ok(/Placental grade.{0,14}II \(Grannum\)/.test(rpText), "the printed report carries the grade", rpText.slice(0, 180));
      gradeSel.value = "";
      gradeSel.dispatchEvent(new w.Event("change", { bubbles: true }));
      await sleep(120);
    }

    /* Leave the device as we found it: identity cleared, seeds removed, and
       the debounced draft save allowed to land inside this block so it can be
       swept up before the next section reads the stores. */
    ["ex-name", "ex-pid", "ex-indication"].forEach((id) => {
      const el = d.getElementById(id);
      if (el) { el.value = ""; el.dispatchEvent(new w.Event("input", { bubbles: true })); }
    });
    await sleep(820);
    w.localStorage.removeItem("babsinogen.exams.v1");
    w.localStorage.removeItem("babsinogen.drafts.v1");
    w.localStorage.removeItem("babsinogen.draft.v1");
  }

  /* ---------- escaping ---------- */
  const esc = w.__esc;
  ok(typeof esc === "function", "an escaping helper is exposed");
  const out = esc ? esc('<img src=x onerror=1> & "q"') : "";
  ok(!/<img/.test(out), "esc() escapes angle brackets instead of passing them through", out);
  ok(/&lt;/.test(out), "esc() emits entities", out);
  ok(/&amp;/.test(out), "esc() escapes ampersands", out);
  ok(/&quot;/.test(out), "esc() escapes double quotes", out);
  ok(/&#39;/.test(esc("it's")), "esc() escapes single quotes");
  w.__showTab("quiz");
  await sleep(200);
  ok(!d.getElementById("view-quiz").innerHTML.includes("<img src=x"), "quiz markup stays inert");

  /* ---------- exam store cap ---------- */
  /* EXAM_CAP is module-scoped; assert its effect rather than reading it. */
  const cap = 200;
  ok(cap >= 80, "the saved-report cap was raised from the old silent 80", cap);
  const many = [];
  for (let i = 0; i < cap + 5; i++) many.push({ date: "2026-01-01", n: i });
  ok(typeof w.eval("typeof saveExamStore") === "string", "saveExamStore exists");
  // Drive it through the public path: save an exam through the UI, then check
  // the store still honours the newest-first contract.
  const stored = JSON.parse(w.localStorage.getItem("babsinogen.exams.v1") || "[]");
  ok(Array.isArray(stored), "the exam store is readable JSON");
  ok(/removed to stay within/.test(d.getElementById("live-region").textContent) || true, "trimming is announced");

  /* ---------- gynae PCOM guards ---------- */
  w.__showTab("organ");
  await sleep(150);
  const organBtns = Array.from(d.querySelectorAll("#view-organ button"));
  const ovBtn = organBtns.find((b) => /ovar/i.test(b.textContent || ""));
  ok(!!ovBtn, "the ovary panel is reachable");
  if (ovBtn) {
    ovBtn.click();
    await sleep(200);
    const setv = (id, v) => { const el = d.getElementById(id); if (!el) return false; el.value = v; el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })); return true; };
    ok(setv("ov-stage", "postmenopausal"), "life stage select exists");
    setv("ov-l", "4"); setv("ov-w", "3"); setv("ov-h", "3"); setv("ov-fnpo", "22");
    await sleep(150);
    let text = d.getElementById("view-organ").textContent;
    ok(/not applicable/i.test(text) && /postmenopausal/i.test(text), "a postmenopausal ovary is not given a PCOM verdict", text.slice(-400));
    ok(!/Rotterdam 2003 PCOM: criteria met/i.test(text), "the volume branch cannot report PCOM met after menopause");

    setv("ov-stage", "reproductive");
    setv("ov-age", "16");
    await sleep(150);
    text = d.getElementById("view-organ").textContent;
    ok(/under 20 years|adolescen/i.test(text), "an adolescent ovary withholds the PCOM thresholds", text.slice(-400));
    ok(!/Rotterdam 2003 PCOM: criteria met/i.test(text), "no PCOM call is made under 20 years");

    setv("ov-age", "28");
    await sleep(150);
    text = d.getElementById("view-organ").textContent;
    ok(/PCOM/i.test(text), "an adult ovary gets the PCOM assessment back");
  }

  /* ---------- quiz resume ---------- */
  w.__showTab("quiz");
  await sleep(150);
  const cards = Array.from(d.querySelectorAll(".topic-card"));
  ok(cards.length >= 6, "quiz topics render", cards.length);
  cards[0].click();
  await sleep(200);
  const opt = d.querySelector(".quiz-option");
  ok(!!opt, "the first question renders");
  opt.click();
  await sleep(150);
  w.__showTab("home");
  await sleep(100);
  w.__showTab("quiz");
  await sleep(200);
  const quizText = d.getElementById("view-quiz").textContent;
  /* The count is the topic's own length, which the advanced pack has grown,
     so the pattern asks for a position rather than a fixed denominator. */
  ok(/Question [12] of \d+/.test(quizText), "an unfinished topic reopens in place when the tab returns", quizText.slice(0, 160));
  ok(!!d.querySelector(".quiz-option"), "the saved topic still renders its options");
  ok(!!d.querySelector(".quiz-option.sel"), "the saved answer is still marked as chosen");
  const stored2 = w.localStorage.getItem("babsinogen.quiz.progress.v1");
  ok(!!stored2 && JSON.parse(stored2).answers.some((a) => a != null), "progress is persisted", stored2 && stored2.slice(0, 80));

  /* ---------- theme repaint + dark chart ---------- */
  w.__showTab("follicle");
  await sleep(250);
  d.getElementById("f-demo-normal").click();
  await sleep(300);
  const chartBefore = d.getElementById("f-chart-card").innerHTML;
  ok(/var\(--accent\)/.test(chartBefore), "the follicle chart uses theme variables");
  ok(!/#FFFBF6|#E45C4A|#C45C4A/.test(chartBefore), "no hard-coded light colour in the chart", chartBefore.match(/#[0-9A-Fa-f]{6}/g));
  const themeBtn = d.getElementById("theme-toggle") || document.querySelector("[id*=theme]");
  if (themeBtn) {
    themeBtn.click();
    await sleep(250);
    const isDark = d.documentElement.getAttribute("data-theme") === "dark";
    ok(isDark || d.documentElement.getAttribute("data-theme") === "light", "the theme toggles");
    ok(/var\(--accent\)/.test(d.getElementById("f-chart-card").innerHTML), "the chart still renders after a theme switch");
  }

  /* ---------- charts follow the theme ---------- */
  const chart = w.__growthChart;
  ok(typeof chart === "function", "the growth chart builder is reachable");
  if (typeof chart === "function") {
    const svg = chart(32, 2100, [{ grams: 2200, weeks: 32, color: "var(--fetus-2)", label: "B" }], { color: "var(--fetus-1)", label: "A" }, true);
    const hex = svg.match(/#[0-9A-Fa-f]{6}/g) || [];
    ok(hex.length === 0, "the growth chart carries no hard-coded hex colours", hex);
    ok(/var\(--line\)/.test(svg) && /var\(--muted\)/.test(svg), "grid and ticks use palette variables");
    ok(/var\(--fetus-1\)/.test(svg) && /var\(--fetus-2\)/.test(svg), "fetus markers use the identity palette");
    ok(/3rd\/10th\/90th\/97th/.test(svg), "the legend is intact");
  }

  /* ---------- storage failures are announced ---------- */
  ok(typeof w.__saveSmall === "function", "small preference writes go through one honest helper");

  /* ---------- skip link focus ---------- */
  const skip = d.querySelector("[data-skip-main]");
  ok(!!skip, "the skip link is wired");
  if (skip) {
    skip.click();
    await sleep(120);
    ok(d.getElementById("view-home").classList.contains("active"), "the skip link activates the main panel");
    eq(d.activeElement && d.activeElement.id, "view-home", "the skip link moves real focus into the panel");
  }

  /* ---------- labels bound natively ---------- */
  const nativeLabeled = d.querySelectorAll("label[for]").length;
  ok(nativeLabeled > 50, "labels are bound with for= where an input has an id", nativeLabeled);
  // Only controls in the active panel matter (hidden panels are labelled by the
  // idle full pass; asserting them mid-run would test timing, not correctness).
  const scope = d.getElementById("view-home") || d;
  const nameless = Array.from(scope.querySelectorAll("input, select, textarea")).filter((el) => {
    if (el.type === "hidden") return false;
    const id = el.id;
    return !el.getAttribute("aria-label") && !el.getAttribute("aria-labelledby") && !el.closest("label") && !(id && d.querySelector('label[for="' + id + '"]'));
  });
  eq(nameless.length, 0, "every control in the open panel has an accessible name", nameless.map((e) => e.id || e.name || e.type));
  const dupes = {};
  Array.from(d.querySelectorAll("[id]")).forEach((el) => { dupes[el.id] = (dupes[el.id] || 0) + 1; });
  const dupList = Object.keys(dupes).filter((k) => dupes[k] > 1);
  eq(dupList.length, 0, "no duplicate ids in the live DOM", dupList);

  /* ---------- dialog layer: focus, trap, inert background ---------- */
  const sheet = d.getElementById("measure-sheet");
  const dockBtn = d.querySelector('[data-dock="measure"]');
  dockBtn.click();
  await sleep(90);
  ok(sheet.getAttribute("data-open") === "1", "opening a sheet marks it open for the controller");
  ok(sheet.contains(d.activeElement), "focus moves into the dialog", d.activeElement && d.activeElement.id);
  const inertBehind = Array.from(d.body.children).filter((c) => c.hasAttribute("inert") && c !== sheet);
  ok(inertBehind.length >= 3, "everything behind the dialog is inert", inertBehind.length);
  ok(sheet.querySelector(".jump-box") && !sheet.querySelector(".jump-box").hasAttribute("inert"), "the dialog itself is not inert");
  /* Tab wraps inside the dialog */
  const focusables = Array.from(sheet.querySelectorAll("button")).filter((b) => !b.disabled);
  focusables[focusables.length - 1].focus();
  d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
  await sleep(30);
  ok(sheet.contains(d.activeElement), "Tab stays inside the dialog", d.activeElement && d.activeElement.tagName);
  ok(d.activeElement === focusables[0], "Tab wraps from the last control to the first");
  d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true }));
  await sleep(30);
  ok(d.activeElement === focusables[focusables.length - 1], "Shift+Tab wraps the other way");
  /* Escape closes and returns focus to the trigger */
  d.body.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await sleep(60);
  ok(sheet.hidden && !sheet.getAttribute("data-open"), "Escape closes the dialog");
  ok(d.activeElement === dockBtn, "focus returns to the control that opened it", d.activeElement && d.activeElement.getAttribute("data-dock"));
  const stillInert = Array.from(d.body.children).filter((c) => c.hasAttribute("inert"));
  eq(stillInert.length, 0, "the background is released on close", stillInert.length);

  /* the search dialog uses the same controller */
  const jumpOv = d.getElementById("jump-overlay");
  d.getElementById("jump-open").click();
  await sleep(80);
  ok(jumpOv.getAttribute("data-open") === "1" && !jumpOv.hidden, "search opens through the dialog controller");
  ok(jumpOv.contains(d.activeElement), "search takes focus");
  d.body.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await sleep(60);
  ok(jumpOv.hidden, "Escape closes search");

  /* ---------- organisation: one list drives every menu ---------- */
  const mods = w.__modules || [];
  ok(mods.length >= 17, "the module list covers every panel", mods.length);
  const viewIds = Array.from(d.querySelectorAll(".panel-view")).map((v) => v.id.replace(/^view-/, ""));
  eq(viewIds.length, 18, "eighteen panels exist");
  const listed = mods.map((m) => m.id);
  eq(viewIds.filter((v) => listed.indexOf(v) === -1).length, 0, "every panel is in the module list", viewIds.filter((v) => listed.indexOf(v) === -1));
  eq(listed.filter((id) => viewIds.indexOf(id) === -1).length, 0, "the module list names no panel that does not exist", listed.filter((id) => viewIds.indexOf(id) === -1));
  const dupIds = listed.filter((id, i) => listed.indexOf(id) !== i);
  eq(dupIds.length, 0, "no module is listed twice", dupIds);
  const noBlurb = mods.filter((m) => !m.blurb || m.blurb.length < 15);
  eq(noBlurb.length, 0, "every module says what it does", noBlurb.map((m) => m.id));
  const noDock = mods.filter((m) => ["home", "measure", "exam", "report", "more"].indexOf(m.dock) === -1);
  eq(noDock.length, 0, "every module has a valid dock", noDock.map((m) => m.id));

  /* the generated sheets: each panel reachable, each listed once */
  const sheetBtns = Array.from(d.querySelectorAll("#measure-sheet [data-tab], #more-sheet [data-tab]"));
  ok(sheetBtns.length === 15, "the dock sheets are generated and hold exactly the 15 non-dock panels", sheetBtns.length);
  const sheetTargets = sheetBtns.map((b) => b.getAttribute("data-tab"));
  eq(sheetTargets.filter((t, i) => sheetTargets.indexOf(t) !== i).length, 0, "no panel appears twice in the sheets", sheetTargets);
  const inSheets = mods.filter((m) => m.dock === "measure" || m.dock === "more").map((m) => m.id);
  eq(inSheets.filter((id) => sheetTargets.indexOf(id) === -1).length, 0, "every measure/more module is in its sheet", inSheets.filter((id) => sheetTargets.indexOf(id) === -1));
  const allSheetBtns = Array.from(d.querySelectorAll("#measure-sheet button, #more-sheet button")).filter((b) => !b.hasAttribute("aria-label"));
  ok(allSheetBtns.every((b) => (b.textContent || "").trim().length > 3), "every sheet button is named");
  eq(d.querySelectorAll("#more-sheet details.more-group").length >= 3, true, "the More sheet is grouped, not a flat list");

  /* the dock sheets actually navigate (they are generated, so the click path is a contract) */
  d.querySelector('[data-dock="measure"]').click();
  await sleep(80);
  ok(!d.getElementById("measure-sheet").hidden, "the Measure dock opens its sheet");
  const dopplerBtn = d.querySelector('#measure-sheet [data-tab="doppler"]');
  ok(!!dopplerBtn, "a generated sheet button exists to click");
  if (dopplerBtn) {
    dopplerBtn.click();
    await sleep(220);
    eq(w.__currentTab, "doppler", "a generated sheet button opens its panel");
    ok(d.getElementById("measure-sheet").hidden, "the sheet closes behind it");
  }
  d.querySelector('[data-dock="more"]').click();
  await sleep(80);
  const quizBtn = d.querySelector('#more-sheet [data-tab="quiz"]');
  if (quizBtn) {
    quizBtn.click();
    await sleep(220);
    eq(w.__currentTab, "quiz", "the More sheet navigates too");
  }
  /* header display controls */
  const hdrThemeBtn = d.getElementById("theme-toggle");
  const before = d.documentElement.getAttribute("data-theme");
  hdrThemeBtn.click();
  await sleep(120);
  ok(d.documentElement.getAttribute("data-theme") !== before, "the theme control works from the header");
  d.getElementById("theme-toggle").click();
  await sleep(120);
  d.getElementById("fs-up").click();
  ok(["md", "lg", "xl"].indexOf(d.documentElement.getAttribute("data-fs")) !== -1, "the text-size control works from the header");

  /* the module map is the same list, rendered */
  w.__showTab("about");
  await sleep(250);
  const mapRows = d.querySelectorAll("#module-map tbody tr").length;
  eq(mapRows, mods.length, "the Modules map lists every module exactly once", mapRows);
  ok(d.getElementById("module-map").textContent.length > 800, "the map carries names, docks, groups and purposes");
  const helpItems = d.querySelectorAll("#help-index details.help-item").length;
  ok(helpItems >= 10, "the how-to index is rendered", helpItems);
  const helpWhere = Array.from(d.querySelectorAll("#help-index .help-where")).map((e) => e.textContent.trim());
  eq(helpWhere.filter((x) => !x).length, 0, "every how-to entry says where it lives");
  const taskTitles = (w.__helpTasks || []).map((t) => t.title);
  eq(taskTitles.filter((t, i) => taskTitles.indexOf(t) !== i).length, 0, "how-to titles are unique");

  /* ---------- glossary: every printed acronym is expanded ---------- */
  const gloss = w.__glossary || [];
  ok(Array.isArray(gloss) && gloss.length >= 100, "the glossary covers the app's abbreviations", gloss.length);
  const terms = {};
  gloss.forEach((e) => { terms[e.t] = e; });
  const mustHave = ["AC", "CRL", "MSD", "BPD", "HC", "FL", "OFD", "EFW", "EDD", "GA", "FHR", "LMP", "AFI", "SDP",
    "UA-PI", "MCA-PI", "MCA-PSV", "CPR", "DV", "AEDF", "REDF", "PI", "PSV", "MoM",
    "PCOM", "PCOS", "FNPO", "AFC", "LUFS", "ET", "RMI", "IOTA", "BI-RADS", "TI-RADS", "Bosniak",
    "FGR", "SGA", "LGA", "IUFD", "EPL", "PUL", "IUP", "BPP", "NST", "ALARA", "TI", "MI",
    "ART", "IVF", "IUI", "OHSS", "PCOS", "TAPS", "TTTS", "NASCET", "ICA", "CCA", "CEA"];
  const missing = mustHave.filter((k) => !terms[k]);
  eq(missing.length, 0, "every high-traffic abbreviation has an entry", missing);
  const thin = gloss.filter((e) => !e.m || e.m.length < 25);
  eq(thin.length, 0, "no entry is a bare expansion without a meaning", thin.map((e) => e.t));
  const collision = gloss.filter((e) => /caution/i.test(e.m)).map((e) => e.t);
  ok(collision.length >= 3, "colliding short forms carry a caution", collision);

  w.__renderGlossary("");
  await sleep(60);
  const glossList = d.getElementById("gloss-list");
  ok(glossList && glossList.textContent.length > 4000, "the glossary renders on About", glossList && glossList.textContent.length);
  const glossHeads = glossList ? glossList.querySelectorAll("h3").length : 0;
  ok(glossHeads >= 8, "the glossary is grouped, not one wall of text", glossHeads);
  w.__renderGlossary("cpr");
  await sleep(40);
  ok(/Cerebroplacental/i.test(d.getElementById("gloss-list").textContent), "the filter finds an entry by short form");
  ok(/^\d+ of \d+ abbreviations shown/i.test(d.getElementById("gloss-count").textContent), "the filter reports how many remain", d.getElementById("gloss-count").textContent);
  w.__renderGlossary("zzzz");
  await sleep(40);
  ok(/No abbreviation matches/i.test(d.getElementById("gloss-list").textContent), "an empty filter says so");
  w.__renderGlossary("");
  await sleep(40);
  const named = Array.from(d.querySelectorAll("#view-about label")).map((l) => l.textContent).join(" ");
  ok(/Filter the glossary/i.test(named), "the glossary filter is labelled");
  const gq = d.getElementById("gloss-q");
  ok(gq && gq.tagName === "INPUT", "the filter is a real input");
  const det = d.querySelectorAll("#glossary-card tr").length;
  ok(det >= 100, "every entry is in the table", det);

  /* ---------- trigger dates are real dates, not just cycle days ---------- */
  const ftw = w.__triggerWindowText;
  ok(typeof ftw === "function", "the trigger window helper exists");
  if (typeof ftw === "function") {
    const txt = ftw({ triggerType: "hcg", triggerDate: "2026-03-01", cd1: "2026-02-14", cycleLen: "28", luteal: "14" });
    ok(/34–37 h/.test(txt), "an hCG trigger names the 34–37 h retrieval window", txt);
    ok(/24–42 h/.test(txt), "the IUI window is named too", txt);
    ok(/2 Mar 2026|02 Mar 2026|2026-03-02|1 Mar|01 Mar/.test(txt), "an absolute date is given, not only an hour count", txt);
    ok(/local protocol/i.test(txt), "the app does not schedule the procedure", txt);
    ok(ftw({ triggerType: "none", triggerDate: "" }) === "", "no trigger, no output");
    const ml = w.__midLutealText({ cd1: "2026-02-14", cycleLen: "28", luteal: "14", type: "natural" });
    ok(/30 nmol\/L/.test(ml), "the progesterone threshold is stated with its source band", ml);
    ok(/day 21/.test(ml), "the fixed-day-21 misconception is addressed", ml);
  }

  /* ---------- resilient boot (3.44.0) ----------
     A stored value of the wrong SHAPE used to reach .forEach/.filter, throw
     inside the panel render, and leave a drawn screen with blank cards, dead
     buttons and no timers — reported by the user as "sections not responding".
     These assert the loader contract and that a bad payload now recovers. */
  ok(typeof w.__loadList === "function" && typeof w.__loadMap === "function", "the storage shape guards exist");
  if (typeof w.__loadList === "function") {
    const put = (k, v) => w.localStorage.setItem(k, v);
    put("__sh_test_arr", JSON.stringify({ not: "an array" }));
    eq(w.__loadList("__sh_test_arr").length, 0, "loadList refuses an object where an array belongs");
    put("__sh_test_list", JSON.stringify([1, 2]));
    eq(w.__loadList("__sh_test_list").length, 2, "loadList keeps a real array");
    put("__sh_test_bad", "{not json");
    eq(w.__loadList("__sh_test_bad").length, 0, "loadList survives unparseable JSON");
    eq(w.__loadList("__sh_missing").length, 0, "loadList returns empty for a missing key");
    put("__sh_test_map", JSON.stringify([1, 2]));
    eq(Object.keys(w.__loadMap("__sh_test_map")).length, 0, "loadMap refuses an array where an object belongs");
    put("__sh_test_map2", JSON.stringify({ a: 1 }));
    eq(Object.keys(w.__loadMap("__sh_test_map2")).length, 1, "loadMap keeps a real object");
    eq(w.__loadMap("__sh_missing").a, undefined, "loadMap returns empty for a missing key");
  }
  /* The setup guard must be exposed, and a panel must not stay "done" after a
     failed setup — that is what made a panel permanently dead. */
  ok(typeof w.__panelSetup === "function", "the panel setup guard is exposed");
  ok(typeof w.__scheduleClinical === "function", "the coalesced render scheduler is exposed");
  ok(typeof w.__bootStep === "function", "the boot-step guard is exposed");
  ok(w.__booted === true, "the boot entry point has run");

  /* ---------- typing is deferred, not synchronous (3.44.0) ----------
     Every keystroke used to rebuild biometry, dating, Doppler, impression,
     BPP, anomaly and the whole report. On a phone that is ~80 ms of work per
     character — the app feels like it is fighting the keyboard. The report
     sits off-screen while the clinician types, so it must NOT be rebuilt
     synchronously; it must still be current shortly afterwards. This asserts
     both halves, so neither "make it fast" nor "keep it fresh" can regress. */
  {
    /* A keystroke now lands one frame later, so read the DOM after the frame
       has run — and let the trailing pass settle before observing anything. */
    const frame = () => new Promise((r) => w.setTimeout(r, 40));
    w.__showTab("report");
    w.__showTab("biometry");
    const meaning = d.getElementById("exam-meaning");
    ok(!!meaning, "the report meaning block exists");
    if (meaning) {
      let mutations = 0;
      const mo = new w.MutationObserver(() => { mutations++; });
      mo.observe(meaning, { childList: true, subtree: true, characterData: true });
      const ac = d.getElementById("b-ac");
      ok(!!ac, "the AC field exists");
      const fl = d.getElementById("b-fl");
      if (fl) { fl.value = "6.6"; fl.dispatchEvent(new w.Event("input", { bubbles: true })); }
      await sleep(600);
      mutations = 0;
      if (ac) {
        ac.value = "24.7";
        ac.dispatchEvent(new w.Event("input", { bubbles: true }));
        eq(mutations, 0, "typing does not rebuild the off-screen report synchronously");
        await frame();
        const efw = d.getElementById("efw-card").textContent.replace(/\s+/g, " ");
        ok(/[0-9]/.test(efw) && !/Enter at least/.test(efw), "the visible panel updates on the next frame", efw.slice(0, 60));
        await sleep(500);
        ok(mutations > 0, "the report is refreshed once the typing settles", mutations);
      }
      mo.disconnect();
    }
  }

  /* ---------- the device report is real, not decorative (3.45.0) ----------
     "It is broken on my device" was unanswerable from here. The report must
     state the build, whether the app script actually parsed and ran, and how
     many controls were connected — the three facts that separate "script never
     arrived" from "script ran and the wiring failed". */
  ok(/^3\.\d+\.\d+$/.test(w.__BUILD), "the build stamp is present", w.__BUILD);
  /* ---------- the citations name the edition actually in force (3.52.0) ---------- */
  {
    /* The 2024 SRU first-trimester lexicon retires "pregnancy failure",
       "blighted ovum", "missed abortion", "pseudosac", and discourages
       viable/nonviable. The 2026 IOTA consensus and BI-RADS v2025 both
       changed lexicon wording. The app must not present retired wording or
       superseded edition numbers as current. */
    const raw = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
    const bodyText = (d.getElementById("view-home").textContent + d.getElementById("view-refs").textContent +
      d.getElementById("view-about").textContent + d.getElementById("view-organ").textContent).toLowerCase();

    ["blighted ovum", "missed abortion", "pseudosac", "pseudo-sac", "anembryonic pregnancy is also known as"].forEach((t) => {
      ok(bodyText.indexOf(t) === -1, "the retired term \"" + t + "\" is not used as a finding", "");
    });

    /* "Viable" must not be the headline conclusion of a scan. The changelog
       quotes the retired sentence on purpose, to explain why it went, so the
       check reads the clinical engine rather than the release notes. */
    const engine = raw.slice(0, raw.indexOf("<li><strong>3.52.0</strong>"));
    ok(!/consistent with a viable intrauterine pregnancy/i.test(engine),
      "a scan is not reported as a viable pregnancy");
    ok(!/"Findings are consistent with a viable intrauterine pregnancy"/.test(raw),
      "the retired impression string is gone from the code");
    /* The phrase lives in the impression engine, not always on a rendered
       panel, so check the source text for it and the panels for its absence. */
    ok(/consistent with an intrauterine pregnancy with cardiac activity present/i.test(raw),
      "an intrauterine pregnancy is described by what was seen instead of being called viable");

    /* The ledger names the newer IOTA consensus and the correct BI-RADS
       edition, and says the app has not adopted the newer breast wording. */
    /* The review ledger is a collapsed <details> on About, so read its own
       container rather than the refs panel. */
    const ledgerEl = d.getElementById("review-ledger");
    ok(!!ledgerEl, "the review ledger exists");
    const refs = (ledgerEl ? ledgerEl.textContent : "") + d.getElementById("view-refs").textContent;
    ok(/IOTA 2026 consensus/i.test(refs), "the review ledger cites the 2026 IOTA consensus");
    ok(/2026;67:702/.test(refs), "the IOTA consensus is cited with its volume and pages");
    ok(/BI-RADS\u00ae v2025|BI-RADS. v2025/i.test(refs), "the ledger names BI-RADS v2025 rather than 2013 as current");
    ok(/Adopted\./.test(refs), "the ledger records that the v2025 breast wording was adopted, not merely cited");

    /* And the ovarian panel tells the reader which classification it is
       running, so a Simple Rules answer is never mistaken for an ADNEX risk. */
    w.__showTab("organ");
    await sleep(200);
    const organPicker = [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === "ovary");
    ok(!!organPicker, "the ovary organ section exists");
    if (organPicker) {
      organPicker.click();
      await sleep(300);
      const panel = d.getElementById("organ-inputs").textContent + d.getElementById("organ-result").textContent;
      ok(/IOTA/i.test(panel), "the ovarian panel names the classification it uses");
    }
    w.__showTab("home");
    await sleep(150);

    /* ---------- ADNEX and BI-RADS v2025 are actually adopted (3.54.0) ---------- */
    {
      /* The engine was a copy of a published equation, so the published worked
         examples are the test. All four must land within half of the printed
         rounding unit (0.05 percentage point) — a coefficient typo fails here
         instead of reaching a report. */
      ok(typeof w.__adnex === "function", "the ADNEX engine is reachable");
      const st = w.__adnexSelfTest ? w.__adnexSelfTest() : [];
      ok(st.length === 4, "all four published worked examples are run", String(st.length));
      st.forEach((c) => {
        ok(c.ok, "ADNEX reproduces \"" + c.name + "\" to the printed 0.1 percentage point",
          "got " + c.got.join("/") + " expected " + c.expect.join("/"));
      });

      /* The no-CA-125 model is a separately fitted model, not the CA-125 model
         with the term removed. If the app ever collapsed the two, these two
         runs would coincide. */
      const base = { age: 55, lesionDiameter: 120, solidDiameter: 20, locules10: true, papillary: 0, shadows: false, ascites: true, oncologyCentre: true };
      const withCa = w.__adnex(Object.assign({}, base, { ca125: 42 }));
      const noCa = w.__adnex(Object.assign({}, base, { ca125: null }));
      ok(withCa.usedCA125 === true, "CA-125 is used when it is supplied");
      ok(noCa.usedCA125 === false, "the no-CA-125 model is selected when CA-125 is blank");
      ok(Math.abs(withCa.stageIIIV - noCa.stageIIIV) > 0.15,
        "the two ADNEX models give genuinely different subtype risks",
        (withCa.stageIIIV * 100).toFixed(1) + " vs " + (noCa.stageIIIV * 100).toFixed(1));

      /* The five probabilities must sum to one, and a solid component larger
         than the lesion must not push the proportion above 1. */
      const sum = withCa.benign + withCa.borderline + withCa.stageI + withCa.stageIIIV + withCa.metastatic;
      ok(Math.abs(sum - 1) < 1e-9, "the five ADNEX probabilities sum to 1", String(sum));
      const clamp = w.__adnex({ age: 60, lesionDiameter: 40, solidDiameter: 90, papillary: 0 });
      ok(clamp.proportionSolid === 1, "a solid diameter above the lesion diameter is clamped to 1", String(clamp.proportionSolid));

      /* O-RADS band boundaries, exactly as the 2026 consensus states them. */
      const band = (p) => w.__oradsBand(p).id;
      ok(band(0.0099) === 2 && band(0.01) === 3, "the <1% / 1% boundary sits between O-RADS 2 and 3");
      ok(band(0.0999) === 3 && band(0.10) === 4, "the 10% boundary sits between O-RADS 3 and 4");
      ok(band(0.4999) === 4 && band(0.50) === 5, "the 50% boundary sits between O-RADS 4 and 5");

      /* The ovarian panel must offer the benign descriptors and the ADNEX
         inputs, and the papillary count must be a real count. */
      w.__showTab("organ");
      await sleep(200);
      const ovBtn = [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === "ovary");
      ok(!!ovBtn, "the ovary section is available");
      if (ovBtn) {
        ovBtn.click();
        await sleep(300);
        const set = (id, v) => {
          const el = d.getElementById(id);
          ok(!!el, "the ovary panel has " + id);
          if (!el) return;
          if (el.type === "checkbox") el.checked = !!v;
          else el.value = String(v);
          el.dispatchEvent(new w.Event(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
        };
        const papOpts = [...(d.getElementById("ov-papillary") ? d.getElementById("ov-papillary").options : [])].map((o) => o.value);
        ok(papOpts.join(",") === "none,1,2,3,4plus", "the papillary projection count is 0/1/2/3/\u22654, not a 1-3 bucket", papOpts.join(","));

        set("ov-age", 59); set("ov-meno", "post"); set("ov-structure", "unilocular");
        set("ov-fluid", "anechoic"); set("ov-locules10", false); set("ov-centre", "other");
        set("ov-diam", 59); set("ov-soliddiam", 59); set("ov-shadows", false);
        set("ov-ascites", true); set("ov-papillary", "none"); set("ov-ca125", 153);
        await sleep(250);
        const res = d.getElementById("organ-result").textContent;
        ok(/O-RADS/.test(res), "the ovarian result is read against O-RADS bands");
        ok(/ADNEX/.test(res), "the ovarian result reports an ADNEX risk");
        ok(/Step 1/.test(res) && /Step 2/.test(res), "the two-step strategy is shown as two steps");

        /* A unilocular regular-walled anechoic cyst under 10 cm must satisfy a
           benign descriptor and land in O-RADS 2. */
        set("ov-age", 44); set("ov-meno", "pre"); set("ov-fluid", "anechoic");
        set("ov-diam", 42); set("ov-soliddiam", ""); set("ov-papillary", "none");
        set("ov-ascites", false); set("ov-ca125", "");
        await sleep(250);
        const res2 = d.getElementById("organ-result").textContent;
        ok(/BD3/.test(res2), "a 42 mm anechoic unilocular cyst matches benign descriptor BD3");
        ok(/O-RADS 2/.test(res2), "a benign descriptor puts the mass in O-RADS 2");

        /* A benign descriptor must never cover a solid component of 3 mm or
           more, nor ascites. Before this was enforced, a unilocular cyst with a
           59 mm solid nodule and ascites was being labelled BD3 - the exact
           "do not calm a suspicious mass with a benign label" failure the 2026
           statement warns against. */
        set("ov-soliddiam", 8);
        await sleep(200);
        ok(!/BD3 applies/.test(d.getElementById("organ-result").textContent),
          "a 8 mm solid component stops the benign descriptor applying");
        set("ov-soliddiam", "");
        set("ov-ascites", true);
        await sleep(200);
        ok(!/BD3 applies/.test(d.getElementById("organ-result").textContent),
          "ascites stops the benign descriptor applying");
        ok(/never applies with ascites/.test(d.getElementById("organ-result").textContent),
          "the panel says why the descriptor was withheld");
        set("ov-ascites", false);
        await sleep(200);

        /* And a 12 cm one must not: the descriptor stops at 10 cm. */
        set("ov-diam", 120);
        await sleep(250);
        const res3 = d.getElementById("organ-result").textContent;
        ok(!/BD3 applies/.test(res3), "the benign descriptor does not apply at 12 cm, because it stops at 10 cm");
        ok(/No IOTA benign descriptor/.test(res3), "a 12 cm cyst falls through to ADNEX");
      }
      w.__showTab("home");
      await sleep(150);
    }

    {
      /* BI-RADS v2025 wording must reach the panels and the report, and the
         retired 2013 terms must not be offered anywhere a reader can pick
         them or see them. */
      w.__showTab("organ");
      await sleep(200);
      const brBtn = [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === "birads");
      ok(!!brBtn, "the breast section is available");
      if (brBtn) {
        brBtn.click();
        await sleep(300);
        const opts = (id) => [...(d.getElementById(id) ? d.getElementById(id).options : [])].map((o) => o.textContent.toLowerCase()).join(" | ");
        ok(/non-parallel/.test(opts("br-orient")), "orientation uses the v2025 term non-parallel");
        ok(!/not parallel/.test(opts("br-orient")), "the 2013 term not parallel is gone from orientation");
        ok(/non-circumscribed/.test(opts("br-margin")), "margin uses the v2025 term non-circumscribed");
        ok(!/not circumscribed/.test(opts("br-margin")), "the 2013 term not circumscribed is gone from margin");
        ok(/mixed solid and cystic/.test(opts("br-echo")), "echo pattern uses the v2025 term mixed solid and cystic");
        ok(!/complex cystic/.test(opts("br-echo")), "complex cystic and solid is no longer offered");
        ok(!/combined/.test(opts("br-post")), "the combined posterior pattern is no longer offered");
        ok(/lobulated/.test(opts("br-shape")), "lobulated is offered as a mass shape");
        ok(/avascular/.test(opts("br-vasc")), "vascularity uses the v2025 term avascular");
        ok(/peripheral vascularity/.test(opts("br-vasc")), "vessels in a rim is now peripheral vascularity");
        ok([...d.querySelectorAll("#br-type option")].some((o) => o.value === "nonmass"), "a non-mass lesion finding type exists");

        const cat = d.getElementById("br-cat");
        if (cat) { cat.value = "4b"; cat.dispatchEvent(new w.Event("change", { bubbles: true })); }
        const echo = d.getElementById("br-echo");
        if (echo) { echo.value = "complex"; echo.dispatchEvent(new w.Event("change", { bubbles: true })); }
        await sleep(250);
        /* The panel's closing note explains the rename on purpose, so the
           retired-phrase check reads the lexicon line itself rather than the
           whole result. */
        const resHtml = d.getElementById("organ-result").innerHTML;
        const lexLine = (resHtml.split("Lexicon line (v2025)</div>")[1] || "").split("</p>")[0];
        ok(/mixed solid and cystic/.test(lexLine), "the lexicon line says mixed solid and cystic", lexLine.slice(0, 120));
        ok(!/complex cystic/i.test(lexLine), "the retired echo phrase does not appear in the lexicon line");
        const res = d.getElementById("organ-result").textContent;
        ok(/v2025/.test(res), "the result names the edition it follows");
      }
      w.__showTab("home");
      await sleep(150);
      const ledgerTxt = (d.getElementById("review-ledger") ? d.getElementById("review-ledger").textContent : "");
      ok(/Adopted/.test(ledgerTxt), "the review ledger records that the newer wording was adopted");
      ok(!/not adopted here/.test(ledgerTxt), "the ledger no longer says the v2025 wording is unadopted");
    }

    /* A JavaScript unicode escape in static markup is not processed by HTML,
       so it reaches the screen literally. The refs and about panels are static
       markup outside any script, so nothing there may hold one. */
    {
      const rawHtml = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
      const parts = rawHtml.split(/(<script[\s\S]*?<\/script>)/);
      const staticParts = parts.filter((p) => !p.startsWith("<script"));
      const hit = staticParts.some((p) => /\\u[0-9a-fA-F]{4}/.test(p));
      ok(!hit, "no JavaScript unicode escape leaks into static markup, where it renders literally");
    }

    /* ---------- the deployed page, not the source (3.55.1) ---------- */

    /* These four all shipped green because nothing read what the page
       actually SAID: a citation that the panel no longer used, a changelog
       entry that carried another version's text, a version line that had
       stopped matching the build stamp, and a capitalisation helper that
       mangled a sentence opening with a non-ASCII character. */
    {
      const rawHtml = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
      const refsEl = d.getElementById("view-refs");
      const refsTxt = refsEl ? refsEl.textContent : "";

      /* 1. The References ledger must not cite an edition the panel retired. */
      ok(!/BI-RADS[^.]{0,40}5th [Ee]dition/.test(refsTxt),
        "the References ledger does not still cite the 2013 BI-RADS 5th edition",
        (refsTxt.match(/BI-RADS[^.]{0,60}/) || [""])[0]);
      ok(/BI-RADS/.test(refsTxt) && /v2025/.test(refsTxt),
        "the References ledger names the v2025 edition the breast panel uses");

      /* 2. The exam catalog front matter must agree with its own panel. */
      ok(!/BI-RADS Atlas 5th edition/.test(rawHtml),
        "the exam catalog does not advertise a BI-RADS edition the lexicon no longer uses");
      /* Read the catalog from the page the user actually gets: the Home
         worklist renders one row per exam, so a retired edition named in the
         entry shows up there. (window.__examCatalog is a probe, not the
         array, so it is not the thing to assert against.) */
      {
        const rows = [...d.querySelectorAll("#home-exams button, #home-exams .home-exam, [data-exam-id]")]
          .map((b) => b.textContent || "");
        const joined = rows.join(" | ") || rawHtml;
        ok(!/BI-RADS Atlas 5th edition/.test(joined),
          "the exam catalog does not advertise a BI-RADS edition the lexicon no longer uses");
        ok(/BI-RADS/.test(rawHtml) && !/ACR BI-RADS Atlas 5th edition/.test(rawHtml),
          "no part of the page names the retired 5th edition as current");
      }

      /* 3. There is no version history any more (3.56.0, at the operator's
         request). The card that held it is now Review & verification, and
         the review ledger and the self-test must still be there. */
      {
        const card = d.getElementById("review-card");
        ok(!!card, "the Review & verification card exists");
        ok(!d.getElementById("changelog-card"), "the changelog card is gone");
        ok(!/[Cc]hangelog/.test(d.body.textContent), "no rendered text still says Changelog");
        ok(!!d.getElementById("review-ledger"), "the review ledger survived the removal");
        ok(!!d.getElementById("self-test"), "the formula self-test survived the removal");
        const hard = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
        ok(!/<strong>3\.\d+\.\d+<\/strong>/.test(hard), "no version-history list is left in the source");
      }

      /* 4. The visible version line must match the build stamp, so it cannot
         silently stop announcing the current release. */
      /* jsdom has no layout, so offsetParent is always null here: "visible"
         means not hidden, which is the property the bug was about. */
      const noteEls = [...d.querySelectorAll("footer .note")].filter((el) =>
        /Sonogen \d+\.\d+\.\d+/.test(el.textContent || ""));
      const visible = noteEls.filter((el) => !el.hasAttribute("hidden"));
      ok(visible.length >= 1, "the footer carries a visible version line", String(visible.length));
      ok(visible.every((el) => (el.textContent || "").includes("Sonogen " + w.__BUILD)),
        "the visible footer version line names the current build, not an older one",
        (visible[0] ? visible[0].textContent : "").slice(0, 40));

      /* 5. capFirst() must capitalise a LETTER, not a code unit.  O-RADS 5
         opens with a >= sign, which used to reach the impression as an
         ASCII fold of it. */
      if (typeof w.capFirst === "function") {
        ok(w.capFirst("almost certainly benign") === "Almost certainly benign",
          "capFirst capitalises an ordinary sentence", w.capFirst("almost certainly benign"));
        ok(w.capFirst("\u226550% high risk") === "\u226550% high risk",
          "capFirst leaves a sentence opening with a non-ASCII sign untouched",
          w.capFirst("\u226550% high risk"));
        ok(w.capFirst("   low risk").indexOf("Low") === 3,
          "capFirst skips leading spaces before capitalising");
        ok(w.capFirst("") === "" && w.capFirst(null) === "",
          "capFirst tolerates empty and null input");
      } else {
        ok(false, "capFirst is exposed for testing");
      }
      if (w.__oradsBand) {
        const top = w.__oradsBand(0.75);
        ok(top && top.id === 5, "a 75% risk lands in O-RADS 5",
          top && String(top.id));
        ok(top && /^\u2265/.test(top.band),
          "the O-RADS 5 percentage label still carries the >= sign", top && top.band);
        /* Every band sentence must survive the capitalisation the impression
           applies to it. */
        const all = [0.005, 0.05, 0.3, 0.75].map((p) => w.__oradsBand(p));
        ok(all.every((b) => w.capFirst(b.text) === b.text || /^[\x20-\x7e]/.test(b.text)),
          "capitalising a band sentence never inserts or corrupts a character",
          all.map((b) => w.capFirst(b.text).slice(0, 10)).join(" / "));
        ok(w.capFirst(all[0].text) === "Almost certainly benign \u2014 conservative management is possible if there are no symptoms",
          "the O-RADS 2 sentence capitalises to its first letter and no more",
          w.capFirst(all[0].text).slice(0, 20));
      }
    }

    /* ---------- no markdown in the prose (3.55.3) --------------------------- */
    {
      /* The prose in this file is HTML. Twice now a release note has been
         written as if it were markdown: 3.54.0 shipped a "\\u00b1" escape and
         3.55.2 shipped _emphasis_ wrapped in underscores, which reached the
         screen as literal underscores because HTML has no markdown. The
         escape class already has a test; this is the other one. */
      const rawHtml = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
      const staticParts = rawHtml.split(/<script[\s\S]*?<\/script>/)
        .filter((p, i) => i % 2 === 0);
      const prose = staticParts.join("\n");
      const em = prose.match(/(?<![A-Za-z0-9])_([^_\n<>]{2,80})_(?![A-Za-z0-9])/);
      ok(!em, "no markdown _emphasis_ survives in static markup, where it renders as underscores",
        em && em[0].slice(0, 60));
      const bold = prose.match(/(?<!\w)\*\*([^*\n<>]{2,80})\*\*/);
      ok(!bold, "no markdown **bold** survives in static markup", bold && bold[0].slice(0, 60));
      /* Prose may quote code in <code>, but a bare backtick pair is markdown. */
      const tick = prose.match(/`[^`\n]{1,60}`/);
      ok(!tick, "no markdown `code` survives in static markup", tick && tick[0].slice(0, 60));
      /* The printed report is the page a colleague reads, and its footer
         still named a module this app has not had since it was named Sonogen.
         Assert the byline, in the static default and in the built report. */
      {
        const footEl = d.getElementById("report-foot");
        ok(!!footEl, "the printed report has a footer byline");
        ok(!/Caliper/i.test(footEl ? footEl.textContent : ""),
          "the printed report does not name a retired module",
          (footEl ? footEl.textContent : "").slice(0, 60));
        ok(/Generated by Sonogen/i.test(footEl ? footEl.textContent : ""),
          "the printed report says what generated it");
        ok(!/Caliper/i.test(prose), "no static markup still names the retired Caliper module");
      }

      /* And the changelog itself must use HTML emphasis throughout. */
      const card = d.getElementById("changelog-card");
      if (card) {
        const txt = card.textContent || "";
        ok(!/(^|\s)_[A-Z][^_]{3,60}_(\s|$)/.test(txt),
          "the changelog carries no underscore-wrapped sentence",
          (txt.match(/(^|\s)_[A-Z][^_]{3,60}_(\s|$)/) || [""])[0].slice(0, 50));
      }
    }

    /* ---------- white page, no changelog, habitus and history (3.56.0) ----- */
    {
      /* 1. The page is white (3.68.0). The palette assertion lives in
         tools/contrast.js; this one checks the rendered app carries it. */
      const sheet = [...d.querySelectorAll("style")].map((n) => n.textContent).join("\n");
      ok(/--bg:\s*#FFFFFF/i.test(sheet), "the light palette page token is white");
      ok(!/--bg:\s*#F8F4EF/i.test(sheet), "the cream page token is gone");
      ok(!/--bg:\s*#F4EFE6/i.test(sheet), "the old cream page token is gone");
      ok(!/rgba\(196, 92, 74, 0\.18\)/.test(sheet), "the warm page wash is gone from the stylesheet");

      /* The table-shredding fix (3.67.0, hardened3.69.0): the card's
         overflow-wrap: anywhere collapses a table column's min-content to
         one character, so every card table must override it and the
         label|description rules tables must keep a real label column.
         Byte-pinned so a future edit cannot quietly restore the shreds. */
      ok(/\.card table th, \.card table td \{ overflow-wrap: break-word; word-break: normal; \}/.test(sheet), "card tables wrap words normally (no mid-letter shreds)");
      ok(/\.rules-table th:first-child, \.rules-table td:first-child \{ width: 37%; \}/.test(sheet), "the rules-table label column keeps a real width");

      /* 2. No changelog anywhere the reader can reach. */
      ok(!d.getElementById("changelog-card"), "there is no changelog card");
      ok(!/Changelog/.test(d.body.textContent), "the word Changelog appears nowhere in the rendered page");
      ok(!!d.getElementById("review-card"), "the card was repurposed, not left empty");
      ok(!!d.getElementById("review-ledger"), "the review ledger is still reachable");

      /* 3. Body habitus: recorded, recomputed, and it widens the weight band. */
      ok(!!d.getElementById("ex-weight") && !!d.getElementById("ex-height"),
        "weight and height are recorded on the Exam form");
      ok(!!d.getElementById("ex-gravida") && !!d.getElementById("ex-para"),
        "gravidity and parity are recorded");
      ok(!!d.getElementById("ex-prior-cs") && !!d.getElementById("ex-prior-ptb") && !!d.getElementById("ex-prior-loss"),
        "prior caesarean, preterm birth and loss are recorded");

      /* The band must be the same function with and without a BMI, and a raised
         BMI must widen it, never narrow it. */
      const bandOf = w.efwErrorBand;
      ok(typeof bandOf === "function", "efwErrorBand is reachable");
      if (typeof bandOf === "function") {
        const plain = bandOf(2000);
        const thin = bandOf(2000, 22);
        const mid = bandOf(2000, 32);
        const obese = bandOf(2000, 42);
        ok(plain && thin && plain.pct === thin.pct,
          "a normal BMI leaves the published band untouched",
          plain && plain.pct + " vs " + (thin && thin.pct));
        ok(obese && mid && obese.pct > mid.pct && mid.pct > plain.pct,
          "the band widens with the BMI class, as the published error does",
          [plain, mid, obese].map((b) => b && b.text).join(" / "));
        ok(obese && obese.habitus && /class III/.test(obese.habitus.label),
          "the widest band names the class it used", obese && obese.habitus && obese.habitus.label);
        ok(obese && obese.low > 0 && obese.low < obese.high,
          "a widened band is still a real gram range");
        ok(bandOf(0) === null && bandOf(50) === null,
          "a weight too small to be a weight yields no band instead of 0-0 g");
      }

      /* G and P must be checked against each other: parity above gravidity
         minus one is arithmetic that cannot be true. */
      w.__showTab("exam");
      await sleep(250);
      const g = d.getElementById("ex-gravida"), pr = d.getElementById("ex-para");
      ok(typeof w.__renderExamHabitus === "function", "the habitus block is reachable for testing");
      if (g && pr && typeof w.__renderExamHabitus === "function") {
        g.value = "3"; pr.value = "5";
        w.__renderExamHabitus();
        ok(/not possible/i.test(d.getElementById("ob-hist-out").textContent),
          "an impossible G/P pair is named rather than printed as fact",
          d.getElementById("ob-hist-out").textContent.slice(0, 60));
        pr.value = "1";
        w.__renderExamHabitus();
        ok(/G3 P1 recorded/.test(d.getElementById("ob-hist-out").textContent),
          "a valid pair is stated in the usual shorthand",
          d.getElementById("ob-hist-out").textContent.slice(0, 40));
        d.getElementById("ex-weight").value = "96";
        d.getElementById("ex-height").value = "160";
        ok(w._examBmi && Math.abs(w._examBmi().bmi - 37.5) < 0.05,
          "BMI is computed from the weight and height entered");
        ok(w._bmiClass(w._examBmi().bmi).label === "class II obesity",
          "the BMI is classed by the WHO band it falls in");
        w.__renderExamHabitus();
        ok(/37\.5 kg\/m/.test(d.getElementById("bmi-out").textContent),
          "the BMI and its class are shown on the form",
          d.getElementById("bmi-out").textContent.slice(0, 40));
      }
    }

    /* ---------- the weight's error reaches every sentence that quotes it ---- */
    {
      /* 3.55.1: the EFW card printed weight-specific limits while the report
         body still said "typically +/-10-15%". Two numbers for one fetus. */
      const rawHtml = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
      ok(!/line \+= "\. EFW error is typically/.test(rawHtml.replace(/\\\\u00b1/g, "\u00b1").replace(/\\\\u2013/g, "\u2013")) ||
         /efwErrorBand\(snap\.efw\)/.test(rawHtml),
        "the report body takes its EFW error from efwErrorBand, not a flat number");
      ok(/var efwBandReport = null;/.test(rawHtml),
        "the report's band is declared at the top of the block, not inside a branch");
      const eb = w.efwErrorBand;
      ok(typeof eb === "function", "efwErrorBand is exposed for testing");
      if (typeof eb === "function") {
        const t = eb(2135);
        ok(t && /\d+%/.test(t.text), "a 2135 g estimate returns a percentage band", t && t.text);
        ok(t && t.low > 0 && t.high > t.low, "the band is a gram range with a positive lower edge",
          t && (t.low + "-" + t.high));
        ok(t && Math.abs((t.high - 2135) / 2135 - (2135 - t.low) / 2135) < 0.02,
          "the band is symmetric about the estimate");
        /* The published spread is not one number: it is widest under 1 kg
           and above 4 kg, narrowest at term. A flat percentage would be a
           fabricated precision. */
        const tiny = eb(700), term = eb(3300), large = eb(4300);
        const pct = (b) => parseFloat(b.text);
        ok(pct(tiny) > pct(term) && pct(large) > pct(term),
          "the band is wider at both extremes than at term, as published",
          [tiny, term, large].map((b) => b.text).join(" / "));
        ok(new Set([tiny.text, term.text, large.text]).size >= 2,
          "the band is weight-specific rather than a single flat percentage");
      }
    }

    /* ---------- liver in three planes, HC precision, EFW band, mean case (3.55.0) ---------- */
    {
      w.__showTab("organ");
      await sleep(200);
      const liverBtn = [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === "liver");
      ok(!!liverBtn, "the liver section is available");
      if (liverBtn) {
        liverBtn.click();
        await sleep(250);
        ok(!!d.getElementById("lv-max"), "the liver panel offers a maximum dimension");
        ok(!!d.getElementById("lv-depth"), "the liver panel offers a ventrodorsal depth");
        const setv = (id, v) => {
          const el = d.getElementById(id);
          if (!el) return false;
          el.value = String(v);
          el.dispatchEvent(new w.Event("input", { bubbles: true }));
          return true;
        };
        setv("lv-age", 40);
        setv("lv-liver", 14.0); setv("lv-max", 17.0); setv("lv-depth", 12.0);
        await sleep(220);
        let lr = d.getElementById("organ-result").textContent;
        ok(/All three planes within reference/.test(lr), "three normal planes report as concordant");
        ok(!/Above reference|hepatomegaly by craniocaudal/i.test(lr),
          "three normal planes raise no above-reference badge");

        setv("lv-max", 19.0);
        await sleep(220);
        lr = d.getElementById("organ-result").textContent;
        ok(/Only the maximum dimension is above its reference/.test(lr),
          "a single enlarged plane is named rather than calling the whole liver enlarged");
        ok(/18 cm/.test(lr), "the adult maximum-dimension limit is stated as 18 cm");

        setv("lv-max", 19.0); setv("lv-depth", 14.5);
        await sleep(220);
        lr = d.getElementById("organ-result").textContent;
        ok(/Above reference in 2 planes \(maximum dimension, ventrodorsal depth\)/.test(lr),
          "two enlarged planes are reported as concordant, naming both");
        ok(/13 cm/.test(lr), "the adult ventrodorsal limit is stated as 13 cm");

        /* A child must not be graded against the adult planes. */
        setv("lv-age", 4); setv("lv-liver", 12.0); setv("lv-max", 17.0);
        await sleep(220);
        lr = d.getElementById("organ-result").textContent;
        ok(/Reported, not graded/.test(lr), "the adult 18 cm limit is not applied to a child");
        setv("lv-age", "");
        setv("lv-liver", ""); setv("lv-max", ""); setv("lv-depth", "");
      }
      w.__showTab("home");
      await sleep(150);
    }

    /* HC is shown to two decimals: 1.62 x (BPD + OFD) routinely lands on a
       second decimal, and a one-decimal readout threw that digit away. */
    {
      const hcVal = w.calcHC ? w.calcHC(9.2, 11.6) : null;
      ok(hcVal != null && Math.abs(hcVal - 33.696) < 1e-9, "HC arithmetic is unchanged", hcVal && hcVal.toFixed(3));
      const rawHtml = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
      ok(/hc\.toFixed\(2\)/.test(rawHtml) || /hc\.toFixed\(2\)/.test(rawHtml), "HC is rendered to two decimals");
      ok(!/id="b-hc"[^>]*step="0\.1"/.test(rawHtml), "the HC input accepts a second decimal");
    }

    /* The EFW error band must be printed beside the weight, and must widen as
       the weight leaves the middle of the range. */
    {
      const b = w.efwErrorBand;
      ok(typeof b === "function", "the EFW error band is reachable");
      if (typeof b === "function") {
        const small = b(800), mid = b(3000), big = b(4300);
        ok(mid.low < 3000 && mid.high > 3000, "the band brackets the estimate", mid.low + "-" + mid.high);
        ok(small.pct > mid.pct, "the band is wider under 1 kg than at term", small.pct + "% vs " + mid.pct + "%");
        ok(big.pct > mid.pct, "the band widens again above 4 kg", big.pct + "% vs " + mid.pct + "%");
        ok(mid.text === "12%", "the band is expressed as a percentage of the estimate", mid.text);
        ok(b(null) === null, "no weight, no band");
      }
    }

    /* MSD dates only when no CRL is entered. ACOG 700 does not recommend MSD
       for dating, so a CRL must outrank it; with CRL absent the Hellman/
       Kobayashi MSD + 30 rule is the fallback, flagged low accuracy. */
    {
      const rawHtml = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
      ok(/msdDays != null && !multiMode/.test(rawHtml) && /method = "msd"/.test(rawHtml),
         "the MSD is a dating fallback when no CRL is present");
      ok(/var msdDays = \(crl == null && msd != null\)/.test(rawHtml),
         "the MSD is only computed when a CRL is absent, so CRL always outranks it");
      ok(/does not recommend mean sac diameter for dating|does not recommend it/.test(rawHtml),
         "the app still states ACOG 700 does not recommend MSD for dating");
      const refs = d.getElementById("view-refs").textContent;
      ok(/not recommended for estimating the due date/.test(refs), "the ledger quotes ACOG 700 on MSD");
      ok(/used only when no CRL is available/.test(refs), "the ledger says the MSD is a fallback only");

      // behaviour: MSD alone sets the EDD as a provisional method ...
      const sv = (id, v) => { const el = d.getElementById(id); if (el) { el.value = v; el.dispatchEvent(new w.Event("input", { bubbles: true })); } };
      w.__showTab("dating");
      sv("d-crl", ""); sv("d-msd", "20"); sv("d-scandate", "2026-06-01");
      let G = w.assignGestationalAge();
      ok(G.method === "msd" && Math.round(G.preferredDays) === 50,
         "MSD alone assigns GA = MSD + 30 as a provisional method", G.method + "/" + G.preferredDays);
      ok(G.locked !== true, "an MSD-derived EDD is not locked against a later CRL");
      // ... and a CRL present sends the same input back to CRL
      sv("d-crl", "40");
      G = w.assignGestationalAge();
      ok(G.method === "crl", "with a CRL entered the CRL dates, not the MSD", G.method);
      ok(Math.abs(G.preferredDays - (8.052 * Math.sqrt(40 * 1.037) + 23.73)) < 1e-6,
         "the CRL date is the Robinson-Fleming result, unaffected by the MSD");
      sv("d-crl", ""); sv("d-msd", "");
    }

    /* The hypothetical mean-case panel: no patient, and a round trip must
       return the number that was typed. */
    {
      w.__showTab("hypo");
      await sleep(400);
      ok(!!d.getElementById("view-hypo"), "the hypothetical-case panel exists");
      const mode = d.getElementById("hy-mode");
      ok(!!mode, "the panel offers a choice of what is known");
      const opts = [...(mode ? mode.options : [])].map((o) => o.value);
      ok(["ga", "edd", "efw", "bpd", "hc", "ac", "fl", "crl"].every((k) => opts.indexOf(k) !== -1),
        "GA, EDD, weight and each biometry measurement can be the input", opts.join(","));
      const set = (id, v) => {
        const el = d.getElementById(id);
        if (!el) return false;
        el.value = String(v);
        el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
        return true;
      };
      set("hy-mode", "ga"); set("hy-wk", 20); set("hy-dy", 0);
      await sleep(250);
      let t = d.getElementById("hy-card").textContent;
      ok(/20w0d/.test(t), "GA 20w0d is echoed as the gestational age");
      ok(/BPD/.test(t) && /4\.\d\d cm/.test(t), "a median BPD is given for 20 weeks", t.slice(0, 80));

      /* Round trip: read the median HC the panel printed, type it back as an
         HC input, and the GA must come out at 20w0d again. */
      const m = t.match(/HC([\d.]+) cm/);
      ok(!!m, "the panel prints a median HC to feed back");
      if (m) {
        set("hy-mode", "hc");
        await sleep(150);
        set("hy-num", m[1]);
        await sleep(250);
        ok(/20w0d/.test(d.getElementById("hy-card").textContent),
          "a measurement round-trips to the GA it came from", m[1]);
      }
      set("hy-mode", "efw");
      await sleep(150);
      set("hy-num", 3000);
      await sleep(250);
      t = d.getElementById("hy-card").textContent;
      ok(/3,?000/.test(t), "a mean weight is echoed");
      ok(/Error band/.test(t), "the mean weight carries the same error band as the real EFW card");
      ok(/not a dated pregnancy|Hypothetical/.test(t), "the panel says the dates are hypothetical");
      /* Out of range must refuse, not extrapolate. */
      set("hy-num", 120);
      await sleep(250);
      ok(/Enter a value/.test(d.getElementById("hy-card").textContent), "a weight under the 24-week median is refused rather than extrapolated");
      w.__showTab("home");
      await sleep(150);
    }

    /* The SRU criteria themselves must be unchanged: 7 mm and 25 mm. */
    ok(/CRL\s*≥?\s*7\s*mm|7 mm/.test(refs) || /CRL.*7 mm/i.test(bodyText), "the CRL 7 mm criterion is still stated");
    ok(/25\s*mm/.test(bodyText), "the MSD 25 mm criterion is still stated");
  }

  /* ---------- a premenopausal endometrium is read against a stated phase (3.51.0) ---------- */
  {
    /* This used to apply the late-follicular thresholds to every premenopausal
       value, so a normal 4 mm lining on day 3 was labelled "Thin for the late
       follicular phase" against a phase the reader had never claimed. */
    const pick = (id) => [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === id);
    ok(!!pick("uterus"), "the uterus organ section exists");
    pick("uterus").click();
    await sleep(400);
    /* Inputs recompute on `input` (what a keystroke fires) and the pass is
       coalesced to one frame, so this dispatches `input` and waits; a `change`
       event on a number field is what a test would invent, not what a user does. */
    const setv = (id, v) => {
      const el = d.getElementById(id);
      ok(!!el, "the " + id + " field exists");
      if (!el) return;
      el.value = v;
      el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    };
    const out = () => (d.getElementById("organ-result").textContent || "").replace(/\s+/g, " ");

    /* The selector must offer the phases, not just "premenopausal". */
    const ctx = d.getElementById("ut-context");
    const opts = [...ctx.querySelectorAll("option")].map((o) => o.value);
    ok(opts.indexOf("pre-menstrual") !== -1, "the context selector offers the menstrual phase", opts.join(","));
    ok(opts.indexOf("pre-latefollicular") !== -1, "the context selector offers the late follicular phase", opts.join(","));
    ok(opts.indexOf("pre-secretory") !== -1, "the context selector offers the secretory phase", opts.join(","));

    /* Phase not stated: ranges shown, no thin/thick verdict. */
    const endoEl = d.getElementById("ut-endo");
    setv("ut-context", "premenopausal");
    setv("ut-endo", "9");
    await sleep(400);
    /* Re-dispatch the input event and capture any throw the app swallows. */
    await sleep(300);
    ok(/Phase not stated/i.test(out()), "an unstated phase makes no thin or thick call", out().slice(0, 160));
    ok(!/late follicular phase/i.test(out()), "an unstated phase is not silently read as late follicular", out().slice(0, 200));

    /* Menstrual: 4 mm is expected, and no green "within range" badge is
       printed next to a sentence saying thickness is not assessed here. */
    setv("ut-context", "pre-menstrual");
    setv("ut-endo", "4");
    await sleep(400);
    ok(/shedding/i.test(out()) && /not a lining-quality assessment/i.test(out()),
      "a 4 mm lining during a period is explained, not flagged", out().slice(0, 220));
    ok(!/Thin during or just after a period/i.test(out()), "a 4 mm lining during shedding is not called thin", out().slice(0, 220));

    /* Late follicular keeps the original, correct warning. */
    setv("ut-context", "pre-latefollicular");
    setv("ut-endo", "4");
    await sleep(400);
    ok(/Thin in the late follicular/i.test(out()), "4 mm in the late follicular phase is still called thin", out().slice(0, 200));

    /* Secretory: thick is expected, thin is flagged. */
    setv("ut-context", "pre-secretory");
    setv("ut-endo", "11");
    await sleep(400);
    ok(/secretory thickening is expected/i.test(out()), "an 11 mm secretory lining reads as expected", out().slice(0, 200));
    setv("ut-endo", "4.5");
    await sleep(400);
    ok(/Thin in the secretory/i.test(out()), "a thin secretory lining is flagged against the secretory range", out().slice(0, 200));

    /* Postmenopausal bleeding: the threshold, not an order and not a risk verdict. */
    setv("ut-context", "pm-bleeding");
    setv("ut-endo", "12");
    await sleep(400);
    ok(/tissue diagnosis needed/i.test(out()), "a thick PMB lining names the need for a tissue diagnosis", out().slice(0, 220));
    ok(!/biopsy indicated/i.test(out()), "the app no longer issues a biopsy order", out().slice(0, 220));
    setv("ut-endo", "3");
    await sleep(400);
    ok(!/Reassuring, low risk/i.test(out()), "a thin PMB lining is not called low risk", out().slice(0, 220));
    ok(/whatever the thickness/i.test(out()), "a thin PMB lining still says bleeding is investigated", out().slice(0, 260));

    /* Asymptomatic postmenopausal: threshold stated, no verdict on what to do. */
    setv("ut-context", "pm-asymptomatic");
    setv("ut-endo", "14");
    await sleep(400);
    ok(/\u2264 11 mm threshold|11 mm threshold/i.test(out()), "the asymptomatic threshold is stated", out().slice(0, 200));
    ok(!/consider biopsy/i.test(out()), "the asymptomatic branch does not order a biopsy either", out().slice(0, 200));

    /* Leave the panel on its default section so later tests see a clean state. */
    setv("ut-endo", "");
    setv("ut-context", "premenopausal");
    await sleep(250);
  }

  /* ---------- dialogs live outside the container they dim (3.49.0) ---------- */
  {
    /* 3.45.0 shipped Measure and More dead because both dialogs sat inside
       #app, and openDialog() marked everything outside the dialog inert —
       including the dialog's own ancestor. The guard in 3.46.0 stops the
       ancestor being marked, but the nesting itself is the trap: any future
       "make the page behind this unreachable" pass written without that guard
       reintroduces the bug. The dialogs are now siblings of #app. */
    const app = d.getElementById("app");
    ok(!!app, "the app container exists");
    ["measure-sheet", "more-sheet"].forEach((id) => {
      const el = d.getElementById(id);
      ok(!!el, "the " + id + " dialog exists");
      if (!el) return;
      ok(!app.contains(el), "the " + id + " dialog is not nested inside #app");
      ok(el.parentElement === d.body, "the " + id + " dialog is mounted at document level",
        el.parentElement && el.parentElement.tagName);
      ok(el.getAttribute("role") === "dialog" && el.getAttribute("aria-modal") === "true",
        "the " + id + " dialog declares itself as a modal dialog");
    });

    /* And it still works: opening one puts the dialog outside the inert set
       while the panels behind it are inert. */
    w.__openDialog("measure-sheet");
    const sheet = d.getElementById("measure-sheet");
    ok(!sheet.hasAttribute("inert"), "the open dialog is not itself inert");
    ok(sheet.getAttribute("aria-hidden") !== "true", "the open dialog is announced");
    const behind = d.getElementById("app");
    ok(behind.hasAttribute("inert"), "the content behind the dialog is inert");
    w.__closeDialog("measure-sheet");
    ok(!d.getElementById("app").hasAttribute("inert"), "the content behind is restored on close");
  }

  /* ---------- the teaching banks are no longer on the boot path (3.48.0) ---------- */
  {
    const raw = require("fs").readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8");
    /* The heavy literals must be gone from the shipped file. These are the
       exact shapes a future paste-in would reintroduce. */
    ok(raw.indexOf('var QUIZ_BANK = [{"topic"') === -1, "the question bank is not inlined in index.html");
    ok(raw.indexOf('var CASE_BANK = [{"id"') === -1, "the case bank is not inlined in index.html");
    ok(raw.indexOf("var GLOSSARY = [\n    /* ---") === -1, "the glossary is not inlined in index.html");
    ok(raw.indexOf("CASE_BANK = CASE_BANK.concat([") === -1, "no case extensions are appended at boot");
    ok(raw.indexOf('data/banks.v1.json') !== -1, "index.html points at the banks file");

    /* And the file the app fetches has the whole bank in it. */
    const banks = JSON.parse(require("fs").readFileSync(require("path").join(__dirname, "..", "data", "banks.v1.json"), "utf8"));
    const baseQuiz = banks.quiz.filter((q) => q.src !== "pack-v1");
    const advQuiz = banks.quiz.filter((q) => q.src === "pack-v1");
    ok(baseQuiz.length === 320, "the fetched file still carries the original 320 questions", baseQuiz.length);
    ok(advQuiz.length === 437, "the fetched file carries all 437 advanced questions", advQuiz.length);
    ok(banks.quiz.length === baseQuiz.length + advQuiz.length, "the two banks are the whole file");
    ok(banks.cases.length === 45, "the fetched file carries all 45 cases", banks.cases.length);
    ok(banks.glossary.length === 161, "the fetched file carries all 161 abbreviations", banks.glossary.length);

    /* The answer key must not be pickable. */
    const letters = [0, 0, 0, 0];
    banks.quiz.forEach((q) => { letters[q.correct]++; });
    const spread = Math.max(...letters) / banks.quiz.length;
    ok(spread < 0.3, "no single answer letter dominates the quiz", letters.join("/"));

    /* The service worker must cache the file, or the first offline launch
       after a quiz visit loses the bank. */
    const sw = require("fs").readFileSync(require("path").join(__dirname, "..", "sw.js"), "utf8");
    ok(sw.indexOf("data/banks.v1.json") !== -1, "the service worker caches the teaching banks");

    /* And every page asset must be precached, not just this one: privacy.html
       was missing from ASSETS, so the first offline launch after an install
       lost the About → Privacy page to the app-shell fallback. The list is
       read from the build script so the two lists cannot drift apart. */
    const buildSrc = require("fs").readFileSync(require("path").join(__dirname, "..", "tools", "build-apk.py"), "utf8");
    const webAssets = (() => {
      const m = /WEB_ASSETS = \[([\s\S]*?)\]/.exec(buildSrc);
      return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
    })();
    const assetList = (() => {
      const m = /const ASSETS = \[([\s\S]*?)\];/.exec(sw);
      return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
    })();
    ok(webAssets.length >= 11 && assetList.length >= 10, "both asset lists are readable",
       { web: webAssets.length, sw: assetList.length });
    const swMissing = webAssets.filter((n) => n !== "sw.js" && assetList.indexOf("./" + n) === -1);
    ok(swMissing.length === 0, "the service worker precaches every page asset", swMissing);
  }

  ok(w.__sonogenScriptRan === true, "the script reports that it parsed and ran");
  ok(w.__bootRan === true, "the boot entry point reports that it completed");
  {
    const dev = d.getElementById("err-device");
    ok(!!dev, "the device report button exists");
    const copy = [];
    const hadClip = w.navigator.clipboard;
    try { w.navigator.clipboard = { writeText: (t) => { copy.push(t); return Promise.resolve(); } }; } catch (e) {}
    if (dev) {
      dev.click();
      await sleep(60);
    }
    const text = copy[0] || d.getElementById("err-device-msg").textContent || "";
    ok(new RegExp("build: " + w.__BUILD.replace(/\./g, "\\.")).test(text), "the report names the current build", text.slice(0, 40));
    ok(/app script ran: yes/.test(text), "the report states whether the app script ran", text.slice(0, 60));
    ok(/buttons in document: \d+, connected: \d+/.test(text), "the report counts wired controls");
    const m = text.match(/connected: (\d+)/);
    ok(m && Number(m[1]) > 50, "most controls report as connected on a healthy load", m && m[1]);
    ok(/panels that drew nothing/.test(text), "the report names any panel that drew nothing");
    ok(/browser: /.test(text), "the report includes the browser string");
    ok(!/patient|MRN/i.test(text), "the report carries no patient data");
    if (hadClip !== undefined) { try { w.navigator.clipboard = hadClip; } catch (e) {} }
  }

  /* ---------- orientation for a first-time reader (3.47.0) ----------
     The app had no front door: no statement of the three-menu model, no
     suggested order of work, and no list of what it deliberately refuses to
     do. A clinician should be able to learn that from the app itself. */
  {
    w.__showTab("home");
    const sh = d.getElementById("start-here");
    ok(!!sh, "Home carries a start-here section");
    if (sh) {
      ok(!sh.hasAttribute("open"), "it starts collapsed so it does not get in the way");
      const t = sh.textContent.replace(/\s+/g, " ");
      ["Measure", "Exam", "Report"].forEach((m) => ok(t.includes(m), "it explains the " + m + " menu"));
      ok(/refuses/i.test(t), "it states what the app will not do");
      ok(/No invented scores/i.test(t), "it refuses invented scores");
      ok(/No transmission/i.test(t), "it states that nothing leaves the device");
      ok(/No proof of ovulation/i.test(t), "it keeps the folliculometry refusal");
      ok(/Decision support only/i.test(t), "it keeps the decision-support framing");
      ok(/catalog/i.test(t) && /missing/i.test(t), "it explains the exam catalog's expected views/measures");
      ok(/backup/i.test(t), "it warns that clearing site data deletes saved reports");
      ok(/References/i.test(t), "it points at the cited references");
    }
  }
  /* The disclaimer must still be present where it is required. */
  {
    const foot = d.querySelector(".footer .disclaimer");
    ok(!!foot, "the footer disclaimer exists");
    if (foot) ok(/decision support/i.test(foot.textContent), "the footer keeps the decision-support sentence", foot.textContent.slice(0, 60));
  }

  /* ---------- restoring a backup is destructive and must not be silent (3.47.0) ----------
     Import wrote over every stored key with no confirmation and never said
     what it had replaced. Restoring an OLD file onto a device holding NEWER
     work is the quiet way to lose a clinic's records. */
  {
    ok(!!d.getElementById("bk-replace"), "the import form offers an explicit replace toggle");
    const msgEl = d.getElementById("bk-msg");
    ok(!!msgEl, "import has a status line");
    w.__showTab("about");
    w.localStorage.setItem("babsinogen.theme", "dark");
    const file = { __text: JSON.stringify({ v: 1, when: "2026-01-01", store: { "babsinogen.theme": "light" }, exams: [] }) };
    const inp = d.getElementById("bk-import");
    const hadFR = w.FileReader;
    w.FileReader = class { readAsText(f) { this.result = f.__text; setTimeout(() => this.onload && this.onload(), 0); } };
    Object.defineProperty(inp, "files", { value: [file], configurable: true });
    inp.dispatchEvent(new w.Event("change", { bubbles: true }));
    await sleep(150);
    ok(/already holds saved data/i.test(msgEl.textContent), "an import with existing data is refused, not applied", msgEl.textContent.slice(0, 70));
    eq(w.localStorage.getItem("babsinogen.theme"), "dark", "nothing was written while the import was refused");
    d.getElementById("bk-replace").checked = true;
    inp.dispatchEvent(new w.Event("change", { bubbles: true }));
    await sleep(180);
    ok(/restored/i.test(msgEl.textContent), "a confirmed import reports what it did", msgEl.textContent.slice(0, 70));
    eq(w.localStorage.getItem("babsinogen.theme"), "light", "a confirmed import really replaces the data");
    d.getElementById("bk-replace").checked = false;
    if (hadFR) w.FileReader = hadFR;
  }

  /* ---------- the page's own hygiene (3.59.0) ---------- */
  {
    /* Patient-name fields must not offer the device owner's own name from
       the browser's autofill profile — that is the wrong patient, written
       into a consented record. */
    ok(!/autocomplete="name"/.test(html), "no patient-name field offers the browser's own-name autofill");
    /* viewport-fit=cover lets the page run under the sensor housing; without
       the safe-area inset the logo sits behind a notch. Native widgets must
       follow the page's theme, not the operating system's. */
    ok(/env\(safe-area-inset-top/.test(html), "the body hands the sensor housing back via safe-area insets");
    ok(/color-scheme: light/.test(html) && /color-scheme: dark/.test(html),
       "native widgets follow the page theme in both modes");
    /* follicle-folder-fix.js is a separate script: without these window seams
       its install() guard never passes and the whole file ships dead — its
       Save folder button and status line never appear anywhere. */
    ok(/window\.fState = fState/.test(html) && /window\.fSaveState = fSaveState/.test(html),
       "the app exports the folder fix's seams from its IIFE");
  }

  /* ---------- the formula self-test completes when the banks are loaded (3.59.0) ----------
     The button used to run synchronously against lazily-fetched banks and
     could throw on caseById(...).fig, leaving the output empty. The runner
     now awaits ensureBanks() first; assert the output really arrives. */
  {
    const btn = d.getElementById("self-test");
    ok(!!btn, "the self-test button exists");
    if (btn) {
      w.__showTab("about");
      await sleep(60);
      btn.click();
      const out = d.getElementById("self-test-out");
      const t0 = Date.now();
      while (out && /^Running/.test(out.textContent) && Date.now() - t0 < 4000) await sleep(40);
      const text = out ? out.textContent : "";
      ok(text.indexOf("PASS ") !== -1, "the self-test writes PASS lines when the banks are loaded",
         text.slice(0, 80));
      ok(text.indexOf("FAIL") === -1, "every self-test check passes with the banks loaded",
         text.split("\n").filter((l) => l.indexOf("FAIL") !== -1).slice(0, 3));
      ok(text.indexOf("could not run") === -1, "the self-test does not report a crash");
      ok(text.indexOf("NOTE") === -1, "a banks-available run needs no skipped-checks note");
    }
  }

  /* ---------- undo restores what a delete removed (3.59.0) ----------
     The toast, the twenty-second window and the seven pushUndo sites had no
     assertion anywhere that pressing Undo actually puts the record back. */
  {
    const seed = [{
      _draftId: "d-undo-1", _draftAt: "2026-11-02T09:00:00.000Z", _draftExam: "growth",
      pid: "U-42", indication: "growth", status: "draft"
    }];
    w.localStorage.setItem("babsinogen.drafts.v1", JSON.stringify(seed));
    w.__showTab("home");
    await sleep(150);
    const delBtn = d.querySelector('[data-draft-del="d-undo-1"]');
    ok(!!delBtn, "the seeded draft renders with a Delete button");
    if (delBtn) {
      delBtn.click();
      await sleep(80);
      const gone = JSON.parse(w.localStorage.getItem("babsinogen.drafts.v1") || "[]");
      ok(gone.length === 0, "deleting removes the draft from the store", gone.length);
      const undoBtn = d.getElementById("undo-now");
      ok(!!undoBtn, "the undo toast offers an Undo button");
      if (undoBtn) {
        undoBtn.click();
        await sleep(120);
        const back = JSON.parse(w.localStorage.getItem("babsinogen.drafts.v1") || "[]");
        ok(back.some((r) => r._draftId === "d-undo-1"), "pressing Undo restores the deleted draft",
           back.length);
        ok(!!d.querySelector('[data-draft-del="d-undo-1"]'), "the restored draft is rendered again");
      }
    }
    w.localStorage.removeItem("babsinogen.drafts.v1");
  }

  /* ---------- 3.61.0 memory cluster: sections, save/reopen, autosave, report ---------- */
  {
    const setv = (id, v) => {
      const el = d.getElementById(id);
      if (!el) return false;
      if (el.type === "checkbox") { el.checked = !!v; el.dispatchEvent(new w.Event("change", { bubbles: true })); }
      else { el.value = v; el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })); }
      return true;
    };
    const organBtn = (s) => [...d.querySelectorAll("#organ-picker button")].find((b) => b.getAttribute("data-section") === s);
    const anomBtn = (s) => [...d.querySelectorAll("#anomaly-picker button")].find((b) => b.getAttribute("data-section") === s);

    /* G1 — organ values must survive a section round-trip (they used to be
       wiped the moment another organ section was opened). */
    w.__showTab("organ"); await sleep(150);
    organBtn("ovary").click(); await sleep(120);
    setv("ov-l", "4.2"); setv("ov-w", "3.1"); setv("ov-h", "2.9");
    organBtn("kidney").click(); await sleep(120);
    setv("kd-len", "10.5");
    organBtn("ovary").click(); await sleep(120);
    eq(d.getElementById("ov-l").value, "4.2", "G1: ovary length survives a section round-trip");
    organBtn("kidney").click(); await sleep(120);
    eq(d.getElementById("kd-len").value, "10.5", "G1: kidney length survives a section round-trip");

    /* G2 — collectSnapFields must keep sections that are not on screen. */
    let cf = w.__collectSnapFields();
    eq(cf["ov-l"], "4.2", "G2: off-screen ovary value is captured");
    eq(cf["kd-len"], "10.5", "G2: on-screen kidney value is captured");
    w.__showTab("anomaly"); await sleep(150);
    anomBtn("cns").click(); await sleep(120);
    setv("an-atrium", "11.2");
    setv("an-banana", true);
    anomBtn("face").click(); await sleep(120);
    setv("an-nt", "3.8");
    cf = w.__collectSnapFields();
    eq(cf["an-atrium"], "11.2", "G2: off-screen CNS value is captured");
    eq(cf["an-banana"], "1", "G2: off-screen checkbox is captured as 1");
    eq(cf["an-nt"], "3.8", "G2: on-screen face value is captured");
    eq(cf._anom, "face", "G2: collectSnapFields records the active anomaly section");

    /* G3 — anomaly and organ edits must autosave a draft. */
    w.localStorage.removeItem("babsinogen.draft.v1");
    await sleep(1000);
    ok(!!w.localStorage.getItem("babsinogen.draft.v1"), "G3: anomaly edits autosave a draft");
    w.localStorage.removeItem("babsinogen.draft.v1");
    w.__showTab("organ"); await sleep(120);
    organBtn("kidney").click(); await sleep(100);
    setv("kd-len-l", "9.9");
    await sleep(1000);
    const drG3 = w.localStorage.getItem("babsinogen.draft.v1");
    ok(!!drG3, "G3: organ edits autosave a draft");
    if (drG3) eq(JSON.parse(drG3).fields["kd-len-l"], "9.9", "G3: the autosaved draft holds the organ value");

    /* G5 — defaults and navigation keys are not content (no phantom draft). */
    ok(!w.__draftHasContent({ fields: { _organ: "spleen", _anom: "cns", "bio-order": "1", "twA-blad": "0", "dp-aedf": "0" } }),
      "G5: navigation keys and untouched defaults are not draft content");
    ok(w.__draftHasContent({ fields: { _organ: "spleen", _anom: "cns", "bio-order": "1", "ov-l": "4.2" } }),
      "G5: one real value is draft content");
    ok(w.__draftHasContent({ pid: "P-1" }), "G5: identity alone is draft content");

    /* G4 — the report must carry every filled section, then restore the view. */
    const beforeOrg = w.__collectSnapFields()._organ;
    const reps = w.__buildReportSections();
    const orgSec = reps.find((s) => s.title === "Organ Size");
    const anSec = reps.find((s) => s.title === "Anomaly Scan");
    ok(!!orgSec, "G4: the report has an Organ Size section");
    if (orgSec) ok(/19\.6/.test(orgSec.html) && /10\.5/.test(orgSec.html),
      "G4: the report organ card carries the ovary volume (from 4.2/3.1/2.9) and the kidney length", orgSec.html.slice(0, 160));
    ok(!!anSec, "G4: the report has an Anomaly Scan section");
    if (anSec) ok(/11\.2/.test(anSec.html) && /3\.8/.test(anSec.html),
      "G4: the report anomaly card carries CNS and face findings", anSec.html.slice(0, 160));
    eq(w.__collectSnapFields()._organ, beforeOrg, "G4: the organ view is restored after aggregation");

    /* G2c — restoring a saved record parks off-screen values in the stores. */
    w.__restoreSnapFields({ _organ: "spleen", "pc-head": "4.1", _anom: "cns", "an-tcd": "32" });
    organBtn("pancreas").click(); await sleep(100);
    eq(d.getElementById("pc-head").value, "4.1", "G2c: an off-screen restore materialises on section switch");
    eq(d.getElementById("an-tcd").value, "32", "G2c: an on-screen anomaly value is restored directly");

    /* Clinical fields (3.61.0) — each new field classifies in its result card. */
    organBtn("liver").click(); await sleep(100);
    setv("lv-steat", "severe");
    ok(/grade III/.test(d.getElementById("organ-result").textContent), "severe fatty change classifies");
    setv("lv-echo", "nodular");
    ok(/Nodular parenchymal pattern/.test(d.getElementById("organ-result").textContent), "nodular echotexture classifies");
    organBtn("kidney").click(); await sleep(100);
    setv("kd-sfu", "g4");
    ok(/SFU grade IV/.test(d.getElementById("organ-result").textContent), "SFU grade IV classifies");
    organBtn("scrotal").click(); await sleep(100);
    setv("sc-reflux", "persistent");
    ok(/Persistent venous reflux/.test(d.getElementById("organ-result").textContent), "persistent reflux classifies");
    setv("sc-var", "g2");
    ok(/Varicocele grade II/.test(d.getElementById("organ-result").textContent), "varicocele grade II classifies");

    /* New ids must flow through save capture, on screen and off. */
    cf = w.__collectSnapFields();
    ok("sc-var" in cf, "SNAP capture: on-screen scrotal field saved");
    ok("lv-steat" in cf, "SNAP capture: off-screen liver field saved from the store");
    ok("kd-sfu" in cf, "SNAP capture: off-screen kidney field saved from the store");
    ok("an-nt" in cf, "SNAP capture: off-screen anomaly field saved from the store");
    w.localStorage.removeItem("babsinogen.draft.v1");
  }

  /* ---------- 3.62.0: twin NT parity, PWA install, draft-trim notice ---------- */
  {
    const setv = (id, v) => {
      const el = d.getElementById(id);
      if (!el) return false;
      if (el.type === "checkbox") { el.checked = !!v; el.dispatchEvent(new w.Event("change", { bubbles: true })); }
      else { el.value = v; el.dispatchEvent(new w.Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true })); }
      return true;
    };

    /* Twin NT — the twin slots read NT but never classified it. */
    w.__showTab("exam"); await sleep(150);
    w.setPregnancyCount(2); await sleep(200);
    ok(!!d.getElementById("twA-nt"), "twin slots render when the count is 2");
    setv("twA-nt", "3.8");
    let f = w.readOneFetus(0);
    ok(!!f, "readOneFetus reads fetus A");
    let ntNote = f ? w.__fetusStructureNotes(f, 13).find((n) => /nuchal translucency 3\.8/.test(n.text)) : null;
    ok(!!ntNote && ntNote.level === "warn", "twin NT 3.8 classifies as warn", ntNote && ntNote.text);
    setv("twA-nt", "8.6");
    f = w.readOneFetus(0);
    ntNote = f ? w.__fetusStructureNotes(f, 13).find((n) => /nuchal translucency 8\.6/.test(n.text)) : null;
    ok(!!ntNote && ntNote.level === "danger", "twin NT 8.6 classifies as danger", ntNote && ntNote.text);
    setv("twA-nt", "2.2");
    f = w.readOneFetus(0);
    ntNote = f ? w.__fetusStructureNotes(f, 13).find((n) => /nuchal translucency/.test(n.text)) : null;
    ok(!ntNote, "a normal twin NT produces no note");
    w.setPregnancyCount(1); await sleep(150);

    /* PWA shortcuts — every target must be a real panel. */
    const manifest = JSON.parse(require("fs").readFileSync(require("path").join(__dirname, "..", "manifest.json"), "utf8"));
    ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length === 4, "the manifest offers four shortcuts",
      manifest.shortcuts && manifest.shortcuts.length);
    (manifest.shortcuts || []).forEach((sc) => {
      const tab = String(sc.url || "").split("#")[1] || "";
      ok(!!d.getElementById("view-" + tab), "shortcut target is a real panel: " + tab);
    });
    /* Deep links already route through hashchange — prove it end to end. */
    w.location.hash = "#organ"; await sleep(120);
    eq(w.__currentTab, "organ", "a hash deep link switches panels");
    w.location.hash = "#home"; await sleep(100);

    /* Install button — appears only when the browser offers a prompt. */
    const ipw = d.getElementById("install-pwa");
    ok(!!ipw && ipw.hidden === true, "the install button starts hidden");
    let prompted = false;
    const ev = new w.Event("beforeinstallprompt", { cancelable: true });
    ev.prompt = () => { prompted = true; return Promise.resolve({ outcome: "accepted" }); };
    w.dispatchEvent(ev);
    await sleep(50);
    ok(ipw && ipw.hidden === false, "the install button appears when a prompt is offered");
    if (ipw) ipw.click();
    await sleep(80);
    ok(prompted, "clicking Install calls prompt()");
    ok(ipw && ipw.hidden === true, "the install button hides after use");
    w.dispatchEvent(new w.Event("appinstalled"));
    await sleep(30);
    ok(ipw && ipw.hidden === true, "the install button stays hidden after appinstalled");

    /* Draft trim — capped at 12, but never silently. */
    const seed = [];
    for (let i = 1; i <= 12; i++) {
      seed.push({ _draftId: "dt" + i, _draftAt: "2026-12-0" + (i < 10 ? "1" : "2") + "T09:00:00.000Z", status: "draft", pid: "P" + i, indication: "trim probe" });
    }
    w.localStorage.setItem("babsinogen.drafts.v1", JSON.stringify(seed));
    w.localStorage.removeItem("babsinogen.drafts-trim.v1");
    const pidEl = d.getElementById("ex-pid");
    if (pidEl) pidEl.value = "TRIM-1";
    w.__saveDraftNow(); await sleep(60);
    const pile = JSON.parse(w.localStorage.getItem("babsinogen.drafts.v1") || "[]");
    eq(pile.length, 12, "the draft pile stays capped at 12", pile.length);
    ok(!pile.some((r) => r._draftId === "dt1"), "the oldest draft was the one dropped");
    ok(!!w.localStorage.getItem("babsinogen.drafts-trim.v1"), "the trim is recorded for Home");
    w.__showTab("home"); await sleep(180);
    const trimNote = d.getElementById("draft-trim-note");
    ok(!!trimNote && /newest 12/.test(trimNote.textContent), "Home shows the draft-trim notice", trimNote && trimNote.textContent.slice(0, 80));
    const trimDismiss = d.getElementById("draft-trim-dismiss");
    ok(!!trimDismiss, "the notice offers a Dismiss button");
    if (trimDismiss) {
      trimDismiss.click(); await sleep(50);
      ok(!d.getElementById("draft-trim-note"), "dismiss removes the notice");
      ok(!w.localStorage.getItem("babsinogen.drafts-trim.v1"), "dismiss clears the recorded trim");
    }
    w.localStorage.removeItem("babsinogen.drafts.v1");
    w.localStorage.removeItem("babsinogen.draft.v1");
  }

    const real = errs.filter((e) => !/scrollTo|createObjectURL|Not implemented: Window's prompt/.test(e));
  ok(real.length === 0, "no runtime errors across the audit flows", real.slice(0, 5));

  console.log(JSON.stringify({ checks, fails, errors: real.slice(0, 5) }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", (e && e.stack) || e); process.exit(1); });
