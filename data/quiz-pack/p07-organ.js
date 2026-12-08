/* Advanced pack 07 — Organ size, vessels, thyroid, prostate, bladder and the
   measurement conventions behind them. */
module.exports = [
  {
    topic: "organ",
    q: "A thyroid lobe measures 5.5 × 2.4 × 2.0 cm. An adult reference upper limit for lobe length is about 5 cm. What should the report say?",
    options: [
      "The lobe is enlarged in length; total thyroid volume should be calculated and the finding described against the reference range",
      "The thyroid is normal",
      "The measurement indicates a malignancy",
      "Length is irrelevant in thyroid assessment",
    ],
    correct: 0,
    explain:
      "A lobe length above the reference upper limit is an abnormal finding and should be described, with a volume calculation (0.479 or 0.523 × L × W × H per lobe) to support the description. Size alone does not indicate malignancy.",
    rationale: [
      "Correct. Enlarged; describe with a volume calculation.",
      "Wrong. The length exceeds the reference.",
      "Wrong. Size is not a malignancy criterion.",
      "Wrong. Length is one of the three dimensions used.",
    ],
  },
  {
    topic: "organ",
    q: "A thyroid nodule is solid, hypoechoic, taller-than-wide, with microcalcifications and irregular margins. What is the appropriate framing?",
    options: [
      "Several suspicious features are present; a validated risk system should be applied and FNA considered on size criteria",
      "Benign, because it is a single nodule",
      "Malignant, and surgery is required on the ultrasound alone",
      "It needs no further assessment",
    ],
    correct: 0,
    explain:
      "These are all high-risk ultrasound features. The correct action is to apply a validated stratification system, such as ACR TI-RADS, which combines the features and the nodule size to give a biopsy threshold. Ultrasound suggests risk; histology makes the diagnosis.",
    rationale: [
      "Correct. Apply a validated risk system and use size criteria for FNA.",
      "Wrong. Solitary nodules can be malignant.",
      "Wrong. Ultrasound cannot make the histological diagnosis.",
      "Wrong. These features mandate assessment.",
    ],
  },
  {
    topic: "organ",
    q: "A thyroid nodule is reported as 1.8 cm, solid, hypoechoic, wider-than-tall, with smooth margins and no echogenic foci. Under ACR TI-RADS, how is its category reached?",
    options: [
      "Points are added for composition, echogenicity, shape, margin and echogenic foci, and the total gives the category",
      "It is scored on its maximum diameter alone",
      "The most suspicious single feature decides the category by itself",
      "The 2017 chart has been replaced, so the points no longer apply",
    ],
    correct: 0,
    explain:
      "ACR TI-RADS assigns points across five feature categories and sums them into TR1 to TR5, with size-based thresholds for FNA and follow-up. The chart itself has not been officially revised, so the points and size thresholds remain those published in 2017.",
    rationale: [
      "Correct. Composition, echogenicity, shape, margin and echogenic foci each add points, and the sum selects TR1–TR5.",
      "Wrong. Size sets the biopsy or follow-up threshold inside a category; it does not create the category.",
      "Wrong. No single feature is decisive — the system adds points across five of them.",
      "Wrong. The ACR chart has not been officially revised, so the 2017 points and size thresholds still apply.",
    ],
  },
  {
    topic: "organ",
    q: "A prostate measures 5.0 × 4.5 × 4.0 cm. What is the estimated volume?",
    options: [
      "About 47 mL",
      "About 90 mL",
      "About 23 mL",
      "About 12 mL",
    ],
    correct: 0,
    explain:
      "0.523 × 5.0 × 4.5 × 4.0 = 47.1 mL. The same ellipsoid coefficient used for the bladder and ovary gives an internally consistent estimate across the app.",
    rationale: [
      "Correct. About 47 mL.",
      "Wrong. That would double the coefficient.",
      "Wrong. That halves the result.",
      "Wrong. That quarters the result.",
    ],
  },
  {
    topic: "organ",
    q: "A post-void bladder residual of 250 mL in a man with obstructive symptoms. What does this indicate?",
    options: [
      "Significant incomplete emptying, which needs urological assessment rather than an ultrasound diagnosis",
      "A normal finding",
      "A bladder tumour",
      "Certainty of bladder outlet obstruction",
    ],
    correct: 0,
    explain:
      "A post-void residual of this size indicates significant incomplete emptying. It supports a urological assessment but does not by itself distinguish obstruction from a detrusor problem.",
    rationale: [
      "Correct. Significant retention needing urological assessment.",
      "Wrong. A normal residual is much smaller.",
      "Wrong. A tumour is a focal wall lesion, not a volume finding.",
      "Wrong. The cause needs urodynamic or clinical assessment.",
    ],
  },
  {
    topic: "organ",
    q: "A gallbladder wall measures 4 mm with pericholecystic fluid. What is the appropriate interpretation?",
    options: [
      "Wall thickening with pericholecystic fluid is a sign of cholecystitis, but it is non-specific and must be correlated with symptoms and the other signs",
      "It is a normal finding",
      "It confirms a gallstone in the common bile duct",
      "It indicates a gallbladder polyp",
    ],
    correct: 0,
    explain:
      "A wall over 3 mm is thickened, and pericholecystic fluid adds to the suspicion of cholecystitis, but thickening also occurs with heart failure, hepatitis and hypoalbuminaemia. The finding is part of a constellation, not a stand-alone diagnosis.",
    rationale: [
      "Correct. Suggestive but non-specific.",
      "Wrong. The wall is thickened.",
      "Wrong. That requires duct dilatation or a visible stone.",
      "Wrong. A polyp is a luminal mass.",
    ],
  },
  {
    topic: "organ",
    q: "Which measurement convention applies to the common bile duct?",
    options: [
      "Measure inner-to-inner at the porta hepatis, with about 6 mm as the usual upper limit and allowance for age and prior cholecystectomy",
      "Measure outer-to-outer with an upper limit of 3 mm",
      "Measure at the ampulla only",
      "Any visible duct is abnormal",
    ],
    correct: 0,
    explain:
      "The duct is measured inner-to-inner near the porta hepatis. The upper limit is conventionally about 6 mm, with an allowance of roughly 1 mm per decade of age and a further allowance after cholecystectomy.",
    rationale: [
      "Correct. Inner-to-inner, about 6 mm.",
      "Wrong. Outer-to-outer overestimates and 3 mm is too strict.",
      "Wrong. The porta hepatis is the standard site.",
      "Wrong. A duct up to about 6 mm is normal.",
    ],
  },
  {
    topic: "organ",
    q: "A kidney measures 12.5 cm in a tall adult. What is the appropriate statement?",
    options: [
      "It is at or just above the usual 11–12 cm upper limit; renal length should be interpreted with body habitus and the contralateral kidney",
      "It is definitely abnormal",
      "It is definitely normal",
      "Renal length cannot be measured",
    ],
    correct: 0,
    explain:
      "Renal length varies with body size; 12.5 cm is at the upper end of the usual range. Comparison with the other kidney and with the patient's habitus is what makes the measurement interpretable.",
    rationale: [
      "Correct. At the upper limit, interpret with habitus and the other kidney.",
      "Wrong. A single value without context cannot be called abnormal.",
      "Wrong. It is at the upper edge of the reference range.",
      "Wrong. It is measured routinely in the long axis.",
    ],
  },
  {
    topic: "organ",
    q: "Which is the correct definition of the resistive index?",
    options: [
      "(Peak systolic velocity − end-diastolic velocity) ÷ peak systolic velocity",
      "Peak systolic velocity ÷ end-diastolic velocity",
      "End-diastolic velocity ÷ peak systolic velocity",
      "Systolic velocity minus diastolic velocity",
    ],
    correct: 0,
    explain:
      "RI is the difference between peak systolic and end-diastolic velocity divided by peak systolic velocity. It ranges from 0 to 1 and is used in renal and other vascular assessments.",
    rationale: [
      "Correct. The standard formula.",
      "Wrong. That is the systolic-diastolic ratio.",
      "Wrong. That is the inverse of the ratio component.",
      "Wrong. The difference must be normalised.",
    ],
  },
  {
    topic: "organ",
    q: "A renal artery RI of 0.85 in a patient with suspected renal artery stenosis. What does the value suggest?",
    options: [
      "An elevated RI, which can reflect parenchymal disease and is itself a predictor of poorer response to revascularisation",
      "A normal RI",
      "A definite renal artery stenosis",
      "An artefact",
    ],
    correct: 0,
    explain:
      "A renal RI above about 0.80 is elevated and is associated with parenchymal disease. It is also used to predict a poorer response to revascularisation, but it does not diagnose stenosis, which requires direct visualisation of the artery.",
    rationale: [
      "Correct. Elevated RI implying parenchymal disease.",
      "Wrong. Normal is roughly 0.55–0.70.",
      "Wrong. Stenosis is diagnosed by direct imaging of the artery.",
      "Wrong. It is a reproducible measurement when technique is correct.",
    ],
  },
  {
    topic: "organ",
    q: "A liver measures 19 cm in the mid-clavicular line. What is the appropriate conclusion?",
    options: [
      "Hepatomegaly, since the usual upper limit is about 15–16 cm, with the caveat that the measurement plane must be standardised",
      "Normal liver size",
      "Certainty of cirrhosis",
      "A measurement that cannot be interpreted",
    ],
    correct: 0,
    explain:
      "A craniocaudal liver span over about 15–16 cm in the mid-clavicular line indicates hepatomegaly, provided the measurement is taken in a consistent plane. Size does not establish the cause; echotexture and contour do that.",
    rationale: [
      "Correct. Hepatomegaly, with a technique caveat.",
      "Wrong. It exceeds the usual limit.",
      "Wrong. Cirrhosis is a morphological and clinical diagnosis.",
      "Wrong. It is interpretable against the reference range.",
    ],
  },
  {
    topic: "organ",
    q: "A spleen measures 15 cm in length. What does this mean?",
    options: [
      "Splenomegaly, since the usual upper limit is about 12–13 cm",
      "Normal spleen size",
      "Certainty of portal hypertension",
      "An uninterpretable measurement",
    ],
    correct: 0,
    explain:
      "Splenic length over about 12–13 cm is enlarged. As with the liver, size indicates splenomegaly but not its cause, which comes from the clinical context and other findings.",
    rationale: [
      "Correct. Splenomegaly.",
      "Wrong. It exceeds the usual limit.",
      "Wrong. Portal hypertension is one cause among many.",
      "Wrong. The measurement is interpretable.",
    ],
  },
  {
    topic: "organ",
    q: "What does an increased echogenicity of the liver with posterior attenuation suggest?",
    options: [
      "Hepatic steatosis, with the degree roughly proportional to the attenuation",
      "Cirrhosis",
      "A normal liver",
      "Portal vein thrombosis",
    ],
    correct: 0,
    explain:
      "Increased hepatic echogenicity with deep attenuation is the classic appearance of fatty infiltration. It is a pattern recognition, and it correlates with the degree of steatosis, though it cannot grade fibrosis.",
    rationale: [
      "Correct. Hepatic steatosis.",
      "Wrong. Cirrhosis shows surface nodularity and volume redistribution.",
      "Wrong. The echotexture is abnormal.",
      "Wrong. Thrombosis is a luminal finding in the portal vein.",
    ],
  },
  {
    topic: "organ",
    q: "A bladder volume calculation uses 0.523 × L × W × H. Why is the same coefficient used for the prostate and ovary?",
    options: [
      "All three are approximated as ellipsoids, so one coefficient keeps the app internally consistent",
      "Because they are all spherical",
      "Because the coefficient is arbitrary",
      "Because the bladder is the reference organ",
    ],
    correct: 0,
    explain:
      "The 0.523 coefficient is one sixth of pi, the volume of an ellipsoid. Applying it consistently means the reported volumes across organs are comparable and the reasoning is transparent.",
    rationale: [
      "Correct. They are all approximated as ellipsoids.",
      "Wrong. They are ellipsoids, not spheres.",
      "Wrong. It is a geometric constant.",
      "Wrong. No organ is the reference.",
    ],
  },
  {
    topic: "organ",
    q: "A 3 mm gallstone is seen in the gallbladder neck with a normal wall. What does the finding mean?",
    options: [
      "A gallstone is present; it is a finding, and symptoms determine management rather than the stone size alone",
      "It confirms acute cholecystitis",
      "It requires urgent surgery",
      "It is not a gallstone",
    ],
    correct: 0,
    explain:
      "Gallstones are common and often asymptomatic. The ultrasound finding is the stone; whether it needs treatment depends on symptoms and complications, not on size alone.",
    rationale: [
      "Correct. A stone, with management driven by symptoms.",
      "Wrong. Cholecystitis needs wall thickening, fluid and clinical signs.",
      "Wrong. Asymptomatic stones are not an emergency.",
      "Wrong. It has the characteristic appearance.",
    ],
  },
  {
    topic: "organ",
    q: "Which feature most strongly suggests a benign thyroid nodule?",
    options: [
      "A spongiform composition, which is almost entirely cystic spaces",
      "Taller-than-wide shape",
      "Microcalcifications",
      "Irregular margins",
    ],
    correct: 0,
    explain:
      "Spongiform nodules carry a very low risk and are assigned the lowest ACR TI-RADS category. Taller-than-wide shape, microcalcifications and irregular margins are all suspicious features.",
    rationale: [
      "Correct. Spongiform composition is benign.",
      "Wrong. That is a suspicious shape feature.",
      "Wrong. That is a suspicious feature.",
      "Wrong. That is a suspicious margin feature.",
    ],
  },
  {
    topic: "organ",
    q: "A simple renal cyst measures 3 cm with a thin wall, no septa and posterior enhancement. What is the Bosniak classification?",
    options: [
      "Bosniak I, which needs no follow-up",
      "Bosniak IIF, which needs follow-up",
      "Bosniak III, which needs surgery",
      "Bosniak IV, which is malignant",
    ],
    correct: 0,
    explain:
      "Bosniak I is a simple cyst with a hairline wall, water-density contents and no enhancement — benign, with no follow-up needed. Category IIF is for minimally complicated cysts needing follow-up.",
    rationale: [
      "Correct. Bosniak I, no follow-up.",
      "Wrong. IIF requires some complexity, such as fine septa or minimal enhancement.",
      "Wrong. III requires thickened enhancing walls or septa.",
      "Wrong. IV requires enhancing solid nodularity.",
    ],
  },
  {
    topic: "organ",
    q: "Why should a renal cyst with a single hairline septum be classified separately from a simple cyst in a Bosniak framework?",
    options: [
      "A septum introduces a small but non-zero risk, so the category changes and follow-up may be indicated",
      "Septation makes the cyst malignant",
      "Septation has no significance",
      "Septation means the cyst is not renal in origin",
    ],
    correct: 0,
    explain:
      "Bosniak II includes a cyst with a few hairline septa, which is benign but followed in some protocols; the presence of septation is what moves a lesion out of category I. The classification is a risk gradient, not a binary benign/malignant switch.",
    rationale: [
      "Correct. Small non-zero risk; classification and follow-up change.",
      "Wrong. It does not make it malignant.",
      "Wrong. The distinction exists precisely because it matters.",
      "Wrong. The lesion is still renal.",
    ],
  },
  {
    topic: "organ",
    q: "An abdominal aortic aneurysm measures 4.0 cm. What is the appropriate statement?",
    options: [
      "An aneurysm below the usual 5.0–5.5 cm intervention threshold is monitored with serial ultrasound",
      "Immediate surgery is required",
      "No follow-up is needed",
      "It is a normal aorta",
    ],
    correct: 0,
    explain:
      "A 4.0 cm infrarenal aorta meets the definition of an aneurysm but is below the size at which intervention is usually considered. Serial surveillance is the standard of care, with the interval shortening as the diameter grows.",
    rationale: [
      "Correct. Surveillance, below the intervention threshold.",
      "Wrong. Intervention is not indicated at this size.",
      "Wrong. Aneurysms need surveillance.",
      "Wrong. Over 3 cm is aneurysmal.",
    ],
  },
  {
    topic: "organ",
    q: "Which measurement should be used to report an abdominal aortic aneurysm?",
    options: [
      "The maximum outer-to-outer anteroposterior diameter on a true transverse plane",
      "The inner lumen diameter only",
      "The length",
      "The AP diameter on a longitudinal plane",
    ],
    correct: 0,
    explain:
      "Aortic diameter is reported outer-to-outer, perpendicular to the vessel axis, on a true transverse plane. Inner-lumen measurement underestimates the true size, and longitudinal images are prone to oblique error.",
    rationale: [
      "Correct. Outer-to-outer on a true transverse plane.",
      "Wrong. That measures the lumen, not the aneurysm.",
      "Wrong. Length is not the risk measurement.",
      "Wrong. The transverse plane is required.",
    ],
  },
  {
    topic: "organ",
    q: "A 62-year-old man has a prostate of 60 mL and a post-void residual of 180 mL. What do these numbers mean together?",
    options: [
      "Enlargement with significant incomplete emptying, which needs urological assessment",
      "A normal prostate with normal emptying",
      "Certainty of bladder outlet obstruction",
      "An indication for immediate catheterisation in every case",
    ],
    correct: 0,
    explain:
      "A 60 mL prostate is enlarged, and a 180 mL residual indicates significant incomplete emptying. Together they prompt urological assessment, but the cause — obstruction versus detrusor underactivity — needs clinical and urodynamic evaluation.",
    rationale: [
      "Correct. Enlargement with significant retention, needing urology.",
      "Wrong. Both values are outside normal limits.",
      "Wrong. The cause is not established by these measurements.",
      "Wrong. Immediate catheterisation depends on the clinical state, not the number alone.",
    ],
  },
  {
    topic: "organ",
    q: "A thyroid lobe measures 6.0 × 2.8 × 2.2 cm with a homogeneous echotexture and no nodules. What is the correct statement?",
    options: [
      "An enlarged lobe, which should be described with a volume calculation and correlated with symptoms",
      "A normal lobe",
      "A nodule, because the lobe is large",
      "A malignancy until proven otherwise",
    ],
    correct: 0,
    explain:
      "A lobe length of 6 cm exceeds the usual upper limit of about 5 cm, so the gland is enlarged. Nodules are focal lesions, not a consequence of size, and enlargement alone is not a malignancy criterion.",
    rationale: [
      "Correct. Enlarged, described with a volume and correlated clinically.",
      "Wrong. The length exceeds the reference range.",
      "Wrong. No focal lesion is described.",
      "Wrong. Enlargement alone does not indicate malignancy.",
    ],
  },
  {
    topic: "organ",
    q: "An 8 mm common bile duct in a 70-year-old with no prior cholecystectomy and no jaundice. What is the reasonable reading?",
    options: [
      "Mildly prominent for age, which may be within the age-related range and should be correlated with the clinical picture",
      "Definitely obstructed and needing urgent ERCP",
      "Normal at any age",
      "A sign of a pancreatic mass",
    ],
    correct: 0,
    explain:
      "The bile duct upper limit rises with age, by roughly 1 mm per decade over 60, so 8 mm in a 70-year-old may be within the expected range. Correlation with liver enzymes and symptoms decides whether further imaging is needed.",
    rationale: [
      "Correct. Mildly prominent for age, needing clinical correlation.",
      "Wrong. No obstruction is demonstrated, and there is no jaundice.",
      "Wrong. There is an upper limit, which varies with age.",
      "Wrong. The duct measurement alone does not indicate a mass.",
    ],
  },
  {
    topic: "organ",
    q: "A kidney measures 9.0 cm in a 40-year-old with a normal contralateral kidney of 11.5 cm. What is the appropriate statement?",
    options: [
      "The small kidney needs assessment for a cause of atrophy or scarring, given the side-to-side difference",
      "Both kidneys are normal",
      "The small kidney is a normal variant and needs no comment",
      "A difference in size means the larger kidney is diseased",
    ],
    correct: 0,
    explain:
      "A side-to-side difference of more than about 1.5–2 cm, or a kidney below the expected range, warrants assessment for reflux, obstruction, infection or renovascular disease. A single small kidney with a normal contralateral organ is not simply a variant.",
    rationale: [
      "Correct. The discrepancy warrants looking for a cause.",
      "Wrong. The 2.5 cm difference is outside normal variation.",
      "Wrong. A difference of that size is reportable.",
      "Wrong. The smaller kidney is the abnormal one in this pattern.",
    ],
  },
  {
    topic: "organ",
    q: "A liver measures 14 cm with a coarse echotexture, a nodular surface and a dilated portal vein. What is the appropriate conclusion?",
    options: [
      "The size is normal but the morphology suggests chronic liver disease, which needs clinical and biochemical correlation",
      "A normal liver, because the size is normal",
      "Hepatomegaly",
      "Hepatic steatosis",
    ],
    correct: 0,
    explain:
      "A normal liver span does not exclude cirrhosis, and in fact a cirrhotic liver may be small. Surface nodularity, coarse echotexture and portal hypertension signs are the morphological findings that matter.",
    rationale: [
      "Correct. Normal size with abnormal morphology suggests chronic disease.",
      "Wrong. Size is only one of the observations.",
      "Wrong. 14 cm is within the usual range.",
      "Wrong. Steatosis gives increased echogenicity with attenuation, not nodularity.",
    ],
  },
  {
    topic: "organ",
    q: "A 55-year-old has a 2.2 cm simple renal cyst. What is the Bosniak category and the follow-up?",
    options: [
      "Bosniak I, with no follow-up needed",
      "Bosniak IIF, with six-monthly follow-up",
      "Bosniak III, with surgical referral",
      "Bosniak IV, with urgent nephrectomy",
    ],
    correct: 0,
    explain:
      "A simple cyst with a hairline wall, water-density contents and no septa, calcification or enhancement is Bosniak I, and no follow-up is required. The higher categories require complexity or enhancement.",
    rationale: [
      "Correct. Bosniak I needs no follow-up.",
      "Wrong. IIF requires some complexity such as fine septa or minimal enhancement.",
      "Wrong. III requires thickened enhancing walls or septa.",
      "Wrong. IV requires enhancing solid nodularity.",
    ],
  },
  {
    topic: "organ",
    q: "A 68-year-old has a 5.4 cm infrarenal aortic aneurysm. What is the correct statement?",
    options: [
      "It is at the size where intervention is usually considered, so urgent vascular referral is appropriate",
      "It is too small to matter",
      "It is normal for age",
      "It should be followed in five years",
    ],
    correct: 0,
    explain:
      "The usual threshold for considering elective repair is 5.0–5.5 cm, and rupture risk rises with diameter. A 5.4 cm aneurysm needs urgent vascular assessment rather than a long surveillance interval.",
    rationale: [
      "Correct. At the intervention threshold, so refer urgently.",
      "Wrong. It is at the size where repair is considered.",
      "Wrong. Over 3 cm is aneurysmal at any age.",
      "Wrong. Surveillance intervals shorten as the diameter grows, and this is at the threshold.",
    ],
  },
  {
    topic: "organ",
    q: "A gallbladder shows a 5 mm wall, pericholecystic fluid and a positive sonographic Murphy sign. What is the appropriate conclusion?",
    options: [
      "Findings are consistent with acute cholecystitis, and surgical assessment is needed",
      "A normal gallbladder",
      "An asymptomatic polyp",
      "A common bile duct stone, without further evidence",
    ],
    correct: 0,
    explain:
      "Wall thickening, pericholecystic fluid and a positive sonographic Murphy sign together are the classic triad of acute cholecystitis. The individual signs are non-specific, but together with the clinical picture they drive surgical assessment.",
    rationale: [
      "Correct. Consistent with acute cholecystitis.",
      "Wrong. The wall is thickened and there is fluid.",
      "Wrong. A polyp is a luminal mass.",
      "Wrong. A duct stone is not demonstrated by these findings.",
    ],
  },
  {
    topic: "organ",
    q: "An 11 cm spleen is found incidentally in a 28-year-old with a normal blood count. What is the correct statement?",
    options: [
      "A normal size, needing no follow-up on its own",
      "Splenomegaly requiring haematology referral",
      "Certainty of portal hypertension",
      "An uninterpretable measurement",
    ],
    correct: 0,
    explain:
      "The upper limit of splenic length is about 12–13 cm, so 11 cm is within the normal range. An incidental normal measurement with a normal blood count needs no follow-up.",
    rationale: [
      "Correct. Within the normal range.",
      "Wrong. The measurement is normal.",
      "Wrong. Portal hypertension shows other signs.",
      "Wrong. Splenic length is interpretable against a reference range.",
    ],
  },
  {
    topic: "organ",
    q: "A 45-year-old has a solid thyroid nodule of 2.1 cm, hypoechoic, with smooth margins and no echogenic foci. Which statement about size and biopsy is correct?",
    options: [
      "Size matters within the category: the same features in a 1 cm nodule would not meet the biopsy threshold",
      "Size is irrelevant to the decision",
      "Any nodule over 1 cm needs biopsy regardless of features",
      "A solid hypoechoic nodule never needs biopsy",
    ],
    correct: 0,
    explain:
      "ACR TI-RADS assigns points to features and then applies size thresholds for that category. A moderately suspicious nodule may need biopsy at 1.5 cm or more but not below, which is why both the points and the size are reported.",
    rationale: [
      "Correct. The category sets a size threshold for biopsy.",
      "Wrong. Size is part of the decision rule.",
      "Wrong. A 1 cm nodule with benign features would not meet the threshold.",
      "Wrong. Suspicious nodules do meet biopsy criteria at the right size.",
    ],
  },
];
