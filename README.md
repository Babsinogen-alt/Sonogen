# Babsinogen

Clinical decision-support for obstetric biometry, Doppler, anomaly markers, organ size, and **serial folliculometry**.

Live site: [https://babsinogen-alt.github.io/Sonogen/](https://babsinogen-alt.github.io/Sonogen/)

This repository is a **static GitHub Pages app** (`index.html` plus icons). Open the file in GitHub and use the pencil icon to edit. Nothing is sent to a server — measurements stay in the browser (optional IndexedDB log, local folliculometry series).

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
- Expected ovulation ≈ **cycle length − luteal length** (default luteal 14 days, typical 12–16). A 28-day cycle is **not** assumed.
- Mature/pre-ovulatory size is a **range** (often ~18–25 mm in natural cycles; stimulated trigger size is protocol-dependent, often ~16–22 mm).
- Ovulation is inferred from a **cluster of signs** (collapse or ≥30% shrinkage, crenation, internal echoes, pouch-of-Douglas fluid, corpus luteum, trilaminar→secretory shift). Two signs = probable; three or more with collapse or a typical corpus luteum = consistent with ovulation. Ultrasound cannot prove oocyte release.
- If serial data are weak, the report says so and recommends a repeat scan.

Teaching series are on the Folliculometry tab: **Load ovulatory example** and **Load irregular / inconclusive**.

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
4. GitHub Pages rebuilds in about a minute. If you previously installed the PWA, the header shows **Update ready — reload** when the new worker is waiting. Bump `CACHE_NAME` in `sw.js` on every release; the app loads the new HTML network-first and falls back to cache offline.

Do **not** upload a `.zip` as a single file. GitHub Pages serves the unzipped files at the repository root.

## Disclaimer

Decision support only. Correlate every flag with clinical findings, departmental protocol, and serial trends. Not a substitute for clinical judgement.
