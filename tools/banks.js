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

  // Counts: regress-proofing for the panels and the self-test.
  ok("320 questions", bundle.quiz.length === 320, String(bundle.quiz.length));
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
  ok("eight topics", Object.keys(topics).length === 8, Object.keys(topics).join(","));
  ok("40 per topic", Object.keys(topics).every((t) => topics[t] === 40), JSON.stringify(topics));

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
else if (cmd === "verify") verify();
else { console.error("usage: node tools/banks.js [extract [rev] | verify]"); process.exit(2); }
