// Shared test helper: let a jsdom page see data/banks.v1.json.
//
// The teaching banks are fetched at runtime instead of being parsed at boot
// (3.48.0), which is what makes the app open faster. jsdom has no fetch for a
// page whose URL is http://localhost and no filesystem behind it, so the tools
// install a reader that resolves the file from disk. Production is untouched:
// this file is test-only and never shipped to Pages.
const fs = require("fs"), path = require("path");

const BANKS_PATH = path.join(__dirname, "..", "data", "banks.v1.json");
const BANKS_TEXT = fs.readFileSync(BANKS_PATH, "utf8");

/** Call inside JSDOM's beforeParse. */
function installBanksReader(win) {
  const respond = () => ({
    ok: true,
    status: 200,
    json: () => Promise.resolve(JSON.parse(BANKS_TEXT)),
    text: () => Promise.resolve(BANKS_TEXT)
  });
  win.fetch = (url) => {
    const u = String(url && url.url ? url.url : url);
    if (u.indexOf("banks.v1.json") !== -1) return Promise.resolve(respond());
    return Promise.reject(new Error("no network in the test harness: " + u));
  };
  /* Some code paths take the XHR route; keep it consistent. */
  const RealXHR = win.XMLHttpRequest;
  win.XMLHttpRequest = function () {
    const xhr = new RealXHR();
    const open = xhr.open.bind(xhr);
    xhr.open = function (method, url, ...rest) {
      if (String(url).indexOf("banks.v1.json") !== -1) {
        xhr.__banks = true;
        return open("GET", "data:application/json;base64,", ...rest);
      }
      return open(method, url, ...rest);
    };
    const send = xhr.send.bind(xhr);
    xhr.send = function (...a) {
      if (!xhr.__banks) return send(...a);
      setTimeout(() => {
        try { Object.defineProperty(xhr, "responseText", { value: BANKS_TEXT, configurable: true }); } catch (e) {}
        if (xhr.onload) xhr.onload();
      }, 0);
    };
    return xhr;
  };
}

/** Convenience: wait until the page reports the banks are in memory. */
async function waitForBanks(win, timeoutMs) {
  const t0 = Date.now();
  while (Date.now() - t0 < (timeoutMs || 3000)) {
    if (win.__banksReady && win.__banksReady()) return true;
    await new Promise((r) => setTimeout(r, 20));
  }
  return false;
}

module.exports = { installBanksReader, waitForBanks, BANKS_TEXT, BANKS_PATH };
