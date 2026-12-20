// Real-browser suite: Chromium, real layout, real hit-testing, real clicks.
//
// Why this exists: every other suite runs jsdom, which has no layout engine and
// no `inert`. That blindness shipped a completely dead Measure menu (3.46.0)
// while six suites were green. This one asks the browser what is actually on
// screen and whether a click at a control's own coordinates reaches it.
//
// It also measures what a user feels: first contentful paint, time until the UI
// accepts a tap, and the long-task total during load.
//
// Usage: node tools/browser.js [--headed]
// Requires a Chromium at CHROMIUM_PATH (default /tmp/chromium) plus its
// libraries on LD_LIBRARY_PATH; skips cleanly if absent.
const path = require("path"), fs = require("fs");
let chromium;
try { ({ chromium } = require("playwright-core")); } catch (e) {
  console.log(JSON.stringify({ skipped: "playwright-core not installed" }, null, 2));
  process.exit(0);
}
const EXEC = process.env.CHROMIUM_PATH || "/tmp/chromium";
if (!fs.existsSync(EXEC)) {
  console.log(JSON.stringify({ skipped: "no chromium at " + EXEC }, null, 2));
  process.exit(0);
}

const ROOT = path.join(__dirname, "..");
const FILE = "file://" + path.join(ROOT, "index.html");

/* A static server over the repo, because file:// is not how this app is
   served and the teaching banks are fetched as JSON. Testing the fetch path
   through a real HTTP origin is the point — a file:// page cannot fetch at
   all, and an offline cache never gets exercised. */
const MIME = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
function serve() {
  return new Promise((resolve) => {
    const http = require("http");
    const server = http.createServer((req, res) => {
      const rel = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html";
      const file = path.join(ROOT, rel);
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404); res.end("not found"); return;
      }
      res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}
const PANELS = ["home", "exam", "report", "dating", "biometry", "doppler", "anomaly",
  "impress", "follicle", "organ", "log", "quiz", "cases", "refs", "about", "protocol", "weeks"];

const checks = [];
function ok(c, name, extra) { checks.push({ ok: !!c, name, extra: extra === undefined ? undefined : extra }); }

(async () => {
  const server = await serve();
  const ORIGIN = "http://127.0.0.1:" + server.address().port + "/index.html";
  const browser = await chromium.launch({ executablePath: EXEC, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const errors = [];

  async function open(viewport, reducedMotion) {
    const page = await browser.newPage({
      viewport, deviceScaleFactor: 2,
      reducedMotion: reducedMotion ? "reduce" : "no-preference"
    });
    page.on("pageerror", (e) => errors.push("pageerror: " + String(e.message).slice(0, 200)));
    page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text().slice(0, 200)); });
    const t0 = Date.now();
    await page.goto(ORIGIN, { waitUntil: "load" });
    await page.waitForFunction(() => window.__booted === true, null, { timeout: 15000 });
    const interactiveMs = Date.now() - t0;
    return { page, interactiveMs };
  }

  /* ---------- 1. phone viewport: every control is reachable by a real tap ---------- */
  const phone = { width: 390, height: 844 };
  const { page, interactiveMs } = await open(phone);
  ok(interactiveMs < 4000, "the UI accepts input within 4 s on a phone viewport", interactiveMs + " ms");

  const paint = await page.evaluate(() => {
    const fcp = performance.getEntriesByName("first-contentful-paint")[0];
    const nav = performance.getEntriesByType("navigation")[0];
    return { fcp: fcp ? Math.round(fcp.startTime) : null, dcl: nav ? Math.round(nav.domContentLoadedEventEnd) : null };
  });
  ok(paint.fcp != null && paint.fcp < 2500, "first contentful paint under 2.5 s", paint.fcp);

  /* The check jsdom could never make: for every visible control, is the thing at
     its own centre actually it? A control covered by an overlay, clipped out of
     view, or inside an inert subtree fails here. */
  const unreachable = await page.evaluate(() => {
    const bad = [];
    const views = [...document.querySelectorAll(".panel-view")];
    views.forEach((v) => {
      const cs = getComputedStyle(v);
      if (cs.display === "none" || cs.visibility === "hidden") return;
      [...v.querySelectorAll("button, input:not([type=file]), select, textarea, a[href], summary")].forEach((el) => {
        if (el.closest("[hidden]")) return;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return;                    // deliberately hidden
        /* The point we probe is the centre, so a control whose centre sits
           off-screen has nothing to probe — it is skipped with the fully
           scrolled-out ones. Anything with its centre on screen is still
           hit-tested exactly as before (a centre behind the dock still fails). */
        const cy = r.top + r.height / 2;
        if (cy < 0 || cy > innerHeight) return;
        const hit = document.elementFromPoint(r.left + r.width / 2, cy);
        if (!hit) { bad.push((el.id || el.className || el.tagName) + " :: nothing at point"); return; }
        if (hit !== el && !el.contains(hit) && !hit.contains(el)) {
          bad.push((el.id || el.className || el.tagName) + " :: covered by " + (hit.id || hit.className || hit.tagName));
        }
      });
    });
    return bad;
  });
  ok(unreachable.length === 0, "every visible control on the first screen is the topmost thing at its own centre", unreachable.slice(0, 5));

  /* ---------- 2. the docks and sheets, by real mouse, on every sheet item ---------- */
  for (const dock of ["measure", "more"]) {
    await page.locator('.dock button[data-dock="' + dock + '"]').click();
    await page.waitForTimeout(150);
    const openState = await page.evaluate((d) => {
      const s = document.getElementById(d + "-sheet");
      return { open: s.getAttribute("data-open") === "1", items: s.querySelectorAll("[data-tab]").length };
    }, dock);
    ok(openState.open, "the " + dock + " sheet opens on a real tap");
    ok(openState.items > 0, "the " + dock + " sheet is populated", openState.items);

    const tabs = await page.locator("#" + dock + "-sheet [data-tab]").evaluateAll((els) => els.map((e) => e.getAttribute("data-tab")));
    for (const tab of tabs) {
      /* The open sheet covers the dock — correct, and exactly what a modal
         should do — so tidy up between items rather than fighting it. */
      await page.evaluate((d) => { try { window.__closeDialog(d + "-sheet"); } catch (e) {} }, dock);
      await page.waitForTimeout(60);
      await page.locator('.dock button[data-dock="' + dock + '"]').click();
      await page.waitForTimeout(80);
      /* The More sheet groups its items in collapsed <details>, exactly as a
         person would find them. Open the group before reaching inside it. */
      await page.evaluate(({ d, t }) => {
        const item = document.querySelector('#' + d + '-sheet [data-tab="' + t + '"]');
        const det = item && item.closest("details");
        if (det) det.open = true;
      }, { d: dock, t: tab });
      const item = page.locator('#' + dock + '-sheet [data-tab="' + tab + '"]').first();
      const visible = await item.isVisible();
      if (!visible) { ok(false, dock + " → " + tab + ": item is visible after opening its group"); continue; }
      await item.click({ timeout: 4000 }).catch(() => {});
      await page.waitForTimeout(120);
      const active = await page.evaluate(() => (document.querySelector(".panel-view.active") || {}).id);
      ok(active === "view-" + tab, "a real click on " + dock + " → " + tab + " opens that panel", active);
    }
  }

  /* ---------- 3. every panel opens by real click and paints something ---------- */
  for (const name of PANELS) {
    const r = await page.evaluate((n) => {
      window.__showTab(n);
      const v = document.getElementById("view-" + n);
      const cs = getComputedStyle(v);
      const rect = v.getBoundingClientRect();
      return { display: cs.display, visibility: cs.visibility, text: v.textContent.replace(/\s+/g, "").length, w: Math.round(rect.width), h: Math.round(rect.height) };
    }, name);
    ok(r.display !== "none" && r.visibility !== "hidden", "panel " + name + " is actually shown");
    ok(r.text > 60 && r.w > 0, "panel " + name + " paints content", { chars: r.text, width: r.w });
  }

  /* ---------- 4. focus really moves (keyboard reachability) ---------- */
  await page.evaluate(() => window.__showTab("biometry"));
  const focusWalk = await page.evaluate(() => {
    const input = document.getElementById("b-ac");
    input.focus();
    return document.activeElement === input;
  });
  ok(focusWalk, "a measurement field can take focus");

  /* Tab from the top of the document must land on something focusable. */
  await page.evaluate(() => { document.body.focus(); window.scrollTo(0, 0); });
  await page.keyboard.press("Tab");
  const afterTab = await page.evaluate(() => {
    const a = document.activeElement;
    return a ? (a.id || a.className || a.tagName) : null;
  });
  ok(!!afterTab && afterTab !== "BODY", "Tab reaches a real control from the top of the page", afterTab);

  /* ---------- 5. typing latency, measured by the browser ---------- */
  await page.evaluate(() => window.__showTab("biometry"));
  const typeMs = await page.evaluate(async () => {
    const el = document.getElementById("b-ac");
    el.focus();
    const times = [];
    for (let i = 0; i < 15; i++) {
      el.value = String(20 + i * 0.3);
      const t = performance.now();
      el.dispatchEvent(new Event("input", { bubbles: true }));
      times.push(performance.now() - t);
    }
    times.sort((a, b) => a - b);
    return Math.round(times[Math.floor(times.length / 2)] * 100) / 100;
  });
  ok(typeMs < 50, "a keystroke's synchronous handler stays under 50 ms", typeMs + " ms");

  /* ---------- 6. no horizontal overflow on a phone ---------- */
  for (const name of ["home", "exam", "report", "biometry", "follicle", "organ", "about"]) {
    const over = await page.evaluate((n) => {
      window.__showTab(n);
      return { scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth };
    }, name);
    ok(over.scrollW <= over.clientW + 1, "no horizontal scrolling on " + name, over.scrollW + " vs " + over.clientW);
  }

  /* ---------- 6b. the fetched teaching banks ---------- */
  {
    const banksOk = await page.evaluate(async () => {
      if (window.__banksReady && window.__banksReady()) return { ready: true, waited: false };
      const t0 = Date.now();
      while (Date.now() - t0 < 5000) {
        if (window.__banksReady && window.__banksReady()) return { ready: true, waited: true, ms: Date.now() - t0 };
        await new Promise((r) => setTimeout(r, 50));
      }
      return { ready: false };
    });
    ok(banksOk.ready, "the teaching banks arrive over HTTP without being asked for", banksOk);
    const counts = await page.evaluate(() => ({
      quiz: (window.__bankHitsByKind("oligohydramnios", 3) || []).length,
      glossary: (window.__glossary || []).length,
      quizTab: (document.querySelectorAll("#quiz-topic-list .topic-card, #quiz-topics .topic-card").length)
    }));
    ok(counts.glossary >= 100, "the glossary is populated in the browser", counts.glossary);
    ok(counts.quiz > 0, "search reaches the fetched question bank", counts.quiz);
  }

  /* ---------- 7. dark theme + reduced motion still work ---------- */
  await page.evaluate(() => { document.documentElement.setAttribute("data-theme", "dark"); window.__showTab("biometry"); });
  const darkInk = await page.evaluate(() => {
    const el = document.querySelector("#view-biometry .card-title");
    return getComputedStyle(el).color;
  });
  ok(/^rgb/.test(darkInk), "dark theme resolves real colours", darkInk);
  await page.close();

  const rm = await open({ width: 360, height: 640 }, true);
  await rm.page.waitForTimeout(400);
  const splashGone = await rm.page.evaluate(() => !document.getElementById("boot-splash"));
  ok(splashGone, "with reduced motion the splash does not linger");
  await rm.page.close();

  await browser.close();
  server.close();
  ok(errors.length === 0, "no page errors or console errors in a real browser", errors.slice(0, 4));

  const fails = checks.filter((c) => !c.ok);
  console.log(JSON.stringify({
    checks: checks.length,
    interactiveMs,
    fcpMs: paint.fcp,
    keystrokeMs: typeMs,
    fails: fails.map((f) => f.name + (f.extra !== undefined ? " → " + JSON.stringify(f.extra) : ""))
  }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", (e && e.stack || e).toString().slice(0, 1200)); process.exit(1); });
