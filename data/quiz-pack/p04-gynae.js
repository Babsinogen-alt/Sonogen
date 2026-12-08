/* Advanced pack 04 — Gynaecology: endometrium, adnexal masses, ovarian
   reserve, and the places where the honest answer is a refusal. */
module.exports = [
  {
    topic: "gynae",
    q: "A 58-year-old with postmenopausal bleeding has an endometrial thickness of 3 mm on TV scan. What is the correct statement?",
    options: [
      "The thickness is below the ~4–5 mm threshold, but postmenopausal bleeding still requires investigation of its cause",
      "The endometrium is thin, so endometrial cancer is excluded",
      "The 11 mm asymptomatic threshold applies",
      "Thickness cannot be assessed after menopause",
    ],
    correct: 0,
    explain:
      "A thin endometrium is reassuring for endometrial cancer but does not explain the bleeding. Postmenopausal bleeding has a differential that includes atrophy, polyp, hyperplasia and carcinoma, and the clinical pathway investigates the bleeding regardless of the thickness measurement.",
    rationale: [
      "Correct. Thin, reassuring for cancer, but the bleeding still needs a cause found.",
      "Wrong. The negative predictive value is high but not absolute, and the cause of bleeding still needs a diagnosis.",
      "Wrong. The 11 mm threshold is for the asymptomatic postmenopausal woman.",
      "Wrong. Endometrial thickness is measured routinely after menopause and is the point of the test.",
    ],
  },
  {
    topic: "gynae",
    q: "An asymptomatic 60-year-old has an endometrial thickness of 12 mm. What does this mean?",
    options: [
      "Above the ~11 mm asymptomatic threshold, so further assessment is warranted",
      "Normal; the bleeding threshold is what matters",
      "Diagnostic of endometrial carcinoma",
      "It cannot be interpreted without a biopsy",
    ],
    correct: 0,
    explain:
      "Different thresholds apply to the bleeding and asymptomatic postmenopausal endometrium — roughly 4–5 mm for bleeding and 11 mm for asymptomatic. Twelve millimetres exceeds the asymptomatic threshold and prompts assessment, but thickness alone is not a cancer diagnosis.",
    rationale: [
      "Correct. Above the asymptomatic threshold, warrants assessment.",
      "Wrong. The thresholds are context-specific, and this is the asymptomatic context.",
      "Wrong. Thickness is a screening signal, never a tissue diagnosis.",
      "Wrong. It can be interpreted against the threshold; the biopsy decides histology, which is a different question.",
    ],
  },
  {
    topic: "gynae",
    q: "A 31-year-old has a 4 cm unilocular anechoic cyst with a smooth wall and posterior enhancement. Which IOTA Simple Rules classification applies?",
    options: [
      "Benign — a unilocular cyst is a B-feature and no M-features are present",
      "Malignant, because any cyst over 3 cm needs surgery",
      "Inconclusive, because size is over 5 cm",
      "Indeterminate; simple cysts cannot be classified",
    ],
    correct: 0,
    explain:
      "A unilocular cyst is a B-feature. With no M-features present, Simple Rules classifies the mass as benign. Size alone is not an M-feature; the size criteria that matter in Simple Rules are the 100 mm limits within specific feature definitions.",
    rationale: [
      "Correct. B-feature without M-features equals benign.",
      "Wrong. Size alone is not a malignant criterion in Simple Rules, and 4 cm is small.",
      "Wrong. The inconclusive category arises when both or neither feature type is present.",
      "Wrong. Simple cysts are the easiest mass to classify.",
    ],
  },
  {
    topic: "gynae",
    q: "What makes an IOTA Simple Rules assessment inconclusive?",
    options: [
      "Both B-features and M-features present, or neither present",
      "Any mass over 10 cm",
      "The presence of ascites alone",
      "A postmenopausal patient",
    ],
    correct: 0,
    explain:
      "Simple Rules assigns benign if only B-features are present, malignant if only M-features, and inconclusive if both types or neither type are present. Inconclusive masses are the ones that need expert ultrasound or a validated model.",
    rationale: [
      "Correct. Both or neither means inconclusive.",
      "Wrong. Size contributes to specific features but does not by itself make the assessment inconclusive.",
      "Wrong. Ascites is an M-feature, which would point toward malignant rather than inconclusive unless B-features coexist.",
      "Wrong. Menopausal status does not change the classification rule itself.",
    ],
  },
  {
    topic: "gynae",
    q: "Which of these is an IOTA M-feature?",
    options: [
      "Irregular solid tumour",
      "Unilocular cyst",
      "Acoustic shadows",
      "No blood flow on Doppler",
    ],
    correct: 0,
    explain:
      "The five M-features are irregular solid tumour, ascites, at least four papillary structures, an irregular multilocular solid tumour of 100 mm or more, and very strong blood flow (colour score 4). The other options are B-features.",
    rationale: [
      "Correct. An irregular solid tumour is an M-feature.",
      "Wrong. A unilocular cyst is a B-feature.",
      "Wrong. Acoustic shadows are a B-feature.",
      "Wrong. Absent flow, colour score 1, is a B-feature.",
    ],
  },
  {
    topic: "gynae",
    q: "A colour score of 4 on an adnexal mass indicates:",
    options: [
      "Very strong blood flow, which is an M-feature",
      "No flow, which is a B-feature",
      "Moderate flow, which is neutral",
      "Artefactual flow requiring repeat",
    ],
    correct: 0,
    explain:
      "The IOTA colour score runs 1 to 4: 1 is no flow, 4 is very strong flow. Scores 1 and 4 are the ones that appear in Simple Rules, as B5 and M5 respectively.",
    rationale: [
      "Correct. Score 4 is very strong flow, an M-feature.",
      "Wrong. No flow is score 1.",
      "Wrong. The scale has four points and score 4 is the extreme.",
      "Wrong. It is a graded observation, not an artefact category.",
    ],
  },
  {
    topic: "gynae",
    q: "RMI is calculated as:",
    options: [
      "U × M × CA-125, with a referral cut-off around 200",
      "U + M + CA-125",
      "CA-125 ÷ volume",
      "U × CA-125 only",
    ],
    correct: 0,
    explain:
      "The Risk of Malignancy Index multiplies the ultrasound score (U, 0–3 depending on features), the menopausal score (M, 1 or 3) and the serum CA-125 level, with about 200 as the conventional referral threshold.",
    rationale: [
      "Correct. A product, with a cut-off around 200.",
      "Wrong. It is multiplicative, not additive.",
      "Wrong. That is not a defined index.",
      "Wrong. The menopausal score is part of the formula.",
    ],
  },
  {
    topic: "gynae",
    q: "A postmenopausal ovary containing a 2 cm simple cyst. Which statement is correct?",
    options: [
      "Simple cysts can occur after menopause and are usually benign, but require follow-up because the malignant risk is not zero",
      "Any cyst after menopause is malignant until proven otherwise",
      "Postmenopausal cysts never need follow-up",
      "The PCOM criteria apply",
    ],
    correct: 0,
    explain:
      "Small simple cysts are found in a proportion of postmenopausal women and are usually benign. Guidance generally accepts small unilocular cysts with follow-up, but the presence of any solid component changes the assessment entirely. PCOM criteria do not apply after menopause.",
    rationale: [
      "Correct. Usually benign, but followed because risk is not zero.",
      "Wrong. That would subject many women to unnecessary surgery.",
      "Wrong. Follow-up is the usual recommendation for a newly detected cyst.",
      "Wrong. PCOM thresholds are for reproductive-age ovaries.",
    ],
  },
  {
    topic: "gynae",
    q: "Why does this app withhold the PCOM call when a dominant follicle or corpus luteum is present in the ovary?",
    options: [
      "Rotterdam and the 2023 guideline exclude an ovary with a dominant follicle or corpus luteum from the follicle count",
      "Because the volume cannot be measured",
      "Because a corpus luteum is always malignant",
      "Because PCOM cannot be assessed at all on ultrasound",
    ],
    correct: 0,
    explain:
      "The antral follicle count for PCOM is defined on ovaries without a dominant follicle or corpus luteum, because those structures displace the small follicles and make the count unrepresentative. Counting anyway produces a false positive.",
    rationale: [
      "Correct. The guideline excludes that ovary from the count.",
      "Wrong. Volume is measurable; it is the count that becomes unrepresentative.",
      "Wrong. A corpus luteum is a normal physiological structure.",
      "Wrong. PCOM is defined by ultrasound criteria.",
    ],
  },
  {
    topic: "gynae",
    q: "A 17-year-old has a multifollicular ovarian appearance on ultrasound. What is the appropriate interpretation?",
    options: [
      "Describe the morphology; PCOM criteria should not be applied under 20 years",
      "Diagnose polycystic ovary syndrome",
      "Apply the adult FNPO threshold of 20",
      "This is always pathological in adolescence",
    ],
    correct: 0,
    explain:
      "Multifollicular ovaries are common in adolescence and reflect the normal maturation of the hypothalamic-pituitary-ovarian axis. The International PCOS Guideline 2023 advises against applying PCOM criteria under 20 years, and PCOS is not an ultrasound diagnosis in any case.",
    rationale: [
      "Correct. Describe, do not apply adult thresholds.",
      "Wrong. PCOS is a clinical diagnosis requiring the Rotterdam combination, not an ultrasound appearance.",
      "Wrong. Adult thresholds do not apply in this age group.",
      "Wrong. Multifollicular appearance is a normal variant in adolescence.",
    ],
  },
  {
    topic: "gynae",
    q: "What is the Rotterdam 2003 ultrasound criterion for PCOM?",
    options: [
      "Twelve or more follicles of 2–9 mm in either ovary, and/or ovarian volume over 10 mL",
      "Twenty or more follicles of any size",
      "Ovarian volume over 5 mL",
      "A single follicle over 10 mm",
    ],
    correct: 0,
    explain:
      "Rotterdam defines PCOM as 12 or more follicles of 2–9 mm in either ovary and/or an ovarian volume greater than 10 mL. Newer technology led to the AE-PCOS 2014 suggestion of 25 or more per ovary with modern transducers, and the 2023 guideline uses 20 or more with 8 MHz or better.",
    rationale: [
      "Correct. The Rotterdam threshold.",
      "Wrong. That is closer to the modern consensus threshold, not Rotterdam.",
      "Wrong. The volume threshold is 10 mL.",
      "Wrong. A dominant follicle excludes the ovary from the count.",
    ],
  },
  {
    topic: "gynae",
    q: "An ovarian volume is calculated as 0.523 × L × W × H. An ovary measures 4.0 × 2.6 × 2.5 cm. What is the volume?",
    options: [
      "About 13.6 mL",
      "About 26 mL",
      "About 6.8 mL",
      "About 3.4 mL",
    ],
    correct: 0,
    explain:
      "0.523 × 4.0 × 2.6 × 2.5 = 13.6 mL. The 0.523 coefficient is one sixth of pi, the volume of an ellipsoid, and the same coefficient is used for the bladder and prostate so that the app is internally consistent.",
    rationale: [
      "Correct. 0.523 × 4.0 × 2.6 × 2.5 = 13.6 mL.",
      "Wrong. That would omit the ellipsoid coefficient.",
      "Wrong. Dividing by two halves the answer.",
      "Wrong. Dividing by four quarters the answer.",
    ],
  },
  {
    topic: "gynae",
    q: "What distinguishes a haemorrhagic cyst from an endometrioma on ultrasound?",
    options: [
      "A reticular 'cobweb' pattern of fine septations with a lacy appearance favours a haemorrhagic cyst; ground-glass homogeneous echoes favour an endometrioma",
      "Both always show ground-glass echoes",
      "Endometriomas are always anechoic",
      "They cannot be distinguished",
    ],
    correct: 0,
    explain:
      "A haemorrhagic cyst typically shows a reticular, lacy internal pattern that may resolve on follow-up. An endometrioma shows homogeneous low-level (ground-glass) echoes and does not change within a cycle. The IOTA benign descriptor for an endometrioma is a unilocular cyst with ground-glass echogenicity under 10 cm in a premenopausal woman.",
    rationale: [
      "Correct. Reticular versus ground-glass.",
      "Wrong. Ground-glass is characteristic of an endometrioma, not of haemorrhage.",
      "Wrong. Endometriomas are filled with low-level echoes, not anechoic.",
      "Wrong. The distinction is made on the internal echo pattern and on follow-up behaviour.",
    ],
  },
  {
    topic: "gynae",
    q: "A 45-year-old has an adnexal mass with a solid component measuring 4 mm. Which statement is correct?",
    options: [
      "It counts as a solid component for classification, since the threshold is 3 mm",
      "It does not count, because solid components must exceed 10 mm",
      "It makes the mass malignant",
      "Solid components are irrelevant to IOTA",
    ],
    correct: 0,
    explain:
      "The IOTA 2026 consensus defines a solid component as solid tissue with at least one diameter of 3 mm or more; anything smaller is not counted as a solid component. It is a definitional threshold, not a malignancy threshold.",
    rationale: [
      "Correct. Three millimetres is the definitional cut-off.",
      "Wrong. Ten millimetres is not the threshold.",
      "Wrong. The presence of a solid component changes the classification but does not itself make the mass malignant.",
      "Wrong. Solid components are central to the classification.",
    ],
  },
  {
    topic: "gynae",
    q: "Why does this app refuse a single postmenopausal ovarian volume cut-off?",
    options: [
      "The literature does not agree on one number, and visibility of a discrete structure matters more than a volume threshold",
      "Postmenopausal ovaries cannot be measured",
      "The volume formula does not apply after menopause",
      "All postmenopausal ovaries are 6 mL",
    ],
    correct: 0,
    explain:
      "There is no consensus postmenopausal volume threshold analogous to the reproductive-age 10 mL figure. What matters clinically is whether a discrete ovarian structure or mass is visible at all, which is why the app reports the volume descriptively and explains the limitation.",
    rationale: [
      "Correct. No agreed number, and visibility matters more.",
      "Wrong. They can be measured, though they are often small and hard to see.",
      "Wrong. The ellipsoid formula still applies.",
      "Wrong. Volumes vary widely.",
    ],
  },
  {
    topic: "gynae",
    q: "Which finding on a transabdominal scan should make you doubt a transvaginal-based endometrial measurement?",
    options: [
      "A thickened, well-visualised endometrium on TA in a patient with postmenopausal bleeding",
      "A thin endometrium on TA",
      "A retroverted uterus",
      "A full bladder",
    ],
    correct: 0,
    explain:
      "The 4–5 mm bleeding threshold and the 11 mm asymptomatic threshold are transvaginal criteria. Transabdominal assessment is not equivalent for measuring a thin endometrium, and a TA measurement that seems reassuring in a bleeding patient should be repeated transvaginally.",
    rationale: [
      "Correct. TA measurement is not equivalent to TV for these thresholds.",
      "Wrong. A thin TA measurement may also be unreliable, but the dangerous error is a false reassurance in a bleeding patient.",
      "Wrong. Version is not relevant to the measurement's validity.",
      "Wrong. A full bladder is the standard prerequisite for TA scanning.",
    ],
  },
  {
    topic: "gynae",
    q: "A 29-year-old with a 3-day history of pelvic pain has an adnexal mass with a thick wall, internal debris, and a moderate vascular rim. What is the most important next consideration?",
    options: [
      "A tubo-ovarian abscess or endometrioma with acute complication, correlated with inflammatory markers and clinical findings",
      "A simple cyst",
      "A fibroid",
      "Normal ovary",
    ],
    correct: 0,
    explain:
      "A thick-walled mass with internal debris in a symptomatic patient raises a tubo-ovarian abscess in a sexually active woman and a complicated endometrioma; the ultrasound cannot separate them alone and clinical correlation is required.",
    rationale: [
      "Correct. TOA or complicated endometrioma, needing clinical correlation.",
      "Wrong. A simple cyst is anechoic with a thin wall.",
      "Wrong. A fibroid is typically solid with whorled appearance and arises from the uterus.",
      "Wrong. The appearances are abnormal.",
    ],
  },
  {
    topic: "gynae",
    q: "What is the significance of a 'ground glass' appearance in a unilocular cyst in a premenopausal woman?",
    options: [
      "It is an IOTA benign descriptor suggesting an endometrioma",
      "It is an M-feature suggesting malignancy",
      "It indicates a dermoid",
      "It indicates a haemorrhagic cyst",
    ],
    correct: 0,
    explain:
      "The IOTA benign descriptors include a unilocular cyst with ground-glass echogenicity under 10 cm in a premenopausal woman, presumed to be an endometrioma. A dermoid has mixed echogenicity with shadowing; a haemorrhagic cyst has a reticular pattern.",
    rationale: [
      "Correct. A benign descriptor for endometrioma.",
      "Wrong. It is a benign descriptor, not an M-feature.",
      "Wrong. Dermoids show mixed echogenicity with acoustic shadowing.",
      "Wrong. Haemorrhage shows a reticular, lacy pattern.",
    ],
  },
  {
    topic: "gynae",
    q: "A patient has two prior caesareans and a placenta lying over the internal os with lacunae and a loss of the clear zone. What is the diagnosis and why does it matter?",
    options: [
      "Placenta accreta spectrum is likely, which changes delivery planning to a specialist centre",
      "Placenta praevia only, with no further implication",
      "A normal variant",
      "Vasa praevia",
    ],
    correct: 0,
    explain:
      "Placenta praevia with prior caesareans and the classic signs of accreta — lacunae, loss of the retroplacental clear zone, bladder involvement — carries a high risk of accreta spectrum. The finding changes where and how the delivery is planned, which is the clinically important consequence.",
    rationale: [
      "Correct. Accreta spectrum, requiring specialist delivery planning.",
      "Wrong. Praevia is present but the additional features are the point of the question.",
      "Wrong. These are not normal appearances.",
      "Wrong. Vasa praevia concerns fetal vessels over the os, not placental invasion.",
    ],
  },
  {
    topic: "gynae",
    q: "Which statement about a dermoid cyst on ultrasound is correct?",
    options: [
      "It may contain hyperechoic material with acoustic shadowing and can mimic a bowel gas pattern",
      "It is always anechoic",
      "It is an M-feature",
      "It cannot be diagnosed by ultrasound",
    ],
    correct: 0,
    explain:
      "A mature cystic teratoma contains fat, hair and calcification, producing mixed echogenicity with shadowing. The IOTA benign descriptor is a unilocular cyst with mixed echogenicity and shadowing under 10 cm in a premenopausal woman.",
    rationale: [
      "Correct. Mixed echogenicity with shadowing.",
      "Wrong. It is not a simple cyst.",
      "Wrong. It is a benign descriptor.",
      "Wrong. It has a characteristic ultrasound appearance.",
    ],
  },
  {
    topic: "gynae",
    q: "A woman with a unilocular cyst of 12 cm with smooth walls and anechoic fluid. Which IOTA benign descriptor applies?",
    options: [
      "None — the benign descriptors for a unilocular cyst require a diameter under 10 cm, so the mass needs further assessment",
      "BD3 applies regardless of size",
      "It is automatically malignant",
      "It is a simple cyst and needs no follow-up",
    ],
    correct: 0,
    explain:
      "The IOTA benign descriptors for unilocular cysts specify a largest diameter under 10 cm. A 12 cm unilocular cyst falls outside that descriptor and therefore requires assessment by another route, even though the morphology is simple.",
    rationale: [
      "Correct. The 10 cm limit is part of the descriptor.",
      "Wrong. BD3 has the size limit built in.",
      "Wrong. Morphology does not suggest malignancy, but the descriptor cannot be applied.",
      "Wrong. The size takes it outside the benign descriptor pathway.",
    ],
  },
  {
    topic: "gynae",
    q: "Which statement about ovarian torsion on Doppler is correct?",
    options: [
      "Normal Doppler flow does not exclude torsion, because the ovary has a dual blood supply",
      "Absent flow is required to diagnose torsion",
      "Torsion always shows increased arterial flow",
      "Doppler is the only diagnostic modality",
    ],
    correct: 0,
    explain:
      "The ovary receives blood from both the ovarian and uterine arteries, so arterial flow may persist in a torted ovary. The diagnosis is primarily clinical and morphological — an enlarged, oedematous ovary with peripheral follicles and a twisted pedicle — with Doppler as an adjunct.",
    rationale: [
      "Correct. Dual supply means flow can persist.",
      "Wrong. Requiring absent flow would miss many torsions.",
      "Wrong. Torsion usually reduces or alters flow rather than increasing it.",
      "Wrong. Clinical assessment and morphology are central.",
    ],
  },
  {
    topic: "gynae",
    q: "A 44-year-old with a 14-day history of irregular bleeding has a 9 mm endometrium and a 3 cm intramural fibroid. What is the correct reading?",
    options: [
      "The thickness alone does not explain the bleeding, which still needs a cause found",
      "A 9 mm endometrium excludes endometrial pathology at this age",
      "The fibroid is the cause, and no further assessment is needed",
      "The premenopausal no-call rule applies, so no comment should be made",
    ],
    correct: 0,
    explain:
      "In a premenopausal woman with abnormal bleeding the endometrium cannot be cleared by a single thickness measurement; the threshold logic that governs the postmenopausal bleeding pathway does not transfer. The report describes the thickness and the fibroid and the clinical pathway investigates the bleeding.",
    rationale: [
      "Correct. A thickness measurement does not make the cause of abnormal bleeding disappear.",
      "Wrong. No premenopausal threshold carries that negative predictive value.",
      "Wrong. A fibroid may coexist with, and does not exclude, endometrial pathology.",
      "Wrong. The no-call rule is for the unstated phase; this patient has abnormal bleeding, which is a finding in its own right.",
    ],
  },
  {
    topic: "gynae",
    q: "A 26-year-old has a 5 cm cyst with a reticular internal pattern and no solid component, day 9 of her cycle. What is the appropriate plan?",
    options: [
      "Describe it as a probable haemorrhagic cyst and re-scan in a later cycle",
      "Refer urgently for oophorectomy",
      "Diagnose an endometrioma",
      "Apply the postmenopausal cyst pathway",
    ],
    correct: 0,
    explain:
      "A reticular, lacy pattern without solid tissue is the classic appearance of a haemorrhagic functional cyst, which resolves over one or two cycles. Follow-up in a later cycle confirms resolution and avoids surgery on a physiological structure.",
    rationale: [
      "Correct. Probable haemorrhagic cyst, with a repeat scan in a later cycle.",
      "Wrong. Urgent surgery on a probable functional cyst is not indicated.",
      "Wrong. An endometrioma shows homogeneous ground-glass echoes, not a reticular pattern.",
      "Wrong. Menopausal pathways do not apply to a 26-year-old.",
    ],
  },
  {
    topic: "gynae",
    q: "A 34-year-old has a 7 cm unilocular cyst with homogeneous ground-glass contents, a smooth wall and no solid component. Which IOTA benign descriptor fits?",
    options: [
      "A unilocular cyst with ground-glass echogenicity under 10 cm, presumed endometrioma",
      "A unilocular cyst with mixed echogenicity and shadowing",
      "An irregular multilocular solid tumour",
      "No benign descriptor; ground glass is an M-feature",
    ],
    correct: 0,
    explain:
      "The IOTA benign descriptors include a unilocular cyst with ground-glass echogenicity under 10 cm in a premenopausal woman, which corresponds to an endometrioma. Mixed echogenicity with shadowing describes a dermoid; ground glass is not an M-feature.",
    rationale: [
      "Correct. BD1 applies: unilocular, ground glass, under 10 cm, premenopausal.",
      "Wrong. That describes a dermoid, not an endometrioma.",
      "Wrong. The mass is unilocular and has no solid component.",
      "Wrong. Ground glass is a benign descriptor, not an M-feature.",
    ],
  },
  {
    topic: "gynae",
    q: "A 52-year-old with a 4 cm solid adnexal mass, ascites and a CA-125 of 210. What is the correct use of the RMI?",
    options: [
      "It triages referral urgency; it does not replace expert ultrasound or histological diagnosis",
      "It diagnoses ovarian cancer when above 200",
      "It excludes malignancy when below 200",
      "It should not be used after menopause",
    ],
    correct: 0,
    explain:
      "The RMI combines the ultrasound score, menopausal status and CA-125, with about 200 as the conventional referral threshold. It is a triage tool for onward referral, and calcium-125 alone is raised by many benign conditions.",
    rationale: [
      "Correct. Triage for referral, not a diagnosis.",
      "Wrong. No index score diagnoses cancer; tissue does.",
      "Wrong. A low score lowers suspicion but does not exclude malignancy.",
      "Wrong. The menopausal score is part of the index precisely because it is used after menopause.",
    ],
  },
  {
    topic: "gynae",
    q: "A 30-year-old has a 30 mm ovarian volume and 22 follicles of 3–8 mm per ovary in one plane, with irregular cycles and clinical hyperandrogenism. What is the correct statement?",
    options: [
      "The morphology supports PCOM, and the clinical and biochemical features are what make the syndrome",
      "The ultrasound alone diagnoses polycystic ovary syndrome",
      "The volume excludes PCOM because it is under 30 mL",
      "PCOM cannot be assessed at this age",
    ],
    correct: 0,
    explain:
      "Rotterdam requires two of oligo-anovulation, clinical or biochemical hyperandrogenism, and PCOM, with other causes excluded. Ultrasound can establish the polycystic morphology but never the syndrome by itself.",
    rationale: [
      "Correct. PCOM on imaging plus clinical features, with other causes excluded, is how the syndrome is reached.",
      "Wrong. Ultrasound is one of three Rotterdam components.",
      "Wrong. The volume criterion is over 10 mL, and the follicle count alone already meets PCOM.",
      "Wrong. PCOM is assessed in reproductive-age women; the under-20 caution concerns adolescents.",
    ],
  },
  {
    topic: "gynae",
    q: "A 62-year-old with postmenopausal bleeding has a 4 mm endometrium and a 2 cm simple ovarian cyst. What should the report say?",
    options: [
      "Both findings are described, and the bleeding is not explained by the thin endometrium",
      "The thin endometrium rules out endometrial cancer, so no further action",
      "The cyst is the cause of the bleeding",
      "Neither finding needs mention because both are small",
    ],
    correct: 0,
    explain:
      "A thin endometrium is reassuring for endometrial carcinoma but does not account for postmenopausal bleeding, which still requires clinical investigation. The ovarian cyst is a separate finding and is described and followed on its own criteria.",
    rationale: [
      "Correct. Describe both and say the thin endometrium does not explain the bleeding.",
      "Wrong. The negative predictive value is high but not absolute, and the bleeding needs a cause.",
      "Wrong. A simple ovarian cyst does not cause uterine bleeding.",
      "Wrong. Both findings are reportable, and the bleeding needs a cause found.",
    ],
  },
  {
    topic: "gynae",
    q: "A 22-year-old has an 8 cm multilocular cyst with three thin septa, no solid component, and colour score 2. Which IOTA term applies?",
    options: [
      "A multilocular cyst, which is a benign feature in the absence of M-features",
      "An irregular multilocular solid tumour",
      "An M-feature because of the septa",
      "Inconclusive simply because it has septa",
    ],
    correct: 0,
    explain:
      "Simple Rules treats a multilocular cyst as a benign feature. The M-feature that concerns septation is an irregular multilocular solid tumour of 100 mm or more, which requires solid tissue and a size over the threshold.",
    rationale: [
      "Correct. Multilocular without solid tissue is a B-feature.",
      "Wrong. That requires solid tissue and a size of at least 100 mm.",
      "Wrong. Thin septa are part of benign multilocular morphology.",
      "Wrong. Inconclusive requires both feature types or neither.",
    ],
  },
  {
    topic: "gynae",
    q: "A 38-year-old with acute pelvic pain has a 6 cm ovary with peripheral follicles, no internal flow on Doppler and a twisted pedicle. What is the correct statement?",
    options: [
      "The morphology and the twisted pedicle support torsion, and surgery is urgent",
      "Absent flow proves torsion, so no other finding is needed",
      "Normal Doppler flow would exclude torsion",
      "The peripheral follicles indicate a dermoid",
    ],
    correct: 0,
    explain:
      "Torsion is diagnosed on the combination of an enlarged oedematous ovary with peripheral follicles, a twisted vascular pedicle and clinical findings. Doppler is an adjunct: normal flow does not exclude torsion because of the ovary's dual blood supply.",
    rationale: [
      "Correct. The combination supports torsion and needs urgent surgical assessment.",
      "Wrong. No single Doppler finding proves torsion.",
      "Wrong. Dual supply means flow can persist in a torted ovary.",
      "Wrong. Peripheral follicles reflect oedema, not dermoid contents.",
    ],
  },
  {
    topic: "gynae",
    q: "A 47-year-old has a 12 cm multilocular mass with two papillary projections of 5 mm. Which statement about papillations is correct?",
    options: [
      "Each papillation is measured in height, and four or more is an M-feature",
      "Any papillation is an M-feature regardless of number",
      "Papillations under 10 mm do not count at all",
      "Papillations are a benign feature",
    ],
    correct: 0,
    explain:
      "IOTA counts papillations and measures their height, with a threshold of about 3 mm for a structure to count as a papillation; four or more is an M-feature. Two at 5 mm therefore count individually but do not reach the malignant-feature threshold on number.",
    rationale: [
      "Correct. Height is measured and four or more is the M-feature.",
      "Wrong. The number matters, and one to three is not that M-feature.",
      "Wrong. About 3 mm is the height threshold, so 5 mm papillations count.",
      "Wrong. Papillations are not a benign feature.",
    ],
  },
  {
    topic: "gynae",
    q: "A 55-year-old has an ovarian mass with a solid component of 2 mm. What does IOTA 2026 say?",
    options: [
      "It is not counted as a solid component, because the threshold is 3 mm",
      "It is counted, and it makes the mass malignant",
      "Any solid tissue counts regardless of size",
      "Solid components are assessed only by MRI",
    ],
    correct: 0,
    explain:
      "The 2026 consensus defines a solid component as solid tissue with at least one diameter of 3 mm or more; tissue below that is not counted. It is a definitional cut-off for classification, not a statement about malignancy.",
    rationale: [
      "Correct. Under 3 mm it does not meet the definition.",
      "Wrong. The size threshold excludes it, and a solid component does not equal malignancy.",
      "Wrong. The 3 mm minimum exists precisely to stop tiny excrescences changing the classification.",
      "Wrong. The assessment is made on ultrasound.",
    ],
  },
  {
    topic: "gynae",
    q: "A 41-year-old has a 9 cm unilocular cyst with a smooth wall, anechoic fluid and colour score 1. What does Simple Rules give, and what is the next step?",
    options: [
      "Benign, so follow-up or discharge by local protocol rather than surgery",
      "Malignant, so urgent referral",
      "Inconclusive, so expert ultrasound",
      "Benign, so no record of the finding is needed",
    ],
    correct: 0,
    explain:
      "A unilocular cyst with anechoic contents, a smooth wall and no flow meets the benign descriptor criteria. The management is local-protocol follow-up or discharge; the finding is still reported and recorded.",
    rationale: [
      "Correct. Benign by Simple Rules, with follow-up by protocol.",
      "Wrong. No M-feature is present.",
      "Wrong. Inconclusive requires both or neither feature type present.",
      "Wrong. A finding is always reported, even when it is benign.",
    ],
  },
  {
    topic: "gynae",
    q: "A 29-year-old has a 3 cm simple cyst and a serum CA-125 of 58. How should the CA-125 be used?",
    options: [
      "It is non-specific in a premenopausal woman and does not override reassuring morphology",
      "It converts the cyst to suspicious and requires surgery",
      "A value above 35 always means malignancy",
      "It should replace the ultrasound assessment",
    ],
    correct: 0,
    explain:
      "CA-125 rises with endometriosis, fibroids, menstruation, pregnancy and infection, so a mildly raised value in a premenopausal woman with a simple cyst does not change the morphological assessment. It is interpreted with the ultrasound, never instead of it.",
    rationale: [
      "Correct. Non-specific in this group, and morphology leads.",
      "Wrong. A simple cyst with a mildly raised marker does not warrant surgery on that basis.",
      "Wrong. 35 is a reference limit, not a diagnostic threshold.",
      "Wrong. Morphology is the primary assessment.",
    ],
  },
  {
    topic: "gynae",
    q: "A 34-year-old has a 5 cm mass with a reticular pattern, a fluid level and no flow. What is the most likely diagnosis, and why does the fluid level matter?",
    options: [
      "A haemorrhagic cyst, where settling blood products create the level",
      "An endometrioma, where levels indicate malignancy",
      "A dermoid, where levels indicate fat",
      "A normal follicle, where levels indicate ovulation",
    ],
    correct: 0,
    explain:
      "A fluid-fluid level in a haemorrhagic cyst represents layering of blood products of different ages. It is a feature of haemorrhage, not of endometrioma or dermoid, and it resolves as the cyst involutes.",
    rationale: [
      "Correct. Settling blood products create the level in a haemorrhagic cyst.",
      "Wrong. Endometriomas show uniform ground-glass echoes without a level.",
      "Wrong. Fat in a dermoid produces echogenicity with shadowing, not a fluid level.",
      "Wrong. A follicle does not contain layered blood.",
    ],
  },
  {
    topic: "gynae",
    q: "A 24-year-old with a BMI of 31 and irregular periods has 30 follicles per ovary and an ovarian volume of 14 mL. What is the appropriate statement?",
    options: [
      "The imaging meets PCOM criteria, but the diagnosis requires the Rotterdam combination and exclusion of other causes",
      "The imaging diagnoses PCOS",
      "Obesity excludes PCOS",
      "The follicle count is too high to be PCOM",
    ],
    correct: 0,
    explain:
      "Twenty or more follicles per ovary with modern transducers, or a volume over 10 mL, establishes PCOM. PCOS needs two Rotterdam features with other causes excluded, so the imaging is one part of a clinical diagnosis.",
    rationale: [
      "Correct. PCOM is present; the syndrome requires the clinical combination.",
      "Wrong. Imaging alone cannot make the diagnosis.",
      "Wrong. Obesity is a common association, not an exclusion.",
      "Wrong. A high count is what PCOM describes.",
    ],
  },
  {
    topic: "gynae",
    q: "A 39-year-old has a 6 cm multilocular cyst with a 12 mm solid nodule showing internal flow. What does Simple Rules give?",
    options: [
      "An M-feature is present with no B-feature, so the mass is classified as malignant",
      "Both feature types are present, so the assessment is inconclusive",
      "The mass is benign because it is under 10 cm",
      "The nodule must exceed 20 mm to count",
    ],
    correct: 0,
    explain:
      "An irregular solid tumour is an M-feature, and with no B-feature present Simple Rules classifies the mass as malignant. That classification drives referral; it is not a histological diagnosis.",
    rationale: [
      "Correct. M-feature without B-features gives the malignant classification.",
      "Wrong. Inconclusive requires both types or neither, and no B-feature is described.",
      "Wrong. Size does not make an M-feature benign.",
      "Wrong. The 3 mm threshold applies to defining solid tissue, not 20 mm.",
    ],
  },
  {
    topic: "gynae",
    q: "A 68-year-old has a 3 cm complex adnexal mass. Which statement about age and the IOTA descriptors is correct?",
    options: [
      "The benign descriptors are defined for premenopausal women, so a postmenopausal mass is assessed more cautiously",
      "The descriptors apply identically at every age",
      "Age is not part of any assessment",
      "Postmenopausal masses cannot be assessed with Simple Rules at all",
    ],
    correct: 0,
    explain:
      "The benign descriptors specify premenopausal status where relevant — a ground-glass cyst under 10 cm is presumed an endometrioma in a premenopausal woman, which is not the interpretation after menopause. Simple Rules can still be applied, but the descriptors are read in context.",
    rationale: [
      "Correct. Premenopausal status is part of the descriptor, so the reading changes after menopause.",
      "Wrong. The descriptors name menopausal status where it matters.",
      "Wrong. Menopausal status is one of the three components of the RMI.",
      "Wrong. Simple Rules can be applied; it is the descriptors that need care.",
    ],
  },
  {
    topic: "gynae",
    q: "An 18-year-old has a 7 cm simple cyst and a 3-month history of irregular cycles. What is the correct management?",
    options: [
      "Most likely a functional cyst; follow it up, with the cycle history assessed separately",
      "Immediate surgery because of the size",
      "Diagnose PCOS on the cyst alone",
      "Ignore it, since adolescents cannot have ovarian pathology",
    ],
    correct: 0,
    explain:
      "Functional cysts are common in adolescence and usually resolve. The size warrants follow-up rather than immediate surgery, and irregular cycles in adolescence need their own assessment rather than being folded into an ultrasound diagnosis.",
    rationale: [
      "Correct. Functional cyst with follow-up, and the cycle history assessed on its own terms.",
      "Wrong. Size alone does not indicate surgery for a simple cyst.",
      "Wrong. A cyst is not a Rotterdam criterion.",
      "Wrong. Adolescents can have ovarian pathology, which is why follow-up matters.",
    ],
  },
  {
    topic: "gynae",
    q: "A 33-year-old has an ovary measuring 2.5 × 1.8 × 1.5 cm with three follicles. What does this indicate?",
    options: [
      "A volume of about 3.5 mL with a low antral count, suggesting reduced reserve for her age",
      "A volume of about 10 mL, which is normal",
      "A volume of about 7 mL, which is normal",
      "An ovary that cannot be assessed",
    ],
    correct: 0,
    explain:
      "0.523 × 2.5 × 1.8 × 1.5 = 3.5 mL. A count of three antral follicles and a volume of that size are low for a 33-year-old, so the finding supports reduced reserve, which is confirmed with AMH and the clinical picture rather than the scan alone.",
    rationale: [
      "Correct. About 3.5 mL with a low count.",
      "Wrong. The ellipsoid calculation gives 3.5 mL, not 10 mL.",
      "Wrong. The calculation gives 3.5 mL, not 7 mL.",
      "Wrong. Ovarian volume is a standard measurement.",
    ],
  },
  {
    topic: "gynae",
    q: "A 45-year-old has a 5 cm mass with a smooth wall, no septa, and homogeneous low-level echoes that do not change over two cycles. What is the most likely diagnosis?",
    options: [
      "An endometrioma, which persists unchanged between cycles",
      "A haemorrhagic cyst, which resolves between cycles",
      "A dermoid, which shows mixed echogenicity with shadowing",
      "A simple cyst, which would be anechoic",
    ],
    correct: 0,
    explain:
      "Homogeneous ground-glass echoes that persist unchanged across cycles are characteristic of an endometrioma. A haemorrhagic cyst changes or resolves, and a simple cyst is anechoic.",
    rationale: [
      "Correct. Persistent ground-glass echoes across cycles indicate an endometrioma.",
      "Wrong. Haemorrhagic cysts evolve and usually resolve.",
      "Wrong. A dermoid has mixed echogenicity with shadowing.",
      "Wrong. A simple cyst contains anechoic fluid.",
    ],
  },
  {
    topic: "gynae",
    q: "A 57-year-old with postmenopausal bleeding has an endometrium of 12 mm on transvaginal scan. What does the measurement change?",
    options: [
      "It raises the suspicion and supports sampling, but the bleeding already required investigation",
      "It excludes endometrial cancer because the patient is over 55",
      "It makes the bleeding irrelevant",
      "It should be repeated only after a year",
    ],
    correct: 0,
    explain:
      "Thickness above the bleeding threshold adds weight to the suspicion of endometrial pathology and supports tissue sampling. The bleeding itself already required investigation, so the measurement refines the pathway rather than creating it.",
    rationale: [
      "Correct. It raises suspicion and supports sampling; the bleeding already needed a cause found.",
      "Wrong. Advanced age increases, not decreases, the concern.",
      "Wrong. The bleeding is the presenting problem.",
      "Wrong. Delay risks missing a cancer.",
    ],
  },
  {
    topic: "gynae",
    q: "A 48-year-old has a 6 cm mass with a solid component, ascites and a colour score of 4. Which Simple Rules conclusion follows?",
    options: [
      "M-features are present, so the mass is classified as malignant and referred",
      "The mass is benign because it is under 10 cm",
      "The assessment is inconclusive because two M-features are present",
      "The mass is a haemorrhagic cyst",
    ],
    correct: 0,
    explain:
      "A solid component with ascites and very strong blood flow are all M-features. With M-features present and no B-feature described, Simple Rules classifies the mass as malignant, which drives referral for expert assessment.",
    rationale: [
      "Correct. M-features without B-features gives the malignant classification.",
      "Wrong. Size does not convert an M-feature into a benign finding.",
      "Wrong. Several M-features still give the malignant classification.",
      "Wrong. The features described are not those of a haemorrhagic cyst.",
    ],
  },
  {
    topic: "gynae",
    q: "A 34-year-old has a 3 cm cyst with a single thin septum and no solid component. How is this classified, and what does the septum change?",
    options: [
      "It moves the lesion out of the simple-cyst category, but thin septation alone is not an M-feature",
      "It makes the cyst malignant",
      "It makes no difference at all",
      "It excludes the cyst from any classification system",
    ],
    correct: 0,
    explain:
      "Thin septation makes the lesion multilocular rather than simple. In Simple Rules a multilocular cyst is a benign feature, and the M-feature that involves septation also requires solid tissue and a size over 100 mm.",
    rationale: [
      "Correct. The septum changes the descriptor, but thin septa are not an M-feature.",
      "Wrong. Thin septa are part of benign multilocular morphology.",
      "Wrong. The descriptor changes and the follow-up may change with it.",
      "Wrong. It remains classifiable.",
    ],
  },
  {
    topic: "gynae",
    q: "A 39-year-old with known endometriosis has a 4 cm cyst with homogeneous low-level echoes. What is the appropriate approach?",
    options: [
      "Describe it as consistent with an endometrioma and follow it, with symptoms guiding management",
      "Refer urgently for suspected malignancy",
      "Drain it and discharge",
      "Ignore it because the diagnosis is already known",
    ],
    correct: 0,
    explain:
      "An endometrioma in a woman with known endometriosis is a known entity, and management is driven by symptoms, size and fertility plans. Urgent cancer referral is not indicated by homogeneous ground-glass contents alone.",
    rationale: [
      "Correct. Describe and follow, with symptoms guiding treatment.",
      "Wrong. The morphology is that of a benign endometrioma.",
      "Wrong. Drainage alone has a high recurrence rate and is not the standard.",
      "Wrong. It is still described and monitored.",
    ],
  },
  {
    topic: "gynae",
    q: "A 61-year-old has a 3 cm ovarian mass, an ultrasound score of 3 and a CA-125 of 45. What does the RMI give, and what does it mean?",
    options: [
      "About 405, above the usual referral threshold, which indicates onward referral",
      "About 48, below the threshold",
      "About 135, below the threshold",
      "It cannot be calculated without histology",
    ],
    correct: 0,
    explain:
      "RMI is U × M × CA-125, with M = 3 after menopause, so 3 × 3 × 45 = 405. That is well above the conventional 200 threshold, which supports referral to a specialist centre.",
    rationale: [
      "Correct. 405, above the threshold, so refer.",
      "Wrong. That would omit the menopausal score.",
      "Wrong. That would use M = 1 despite menopause.",
      "Wrong. The index is calculated from the three inputs.",
    ],
  },
  {
    topic: "gynae",
    q: "A 27-year-old has a 9 cm anechoic cyst with a thin wall and no septa, growing 1 cm over six months. What is the appropriate step?",
    options: [
      "Discuss the growth and the size, since sustained growth in a simple cyst is a reason to reassess the plan",
      "Continue annual follow-up without discussion",
      "Ignore the growth because the morphology is simple",
      "Assume malignancy immediately",
    ],
    correct: 0,
    explain:
      "Simple morphology is reassuring, but a cyst that continues to grow is a changed observation and merits discussion, possibly with surgical assessment. Growth is a finding in its own right, separate from the morphology.",
    rationale: [
      "Correct. Growth is a reason to reassess, even with simple morphology.",
      "Wrong. Growth changes the follow-up plan.",
      "Wrong. Growth is a finding, not noise.",
      "Wrong. Growth alone does not establish malignancy.",
    ],
  },
  {
    topic: "gynae",
    q: "A 36-year-old has a 2 cm ovarian cyst and a history of breast cancer. How does the history change the assessment?",
    options: [
      "It raises the pre-test probability of a metastasis and lowers the threshold for specialist assessment",
      "It makes no difference because the cyst is simple",
      "It excludes a primary ovarian cancer",
      "It requires immediate oophorectomy",
    ],
    correct: 0,
    explain:
      "A history of breast cancer raises the possibility of an ovarian metastasis, which can have deceptive morphology. The scan is interpreted in that context, and specialist assessment is sought earlier than the morphology alone would suggest.",
    rationale: [
      "Correct. Higher pre-test probability and a lower threshold for specialist input.",
      "Wrong. The history changes the probability even for a simple-appearing lesion.",
      "Wrong. A history of one cancer does not exclude another.",
      "Wrong. Surgery follows assessment, not the history alone.",
    ],
  },
  {
    topic: "gynae",
    q: "A 44-year-old has an ovarian volume of 22 mL and 9 follicles. What does the combination suggest?",
    options: [
      "An enlarged volume without a high follicle count, so the volume needs explaining rather than being read as PCOM",
      "PCOM, because the volume exceeds 10 mL",
      "A normal ovary for her age",
      "Ovarian torsion",
    ],
    correct: 0,
    explain:
      "PCOM is defined by follicle number and/or volume, but a large volume with few follicles suggests something else — a cyst, a mass or oedema — rather than polycystic morphology. The volume need not be explained by follicles.",
    rationale: [
      "Correct. An enlarged volume with a low count needs an explanation.",
      "Wrong. The follicle count does not support PCOM, so the volume needs another cause.",
      "Wrong. 22 mL is well above the usual upper limit.",
      "Wrong. Torsion is an acute presentation.",
    ],
  },
  {
    topic: "gynae",
    q: "A 52-year-old has a 4 cm mass with a solid component and a normal CA-125. What does the normal marker do to the assessment?",
    options: [
      "It lowers the RMI but does not override the morphology, which still needs expert assessment",
      "It excludes malignancy",
      "It makes the mass benign",
      "It means the mass does not need imaging follow-up",
    ],
    correct: 0,
    explain:
      "CA-125 can be normal in early ovarian cancer and in some histological types, so a normal value does not neutralise a suspicious solid component. Morphology remains the primary input.",
    rationale: [
      "Correct. The marker lowers the index but the morphology still needs expert input.",
      "Wrong. A normal CA-125 does not exclude ovarian cancer.",
      "Wrong. Morphology, not the marker, decides the classification.",
      "Wrong. A solid component requires assessment.",
    ],
  },
  {
    topic: "gynae",
    q: "A 30-year-old has a 5 cm mass with a reticular pattern and a positive pregnancy test. What is the priority?",
    options: [
      "Exclude an ectopic pregnancy and characterise the adnexal mass with the pregnancy in mind",
      "Assume it is a haemorrhagic cyst and discharge",
      "Arrange elective cystectomy",
      "Treat as an endometrioma",
    ],
    correct: 0,
    explain:
      "A positive pregnancy test changes the entire differential: an adnexal mass could be a corpus luteum, an ectopic pregnancy or a coexisting lesion. The priority is to locate the pregnancy and exclude an ectopic before treating the mass.",
    rationale: [
      "Correct. Exclude an ectopic pregnancy first.",
      "Wrong. A positive test makes discharge unsafe.",
      "Wrong. Elective surgery is not the first step.",
      "Wrong. The pregnancy changes the interpretation.",
    ],
  },
  {
    topic: "gynae",
    q: "A 47-year-old has a 5 cm multilocular cyst with thick septa and no solid component. What does Simple Rules say?",
    options: [
      "Irregular multilocular solid tumours require solid tissue, so thick septa alone do not make an M-feature",
      "Any septation is an M-feature",
      "The mass is malignant because it is multilocular",
      "The mass cannot be classified",
    ],
    correct: 0,
    explain:
      "The M-feature that concerns loculation is an irregular multilocular solid tumour of 100 mm or more, so both solid tissue and size are required. Thick septa alone do not meet it, though they may influence expert assessment.",
    rationale: [
      "Correct. Solid tissue and the size threshold are both part of that M-feature.",
      "Wrong. Thin and thick septation alike are not M-features on their own.",
      "Wrong. Multilocular alone is a benign feature.",
      "Wrong. The mass can be classified with Simple Rules.",
    ],
  },
  {
    topic: "gynae",
    q: "A 33-year-old has an ovary of 12 mL with 21 follicles and regular ovulatory cycles with no hyperandrogenism. What is the correct statement?",
    options: [
      "The morphology meets PCOM criteria, but without the other Rotterdam features this is not PCOS",
      "The diagnosis is PCOS",
      "The morphology excludes PCOM because the cycles are regular",
      "The count is too low for PCOM",
    ],
    correct: 0,
    explain:
      "PCOM is a morphological finding that can occur without the syndrome. PCOS requires two of the three Rotterdam features with other causes excluded, so regular ovulatory cycles and no hyperandrogenism do not support the diagnosis.",
    rationale: [
      "Correct. PCOM morphology without the syndrome.",
      "Wrong. One Rotterdam feature is not enough.",
      "Wrong. Cycle regularity does not change the morphological definition.",
      "Wrong. 21 follicles meets the modern threshold.",
    ],
  },
];
