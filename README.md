# Babsinogen

Clinical decision-support for obstetric biometry, Doppler, anomaly markers, organ size, and **serial folliculometry**.

Live site: [https://babsinogen-alt.github.io/Sonogen/](https://babsinogen-alt.github.io/Sonogen/)

This repository is a **static GitHub Pages app** (`index.html` plus icons). Open the file in GitHub and use the pencil icon to edit. Nothing is sent to a server — measurements stay in the browser (optional IndexedDB log, local folliculometry series).

## Installing the Android app

The site ships its own APK: **`sonogen.apk`**, built from the same `index.html`
this page is. `tools/build-apk.py` does that — it takes the last Gradle-built
container, swaps in the current web assets, patches `versionName` and
`versionCode` in the compiled manifest, and signs the result with APK Signature
Scheme v2 (`tools/apksign.py`, pure Python, no Android SDK or JDK).

```sh
pip install cryptography
python3 tools/build-apk.py          # writes ./sonogen.apk
python3 tools/build-apk.py --check  # does the APK carry the current page?
```

Two facts worth knowing before installing:

- **The signature is this project's own key**, held in `.apk-signing/` and never
  committed. The 2025 APK was signed with a key we do not have, so Android
  refuses to install this build over an older Sonogen ("App not installed") —
  uninstall the old one first. Builds from this script share one key, so later
  ones update normally.
- **v2 is required, not optional.** The app targets API 36, and Android 11+
  rejects a v1-only APK, so a `jarsigner`-era build would not install at all.
  That is why the signer is implemented here instead of shelling out to one.

## Modules

1. **Dating & EDD** — LMP (Naegele), CRL (Robinson–Fleming), MSD fallback, ACOG/AIUM/SMFM Committee Opinion 700 redating, FHR ranges
2. **Biometry** — HC / cephalic index / shape-corrected BPD, Hadlock I–IV EFW, Hadlock 1984 GA, growth centiles 24–41 weeks
3. **Doppler** — UA-PI (INTERGROWTH-21st LMS centiles), AEDF/REDF, MCA-PSV (Mari), CPR, uterine artery, ductus venosus
4. **Anomaly** — structured markers (CNS, NT, chest, renal, liquor, placenta)
5. **Folliculometry** — serial follicle tracking, cycle-aware interpretation (natural / irregular / OI / IUI / ART), ovulation-sign scoring, endometrial correlation, end-of-tracking impression
6. **Organ size** — age-graded references
7. **Reports & Log** — printable summary; optional on-device save with explicit consent
8. **Quiz** — six topical banks, 20 clinical-scenario questions each (Dating, Biometry, Doppler, Anomaly, Folliculometry, Gynaecology & organ size)
9. **References** — bibliography for every formula and threshold used in the app

## Folliculometry (how it thinks)

- Trends over time matter more than a single diameter.
- **Mean diameter = two orthogonal diameters** (a third is optional, recommended ≥15 mm). A single diameter is labelled a single diameter.
- Expected ovulation ≈ **cycle length − luteal length** (default luteal 14 days, typical 12–16), or **trigger date + ~36–40 h** when a trigger is recorded. A 28-day cycle is **not** assumed, and irregular cycles are never forced to a calendar call.
- Mature/pre-ovulatory size is a **range** (18–25 mm natural; stimulated trigger size is protocol-dependent, commonly 17–20 mm IVF and 21–22 mm clomiphene). Growth is read against natural (~1.0–2.0 mm/day) and stimulated (~1.5–2.5 mm/day) bands.
- Ovulation is inferred from a **cluster of signs** (collapse, a follicle no longer seen, ≥30% shrinkage, crenation, internal echoes, *new* pouch-of-Douglas fluid, corpus luteum, trilaminar→secretory shift). Two signs = probable; three or more including a strong sign = consistent with ovulation. Ultrasound cannot prove oocyte release.
- A mature follicle that **persists or grows** across the window with luteal wall/endometrial change is flagged as **possible LUFS**, and that pattern is never converted into a “probable ovulation” call.
- **Ovarian morphology** (adults, transvaginal): FNPO ≥20 or volume ≥10 mL per the 2023 guideline; not applied in adolescents or from a transabdominal count.
- If serial data are weak, the report says so, and the **Suggested next step** card gives the interval, the mid-luteal progesterone date, and the confirmation options.

Teaching series are on the Folliculometry tab: **Load ovulatory example** and **Load irregular / inconclusive**.

## What changed in 3.47.0 (the gaps between correct and trustworthy)

Three things were audited rather than assumed. All three were short.

### Contrast — the app failed WCAG AA in the light theme

Every piece of accented text used the brand red `#C45C4A`, which measures
**3.68:1** on the page and **4.10:1** on a card. AA needs **4.5:1** for text
below 18.66 px. That included the dock labels, the 11 px chips, the
search-result tags, and **the decision-support disclaimer**.

| token | value | on page | on card |
|---|---|---|---|
| `--accent` (kept: fills, borders, large numerals) | `#C45C4A` | 3.68 | 4.10 |
| `--accent-text` (new: all small text) | `#A8473A` | **5.05** | **5.62** |
| `--signal-text` (new: warnings) | `#96551C` | **5.08** | **5.64** |
| `--accent-fill` (new: buttons carrying white text) | `#B34F3D` | 4.87 with `--on-accent` | |

The dark theme already passed (6.38 / 5.70), which is why nobody noticed.
Filled buttons moved from `--accent` to `--accent-fill`, because white text on
the undarkened brand red was 4.01:1.

`tools/contrast.js` parses **both palettes out of `index.html`**, applies the
real thresholds to every text-on-background pairing — including the tinted
backgrounds behind badges, active dock items and selected quiz options, which
is where contrast usually dies — and also asserts that the text-safe tokens are
actually *used*. It fails against the previous build. 42 checks, wired into
`npm run check`.

### Orientation — there was no front door

Home now carries a collapsed **Start here**:

- **Three menus, three jobs** — Measure (enter numbers), Exam (findings →
  report), Report (what a colleague reads)
- **A safe order of work** — dating basis first, then measurements, then the
  exam's expected views, then the impression
- **What it refuses to do** — no invented scores, no silent corrections, no
  transmission, no proof of ovulation
- the decision-support statement, pointing at the references and review ledger

Collapsed by default, so it never stands between a regular user and the work.

### Restore — the one destructive path was silent

Importing a backup wrote over every stored key with **no confirmation** and
never said what it replaced. Restoring an older file onto a device holding newer
work is the quiet way to lose a clinic's records.

- refuses while the device holds data unless **"Replace what is on this device"** is ticked
- reports exactly how many items and saved reports it wrote
- distinguishes a full or blocked disk from a bad file

Tests: `audit-tests.js` **172 → 193**, `contrast.js` **42** (new).
17-panel snapshot re-baselined for the new Home and Log content only.

## What changed in 3.46.0 (Measure and More were dead on arrival)

**The most useful bug report so far: "Everything under measure is not
responding to clicks."** That single sentence, plus "search still works",
localised it to one line.

`openDialog` made the page behind a dialog unreachable by marking every child
of `<body>` `inert` — every child **except the dialog element itself**. But the
Measure and More sheets live **inside** `<div id="app">`. So opening one marked
its own ancestor inert, and `inert` is inherited: the browser discarded every
click inside the sheet it had just opened. The sheet appeared, items highlighted
on hover, and nothing happened.

Search and the error form kept working because those overlays sit outside
`#app`.

```js
// before — inerted the dialog's own parent
body.children.forEach(c => { if (c !== el) c.setAttribute("inert", ""); });

// after — never inert an ancestor of the dialog
body.children.forEach(c => { if (c === el || c.contains(el)) return; ... });
```

Anything *not* reached stays reachable, which is the failure direction that
cannot lock a clinician out of a control.

**Why the suites missed it:** jsdom does not implement `inert`, so every
"button clicked, panel changed" assertion passed while a real browser discarded
the click. New `tools/inert.js` implements the part of the spec that matters —
an activation event is never delivered to a node with an inert ancestor — and
asserts that:

- every dialog is not itself inside an inert subtree
- no control inside a dialog is trapped behind inert
- a sheet item **actually navigates**
- nothing remains inert after all dialogs close
- the dock reopens a sheet and it is still usable

Against the previous build it fails **8** checks; against this one, 31/31 pass.

`npm run check` now runs it, so a dialog that inerts its own container cannot
ship again.

## What changed in 3.45.0 (instant open from cache, and a device report)

**Loading: the shell was network-first.** Every launch — including one with a
complete copy already on the device — waited for a round trip to GitHub Pages
before anything could paint. On a slow mobile connection that is seconds of
blank screen on *every* open.

`sw.js` now serves the cached shell immediately and refreshes it in the
background (stale-while-revalidate):

| case | before | after |
|---|---|---|
| first launch, online | network | network |
| any launch with a cache | **waits on the network** | instant from cache |
| offline with a cache | cache (after failing) | instant from cache |
| new build available | silently swapped on next nav | served old, **"Update ready — reload"** |

Freshness is not traded away quietly: the refreshed shell is compared with the
one served, and only a real difference raises the existing update chip, so a
clinician moves to the new build deliberately rather than mid-form.

**Diagnosis: "icons not responding" could not be reproduced here.** The suites
now cover clean storage, six hostile payload shapes, storage that throws,
missing IndexedDB, repeat panel visits, 176 clicked buttons and every sheet
item — all pass. Guessing twice was enough, so the app now answers the question
itself: **About → Report an error → Copy device report** prints

- the build number
- whether this browser could run the app script **at all**
- whether boot completed
- how many controls were actually connected (`184 connected of 186`)
- which panels drew nothing
- document transfer size, time to DOM ready, service-worker and storage state, browser string

No measurements and no identifiers. That distinguishes "the script never
arrived" from "the script arrived and the wiring failed" — which is the
difference between a network fix and a wiring fix.

Tests: `audit-tests.js` **161 → 172**. Everything else unchanged.

## What changed in 3.44.0 (sections that did nothing, and typing that lagged)

Both complaints were reproduced before anything was changed. Neither was a
render-speed problem, and neither was in the tests.

**1. "Many icons and sections are not responding."** Every list and map is read
back from `localStorage` with `JSON.parse(text) || []`. That only survives JSON
that *will not parse*. A value that parses to the **wrong shape** — an object
where an array belongs, or the reverse — was handed straight to `.forEach`
inside a panel render, threw, and left a fully drawn screen: blank result cards,
inert buttons, no timers, and nothing shown to the clinician. One malformed
stored record was enough. Reproduced with six hostile payloads (object, array,
scalar, string, boolean, `null` for every key): `home`, `exam` and `report`
failed, and the Measure and More sheets came up **empty** — dock buttons that
look live and open an empty box.

Fixed at the source rather than key by key:

- **One shape guard** (`loadList` / `loadMap`) used by every loader, so this
  cannot recur one storage key at a time.
- **Panel setup claims its flag only after it succeeds.** It used to claim it
  first, so a single throw marked a panel "done" forever — the screen drew and
  the taps did nothing, on every later visit too.
- **The report's eight blocks fail independently** and say so, instead of one
  block leaving the outline with empty cards.
- **Boot is guarded per binding step and as a whole**, with a visible message
  instead of a console-only `TypeError`.
- **The dock sheets rebuild themselves** if ever found empty.
- New suite `tools/resilience.js` boots the real file against all six hostile
  payloads and demands zero errors, every panel reachable, both sheets
  populated, and every item navigating. Run against the shipped 3.43.0 code it
  fails **16** checks; against this build, 36/36 pass.

**2. "The app is responding and loading slowly."** Keystrokes rebuilt biometry,
dating, Doppler, impression, BPP, anomaly **and the whole report** — including
the report card, which is not on screen while you type. Measured at 22.7 ms of
work per keystroke in the harness (an order of magnitude more on a phone).

- Keystrokes are **coalesced to one pass per animation frame**.
- Only the fields that feed the panel being viewed are recomputed.
- A single **debounced pass** brings the report and every off-screen panel
  current once the typing stops.
- **22.7 ms → 0.07 ms** per keystroke.
- The rendered DOM of all 17 panels is **byte-identical** to 3.43.0 (snapshot
  drift `[]`, 291,918 chars), so no number on screen changed.

Tests: `audit-tests.js` **144 → 161**, new `resilience.js` **36**,
`follicle2.js` 280, snapshot 17 panels. `tools/audit.js`: boot 1,180 ms,
`slowTabs: []` (was `organ` at 374 ms), 176 buttons clicked, 0 errors.

**Not changed:** every formula, threshold and reference range. The 1.28 MB
single-file split remains **unapproved** and was not attempted.

## What changed in 3.43.0 (the printed series catches up with the screen)

The print-out is the page a colleague reads, and the cards added over the last few releases had never been checked on paper.

- **The luteal table now prints**, alongside the series, chart, cycle interpretation, reserve context, OHSS drivers, next step and structured impression — in that order.
- **The print stylesheet got rules for the tables and chips** it was newly printing. Without them a table prints with no rules between rows, which is unreadable on paper. `.compare-table` now gets borders, header rules, tabular padding and a fixed size inside `#f-print-area`.
- The test asserts the print area really holds the cards, the table markup and the day-1 date row — **not just that a print function was called**, which is what the old check did.
- Tests: `follicle2.js` **273 → 280**.

## What changed in 3.42.0 (luteal length gets a history — and a stale-date bug falls out)

- **One row per cycle** in Folliculometry: day 1, the recorded ovulation day, and the measured luteal length. A cycle closes the moment the next day 1 exists, so the answer appears when day 1 is corrected, not one interaction later.
- **A lower bound is not a length.** Until the next day 1 is entered the row reads **“≥ N days”**, because a luteal phase is only knowable once the next period starts.
- Names **short** cycles (<10 days), reports the **median of completed cycles**, and says outright that one short cycle is a finding to follow with a repeat — not a luteal-phase deficiency diagnosis (a mistimed ovulation date, a short follicular phase or a delayed period all give the same number).
- **The bug this found:** moving day 1 forward past a recorded ovulation date left that date attached to the new cycle, producing a **negative cycle day** and silently shifting the ovulatory window, the next-scan advice and the progesterone date behind it. Day 1 now clears the stale date and explains why; `fExpectedOv` refuses an ovulation date that predates its own day 1; the table refuses the impossible row.
- Tests: `follicle2.js` **256 → 273** — archive dedupe, lower bound, short wording, live-day-1 close, negative-day guard.
- **The snapshot harness was still lying, differently.** The residual "drift" was not rendering at all: the only difference between the two hashed strings was **attribute order** on one input (`data-wired="1" data-a11y="1"` versus the reverse), written by whichever wiring path ran first. Both are harness-internal markers, so they are now normalised out. Found by dumping both hashed strings and diffing them rather than guessing at a delay — the earlier settle-wait had masked the symptom without finding the cause. Three consecutive runs: identical hash, `290,863` chars.

## What changed in 3.41.0 (the review claim becomes checkable, and the exam catalog becomes a test)

- **A review ledger on About.** The app claimed "last reviewed 26 Sep 2026" with a quarterly re-check as the plan; that date was stale, and a date alone proves nothing. Thirteen numbered entries now name the rule re-read and the sentence that depends on it: SRU viability + the PUL refusal, ACOG 700 windows, Hadlock/NICHD/Chitty centiles, ISUOG growth and Doppler, Quintero + Delphi TAPS, follicle size bands, Rotterdam/AE-PCOS/2023 PCOM with every withhold rule, the OHSS bands + no-score contract, AMH conversion, the **NICE versus ASRM** progesterone disagreement, ACR TI-RADS, BI-RADS with no point score, IOTA/RMI.
- It says plainly what the review **is** (an authored re-read) and what it is **not** (external peer review, and it did not re-download every source or check for newer society statements).
- **The exam catalog is now a tested contract** (`window.__examCatalog`): all **28** workflows must point only at panels that exist, every organ/anomaly step must name a section its own panel really offers, aliases must resolve, and no exam may be listed without a workflow.
- That test **found no broken step**. The one that looked broken — `fluid` under the growth scan — is correctly an anomaly-panel section; the test was wrong, not the app, and it was rewritten to check each panel against its own picker.
- Tests: `audit-tests.js` **136 → 144**.

## What changed in 3.40.0 (two duplicate helpers removed, and a flaky baseline fixed)

Prompted by rating the codebase rather than assuming it was clean.

- **Duplicate definitions found by scanning every top-level function name:** `esc()` and `normalCdf()` each existed twice. JavaScript lets the later definition win, so both *happened* to be correct — the first `esc()` was dead code, and the first `normalCdf()` was an older, less precise copy of the same approximation that could never run. Both removed; the surviving escaping helper is now the single implementation, with the older `fEsc` name documented as its alias.
- **No behaviour change**, which is the point: every test count is identical (256 / 136 / 30).
- **`tools/snapshot.js` was flaky, not drifting.** The `log` panel renders in two passes, and a fixed 260 ms sleep occasionally caught it between them — the hash alternated between two 6,229-character states across runs. It now waits for the *rendered text to stop changing* (settled twice) instead of guessing a delay; three consecutive runs give identical hashes and identical character counts.

## What changed in 3.39.0 (search that forgives a typo, and dead ends that aren't)

- **A live status line** says how many modules matched and that Enter opens the first. **Enter now opens the first hit of whichever list is populated** — a term with no module lands on its teaching entry instead of doing nothing.
- **Repairs instead of an empty sheet**, tried in order and only offered when they find something: the acronym built from a phrase's initials (`renal artery stenosis` → `RAS`), the same word with its **first letter wrong** (`olygohydramnios` → `oligohydramnios`), or a word **one character away** from a term the app actually prints — checked against a vocabulary of ~1,600 words mined from the banks. The repair is shown as a hit with the change named; the box is never edited behind the reader's back, and a term that already matches is never "repaired".
- **Dead ends show the last six searches** kept on this device: clickable to run again, clearable in place. Queries are remembered, results never are.
- The search field is labelled for what it does and carries an `aria-live` status region.
- Tests: `audit-tests.js` **117 → 136** — each repair, no suggestion when nothing would be found, no "repair" of a working term, memory capped at six strings, and clearing removing the key. Measured cost: vocabulary build **15 ms once**, suggestion **7 ms** for four queries.

## What changed in 3.38.0 (the search reaches the teaching banks)

The app carried five hand-written banks — **320 quiz questions, 45 cases, 14 protocols, 20 red flags, 161 glossary entries** — and none of them was searchable. Typing the right term produced "no matching module".

- One **`BANK_INDEX`** built from those banks next to `JUMP_INDEX`; the banks stay the single source of truth (the index only points at entries that already exist).
- Up to **one hit per bank** under *"In the teaching banks"*, with the matched phrase shown in a short excerpt. Title matches outrank body matches.
- **Every hit opens its target**, not the panel: a red flag switches the protocol half to red flags and selects it, a case opens that case, an acronym pre-filters the glossary, a quiz hit starts that topic — and offers a clean way back to the quiz home.
- No guessing: one-character queries and absent terms return nothing.
- Tests: glossary search invariants in the in-app self-test; `audit-tests.js` **98 → 117** — every index entry must resolve to a real question, case, checklist or glossary term, and each of the four deep links is exercised end to end.

## What changed in 3.37.0 (the progesterone result, read against both band systems)

The imaging can time the test; this release reads the answer.

- **Mid-luteal progesterone + unit** beside the cycle fields, nmol/L or ng/mL, converted at `1 ng/mL = 3.18 nmol/L`.
- **Both published systems, not one**: `>30 nmol/L` consistent with ovulation (NICE); `16–30` equivocal; **`9.5–16` nmol/L explicitly reports that ASRM's `>3 ng/mL` threshold and NICE's `>30 nmol/L` disagree** rather than silently picking a winner; below both, the card names pre-ovulation sampling, anovulation and a mistimed sample.
- **Dated for the actual cycle**: the card prints the correct sampling window from a recorded ovulation date where there is one, or from cycle length − luteal length otherwise — and says which it used.
- Repeats that a progesterone rise confirms **luteinisation, not follicular rupture**; the same line lands in the next-step card, copied summary and print-out. Blank input yields no interpretation.
- Tests: `follicle2.js` **243 → 256**, including the 30.0 boundary, the NICE/ASRM disagreement band, ng→nmol conversion and the no-input case.

## What changed in 3.36.0 (the luteal phase is measured, not assumed)

The deferred "luteal-length tracking" item, done as one source of truth rather than a new widget.

- **`Ovulation date (if known)`** on the tracking cycle. When it is set, the luteal length is *measured*: the ovulatory window, next-step advice, series header, copy summary and print-out all read from that date, and the assumed 14 days stops being used.
- **One priority order**, in `fExpectedOv`: recorded ovulation date → trigger estimate (hCG ≈ 36–40 h, agonist one day earlier) → cycle length − luteal length. Every card, the chart shading and the print line now agree by construction.
- **Stated honestly**: the field note and the print summary say which source is in force, how many days have elapsed since ovulation, and that **under 10 days is a short luteal phase** (normal ≈ 11–16). The assumed length is clamped to 10–16 rather than propagated if nonsense is typed.
- **Guards**: a stored ovulation date before cycle day 1, or in the future, is shown empty instead of silently moving the window.
- Tests: `follicle2.js` **232 → 243** — measured-beats-assumed, measured-beats-trigger, trigger fallback and agonist offset, clamping, and the pre-cycle-date guard.

## What changed in 3.35.0 (OHSS drivers and AMH, listed not scored)

Two deferred items, built the way the standing rule requires: a driver list with sources, never an invented score.

- **OHSS drivers card** (Folliculometry). Lists, for a stimulated cycle: age under 30; AMH above 3.4 ng/mL; the largest number of **≥11 mm follicles** recorded in the series, read against the 17–19 band where the British Fertility Society advises considering preventive measures; and a recorded trigger. Each item names its source and the guideline caveat. **No total, no percentage, no dose, no trigger recommendation.** A natural or irregular cycle shows the same facts as *context* and says why.
- **AMH on the patient folder** (ng/mL, with `1 ng/mL = 7.14 pmol/L` stated). Validated at the form: a pmol/L value pasted into an ng/mL box (e.g. `35`) is dropped rather than misread. It renders a **reserve context card** beside the largest recorded antral count, positioned against the published low (<1.0), high-response (>3.4, ASRM 2024) and very-low (<0.3 → consider premature ovarian insufficiency) markers — and states that bands are assay- and laboratory-specific, that a low value is *not* a fertility test, and that a high value is *not* a PCOS diagnosis.
- **Citations** added to the Folliculometry references block and the glossary: ESHRE ovarian-stimulation guidelines 2019/2025 (>18 follicles ≥11 mm is a high response; ≥19 in agonist cycles), BFS policy 2024 (>17–19 follicles → consider prevention; oestradiol alone must not decide), ASRM/*F&S* 2024 (baseline PCOS/previous OHSS/AFC >24/AMH >3.4; trigger >17 follicles >10 mm, E2 >3500 pg/mL, >15 oocytes).
- Tests: `tools/follicle2.js` **211 → 232 assertions** — the 19-follicle band, the AMH driver, the count-not-score contract, natural-cycle downgrade, empty states, the absence of any printed "risk %", and the unit-error drop.

## What changed in 3.34.0 (dialogs that behave, and a regression net)

- **One dialog controller.** `openDialog` / `closeDialog` / `topDialog` serve the Measure sheet, More sheet, search and report-an-error overlay. Opening moves focus in; **Tab and Shift+Tab are trapped**; every element behind the dialog gets `inert`; Esc closes the top layer; closing returns focus to the trigger. Previously a sheet declared `aria-modal="true"` while Tab walked into the hidden form behind it, and the background stayed clickable.
- **Dead code removed, verified first.** Two `querySelectorAll(".bottom-nav …")` loops iterated a set that no longer exists, and 22 CSS rules styled classes nothing uses (an older tab bar, scan cards, segmented controls, `.logo-wrap`, `.aux-stack`-style leftovers). Each was checked against the whole file before deletion.
- **Structural regression harness** (`tools/snapshot.js`, in `npm run check`). It boots the app, walks all 17 panels with a fixed working set, normalises dates, timestamps, sizes and generated ids, hashes the rendered DOM, and compares against `tools/snaps/*.sha`. It is a **DOM snapshot, not a pixel test** — the sandbox has no browser, and the file says so rather than implying screenshots exist. `npm run snapshot:update` rewrites the baselines deliberately.
- Tests: `tools/audit-tests.js` **98 assertions** (13 new for the dialog contracts: focus in, inert background released, Tab wrap both ways, Esc, focus return, search using the same controller).

## What changed in 3.33.0 (organisation: one list, every menu)

- **One module list.** `MODULES` declares each of the 17 panels with a name, a dock, a Home group and a one-line purpose. The Measure and More sheets are **generated** from it at boot, `DOCK_FOR` (dock highlighting) is derived from it, the Home groups read `HOME_GROUPS`, and the new **Modules** table on About renders it. A panel cannot exist without a home, and a menu cannot list something with no panel behind it — both directions are asserted.
- **Grouped menus.** Measure groups its seven calculators as Obstetrics / Gynaecology / General with a small uppercase section head; More groups as Clinical reference (open) / Learning / This device.
- **Display controls moved to the header.** Dark room, A+ and A− were buried in the More sheet; they now sit in the header as a labelled group, persist as before, and repaint the charts.
- **A “How to use this app” index** on About answers the practical tasks — start an exam, enter biometry, date a pregnancy, track follicles, read the ovarian criteria, write the report, save/backup, understand an abbreviation, change display, keyboard-only — each with where it lives and what to do. Rendered from `HELP_TASKS`.
- **A bug the refactor exposed:** after generating the sheets, the fourteen per-button click handlers bound to nothing, so Measure/More entries stopped navigating. Replaced with one delegated handler per sheet, now covered by a test that clicks a generated entry and checks the panel opens.
- Tests: `tools/audit-tests.js` **85 assertions** — module list vs the 17 `.panel-view` ids in both directions, unique ids, every module has a valid dock and a purpose, sheet entries unique and complete, the generated entries actually navigate, the header controls work, and the Modules map and how-to index render in full.

## What changed in 3.32.0 (acronyms, and dates instead of cycle days)

- **A glossary for every short form.** About → *Acronyms, abbreviations and symbols* holds 159 entries grouped by domain (biometry, Doppler, gynaecology, societies, mnemonics, app/format terms). Each entry gives the expansion, what it means for the number you are entering, and the setting it is used in — so `PI` is defined as a formula and `MoM` as a normalisation, not just spelled out.
- **Collisions are named, not hidden.** `cm` (centimetre vs cisterna magna), `ET` (endometrial thickness vs embryo transfer), `CL` (corpus luteum vs older usage for crown–rump length) and `LMS` (the lambda–mu–sigma chart model vs LMP) each carry a caution.
- **Named rules explain themselves.** Naegele, Robinson, Hellman/Kobayashi, Doubilet & Benson, Doubilet & Greenes, Manning, Quintero, Jacobs RMI, Lambert, Andrade, Grantz, Prince & Stark and the Khalil consensus each say what the eponym means and where it is used.
- **The glossary is a search hit.** `JUMP_INDEX` carries an entry, so typing `EFW`, `CPR` or `MoM` and pressing Enter opens About with the filter already applied to that term.
- **Spelled out where it is first met.** Dating labels CRL and MSD; Biometry labels BPD, OFD, HC, AC and FL; Doppler card titles name the umbilical, middle cerebral, uterine and ductus venosus vessels, and define CPR; the BPP card expands BPP and NST.
- **Trigger → calendar dates.** A recorded hCG/agonist trigger now prints the 34–37 h retrieval window and the 24–42 h IUI window as real dates (`fTriggerWindowText`), plus how long ago it was given, with the explicit caveat that nothing is scheduled by the app.
- **Progesterone advice carries the NICE bands** (test 7 days before the expected period, not fixed day 21; >30 nmol/L consistent with ovulation, 16–28 equivocal, <30 review or repeat) instead of one bare number.
- Tests: `tools/audit-tests.js` is now **61 assertions**, including that every high-traffic abbreviation has an entry, no entry is a bare expansion, colliding forms carry a caution, the filter counts and empties correctly, and the trigger/progesterone text names its windows and bands.

## What changed in 3.31.0 (whole-app audit pass)

- **Escaping is real.** Both escaping helpers had been identity functions, so quiz, case and report text was injected as markup. `esc()` now escapes `& < > " '`, with `fEsc` as the single implementation.
- **Ovarian criteria are no longer misapplied.** A postmenopausal ovary shows volume as a description and states that the PCOM thresholds do not apply; an ovary under 20 years shows no adult thresholds (International PCOS Guideline 2023 is adult, transvaginal only). New life-stage and age fields, cited in the card.
- **Storage honesty.** Reports are capped at 200 and the trim is announced; a refused write aborts the success message instead of claiming a save. Folder storage is capped at 120 records (open folder kept), and the independent `follicle-folder-fix.js` saver honours the same cap.
- **Preference writes report failure.** Theme, bookmarks, protocol ticks, case progress and saved templates route through `saveSmall()`, which announces once per session instead of swallowing the error.
- **Quiz progress survives a tab switch** and offers Resume or Discard; progress clears on submit.
- **Charts follow the theme.** Growth-chart curves, grid, ticks, markers and legend use palette variables, including a new `--fetus-1…4` identity palette; the theme toggle repaints biometry, dating and folliculometry charts.
- **Structure.** Each panel is a labelled `region`, the skip link moves real keyboard focus, references use `h2` under the `h1`, dialogs take focus, and labels are bound with `for=`.
- Tests: `tools/audit.js` (whole-app click/boot audit) and `tools/audit-tests.js` (41 assertions over each fix above), both in `npm run check`.

## What changed in 3.30.0 (data integrity, entry speed, dark mode)

- **A save can no longer fail silently.** `fSaveState` now returns a result and, on a full or blocked device, tells the user and points at the backup — previously the exception was swallowed and the UI still said “Scan saved”.
- **One scan per folder per day.** A same-date save offers to replace the existing scan instead of silently doubling the timeline; future-dated scans are refused.
- **Faster entry.** Paste a whole set into any diameter box (`R 18x17, L 9x8`, decimal commas tolerated, one pair per line); Enter/↓ moves to the next row and adds one at the end, ↑ goes back; **Add follicle** inserts at the top and focuses d1; a **Fill typical dimensions** preset seeds a normal reproductive-age ovary for editing.
- **One endometrium engine.** Folliculometry and the gynae module now share `endoPremenopausal(mm, phase)`, so a 6.5 mm lining is described identically in both tabs, phase-aware (a thin shedding lining on day 3 is normal; the same number in the late follicular phase is a finding).
- **Dark mode fixed.** Both growth charts draw from CSS variables (`var(--panel)`, `var(--line)`, `var(--accent)`, `var(--muted)`), and the new folliculometry chips, tags and tables have `[data-theme="dark"]` rules.
- **Stale APK withdrawn.** The header no longer offers the old APK download; the install note points at Add to Home screen, which serves the current build and self-updates.
- Tests: `tools/follicle2.js` is now **211 assertions**, including paste-parsing edge cases, the failed-write contract, duplicate/future dates, the shared endometrium bands and a check that no hard-coded light-theme colour remains in the chart markup.

## What changed in 3.29.0 (folliculometry only — no obstetric formula changed)

- **Measurement.** Two orthogonal diameters are the default mean; a third is optional and is recommended for follicles ≥15 mm. A single diameter is stored and reported as a single diameter, never as a mean.
- **Size bands** follow ASRM/ISUOG: dominant 10–14 mm, late dominant 14–18 mm (usually the ovulatory follicle, growing fastest), pre-ovulatory 18–25 mm in natural cycles, and protocol-dependent trigger ranges when stimulated (commonly 17–20 mm for IVF, 21–22 mm in clomiphene cycles). Nothing over 30 mm is called pre-ovulatory.
- **Growth** is read against published bands: natural ~1.0–1.4 mm/day (up to ~2.0), stimulated ~1.7–2.0 mm/day. Stagnation is <0.6× the lower band over ≥48 h; a one-day interval is not called slow, and a post-ovulation decrease is not reported as growth.
- **Ovulatory window** = cycle length − luteal length (clamped 21–90 and 10–16 days), or the trigger date + ~36–40 h when a trigger is recorded.
- **Ovulation signs** are counted once each, absolute findings count without a previous scan, and a dominant follicle that is no longer visualised is a sign. Three or more signs including a strong one (collapse, disappearance, ≥30% drop, corpus luteum) = consistent with ovulation; two = probable.
- **LUFS** is a deliberate pattern check: a leading follicle ≥15 mm that persists or grows across the window without collapse, while the wall or the endometrium turns luteal. It requires two scans, and it now outranks secondary signs, so a persistent follicle can no longer be mislabelled “probable ovulation”.
- **Suggested next step** names the interval to the next scan from the measured rate, the mid-luteal progesterone date (7 days after the expected ovulation, with the NICE and ASRM thresholds), and the confirmation alternatives.
- **Ovarian morphology.** Optional per-ovary length × width × height (×0.523 for mL) and antral count (2–9 mm), read against the 2023 International PCOS Guideline adult transvaginal thresholds (FNPO ≥20 or volume ≥10 mL, with Rotterdam's ≥12 noted). Withheld for a transabdominal route, for an ovary containing the dominant follicle or a corpus luteum (use the contralateral ovary), and under 20 years.
- **Chart.** The expected ovulatory window is shaded, the 18 mm maturity line is dashed, every interval is annotated in mm/day, and a recorded collapse is drawn as a hollow point.
- **Export.** Print series (a clean print/PDF of the series only) and Copy summary (plain text for the notes field).
- **Validation before saving** refuses diameters outside 1–99 mm, a d2 without a d1, partial ovarian volumes, antral counts outside 0–60, cycle day 0 and a 60 mm endometrium; a soft warning flags three diameters that differ by more than 15 mm.
- **Bugs fixed.** The cycle context was rewritten from the form on every render; cycle-day overrides could inject NaN; the free-fluid sign was duplicated; folder age was never stored; the demo series had no antral data.
- Tests: `node tools/follicle2.js` — 211 assertions over every rule above; `npm run check` runs the harness, accessibility, workflow and folliculometry suites.

## What changed in 3.28.0 (interface and reliability only — no formula changed)

- **No blank or unstyled flash.** The page paints with a boot guard; the splash hides at first paint and can never cover a working screen.
- **One screen per patient.** A live digest at the top of Check & report lists dating method, EDD, GA, weight with centile, UA-PI, CPR, MCA-PSV, cervical length, and the follicle series. Tapping a row jumps to the field that owns it.
- **Report preview.** See the exact printed sheet before printing. Print is unchanged underneath.
- **Keyboard model.** `/` or Ctrl/Cmd+K for search, arrow keys through hits, Esc closes the top layer, Alt+←/→ walks tabs, Ctrl/Cmd+Enter prints, Ctrl/Cmd+Shift+Z undoes the last delete.
- **Swipe** left/right between Home, Measure, Check & report, Report, and More on phones and tablets.
- **Undo** for deletions: saved reports, drafts, worksheets, follicle folders and scans, cleared scan entries, and an overwritten impression.
- **Accessibility.** Skip link, labelled dialogs, polite live announcements for tab and clipboard changes, and every input carries an accessible name (0 unnamed controls).
- **Storage health.** A meter with a warning before the device fills, and a clear message if a save fails on quota.
- **Offline truth.** The header says whether the device is online, and shows "Update ready — reload" when a new service worker is waiting.
- **Faster entry in folliculometry.** A quick row (largest diameter + endometrium) and an at-a-glance strip: leading size, largest diameter, cycle day, expected ovulation day, growth to peak, and the ovulatory window.
- **Bug fixed.** A folder name was stored in both `name` and `initials`, so labels grew into "NAME · NAME" after re-saving. Labels are now de-duplicated and the write path is single-sourced.

## Testing locally

`tools/` contains a jsdom harness used during development. It is **not** deployed.

```bash
npm install          # jsdom only
npm test             # boots the app, walks every tab, runs the built-in self-test
npm run flow         # starts all 30 examinations, saves a report, opens the archive, runs a quiz
```

## How to edit on GitHub

1. Open [index.html](./index.html).
2. Click the pencil.
3. Commit changes to `main`.
4. GitHub Pages rebuilds in about a minute. If you previously installed the PWA, the header shows **Update ready — reload** when the new worker is waiting. Bump `CACHE_NAME` in `sw.js` on every release; the app serves the cached HTML immediately and refreshes it in the background (stale-while-revalidate), so an offline launch still gets the shell.

Do **not** upload a `.zip` as a single file. GitHub Pages serves the unzipped files at the repository root.

## Disclaimer

Decision support only. Correlate every flag with clinical findings, departmental protocol, and serial trends. Not a substitute for clinical judgement.
