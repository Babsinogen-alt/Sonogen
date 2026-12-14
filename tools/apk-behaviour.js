// APK behaviour contract: the page must behave like the website when it is
// running INSIDE the Android wrapper, where there is no native dialog support.
//
// Two defects this suite exists for (3.58.0):
//   1. Inside the APK the page still offered "Download the Android app (.apk)"
//      — the installed app offering itself for download. The link must stay on
//      the website and disappear only inside the container.
//   2. The wrapper is a bare WebView with NO WebChromeClient, so window.confirm()
//      returns false immediately without showing anything and window.prompt()
//      returns null. Every confirm-gated action (draft delete, folder delete,
//      clear series, restore backup…) silently did nothing in the APK.
//      The page now carries its own role="alertdialog" and every one of those
//      actions goes through it.
//
// Usage: node tools/apk-behaviour.js
const fs = require("fs"), path = require("path"), { JSDOM, VirtualConsole } = require("jsdom");
const { installBanksReader } = require("./banks-helper");
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const fixJs = fs.readFileSync(path.join(ROOT, "follicle-folder-fix.js"), "utf8");

let checks = 0, fails = [];
function ok(cond, msg, extra) { checks++; if (!cond) fails.push(msg + (extra === undefined ? "" : " → " + JSON.stringify(extra))); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function boot(url, hooks) {
  const vc = new VirtualConsole();
  const errs = [];
  vc.on("jsdomError", (e) => errs.push(String(e && e.message).slice(0, 160)));
  vc.on("error", (...a) => errs.push(a.map(String).join(" ").slice(0, 160)));
  const dom = new JSDOM(html, {
    runScripts: "dangerously", url, pretendToBeVisual: true, virtualConsole: vc, resources: "usable",
    beforeParse(w) {
      installBanksReader(w);
      /* jsdom refuses localStorage on a file:// (opaque) origin. The Android
         WebView enables DOM storage for exactly this URL, so give the test a
         plain in-memory store to match the device. */
      if (url.indexOf("file:") === 0) {
        const mem = {};
        Object.defineProperty(w, "localStorage", {
          configurable: true,
          value: {
            getItem: (k) => (Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null),
            setItem: (k, v) => { mem[k] = String(v); },
            removeItem: (k) => { delete mem[k]; },
            clear: () => { for (const k in mem) delete mem[k]; },
            key: (i) => Object.keys(mem)[i] == null ? null : Object.keys(mem)[i],
            get length() { return Object.keys(mem).length; }
          }
        });
      }
      w.matchMedia = (q) => ({ matches: false, media: q, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
      w.requestAnimationFrame = (cb) => w.setTimeout(() => cb(Date.now()), 0);
      w.print = () => {}; w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = function () {};
      if (hooks) hooks(w);
    }
  });
  return { dom, w: dom.window, d: dom.window.document, errs };
}

(async () => {
  /* ---------- 1. the website keeps the download; the APK does not ---------- */
  {
    const web = boot("http://localhost/index.html", (w) => { w.confirm = () => true; w.alert = () => {}; w.prompt = () => "AB"; });
    await sleep(500);
    ok(web.w.__inApk !== true, "the website is not flagged as the APK container");
    ok(!web.d.documentElement.hasAttribute("data-in-apk"), "the website does not carry data-in-apk");
    const link = web.d.getElementById("install-android");
    ok(!!link && link.getAttribute("href") === "sonogen.apk", "the website still links to sonogen.apk");
    ok(!!web.d.getElementById("apk-note"), "the website still shows the install note");
    const css = html.slice(html.indexOf("<style>"), html.indexOf("</style>"));
    ok(/html\[data-in-apk\]\s+#install-android\s*,\s*html\[data-in-apk\]\s+#apk-note\s*\{\s*display:\s*none\s*!important/.test(css),
      "the stylesheet hides the download only under html[data-in-apk]");
    web.dom.window.close();
  }
  {
    /* file:///android_asset/www/index.html is the URL the wrapper loads. The
       native dialogs are replaced with the APK's real behaviour: confirm()
       returns false without showing anything, prompt() returns null, alert()
       does nothing. */
    const apk = boot("file:///android_asset/www/index.html", (w) => {
      w.confirm = () => false;
      w.prompt = () => null;
      w.alert = () => {};
    });
    await sleep(500);
    ok(apk.w.__inApk === true, "a file:///android_asset/ page is flagged as the APK container");
    ok(apk.d.documentElement.getAttribute("data-in-apk") === "1", "the container flag is set on <html> before the app runs");
    ok(apk.w.__sonogenScriptRan === true && apk.w.__booted === true, "the app still boots inside the APK");
    apk.dom.window.close();
  }

  /* ---------- 2. destructive actions work with no native dialogs ---------- */
  {
    const apk = boot("file:///android_asset/www/index.html", (w) => {
      w.confirm = () => false;   // the APK's WebView behaviour
      w.prompt = () => null;
      w.alert = () => {};
    });
    const w = apk.w, d = apk.d;
    await sleep(600);

    const ov = d.getElementById("ask-overlay");
    ok(!!ov, "the in-page ask dialog exists");
    ok(ov && ov.getAttribute("role") === "alertdialog" && ov.getAttribute("aria-modal") === "true",
      "the ask dialog declares itself as a modal alert dialog");
    ok(ov && ov.parentElement === d.body && !d.getElementById("app").contains(ov),
      "the ask dialog is mounted at document level beside #app");

    /* Every native-dialog call left in the shipped code must be the harness
       test seam inside uiAsk() (which only runs when a plain-JS stub replaced
       window.confirm/prompt/alert on a non-APK page) or the guarded fallback
       in the folder fix. Nothing else may depend on a native dialog. */
    const noComments = (src) => src.replace(/\/\*[\s\S]*?\*\//g, "");
    const nativeCallLines = (src) => noComments(src).split("\n").filter((l) =>
      /(^|[^.a-zA-Z])confirm\(|window\.confirm\(|window\.prompt\(|window\.alert\(/.test(l));
    const pageNative = nativeCallLines(html);
    ok(pageNative.every((l) => /window\.(confirm|prompt|alert)\(opts\.message/.test(l)),
      "index.html calls a native dialog only in the harness seam inside uiAsk()", pageNative.slice(0, 3));
    ok(pageNative.length === 3, "no other native confirm/prompt/alert remains in index.html", pageNative.length);
    const fixNative = nativeCallLines(fixJs);
    ok(fixNative.every((l) => /Promise\.resolve\(confirm\(/.test(l) && /typeof uiConfirm === "function"/.test(noComments(fixJs))),
      "follicle-folder-fix.js uses uiConfirm and only falls back when it is absent", fixNative.length);

    /* Draft delete: pressing Delete must open the in-page dialog, and pressing
       its Delete button must actually remove the draft. */
    const seed = [{
      _draftId: "d-test-1", _draftAt: "2026-11-01T09:00:00.000Z", _draftExam: "growth",
      pid: "Z-77", indication: "growth", status: "draft"
    }];
    w.localStorage.setItem("babsinogen.drafts.v1", JSON.stringify(seed));
    w.__showTab("home");
    await sleep(120);
    let delBtn = d.querySelector('[data-draft-del="d-test-1"]');
    ok(!!delBtn, "the home page renders the seeded draft with a Delete button");
    delBtn.click();
    await sleep(60);
    ok(ov.classList.contains("open") && ov.getAttribute("data-open") === "1",
      "pressing draft Delete opens the in-page dialog instead of doing nothing");
    ok(d.getElementById("app").hasAttribute("inert"), "the page behind the ask dialog is inert");
    ok(d.getElementById("ask-ok").textContent.trim().length > 0, "the ask dialog offers a confirm button");
    d.getElementById("ask-ok").click();
    await sleep(120);
    ok(!ov.classList.contains("open"), "confirming closes the ask dialog");
    const after = JSON.parse(w.localStorage.getItem("babsinogen.drafts.v1") || "[]");
    ok(after.filter((r) => r._draftId === "d-test-1").length === 0,
      "the draft is actually deleted after confirming in the APK", after.length);
    ok(!d.getElementById("app").hasAttribute("inert"), "the page is interactive again after confirming");

    /* Cancel must keep the draft. */
    w.localStorage.setItem("babsinogen.drafts.v1", JSON.stringify(seed));
    w.__showTab("home");
    await sleep(120);
    delBtn = d.querySelector('[data-draft-del="d-test-1"]');
    ok(!!delBtn, "the draft can be re-seeded after the undo window");
    delBtn.click();
    await sleep(60);
    d.getElementById("ask-cancel").click();
    await sleep(120);
    const kept = JSON.parse(w.localStorage.getItem("babsinogen.drafts.v1") || "[]");
    ok(kept.filter((r) => r._draftId === "d-test-1").length === 1, "cancelling keeps the draft");

    /* Escape closes the dialog as a cancel, never leaving the promise hanging. */
    delBtn = d.querySelector('[data-draft-del="d-test-1"]');
    delBtn.click();
    await sleep(60);
    ok(ov.classList.contains("open"), "the dialog reopens for the Escape check");
    const esc = new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true });
    ov.dispatchEvent(esc);
    await sleep(100);
    ok(!ov.classList.contains("open"), "Escape cancels the in-page dialog");
    ok(JSON.parse(w.localStorage.getItem("babsinogen.drafts.v1") || "[]").filter((r) => r._draftId === "d-test-1").length === 1,
      "Escape leaves the draft untouched");

    /* prompt(): the template name is asked for in the page, not window.prompt. */
    w.__showTab("report");
    await sleep(80);
    const tpl = d.getElementById("ex-save-tpl");
    ok(!!tpl, "the Save template control exists");
    tpl.click();
    await sleep(60);
    ok(ov.classList.contains("open") && !d.getElementById("ask-field").hidden,
      "Save template opens the in-page prompt with a text field");
    d.getElementById("ask-input").value = "My test template";
    d.getElementById("ask-ok").click();
    await sleep(100);
    ok((w.localStorage.getItem("babsinogen.templates.v1") || "").indexOf("My test template") !== -1,
      "the typed template name is stored after confirming");
    ok(!ov.classList.contains("open"), "the prompt closes after OK");

    /* Delete scan in the follicle series: the whole chain must complete. */
    w.__showTab("follicle");
    await sleep(200);
    d.getElementById("f-demo-normal").click();
    await sleep(250);
    const beforeScans = d.querySelectorAll("[data-fdel]").length;
    ok(beforeScans > 0, "the demo folder renders scan delete buttons", beforeScans);
    d.querySelector("[data-fdel]").click();
    await sleep(60);
    ok(ov.classList.contains("open"), "deleting a follicle scan asks first in the page");
    d.getElementById("ask-ok").click();
    await sleep(200);
    ok(d.querySelectorAll("[data-fdel]").length === beforeScans - 1,
      "the scan is removed after confirming in the page", d.querySelectorAll("[data-fdel]").length);

    ok(apk.errs.filter((e) => !/Not implemented: window/.test(e) && !/Could not load script/.test(e)).length === 0,
      "no runtime errors in the APK-mode flows", apk.errs.slice(0, 4));
    w.close();
  }

  /* ---------- 3. the test-harness seam is preserved ---------- */
  {
    /* jsdom's own confirm() is an unimplemented shim; a plain JS stub (what the
       tool harnesses install) must still answer synchronously so existing flow
       scripts do not turn async. */
    const web = boot("http://localhost/index.html", (w) => { w.confirm = () => true; w.alert = () => {}; w.prompt = () => "AB"; });
    await sleep(500);
    const v1 = await web.w.uiConfirm("x");
    ok(v1 === true, "a harness stub for window.confirm is still honoured synchronously");
    const v2 = await web.w.uiPrompt("x", "", "L");
    ok(v2 === "AB", "a harness stub for window.prompt is still honoured");
    ok(!web.d.getElementById("ask-overlay").classList.contains("open"),
      "the in-page dialog is never opened when the harness stub answered");
    web.w.close();
  }

  console.log(JSON.stringify({ checks, fails }, null, 2));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.log("CRASH", (e && e.stack) || e); process.exit(1); });
