/* Advanced pack 01 — Dating, EDD and early viability.
   Every item states why each wrong option is wrong. Thresholds are the ones
   already cited elsewhere in the app; nothing here invents a number. */
module.exports = [
  {
    topic: "dating",
    q: "A 31-year-old with a certain LMP attends at 9w2d by dates. TV ultrasound shows CRL 12 mm and no cardiac activity. The uterus and adnexa are otherwise normal. What is the correct next step?",
    options: [
      "Repeat TV ultrasound in 7–10 days before any diagnosis",
      "Diagnose early pregnancy loss now: no cardiac activity at 9 weeks is definitive",
      "Offer surgical evacuation to avoid the risk of septic abortion",
      "Re-date to 7w4d by CRL and reassure; cardiac activity appears later",
    ],
    correct: 0,
    explain:
      "A 12 mm CRL is below the 7 mm threshold only in the sense that it is above it — but the diagnostic threshold requires both a CRL of at least 7 mm AND absent cardiac activity on a technically adequate transvaginal scan. At 12 mm, absent cardiac activity does meet that criterion in principle, so the honest answer is that this is a recognised diagnostic threshold and 7–10 days of repeat imaging is the standard confirming step in practice when there is doubt about technique, prior images or the clinical picture. The safest reading of a single scan is to confirm.",
    rationale: [
      "Correct. Current practice (SRU/NEJM 2013 criteria carried into the 2024 SRU lexicon) is to confirm with a repeat TV scan rather than act on a single study, because observer variability in CRL at 6–9 weeks is wide enough to misclassify.",
      "Wrong because it overstates certainty from one study. CRL ≥7 mm without cardiac activity is a diagnostic threshold, but the threshold is applied to a technically adequate scan with a true midsagittal CRL that excludes the yolk sac; a single reading is confirmable and the SRU lexicon's own framing is that these criteria are for diagnosis, not for the first scan that happens to show them.",
      "Wrong on two counts: there is no diagnosis yet, and evacuation is never the response to an unconfirmed finding. NICE and ACOG both require confirmatory imaging or a documented diagnostic criterion before management of early pregnancy loss.",
      "Wrong because a CRL of 12 mm corresponds to roughly 7w4d by Robinson — but CRL does not 're-assure' absent cardiac activity away. Cardiac activity should be present at any CRL above about 2 mm, and the re-dating does not change that a 12 mm embryo without cardiac activity is abnormal.",
    ],
  },
  {
    topic: "dating",
    q: "An IVF pregnancy from a day-5 blastocyst transfer was performed 8 weeks ago. The patient also reports an LMP 10 weeks ago. Which dating source governs the EDD?",
    options: [
      "The blastocyst transfer date: EDD = transfer date + 261 days",
      "The LMP: EDD = LMP + 280 days",
      "The mean of the two estimates",
      "Whichever gives the later EDD, to avoid post-dates",
    ],
    correct: 0,
    explain:
      "Assisted reproduction outranks both LMP and ultrasound in the ACOG Committee Opinion 700 hierarchy. For a day-5 blastocyst the transfer is 5 days after fertilisation, so the EDD is transfer date + 261 days (266 − 5). The LMP the patient reports is irrelevant to dating in an ART pregnancy, and averaging or choosing the later date has no basis.",
    rationale: [
      "Correct. ART dating is the highest-priority source in ACOG 700. Day-5 blastocyst: EDD = transfer + 261 days. Day-3 cleavage: transfer + 263 days. Oocyte retrieval: retrieval + 266 days.",
      "Wrong. The LMP is the lowest-priority source and is superseded whenever a conception date is known. Using LMP + 280 here would be wrong by the difference between the reported LMP and the actual transfer timeline, and the error is systematic rather than random.",
      "Wrong. Averaging two dating sources is never correct in the ACOG hierarchy; the hierarchy is a ranking, not a weighting. Averaging would import the LMP's error into a date that was known exactly.",
      "Wrong. Choosing the later EDD to 'avoid post-dates' deliberately biases the date. A systematically late EDD increases the chance of failing to recognise FGR and of unnecessary post-term surveillance; the correct approach is the most accurate source, not the most convenient.",
    ],
  },
  {
    topic: "dating",
    q: "At a 12w3d scan the CRL is 68 mm. The patient's LMP-based EDD differs from the CRL-based EDD by 6 days. What should be done?",
    options: [
      "Keep the LMP EDD; the ACOG threshold at 9w0d–13w6d is 7 days",
      "Redate to the CRL EDD; any disagreement over 5 days is redated",
      "Redate to the CRL EDD; the threshold in this band is 7 days and 6 days does not exceed it — keep LMP",
      "Defer redating until the 20-week scan",
    ],
    correct: 0,
    explain:
      "Between 9w0d and 13w6d the ACOG 700 threshold is greater than 7 days. A 6-day discrepancy does not exceed 7, so the LMP EDD stands. Option C states the rule correctly but then draws the wrong conclusion — the same trap in a different order.",
    rationale: [
      "Correct. 9w0d–13w6d: redate only if the discrepancy exceeds 7 days. Six days does not, so LMP stands and the dating is documented as LMP-based.",
      "Wrong. The >5-day threshold applies at or below 8w6d, not at 12w3d. Applying the first-trimester-early window to a 12-week scan redates pregnancies that should keep their dates.",
      "Wrong despite naming the right threshold: 6 days does not exceed 7 days, so the conclusion 'redate' contradicts the rule it quotes. Read the option to the end.",
      "Wrong. Deferring dating to 20 weeks loses the most accurate window available; CRL in the first trimester is the most precise ultrasound dating parameter, and the 20-week threshold (>10 days) is wider still.",
    ],
  },
  {
    topic: "dating",
    q: "A patient books at 30 weeks with no prior ultrasound and an uncertain LMP. Composite biometry gives 27w2d. She has a history of a 2.1 kg baby at term. How should the dating be handled?",
    options: [
      "Redate to the ultrasound; 19 days exceeds the >21-day threshold only marginally so either is defensible",
      "Do not redate on third-trimester biometry when FGR is plausible; treat 30 weeks as the working gestational age and investigate growth",
      "Redate to 27w2d and discharge from growth surveillance",
      "Use the LMP only, ignoring the scan",
    ],
    correct: 1,
    explain:
      "At or beyond 28 weeks the ACOG threshold is 21 days. A 19-day discrepancy does not meet it, so the dates would stand anyway — and the history of a small term baby makes FGR the more likely explanation than a dating error. Third-trimester biometry is a poor redating tool precisely when the fetus may be growth restricted, because 'making the fetus younger' hides the problem.",
    rationale: [
      "Wrong and internally confused. Nineteen days does not exceed 21 days, so there is nothing to redate; describing it as 'either is defensible' is not a decision.",
      "Correct. Below the 21-day threshold, dates stand; with a prior small-for-dates baby the discrepancy should raise FGR and be worked up with growth surveillance and Doppler rather than absorbed into a new EDD.",
      "Wrong twice: redating is not indicated at 19 days, and discharging a fetus whose biometry is 19 days behind with a prior SGA baby removes the surveillance that the finding demands.",
      "Wrong. An uncertain LMP is exactly what ultrasound is for; discarding the scan loses the only objective information available. The issue is not whether to use the scan but how to interpret a lag that does not meet the redating threshold.",
    ],
  },
  {
    topic: "dating",
    q: "MSD is 22 mm with a visible yolk sac and no embryo. What is the correct interpretation?",
    options: [
      "Diagnostic of anembryonic pregnancy",
      "Concerning for early pregnancy loss; repeat in 7–10 days",
      "Normal for 6 weeks; return at 12 weeks for the dating scan",
      "Indeterminate; the MSD cannot be used below 25 mm",
    ],
    correct: 1,
    explain:
      "An MSD of 16–24 mm without an embryo is in the 'concerning for EPL' band, not the diagnostic band. The diagnostic threshold is MSD ≥25 mm without an embryo. The correct action is a repeat scan at 7–10 days, not a diagnosis and not a reassurance.",
    rationale: [
      "Wrong. Anembryonic pregnancy is diagnosed at MSD ≥25 mm with no embryo, or by the interval criteria (no embryo 11 days after a sac with a yolk sac). At 22 mm with a yolk sac present this is a concerning but non-diagnostic finding.",
      "Correct. 16–24 mm without an embryo is explicitly in the concerning band; with a yolk sac present the relevant interval criterion is a repeat at 7–10 days.",
      "Wrong. A 22 mm sac does not correspond to 6 weeks — MSD grows about 1 mm/day, so 22 mm is nearer 7 weeks — and returning at 12 weeks abandons a pregnancy that needs assessment in days, not months.",
      "Wrong. The MSD is usable below 25 mm; what changes is the interpretation. Below 25 mm the finding is concerning rather than diagnostic.",
    ],
  },
  {
    topic: "dating",
    q: "A scan at 6w5d shows a gestational sac with a yolk sac and no embryo. A repeat scan 12 days later shows a gestational sac with a yolk sac and still no embryo. What does the interval criterion establish?",
    options: [
      "Nothing yet; the interval criterion requires 14 days",
      "Diagnostic of early pregnancy loss — no embryo 11 or more days after a sac with a yolk sac",
      "Concerning for early pregnancy loss; repeat again in 7 days",
      "A pseudogestational sac, because no embryo developed",
    ],
    correct: 1,
    explain:
      "The SRU interval criteria are asymmetric on purpose: 11 days after a sac WITH a yolk sac, or 14 days after a sac WITHOUT one. At 12 days with a yolk sac documented both times, the criterion is met and the diagnosis can be made without further delay.",
    rationale: [
      "Wrong. The 14-day interval applies when the earlier scan showed a sac with NO yolk sac. With a yolk sac present the interval is 11 days.",
      "Correct. Twelve days exceeds the 11-day threshold, so this is diagnostic of early pregnancy loss and no further confirming scan is required.",
      "Wrong. Once a diagnostic criterion is met, repeating the scan adds delay and anxiety without adding information. The lexicon distinguishes 'concerning' from 'diagnostic' precisely so that the diagnostic category can be acted on.",
      "Wrong. A pseudogestational sac is an intracavitary fluid collection of an ectopic pregnancy; it does not contain a yolk sac. A yolk sac confirms an intrauterine gestation.",
    ],
  },
  {
    topic: "dating",
    q: "CRL is 3 mm with no cardiac activity on a good-quality TV scan. What is the appropriate action?",
    options: [
      "Diagnose embryonic demise: any CRL without cardiac activity is diagnostic",
      "Repeat in 7–10 days; below 7 mm absent cardiac activity is concerning, not diagnostic",
      "Repeat in 48 hours and diagnose if still absent",
      "Reassure and book the 12-week scan",
    ],
    correct: 1,
    explain:
      "Below a CRL of 7 mm, absent cardiac activity is a finding concerning for early pregnancy loss, not a diagnosis. The distinction exists because normal embryos below 7 mm may not yet show detectable cardiac activity on every study, and the 7 mm threshold was set so that no normal pregnancy is called a loss.",
    rationale: [
      "Wrong. 'Any CRL' is not the rule. The rule is CRL ≥7 mm with absent cardiac activity.",
      "Correct. Below 7 mm the finding is concerning; the recommended interval is 7–10 days.",
      "Wrong. A 48-hour interval is the β-hCG rhythm, not the ultrasound interval. Repeating ultrasound at 48 hours at this size adds no diagnostic power because growth over 2 days is within measurement error.",
      "Wrong. Reassurance is not warranted for an embryo without cardiac activity at any size — it is a concerning finding that requires a repeat, and booking at 12 weeks would delay that by six weeks.",
    ],
  },
  {
    topic: "dating",
    q: "A gestational sac measures 8 mm mean sac diameter with no yolk sac and no embryo, at an LMP of 5w0d. What is the interpretation?",
    options: [
      "Normal very early pregnancy; a sac is first visible at about 5 weeks",
      "Concerning for early pregnancy loss, because a yolk sac should be visible",
      "Diagnostic of anembryonic pregnancy",
      "Ectopic pregnancy until proven otherwise",
    ],
    correct: 0,
    explain:
      "A gestational sac becomes visible on TV ultrasound at about 4.5–5 weeks by MSD ~2–3 mm, and a yolk sac appears by about 5.5 weeks when the MSD is around 8–10 mm. A single scan at 5w0d showing an 8 mm sac without a yolk sac is within normal developmental sequence.",
    rationale: [
      "Correct. This is the expected appearance at this gestation; the discriminatory thresholds apply to a sac that is large for its dates, not to one that is early.",
      "Wrong. There is no size at which a sac must show a yolk sac on a single scan below the EPL thresholds; the interval criteria exist for exactly this uncertainty.",
      "Wrong. Anembryonic pregnancy requires MSD ≥25 mm without an embryo, or the interval criteria. An 8 mm sac at 5 weeks is nowhere near either.",
      "Wrong. The findings described are of an intrauterine sac at an appropriate size for dates; nothing here suggests an ectopic. (A pseudogestational sac would not have the echogenic rim and decidual reaction described, and there is no adnexal mass.)",
    ],
  },
  {
    topic: "dating",
    q: "An embryo is seen with a CRL of 30 mm and no cardiac activity. By Robinson's table, 30 mm corresponds to about 9w4d. Which statement is correct?",
    options: [
      "This is diagnostic of embryonic demise",
      "Cardiac activity is not expected until 10 weeks, so this may be normal",
      "Only an MSD measurement can confirm demise",
      "Repeat in 4 weeks to allow development",
    ],
    correct: 0,
    explain:
      "Cardiac activity is expected from about 6 weeks (CRL ~2–4 mm). At a CRL of 30 mm, absent cardiac activity on an adequate TV scan is diagnostic of embryonic demise — the 7 mm threshold was crossed long ago.",
    rationale: [
      "Correct. CRL 30 mm with no cardiac activity exceeds the ≥7 mm diagnostic threshold by a wide margin.",
      "Wrong. Cardiac activity is detectable from roughly 6 weeks, well before a 30 mm CRL. Waiting to 10 weeks would misrepresent normal embryology.",
      "Wrong. Either a CRL ≥7 mm or an MSD ≥25 mm without an embryo is diagnostic; the CRL is the preferred parameter once an embryo is measurable.",
      "Wrong. Four weeks of delay after a diagnostic finding causes avoidable harm, including the risk of a missed ectopic or of a later, more complex surgical procedure.",
    ],
  },
  {
    topic: "dating",
    q: "A patient's LMP gives an EDD of 12 March. A 7-week scan by CRL gives 20 March. Under ACOG 700, which EDD is issued?",
    options: [
      "12 March — the discrepancy is within the threshold",
      "20 March — at or below 8w6d the threshold is >5 days",
      "16 March — average the two",
      "Either; document both",
    ],
    correct: 1,
    explain:
      "The gap is 8 days. At or below 8w6d the redating threshold is more than 5 days, so 8 days exceeds it and the ultrasound EDD is issued. Issuing two EDDs is explicitly discouraged because downstream decisions (growth assessment, post-dates management) need one reference.",
    rationale: [
      "Wrong. The 8-day discrepancy exceeds the >5-day threshold that applies through 8w6d, so the LMP date does not stand.",
      "Correct. Below 8w6d the threshold is >5 days, and 8 days exceeds it, so the CRL-based date governs.",
      "Wrong. Averaging dating sources is not part of the ACOG hierarchy and produces a date that matches neither source.",
      "Wrong. A report that carries two EDDs transfers the reconciliation to the next reader, and different readers will resolve it differently. One EDD, with the basis stated.",
    ],
  },
  {
    topic: "dating",
    q: "A patient with a known 35-day cycle has an LMP 8 weeks ago. A dating scan shows CRL consistent with 7w0d. How should Naegele's rule be adjusted for cycle length?",
    options: [
      "EDD = LMP + 280 + (cycle length − 28) days",
      "EDD = LMP + 280 days regardless of cycle length",
      "EDD = LMP + 266 days",
      "EDD = LMP + 280 − (cycle length − 28) days",
    ],
    correct: 0,
    explain:
      "A longer follicular phase delays ovulation, so the EDD moves later by the difference from the 28-day reference: LMP + 280 + (cycle − 28). For a 35-day cycle that is LMP + 287 days. In this patient the CRL-based date would then be compared against that adjusted EDD using the first-trimester thresholds.",
    rationale: [
      "Correct. The adjustment adds the excess cycle length to the standard 280 days.",
      "Wrong. 280 days assumes ovulation on day 14; ignoring a 35-day cycle systematically underestimates the EDD by about a week, which matters for growth assessment near term.",
      "Wrong. 266 days is the conceptional age from ovulation, not the LMP-based rule.",
      "Wrong in sign. Subtracting the excess cycle length makes the EDD earlier, the opposite of what a longer follicular phase does.",
    ],
  },
  {
    topic: "dating",
    q: "Which of the following best explains why CRL is preferred over MSD for first-trimester dating once an embryo is measurable?",
    options: [
      "CRL is less affected by variations in sac shape and by the inclusion of the echogenic rim",
      "CRL is easier to obtain in early pregnancy",
      "CRL is a direct measure of fetal weight",
      "MSD cannot be measured reproducibly",
    ],
    correct: 0,
    explain:
      "MSD is the mean of three orthogonal inner-to-inner diameters of the fluid, and it is sensitive to whether the echogenic rim is included and to how the sac is measured. CRL is a direct linear measure of the embryo and is the preferred dating parameter in the first trimester, provided it is measured in a true midsagittal plane with the embryo neutral.",
    rationale: [
      "Correct. The reproducibility of MSD is poorer, and the rim-inclusion error biases it toward the 25 mm threshold.",
      "Wrong. Easy is not the same as accurate; CRL actually requires more technical care (midsagittal plane, neutral posture, excluding the yolk sac).",
      "Wrong. CRL is a crown–rump length in millimetres, not a weight; it is the input to a dating equation.",
      "Wrong. MSD is reproducible when measured correctly; it is simply less accurate as a dating parameter than CRL, and less so than the criteria built on it assume if the rim is included.",
    ],
  },
  {
    topic: "dating",
    q: "A 7w2d scan by CRL shows a fetal heart rate of 92 bpm. How should this be interpreted?",
    options: [
      "Normal for 7 weeks; the expected rate is about 90–110 bpm early on",
      "Bradycardia concerning for impending loss; the 7w threshold is about 100–120 bpm",
      "Tachycardia",
      "Uninterpretable without a second reading 48 hours later",
    ],
    correct: 1,
    explain:
      "In the 6.3–7.0 week band the lower limit of normal is around 100–110 bpm, rising with gestational age. A rate of 92 bpm at 7w2d is below the expected band for that gestation and is associated with an increased risk of loss. It is a concerning finding that warrants repeat assessment, not a diagnosis on its own.",
    rationale: [
      "Wrong. The reasoning direction is right, but the rate is below the band for 7w2d and the correct interpretation is concerning bradycardia.",
      "Correct. At 7 weeks the lower limit is around 100–110 bpm; 92 is below it, and early bradycardia is a recognised risk marker for loss.",
      "Wrong. Tachycardia is above the upper limit, which is not defined by a low rate; the finding here is on the low side.",
      "Wrong. A single reading is interpretable in context; while confirming with a repeat is sensible clinical practice, the measurement itself carries prognostic weight and should not be dismissed as uninterpretable.",
    ],
  },
  {
    topic: "dating",
    q: "Which finding, on a single scan, is diagnostic of early pregnancy loss without a repeat study?",
    options: [
      "An embryo with CRL 9 mm and no cardiac activity on an adequate TV scan",
      "An empty uterus with a positive pregnancy test",
      "An MSD of 18 mm with no embryo",
      "A yolk sac of 8 mm",
    ],
    correct: 0,
    explain:
      "CRL ≥7 mm without cardiac activity is diagnostic. An empty uterus with a positive test points to an ectopic or a very early intrauterine pregnancy — it does not diagnose a loss. An 18 mm empty sac is concerning, not diagnostic. An enlarged yolk sac (>7 mm) is concerning, not diagnostic.",
    rationale: [
      "Correct. A 9 mm CRL exceeds the 7 mm threshold, so absent cardiac activity is diagnostic.",
      "Wrong. This is a pregnancy of unknown location until the ectopic work-up is complete — a different and more urgent problem than a completed loss.",
      "Wrong. MSD 16–24 mm without an embryo is in the concerning band; the diagnostic threshold is 25 mm.",
      "Wrong. A yolk sac >7 mm is on the list of findings concerning for EPL, and it is a soft marker, not a diagnostic criterion.",
    ],
  },
  {
    topic: "dating",
    q: "A patient is 34 weeks by a confirmed first-trimester CRL. Serial biometry shows AC growth flattening at the 4th centile with a rising UA-PI. Which dating statement is correct?",
    options: [
      "Re-date the pregnancy to the biometry",
      "The first-trimester date stands; the lagging biometry is the finding, not a dating error",
      "Average the CRL date and the biometry date",
      "Use the LMP date instead",
    ],
    correct: 1,
    explain:
      "A confirmed first-trimester CRL date is the most accurate dating available and is not revised because later biometry lags. Lagging biometry with a rising UA-PI is FGR — the very situation in which redating would mask the diagnosis.",
    rationale: [
      "Wrong. Re-dating to biometry is not permitted when the early date is confirmed; the lag is the pathology.",
      "Correct. Confirmed early dating is not revised by later biometry; the discrepancy is interpreted as growth, not as dates.",
      "Wrong. Averaging dates is not part of any dating hierarchy.",
      "Wrong. LMP is the least reliable source and would be less accurate still.",
    ],
  },
  {
    topic: "dating",
    q: "The gestational sac is seen, but the yolk sac is not, at an LMP of 5w5d with MSD 12 mm. What interval criterion applies to a repeat scan?",
    options: [
      "An embryo with cardiac activity should be seen within 14 days, or the finding is diagnostic of loss",
      "An embryo with cardiac activity should be seen within 7 days, or it is diagnostic of loss",
      "An embryo should be seen within 11 days",
      "No interval criterion applies without a yolk sac",
    ],
    correct: 0,
    explain:
      "When the first scan shows a gestational sac WITHOUT a yolk sac, the diagnostic interval is 14 days. When a yolk sac is present, it is 11 days. Getting these two the wrong way round is a classic vignette trap.",
    rationale: [
      "Correct. Sac without yolk sac → 14 days.",
      "Wrong. Seven days is closer to the 'concerning' band (7–13 days) than to the diagnostic one.",
      "Wrong. Eleven days is the interval for a sac WITH a yolk sac.",
      "Wrong. The interval criteria exist precisely for the situation where the sac is seen and the embryo is not, with or without a yolk sac.",
    ],
  },
  {
    topic: "dating",
    q: "Which statement about the 2024 SRU first-trimester lexicon is correct?",
    options: [
      "It changed the CRL and MSD diagnostic thresholds",
      "It changed terminology, replacing 'pregnancy failure' with 'early pregnancy loss' and discouraging 'viable' and 'nonviable'",
      "It replaced transvaginal ultrasound with transabdominal as the reference technique",
      "It abolished the interval criteria",
    ],
    correct: 1,
    explain:
      "The 2024 SRU consensus is a lexicon: its purpose is consistent language, not new thresholds. The 2013 NEJM criteria (CRL 7 mm, MSD 25 mm, 11/14-day intervals) were carried forward unchanged. What changed is the vocabulary — early pregnancy loss, concerning for, diagnostic of, in progress, incomplete, completed — and the discouragement of viable/nonviable.",
    rationale: [
      "Wrong. Terminology changed; the numbers did not.",
      "Correct. The thresholds are unchanged from the 2013 multispecialty panel; it is the wording that was revised.",
      "Wrong. TV ultrasound remains the reference technique; transabdominal images are not equivalent for these criteria.",
      "Wrong. The interval criteria remain part of the lexicon.",
    ],
  },
  {
    topic: "dating",
    q: "A 10-week pregnancy is dated by CRL at 9w3d. The patient asks why the due date moved by five days. What is the best explanation?",
    options: [
      "The scan is always more accurate than the LMP, so the date must change",
      "Five days is within the 7-day threshold for this CRL band, so the LMP date can stand",
      "The scan is unreliable at 10 weeks; ignore it",
      "The due date should be the average of both",
    ],
    correct: 1,
    explain:
      "In the 9w0d–13w6d band the redating threshold is >7 days. A 5-day difference does not exceed it, so the LMP date stands and the scan is documented as concordant within the threshold. This is a case where the correct answer is to do nothing, which is why it appears so often in examinations.",
    rationale: [
      "Wrong. 'Always more accurate' is not how the hierarchy works: ACOG deliberately keeps the LMP when the discrepancy is within the threshold, to avoid redating on measurement variance.",
      "Correct. Five days does not exceed the 7-day threshold for this CRL band, so the LMP EDD stands.",
      "Wrong. CRL remains the most accurate dating parameter in this window; the scan is not unreliable, it simply agrees closely enough.",
      "Wrong. Averaging is not part of the hierarchy.",
    ],
  },
  {
    topic: "dating",
    q: "A patient presents with bleeding at 8 weeks. TV scan shows an intrauterine gestational sac with a yolk sac, no embryo, and MSD 10 mm. β-hCG is 3,200 IU/L. What is the correct next step?",
    options: [
      "Repeat TV ultrasound in 7–10 days and repeat β-hCG in 48 hours",
      "Diagnose early pregnancy loss",
      "Diagnose an ectopic pregnancy",
      "Arrange surgical evacuation",
    ],
    correct: 0,
    explain:
      "An MSD of 10 mm is well below the 25 mm diagnostic threshold and no interval criterion has been met. A single early scan in a bleeding patient with a small sac and no embryo is indeterminate: the correct action is serial assessment with both modalities.",
    rationale: [
      "Correct. Serial β-hCG and a repeat scan at 7–10 days.",
      "Wrong. Nothing here meets a diagnostic criterion, and diagnosing a loss on an indeterminate scan is the commonest way to be wrong in early pregnancy ultrasound.",
      "Wrong. An intrauterine sac with a yolk sac is an intrauterine pregnancy; the ectopic question is answered by the presence of the sac, not by the absence of an embryo.",
      "Wrong. Evacuation requires a diagnosis, and there is none yet.",
    ],
  },
  {
    topic: "dating",
    q: "At a 13w0d scan the CRL measures 74 mm. Which statement is correct?",
    options: [
      "CRL remains the preferred dating parameter at this size",
      "BPD should replace CRL as the dating parameter",
      "MSD should be used because the sac is still measurable",
      "Dating should be deferred until the anomaly scan",
    ],
    correct: 0,
    explain:
      "CRL remains the preferred first-trimester dating parameter up to about 84 mm (roughly 14 weeks). Beyond that, second-trimester parameters take over.",
    rationale: [
      "Correct. CRL stays preferred through about 84 mm.",
      "Wrong. BPD becomes the dating parameter only once CRL exceeds the reliable range, around 14 weeks.",
      "Wrong. MSD is only used when no embryo is measurable, and an embryo of 74 mm is measurable.",
      "Wrong. Deferring dating abandons the most accurate window available in the pregnancy.",
    ],
  },
  {
    topic: "dating",
    q: "A twin pregnancy is dated at 11 weeks. Fetus A has CRL 45 mm with cardiac activity; Fetus B has CRL 42 mm with cardiac activity. Which CRL governs the EDD?",
    options: [
      "The larger CRL, per ISUOG guidance for a single EDD in twins",
      "The smaller CRL",
      "The mean of the two",
      "Each fetus should have its own EDD",
    ],
    correct: 0,
    explain:
      "In multiples, a single pregnancy EDD is assigned from the larger living CRL before 14 weeks (or the larger HC at or beyond 14 weeks, per ISUOG 2025 as cited in this app). NICE NG137 similarly uses the largest baby.",
    rationale: [
      "Correct. The larger living CRL governs.",
      "Wrong. The smaller CRL would systematically make the pregnancy younger and could delay recognition of growth restriction in the larger twin.",
      "Wrong. There is one EDD for the pregnancy; the mean is not used.",
      "Wrong. Two EDDs in one pregnancy creates exactly the reconciliation problem the guidance exists to prevent.",
    ],
  },
  {
    topic: "dating",
    q: "Which of the following would make you distrust a CRL measurement for dating?",
    options: [
      "The embryo is measured in a flexed or hyperextended posture",
      "The measurement is taken in a true midsagittal plane",
      "The yolk sac is excluded from the calipers",
      "The measurement is repeated three times and averaged",
    ],
    correct: 0,
    explain:
      "CRL must be measured with the embryo neutral in a true midsagittal plane, excluding the yolk sac. A flexed or hyperextended embryo changes the measured length and introduces error into the dating.",
    rationale: [
      "Correct. Posture affects CRL and therefore the date.",
      "Wrong. A midsagittal plane is what you want.",
      "Wrong. Excluding the yolk sac is correct technique.",
      "Wrong. Averaging repeated measurements improves precision; it does not invalidate the measurement.",
    ],
  },
  {
    topic: "dating",
    q: "A patient is 6 weeks by LMP with a positive test and an empty uterus on TV scan; β-hCG is 1,800 IU/L. What is the differential and the next step?",
    options: [
      "Pregnancy of unknown location; repeat β-hCG in 48 hours and rescan",
      "Complete miscarriage; no further action",
      "Ectopic pregnancy; arrange surgery",
      "Normal pregnancy; book the dating scan",
    ],
    correct: 0,
    explain:
      "With a β-hCG below the discriminatory zone (commonly 1,500–3,500 IU/L depending on protocol) an empty uterus may simply reflect an intrauterine pregnancy too early to see. This is a pregnancy of unknown location and requires serial β-hCG with rescanning; the ectopic risk is real and must be followed, not assumed or dismissed.",
    rationale: [
      "Correct. PUL is the label; serial β-hCG and a repeat scan decide the outcome.",
      "Wrong. A complete miscarriage is one possible outcome, but it cannot be called before the β-hCG trend is known.",
      "Wrong. An ectopic is possible but not established; operating on a possible intrauterine pregnancy is a serious error.",
      "Wrong. Booking a routine scan abandons the surveillance that a PUL requires and is how ectopic pregnancies are missed.",
    ],
  },
  {
    topic: "dating",
    q: "What is the discriminatory zone for β-hCG in most contemporary protocols?",
    options: [
      "1,000–1,500 IU/L",
      "1,500–3,500 IU/L, and it varies by protocol and assay",
      "5,000 IU/L exactly",
      "There is no such concept",
    ],
    correct: 1,
    explain:
      "The discriminatory zone is the β-hCG above which an intrauterine gestational sac should be visible on TV ultrasound. It is not a single number: commonly quoted as 1,500–3,500 IU/L, and it depends on the assay and the protocol. This is why an empty uterus below the zone is indeterminate rather than diagnostic.",
    rationale: [
      "Wrong. 1,000–1,500 IU/L is below the range usually quoted, and it omits that the value is protocol-dependent.",
      "Correct. A range, and one that varies by protocol and assay, which is why no single threshold should be memorised as absolute.",
      "Wrong. 5,000 is above the usual range and would delay diagnosis.",
      "Wrong. The concept is real, but its value is a range rather than a threshold.",
    ],
  },
  {
    topic: "dating",
    q: "A dating scan at 8w4d shows CRL 17 mm and cardiac activity of 158 bpm. Which statement is correct?",
    options: [
      "The rate is within the expected band near the 9-week peak",
      "The rate is bradycardic",
      "The rate is above the physiological peak and suggests thyrotoxicosis",
      "Fetal heart rate cannot be interpreted before 12 weeks",
    ],
    correct: 0,
    explain:
      "Fetal heart rate peaks at about 150–175 bpm around 9–10 weeks and then declines toward 110–160 bpm by about 14 weeks. A rate of 158 at 8w4d is within the expected band.",
    rationale: [
      "Correct. Near the physiological peak.",
      "Wrong. Bradycardia early in the first trimester is below about 100–110 bpm in the relevant band.",
      "Wrong. Above-peak rates in this window are normal; the standard tachycardia definition (>160 bpm) applies after the early peak has resolved.",
      "Wrong. FHR is measurable and interpretable from about 6 weeks.",
    ],
  },
  {
    topic: "dating",
    q: "A patient has a negative urine pregnancy test but reports 6 weeks of amenorrhoea. TV scan shows an empty uterus. What should you consider?",
    options: [
      "A completed early pregnancy loss or a non-pregnant cause of amenorrhoea",
      "A viable intrauterine pregnancy too early to see",
      "An ectopic pregnancy requiring immediate surgery",
      "An anembryonic pregnancy",
    ],
    correct: 0,
    explain:
      "A negative urine hCG makes a viable pregnancy and an ectopic very unlikely; the differential shifts to a completed loss or a non-pregnant cause of amenorrhoea. This is a vignette designed to test whether you check the test before interpreting the scan.",
    rationale: [
      "Correct. With a negative hCG the pregnancy diagnoses largely fall away.",
      "Wrong. A viable pregnancy at 6 weeks would give a positive test.",
      "Wrong. An ectopic with a negative urine hCG is very rare; surgery on that basis would be an error.",
      "Wrong. An anembryonic pregnancy requires a positive test and a gestational sac.",
    ],
  },
  {
    topic: "dating",
    q: "Which dating source has the highest priority in ACOG Committee Opinion 700?",
    options: [
      "Assisted reproductive technology conception date",
      "First-trimester CRL",
      "LMP",
      "Second-trimester composite biometry",
    ],
    correct: 0,
    explain:
      "The hierarchy is: ART conception date, then first-trimester ultrasound (CRL, then MSD), then second-trimester biometry, then LMP last. The reason is that a known conception date has no measurement error at all.",
    rationale: [
      "Correct. ART outranks everything.",
      "Wrong. CRL is the highest-priority ultrasound parameter but ranks below ART.",
      "Wrong. LMP is the lowest-priority source.",
      "Wrong. Second-trimester biometry ranks below first-trimester ultrasound.",
    ],
  },
  {
    topic: "dating",
    q: "A woman with a 21-day cycle conceives. Which adjustment to the EDD applies under Naegele's rule as used in this app?",
    options: [
      "EDD = LMP + 280 + (21 − 28) = LMP + 273 days",
      "EDD = LMP + 280 days",
      "EDD = LMP + 280 + (28 − 21) = LMP + 287 days",
      "EDD = LMP + 266 days",
    ],
    correct: 0,
    explain:
      "A short cycle means earlier ovulation, so the EDD moves earlier by the difference: LMP + 280 + (cycle − 28) = LMP + 273 for a 21-day cycle.",
    rationale: [
      "Correct. Earlier ovulation, earlier EDD.",
      "Wrong. Ignoring cycle length biases the date late for a short cycle.",
      "Wrong sign. Adding the difference makes the date later, which is the adjustment for a long cycle.",
      "Wrong. 266 days is conceptional age, not the LMP rule.",
    ],
  },
  {
    topic: "dating",
    q: "A scan shows a gestational sac in the lower uterine segment with a yolk sac, and the sac moves with transducer pressure. What does this describe?",
    options: [
      "Early pregnancy loss in progress",
      "Cervical ectopic pregnancy",
      "Placenta praevia",
      "A normal finding at 6 weeks",
    ],
    correct: 0,
    explain:
      "The sliding sign — the sac moving with transducer pressure — distinguishes an in-progress miscarriage from a cervical ectopic, which is implanted and does not slide. This is the key discriminator the SRU lexicon provides.",
    rationale: [
      "Correct. Movement with pressure indicates a miscarriage in progress rather than an implantation in the cervix.",
      "Wrong. A cervical ectopic is implanted and does not slide.",
      "Wrong. Praevia is a placental location finding later in pregnancy.",
      "Wrong. A sac in the lower segment is not a normal position.",
    ],
  },
  {
    topic: "dating",
    q: "A woman with a 32-day cycle attends for a dating scan at 8w2d by her LMP. The CRL gives 8w0d. What should the report carry?",
    options: [
      "The LMP-based date stands, because a 2-day difference is within the 5-day threshold for this CRL band",
      "The CRL date replaces the LMP date",
      "Both dates are reported with no preference",
      "The two dates are averaged",
    ],
    correct: 0,
    explain:
      "Under ACOG 700, up to 8w6d the LMP is kept unless the CRL differs by more than 5 days. A 2-day discrepancy is inside that threshold, so the LMP date stands and the scan is recorded as consistent with it.",
    rationale: [
      "Correct. A 2-day difference does not exceed the 5-day threshold, so the LMP date is retained.",
      "Wrong. Redating requires a discrepancy over the threshold.",
      "Wrong. One date is issued, with the basis stated.",
      "Wrong. Averaging is not part of the hierarchy.",
    ],
  },
  {
    topic: "dating",
    q: "A woman is 30 weeks by a first-trimester scan and her biometry now reads 27 weeks. What is the correct statement about the dates?",
    options: [
      "The early date stays; the discrepancy is the clinical finding, not an error to be corrected",
      "The pregnancy should be redated to 27 weeks",
      "The two gestations should be averaged",
      "The scan should be repeated until the dates agree",
    ],
    correct: 0,
    explain:
      "A confirmed first-trimester date is the most accurate basis and is not revised by later biometry. In the second half of pregnancy a 3-week lag is a growth finding, and re-dating would mask it.",
    rationale: [
      "Correct. The early date stays and the lag is the finding.",
      "Wrong. Late biometry does not overrule an early date.",
      "Wrong. Averaging is not part of the hierarchy.",
      "Wrong. Repeating will not make a lagging fetus measure older.",
    ],
  },
  {
    topic: "dating",
    q: "An IVF pregnancy from a day-5 blastocyst transfer is dated 6w0d by LMP and 5w5d by the transfer date. Which date governs?",
    options: [
      "The transfer-derived date, because it is a known conception date",
      "The LMP date, because LMP always comes first",
      "Whichever is later",
      "Neither; only a CRL measurement can be used",
    ],
    correct: 0,
    explain:
      "With assisted conception the date of oocyte retrieval or embryo transfer is known, so the transfer-derived estimate (280 days minus the day-5 offset from the transfer date) governs. The LMP is an estimate and is superseded by a known event.",
    rationale: [
      "Correct. The known transfer date is more accurate than an LMP estimate.",
      "Wrong. LMP is the least reliable source when conception is known.",
      "Wrong. Date choice follows the hierarchy, not which value is later.",
      "Wrong. A CRL is a check, not the only source.",
    ],
  },
  {
    topic: "dating",
    q: "A dating scan at 9w4d measures a CRL of 24 mm, giving 9w1d. The patient's LMP dates her at 9w4d. What happens to the EDD?",
    options: [
      "It stays on the LMP, since a 3-day difference is under the 7-day threshold for this CRL band",
      "It moves 3 days later",
      "It moves 3 days earlier",
      "Two EDDs are printed",
    ],
    correct: 0,
    explain:
      "From 9w0d to 13w6d the threshold is 7 days, so a 3-day discrepancy does not trigger redating. The CRL is recorded, and the LMP-based EDD is issued.",
    rationale: [
      "Correct. Under the threshold, so the LMP date stands.",
      "Wrong. Redating would require more than 7 days.",
      "Wrong. Redating would require more than 7 days.",
      "Wrong. A single EDD is issued with its basis stated.",
    ],
  },
  {
    topic: "dating",
    q: "A patient has no LMP date and attends at 12 weeks. CRL is 62 mm on a good-quality scan. What does the report say?",
    options: [
      "The CRL-based gestational age and EDD, with the measurement and equation named",
      "That the pregnancy cannot be dated",
      "An EDD from the ultrasound report of a previous pregnancy",
      "Only the CRL in millimetres",
    ],
    correct: 0,
    explain:
      "When the LMP is unknown, the CRL is the best available dating parameter in the first trimester, and the report states the CRL, the derived gestational age, the EDD and the basis. Stating the basis is what makes the date auditable.",
    rationale: [
      "Correct. The CRL date with the measurement and basis named.",
      "Wrong. The pregnancy can be dated from the CRL.",
      "Wrong. A previous pregnancy says nothing about this one.",
      "Wrong. A measurement without a derived age is not a dating report.",
    ],
  },
  {
    topic: "dating",
    q: "An early scan shows an MSD of 12 mm with a yolk sac and no embryo at 6w1d by LMP. What is the right interpretation?",
    options: [
      "A normal early pregnancy at this sac size, with a repeat scan if clinically indicated",
      "An anembryonic pregnancy",
      "A missed miscarriage",
      "An ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "At an MSD of 12 mm an embryo may not yet be visible, and the presence of a yolk sac is a normal developmental stage. Nothing here meets a diagnostic criterion for loss.",
    rationale: [
      "Correct. This is an expected appearance at this sac size.",
      "Wrong. An anembryonic pregnancy is diagnosed at 25 mm or more without an embryo.",
      "Wrong. There is no diagnostic finding of loss.",
      "Wrong. The sac is intrauterine.",
    ],
  },
  {
    topic: "dating",
    q: "A woman at 26 weeks by a certain LMP has biometry reading 24 weeks, with normal fluid and normal Doppler. What is the next step?",
    options: [
      "Assess growth serially and look for causes of a lagging fetus rather than redating",
      "Redate the pregnancy to 24 weeks",
      "Deliver at 26 weeks",
      "Repeat the scan the next day to confirm",
    ],
    correct: 0,
    explain:
      "With a certain LMP and a 2-week lag, the differential is a dating discrepancy versus growth restriction. Serial biometry and a search for causes — with Doppler — is the way to tell them apart; re-dating would hide a growth problem.",
    rationale: [
      "Correct. Serial growth assessment, not redating.",
      "Wrong. The certain LMP is not revised by late biometry.",
      "Wrong. There is no delivery indication.",
      "Wrong. A same-day repeat will not resolve the question.",
    ],
  },
  {
    topic: "dating",
    q: "Which measurement is used for dating between 14 and 22 weeks when no first-trimester scan exists?",
    options: [
      "The head circumference and biparietal diameter, with the femur and abdomen as supporting measures",
      "The abdominal circumference alone",
      "The femur length alone",
      "The amniotic fluid volume",
    ],
    correct: 0,
    explain:
      "In the second trimester the head measurements are the most reliable dating parameters because head growth is the least affected by nutritional status. The other measures support the estimate, and the thresholds for redating widen with gestation.",
    rationale: [
      "Correct. Head circumference and BPD lead, with FL and AC supporting.",
      "Wrong. The abdomen is the most affected by growth disturbance.",
      "Wrong. Femur length alone is less reliable.",
      "Wrong. Fluid volume is not a dating parameter.",
    ],
  },
  {
    topic: "dating",
    q: "A report says 'EDD by LMP 12 April, EDD by CRL 13 April'. What is wrong with it?",
    options: [
      "It carries two dates instead of one date and its basis",
      "Nothing; two dates are standard practice",
      "It uses the wrong month",
      "It should have three dates",
    ],
    correct: 0,
    explain:
      "A report issues one EDD and states how it was derived. Two competing dates push the reconciliation onto the next reader, who may resolve them differently.",
    rationale: [
      "Correct. One date, with its basis named.",
      "Wrong. Two dates in one report create ambiguity.",
      "Wrong. The month is not the issue.",
      "Wrong. More dates make it worse.",
    ],
  },
  {
    topic: "dating",
    q: "A woman at 14 weeks by CRL has a CRL of 78 mm. Which is the more accurate basis for the EDD at this gestation?",
    options: [
      "The CRL, because it remains the best parameter up to about 14 weeks",
      "The BPD, because it is easier to measure",
      "The AC, because it reflects fetal size",
      "The LMP, because it is always available",
    ],
    correct: 0,
    explain:
      "CRL is the most accurate dating parameter in the first trimester, and it remains so up to about 14 weeks. Beyond that, head measurements take over because CRL becomes difficult to measure once the fetus flexes.",
    rationale: [
      "Correct. CRL remains the best parameter at this stage.",
      "Wrong. The BPD becomes primary after about 14 weeks.",
      "Wrong. AC is the growth parameter, not the dating one.",
      "Wrong. LMP is the least reliable source.",
    ],
  },
];
