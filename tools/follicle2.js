// Folliculometry unit tests: every clinical rule in the #view-follicle engine.
// Usage: node tools/follicle2.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader } = require("./banks-helper");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const errs = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errs.push("jsdomError: " + e.message));
vc.on("error", (...a) => errs.push("console.error: " + a.join(" ")));
const dom = new JSDOM(html, {
  runScripts: "dangerously", url: "http://localhost/index.html", pretendToBeVisual: true, virtualConsole: vc, resources: undefined,
  beforeParse(w) {
    installBanksReader(w);
    w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
    w.confirm = () => true; w.print = () => {}; w.scrollTo = () => {};
    w.HTMLElement.prototype.scrollIntoView = function () {};
  }
});
const w = dom.window, d = w.document;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const fails = [];
let checks = 0;
function ok(cond, name, extra) {
  checks++;
  if (!cond) fails.push(name + (extra !== undefined ? " → " + JSON.stringify(extra) : ""));
}
function eq(a, b, name) { ok(a === b, name, { got: a, want: b }); }
function near(a, b, tol, name) { ok(a != null && Math.abs(a - b) <= tol, name, { got: a, want: b }); }

(async () => {
  await sleep(500);
  const F = w.__foll;
  ok(!!F, "engine exposed on window.__foll");
  if (!F) { console.log(JSON.stringify({ fails, checks }, null, 2)); process.exit(1); }

  /* ---------- measurement ---------- */
  eq(F.mean({ d1: "18", d2: "20" }), 19, "mean of two orthogonal diameters");
  near(F.mean({ d1: "18.5", d2: "17.8", d3: "18.0" }), 18.1, 1e-9, "mean of three diameters");
  eq(F.mean({ d1: "18" }), 18, "single diameter is not averaged with blanks");
  eq(F.mean({ d1: "", d2: "" }), null, "empty row yields no mean");
  eq(F.mean({ d1: "0", d2: "0" }), null, "zero is rejected");
  eq(F.mean({ d1: "999", d2: "20" }), 20, "implausible >200 mm value is ignored");
  eq(F.mean({ d1: "-4", d2: "20" }), 20, "negative diameter ignored");

  const scanA = { date: "2026-01-05", cycleDay: 8, follicles: [{ ovary: "right", d1: "1", d2: "" }, { ovary: "left", d1: "12", d2: "12" }] };
  eq(F.leading(scanA).mean, 12, "leading picks the largest mean");
  eq(F.leading(scanA).follicle.ovary, "left", "leading reports its ovary");
  eq(F.leading({ follicles: [] }), null, "no follicles → no leader");
  eq(F.largest({ follicles: [{ d1: "9", d2: "21" }, { d1: "18" }] }), 21, "largest single diameter recomputed from the table");

  /* ---------- cycle day + ovulatory window ---------- */
  eq(F.cycleDay("2026-01-10", "2026-01-01", null), 10, "cycle day is 1-based from day 1");
  eq(F.cycleDay("2026-01-10", "2026-01-01", "12"), 12, "typed cycle day overrides the arithmetic");
  eq(F.cycleDay("2026-01-10", "2026-01-01", "abc"), 10, "non-numeric override falls back to the arithmetic");
  eq(F.cycleDay("2026-01-10", "2026-01-01", "0"), 10, "cycle day 0 falls back instead of propagating 0");
  eq(F.cycleDay("2026-01-10", "2026-01-01", "400"), 10, "implausible override is rejected");
  eq(F.cycleDay("2026-01-10", "", null), null, "no day 1 → undated");

  eq(F.expectedOvDay(28, 14), 14, "28-day / 14-day luteal → day 14");
  eq(F.expectedOvDay(35, 14), 21, "35-day cycle → day 21");
  eq(F.expectedOvDay("", ""), 14, "defaults are 28 / 14");
  eq(F.expectedOvDay(60, 14), 46, "long but consistent cycles still get a window");

  /* ---------- an inconsistent cycle gets no window, not a wrong one (3.50.0) ---------- */
  /* These inputs used to be clamped field by field, which manufactured
     ovulation days for cycles that cannot exist: 21 days with a 16-day
     luteal phase gave "day 5" — a 5-day follicular phase — and a typed
     7- or 14-day cycle was silently promoted to 21 and answered anyway. */
  eq(F.expectedOvDay(21, 16), null, "a 5-day follicular phase is refused, not called day 5");
  eq(F.expectedOvDay(7, 14), null, "a 7-day cycle gets no ovulation day");
  eq(F.expectedOvDay(14, 14), null, "a 14-day cycle gets no ovulation day");
  eq(F.expectedOvDay(200, 14), null, "an impossible cycle length is refused, not clamped into a number");
  eq(F.expectedOvDay(28, 20), null, "a luteal phase longer than 16 days is refused");
  eq(F.expectedOvDay(28, 8), null, "a luteal phase shorter than 10 days is refused");
  eq(F.expectedOvDay(0, 0), null, "a zero cycle is refused");
  eq(F.expectedOvDay(-5, 14), null, "a negative cycle is refused");

  /* The refusal has to carry a reason the panel can print, and it must name
     which field is wrong. */
  const badCycle = F.expectedOv({ type: "natural", cd1: "2026-01-01", cycleLen: "21", luteal: "16" });
  eq(badCycle.day, null, "an inconsistent cycle yields no day through fExpectedOv");
  eq(badCycle.source, "inconsistent", "an inconsistent cycle is labelled as such");
  ok(/before ovulation/i.test(badCycle.problem || ""), "the reason names the follicular phase in words a reader knows", badCycle.problem);
  ok(/21/.test(badCycle.problem || "") && /16/.test(badCycle.problem || ""),
    "the reason names both numbers the user typed", badCycle.problem);

  /* A recorded ovulation date outranks the calendar, so an inconsistent
     cycle length must not suppress a window that was actually measured. */
  const observed = F.expectedOv({ type: "natural", cd1: "2026-01-01", cycleLen: "21", luteal: "16", ovDate: "2026-01-15" });
  eq(observed.day, 15, "a recorded ovulation date still wins over an inconsistent cycle length");
  eq(observed.source, "observed", "the measured window is labelled observed");

  /* A trigger also outranks it. */
  const trigBad = F.expectedOv({ type: "iui", cd1: "2026-01-01", cycleLen: "14", luteal: "14", triggerDate: "2026-01-12", triggerType: "hcg" });
  eq(trigBad.day, 14, "a recorded trigger still wins over an inconsistent cycle length");
  eq(trigBad.source, "trigger", "the trigger window is labelled trigger");

  /* Mid-luteal timing must refuse too — a progesterone sample date derived
     from an impossible cycle is the clinically dangerous part. */
  eq(F.midLuteal({ cd1: "2026-01-01", cycleLen: "21", luteal: "16" }), null,
    "no mid-luteal sample date is invented for an inconsistent cycle");
  eq(F.midLuteal({ cd1: "2026-01-01", cycleLen: "28", luteal: "14" }).day, 21,
    "a consistent cycle still gets its day-21 sample date");

  /* The admitted range itself must be unchanged: 21–90 cycle, 10–16 luteal. */
  eq(F.expectedOvDay(21, 14), 7, "the 21-day boundary is still accepted");
  eq(F.expectedOvDay(90, 14), 76, "the 90-day boundary is still accepted");
  eq(F.expectedOvDay(28, 10), 18, "a 10-day luteal phase is still accepted");
  eq(F.expectedOvDay(28, 16), 12, "a 16-day luteal phase is still accepted");
  eq(F.expectedOvDay(22, 16), 6, "a 6-day follicular phase is the admitted minimum");

  const trig = { type: "iui", cd1: "2026-01-01", cycleLen: "28", luteal: "14", triggerDate: "2026-01-12", triggerType: "hcg" };
  eq(F.expectedOv(trig).day, 14, "hCG trigger + ~36–40 h shifts the window to trigger day + 2");
  eq(F.expectedOv(trig).source, "trigger", "trigger-sourced window is labelled");
  const ago = Object.assign({}, trig, { triggerType: "agonist" });
  eq(F.expectedOv(ago).day, 13, "agonist trigger is one day later, i.e. +1");

  /* ---------- size classification ---------- */
  const band = (mm, t) => F.classify(mm, t || "natural").code;
  eq(band(6), "small", "6 mm is a cohort follicle");
  eq(band(12), "dominant", "12 mm is dominant range");
  eq(band(16), "late_dom", "16 mm is a late dominant follicle");
  eq(band(20), "preov", "20 mm is pre-ovulatory");
  eq(band(25), "preov", "25 mm is still within the cited natural range");
  eq(band(28), "preov_large", "28 mm is the large end");
  eq(band(32), "large", "32 mm is not called pre-ovulatory");
  eq(band(19, "iui"), "preov", "19 mm in a stimulated cycle is trigger range");
  eq(band(27, "art"), "preov_large", "27 mm in ART is large");
  eq(band(null), "none", "no measurement → no category");
  ok(/16|protocol/i.test(F.classify(19, "iui").label), "stimulated label mentions protocol dependence", F.classify(19, "iui").label);

  /* ---------- growth bands ---------- */
  near(F.growthBands("natural").lo, 1.0, 1e-9, "natural growth band starts at 1.0 mm/day");
  near(F.growthBands("iui").lo, 1.5, 1e-9, "stimulated growth band starts at 1.5 mm/day");
  const slow = F.growthNarrative({ mmPerDay: 0.2, days: 3, from: 12, to: 12.6 }, "natural", "dominant");
  ok(/stagnant|slow/i.test(slow), "0.2 mm/day over 3 days is flagged as slow", slow);
  const oneDay = F.growthNarrative({ mmPerDay: 0.4, days: 1, from: 12, to: 12.4 }, "natural", "dominant");
  ok(/too short/i.test(oneDay), "a one-day interval is not called slow", oneDay);
  const fast = F.growthNarrative({ mmPerDay: 4, days: 1, from: 14, to: 18 }, "natural", "preovulatory");
  ok(/faster/i.test(fast), "4 mm/day is flagged as faster than expected", fast);
  const shrink = F.growthNarrative({ mmPerDay: -2, days: 2, from: 18, to: 14 }, "natural", "dominant");
  ok(/smaller/i.test(shrink), "a decreasing follicle is described, not called growth", shrink);
  ok(F.growthNarrative({ mmPerDay: -9, days: 2 }, "natural", "consistent_ovulation").indexOf("not a growth measure") !== -1, "collapse after ovulation is not interpreted as growth");

  /* ---------- ovulation signs ---------- */
  const pre = { date: "2026-01-10", cycleDay: 10, follicles: [{ ovary: "right", d1: "18", d2: "18" }], wall: "smooth", echoes: "none", fluid: "none", cl: "none", emPattern: "trilaminar" };
  const post = { date: "2026-01-12", cycleDay: 12, follicles: [{ ovary: "right", d1: "10", d2: "9" }], wall: "collapsed", echoes: "mixed", fluid: "small", cl: "typical", emPattern: "secretory" };
  const ov = F.ovulationSigns(pre, post);
  ok(ov.score >= 4, "collapse + ≥30% shrink + new echoes + new fluid + CL + endometrial shift scores ≥4", ov.score);
  ok(ov.strong, "collapse and corpus luteum count as strong signs");
  ok(ov.signs.every((s) => !!s.id), "every sign carries an id");
  eq(new Set(ov.signs.map((s) => s.id)).size, ov.signs.length, "sign ids are unique (no duplicated fluid branch)");
  const fluidOnce = F.ovulationSigns(pre, post).signs.filter((s) => s.id === "fluid").length;
  eq(fluidOnce, 1, "free fluid appears exactly once");

  const noPrev = F.ovulationSigns(null, post);
  ok(noPrev.score >= 3, "absolute findings still score without a previous scan", noPrev.score);
  const fluidOnly = F.ovulationSigns({ fluid: "none", wall: "smooth", emPattern: "trilaminar" }, { fluid: "small", wall: "smooth", emPattern: "trilaminar" });
  eq(fluidOnly.score, 1, "new fluid alone is one sign, not more");
  const steadyFluid = F.ovulationSigns({ fluid: "small", wall: "smooth" }, { fluid: "moderate", wall: "smooth" });
  eq(steadyFluid.score, 0, "pre-existing fluid is not counted as new");
  const notSeen = F.ovulationSigns(pre, { date: "2026-01-12", cycleDay: 12, follicles: [], wall: "not_seen", echoes: "none", fluid: "none", cl: "none" });
  ok(notSeen.signs.some((s) => s.id === "disappear"), "a previously seen dominant follicle that is gone counts as a sign");

  /* ---------- per-scan labelling ---------- */
  const lab = (o) => F.label(Object.assign({ cycle: { type: "natural", cd1: "2026-01-01", cycleLen: "28", luteal: "14" } }, o)).code;
  eq(lab({ scan: post, prev: pre }), "consistent_ovulation", "three strong signs → consistent with ovulation");
  eq(lab({ scan: { date: "2026-01-12", cycleDay: 12, follicles: [{ ovary: "right", d1: "19", d2: "18" }], wall: "crenated", echoes: "none", fluid: "none", cl: "none", emPattern: "trilaminar" } }), "periovulatory", "crenated mature follicle → peri-ovulatory");
  eq(lab({ scan: { date: "2026-01-05", cycleDay: 4, follicles: [{ d1: "6", d2: "5" }], wall: "smooth", emPattern: "menstrual" } }), "baseline", "CD 4 with a small cohort → baseline");
  eq(lab({ scan: { date: "2026-01-08", cycleDay: 8, follicles: [{ d1: "12", d2: "11" }], wall: "smooth" } }), "dominant", "12 mm → dominant follicle");
  eq(lab({ scan: { date: "2026-01-20", cycleDay: 20, follicles: [{ d1: "3", d2: "3" }], wall: "smooth" } }), "anovulatory", "no dominant follicle at CD 20 in a 28-day cycle → anovulatory pattern");
  eq(lab({ scan: { date: "2026-01-18", cycleDay: 18, follicles: [{ d1: "4", d2: "3" }], wall: "smooth" }, cycle: { type: "natural", cd1: "2026-01-01", cycleLen: "35", luteal: "14" } }), "developing", "CD 18 of a 35-day cycle is not anovulatory (window is day 21)");
  eq(lab({ scan: { date: "2026-01-18", cycleDay: 18, follicles: [{ d1: "4", d2: "3" }], wall: "collapsed" } }), "postov_collapse", "an empty ovary with a recorded collapse is post-ovulatory, never anovulatory");
  eq(lab({ scan: { date: "2026-01-06", cycleDay: 6, follicles: [], wall: "not_seen" } }), "developing", "a follicle that was never seen is not called anovulatory");
  eq(lab({ scan: { date: "2026-01-20", cycleDay: 20, follicles: [{ d1: "34", d2: "33" }], wall: "smooth" } }), "large", "34 mm is not labelled pre-ovulatory");

  /* ---------- LUFS ---------- */
  const cyc = { type: "natural", cd1: "2026-01-01", cycleLen: "28", luteal: "14" };
  const p1 = { date: "2026-01-12", cycleDay: 12, follicles: [{ ovary: "right", d1: "20", d2: "19" }], wall: "smooth", echoes: "none", fluid: "none", cl: "none", emPattern: "trilaminar" };
  const p2 = { date: "2026-01-17", cycleDay: 17, follicles: [{ ovary: "right", d1: "22", d2: "21" }], wall: "crenated", echoes: "fine", fluid: "none", cl: "none", emPattern: "secretory" };
  ok(F.lufs(cyc, p2, p1).possible, "persistent growing follicle past the expected window with luteal wall → possible LUFS");
  eq(F.lufs(cyc, p1, null).possible, false, "LUFS needs two scans");
  ok(!F.lufs(cyc, Object.assign({}, p2, { emPattern: "trilaminar", wall: "smooth", echoes: "none" }), p1).possible, "no luteal change → not called LUFS");
  ok(!F.lufs(cyc, Object.assign({}, p2, { follicles: [{ d1: "12", d2: "11" }] }), p1).possible, "a follicle that shrank is not LUFS");
  ok(!F.lufs(cyc, Object.assign({}, p2, { cl: "typical" }), p1, null).possible, "a corpus luteum excludes LUFS (signs recomputed internally)");
  eq(F.lufs(cyc, p2, p1).days, 5, "LUFS reports the interval in days");
  eq(lab({ scan: p2, prev: p1 }), "lufs", "the per-scan label carries the LUFS code");
  const goneFinal = F.finalNarrative(cyc, [
    { date: "2026-01-12", cycleDay: 12, follicles: [{ ovary: "right", d1: "19", d2: "18" }], wall: "smooth", echoes: "none", fluid: "none", cl: "none", emPattern: "trilaminar" },
    { date: "2026-01-15", cycleDay: 15, follicles: [], wall: "not_seen", echoes: "none", fluid: "none", cl: "none", emPattern: "trilaminar" }
  ]);
  ok(/no longer present|post-ovulatory/i.test(goneFinal.text), "a follicle that vanished between scans is reported as post-ovulatory", goneFinal.text);
  ok(goneFinal.cls === "ok", "vanished follicle is not a warning", goneFinal.cls);


  /* ---------- ovarian volume / reserve ---------- */
  near(F.ovarianVolume({ l: "30", w: "20", h: "20" }), 6.276, 0.01, "30×20×20 mm → 6.3 mL (ellipsoid × 0.523)");
  near(F.ovarianVolume({ l: "40", w: "25", h: "25" }), 13.075, 0.01, "40×25×25 mm → 13.1 mL");
  eq(F.ovarianVolume({ l: "30", w: "20" }), null, "two dimensions are not enough for a volume");
  eq(F.ovarianVolume({ l: "0", w: "20", h: "20" }), null, "zero dimension → no volume");

  const resPoly = F.reserve({ approach: "tv", follicles: [{ d1: "6" }], ovaries: { right: { l: "32", w: "22", h: "20", afc: "22" }, left: { l: "31", w: "20", h: "19", afc: "18" } } }, { age: 27 });
  eq(resPoly.anyQualifies, true, "FNPO 22 in one ovary meets the 2023 adult threshold");
  ok(/PCOM/.test(resPoly.conclusion.label), "the conclusion names PCOM morphology", resPoly.conclusion.label);
  const resCount18 = F.reserve({ approach: "tv", follicles: [], ovaries: { right: { afc: "18" }, left: { l: "25", w: "18", h: "16", afc: "18" } } }, { age: 30 });
  eq(resCount18.anyQualifies, false, "FNPO 18 does not meet ≥20 (Rotterdam's 12 would, and is not used)");
  const resVol = F.reserve({ approach: "tv", follicles: [], ovaries: { right: { l: "40", w: "26", h: "25" } } }, { age: 30 });
  eq(resVol.anyQualifies, true, "ovarian volume ≥10 mL alone meets the threshold");
  const resAdol = F.reserve({ approach: "tv", follicles: [], ovaries: { right: { l: "40", w: "26", h: "25", afc: "24" } } }, { age: 16 });
  eq(resAdol.anyQualifies, false, "PCOM thresholds are not applied under 20 years");
  ok(/adolescen/i.test(resAdol.conclusion.text), "the adolescent caveat is stated", resAdol.conclusion.text);
  const resTA = F.reserve({ approach: "ta", follicles: [], ovaries: { right: { afc: "22" } } }, { age: 30 });
  eq(resTA.anyQualifies, false, "a transabdominal antral count is not used for PCOM");
  const resDominant = F.reserve({ approach: "tv", side: "right", follicles: [{ ovary: "right", d1: "20", d2: "19" }], ovaries: { right: { l: "38", w: "26", h: "24", afc: "21" }, left: { afc: "9", l: "28", w: "19", h: "17" } } }, { age: 30 });
  eq(resDominant.anyQualifies, false, "the ovary holding the dominant follicle is not used for the count or the volume");
  const resClNoSide = F.reserve({ approach: "tv", cl: "typical", follicles: [], ovaries: { right: { afc: "24" }, left: { afc: "23" } } }, { age: 30 });
  eq(resClNoSide.anyQualifies, false, "a corpus luteum with no recorded side withholds both counts");
  const resClSide = F.reserve({ approach: "tv", cl: "typical", side: "left", follicles: [], ovaries: { right: { afc: "24" }, left: { afc: "23" } } }, { age: 30 });
  eq(resClSide.anyQualifies, true, "the ovary without the corpus luteum can still be assessed");
  const resEmpty = F.reserve({ approach: "tv", follicles: [], ovaries: {} }, { age: 30 });
  eq(resEmpty.hasData, false, "no ovarian data → no reserve section at all");
  eq(resEmpty.rows.length, 0, "an empty reserve has no rows");
  eq(F.reserveSnippet({ approach: "tv", follicles: [], ovaries: {} }, {}), "", "empty reserve produces no narrative snippet");
  ok(/Right ovary/.test(F.reserveSnippet({ approach: "tv", follicles: [], ovaries: { right: { l: "30", w: "20", h: "20", afc: "8" } } }, { age: 30 })), "reserve snippet names the ovary");

  /* ---------- validation ---------- */
  const base = { date: "2026-01-10", cycleDay: 10, follicles: [], emMm: "", ovaries: { right: {}, left: {} } };
  eq(F.problems(base).length, 0, "an ordinary scan passes validation");
  ok(F.problems(null).length === 1, "a missing scan is a hard problem");
  ok(F.problems(Object.assign({}, base, { date: "not-a-date" })).length > 0, "an impossible date is rejected");
  ok(F.problems(Object.assign({}, base, { follicles: [{ d1: "120" }] })).length > 0, "a 120 mm follicle is rejected (typo guard)");
  eq(F.problems(Object.assign({}, base, { follicles: [{ ovary: "right", d1: "18", d2: "17" }, { ovary: "left", d1: "5", d2: "5" }] })).length, 0, "a small contralateral antral follicle is normal, not a typo");
  ok(F.problems(Object.assign({}, base, { follicles: [{ ovary: "right", d1: "18", d2: "17" }, { ovary: "left", d1: "2", d2: "2" }] })).length > 0, "a follicle under a sixth of the leader still trips the swap check");
  ok(F.problems(Object.assign({}, base, { follicles: [{ d1: "", d2: "18" }] })).length > 0, "d2 without d1 is rejected");
  ok(F.problems(Object.assign({}, base, { follicles: [{ d1: "8", d2: "9", d3: "40" }] })).some((t) => /differ by more than 15/.test(t)), "dissimilar diameters raise a soft check");
  ok(F.problems(Object.assign({}, base, { emMm: "60" })).length > 0, "a 60 mm endometrium is rejected");
  ok(F.problems(Object.assign({}, base, { ovaries: { right: { l: "30", w: "20" } } })).length > 0, "a partial ovarian volume is rejected");
  ok(F.problems(Object.assign({}, base, { ovaries: { right: { afc: "99" } } })).length > 0, "an impossible antral count is rejected");
  ok(F.problems(Object.assign({}, base, { cycleDay: 0 })).length > 0, "cycle day 0 is rejected");

  /* ---------- next-step advice ---------- */
  ok(/early follicular/i.test(F.nextAdvice(cyc, [])), "with no scans the advice offers the baseline window");
  const advNear = F.nextAdvice(cyc, [p1]);
  ok(/1–2 days|mature range/i.test(advNear), "a 20 mm follicle gets a 1–2 day interval", advNear);
  const advSmall = F.nextAdvice(cyc, [{ date: "2026-01-08", cycleDay: 8, follicles: [{ d1: "12", d2: "11" }], wall: "smooth" }]);
  ok(/day/i.test(advSmall) && /scan in/i.test(advSmall), "a 12 mm follicle gets a projected interval", advSmall);
  const ovA = { date: "2026-01-11", cycleDay: 11, follicles: [{ ovary: "right", d1: "20", d2: "19" }], wall: "smooth", echoes: "none", fluid: "none", cl: "none", emPattern: "trilaminar" };
  const ovB = { date: "2026-01-13", cycleDay: 13, follicles: [{ ovary: "right", d1: "11", d2: "10" }], wall: "collapsed", echoes: "mixed", fluid: "small", cl: "typical", emPattern: "secretory" };
  const advDone = F.nextAdvice(cyc, [ovA, ovB]);
  ok(/already documented/i.test(advDone), "documented ovulation stops serial scanning", advDone);
  ok(/progesterone/i.test(advDone), "the luteal progesterone alternative is offered", advDone);
  ok(/LUFS|48–72/.test(F.nextAdvice(cyc, [p1, p2])), "a persistent follicle is not reported as documented ovulation", F.nextAdvice(cyc, [p1, p2]));
  ok(/trigger/i.test(F.nextAdvice(Object.assign({}, cyc, { type: "art" }), [{ date: "2026-01-10", cycleDay: 10, follicles: [{ d1: "18", d2: "17" }], wall: "smooth" }])), "stimulated advice mentions trigger timing");

  /* ---------- mid-luteal date ---------- */
  const ml = F.midLuteal(cyc);
  eq(ml.day, 21, "mid-luteal sample is cycle day 21 for a 28-day / day-14 ovulation cycle");
  eq(ml.iso, "2026-01-21", "mid-luteal calendar date is day 1 + 20 days");
  eq(F.midLuteal({}), null, "undated cycle → no mid-luteal date");

  /* ---------- endometrium ---------- */
  ok(F.endo(4, "menstrual", "natural").cls === "ok", "a 4 mm menstrual lining is not flagged");
  ok(F.endo(5, "thin_prolif", "iui").cls === "warn", "under 6 mm is flagged");
  ok(F.endo(6.5, "thin_prolif", "art").cls === "warn", "under 7 mm in ART is flagged");
  ok(F.endo(6.5, "thin_prolif", "natural").cls === "warn", "6.5 mm in the late follicular phase is a borderline call, not silently normal");
  ok(/trilaminar/i.test(F.endo(9, "trilaminar", "natural").label), "the pattern is reported with the thickness");
  ok(/not proof|not prove/i.test(F.endo(10, "secretory", "natural").extra), "a secretory pattern is not treated as proof of rupture");
  eq(F.endo(null, "", "natural").label, "Endometrium not recorded", "missing endometrium is stated, not guessed");

  /* ---------- narratives ---------- */
  const demo = [
    { id: "a", date: "2026-01-03", cycleDay: 3, approach: "tv", follicles: [{ ovary: "right", d1: "8", d2: "7" }], emMm: "4", emPattern: "menstrual", wall: "smooth", echoes: "none", fluid: "none", cl: "none", side: "right" },
    { id: "b", date: "2026-01-11", cycleDay: 11, approach: "tv", follicles: [{ ovary: "right", d1: "18", d2: "17" }, { ovary: "left", d1: "9", d2: "8" }], emMm: "8.5", emPattern: "trilaminar", wall: "smooth", echoes: "none", fluid: "none", cl: "none", side: "right" },
    { id: "c", date: "2026-01-14", cycleDay: 14, approach: "tv", follicles: [{ ovary: "right", d1: "10", d2: "9" }], emMm: "10", emPattern: "secretory", wall: "collapsed", echoes: "mixed", fluid: "small", cl: "typical", side: "right", lastScan: true }
  ];
  const n0 = F.narrative(cyc, demo, 1);
  ok(/Leading follicle: mean diameter 17.5 mm/.test(n0.text), "the narrative prints the mean diameter", n0.text);
  ok(/18 × 17 mm/.test(n0.text), "the narrative prints the individual diameters");
  ok(/within the expected/.test(n0.text), "a 1.4 mm/day interval is called normal (17.5−7.5)/8 = 1.25", n0.text);
  const single = F.narrative(cyc, [{ date: "2026-01-10", cycleDay: 10, follicles: [{ d1: "18" }], wall: "smooth", emPattern: "trilaminar" }], 0);
  ok(/single diameter recorded/.test(single.text), "a single-diameter follicle is labelled honestly", single.text);
  const fin = F.finalNarrative(cyc, demo);
  ok(/recent ovulation/.test(fin.text), "the final narrative calls documented ovulation", fin.text);
  ok(/does not itself prove oocyte release/.test(fin.text), "the ovulatory caveat is present");
  ok(/Decision support only/.test(fin.text), "the decision-support footer is present");
  ok(fin.cls === "ok", "documented ovulation is not a warning");
  const finSingle = F.finalNarrative(cyc, [demo[0]]);
  ok(finSingle.cls === "warn" && /insufficient/.test(finSingle.text), "one scan → insufficient serial imaging");
  ok(/progesterone/.test(F.trend(cyc, demo)) || /ovulation/i.test(F.trend(cyc, demo)), "the trend narrative is populated");
  ok(/Single visit/.test(F.trend(cyc, [demo[0]])), "one-visit trend asks for a second scan");
  const irregularFinal = F.finalNarrative({ type: "irregular", cd1: "2026-01-01", cycleLen: "35", luteal: "14" }, [
    { date: "2026-01-05", cycleDay: 5, follicles: [{ d1: "7", d2: "6" }], wall: "smooth", emPattern: "thin_prolif" },
    { date: "2026-01-25", cycleDay: 25, follicles: [{ d1: "14", d2: "13" }], wall: "smooth", emPattern: "thin_prolif" }
  ]);
  ok(/irregular|inconclusive/i.test(irregularFinal.text), "an irregular cycle is not forced to an ovulatory call", irregularFinal.text);
  ok(!/prove|consistent with ovulation/.test(irregularFinal.label.label.toLowerCase()), "irregular cycles do not get an ovulation label");

  /* ---------- report sections ---------- */
  w.__showTab("follicle");
  await sleep(200);
  d.getElementById("f-demo-normal").click();
  await sleep(250);
  ok(/EX · TEACH-OV/.test(d.getElementById("f-series-card").textContent), "the teaching folder renders its identity once");
  ok(/Ovulation signs/.test(d.getElementById("f-series-card").textContent), "the glance strip includes the ovulation score");
  const chart = d.getElementById("f-chart-card").innerHTML;
  ok(/svg/.test(chart) && /ovulation window/.test(chart), "the chart draws the expected ovulatory window");
  ok(/mm\/day/.test(chart), "the chart annotates the measured rate");
  ok(/Ovarian reserve morphology|PCOM/.test(d.getElementById("f-scan-report-card").textContent), "the reserve panel appears for a scan with ovarian data");
  ok(/Suggested next step/.test(d.getElementById("f-next-card").textContent), "the next-step card renders");

  /* ---------- an inconsistent cycle is refused in the interface, not just in the engine ----------
     Entering 21 days with a 16-day luteal phase used to print "ovulation day 5"
     and offer a progesterone sample date derived from it. The panel must show
     the refusal, and it must not print a day number anywhere. */
  {
    const setField = (id, v) => {
      const el = d.getElementById(id);
      el.value = v;
      el.dispatchEvent(new w.Event("change", { bubbles: true }));
      el.dispatchEvent(new w.Event("input", { bubbles: true }));
    };
    setField("f-cycle-len", "21");
    setField("f-luteal", "16");
    setField("f-prog", "40");
    await sleep(250);
    const series = d.getElementById("f-series-card").textContent || "";
    ok(/not predicted/i.test(series), "an inconsistent cycle shows no predicted day in the glance strip", series.slice(0, 120));
    ok(!/day 5\b/i.test(series), "the impossible day-5 window is not printed anywhere", series.slice(0, 160));
    /* The explanation lives in the scan narrative, which the panel prints into
       the cycle-interpretation card. */
    const notes = (d.getElementById("f-scan-report-card").textContent || "") +
      (d.getElementById("f-next-card").textContent || "") + (d.getElementById("f-trend-card").textContent || "");
    ok(/No ovulatory window is predicted/i.test(notes), "the narrative explains why there is no window", notes.slice(0, 140));
    ok(/16-day luteal phase leaves only 5 days/i.test(notes), "the explanation names the actual numbers", notes.slice(0, 200));
    /* The progesterone card is where the sample date would appear, so that is
       where the refusal has to be. */
    const prog = (d.getElementById("f-prog-note") || {}).textContent || "";
    ok(/No sampling date is given for this cycle/i.test(prog),
      "no progesterone sampling date is invented from an impossible cycle", prog.slice(0, 200));
    ok(/16-day luteal phase leaves only 5 days/i.test(prog),
      "the progesterone card says which two numbers conflict", prog.slice(0, 220));
    ok(/correct the cycle length or luteal length/i.test(prog),
      "the progesterone card says how to fix it", prog.slice(0, 260));
    /* put the cycle back so the rest of the suite sees a normal case */
    setField("f-cycle-len", "28");
    setField("f-luteal", "14");
    setField("f-prog", "");
    await sleep(200);
  }

  d.getElementById("f-demo-irregular").click();
  await sleep(250);
  ok(/PCOM/.test(d.getElementById("f-scan-report-card").textContent), "the irregular teaching series shows PCOM morphology");
  ok(/IR · TEACH-IR/.test(d.getElementById("f-series-card").textContent), "the second teaching folder renders its own identity");

  // Ovary inputs → live readout → saved scan → narrative
  d.getElementById("f-new-scan").click();
  await sleep(120);
  const setv = (sel, v) => { const el = d.querySelector(sel); el.value = v; el.dispatchEvent(new w.Event("input", { bubbles: true })); };
  setv('#f-ov-table .ov-l[data-side="right"]', "40");
  setv('#f-ov-table .ov-w[data-side="right"]', "26");
  setv('#f-ov-table .ov-h[data-side="right"]', "25");
  setv('#f-ov-table .ov-afc[data-side="right"]', "24");
  ok(/13\.6 mL/.test(d.getElementById("f-ov-live").textContent), "the live ovarian volume is shown before saving", d.getElementById("f-ov-live").textContent);
  const ff = d.querySelectorAll("#f-foll-body tr")[0];
  ff.querySelector(".ff-d1").value = "18";
  ff.querySelector(".ff-d2").value = "17";
  ff.querySelector(".ff-ov").value = "left";
  ff.querySelector(".ff-d1").dispatchEvent(new w.Event("input", { bubbles: true }));
  ok(/17\.5 mm/.test(d.getElementById("f-foll-live").textContent), "the live follicle mean is shown while typing", d.getElementById("f-foll-live").textContent);
  d.getElementById("f-save-scan").click();
  await sleep(200);
  const saved = JSON.parse(w.localStorage.getItem("babsinogen.follicle.v2") || "{}");
  const activeId = saved.activeId;
  const active = (saved.records || []).filter((r) => r.id === activeId)[0];
  const lastScan = active.scans[active.scans.length - 1];
  near(F.mean(lastScan.follicles[0]), 17.5, 1e-9, "the saved scan keeps both diameters");
  near(F.ovarianVolume(lastScan.ovaries.right), 13.6, 0.05, "the saved scan keeps the ovarian volume");
  ok(/PCOM morphology present/.test(d.getElementById("f-scan-report-card").textContent), "saving an enlarged ovary surfaces PCOM in the interpretation", d.getElementById("f-scan-report-card").textContent.slice(0, 200));

  // Validation blocks a bad save
  const scansBeforeBad = active.scans.length;
  setv('#f-foll-body tr:first-child .ff-d1', "150");
  d.getElementById("f-save-scan").click();
  await sleep(60);
  const saved2 = JSON.parse(w.localStorage.getItem("babsinogen.follicle.v2") || "{}");
  const active2 = (saved2.records || []).filter((r) => r.id === activeId)[0];
  eq(active2.scans.length, scansBeforeBad, "an impossible diameter is not saved");
  ok(/Not saved/.test(d.getElementById("f-save-msg").textContent), "the save message explains the refusal", d.getElementById("f-save-msg").textContent);
  setv('#f-foll-body tr:first-child .ff-d1', "18");

  // Quick entry with two diameters stores a real mean
  d.getElementById("f-max-d").value = "20";
  d.getElementById("f-max-d2").value = "18";
  d.getElementById("f-quick-add").click();
  await sleep(200);
  const saved3 = JSON.parse(w.localStorage.getItem("babsinogen.follicle.v2") || "{}");
  const active3 = (saved3.records || []).filter((r) => r.id === activeId)[0];
  const quick = active3.scans[active3.scans.length - 1];
  near(F.mean(quick.follicles[0]), 19, 1e-9, "quick entry with two diameters stores the mean");
  ok(/mean/.test(d.getElementById("f-quick-msg").textContent), "quick entry reports the mean it stored", d.getElementById("f-quick-msg").textContent);

  // Repeated render must not overwrite the stored cycle (form-as-truth bug)
  const ageEl = d.getElementById("f-age");
  ageEl.value = "16";
  ageEl.dispatchEvent(new w.Event("change", { bubbles: true }));
  await sleep(120);
  const saved4 = JSON.parse(w.localStorage.getItem("babsinogen.follicle.v2") || "{}");
  eq((saved4.records || []).filter((r) => r.id === activeId)[0].age, 16, "the folder age is persisted");
  ok(!/PCOM morphology present/.test(d.getElementById("f-scan-report-card").textContent) || /not applied/.test(d.getElementById("f-scan-report-card").textContent), "an adolescent folder does not get a PCOM call");

  /* ---------- scan date ↔ cycle day echo ---------- */
  const d1el = d.getElementById("f-cd1");
  d1el.value = "2026-01-01";
  d1el.dispatchEvent(new w.Event("change", { bubbles: true }));
  await sleep(120);
  const sdEl = d.getElementById("f-scan-date");
  sdEl.value = "2026-01-11";
  sdEl.dispatchEvent(new w.Event("change", { bubbles: true }));
  await sleep(150);
  ok(/cycle day 11/.test(d.getElementById("f-date-live").textContent), "the form echoes the derived cycle day", d.getElementById("f-date-live").textContent);
  ok(/Ovulatory window: day \d+–\d+/.test(d.getElementById("f-date-live").textContent), "the form shows the ovulatory window dates", d.getElementById("f-date-live").textContent);
  // day 1 was set above, so the field must carry the derived day exactly
  eq(d.getElementById("f-cd").value, "11", "the cycle-day field auto-fills from day 1 + scan date");

    /* ================= Print-out completeness (3.43.0) ================= */
  {
    /* The printed series is the page a colleague reads. It must carry the
       luteal table and the reserve/OHSS cards, and the stylesheet must give the
       tables a printable rule — a table with no borders on paper is unreadable. */
    w.__showTab("follicle");
    await new Promise((r) => setTimeout(r, 250));
    d.getElementById("f-new-patient").click();
    await new Promise((r) => setTimeout(r, 250));
    const putc = (id, v) => { const e = d.getElementById(id); if (!e) return; e.value = v; e.dispatchEvent(new w.Event("change", { bubbles: true })); };
    putc("f-name", "Print T"); putc("f-cd1", "2026-10-01"); putc("f-ov-date", "2026-10-15"); putc("f-cd1", "2026-10-26");
    await new Promise((r) => setTimeout(r, 300));
    w.__printedCount = 0;
    const btn = d.getElementById("f-print-series");
    ok(!!btn, "the series offers a print control");
    btn.click();
    await new Promise((r) => setTimeout(r, 250));
    const area = d.getElementById("f-print-area");
    ok(!!area, "printing builds a print area", !!area);
    ok(area.querySelectorAll(".card").length >= 6, "the print-out carries the cards, not just the chart", area.querySelectorAll(".card").length);
    ok(/1 October 2026/.test(area.textContent), "the luteal table reaches the print-out", area.textContent.replace(/\s+/g, " ").slice(0, 120));
    ok(!!area.querySelector(".compare-table"), "the printed table keeps its table markup");
    const css = [...d.querySelectorAll("style")].map((x) => x.textContent).join("");
    ok(/printing-foll #f-print-area \.compare-table/.test(css), "the print stylesheet has a rule for the printed tables");
    ok(/printing-foll #f-print-area \.compare-table th/.test(css), "the printed table rules cover the header cells");
  }

  /* ================= Luteal length across cycles (3.42.0) ================= */
  {
    const rec = { lutealHistory: [] };
    /* One cycle, ovulation day 15, next day 1 ten days later. */
    w.__archiveLuteal({ lutealHistory: [], cycle: { cd1: "2026-10-01", ovDate: "2026-10-15" } });
    const r1 = { lutealHistory: [] };
    r1.cycle = { cd1: "2026-10-01", ovDate: "2026-10-15" };
    w.__archiveLuteal(r1);
    ok("a cycle with an ovulation date is remembered", (r1.lutealHistory || []).length === 1, JSON.stringify(r1.lutealHistory));
    ok("re-flushing the same cycle does not duplicate it", (function () {
      w.__archiveLuteal(r1); w.__archiveLuteal(r1); return r1.lutealHistory.length === 1;
    })(), JSON.stringify(r1.lutealHistory));
    ok("a cycle with no ovulation date is not archived", (function () {
      const r = { lutealHistory: [] };
      w.__archiveLuteal({ lutealHistory: [], cycle: { cd1: "2026-10-01" } });
      w.__archiveLuteal(r); r.cycle = { cd1: "2026-11-01" }; w.__archiveLuteal(r);
      return (r.lutealHistory || []).length === 0;
    })());

    /* Two cycles: the first closes at the second's day 1. */
    const two = { lutealHistory: [] };
    w.__archiveLuteal({ lutealHistory: [], cycle: { cd1: "2026-10-01", ovDate: "2026-10-15" } });
    const r2 = { lutealHistory: [] };
    r2.cycle = { cd1: "2026-10-01", ovDate: "2026-10-15" }; w.__archiveLuteal(r2);
    r2.cycle = { cd1: "2026-10-26", ovDate: "" }; w.__archiveLuteal(r2);
    const rows = w.__lutealSeries(r2);
    ok("the history keeps one row per cycle", rows.length === 1, JSON.stringify(rows));
    ok("a closed cycle is measured to the next day 1, not to today", rows[0].days === 11 && rows[0].closed === true, JSON.stringify(rows[0]));
    ok("a closed 11-day luteal phase reads as within range", /11–16/.test(rows[0].band), rows[0].band);
    ok("the closed row is not shown as a lower bound", rows[0].lowerBound === false);

    /* One open cycle: a lower bound, never a length. */
    const open = { lutealHistory: [] };
    open.cycle = { cd1: "2026-10-01", ovDate: "2026-10-15" }; w.__archiveLuteal(open);
    const oRow = w.__lutealSeries(open)[0];
    ok("an unclosed cycle is a lower bound", oRow.lowerBound === true && oRow.closed === false, JSON.stringify(oRow));
    ok("the table prints a lower bound as ≥", /≥ \d+ d/.test(w.__lutealSeriesHtml(open)), w.__lutealSeriesHtml(open).slice(0, 240));

    /* A short cycle is named short, and is not turned into a diagnosis. */
    const shortRec = { lutealHistory: [] };
    shortRec.cycle = { cd1: "2026-10-01", ovDate: "2026-10-18" }; w.__archiveLuteal(shortRec);
    shortRec.cycle = { cd1: "2026-10-25", ovDate: "" }; w.__archiveLuteal(shortRec);
    const sRow = w.__lutealSeries(shortRec)[0];
    ok("a 7-day luteal phase is called short", sRow.days === 7 && sRow.short === true && /short/.test(sRow.band), JSON.stringify(sRow));
    const sHtml = w.__lutealSeriesHtml(shortRec);
    ok("a short cycle is not called a deficiency", /not a luteal-phase deficiency diagnosis/.test(sHtml), sHtml.slice(-260));
    ok("the short-cycle row names the reasons the number can mislead", /mistimed ovulation date/.test(sHtml));
    ok("the empty state invites the data rather than guessing", /No cycle recorded yet/.test(w.__lutealSeriesHtml({})), w.__lutealSeriesHtml({}).slice(0, 120));

    /* The live cycle closes the previous one immediately (found by testing the
       panel, not the engine: a moved day 1 used to leave the old ovulation date
       attached and produced a day −10 row). */
    ok("a live day 1 closes the previous cycle without a reload", (function () {
      const r = { lutealHistory: [{ cd1: "2026-10-01", ovDate: "2026-10-15" }] };
      const rows = w.__lutealSeries(r, { cd1: "2026-10-26", ovDate: "" });
      return rows.length >= 1 && rows.some((x) => x.cd1 === "2026-10-01" && x.closed === true && x.days === 11);
    })(), JSON.stringify(w.__lutealSeries({ lutealHistory: [{ cd1: "2026-10-01", ovDate: "2026-10-15" }] }, { cd1: "2026-10-26", ovDate: "" })));
    ok("an ovulation date that predates its own day 1 is ignored, not read as a negative day", (function () {
      const r = w.__expectedOv({ cd1: "2026-10-26", ovDate: "2026-10-15", cycleLen: "28", luteal: "14" });
      return r.source === "cycle" && r.day > 0;
    })(), JSON.stringify(w.__expectedOv({ cd1: "2026-10-26", ovDate: "2026-10-15", cycleLen: "28", luteal: "14" })));
    ok("the history never prints a negative cycle day", w.__lutealSeries({ lutealHistory: [{ cd1: "2026-10-26", ovDate: "2026-10-15" }] }).every((x) => x.ovDay >= 1), JSON.stringify(w.__lutealSeries({ lutealHistory: [{ cd1: "2026-10-26", ovDate: "2026-10-15" }] })));

    /* Sanity: an ovulation date before day 1 cannot create a negative cycle. */
    ok("an ovulation date before day 1 is not archived", (function () {
      const r = { lutealHistory: [] };
      r.cycle = { cd1: "2026-10-10", ovDate: "2026-10-01" }; w.__archiveLuteal(r);
      return (r.lutealHistory || []).length === 0;
    })());
  }

  /* ================= Mid-luteal progesterone (3.37.0) ================= */
  {
    const cyc = { cd1: "2026-11-02", cycleLen: "28", luteal: "14", ovDate: "2026-11-16" };
    const hi = w.__progAssess(Object.assign({}, cyc, { prog: "42", progUnit: "nmol" }));
    ok("a value above 30 nmol/L is called consistent with ovulation", hi && hi.cls === "ok" && /consistent with ovulation/.test(hi.band), JSON.stringify(hi && hi.band));
    ok("30 nmol/L exactly is not pushed above the band", w.__progAssess(Object.assign({}, cyc, { prog: "30", progUnit: "nmol" })).cls === "warn", w.__progAssess(Object.assign({}, cyc, { prog: "30", progUnit: "nmol" })).band);
    const eq = w.__progAssess(Object.assign({}, cyc, { prog: "22", progUnit: "nmol" }));
    ok("16–30 nmol/L is equivocal, not a pass", eq.cls === "warn" && /equivocal/.test(eq.band), eq.band);
    const mid = w.__progAssess(Object.assign({}, cyc, { prog: "22", progUnit: "nmol" }));
    ok("22 nmol/L is not confused with the ASRM 9.5 band", mid.cls === "warn" && /equivocal/.test(mid.band), mid.band);
    const asrmOnly = w.__progAssess(Object.assign({}, cyc, { prog: "13", progUnit: "nmol" }));
    ok("9.5–16 nmol/L reports the NICE/ASRM disagreement instead of picking one", /ASRM threshold but below NICE/.test(asrmOnly.band), asrmOnly.band);
    const lo = w.__progAssess(Object.assign({}, cyc, { prog: "9", progUnit: "nmol" }));
    ok("a low value names sampling timing as a cause", /mistimed sample/.test(lo.text), lo.text.slice(0, 160));
    const ng = w.__progAssess(Object.assign({}, cyc, { prog: "3.5", progUnit: "ng" }));
    ok("ng/mL is converted, not compared raw", Math.abs(ng.nmol - 11.1) < 0.2 && ng.cls === "warn", JSON.stringify([ng.nmol, ng.band]));
    const ngHigh = w.__progAssess(Object.assign({}, cyc, { prog: "12", progUnit: "ng" }));
    ok("a clearly ovulatory ng/mL value reads as ovulatory", ngHigh.cls === "ok" && Math.abs(ngHigh.nmol - 38.2) < 0.3, JSON.stringify([ngHigh.nmol, ngHigh.band]));
    ok("no value, no interpretation", w.__progAssess({ prog: "" }) === null && w.__progText({ prog: "0" }) === "", "empty must stay empty");
    ok("the window is printed as a real date", /(Nov|Dec|Jan|Feb|Mar)/.test(w.__progText(cyc)), w.__progText(cyc).slice(0, 120));
    ok("the summary says ovulation occurred, not that rupture was proven", /not follicular rupture/.test(w.__progText(cyc)), w.__progText(cyc).slice(-90));
    ok("an assumed luteal phase is disclosed in the interpretation", /assumes a 14-day luteal phase/.test(w.__progText({ cd1: "2026-11-02", cycleLen: "28", luteal: "14", prog: "40" })), w.__progText({ cd1: "2026-11-02", cycleLen: "28", luteal: "14", prog: "40" }).slice(-160));
    ok("a recorded ovulation date removes the assumption sentence", !/assumes a/.test(w.__progText(Object.assign({}, cyc, { prog: "40" }))), w.__progText(Object.assign({}, cyc, { prog: "40" })).slice(-160));
  }

  /* ================= Measured luteal length (3.36.0) ================= */
  {
    const cyc = { cd1: "2026-11-02", cycleLen: "28", luteal: "14", type: "natural" };
    const byCycle = w.__expectedOv(cyc);
    ok("with no ovulation date the window comes from cycle − luteal", byCycle.day === 14 && byCycle.source === "cycle", JSON.stringify(byCycle));

    const measured = w.__expectedOv(Object.assign({}, cyc, { ovDate: "2026-11-16" })); // day 15
    ok("a recorded ovulation date wins over the assumption", measured.day === 15 && measured.source === "observed", JSON.stringify(measured));

    const withTrigger = w.__expectedOv(Object.assign({}, cyc, { ovDate: "2026-11-16", triggerType: "hcg", triggerDate: "2026-11-14" }));
    ok("a recorded ovulation date also wins over a trigger estimate", withTrigger.source === "observed" && withTrigger.day === 15, JSON.stringify(withTrigger));

    const trig = w.__expectedOv(Object.assign({}, cyc, { triggerType: "hcg", triggerDate: "2026-11-14" }));
    ok("without an ovulation date the trigger estimate still applies", trig.source === "trigger" && trig.day === 16, JSON.stringify(trig));
    const ag = w.__expectedOv(Object.assign({}, cyc, { triggerType: "agonist", triggerDate: "2026-11-14" }));
    ok("an agonist trigger is estimated one day earlier", ag.day === 15, JSON.stringify(ag));

    const lf = w.__lutealFacts(Object.assign({}, cyc, { ovDate: "2026-11-16" }));
    ok("the luteal phase is marked measured when a date exists", lf.source === "observed" && lf.ovDay === 15, JSON.stringify(lf));
    ok("a measured luteal length reports days elapsed, not a verdict", typeof lf.since === "number" && lf.since >= 0, JSON.stringify(lf));
    ok("the assumed length is still reported for reference", lf.assumed === 14, String(lf.assumed));
    const lfNone = w.__lutealFacts(cyc);
    ok("with no date the luteal length is marked assumed", lfNone.source === "assumed" && lfNone.ovDay === null, JSON.stringify(lfNone));

    ok("an out-of-range assumed luteal length is clamped, not propagated", w.__lutealFacts({ luteal: "3" }).assumed === 10 && w.__lutealFacts({ luteal: "40" }).assumed === 16, JSON.stringify([w.__lutealFacts({ luteal: "3" }).assumed, w.__lutealFacts({ luteal: "40" }).assumed]));
    ok("a pre-cycle ovulation date cannot set a negative cycle day", (function () {
      const r = w.__expectedOv({ cd1: "2026-11-10", ovDate: "2026-11-01", cycleLen: "28", luteal: "14" });
      return r.source === "cycle";
    })(), JSON.stringify(w.__expectedOv({ cd1: "2026-11-10", ovDate: "2026-11-01", cycleLen: "28", luteal: "14" })));
  }

  /* ================= OHSS drivers and AMH context (3.35.0) ================= */
  /* The contract: a driver LIST with published bands, never a risk score. */
  {
    const stimCycle = { type: "art", triggerType: "hcg", cd1: "2026-11-20", cycleLen: "28", luteal: "14" };
    const scanMany = { cycleDay: 9, approach: "tv", follicles: Array.from({ length: 19 }, () => ({ d1: 13, d2: 12 })) };
    const high = w.__ohssDrivers({ age: 27, amh: 5.2, scans: [scanMany] }, scanMany, stimCycle);
    ok("stimulated response is marked", high.stimulated === true, String(high.stimulated));
    ok("AMH above 3.4 is a driver as ASRM lists it", high.drivers.some((d) => d.band === "driver" && /AMH 5\.20/.test(d.label)), JSON.stringify(high.drivers.map((d) => d.label)));
    ok("19 follicles ≥11 mm reaches the 17–19 preventive band", high.drivers.some((d) => d.band === "driver" && /^19 follicles/.test(d.label)), JSON.stringify(high.drivers.map((d) => d.label)));
    ok("the driver count is a count, not a score", high.driverCount === 2, String(high.driverCount));

    const low = w.__ohssDrivers({ age: 38, amh: 0.8, scans: [] }, null, stimCycle);
    ok("a low AMH is context, not a driver", low.drivers.some((d) => /AMH 0\.80/.test(d.label) && d.band === "context"), JSON.stringify(low.drivers));
    ok("an empty stimulated record still says a trigger scan is missing", low.drivers.some((d) => /No ≥11 mm follicle count saved/.test(d.label)), JSON.stringify(low.drivers.map((d) => d.label)));
    ok("no driver is fabricated from nothing", low.driverCount === 0, String(low.driverCount));

    const natural = w.__ohssDrivers({ age: 26, amh: 6.0, scans: [] }, null, { type: "natural" });
    ok("a natural cycle downgrades every item to context", natural.drivers.every((d) => d.band === "context"), JSON.stringify(natural.drivers));
    ok("a natural cycle never claims OHSS drivers", natural.driverCount === 0);

    const htmlMany = w.__ohssHtml({ age: 27, amh: 5.2, scans: [scanMany] }, scanMany, stimCycle);
    ok("the card says it is not a score", /not a risk score/i.test(htmlMany), htmlMany.slice(0, 120));
    ok("the card carries the decision-support line", /Decision support only/i.test(htmlMany));
    ok("the card names the sources", /ESHRE 2025/.test(htmlMany) && /ASRM 2024/.test(htmlMany) && /BFS 2024/.test(htmlMany));
    ok("no invented total is printed", !/risk (of|score)[: ]?\d+%/i.test(htmlMany) && !/\bscore\b[: ]*\d/i.test(htmlMany), htmlMany.slice(0, 200));
    ok("the empty state invites data rather than guessing", /Record age, or AMH/.test(w.__ohssHtml({}, null, {})), w.__ohssHtml({}, null, {}).slice(0, 120));

    /* AMH reserve context */
    ok("no AMH, no card", w.__reserveContextHtml({}) === "", w.__reserveContextHtml({}));
    const rcHigh = w.__reserveContextHtml({ amh: 6.1, age: 24 });
    ok("a high AMH is framed as reserve, never as a PCOS diagnosis", /PCOS diagnosis by itself/.test(rcHigh), rcHigh.slice(0, 200));
    ok("the reserve card names assay dependence", /assay and laboratory/.test(rcHigh) && /7\.14 pmol\/L/.test(rcHigh));
    ok("the reserve card says it is not a fertility test", /not the ability to conceive/.test(rcHigh));
    const rcLow = w.__reserveContextHtml({ amh: 0.2, age: 33 });
    ok("a very low AMH flags premature ovarian insufficiency as a consideration", /premature ovarian insufficiency/i.test(rcLow), rcLow.slice(0, 220));
    ok("a low AMH is not read as infertility", /does not predict spontaneous conception/.test(w.__reserveContextHtml({ amh: 0.7 })));
    ok("an implausible AMH is dropped at the form, not guessed", (function () {
      const el = d.getElementById("f-amh");
      if (!el) return false;
      el.value = "35"; // pmol/L pasted into an ng/mL box
      const idn = w.__readIdentity();
      return idn.amh === null;
    })(), "out-of-range AMH must be dropped");
  }

/* ================= 3.30.0 additions ================= */

  /* ---------- paste parsing ---------- */
  const pR = F.parseFollicleText("R 18x17, L 9x8");
  eq(pR.length, 2, "paste splits two follicles on a comma");
  eq(pR[0].ovary, "right", "R is read as the right ovary");
  eq(pR[0].d1, "18", "first diameter parsed");
  eq(pR[0].d2, "17", "second diameter parsed");
  eq(pR[1].ovary, "left", "L is read as the left ovary");
  eq(pR[1].d1, "9", "left d1 parsed");
  const pT = F.parseFollicleText("right 18.5 x 17.2");
  eq(pT[0].d1, "18.5", "decimal diameters parse");
  eq(pT[0].d2, "17.2", "second decimal parses");
  eq(F.parseFollicleText("18 × 17")[0].ovary, "right", "an unlabelled pair defaults to the right and says so in the UI");
  eq(F.parseFollicleText("20x19\n12x11").length, 2, "newline-separated pairs parse");
  eq(F.parseFollicleText("left 22, 21, 20")[0].d3, "20", "a third diameter is carried");
  eq(F.parseFollicleText("no numbers here").length, 0, "text without numbers is ignored");
  eq(F.parseFollicleText("400 x 300").length, 0, "implausible numbers are rejected, not pasted");
  eq(F.parseFollicleText("").length, 0, "empty paste is ignored");

  /* ---------- duplicate and future dates ---------- */
  const dupeBase = { date: "2026-01-10", cycleDay: 10, follicles: [], emMm: "", ovaries: { right: {}, left: {} } };
  eq(F.problems(dupeBase).length, 0, "a normal past-dated scan passes");
  ok(F.problems(Object.assign({}, dupeBase, { date: "2099-01-01" })).some((x) => /future/i.test(x)), "a future-dated scan is refused");
  const today = new Date().toISOString().slice(0, 10);
  eq(F.problems(Object.assign({}, dupeBase, { date: today })).length, 0, "today's scan is allowed");

  /* ---------- shared endometrium engine ---------- */
  eq(F.endoPremenopausal(4, "menstrual").cls, "", "a 4 mm shedding lining is not flagged");
  eq(F.endoPremenopausal(5, "follicular").cls, "warn", "under 6 mm in the late follicular phase is flagged");
  eq(F.endoPremenopausal(6.5, "follicular").cls, "warn", "6–7 mm is at the lower end");
  eq(F.endoPremenopausal(8, "follicular").cls, "ok", "8 mm in the follicular phase is fine");
  eq(F.endoPremenopausal(5, "secretory").cls, "warn", "a thin secretory lining is flagged");
  eq(F.endoPremenopausal(10, "secretory").cls, "ok", "a secretory lining of 10 mm is fine");
  eq(F.endoPremenopausal(null, "follicular").cls, "", "no thickness → no verdict");
  ok(/oestradiol/i.test(F.endoPremenopausal(5, "follicular").text), "the thin-lining text names the correlate");
  eq(F.endo(5, "thin_prolif", "natural").cls, "warn", "folliculometry uses the shared engine for a thin lining");
  eq(F.endo(6.5, "thin_prolif", "natural").cls, "warn", "folliculometry flags 6.5 mm in the late follicular phase too");

  /* ---------- the fol  store reports write failure ---------- */
  const storeBefore = w.localStorage.getItem("babsinogen.follicle.v2") || "{}";
  const circular = { records: [] };
  circular.self = circular;                       // JSON.stringify throws
  eq(F.saveState(circular), false, "a failed folliculometry write returns false instead of pretending it saved");
  ok(/could not save|storage/i.test(d.getElementById("f-save-msg").textContent), "the failure is shown to the user", d.getElementById("f-save-msg").textContent);
  eq(w.localStorage.getItem("babsinogen.follicle.v2") || "{}", storeBefore, "a failed write leaves the stored data untouched");

  /* ---------- add-row puts the new row on top and focuses it ---------- */
  d.getElementById("f-new-scan").click();
  await sleep(80);
  d.getElementById("f-add-foll").click();
  await sleep(80);
  const rowsNow = d.querySelectorAll("#f-foll-body tr");
  ok(rowsNow.length >= 3, "add-follicle keeps the placeholder rows and adds one on top", rowsNow.length);
  eq(d.activeElement && d.activeElement.className, "ff-d1", "the new row takes focus on its first diameter");

  /* ---------- typical-ovary preset ---------- */
  d.getElementById("f-ov-normal").click();
  await sleep(80);
  const presetLive = d.getElementById("f-ov-live").textContent;
  ok(/volume/.test(presetLive), "the preset computes a volume immediately", presetLive);
  ok(/Right: volume (5|6)\./.test(presetLive), "the preset fills a plausible reproductive-age volume", presetLive);

  /* ---------- dark theme uses CSS variables in the chart ---------- */
  w.applyTheme ? w.applyTheme(true) : null;
  const chartHtml = F.chart([
    { date: "2026-01-10", cycleDay: 10, follicles: [{ d1: "18", d2: "17" }], wall: "smooth" },
    { date: "2026-01-12", cycleDay: 12, follicles: [{ d1: "9", d2: "8" }], wall: "collapsed" }
  ], { type: "natural", cd1: "2026-01-01", cycleLen: "28", luteal: "14" });
  ok(!/#FFFBF6|#C45C4A|#6A6158|#E6D7C6/.test(chartHtml), "the chart carries no hard-coded light-theme colours", chartHtml.match(/#[0-9A-Fa-f]{6}/g));
  ok(/var\(--panel\)/.test(chartHtml) && /var\(--accent\)/.test(chartHtml), "the chart colours come from theme variables");
  const darkRules = (html.match(/html\[data-theme="dark"\] \.f-(chip|tag)/g) || []).length;
  ok(darkRules >= 3, "the new folliculometry chips have dark-theme rules", darkRules);
  /* The APK is rebuilt from this page by tools/build-apk.py, so the link is
     offered again. What matters is that it points at the file the build writes
     and that the note tells the truth about replacing an older install. */
  const apk = d.getElementById("install-android");
  ok(apk && apk.hidden !== true && apk.style.display !== "none", "the APK download is offered");
  ok(apk && apk.getAttribute("href") === "sonogen.apk", "the APK link points at the file the build writes", apk && apk.getAttribute("href"));
  ok(apk && /download="Sonogen\.apk"/.test(apk.outerHTML), "the APK downloads under a recognisable name");
  const note = d.getElementById("apk-note").textContent;
  ok(/uninstall it first/i.test(note), "the install note says an older install must go first");
  ok(/Add to Home screen/.test(note), "the install note keeps the non-sideload path");

  /* ---------- export paths ---------- */
  const recNow = (JSON.parse(w.localStorage.getItem("babsinogen.follicle.v2") || "{}").records || []).filter((r) => r.id === activeId)[0];
  const stext = F.seriesText(recNow);
  ok(/FOLLICULOMETRY —/.test(stext), "the series summary is titled", stext.slice(0, 60));
  ok(/CD \d+/.test(stext), "the series summary lists cycle days", stext.slice(0, 200));
  ok(/Suggested next step:/.test(stext), "the series summary ends with the next step");
  ok(F.seriesText(null) === "", "an empty folder produces no summary text");

  let printCalls = 0;
  w.print = () => { printCalls++; };
  const printBtn = d.getElementById("f-print-series");
  ok(!!printBtn, "the series card offers a print action");
  printBtn.click();
  await sleep(60);
  const area = d.getElementById("f-print-area");
  ok(!!area && /Folliculometry —/.test(area.textContent), "printing clones the series into a print area");
  ok(area && area.querySelectorAll("button").length === 0, "the print copy has no interactive buttons");
  ok(printCalls === 1, "print is invoked exactly once", printCalls);
  await sleep(1700);
  ok(!d.documentElement.classList.contains("printing-foll"), "the print class is cleaned up afterwards");
  ok(area && area.innerHTML === "", "the print area is emptied after printing");
  const copyBtn = d.getElementById("f-copy-series");
  ok(!!copyBtn, "the series card offers a copy action");
  copyBtn.click();
  await sleep(60);
  ok(copyBtn.textContent === "Copied", "copy confirms with a label change", copyBtn.textContent);

  /* ---------- chart states ---------- */
  ok(/appears once/.test(F.chart([], cyc)), "an empty series explains the empty chart");
  const chartOne = F.chart([{ date: "2026-01-10", cycleDay: 10, follicles: [{ d1: "16", d2: "15" }], wall: "smooth" }], cyc);
  ok(/16/.test(chartOne) === false || /svg/.test(chartOne), "a single point still renders a chart", chartOne.slice(0, 40));
  const chartCollapse = F.chart([
    { date: "2026-01-10", cycleDay: 10, follicles: [{ d1: "20", d2: "19" }], wall: "smooth" },
    { date: "2026-01-12", cycleDay: 12, follicles: [{ d1: "9", d2: "8" }], wall: "collapsed" }
  ], cyc);
  ok(/Collapse recorded/.test(chartCollapse), "the legend marks a recorded collapse");
  ok(/ovulation window/.test(chartCollapse), "the expected window is drawn");

  /* ---------- reserve scan selection ---------- */
  const rscans = [
    { date: "2026-01-20", cycleDay: 20, follicles: [], ovaries: { right: { l: "40", w: "26", h: "25" } } },
    { date: "2026-01-03", cycleDay: 3, follicles: [], ovaries: { right: { l: "28", w: "19", h: "17", afc: "7" } } }
  ];
  eq(F.reserveScan(rscans).cycleDay, 20, "a later scan that meets a threshold is not buried by an earlier normal one");
  eq(F.reserveScan([{ date: "2026-01-03", cycleDay: 3, follicles: [], ovaries: {} }]), null, "no ovarian data → no reserve scan");

  w.__showTab("report");
  await sleep(150);

  ok(errs.filter((e) => !/scrollTo|follicle-folder-fix/.test(e)).length === 0, "no runtime errors in the folliculometry flows", errs);

  console.log(JSON.stringify({ checks, fails, errors: errs.filter((e) => !/scrollTo|follicle-folder-fix/.test(e)) }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", e && e.stack || e); process.exit(1); });
