/* Advanced pack 12 — Every case in the case bank, rewritten as the question a
   reader has to answer before the case's own verdict: what the finding means
   and what happens next. These do not repeat the case-bank stems; they test
   the reasoning the case exists to teach. */
module.exports = [
  {
    topic: "dating",
    q: "A 6-week bleed with a CRL of 5 mm and no cardiac activity. Why is a repeat scan the correct answer rather than a diagnosis?",
    options: [
      "Because 5 mm is below the 7 mm CRL threshold that makes absent cardiac activity diagnostic",
      "Because cardiac activity is not expected until 8 weeks",
      "Because the CRL cannot be measured at 6 weeks",
      "Because bleeding always means the pregnancy is lost",
    ],
    correct: 0,
    explain:
      "The diagnostic criterion is a CRL of 7 mm or more with no cardiac activity. Below it, the finding is concerning and the correct action is a repeat scan after an interval, which is what the case teaches.",
    rationale: [
      "Correct. 5 mm is below the diagnostic threshold.",
      "Wrong. Cardiac activity can be seen from about 6 weeks, depending on the CRL.",
      "Wrong. The CRL is measured at this gestation.",
      "Wrong. Bleeding is common and does not by itself mean loss.",
    ],
  },
  {
    topic: "dating",
    q: "A 21-week scan shows no fetal heart movement and no fetal movement. What is the correct label?",
    options: [
      "Intrauterine fetal demise",
      "Stillbirth",
      "Early pregnancy loss",
      "Missed abortion",
    ],
    correct: 0,
    explain:
      "An in-utero death before delivery is an intrauterine fetal demise. Stillbirth describes the birth of a dead fetus, early pregnancy loss applies to the first trimester, and missed abortion is a term the SRU lexicon retires.",
    rationale: [
      "Correct. In utero, before delivery, it is a fetal demise.",
      "Wrong. Stillbirth requires delivery to have occurred.",
      "Wrong. That is a first-trimester term.",
      "Wrong. That term is retired in the 2024 lexicon.",
    ],
  },
  {
    topic: "dating",
    q: "A first visit at 32 weeks shows a 12-day difference between the LMP and the biometry. What is the correct counselling?",
    options: [
      "Late biometry cannot re-date the pregnancy accurately, so the LMP date is used with a stated range",
      "The biometry date replaces the LMP date",
      "The two dates are averaged",
      "No date can be given at this gestation",
    ],
    correct: 0,
    explain:
      "After about 24 weeks the normal biological variation in fetal size is larger than the ACOG redating thresholds, so biometry cannot reliably re-date. The LMP date is used, with a range that reflects the uncertainty.",
    rationale: [
      "Correct. Late biometry is not used to re-date; the LMP date stands with a range.",
      "Wrong. Third-trimester biometry is too variable to re-date.",
      "Wrong. Averaging is not part of the hierarchy.",
      "Wrong. A date with a range is given.",
    ],
  },
  {
    topic: "dating",
    q: "An IVF pregnancy from a day-5 blastocyst transfer later shows an AC that is small. Which dating statement is correct?",
    options: [
      "The transfer date remains authoritative; the small AC is a growth finding",
      "The pregnancy should be re-dated by the AC",
      "The transfer date and the LMP should be averaged",
      "The AC cannot be used before 24 weeks",
    ],
    correct: 0,
    explain:
      "A known transfer date gives the most accurate gestational age available. Later biometry that lags is a growth finding, and re-dating would mask it.",
    rationale: [
      "Correct. The transfer date governs and the AC lag is the finding.",
      "Wrong. Late biometry does not re-date a known conception.",
      "Wrong. Averaging is not part of any hierarchy.",
      "Wrong. The AC is measured from the second trimester.",
    ],
  },
  {
    topic: "biometry",
    q: "Only the AC and FL can be obtained at 30 weeks. What is the correct approach to the EFW?",
    options: [
      "Use the equation that matches the available parameters and state which one was used",
      "Refuse to give an EFW",
      "Use the head-based equation anyway",
      "Estimate the head circumference from the AC",
    ],
    correct: 0,
    explain:
      "Hadlock provides equations for different parameter combinations, and the correct one for AC and FL alone is well described. Naming the equation is what makes the estimate auditable.",
    rationale: [
      "Correct. Use the matching equation and name it.",
      "Wrong. A valid estimate can be given.",
      "Wrong. The equation must match the inputs.",
      "Wrong. One measurement cannot be derived from another.",
    ],
  },
  {
    topic: "biometry",
    q: "A term scan reports 4,200 g at the 70th centile, and the parents ask whether the baby is 'big'. What is the correct framing?",
    options: [
      "The absolute weight is at the macrosomia threshold while the centile is unremarkable, so the two statements must be kept apart",
      "The baby is macrosomic because the centile is above 50",
      "The baby is small for gestational age",
      "A centile above 50 and a weight over 4 kg cannot coexist",
    ],
    correct: 0,
    explain:
      "Macrosomia is usually defined by absolute weight, around 4,000 or 4,500 g depending on the source, while a centile describes the position in the population. A 4,200 g fetus can be at the 70th centile in a population with large babies.",
    rationale: [
      "Correct. Absolute weight and centile are separate statements and both are reported.",
      "Wrong. A centile above the 50th is normal, not macrosomia.",
      "Wrong. SGA is below the 10th centile.",
      "Wrong. They routinely coexist in a population with large babies.",
    ],
  },
  {
    topic: "biometry",
    q: "A 28-week FL/AC ratio of 0.14. What should this prompt?",
    options: [
      "A search for skeletal dysplasia and a review of all long bones and the thorax",
      "Reassurance, because the ratio is normal",
      "A diagnosis of Down syndrome",
      "Immediate delivery",
    ],
    correct: 0,
    explain:
      "A raised FL/AC ratio reflects a short femur relative to the abdomen, which can indicate skeletal dysplasia or aneuploidy. Assessing all the long bones and the thorax is how the differential is narrowed.",
    rationale: [
      "Correct. Search for skeletal dysplasia with a full long-bone review.",
      "Wrong. The raised ratio is not a normal finding.",
      "Wrong. Down syndrome shortens the femur mildly, but it is not the diagnosis here.",
      "Wrong. There is no delivery indication at 28 weeks.",
    ],
  },
  {
    topic: "doppler",
    q: "An umbilical artery shows reversed end-diastolic flow but the PI is reported as normal. What is the explanation?",
    options: [
      "The PI is a ratio and can look unremarkable when the waveform is already reversed; the waveform itself must be read",
      "The PI cannot be calculated with reversed flow",
      "The reversed flow is an artefact",
      "The PI and the waveform always agree",
    ],
    correct: 0,
    explain:
      "The PI is derived from the waveform, and a reversed diastolic component can produce a value that looks within range while the waveform is grossly abnormal. That is why the case exists: read the trace, not just the index.",
    rationale: [
      "Correct. The index can mask the waveform, so the trace is read.",
      "Wrong. The PI is still computed.",
      "Wrong. Reversed flow is a real finding.",
      "Wrong. That is exactly the trap the case describes.",
    ],
  },
  {
    topic: "doppler",
    q: "AFI 5.0 cm with a single deepest pocket of 2.4 cm. What is the app's reading, and why the discrepancy?",
    options: [
      "Oligohydramnios by the AFI, which is the preferred method, even though the pocket is above 2 cm",
      "Polyhydramnios",
      "Normal fluid by both methods",
      "The AFI should be discarded",
    ],
    correct: 0,
    explain:
      "The two methods can disagree: the AFI sums four quadrants and is the preferred method in the ACOG guidance, while the single deepest pocket measures one vertical column. An AFI of 5.0 cm is oligohydramnios.",
    rationale: [
      "Correct. The AFI of 5.0 cm is oligohydramnios and the AFI is preferred.",
      "Wrong. Polyhydramnios is the opposite.",
      "Wrong. The AFI is abnormal.",
      "Wrong. The AFI remains the preferred measure.",
    ],
  },
  {
    topic: "doppler",
    q: "A BPP of 8/8 with no 2 cm pocket. What is the app's reading?",
    options: [
      "The score is reassuring but the fluid criterion fails, so the profile is not truly normal",
      "A perfect score with no qualification",
      "An abnormal score",
      "The fluid cannot be assessed within a BPP",
    ],
    correct: 0,
    explain:
      "A BPP scored on four components can read 8/8 while the amniotic fluid is reduced, which is why the app reports the fluid separately. A reassuring score with reduced fluid still needs closer surveillance.",
    rationale: [
      "Correct. The score and the fluid must be read together.",
      "Wrong. The fluid is part of the assessment.",
      "Wrong. The acute components are normal.",
      "Wrong. The fluid is one of the five Manning components.",
    ],
  },
  {
    topic: "follicle",
    q: "Cycle day 12, a 21 mm follicle and a trilaminar 9 mm endometrium. What is the best label?",
    options: [
      "A pre-ovulatory follicle with an endometrium that matches, so ovulation is expected",
      "A luteinised unruptured follicle",
      "An endometrioma",
      "An anovulatory cycle",
    ],
    correct: 0,
    explain:
      "A 21 mm follicle with a trilaminar 9 mm endometrium on day 12 is the expected pre-ovulatory picture, and ovulation is expected within days. A luteinised unruptured follicle would be a persisting follicle with no collapse.",
    rationale: [
      "Correct. Pre-ovulatory follicle with a concordant endometrium.",
      "Wrong. That is a persisting follicle, which this is not yet.",
      "Wrong. An endometrioma has ground-glass contents.",
      "Wrong. A dominant follicle indicates an ovulatory cycle.",
    ],
  },
  {
    topic: "follicle",
    q: "Yesterday a follicle measured 22 mm; today it has collapsed with a corpus luteum and pouch-of-Douglas fluid. What is the impression?",
    options: [
      "Ovulation has occurred",
      "A luteinised unruptured follicle",
      "An ovarian cyst accident",
      "A normal anovulatory cycle",
    ],
    correct: 0,
    explain:
      "Follicular collapse with a corpus luteum and free fluid is the classic post-ovulatory picture. It is the confirmation that tracking is designed to catch.",
    rationale: [
      "Correct. Collapse, corpus luteum and fluid indicate ovulation.",
      "Wrong. That describes a follicle that did not rupture.",
      "Wrong. Collapse and fluid are normal post-ovulatory findings.",
      "Wrong. The cycle clearly ovulated.",
    ],
  },
  {
    topic: "follicle",
    q: "Cycle day 14, no follicle of 10 mm or more, and cycles of 40–90 days. Does this prove anovulation?",
    options: [
      "No; one scan day cannot exclude a later ovulation in a long cycle",
      "Yes; the absence of a follicle on day 14 is diagnostic",
      "Yes, because the cycles are long",
      "No, because follicles are never visible before day 20",
    ],
    correct: 0,
    explain:
      "In a 40–90 day cycle the follicular phase is much longer, so day 14 is far too early to expect a dominant follicle. Serial scanning is what establishes whether ovulation occurs.",
    rationale: [
      "Correct. One early scan day cannot establish anovulation in a long cycle.",
      "Wrong. Day 14 is too early for these cycle lengths.",
      "Wrong. Long cycles are often ovulatory, just later.",
      "Wrong. Follicles are visible well before day 20.",
    ],
  },
  {
    topic: "gynae",
    q: "An adnexal mass shows both a B-feature and an M-feature. What does Simple Rules give?",
    options: [
      "Inconclusive, which sends the mass to expert assessment or a risk model",
      "Benign",
      "Malignant",
      "Unclassifiable, so no action",
    ],
    correct: 0,
    explain:
      "Simple Rules gives an inconclusive result when both feature types or neither are present. That category is exactly what the two-step strategy routes to ADNEX or expert ultrasound.",
    rationale: [
      "Correct. Both types present gives inconclusive.",
      "Wrong. Benign requires B-features only.",
      "Wrong. Malignant requires M-features only.",
      "Wrong. Inconclusive still directs management.",
    ],
  },
  {
    topic: "gynae",
    q: "A postmenopausal mass with an ultrasound score of 3 and a CA-125 of 80. What is the RMI and its use?",
    options: [
      "About 720, far above the referral threshold, so specialist referral is indicated",
      "About 240, just above the threshold",
      "About 80, below the threshold",
      "It cannot be calculated without histology",
    ],
    correct: 0,
    explain:
      "RMI = U × M × CA-125 with M = 3 after menopause, so 3 × 3 × 80 = 720. It triages referral; it is not a diagnosis.",
    rationale: [
      "Correct. 720, well above the threshold.",
      "Wrong. That would use M = 1.",
      "Wrong. That ignores both the ultrasound score and the menopausal score.",
      "Wrong. The index is arithmetic.",
    ],
  },
  {
    topic: "gynae",
    q: "An ovarian mass has an anechoic centre, a circumscribed margin and posterior enhancement. Which BI-RADS type of wording applies to it?",
    options: [
      "None — BI-RADS is a breast lexicon, and an ovarian mass is described with IOTA or O-RADS terms",
      "BI-RADS 2, because the features are benign",
      "BI-RADS 3, because a cyst needs follow-up",
      "BI-RADS is used for both breast and ovarian masses",
    ],
    correct: 0,
    explain:
      "The features described are those of a simple cyst, but the assessment framework is ovarian, not breast. Using a breast lexicon on an ovary is a category error, and this is the trap the question is built around.",
    rationale: [
      "Correct. BI-RADS does not apply to ovarian masses.",
      "Wrong. BI-RADS is breast-specific.",
      "Wrong. The lexicon is wrong for the organ.",
      "Wrong. BI-RADS applies to breast imaging.",
    ],
  },
  {
    topic: "gynae",
    q: "A PMB patient has an endometrium of 6 mm. What does that mean on the pathway used here?",
    options: [
      "It is above the 4–5 mm bleeding threshold, so further assessment is indicated",
      "It is normal and needs no action",
      "It is below the threshold, so cancer is excluded",
      "It requires a repeat scan in a year",
    ],
    correct: 0,
    explain:
      "In postmenopausal bleeding the threshold is around 4–5 mm; 6 mm exceeds it and prompts further assessment. The pathway exists because a single measurement does not settle the diagnosis.",
    rationale: [
      "Correct. 6 mm is above the bleeding threshold.",
      "Wrong. The threshold is 4–5 mm.",
      "Wrong. It is above, not below, the threshold.",
      "Wrong. A year is far too long.",
    ],
  },
  {
    topic: "gynae",
    q: "A premenopausal woman has a 4 cm simple cyst. What is the app's handling?",
    options: [
      "Describe it and follow it, since simple cysts below the size criteria are usually benign and often resolve",
      "Refer for urgent surgery",
      "Diagnose an endometrioma",
      "Ignore it with no record",
    ],
    correct: 0,
    explain:
      "A simple cyst under 5 cm in a premenopausal woman is a benign descriptor and is managed with description and follow-up. The morphology is reassuring, and the follow-up confirms resolution.",
    rationale: [
      "Correct. Describe and follow.",
      "Wrong. Urgent surgery is not indicated for a simple cyst.",
      "Wrong. An endometrioma has ground-glass contents.",
      "Wrong. A finding is always recorded.",
    ],
  },
  {
    topic: "gynae",
    q: "FNPO 14 and 16 with volumes of 8.2 and 8.8 mL in a woman with irregular cycles. What is the correct statement?",
    options: [
      "The morphology does not meet PCOM criteria, so the irregular cycles need their own assessment",
      "PCOM is present because the follicle count is high",
      "PCOS is confirmed",
      "The ovaries are normal and nothing more is needed",
    ],
    correct: 0,
    explain:
      "By Rotterdam, PCOM needs 12 or more follicles of 2–9 mm in either ovary or a volume over 10 mL; by the modern consensus, 20 or more with a good transducer. At 14 and 16 with volumes under 10 mL, the morphology does not meet the criteria, so the cycles are assessed on their own terms.",
    rationale: [
      "Correct. The counts and volumes fall short of PCOM criteria.",
      "Wrong. 14 and 16 are below both Rotterdam's 12-in-one-ovary and the modern 20 threshold.",
      "Wrong. PCOS needs the clinical combination.",
      "Wrong. Irregular cycles are a symptom that needs assessment.",
    ],
  },
  {
    topic: "organ",
    q: "A solid hypoechoic taller-than-wide nodule of 1.2 cm with punctate echogenic foci. What does ACR TI-RADS give?",
    options: [
      "A high category, above the size threshold for biopsy, so FNA is indicated",
      "A low category needing no action",
      "A category that cannot be scored at 1.2 cm",
      "Certainty of malignancy",
    ],
    correct: 0,
    explain:
      "Solid, hypoechoic, taller-than-wide and punctate echogenic foci each add points, giving a category whose biopsy threshold is met at 1.2 cm. That is a recommendation for sampling, not a diagnosis.",
    rationale: [
      "Correct. The points give a category whose size threshold is met.",
      "Wrong. These are all suspicious features.",
      "Wrong. Size is part of the decision, not a barrier to scoring.",
      "Wrong. Ultrasound suggests; histology diagnoses.",
    ],
  },
  {
    topic: "organ",
    q: "A Bosniak IIF renal cyst. What is the typical management?",
    options: [
      "Imaging follow-up to establish stability",
      "Immediate nephrectomy",
      "No follow-up at all",
      "Antibiotics",
    ],
    correct: 0,
    explain:
      "IIF means minimally complex and indeterminate in the sense that it needs surveillance. Follow-up imaging establishes whether it is stable or evolves, which is why the F stands for follow-up.",
    rationale: [
      "Correct. Imaging follow-up.",
      "Wrong. That is category III or IV management.",
      "Wrong. That is category I.",
      "Wrong. This is not an infection.",
    ],
  },
  {
    topic: "organ",
    q: "A portal vein measures 16 mm in a patient with a coarse liver. What is the appropriate reading?",
    options: [
      "It supports the suspicion of portal hypertension, read with the liver morphology and the clinical picture",
      "A normal portal vein for any adult",
      "A portal vein thrombosis",
      "An artefact",
    ],
    correct: 0,
    explain:
      "The portal vein is usually up to about 13 mm, so 16 mm is dilated. Read with a coarse liver and the clinical setting, it supports the suspicion of portal hypertension, which is a clinical and imaging diagnosis together.",
    rationale: [
      "Correct. It supports portal hypertension in context.",
      "Wrong. 16 mm exceeds the usual upper limit.",
      "Wrong. Thrombosis is a luminal filling defect.",
      "Wrong. It is a reproducible measurement.",
    ],
  },
  {
    topic: "organ",
    q: "An internal pudendal artery with a PSV of 40 cm/s and a string sign in the ICA. What does the string sign indicate?",
    options: [
      "A critical stenosis with a very narrow residual lumen, which needs urgent specialist assessment",
      "A normal artery",
      "A complete occlusion",
      "An artefact of the angle",
    ],
    correct: 0,
    explain:
      "The string sign is a thin residual lumen through a near-occlusive plaque and indicates a critical stenosis. It requires urgent specialist assessment, and it is not the same as occlusion, where there is no flow at all.",
    rationale: [
      "Correct. A near-occlusive stenosis.",
      "Wrong. It is a pathological finding.",
      "Wrong. Occlusion shows no flow.",
      "Wrong. The sign is a real morphological finding.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 20-week survey in which the outflow tracts cannot be seen. What should the report say?",
    options: [
      "That the outflow tracts were not visualised, with a plan for a repeat or referral",
      "That the heart is normal because the four-chamber view is normal",
      "Nothing about the missing views",
      "That congenital heart disease is excluded",
    ],
    correct: 0,
    explain:
      "A scan that could not complete a view must say so, because a normal four-chamber view does not exclude outflow tract lesions. The report states what was seen, what was not, and what happens next.",
    rationale: [
      "Correct. State the limitation and the plan.",
      "Wrong. A normal four-chamber view does not cover the outflow tracts.",
      "Wrong. Omission of a missing view is a reporting error.",
      "Wrong. It cannot be excluded without the views.",
    ],
  },
  {
    topic: "anomaly",
    q: "An atrial width of 13 mm at 22 weeks. What classification applies here?",
    options: [
      "Moderate ventriculomegaly, since the bands are 10–12 mild, 13–15 moderate and over 15 severe",
      "Mild ventriculomegaly",
      "Severe ventriculomegaly",
      "Normal",
    ],
    correct: 0,
    explain:
      "The atrium is measured inner-to-inner on the axial plane at the level of the parieto-occipital fissure. Over 10 mm is ventriculomegaly, with 13–15 mm classed as moderate.",
    rationale: [
      "Correct. 13 mm is in the moderate band.",
      "Wrong. Mild is 10–12 mm.",
      "Wrong. Severe is over 15 mm.",
      "Wrong. Over 10 mm is abnormal.",
    ],
  },
  {
    topic: "anomaly",
    q: "A nuchal fold of 6.2 mm at 19 weeks. What is this measurement, and what does it mean?",
    options: [
      "A second-trimester marker above the 6 mm threshold, not the first-trimester nuchal translucency",
      "A nuchal translucency that is normal",
      "An amniotic fluid measurement",
      "A measurement that cannot be interpreted",
    ],
    correct: 0,
    explain:
      "The nuchal fold is measured in an axial plane at the level of the cerebellum, and over 6 mm is a soft marker. The nuchal translucency is a different measurement at 11–14 weeks in a sagittal plane.",
    rationale: [
      "Correct. A second-trimester marker above the threshold.",
      "Wrong. The translucency is measured earlier and in a different plane.",
      "Wrong. It is a soft-tissue measurement.",
      "Wrong. It is interpretable against the 6 mm threshold.",
    ],
  },
  {
    topic: "anomaly",
    q: "Ascites plus skin oedema at 30 weeks. What does the combination establish?",
    options: [
      "Two abnormal fluid collections, which meet the definition of hydrops fetalis",
      "A single finding of uncertain significance",
      "An isolated ascites",
      "A normal variation",
    ],
    correct: 0,
    explain:
      "Hydrops is defined as two or more abnormal fluid collections — ascites, pleural effusion, pericardial effusion or skin oedema. Two collections meet that definition and prompt a search for the cause.",
    rationale: [
      "Correct. Two collections meet the hydrops definition.",
      "Wrong. The combination is diagnostic of a category.",
      "Wrong. There is skin oedema as well.",
      "Wrong. These are abnormal collections.",
    ],
  },
  {
    topic: "anomaly",
    q: "A cephalic index of 68 in a breech fetus with a normal HC. What does the index tell you about the dating and EFW?",
    options: [
      "A dolichocephalic head makes the BPD less reliable, so the HC should carry the head contribution",
      "The BPD is the most reliable measure here",
      "The EFW cannot be calculated",
      "The fetus has hydrocephalus",
    ],
    correct: 0,
    explain:
      "A cephalic index under 70 describes a long narrow head, in which the BPD underestimates the head size while the HC remains reliable. The Hadlock equations use the HC for this reason.",
    rationale: [
      "Correct. The HC is the reliable head measure in dolichocephaly.",
      "Wrong. The BPD is the affected measure.",
      "Wrong. An EFW can still be calculated.",
      "Wrong. Hydrocephalus enlarges the head.",
    ],
  },
  {
    topic: "doppler",
    q: "A mean uterine artery PI of 2.10 at 22 weeks. What is the reading used here?",
    options: [
      "A raised PI, which flags a higher risk of pre-eclampsia and growth restriction",
      "A normal PI for this gestation",
      "Certainty of pre-eclampsia",
      "An indication for immediate delivery",
    ],
    correct: 0,
    explain:
      "A mean uterine artery PI above the 95th centile at 22 weeks is a risk marker for early pre-eclampsia and FGR. It changes surveillance, not the diagnosis, and delivery is not indicated at 22 weeks on this finding.",
    rationale: [
      "Correct. Raised PI is a risk marker.",
      "Wrong. A PI of 2.10 is well above normal at this gestation.",
      "Wrong. Pre-eclampsia is diagnosed clinically.",
      "Wrong. There is no delivery indication.",
    ],
  },
  {
    topic: "doppler",
    q: "An absent ductus venosus a-wave with preserved umbilical artery end-diastolic flow. Which finding leads?",
    options: [
      "The venous finding, because it indicates decompensation that can precede arterial changes",
      "The umbilical artery, because it is normal",
      "Neither, since the two conflict",
      "The maternal blood pressure",
    ],
    correct: 0,
    explain:
      "An absent a-wave can appear while the umbilical artery still shows forward diastolic flow, and it is the more ominous of the two. The most abnormal finding is what governs the plan.",
    rationale: [
      "Correct. The venous finding is the more ominous.",
      "Wrong. A normal umbilical artery does not neutralise the venous finding.",
      "Wrong. They describe different limbs and do not conflict.",
      "Wrong. Maternal blood pressure is not the fetal assessment here.",
    ],
  },
  {
    topic: "follicle",
    q: "A follicle of 26 mm persists with a secretory endometrium and no fluid on day 18. What does this suggest?",
    options: [
      "A luteinised unruptured follicle, which is confirmed by the failure to collapse",
      "Normal imminent ovulation",
      "An ovarian malignancy",
      "A completed ovulation",
    ],
    correct: 0,
    explain:
      "The combination of a persisting large follicle, a secretory endometrium and an absence of post-ovulatory fluid indicates a luteinised unruptured follicle. Serial scanning is what confirms it.",
    rationale: [
      "Correct. A luteinised unruptured follicle.",
      "Wrong. A follicle this size with secretory change has passed the expected ovulation point.",
      "Wrong. A single persisting follicle is not a malignancy.",
      "Wrong. Ovulation would produce collapse and fluid.",
    ],
  },
  {
    topic: "bpp",
    q: "A BPP of 6/10 with normal Doppler. What is the next step taught here?",
    options: [
      "Repeat the BPP or extend the observation, and look for a reversible cause",
      "Deliver immediately",
      "Discharge",
      "Repeat the scan in one month",
    ],
    correct: 0,
    explain:
      "An equivocal BPP with normal Doppler is commonly a state effect or a transient, so repeat or extended observation is the next step. Delivery is reserved for persistent abnormality or for other evidence of compromise.",
    rationale: [
      "Correct. Repeat or extend, and look for a cause.",
      "Wrong. The Doppler is normal and the score is equivocal.",
      "Wrong. An equivocal score needs follow-up.",
      "Wrong. A month is too long.",
    ],
  },
  {
    topic: "bpp",
    q: "A BPP of 10/10 with an absent end-diastolic flow in the umbilical artery. Which governs the plan?",
    options: [
      "The Doppler, because arterial decompensation outweighs a reassuring score",
      "The BPP, because 10/10 is the best possible score",
      "Neither; the two are equivalent",
      "The maternal symptoms alone",
    ],
    correct: 0,
    explain:
      "A normal BPP can coexist with significant Doppler abnormality, and in growth-restricted fetuses the Doppler carries the prognostic weight. The most abnormal finding governs.",
    rationale: [
      "Correct. The Doppler governs.",
      "Wrong. A perfect score does not neutralise absent end-diastolic flow.",
      "Wrong. They measure different aspects and are not equivalent.",
      "Wrong. Maternal symptoms do not replace the fetal assessment.",
    ],
  },
  {
    topic: "early",
    q: "A positive hCG with an empty uterus and no adnexal mass. What is the diagnosis, and what must be done?",
    options: [
      "A pregnancy of unknown location, which needs serial hCG and follow-up scanning",
      "A completed miscarriage, so discharge",
      "A normal pregnancy",
      "An ectopic pregnancy, confirmed",
    ],
    correct: 0,
    explain:
      "When no pregnancy is visible anywhere, the diagnosis is a pregnancy of unknown location. It may resolve, may be a very early intrauterine pregnancy, or may be an ectopic, so serial hCG and follow-up are required.",
    rationale: [
      "Correct. Pregnancy of unknown location, with serial hCG.",
      "Wrong. A completed miscarriage needs a falling hCG.",
      "Wrong. Nothing has been seen.",
      "Wrong. Ectopic is not confirmed without a mass.",
    ],
  },
  {
    topic: "early",
    q: "Vessels are seen crossing the internal os. What is the label, and what does it change?",
    options: [
      "Vasa praevia, which changes delivery planning to a caesarean with neonatal support",
      "A normal variant",
      "Placenta praevia",
      "Cord presentation",
    ],
    correct: 0,
    explain:
      "Fetal vessels over the os are vasa praevia. Antenatal diagnosis converts a potential intrapartum catastrophe into a planned caesarean in a unit prepared to transfuse the neonate.",
    rationale: [
      "Correct. Vasa praevia with a planned caesarean.",
      "Wrong. This is a high-risk finding.",
      "Wrong. Praevia is about placental position.",
      "Wrong. Cord presentation is an intrapartum finding.",
    ],
  },
  {
    topic: "early",
    q: "Placenta praevia with two prior caesareans and lacunae. What is the honest language?",
    options: [
      "Features suspicious for placenta accreta spectrum, with specialist delivery planning",
      "Placenta praevia only",
      "A normal placenta",
      "Certainty of accreta",
    ],
    correct: 0,
    explain:
      "Praevia with prior caesareans and lacunae is the classic risk profile for accreta spectrum. The honest report describes the suspicion and the need for specialist planning rather than asserting a diagnosis the imaging cannot make.",
    rationale: [
      "Correct. Suspicious features needing specialist planning.",
      "Wrong. The additional features are the point.",
      "Wrong. These are not normal appearances.",
      "Wrong. Certainty requires histology or operative findings.",
    ],
  },
  {
    topic: "early",
    q: "A CRL of 8 mm with no cardiac activity on transvaginal scan. What is the verdict?",
    options: [
      "Diagnostic of early pregnancy loss, because 8 mm exceeds the 7 mm CRL threshold",
      "A repeat scan is required",
      "Normal",
      "Concerning but not diagnostic",
    ],
    correct: 0,
    explain:
      "At 8 mm the CRL exceeds the 7 mm diagnostic threshold, so absent cardiac activity establishes the diagnosis without a repeat. The repeat pathway applies below the threshold.",
    rationale: [
      "Correct. 8 mm exceeds the diagnostic threshold.",
      "Wrong. Repeat scanning is for findings below the threshold.",
      "Wrong. Absent cardiac activity at 8 mm is abnormal.",
      "Wrong. The diagnostic criterion is met.",
    ],
  },
  {
    topic: "early",
    q: "An MSD of 27 mm with no embryo on transvaginal scan. What follows?",
    options: [
      "Diagnostic of early pregnancy loss, because the MSD exceeds 25 mm",
      "A repeat scan in two weeks",
      "A normal pregnancy",
      "An ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "An MSD of 25 mm or more without an embryo is a diagnostic criterion, so 27 mm establishes the diagnosis. The 16–24 mm range is the concerning category that needs a repeat.",
    rationale: [
      "Correct. Over 25 mm is diagnostic.",
      "Wrong. Repeat scanning is not required above the threshold.",
      "Wrong. No embryo at 27 mm is abnormal.",
      "Wrong. The sac is intrauterine.",
    ],
  },
  {
    topic: "impress",
    q: "A single 9th-centile EFW with normal Doppler on one scan. What is the best label?",
    options: [
      "Small for gestational age, with the need for a repeat to establish growth velocity",
      "Growth restriction",
      "Normal",
      "Macrosomia",
    ],
    correct: 0,
    explain:
      "A single measurement below the 10th centile with normal Doppler describes a small fetus, not proven growth restriction. A repeat scan establishes the velocity, which is what distinguishes the two.",
    rationale: [
      "Correct. SGA, needing a repeat for velocity.",
      "Wrong. FGR requires evidence of pathology.",
      "Wrong. The 9th centile is below the normal range.",
      "Wrong. Macrosomia is the opposite.",
    ],
  },
  {
    topic: "impress",
    q: "A 7w2d LMP with a CRL 6 days earlier. What does ACOG 700 say, and why does it matter for the report?",
    options: [
      "The CRL date governs because the discrepancy exceeds the 5-day threshold, and the report issues that one date",
      "The LMP date governs because it is within 7 days",
      "Both dates are issued",
      "The dates are averaged",
    ],
    correct: 0,
    explain:
      "Up to 8w6d the threshold is 5 days, so a 6-day discrepancy triggers redating to the CRL. The report then issues a single date with its basis stated.",
    rationale: [
      "Correct. The discrepancy exceeds 5 days, so the CRL date governs.",
      "Wrong. The threshold at this gestation is 5 days, not 7.",
      "Wrong. One date is issued.",
      "Wrong. Averaging is not part of the hierarchy.",
    ],
  },
  {
    topic: "impress",
    q: "An MCA-PSV of 1.55 MoM at 28 weeks in an alloimmunised pregnancy. What is the threshold and the next step?",
    options: [
      "Above the 1.5 MoM threshold, so cordocentesis with possible transfusion is indicated",
      "A normal value",
      "A value that needs repeating in a month",
      "An indication for delivery",
    ],
    correct: 0,
    explain:
      "The 1.5 MoM threshold identifies moderate-to-severe anaemia and triggers diagnostic cordocentesis with transfusion in the same procedure. Delivery is not the first answer at 28 weeks.",
    rationale: [
      "Correct. Above the threshold, so cordocentesis is indicated.",
      "Wrong. 1.55 exceeds the threshold.",
      "Wrong. A month is far too long.",
      "Wrong. The anaemia is treatable in utero.",
    ],
  },
  {
    topic: "impress",
    q: "A CPR of 0.88. What does it mean and how is it read?",
    options: [
      "A reduced ratio indicating brain sparing, with the MCA-PI falling relative to the umbilical artery PI",
      "A normal ratio",
      "A ratio indicating macrosomia",
      "A ratio that needs the amniotic fluid to interpret",
    ],
    correct: 0,
    explain:
      "The CPR is the MCA-PI divided by the UA-PI, and a value below about 1.0 indicates redistribution toward the brain. It is interpreted with the individual indices and the clinical picture.",
    rationale: [
      "Correct. A reduced CPR indicates brain sparing.",
      "Wrong. Normal is about 1.0 or above.",
      "Wrong. Macrosomia does not produce this ratio.",
      "Wrong. The CPR does not need the fluid volume.",
    ],
  },
  {
    topic: "impress",
    q: "A 36-week EFW on the 12th centile, having been on the 50th four weeks earlier. What is the best label?",
    options: [
      "Falling growth velocity, which needs assessment even though the centile is above 10",
      "Normal growth",
      "Growth restriction confirmed",
      "Macrosomia",
    ],
    correct: 0,
    explain:
      "Crossing centiles downward is a warning sign regardless of the absolute centile. The appropriate response is a full assessment including Doppler and a repeat interval, not reassurance from a single value above the 10th.",
    rationale: [
      "Correct. The fall in velocity is the finding.",
      "Wrong. The trajectory is abnormal.",
      "Wrong. Confirmation needs more than one interval.",
      "Wrong. The fetus is small, not large.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report states 'no cardiac activity at 12 weeks'. What does the lexicon say about the diagnosis?",
    options: [
      "No cardiac activity at or beyond 11w0d is diagnostic of early pregnancy loss",
      "A repeat scan is always required",
      "It is a concerning finding only",
      "It indicates a molar pregnancy",
    ],
    correct: 0,
    explain:
      "The absence of cardiac activity at or beyond 11 weeks 0 days is one of the diagnostic criteria, alongside the CRL and MSD thresholds. At 12 weeks the criterion is met.",
    rationale: [
      "Correct. It is diagnostic at or beyond 11w0d.",
      "Wrong. Repeat scanning applies below the thresholds.",
      "Wrong. The diagnostic criterion is met.",
      "Wrong. Molar pregnancy has a different appearance.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report uses 'pseudosac'. What is the preferred term, and what does the finding mean?",
    options: [
      "Intracavitary fluid, which is associated with an ectopic pregnancy",
      "A gestational sac, which confirms an intrauterine pregnancy",
      "A yolk sac",
      "A decidual cyst",
    ],
    correct: 0,
    explain:
      "The 2024 lexicon replaces pseudosac with intracavitary fluid. It is a small collection without a yolk sac or double decidual sign, and it raises rather than lowers the concern for an ectopic pregnancy.",
    rationale: [
      "Correct. Intracavitary fluid, associated with ectopic pregnancy.",
      "Wrong. It lacks the features of a true sac.",
      "Wrong. A yolk sac is a distinct structure.",
      "Wrong. A decidual cyst is a different finding.",
    ],
  },
];
