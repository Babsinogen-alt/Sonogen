/* Advanced pack 11 — The lexicon and the scoring systems: the wording a
   report should use, and the numbers behind the categories. */
module.exports = [
  {
    topic: "lexicon",
    q: "A thyroid nodule is described in the report simply as 'TI-RADS 4'. Why is that inadequate?",
    options: [
      "Several TI-RADS systems use different categories, so the system must be named",
      "TI-RADS 4 does not exist",
      "The category alone is enough; the system is implied",
      "TI-RADS applies only to lymph nodes",
    ],
    correct: 0,
    explain:
      "ACR TI-RADS, EU-TIRADS and the Korean and Chinese systems all number categories differently, so 'TI-RADS 4' without the system is ambiguous. Naming the system and the size threshold is what makes the recommendation actionable.",
    rationale: [
      "Correct. Name the system, because the numbers do not transfer between systems.",
      "Wrong. The category exists, but its meaning differs by system.",
      "Wrong. The reader cannot infer the system reliably.",
      "Wrong. TI-RADS is for thyroid nodules.",
    ],
  },
  {
    topic: "lexicon",
    q: "A breast ultrasound describes a lesion as 'complex cystic and solid'. Which wording does BI-RADS v2025 prefer?",
    options: [
      "Mixed solid and cystic",
      "Complex cystic and solid",
      "Solid with cystic spaces",
      "Cystic with solid component",
    ],
    correct: 0,
    explain:
      "BI-RADS v2025 replaces complex cystic and solid with mixed solid and cystic, alongside other terminology changes: non-parallel and non-circumscribed, lobulated as a shape, and the removal of the combined posterior pattern.",
    rationale: [
      "Correct. Mixed solid and cystic is the v2025 term.",
      "Wrong. That is the 2013 wording that v2025 replaces.",
      "Wrong. That is not the lexicon term.",
      "Wrong. That is not the lexicon term.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does a Bosniak category III renal cyst indicate and imply?",
    options: [
      "Indeterminate, with thickened or enhancing walls or septa, usually managed surgically",
      "Benign, needing no follow-up",
      "Minimally complex, followed with imaging",
      "Definitely malignant",
    ],
    correct: 0,
    explain:
      "Bosniak III lesions have thickened or nodular enhancing walls or septa and are indeterminate, so surgical excision is the usual management. Category IIF is followed, and IV is clearly malignant.",
    rationale: [
      "Correct. Indeterminate, usually managed surgically.",
      "Wrong. That is category I.",
      "Wrong. That is category IIF.",
      "Wrong. Category IV is the one described that way.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report describes a breast lesion as 'not parallel'. What is the v2025 wording, and why does it matter?",
    options: [
      "Non-parallel, and the orientation is a descriptor that contributes to the assessment category",
      "Not parallel, and orientation carries no weight",
      "Parallel, and orientation determines malignancy",
      "Antiparallel, which is a new v2025 term",
    ],
    correct: 0,
    explain:
      "The v2025 lexicon prefers non-parallel. Orientation is one of the descriptors that informs the final assessment category, which is why the wording must be exact.",
    rationale: [
      "Correct. Non-parallel is the term, and orientation matters.",
      "Wrong. The wording changed and orientation is relevant.",
      "Wrong. Parallel is the normal orientation.",
      "Wrong. Antiparallel is not a lexicon term.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does the absence of the 'combined' posterior acoustic pattern in BI-RADS v2025 mean for a lesion with both shadowing and enhancement?",
    options: [
      "Shadowing takes precedence in the description",
      "The lesion is described as combined",
      "The lesion cannot be categorised",
      "Enhancement takes precedence",
    ],
    correct: 0,
    explain:
      "The v2025 edition removed the combined posterior pattern and specifies that shadowing wins when both are present. That removes an ambiguous descriptor and makes the report reproducible.",
    rationale: [
      "Correct. Shadowing wins.",
      "Wrong. The combined category was removed.",
      "Wrong. The lesion remains categorisable.",
      "Wrong. Shadowing takes precedence.",
    ],
  },
  {
    topic: "lexicon",
    q: "An O-RADS category is quoted as a probability range. Which band corresponds to O-RADS 4?",
    options: [
      "10% to under 50%",
      "Under 1%",
      "1% to under 10%",
      "50% and above",
    ],
    correct: 0,
    explain:
      "The O-RADS risk bands are under 1% for category 2, 1 to under 10% for category 3, 10 to under 50% for category 4 and 50% or more for category 5. The ranges are the reason the app prints them rather than a single number.",
    rationale: [
      "Correct. 10% to under 50%.",
      "Wrong. That is O-RADS 2.",
      "Wrong. That is O-RADS 3.",
      "Wrong. That is O-RADS 5.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does the ADNEX model add to an adnexal mass assessment?",
    options: [
      "A predicted probability of malignancy with subtype discrimination, using clinical and ultrasound variables",
      "A replacement for the ultrasound assessment",
      "A histological diagnosis",
      "A score that applies only to premenopausal women",
    ],
    correct: 0,
    explain:
      "ADNEX combines clinical variables with ultrasound features to give a probability of malignancy and to discriminate between benign, borderline, stage I and advanced-stage disease. It informs referral; it does not replace the morphological assessment or histology.",
    rationale: [
      "Correct. A probability with subtype discrimination.",
      "Wrong. It is applied after the assessment, not instead of it.",
      "Wrong. Only histology diagnoses.",
      "Wrong. It applies to both premenopausal and postmenopausal women.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report describes a mass as 'probably benign' without naming a system. What is the practical problem?",
    options: [
      "Different systems assign different probabilities to 'probably benign', so the follow-up it implies is unclear",
      "The phrase is banned in all systems",
      "The phrase always means BI-RADS 2",
      "The phrase always means no follow-up",
    ],
    correct: 0,
    explain:
      "The same phrase maps to different categories and follow-up intervals across systems. Naming the system and the category makes the implied management explicit, which is what the next clinician needs.",
    rationale: [
      "Correct. The phrase maps to different categories and follow-up intervals.",
      "Wrong. It is used, but it needs a system beside it.",
      "Wrong. Its category depends on the system.",
      "Wrong. Follow-up varies with the system.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does a BI-RADS 4 assessment mean for management?",
    options: [
      "Suspicious, so tissue sampling is recommended",
      "Benign, with routine screening",
      "Highly suggestive of malignancy, with urgent action",
      "Incomplete, needing further imaging",
    ],
    correct: 0,
    explain:
      "BI-RADS 4 is suspicious and carries a recommendation for biopsy, usually with subcategories 4A to 4C expressing increasing suspicion. Category 3 is probably benign with follow-up, and category 5 is highly suggestive.",
    rationale: [
      "Correct. Suspicious, so biopsy is recommended.",
      "Wrong. That is category 2.",
      "Wrong. That is category 5.",
      "Wrong. That is category 0.",
    ],
  },
  {
    topic: "lexicon",
    q: "Which statement about the ACR TI-RADS chart's currency is correct?",
    options: [
      "The 2017 chart remains current, and no official revision has been published",
      "It was replaced in 2025 by a revised points system",
      "It was withdrawn in 2024",
      "It now uses a five-point visual score",
    ],
    correct: 0,
    explain:
      "The ACR TI-RADS white paper and chart remain the 2017 version, with the same feature points and size thresholds. A newer international effort is unpublished, so there is no revised ACR score to adopt.",
    rationale: [
      "Correct. The 2017 chart remains current.",
      "Wrong. No official revision has been published.",
      "Wrong. The system has not been withdrawn.",
      "Wrong. The points system is unchanged.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report uses 'early pregnancy failure'. Which term does the 2024 SRU lexicon prefer?",
    options: [
      "Early pregnancy loss",
      "Missed abortion",
      "Blighted ovum",
      "Nonviable pregnancy",
    ],
    correct: 0,
    explain:
      "The lexicon replaces pregnancy failure with early pregnancy loss, blighted ovum with anembryonic pregnancy, missed abortion with embryonic or fetal demise, and it discourages viable and nonviable.",
    rationale: [
      "Correct. Early pregnancy loss.",
      "Wrong. That term is also retired.",
      "Wrong. That term is replaced by anembryonic pregnancy.",
      "Wrong. The lexicon discourages nonviable.",
    ],
  },
  {
    topic: "lexicon",
    q: "What is the relationship between Simple Rules and the two-step strategy in the 2026 IOTA consensus?",
    options: [
      "Benign descriptors are applied first, and masses that do not meet them go on to ADNEX",
      "Simple Rules replaces ADNEX entirely",
      "ADNEX is applied first and Simple Rules only to the remainder",
      "The two systems are mutually exclusive and cannot be combined",
    ],
    correct: 0,
    explain:
      "The two-step strategy starts with the benign descriptors, including the ones derived from Simple Rules, and sends the masses that do not qualify to ADNEX for a probability. That preserves the high specificity of the descriptors while giving a risk estimate for the rest.",
    rationale: [
      "Correct. Benign descriptors first, then ADNEX for the remainder.",
      "Wrong. The two are used in sequence.",
      "Wrong. The descriptors come first.",
      "Wrong. They are designed to be combined.",
    ],
  },
  {
    topic: "lexicon",
    q: "A breast report describes an 'echogenic rind'. What does v2025 say about it?",
    options: [
      "It is a thick irregular echogenic halo that should be included in the size and is associated with malignancy",
      "It is a thin uniform benign capsule to be excluded from the size",
      "It is an artefact of the transducer",
      "It is a synonym for a pseudocapsule",
    ],
    correct: 0,
    explain:
      "The v2025 lexicon distinguishes the thin uniform echogenic pseudocapsule, which is benign, from the thick irregular echogenic rind, which is included in the measurement and is malignancy-associated. Confusing them changes both the size and the suspicion.",
    rationale: [
      "Correct. A thick irregular rind, included in size and concerning.",
      "Wrong. That describes the pseudocapsule.",
      "Wrong. It is a real morphological feature.",
      "Wrong. The two are explicitly distinguished.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report gives an EFW as a single number with no range. What is the problem for the reader?",
    options: [
      "The uncertainty of the estimate is hidden, and EFW has a wide confidence interval",
      "There is no problem; a single number is standard",
      "The number is always an underestimate",
      "The reader needs the birth weight",
    ],
    correct: 0,
    explain:
      "Ultrasound EFW carries roughly a ±10–15% 95% confidence interval at term, and worse at the extremes. Stating only a point estimate invites false precision in decisions such as the mode of delivery.",
    rationale: [
      "Correct. The range is what conveys the uncertainty.",
      "Wrong. The interval is part of an honest report.",
      "Wrong. The error is in both directions.",
      "Wrong. The birth weight is not yet known.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does the term 'complex adnexal mass' achieve in a report, and what does it not achieve?",
    options: [
      "It conveys that the mass is not simple, but it does not by itself convey risk or a management recommendation",
      "It gives a probability of malignancy",
      "It replaces the IOTA classification",
      "It indicates malignancy",
    ],
    correct: 0,
    explain:
      "Complex means not simple. It is a description, not a risk category, and the reader still needs the specific features or a validated classification to act on it.",
    rationale: [
      "Correct. It is descriptive only.",
      "Wrong. A probability needs a validated model.",
      "Wrong. It is not a substitute for classification.",
      "Wrong. Complexity does not equal malignancy.",
    ],
  },
  {
    topic: "lexicon",
    q: "Which of these is a correct use of the term 'consistent with'?",
    options: [
      "Consistent with an intrauterine pregnancy with cardiac activity present",
      "Consistent with a viable pregnancy that will continue",
      "Consistent with a definite ectopic pregnancy",
      "Consistent with a normal baby",
    ],
    correct: 0,
    explain:
      "Consistent with states what the images support. It should not be used to predict the future of the pregnancy or to make a histological diagnosis, which is why the lexicon removes viable and nonviable from this usage.",
    rationale: [
      "Correct. It states an observed finding.",
      "Wrong. That predicts an outcome the image cannot show.",
      "Wrong. A definite diagnosis does not need consistent with.",
      "Wrong. Normal baby is not a scan finding.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does an NT above the 95th centile mean, and what does it not mean?",
    options: [
      "It is a marker of increased aneuploidy and structural risk; it is not a diagnosis",
      "It is a diagnosis of trisomy 21",
      "It is a normal finding at any value",
      "It is a measurement of the nuchal fold",
    ],
    correct: 0,
    explain:
      "An increased nuchal translucency raises the risk of aneuploidy, cardiac defects and genetic syndromes, and it is combined with other markers and the a priori risk. It is never a stand-alone diagnosis.",
    rationale: [
      "Correct. A marker, not a diagnosis.",
      "Wrong. It cannot diagnose a specific aneuploidy.",
      "Wrong. Above the 95th centile is abnormal.",
      "Wrong. The fold is a second-trimester measurement.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report states 'BI-RADS 3, probably benign'. What follow-up does that imply?",
    options: [
      "Short-interval imaging follow-up, usually around six months",
      "No follow-up at all",
      "Immediate biopsy",
      "Mastectomy",
    ],
    correct: 0,
    explain:
      "BI-RADS 3 carries a recommendation for short-interval follow-up, typically at six months, to establish stability. Biopsy is for category 4 and above, and no follow-up is for categories 1 and 2.",
    rationale: [
      "Correct. Short-interval follow-up, usually six months.",
      "Wrong. That is categories 1 and 2.",
      "Wrong. That is category 4.",
      "Wrong. That is not a BI-RADS follow-up recommendation.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does the term 'indeterminate' mean when applied to an ovarian mass, and why is it not a cop-out?",
    options: [
      "The features do not fall into a benign or malignant pattern, which is itself information that prompts expert assessment",
      "The sonographer did not try hard enough",
      "The mass is benign",
      "The mass is malignant",
    ],
    correct: 0,
    explain:
      "Indeterminate is a real category in Simple Rules, arising when both feature types or neither are present, and it defines a group that needs expert ultrasound or a risk model. It directs management rather than avoiding it.",
    rationale: [
      "Correct. It is a defined category that prompts expert assessment.",
      "Wrong. It reflects the features, not the effort.",
      "Wrong. Benign is a different classification.",
      "Wrong. Malignant is a different classification.",
    ],
  },
  {
    topic: "lexicon",
    q: "Which statement correctly pairs a scoring system with what it scores?",
    options: [
      "Bosniak scores renal cystic lesions; TI-RADS scores thyroid nodules; BI-RADS scores breast lesions",
      "Bosniak scores thyroid nodules",
      "TI-RADS scores renal cysts",
      "BI-RADS scores ovarian masses",
    ],
    correct: 0,
    explain:
      "Each system belongs to one organ: Bosniak for renal cystic lesions, TI-RADS for thyroid nodules and BI-RADS for breast lesions. Ovarian masses use Simple Rules, IOTA descriptors and O-RADS.",
    rationale: [
      "Correct. Each system maps to its organ.",
      "Wrong. Bosniak is renal.",
      "Wrong. TI-RADS is thyroid.",
      "Wrong. BI-RADS is breast.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report describes a fetal demise at 24 weeks as a 'stillbirth'. What is wrong with that?",
    options: [
      "Stillbirth is defined by birth, so an in-utero death before delivery is a fetal demise",
      "Nothing; the terms are interchangeable",
      "The death should be called a miscarriage",
      "Stillbirth only applies after 20 weeks",
    ],
    correct: 0,
    explain:
      "A stillbirth is the birth of a dead fetus, which requires delivery to have occurred. An in-utero death is an intrauterine fetal demise, and the distinction matters for the record and for the family's understanding.",
    rationale: [
      "Correct. Stillbirth requires birth; in utero it is a fetal demise.",
      "Wrong. The terms describe different events.",
      "Wrong. Miscarriage describes an early loss.",
      "Wrong. The distinction is about birth, not a gestational threshold alone.",
    ],
  },
  {
    topic: "lexicon",
    q: "What is the practical value of quoting a reference with its volume and pages in a report or ledger?",
    options: [
      "It lets a reader verify the claim rather than take the app's word for it",
      "It makes the report longer",
      "It is required by law",
      "It replaces the need for the threshold itself",
    ],
    correct: 0,
    explain:
      "A citation with volume and pages is checkable. That is the difference between a claim and an assertion, and it is why the ledger carries the exact reference for each adopted criterion.",
    rationale: [
      "Correct. It makes the claim verifiable.",
      "Wrong. Length is not the point.",
      "Wrong. It is a professional standard, not a legal requirement in that sense.",
      "Wrong. The threshold is still stated.",
    ],
  },
  {
    topic: "lexicon",
    q: "A report says 'no fetal cardiac activity seen'. What is the appropriate next step when the CRL is 5 mm?",
    options: [
      "A repeat scan after an interval, because the finding is below the diagnostic threshold",
      "Immediate diagnosis of early pregnancy loss",
      "Immediate evacuation",
      "Reassurance with no follow-up",
    ],
    correct: 0,
    explain:
      "Below a CRL of 7 mm, absent cardiac activity is concerning rather than diagnostic, so an interval scan is the correct action. The lexicon is explicit that the thresholds, not the wording, decide the diagnosis.",
    rationale: [
      "Correct. Repeat the scan; the threshold is not met.",
      "Wrong. The diagnostic CRL is 7 mm.",
      "Wrong. Evacuation without a diagnosis is not justified.",
      "Wrong. A concerning finding needs follow-up.",
    ],
  },
  {
    topic: "lexicon",
    q: "What does the O-RADS category 2 correspond to in risk terms?",
    options: [
      "Under 1%, essentially benign",
      "1% to under 10%",
      "10% to under 50%",
      "50% and above",
    ],
    correct: 0,
    explain:
      "O-RADS 2 is the essentially benign category with a risk under 1%. The bands rise through 1 to under 10% for category 3, 10 to under 50% for category 4 and 50% or more for category 5.",
    rationale: [
      "Correct. Under 1%, which is the essentially benign band for category 2.",
      "Wrong. That is category 3.",
      "Wrong. That is category 4.",
      "Wrong. That is category 5.",
    ],
  },
];
