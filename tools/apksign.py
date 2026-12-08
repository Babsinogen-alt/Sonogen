#!/usr/bin/env python3
"""APK Signature Scheme v2 signing and verification, in pure Python.

WHY THIS EXISTS
---------------
`tools/build-apk.py` rebuilds Sonogen.apk by editing the ZIP and the compiled
AndroidManifest directly, so no Android SDK is needed. The one remaining piece
that wanted a JDK was signing: `jarsigner` and `apksigner` both ship with the
full JDK, which is not available here.

That matters because the app targets API 36, and Android 11+ refuses to install
an APK signed only with v1 — the installer reports
"No signature found in package of version 2 or newer"
(INSTALL_PARSE_FAILED_NO_CERTIFICATES). A jarsigner-built, v1-only file would
not install on any modern phone. v2 is therefore the scheme that is actually
required, and it is small enough to implement directly:

  * the file is cut into three sections: entries (up to the signing block),
    the central directory, and the EOCD;
  * each section is hashed in 1 MiB chunks — per chunk
    SHA-256(0xa5 || uint32le(len) || chunk) — then the chunk digests folded as
    SHA-256(0x5a || uint32le(n) || digests);
  * that digest goes into signed-data, signed with RSA PKCS#1 v1.5 SHA-256;
  * the result is wrapped in the APK Sig Block (id 0x7109871a).

Only when hashing is the EOCD's "central directory offset" field rewritten, to
the signing block's offset. In the file on disk it points at the real central
directory: ZIP readers, and Android's own verifier, both locate the block as
"the bytes immediately before the central directory".

Reference: source.android.com/docs/security/features/apksigning/v2

SCOPE, STATED PLAINLY
---------------------
v2 only. No v3, no signing-certificate lineage/rotation, no Play upload. That
is exactly what a self-signed sideloaded build needs; minSdk is 26, so every
supported device understands v2.

`verify()` re-derives all of the above from the finished bytes and checks the
RSA signature against the embedded certificate, so the build can prove its own
output. `--self-test` signs a synthetic APK and confirms that tampering and
signature-stripping are both caught.
"""

import hashlib
import struct

CHUNK = 1024 * 1024
V2_BLOCK_ID = 0x7109871A
PADDING_BLOCK_ID = 0x42726577  # documented "verity padding" id; ignored by readers
SIG_BLOCK_MAGIC = b"APK Sig Block 42"

# v2 signature algorithm ids.
ALG_RSA_PKCS1_SHA256 = 0x0103
ALG_RSA_PKCS1_SHA512 = 0x0104

_ALG = {
    ALG_RSA_PKCS1_SHA256: (hashlib.sha256, "sha256"),
    ALG_RSA_PKCS1_SHA512: (hashlib.sha512, "sha512"),
}


class SignError(Exception):
    pass


# --- little-endian primitives ----------------------------------------------

def u32(v):
    return struct.pack("<I", v)


def u64(v):
    return struct.pack("<Q", v)


def lp(data):
    """uint32 length prefix, used by every field inside signed-data."""
    return u32(len(data)) + data


def seq(*parts):
    return b"".join(lp(p) for p in parts)


def read_lp(data, off=0):
    (n,) = struct.unpack_from("<I", data, off)
    start, end = off + 4, off + 4 + n
    if end > len(data):
        raise SignError("length-prefixed field runs past its parent")
    return data[start:end], end


def read_seq(data):
    out, off = [], 0
    while off < len(data):
        item, off = read_lp(data, off)
        out.append(item)
    return out


# --- ZIP framing ------------------------------------------------------------

def zip_layout(data):
    """Return (entries_end, cd_offset, eocd, sb_offset_or_None).

    `cd_offset` comes from the EOCD and, in a v2-signed file, points at the
    real central directory — which is what makes the signing block findable as
    "16 bytes of magic immediately before it".
    """
    eocd = data.rfind(b"PK\x05\x06")
    if eocd < 0:
        raise SignError("no end-of-central-directory record")
    cd_offset = struct.unpack_from("<I", data, eocd + 16)[0]
    if cd_offset < 16 or cd_offset > len(data):
        raise SignError("EOCD central-directory offset is out of range")
    sb_offset = None
    if data[cd_offset - 16:cd_offset] == SIG_BLOCK_MAGIC:
        (sb_size,) = struct.unpack_from("<Q", data, cd_offset - 24)
        sb_offset = cd_offset - sb_size - 8
        if sb_offset < 0 or struct.unpack_from("<Q", data, sb_offset)[0] != sb_size:
            raise SignError("APK Sig Block size fields disagree")
    return (sb_offset if sb_offset is not None else cd_offset), cd_offset, eocd, sb_offset


def three_section_digest(data, cm_off, entries_end, cd_offset, eocd, hasher=hashlib.sha256):
    """Digest over the three sections, each chunked separately.

    Per the spec the file is split into (1) entries, up to the signing block,
    (2) the central directory, (3) the EOCD onwards; chunking restarts at the
    start of *each* section, so a 1 MiB boundary never straddles two sections.
    Only the EOCD copy has its central-directory offset replaced by `cm_off`.
    """
    eocd_copy = bytearray(data[eocd:])
    eocd_copy[16:20] = u32(cm_off)
    sections = [
        bytes(data[0:entries_end]),
        bytes(data[cd_offset:eocd]),
        bytes(eocd_copy),
    ]
    chunk_digests = []
    for section in sections:
        for i in range(0, len(section), CHUNK):
            chunk = section[i:i + CHUNK]
            chunk_digests.append(
                hasher(b"\xa5" + u32(len(chunk)) + chunk).digest())
    return hasher(b"\x5a" + u32(len(chunk_digests)) + b"".join(chunk_digests)).digest()


# --- block construction -----------------------------------------------------

def build_signed_data(cert_der, content_digest, algo=ALG_RSA_PKCS1_SHA256):
    # signed-data (unprefixed) = lp(digests seq) | lp(certs seq) | lp(attrs seq);
    # each item inside a sequence carries its own uint32 length prefix.
    digests = lp(u32(algo) + lp(content_digest))
    certs = lp(cert_der)
    attrs = b""  # no additional attributes; none are required for v2
    return lp(digests) + lp(certs) + lp(attrs)


def build_signer(signed_data, signature, public_key_der, algo=ALG_RSA_PKCS1_SHA256):
    sigs = lp(u32(algo) + lp(signature))
    # the signer embeds signed-data as one length-prefixed field; the signature
    # is over that field's *contents*, not over the prefix.
    return lp(signed_data) + lp(sigs) + lp(public_key_der)


def build_v2_value(signer):
    """v2 value: a length-prefixed sequence of length-prefixed signers."""
    return lp(lp(signer))


def build_sig_block(value, block_id=V2_BLOCK_ID, pad_to=0):
    """Wrap a v2 value in an APK Sig Block.

    Pairs are uint64 length | uint32 id | value, and the block's size field
    counts the pairs plus the trailing size and magic, but not itself.

    pad_to, when set, adds a documented padding pair so the block reaches that
    total size. Padding is optional and off by default: nothing in the install
    path needs it.
    """
    def pair(bid, val):
        return u64(4 + len(val)) + u32(bid) + val

    pairs = pair(block_id, value)
    if pad_to:
        room = pad_to - 32 - len(pairs)  # 32 = 8 leading + 8 trailing + 16 magic
        if room >= 8:
            pairs += pair(PADDING_BLOCK_ID, b"\x00" * (room - 8))
    size = len(pairs) + 8 + 16
    return u64(size) + pairs + u64(size) + SIG_BLOCK_MAGIC


def place_sig_block(data, block):
    """Insert the block before the central directory and fix the EOCD offset."""
    entries_end, cd_offset, eocd, _ = zip_layout(data)
    out = bytearray(data[:entries_end]) + bytearray(block) + bytearray(data[cd_offset:])
    new_eocd = eocd + len(block) - (cd_offset - entries_end)
    # the CD now physically starts after the block; the EOCD must say so
    struct.pack_into("<I", out, new_eocd + 16, cd_offset + len(block))
    return bytes(out)


# --- signing ----------------------------------------------------------------

def sign(data, private_key, cert_der, public_key_der, algo=ALG_RSA_PKCS1_SHA256, pad_to=0):
    """Sign a complete but unsigned APK, returning the v2-signed bytes."""
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.asymmetric import padding

    hasher, hash_name = _ALG[algo]
    entries_end, cd_offset, eocd, sb_offset = zip_layout(data)
    if sb_offset is not None:
        raise SignError("input already has a signing block; strip it first")

    # the future block starts where the central directory starts today
    cm_off = entries_end
    content_digest = three_section_digest(data, cm_off, entries_end, cd_offset, eocd, hasher)
    signed_data = build_signed_data(cert_der, content_digest, algo)
    h = hashes.SHA256() if hash_name == "sha256" else hashes.SHA512()
    signature = private_key.sign(signed_data, padding.PKCS1v15(), h)
    signer = build_signer(signed_data, signature, public_key_der, algo)
    block = build_sig_block(build_v2_value(signer), V2_BLOCK_ID, pad_to)
    return place_sig_block(data, block)


# --- verification -----------------------------------------------------------

def parse_block(data):
    """Return {block_id: value} for the APK Sig Block, or raise SignError."""
    _, _, _, sb_offset = zip_layout(data)
    if sb_offset is None:
        raise SignError("no APK Signing Block: this file is not v2/v3-signed")
    (size,) = struct.unpack_from("<Q", data, sb_offset)
    pairs_start = sb_offset + 8
    pairs_end = sb_offset + 8 + size - 8 - 16
    out, off = {}, pairs_start
    while off < pairs_end:
        (plen,) = struct.unpack_from("<Q", data, off)
        if plen < 4 or off + 8 + plen > pairs_end:
            raise SignError("malformed id-value pair in the signing block")
        pid = struct.unpack_from("<I", data, off + 8)[0]
        out[pid] = data[off + 12:off + 8 + plen]
        off += 8 + plen
    return out


def verify(data):
    """Re-derive every digest and check the signature. Returns a report."""
    from cryptography import x509
    from cryptography.exceptions import InvalidSignature
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import ec, padding, rsa
    from cryptography.hazmat.primitives.serialization import load_der_public_key

    entries_end, cd_offset, eocd, sb_offset = zip_layout(data)
    pairs = parse_block(data)
    if V2_BLOCK_ID not in pairs:
        raise SignError("no v2 signature (block id 0x%08x) present" % V2_BLOCK_ID)

    # the block value is one length-prefixed sequence of length-prefixed signers
    signer_seq, _ = read_lp(pairs[V2_BLOCK_ID], 0)
    if len(signer_seq) != len(pairs[V2_BLOCK_ID]) - 4:
        raise SignError("v2 block sequence length disagrees with its value")
    signers = read_seq(signer_seq)
    if not signers:
        raise SignError("v2 block contains no signers")

    reports = []
    for signer_blob in signers:
        fields = read_seq(signer_blob)
        signed_data, signatures_blob, public_key = fields[0], fields[1], fields[2]

        sd = read_seq(signed_data)
        digest_records = {}
        for rec in read_seq(sd[0]):
            digest_records[struct.unpack_from("<I", rec)[0]] = read_lp(rec, 4)[0]
        cert_list = read_seq(sd[1])
        if not cert_list:
            raise SignError("signer has no certificate")
        sig_records = {}
        for rec in read_seq(signatures_blob):
            sig_records[struct.unpack_from("<I", rec)[0]] = read_lp(rec, 4)[0]

        if sorted(digest_records) != sorted(sig_records):
            raise SignError("digest and signature algorithm sets differ")

        key = load_der_public_key(public_key)
        cert_key = x509.load_der_x509_certificate(cert_list[0]).public_key()
        if (key.public_numbers() != cert_key.public_numbers()
                or type(key) is not type(cert_key)):
            raise SignError("signing key does not match the first certificate")

        for algo, expected in digest_records.items():
            if algo not in _ALG:
                raise SignError("unsupported digest algorithm 0x%04x" % algo)
            actual = three_section_digest(data, sb_offset, entries_end, cd_offset,
                                          eocd, _ALG[algo][0])
            if actual != expected:
                raise SignError("APK content digest mismatch for algorithm 0x%04x" % algo)

        for algo, sig in sig_records.items():
            if algo not in _ALG:
                raise SignError("unsupported signature algorithm 0x%04x" % algo)
            h = hashes.SHA256() if _ALG[algo][1] == "sha256" else hashes.SHA512()
            try:
                if isinstance(key, rsa.RSAPublicKey):
                    key.verify(sig, signed_data, padding.PKCS1v15(), h)
                else:
                    key.verify(sig, signed_data, ec.ECDSA(h))
            except InvalidSignature:
                raise SignError("signature did not verify for algorithm 0x%04x" % algo)

        reports.append({
            "algorithms": ["0x%04x" % a for a in sorted(digest_records)],
            "certificate_sha256": hashlib.sha256(cert_list[0]).hexdigest(),
        })

    return {"schemes": ["v2"], "signers": reports,
            "block_size": struct.unpack_from("<Q", data, sb_offset)[0] + 8}


# --- self test --------------------------------------------------------------

def self_test():
    """Sign a minimal APK, verify it, then prove tampering is caught."""
    import zlib
    from datetime import datetime, timedelta, timezone

    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import rsa
    from cryptography.x509.oid import NameOID

    def make_zip(payload):
        name = b"a.txt"
        crc = zlib.crc32(payload) & 0xFFFFFFFF
        local = (b"PK\x03\x04" + struct.pack("<HHHHHIIIHH", 20, 0, 0, 0, 0, crc,
                                             len(payload), len(payload), len(name), 0)
                 + name + payload)
        central = (b"PK\x01\x02" + struct.pack("<HHHHHHIIIHHHHHII", 20, 20, 0, 0, 0, 0,
                                               crc, len(payload), len(payload),
                                               len(name), 0, 0, 0, 0, 0, 0) + name)
        eocd = b"PK\x05\x06" + struct.pack("<HHHHIIH", 0, 0, 1, 1, len(central),
                                           len(local), 0)
        return local + central + eocd

    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "Sonogen self-test")])
    now = datetime.now(timezone.utc)
    cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name)
            .public_key(key.public_key()).serial_number(x509.random_serial_number())
            .not_valid_before(now - timedelta(days=1))
            .not_valid_after(now + timedelta(days=3650)).sign(key, hashes.SHA256()))
    cert_der = cert.public_bytes(serialization.Encoding.DER)
    pub_der = key.public_key().public_bytes(serialization.Encoding.DER,
                                            serialization.PublicFormat.SubjectPublicKeyInfo)

    unsigned = make_zip(b"hello sonogen")
    signed = sign(unsigned, key, cert_der, pub_der)
    report = verify(signed)

    tampered = bytearray(signed)
    tampered[30 + 1] ^= 0xFF          # first payload byte of the single entry
    tamper_caught = False
    try:
        verify(bytes(tampered))
    except SignError:
        tamper_caught = True

    stripped_caught = False
    try:
        verify(unsigned)
    except SignError:
        stripped_caught = True

    # padding must not disturb the digest or the block walk
    padded = verify(sign(unsigned, key, cert_der, pub_der, pad_to=4096))

    return {
        "schemes": report["schemes"],
        "certificate_sha256": report["signers"][0]["certificate_sha256"],
        "block_added_bytes": len(signed) - len(unsigned),
        "tamper_detected": tamper_caught,
        "stripping_detected": stripped_caught,
        "padded_ok": padded["schemes"] == ["v2"],
        "ok": tamper_caught and stripped_caught,
    }


if __name__ == "__main__":
    import json
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "--self-test":
        result = self_test()
        print(json.dumps(result, indent=2))
        sys.exit(0 if result["ok"] else 1)
    if len(sys.argv) > 1:
        print(json.dumps(verify(open(sys.argv[1], "rb").read()), indent=2))
        sys.exit(0)
    print(__doc__)
