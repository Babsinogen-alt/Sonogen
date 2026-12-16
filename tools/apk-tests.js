// APK contract: the file this site offers must be the page this site serves.
//
// Why this exists: the 2025 APK silently drifted two years behind the page, and
// the download had to be withdrawn. tools/build-apk.py rebuilds it, but a
// rebuild that nobody re-runs is the same failure again. This suite fails the
// build when sonogen.apk and index.html disagree, or when the bytes that make
// the APK installable are not actually there.
//
// Usage: node tools/apk-tests.js
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
const APK = path.join(ROOT, "sonogen.apk");

let checks = 0, fails = [];
function ok(cond, msg, extra) {
  checks++;
  if (!cond) fails.push(msg + (extra === undefined ? "" : " [" + extra + "]"));
}

if (!fs.existsSync(APK)) {
  ok(false, "sonogen.apk exists (run `npm run apk` to build it)");
  console.log(JSON.stringify({ checks, fails }, null, 2));
  process.exit(1);
}

const buf = fs.readFileSync(APK);
const html = fs.readFileSync(path.join(ROOT, "index.html"));

/* --- the signing block, read from the bytes rather than trusted --- */
const eocd = buf.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
ok(eocd > 0, "the APK ends with an end-of-central-directory record");
const cdOffset = buf.readUInt32LE(eocd + 16);
ok(buf.subarray(cdOffset - 16, cdOffset).toString("latin1") === "APK Sig Block 42",
   "an APK Signing Block sits immediately before the central directory");
if (buf.subarray(cdOffset - 16, cdOffset).toString("latin1") === "APK Sig Block 42") {
  const size1 = Number(buf.readBigUInt64LE(cdOffset - 24));
  const sbOffset = cdOffset - size1 - 8;
  const size2 = Number(buf.readBigUInt64LE(sbOffset));
  ok(size1 === size2, "the signing block's two size fields agree", size1 + " vs " + size2);
  let off = sbOffset + 8, ids = [];
  const end = sbOffset + 8 + size1 - 8 - 16;
  while (off < end) {
    const plen = Number(buf.readBigUInt64LE(off));
    ids.push(buf.readUInt32LE(off + 8));
    off += 8 + plen;
  }
  ok(ids.includes(0x7109871a), "the block carries a v2 signature (id 0x7109871a)", ids.map((i) => "0x" + i.toString(16)).join(","));
}

/* --- the APK is built from this page, not an older one --- */
const central = buf.subarray(cdOffset, eocd);
const entries = {};
for (let i = 0; i + 46 < central.length;) {
  const nameLen = central.readUInt16LE(i + 28);
  const extraLen = central.readUInt16LE(i + 30);
  const commentLen = central.readUInt16LE(i + 32);
  const name = central.subarray(i + 46, i + 46 + nameLen).toString("utf8");
  entries[name] = {
    method: central.readUInt16LE(i + 10),
    csize: central.readUInt32LE(i + 20),
    usize: central.readUInt32LE(i + 24),
    offset: central.readUInt32LE(i + 42)
  };
  i += 46 + nameLen + extraLen + commentLen;
}
function readEntry(entry) {
  const nl = buf.readUInt16LE(entry.offset + 26);
  const el = buf.readUInt16LE(entry.offset + 28);
  const start = entry.offset + 30 + nl + el;
  const raw = buf.subarray(start, start + entry.csize);
  return entry.method === 8 ? require("zlib").inflateRawSync(raw) : raw;
}
const indexEntry = entries["assets/www/index.html"];
ok(indexEntry, "the APK contains assets/www/index.html");
if (indexEntry) {
  const data = readEntry(indexEntry);
  ok(crypto.createHash("sha256").update(data).digest("hex") ===
     crypto.createHash("sha256").update(html).digest("hex"),
     "the bundled page is byte-identical to index.html — rebuild the APK if this fails");
  const build = /__BUILD\s*=\s*"([\d.]+)"/.exec(data.toString("utf8"));
  const repoBuild = /__BUILD\s*=\s*"([\d.]+)"/.exec(html.toString("utf8"));
  ok(build && repoBuild && build[1] === repoBuild[1],
     "the APK carries the repository's build stamp", (build && build[1]) + " vs " + (repoBuild && repoBuild[1]));
}

/* --- every asset the WebView can load must be in the APK, byte for byte.
   The build used to rewrite only entries the template already contained, so
   a file added to WEB_ASSETS was silently dropped — the folliculometry
   folder fix shipped on the site in 3.57.0 and was never inside the APK.
   The list is read from the build script itself so the two can never drift
   apart again, and the generated bank script is checked against the exact
   wrapper tools/build-apk.py writes. --- */
const buildSrc = fs.readFileSync(path.join(ROOT, "tools", "build-apk.py"), "utf8");
const webAssets = (() => {
  const m = /WEB_ASSETS = \[([\s\S]*?)\]/.exec(buildSrc);
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
})();
ok(webAssets.length >= 11, "the WEB_ASSETS list is readable from build-apk.py", webAssets.length);
for (const name of webAssets) {
  const entry = entries["assets/www/" + name];
  ok(!!entry, "the APK contains assets/www/" + name);
  if (!entry) continue;
  const data = readEntry(entry);
  ok(crypto.createHash("sha256").update(data).digest("hex") ===
     crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, name))).digest("hex"),
     "assets/www/" + name + " is byte-identical to the repository copy");
}
const bankEntry = entries["assets/www/data/banks.js"];
ok(!!bankEntry, "the APK contains the generated assets/www/data/banks.js");
if (bankEntry) {
  const txt = readEntry(bankEntry);
  const prefix = Buffer.from("window.__SONOGEN_BANKS__ = ");
  ok(txt.subarray(0, prefix.length).equals(prefix) && txt[txt.length - 1] === 0x3b,
     "the bank script sets the global the loader reads");
  const want = Buffer.concat([prefix, fs.readFileSync(path.join(ROOT, "data", "banks.v1.json")), Buffer.from(";")]);
  ok(txt.equals(want), "the bank script is exactly the wrapper build-apk.py generates");
  let bank = null;
  try { bank = JSON.parse(txt.slice(prefix.length, -1).toString("utf8")); } catch (e) {}
  ok(bank && Array.isArray(bank.quiz) && bank.quiz.length > 200,
     "the bank script parses to a real quiz", bank && bank.quiz && bank.quiz.length);
}

/* --- the compiled manifest: versionName and versionCode, by walking the AXML.
   Not a byte-grep: the same bytes appear in several chunks, and an assertion
   that reads the wrong one passes while proving nothing. --- */
function axml(man) {
  const total = man.readUInt32LE(4);
  const chunks = [];
  for (let off = 8; off < total;) {
    const type = man.readUInt16LE(off), headerSize = man.readUInt16LE(off + 2),
      size = man.readUInt32LE(off + 4);
    chunks.push({ type, off, headerSize, size });
    off += size;
  }
  const pool = chunks.find((c) => c.type === 0x0001);
  const resmap = chunks.find((c) => c.type === 0x0180);
  const attrIds = [];
  if (resmap) {
    for (let i = 0; i < (resmap.size - resmap.headerSize) / 4; i++)
      attrIds.push(man.readUInt32LE(resmap.off + resmap.headerSize + 4 * i));
  }
  const strings = [];
  if (pool) {
    const count = man.readUInt32LE(pool.off + 8);
    const dataStart = pool.off + man.readUInt32LE(pool.off + 20);
    for (let i = 0; i < count; i++) {
      let p = dataStart + man.readUInt32LE(pool.off + pool.headerSize + 4 * i);
      let n = man.readUInt16LE(p); p += 2;
      if (n & 0x8000) { n = ((n & 0x7fff) << 16) | man.readUInt16LE(p); p += 2; }
      strings.push(man.toString("utf16le", p, p + n * 2));
    }
  }
  const found = {};
  for (const c of chunks) {
    if (c.type !== 0x0102) continue;               // start element
    const ext = c.off + c.headerSize;
    const attrStart = man.readUInt16LE(ext + 8), attrSize = man.readUInt16LE(ext + 10),
      attrCount = man.readUInt16LE(ext + 12);
    for (let i = 0; i < attrCount; i++) {
      const p = ext + attrStart + i * attrSize;
      const nameIdx = man.readUInt32LE(p + 4), type = man.readUInt8(p + 15),
        data = man.readUInt32LE(p + 16);
      const resid = nameIdx < attrIds.length ? attrIds[nameIdx] : 0;
      if (resid === 0x0101021b && type === 0x10) found.versionCode = data;
      if (resid === 0x0101021c && type === 0x03) found.versionName = strings[data];
    }
  }
  return found;
}

const manifest = (() => {
  for (let i = 0; i + 46 < central.length;) {
    const nameLen = central.readUInt16LE(i + 28), extraLen = central.readUInt16LE(i + 30),
      commentLen = central.readUInt16LE(i + 32);
    if (central.subarray(i + 46, i + 46 + nameLen).toString("utf8") === "AndroidManifest.xml") {
      const method = central.readUInt16LE(i + 10), csize = central.readUInt32LE(i + 20),
        offset = central.readUInt32LE(i + 42);
      const nl = buf.readUInt16LE(offset + 26), el = buf.readUInt16LE(offset + 28);
      const raw = buf.subarray(offset + 30 + nl + el, offset + 30 + nl + el + csize);
      return method === 8 ? require("zlib").inflateRawSync(raw) : raw;
    }
    i += 46 + nameLen + extraLen + commentLen;
  }
  return null;
})();
ok(manifest, "the APK contains a compiled AndroidManifest.xml");

const repoBuild = /__BUILD\s*=\s*"([\d.]+)"/.exec(html.toString("utf8"));
if (manifest) {
  const m = axml(manifest);
  ok(m.versionName === (repoBuild && repoBuild[1]),
     "versionName in the manifest matches the page", m.versionName + " vs " + (repoBuild && repoBuild[1]));
  ok(m.versionCode > 32501,
     "versionCode is above the withdrawn 2025 build (32501)", m.versionCode);
  ok(typeof m.versionCode === "number" && m.versionCode > 0, "versionCode was actually read", m.versionCode);
}

/* --- the page must offer it on the site, hide it inside the APK, and be
       honest about replacing an old install --- */
const pageHtml = html.toString("utf8");
ok(/id="install-android"[^>]*href="sonogen\.apk"/.test(pageHtml), "the page links to sonogen.apk");
ok(!/install\.hidden = true/.test(pageHtml), "the link is never unconditionally hidden");
ok(/html\[data-in-apk\]\s+#install-android\s*,\s*html\[data-in-apk\]\s+#apk-note\s*\{\s*display:\s*none\s*!important/.test(pageHtml),
   "the download is hidden only when the page is running inside the APK container");
ok(/html\[data-in-apk\]\s+#install-pwa\s*\{\s*display:\s*none\s*!important/.test(pageHtml),
   "the browser Install button is hidden inside the APK container too");
ok(/#install-pwa\[hidden\]\s*\{\s*display:\s*none\s*!important/.test(pageHtml),
   "the Install button honours [hidden] over the button style");
ok(/location\.protocol\s*===\s*"file:"/.test(pageHtml) && /android_asset/.test(pageHtml),
   "the container is detected from the wrapper's file:///android_asset/ URL");
ok(/uninstall it first/i.test(pageHtml), "the page warns that the 2025 install must be removed first");
ok(/APK Signing Block|build-apk/.test(fs.readFileSync(path.join(ROOT, "README.md"), "utf8")),
   "the README documents the APK build");

const size = (buf.length / 1e6).toFixed(2);
console.log(JSON.stringify({ checks, fails, apk: "sonogen.apk", bytes: buf.length, sizeMB: size }, null, 2));
process.exit(fails.length ? 1 : 0);
