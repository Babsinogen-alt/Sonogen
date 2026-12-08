/* The newest changelog note ends by saying how many assertions the suite
   runs. That number is written by hand, so it is correct until the next
   assertion is added and wrong for ever after — 3.55.1 shipped saying 412
   when the suite ran 412, 3.55.3 shipped saying 415 when it ran 416, and
   nothing noticed either way.

   It cannot be checked from inside the same run, because adding the check
   changes the total. So this script runs audit-tests.js as a child, reads the
   count it reports, and compares that with the number the rendered page
   states. One extra process is a small price for a claim that cannot drift.

   Exit 0 when they agree or when the note carries no count at all (an older
   release may simply not say). Exit 1 on a mismatch, so `npm run check` can
   include it. */

const path = require("path");
const fs = require("fs");
const { execFileSync } = require("child_process");

function auditCount() {
  let out;
  try {
    out = execFileSync(process.execPath, [path.join(__dirname, "audit-tests.js")], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 32 * 1024 * 1024
    });
  } catch (e) {
    /* audit-tests exits 1 on its own failures; the JSON is still on stdout. */
    out = (e && e.stdout) || "";
    if (!/"checks"/.test(out)) {
      console.log(JSON.stringify({ ok: false, reason: "audit-tests produced no count", tail: String(out).slice(-400) }, null, 2));
      process.exit(1);
    }
  }
  const m = out.match(/"checks":\s*(\d+)/);
  if (!m) {
    console.log(JSON.stringify({ ok: false, reason: "the audit run reported no count" }, null, 2));
    process.exit(1);
  }
  return Number(m[1]);
}

function statedCount() {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const start = html.indexOf('id="changelog-card"');
  if (start < 0) return null;
  const end = html.indexOf("</ul>", start);
  const body = end > start ? html.slice(start, end) : html.slice(start, start + 20000);
  /* The first list item is the newest release. Its closing sentence states
     the count, when it states one. */
  const first = body.match(/<li>([\s\S]*?)<\/li>/);
  if (!first) return null;
  const text = first[1].replace(/<[^>]*>/g, " ");
  const m = text.match(/(\d{3})\s+checks\.?\s*$/);
  return m ? Number(m[1]) : null;
}

const actual = auditCount();
const stated = statedCount();

if (stated === null) {
  console.log(JSON.stringify({ ok: true, actual, stated: null, note: "the newest entry states no count" }, null, 2));
  process.exit(0);
}

const ok = stated === actual;
console.log(JSON.stringify({
  ok,
  actual,
  stated,
  note: ok
    ? "the newest changelog note states the count the suite actually runs"
    : "the newest changelog note states " + stated + " but the suite runs " + actual + " — update the note"
}, null, 2));
process.exit(ok ? 0 : 1);
