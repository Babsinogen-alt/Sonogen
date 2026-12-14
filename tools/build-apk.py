#!/usr/bin/env python3
"""Build Sonogen.apk from the page in this repository.

WHY THIS EXISTS
---------------
The app shipped a sonogen.apk from 3.25.1 onward, but it was never a second
codebase: it is a WebView wrapper whose only asset is a copy of index.html plus
the icons, loaded from a fixed file:// URL inside the APK. When the page moved
on, the APK did not, so the header's download link had to be hidden to stop
handing people a build from 2025. This script removes that problem: the APK is
rebuilt from the same page the website serves, on demand.

HOW
---
The existing APK is the container. Its compiled AndroidManifest, DEX, resources
and native libraries are carried over byte for byte; only the web assets are
replaced, and two integers/strings in the compiled manifest are patched in
place. No Android SDK, no aapt2, no gradle.

Then the file is signed with APK Signature Scheme v2 by tools/apksign.py, which
is pure Python. That is not a shortcut around signing: it is the signature that
is actually required. The app targets API 36, and Android 11+ refuses to install
an APK signed only with v1 ("No signature found in package of version 2 or
newer"), so a jarsigner-era v1-only build would not install on a modern phone
anyway.

WHAT IS TRUE ABOUT THIS BUILD, STATED PLAINLY
---------------------------------------------
  * It is signed with OUR key, generated on first use and stored in
    .apk-signing/ (git-ignored). NOT the key the 2025 APK was signed with, which
    we do not have. So Android will refuse to install this over an existing
    3.25.1 install: uninstall the old app first. That is a signature mismatch,
    not a corrupt file. From then on every build from this script shares one
    key, so later builds install over earlier ones normally.
  * It is a sideload build, self-signed. It is not a Play Store upload and does
    not pretend to be one.
  * It needs network access only to be downloaded; the page itself runs offline.

USAGE
-----
  python3 tools/build-apk.py                 # build Sonogen.apk
  python3 tools/build-apk.py --check         # does the bundled page match?
  python3 tools/build-apk.py --verify FILE   # verify a signed APK's v2 block
  python3 tools/build-apk.py --self-test     # signer unit test, no SDK needed

Requires `cryptography` (pip install cryptography) for signing. A JDK is not
required and is not used.
"""

import argparse
import binascii
import hashlib
import json
import os
import re
import struct
import sys
import zipfile
import zlib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import apksign  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# The pristine 3.25.1 container: manifest, DEX and resources only. Kept so a
# rebuild is reproducible and never chained off a previously signed file.
TEMPLATE = os.path.join(ROOT, "tools", "apk-template.apk")
# The built file, named exactly what index.html links to (href="sonogen.apk").
DEFAULT_OUT = os.path.join(ROOT, "sonogen.apk")
DEFAULT_KEYSTORE = os.path.join(ROOT, ".apk-signing", "sonogen-release.pem")
DEFAULT_CERT = os.path.join(ROOT, ".apk-signing", "sonogen-release.cert.der")

# Bit 11: names are UTF-8. Nothing else is set, so there is no data descriptor.
FLAGS = 0x0800

# Everything the WebView can load. Kept in step with sw.js's ASSETS list.
WEB_ASSETS = [
    "index.html",
    "manifest.json",
    "privacy.html",
    "sw.js",
    "favicon.svg",
    "icon-192.png",
    "icon-512.png",
    "icon-maskable-512.png",
    "apple-touch.png",
    "logo-mark.png",
    "follicle-folder-fix.js",
]


def collect_files():
    """Every file this build places under assets/www/, keyed by zip path.

    Shared by the build and --check so the two can never disagree about what
    belongs in the APK. data/banks.js is generated here: the Android wrapper's
    WebView refuses fetch() on a file:// document (the container never enabled
    allow-file-access-from-file-urls), so the teaching bank travels as a
    script that sets window.__SONOGEN_BANKS__ — the first thing the page's
    loader reads. The website keeps fetching the JSON; only this wrapper is
    build-time. Keep its prefix byte-identical to the one tools/apk-tests.js
    rebuilds when it byte-checks the shipped APK.
    """
    files = {}
    for name in WEB_ASSETS:
        src = os.path.join(ROOT, name)
        if not os.path.exists(src):
            die("missing web asset: %s" % name)
        files["assets/www/" + name] = open(src, "rb").read()
    banks = open(os.path.join(ROOT, "data", "banks.v1.json"), "rb").read()
    files["assets/www/data/banks.js"] = b"window.__SONOGEN_BANKS__ = " + banks + b";"
    return files


# versionCode history. The 2025 build was 32501. Android only offers an update
# when the new versionCode is greater, so this must never go backwards.
VERSION_CODE_BASE = 30000


def die(msg):
    print("build-apk: " + msg, file=sys.stderr)
    raise SystemExit(1)


def build_stamp():
    html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    m = re.search(r'__BUILD\s*=\s*"([0-9][0-9.]*)"', html)
    if not m:
        die("index.html has no __BUILD stamp")
    return m.group(1)


def version_code(version):
    """Map a dotted version to an int: 3.56.0 -> 35600.

    Digit-wise so ordering matches the version: 3.56.0 (35600) > 3.25.1 (32501),
    which is what makes this an update rather than a downgrade.
    """
    parts = (version.split(".") + ["0", "0"])[:3]
    major, minor, patch = (int(p) for p in parts)
    code = major * 10000 + minor * 100 + patch
    if code < 32502:
        die("versionCode %d would not be an upgrade over the shipped 32501" % code)
    return code


# --- the compiled AndroidManifest ------------------------------------------
# versionName is a UTF-16 string in the manifest's string pool and versionCode
# is a plain uint32 in the start-element chunk. Both are patched in place, so
# no aapt2 is needed. Same-length replacement only for the string: a different
# length would move every pool offset that follows it.

def manifest_chunks(m):
    u16 = lambda o: struct.unpack_from("<H", m, o)[0]
    u32 = lambda o: struct.unpack_from("<I", m, o)[0]
    total, off = u32(4), 8
    out = []
    while off < total:
        out.append((u16(off), off, u16(off + 2), u32(off + 4)))
        off += out[-1][3]
    return out


def patch_manifest(m, version, code):
    """Patch versionName and versionCode in the compiled binary XML."""
    u16 = lambda o: struct.unpack_from("<H", m, o)[0]
    u32 = lambda o: struct.unpack_from("<I", m, o)[0]
    chunks = manifest_chunks(m)

    pool = next((c for c in chunks if c[0] == 0x0001), None)
    resmap = next((c for c in chunks if c[0] == 0x0180), None)
    if not pool or not resmap:
        die("manifest is missing its string pool or resource map")

    _, poff, phsize, _ = pool
    scount, flags, sstart = u32(poff + 8), u32(poff + 16), u32(poff + 20)
    if flags & 0x100:
        die("the manifest string pool is UTF-8; this script only patches UTF-16")
    data = poff + sstart

    def string_at(i):
        p = data + u32(poff + phsize + 4 * i)
        n = u16(p)
        p += 2
        if n & 0x8000:
            n = ((n & 0x7FFF) << 16) | u16(p)
            p += 2
        return p, n, m[p:p + n * 2].decode("utf-16-le", "replace")

    name_off, name_len, old_name = None, 0, None
    for i in range(scount):
        p, n, s = string_at(i)
        if re.fullmatch(r"\d+\.\d+\.\d+", s):
            name_off, name_len, old_name = p, n, s
            break
    if name_off is None:
        die("could not find versionName in the compiled manifest")
    if len(version) != name_len:
        die("version %r is %d characters but the manifest slot holds %d (%r); "
            "patch an equal-length version" % (version, len(version), name_len, old_name))

    _, roff, rhsize, _ = resmap
    attr_ids = [u32(roff + rhsize + 4 * i) for i in range((chunks[[c[1] for c in chunks]
                                                          .index(roff)][3] - rhsize) // 4)]

    patched = bytearray(m)
    patched[name_off:name_off + name_len * 2] = version.encode("utf-16-le")
    old_code = None
    for ctype, coff, chsize, csize in chunks:
        if ctype != 0x0102:  # RES_XML_START_ELEMENT_TYPE
            continue
        ext = coff + chsize
        _ns, _name, astart, asize, acount = struct.unpack_from("<IIHHH", m, ext)
        for i in range(acount):
            p = ext + astart + i * asize
            _ans, name_idx, _raw, _vsize, _res0, dtype, value = struct.unpack_from(
                "<IIIHBBI", m, p)
            resid = attr_ids[name_idx] if name_idx < len(attr_ids) else 0
            if resid == 0x0101021B:      # android:versionCode
                if dtype != 0x10:
                    die("android:versionCode is not a plain integer in the manifest")
                old_code = value
                struct.pack_into("<I", patched, p + 16, code)
            elif resid == 0x0101021C:    # android:versionName
                if dtype != 0x03:
                    die("android:versionName is not a string reference in the manifest")
    if old_code is None:
        die("could not find android:versionCode in the compiled manifest")
    return bytes(patched), old_name, old_code


# --- zip surgery ------------------------------------------------------------

def rebuild(template, out, files, manifest_bytes):
    """Rewrite the ZIP with the new assets, then re-sign from scratch.

    Entry order, compression method and stored flags are carried over so the
    platform reads the file exactly as it read the original. Nothing here is
    signed yet; the signing block is added afterwards.
    """
    zin = zipfile.ZipFile(template)
    with open(out, "wb") as fh:
        central = []
        for info in zin.infolist():
            name = info.filename
            data = zin.read(name)
            if name == "AndroidManifest.xml":
                data = manifest_bytes
            elif name in files:
                data = files[name]
            compress = info.compress_type
            crc = binascii.crc32(data) & 0xFFFFFFFF
            extra = b""
            offset = fh.tell()
            name_b = name.encode("utf-8")

            payload = data
            if compress == zipfile.ZIP_DEFLATED:
                comp = zlib.compressobj(9, zlib.DEFLATED, -15)
                payload = comp.compress(data) + comp.flush()
            elif compress != zipfile.ZIP_STORED:
                die("unsupported compression method %d on %s" % (compress, name))

            # resources.arsc must be 4-byte aligned and the stored entries are
            # aligned the way zipalign would leave them. A ZIP extra field is a
            # 4-byte header plus payload, so a 1-3 byte gap becomes a 5-7 byte
            # field rather than an impossible 1-3 byte one.
            align = 4
            if name == "resources.arsc" or compress == zipfile.ZIP_STORED:
                base = offset + 30 + len(name_b)
                need = (align - base % align) % align
                if need:
                    total = need + align            # 5..7 bytes, a legal field
                    extra = struct.pack("<HH", 0xD935, total - 4) + b"\x00" * (total - 4)

            fh.write(b"PK\x03\x04")
            fh.write(struct.pack("<HHHHHIIIHH", 20, FLAGS, compress, 0, 0, crc,
                                 len(payload), len(data), len(name_b), len(extra)))
            fh.write(name_b + extra + payload)
            central.append((name_b, compress, crc, len(payload), len(data), offset,
                            extra, info.external_attr, info.create_system))

        # Entries the container never carried. The loop above only rewrites
        # names the template already contains, so a file added to WEB_ASSETS
        # was silently dropped — the folliculometry folder fix shipped on the
        # site in 3.57.0 and was never inside the APK. Append anything new,
        # sorted and with a fixed timestamp, so rebuilds stay byte-reproducible.
        written = {i.filename for i in zin.infolist()}
        www_extattr = next((i.external_attr for i in zin.infolist()
                            if i.filename.startswith("assets/www/")), 0)
        for name in sorted(files):
            if name in written:
                continue
            data = files[name]
            compress = zipfile.ZIP_DEFLATED
            comp = zlib.compressobj(9, zlib.DEFLATED, -15)
            payload = comp.compress(data) + comp.flush()
            crc = binascii.crc32(data) & 0xFFFFFFFF
            extra = b""
            offset = fh.tell()
            name_b = name.encode("utf-8")
            fh.write(b"PK\x03\x04")
            fh.write(struct.pack("<HHHHHIIIHH", 20, FLAGS, compress, 0, 0, crc,
                                 len(payload), len(data), len(name_b), len(extra)))
            fh.write(name_b + extra + payload)
            central.append((name_b, compress, crc, len(payload), len(data), offset,
                            extra, www_extattr, 3))

        cd_off = fh.tell()
        for (name_b, compress, crc, csize, usize, offset, extra,
             extattr, sysm) in central:
            fh.write(struct.pack("<IHHHHHHIIIHHHHHII", 0x02014B50, 20, 20, FLAGS,
                                 compress, 0, 0, crc, csize, usize, len(name_b),
                                 len(extra), 0, 0, 0, extattr, offset))
            # the extra field must be echoed here: readers trust this copy's
            # length, so omitting the bytes makes them parse entry data as extra
            fh.write(name_b + extra)
        cd_size = fh.tell() - cd_off
        fh.write(struct.pack("<IHHHHIIH", 0x06054B50, 0, 0, len(central),
                             len(central), cd_size, cd_off, 0))


# --- signing ----------------------------------------------------------------

def load_or_create_key(keystore, cert_path):
    """Load the build key, generating a self-signed one on first use."""
    from datetime import datetime, timedelta, timezone

    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import rsa
    from cryptography.x509.oid import NameOID

    if os.path.exists(keystore) and os.path.exists(cert_path):
        key = serialization.load_pem_private_key(open(keystore, "rb").read(), None)
        cert_der = open(cert_path, "rb").read()
        return key, cert_der, False

    os.makedirs(os.path.dirname(keystore), exist_ok=True)
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([
        x509.NameAttribute(NameOID.COMMON_NAME, "Sonogen"),
        x509.NameAttribute(NameOID.ORGANIZATION_NAME, "Sonogen"),
        x509.NameAttribute(NameOID.COUNTRY_NAME, "NG"),
    ])
    now = datetime.now(timezone.utc)
    cert = (x509.CertificateBuilder()
            .subject_name(name).issuer_name(name)
            .public_key(key.public_key())
            .serial_number(x509.random_serial_number())
            .not_valid_before(now - timedelta(days=1))
            # Android requires a certificate valid at install time; give it 30
            # years so a build does not quietly expire.
            .not_valid_after(now + timedelta(days=365 * 30))
            .add_extension(x509.BasicConstraints(ca=False, path_length=None),
                           critical=True)
            .sign(key, hashes.SHA256()))
    pem = key.private_bytes(serialization.Encoding.PEM,
                            serialization.PrivateFormat.PKCS8,
                            serialization.NoEncryption())
    with open(keystore, "wb") as fh:
        fh.write(pem)
    os.chmod(keystore, 0o600)
    with open(cert_path, "wb") as fh:
        fh.write(cert.public_bytes(serialization.Encoding.DER))
    return key, cert.public_bytes(serialization.Encoding.DER), True


def sign_file(path, keystore, cert_path):
    from cryptography.hazmat.primitives import serialization

    key, cert_der, created = load_or_create_key(keystore, cert_path)
    pub_der = key.public_key().public_bytes(
        serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    unsigned = open(path, "rb").read()
    signed = apksign.sign(unsigned, key, cert_der, pub_der)
    open(path, "wb").write(signed)
    return created, hashlib.sha256(cert_der).hexdigest()


def check_bundled(path=DEFAULT_OUT):
    """--check: does the built APK carry every current page asset, byte for byte?"""
    if not os.path.exists(path):
        die("no built APK at %s (run without --check first)"
            % os.path.relpath(path, ROOT))
    want = build_stamp()
    files = collect_files()
    z = zipfile.ZipFile(path)
    problems = []
    for name, want_bytes in sorted(files.items()):
        try:
            have = z.read(name)
        except KeyError:
            problems.append(name + " is missing")
            continue
        if hashlib.sha256(have).hexdigest() != hashlib.sha256(want_bytes).hexdigest():
            problems.append(name + " differs from the repository copy")
    print("index.html in the repo : %s" % want)
    print("web assets checked     : %d" % len(files))
    for p in problems:
        print("  MISMATCH %s" % p)
    print("byte-identical         : %s"
          % ("yes (all %d)" % len(files) if not problems else "no (%d problems)" % len(problems)))
    return 0 if not problems else 1


def build_apk(keystore, cert_path, out):
    if not os.path.exists(TEMPLATE):
        die("no sonogen.apk to use as the container")
    version = build_stamp()
    code = version_code(version)

    files = collect_files()

    print("Sonogen %s (versionCode %d) · %d bundled web assets"
          % (version, code, len(files)))

    zin = zipfile.ZipFile(TEMPLATE)
    manifest, old_name, old_code = patch_manifest(
        zin.read("AndroidManifest.xml"), version, code)
    print("  versionName %s -> %s   versionCode %d -> %d (patched in place)"
          % (old_name, version, old_code, code))

    tmp = out + ".unsigned"
    rebuild(TEMPLATE, tmp, files, manifest)
    # refuse to sign something a ZIP reader cannot open: the central directory
    # is written by hand, so this is the check that catches a framing mistake
    bad = zipfile.ZipFile(tmp).testzip()
    if bad is not None:
        die("rebuilt archive is corrupt at %s" % bad)
    created, fingerprint = sign_file(tmp, keystore, cert_path)
    if created:
        print("  generated a new signing key at %s"
              % os.path.relpath(keystore, ROOT))
    os.replace(tmp, out)

    # prove the output before anyone is handed it
    report = apksign.verify(open(out, "rb").read())
    print("  signed: %s · certificate SHA-256 %s"
          % (", ".join(report["schemes"]), fingerprint[:32] + "…"))
    print("  verified: APK content digests and signature re-checked OK")

    size = os.path.getsize(out)
    print("  wrote %s (%.2f MB)" % (os.path.relpath(out, ROOT), size / 1e6))
    print("  sha256 %s" % hashlib.sha256(open(out, "rb").read()).hexdigest())

    # prove the output before anyone is handed it: every asset, not just the
    # page — a rebuild that quietly drops a file is the defect this guards.
    zout = zipfile.ZipFile(out)
    for name, want_bytes in sorted(files.items()):
        try:
            have = zout.read(name)
        except KeyError:
            die("the built APK is missing %s" % name)
        if hashlib.sha256(have).hexdigest() != hashlib.sha256(want_bytes).hexdigest():
            die("the built APK's %s does not match the repository" % name)
    print("  verified: all %d web assets present and byte-identical" % len(files))


def main():
    ap = argparse.ArgumentParser(description="Rebuild Sonogen.apk from index.html")
    ap.add_argument("--check", action="store_true",
                    help="report whether the bundled page matches the repository")
    ap.add_argument("--verify", metavar="APK", help="verify an APK's v2 signature")
    ap.add_argument("--self-test", action="store_true",
                    help="run the signer's own test (sign, verify, detect tampering)")
    ap.add_argument("--keystore", default=os.environ.get("SONOGEN_KEYSTORE", DEFAULT_KEYSTORE))
    ap.add_argument("--cert", default=os.environ.get("SONOGEN_CERT", DEFAULT_CERT))
    ap.add_argument("--out", default=DEFAULT_OUT)
    args = ap.parse_args()

    if args.self_test:
        result = apksign.self_test()
        print(json.dumps(result, indent=2))
        return 0 if result["ok"] else 1
    if args.verify:
        print(json.dumps(apksign.verify(open(args.verify, "rb").read()), indent=2))
        return 0
    if args.check:
        return check_bundled()
    build_apk(args.keystore, args.cert, args.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
