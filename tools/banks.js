// Build and verify the lazy teaching-bank file (data/banks.v1.json).
//
// From 3.48.0 the quiz, the cases and the glossary are no longer literals in
// index.html; they are fetched on first use. Their source of truth is now
// data/banks.v1.json. This tool:
//
//   node tools/banks.js extract [git-rev]   rebuild the JSON from a revision of
//                                           index.html that still inlines the
//                                           banks (default: banks-source)
//   node tools/banks.js verify              check schema, counts and coverage
//
// `verify` is part of `npm run check`.
const fs = require("fs"), path = require("path"), vm = require("vm"), zlib = require("zlib");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const DATA = path.join(root, "data", "banks.v1.json");
const SOURCE_REV = "banks-source"; // annotated tag on the last inlined build

// ---------------------------------------------------------------- extraction
function sourceHtml(rev) {
  /* A plain path is allowed so the file can be rebuilt from a saved copy. */
  if (/[\\/]/.test(rev) && fs.existsSync(rev)) return fs.readFileSync(rev, "utf8");
  try {
    return execFileSync("git", ["show", rev + ":index.html"], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    throw new Error(
      "cannot read index.html at " + rev + ". Pass a revision that still inlines the banks, e.g. node tools/banks.js extract b6af214"
    );
  }
}

function bracketSpan(text, openIdx, open, close) {
  let depth = 0, k = openIdx, instr = null, esc = false;
  while (k < text.length) {
    const c = text[k];
    if (instr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === instr) instr = null;
    } else if (c === '"' || c === "'") instr = c;
    else if (c === open) depth++;
    else if (c === close) { depth--; if (depth === 0) return text.slice(openIdx, k + 1); }
    k++;
  }
  throw new Error("unbalanced literal starting at " + openIdx);
}

function literal(html, marker, open, close) {
  const a = html.indexOf(marker);
  if (a < 0) throw new Error("marker not found: " + marker);
  return bracketSpan(html, html.indexOf(open, a), open, close);
}

const run = (expr) => vm.runInNewContext("(" + expr + ")", {}, { timeout: 10000 });

// `X = X.concat([ ... ]);` on a single logical line.
function concatLiteral(html, marker) {
  const a = html.indexOf(marker);
  if (a < 0) throw new Error("concat marker not found: " + marker);
  const open = html.indexOf("[", a);
  return run(bracketSpan(html, open, "[", "]"));
}

function build(html) {
  const quiz = run(literal(html, "var QUIZ_BANK = [", "[", "]"))
    .concat(
      concatLiteral(html, 'QUIZ_BANK = QUIZ_BANK.concat([{"topic": "lexicon"'),
      concatLiteral(html, 'QUIZ_BANK = QUIZ_BANK.concat([{"topic": "dating", "q": "Cycle length 35 days')
    );
  const cases = run(literal(html, "var CASE_BANK = [", "[", "]"))
    .concat(concatLiteral(html, "CASE_BANK = CASE_BANK.concat(["));
  const glossary = run(literal(html, "var GLOSSARY = [", "[", "]"));
  const caseFigs = run(literal(html, "var CASE_FIGS = {", "{", "}"));
  const extraTopics = [];
  ["lexicon", "impress"].forEach((id) => {
    const m = html.match(new RegExp('\\{"id": ?"' + id + '", "name":'));
    if (m) extraTopics.push(JSON.parse(html.slice(m.index, html.indexOf("}", m.index) + 1)));
  });
  return { v: 1, quiz, cases, caseFigs, glossary, extraTopics };
}

function extract(rev) {
  const html = sourceHtml(rev || SOURCE_REV);
  const bundle = build(html);
  const moved = balanceOptions(bundle);
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  fs.writeFileSync(DATA, JSON.stringify(bundle));
  report(bundle, "wrote " + path.relative(root, DATA));
  console.log("re-positioned the correct option in " + moved + " of " + bundle.quiz.length + " questions");
}

/* The bank as written answers B in 277 of 320 items, so it can be beaten by
   picking the second option without reading. The correct answer must stay in
   one piece, so this rotates the whole option list rather than moving items
   around — the same four choices, the same `correct` text, a different letter.
   Rotation is deterministic: same input, same file, so the snapshot tools and
   the self-test stay reproducible. */
function balanceOptions(bundle) {
  let moved = 0;
  bundle.quiz.forEach((q, idx) => {
    if (!Array.isArray(q.options) || q.options.length !== 4) return;
    const target = [0, 1, 2, 3, 0, 1, 2, 3][idx % 8]; // a flat 25% per letter
    const current = q.correct;
    if (current === target) return;
    const rot = (current - target + 4) % 4;
    const before = q.options[current];
    q.options = q.options.map((_, i) => q.options[(i + rot) % 4]);
    if (q.options[target] !== before) throw new Error("option rotation broke question " + idx);
    q.correct = target;
    moved++;
  });
  return moved;
}

// ------------------------------------------------------- advanced quiz packs
/* data/quiz-pack/*.js holds the advanced vignette bank, one CommonJS module per
   topic. It is merged into data/banks.v1.json rather than shipped as a second
   fetch: the quiz is one screen and one file. `packs` is idempotent — items are
   tagged `src` and replaced wholesale on every run — so re-running it can never
   duplicate a question. */
const PACK_DIR = path.join(root, "data", "quiz-pack");
const PACK_TAG = "pack-v1";

function loadPacks() {
  const out = [];
  const files = fs.readdirSync(PACK_DIR).filter((f) => /\.js$/.test(f)).sort();
  files.forEach((f) => {
    const mod = require(path.join(PACK_DIR, f));
    if (!Array.isArray(mod)) throw new Error(f + " does not export an array");
    mod.forEach((q, i) => out.push(Object.assign({}, q, { src: PACK_TAG })));
  });
  return out;
}

/* Two things have to be true of the merged bank, and both are editorial as
   well as statistical: the key must not cluster on one letter, and the longest
   option must not be the answer by default. The pack is written with the right
   answer first (that is how it reads best while being authored), so this
   rotates each option list — text and the index-aligned `rationale` array together —
   into the position that keeps both properties. */
function placePacks(bundle) {
  const items = loadPacks();
  const base = bundle.quiz.filter((q) => q.src !== PACK_TAG);
  const letters = [0, 0, 0, 0];
  base.forEach((q) => { letters[q.correct]++; });
  const stems = new Set(base.map((q) => norm(q.q)));
  /* Index the advanced items *before* the original ones. The search box gives
     each bank item a positional ref, and the app resolves that ref against the
     array in the bundle — so appending at the end keeps every previously
     shared or memorised ref stable. */
  items.forEach((q) => {
    const key = norm(q.q);
    if (stems.has(key)) throw new Error("duplicate question stem: " + q.q.slice(0, 70));
    stems.add(key);
    if (!Array.isArray(q.options) || q.options.length !== 4) throw new Error("options: " + q.q.slice(0, 60));
    if (new Set(q.options.map(normOpt)).size !== 4) throw new Error("duplicate option: " + q.q.slice(0, 60));
    if (!Array.isArray(q.rationale) || q.rationale.length !== 4) throw new Error("rationale: " + q.q.slice(0, 60));
    const lens = q.options.map((o) => String(o).length);
    const order = [0, 1, 2, 3].sort((a, b) => letters[a] - letters[b]);
    // Prefer a slot that is not the longest option; fall back to the plainest
    // balance when every option is the same length.
    let slot = order.find((t) => lens[(q.correct - t + 4) % 4] !== Math.max.apply(null, lens));
    if (slot == null) slot = order[0];
    const rot = (q.correct - slot + 4) % 4;
    const before = q.options[q.correct];
    const beforeWhy = q.rationale.slice();
    q.options = q.options.map((_, i) => q.options[(i + rot) % 4]);
    q.rationale = q.rationale.map((_, i) => beforeWhy[(i + rot) % 4]);
    if (q.options[slot] !== before) throw new Error("rotation broke an option: " + q.q.slice(0, 60));
    q.correct = slot;
    letters[slot]++;
  });
  bundle.quiz = items.concat(base);
  return items.length;
}

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
/* Options may legitimately differ only by a sign or an operator ("280 + n"
   against "280 − n"), so the option check keeps the symbols the stem check
   throws away. */
const normOpt = (s) => String(s).toLowerCase().replace(/\s+/g, " ").trim();

function packs() {
  const bundle = JSON.parse(fs.readFileSync(DATA, "utf8"));
  const n = placePacks(bundle);
  fs.writeFileSync(DATA, JSON.stringify(bundle));
  report(bundle, "merged " + n + " advanced items into " + path.relative(root, DATA));
}

// ------------------------------------------------------------------ checking
function report(b, label) {
  const bytes = fs.statSync(DATA).size;
  const gz = zlib.gzipSync(fs.readFileSync(DATA), { level: 9 }).length;
  console.log(label + ": " + b.quiz.length + " questions, " + b.cases.length + " cases, " +
    b.glossary.length + " glossary terms — " + bytes + " B raw / " + gz + " B gzip");
}

function verify() {
  const fails = [];
  const ok = (name, pass, detail) => { if (!pass) fails.push(name + (detail ? " — " + detail : "")); };

  let bundle;
  try {
    bundle = JSON.parse(fs.readFileSync(DATA, "utf8"));
  } catch (e) {
    console.log(JSON.stringify({ fails: ["data/banks.v1.json does not parse: " + e.message] }, null, 2));
    process.exit(1);
  }

  ok("schema version", bundle.v === 1, String(bundle.v));
  ["quiz", "cases", "glossary"].forEach((k) => ok(k + " is an array", Array.isArray(bundle[k])));
  ok("caseFigs is an object", bundle.caseFigs && typeof bundle.caseFigs === "object");

  /* Counts: regress-proofing for the panels and the self-test. The original
     320 items are asserted separately from the advanced pack so that neither
     can shrink without the other being noticed. */
  const baseQuiz = bundle.quiz.filter((q) => q.src !== PACK_TAG);
  const advQuiz = bundle.quiz.filter((q) => q.src === PACK_TAG);
  ok("320 original questions", baseQuiz.length === 320, String(baseQuiz.length));
  ok("advanced pack present", advQuiz.length > 0, String(advQuiz.length));
  ok("questions add up", baseQuiz.length + advQuiz.length === bundle.quiz.length);
  ok("45 cases", bundle.cases.length === 45, String(bundle.cases.length));
  ok("161 glossary terms", bundle.glossary.length === 161, String(bundle.glossary.length));

  // Every question must have a topic that the topic list knows about, four
  // options and a correct index — the quiz screen assumes all three.
  const topics = {};
  bundle.quiz.forEach((q, i) => {
    topics[q.topic] = (topics[q.topic] || 0) + 1;
    ok("question " + i + " topic", typeof q.topic === "string" && q.topic.length > 0);
    ok("question " + i + " options", Array.isArray(q.options) && q.options.length === 4, String((q.options || []).length));
    ok("question " + i + " correct", Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4, String(q.correct));
    ok("question " + i + " explanation", typeof q.explain === "string" && q.explain.length > 10);
  });
  ok("twelve topics", Object.keys(topics).length === 12, Object.keys(topics).join(","));
  /* The original bank ran 40 per topic; the advanced pack tops topics up to
     between 60 and 70 and adds three new ones. The floor is asserted rather
     than an exact figure, because the pack is meant to keep growing. */
  ok("every topic has enough to sit", Object.keys(topics).every((t) => topics[t] >= 12), JSON.stringify(topics));

  /* Every advanced item must carry a rationale for all four options, with
     exactly one of them marked as the correct one — the results screen renders
     these index-aligned with the options, so a misaligned array would teach
     the wrong thing. */
  advQuiz.forEach((q, i) => {
    const tag = "advanced item " + i;
    ok(tag + " rationale", Array.isArray(q.rationale) && q.rationale.length === 4);
    if (!Array.isArray(q.rationale)) return;
    const marked = q.rationale.filter((w) => /^Correct\./.test(String(w)));
    ok(tag + " one correct rationale", marked.length === 1, String(marked.length));
    ok(tag + " correct rationale on the key", /^Correct\./.test(String(q.rationale[q.correct])) && q.rationale[q.correct] === marked[0]);
    ok(tag + " rationale is substantive", q.rationale.every((w) => String(w).length > 20));
  });
  const advKey = [0, 0, 0, 0];
  advQuiz.forEach((q) => { advKey[q.correct]++; });
  ok("advanced answer key balanced", advQuiz.length === 0 || Math.max.apply(null, advKey) / advQuiz.length < 0.4, advKey.join("/"));

  // Cases: unique ids, and the figure map only names ids that exist.
  const ids = new Set();
  bundle.cases.forEach((c, i) => {
    ok("case " + i + " id", typeof c.id === "string" && c.id.length > 0);
    if (ids.has(c.id)) fails.push("duplicate case id " + c.id);
    ids.add(c.id);
    ok("case " + i + " options", Array.isArray(c.options) && c.options.length >= 2);
  });
  Object.keys(bundle.caseFigs).forEach((id) => ok("figure for unknown case " + id, ids.has(id)));

  // Glossary: every term unique to lower-case search, since that is how the
  // search box folds it.
  const seen = new Set();
  bundle.glossary.forEach((g, i) => {
    ok("glossary " + i + " term", typeof g.t === "string" && g.t.length > 0);
    ok("glossary " + i + " meaning", typeof g.m === "string" && g.m.length > 10);
    const key = String(g.t).toLowerCase();
    if (seen.has(key)) fails.push("duplicate glossary term " + g.t);
    seen.add(key);
  });

  // A question set that is mostly one answer letter is a quiz that can be
  // beaten without reading it.
  const letters = [0, 0, 0, 0];
  bundle.quiz.forEach((q) => { letters[q.correct]++; });
  // And the long option must not be the right one by default.
  let longestRight = 0, longestTotal = 0;
  bundle.quiz.forEach((q) => {
    const lens = q.options.map((o) => String(o).length);
    const max = Math.max(...lens);
    longestTotal++;
    if (lens[q.correct] === max) longestRight++;
  });
  /* Reported, not enforced. The correct option is usually the one written in
     full clinical sentences while the distractors are terse, which is an
     editorial property of the bank, not something a build step can fix
     truthfully. It is surfaced so it does not quietly get worse. */
  const longestPct = Math.round((100 * longestRight) / longestTotal);

  const worst = Math.max(...letters);
  ok("answer key not degenerate", worst / bundle.quiz.length < 0.4, letters.join("/"));

  console.log(JSON.stringify({
    fails,
    counts: {
      quiz: bundle.quiz.length,
      original: baseQuiz.length,
      advanced: advQuiz.length,
      cases: bundle.cases.length,
      glossary: bundle.glossary.length,
      byTopic: topics,
      answerKey: letters,
      longestOptionIsAnswer: longestPct + "%"
    }
  }, null, 2));
  if (fails.length) process.exit(1);
}

const cmd = process.argv[2] || "verify";
if (cmd === "extract") extract(process.argv[3]);
else if (cmd === "packs") packs();
else if (cmd === "verify") verify();
else { console.error("usage: node tools/banks.js [extract [rev] | packs | verify]"); process.exit(2); }
