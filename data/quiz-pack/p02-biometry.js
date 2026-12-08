/* Advanced pack 02 — Biometry, estimated fetal weight and growth. */
module.exports = [
  {
    topic: "biometry",
    q: "At 32 weeks BPD, HC, AC and FL are all measured. Which Hadlock equation does the app select, and why is that the right choice?",
    options: [
      "Hadlock IV, because it uses all four parameters and is the preferred combination when complete",
      "Hadlock I, because AC and FL carry most of the variance",
      "Hadlock II, because BPD and AC are the most reproducible",
      "Any equation; the difference between them is clinically negligible",
    ],
    correct: 0,
    explain:
      "Hadlock IV (BPD, HC, AC, FL) is the four-parameter equation and is used whenever all four are available. The three-parameter equations exist for the situation where a parameter cannot be obtained, not as alternatives of equal preference.",
    rationale: [
      "Correct. Use the most complete equation available; Hadlock IV with all four parameters.",
      "Wrong. Hadlock I is the AC + FL fallback for when the head cannot be measured, not the preferred equation when it can.",
      "Wrong. Hadlock II is BPD + AC + FL; it is the fallback when FL or HC is unobtainable, not a preference.",
      "Wrong. The equations differ in their coefficients and their performance in different weight ranges; choosing the right one is part of doing the measurement properly.",
    ],
  },
  {
    topic: "biometry",
    q: "What is the approximate 95% confidence interval of an ultrasound EFW at term?",
    options: [
      "±5%",
      "±10–15%",
      "±2%",
      "±25–30%",
    ],
    correct: 1,
    explain:
      "EFW has a widely quoted accuracy of about ±10–15% at term, and the error is proportionally larger at the extremes of weight — which is precisely where the clinical decision matters most.",
    rationale: [
      "Wrong. ±5% overstates the accuracy; even the best biometry does not achieve it.",
      "Correct. Around ±10–15%, and worse at the extremes.",
      "Wrong. No ultrasound equation approaches ±2%.",
      "Wrong. ±25–30% is too pessimistic for term biometry and would make EFW useless.",
    ],
  },
  {
    topic: "biometry",
    q: "A 34-week fetus has an EFW on the 9th centile, normal UA Doppler and normal interval growth. What is the correct label?",
    options: [
      "Small for gestational age — a size descriptor, not an FGR diagnosis",
      "Fetal growth restriction, because the EFW is below the 10th centile",
      "Severe SGA, because any value below the 10th is severe",
      "Normal, because the 10th centile is a statistical artefact",
    ],
    correct: 0,
    explain:
      "SGA describes size; FGR describes a pathological process. A fetus on the 9th centile with normal Doppler and normal growth is constitutionally small until proven otherwise. FGR requires evidence of a process — abnormal Doppler, falling centiles, or a small fetus with other features.",
    rationale: [
      "Correct. SGA is the size label; the normal Doppler and growth argue against a pathological process.",
      "Wrong. The <10th centile alone defines SGA, not FGR; conflating them labels a healthy small baby as diseased.",
      "Wrong. Severe SGA is conventionally <3rd centile, not <10th.",
      "Wrong. The 10th centile is a defined population threshold, not an artefact, and it is the standard SGA cut-off.",
    ],
  },
  {
    topic: "biometry",
    q: "Which biometry parameter is most sensitive to growth failure but the least reliable for dating?",
    options: [
      "Abdominal circumference",
      "Biparietal diameter",
      "Head circumference",
      "Femur length",
    ],
    correct: 0,
    explain:
      "AC reflects hepatic glycogen and subcutaneous fat, so it is the first parameter to fall away in placental insufficiency and the single strongest contributor to EFW. That same sensitivity to the pregnancy makes it a poor dating parameter — a small AC may reflect the pregnancy rather than the dates.",
    rationale: [
      "Correct. Most sensitive to growth, least reliable for dating.",
      "Wrong. BPD is relatively spared in asymmetric FGR because the brain is preferentially perfused.",
      "Wrong. HC is likewise brain-sparing and is a good dating parameter.",
      "Wrong. FL is relatively spared and is a reasonable dating parameter.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus has a cephalic index of 69. Which BPD should be used in the dating equations, and why?",
    options: [
      "Shape-corrected BPD, because the CI is outside the normal 74–83 range",
      "Raw BPD, because correction is only for EFW",
      "OFD alone, because BPD is uninterpretable",
      "No head measurement; use AC only",
    ],
    correct: 0,
    explain:
      "A dolichocephalic head (CI below 74) biases raw BPD low and therefore overestimates gestational age. The Doubilet–Greenes corrected BPD substitutes into the dating equations. EFW equations still use the raw BPD.",
    rationale: [
      "Correct. cBPD replaces raw BPD for dating when the CI is abnormal.",
      "Wrong. The distinction is the opposite way round: correction applies to dating; EFW uses raw BPD.",
      "Wrong. OFD alone is not a dating parameter in these equations.",
      "Wrong. Discarding the head entirely loses information; correction is available.",
    ],
  },
  {
    topic: "biometry",
    q: "Cephalic index is calculated as:",
    options: [
      "BPD ÷ OFD × 100",
      "OFD ÷ BPD × 100",
      "HC ÷ AC × 100",
      "BPD ÷ HC × 100",
    ],
    correct: 0,
    explain:
      "CI = BPD/OFD × 100, with the normal range about 74–83. Below 74 is dolichocephaly; above 83 is brachycephaly.",
    rationale: [
      "Correct. BPD over OFD, as a percentage.",
      "Wrong. That is the reciprocal and gives values above 100 for a normal head.",
      "Wrong. HC/AC is a growth ratio, not the cephalic index.",
      "Wrong. That is not a defined index.",
    ],
  },
  {
    topic: "biometry",
    q: "A 28-week fetus has an FL/AC ratio of 0.14. What does this suggest?",
    options: [
      "The ratio is below the ~0.20 reference and raises concern for growth restriction or skeletal dysplasia",
      "The ratio is normal",
      "The ratio indicates macrosomia",
      "The ratio is meaningless without a BPD",
    ],
    correct: 0,
    explain:
      "FL/AC of about 0.20 ± 0.02 is the reference at most gestations. A ratio of 0.14 means the femur is short relative to the abdomen — a marker seen in FGR and in skeletal dysplasias, and one that should prompt a full anatomical review.",
    rationale: [
      "Correct. 0.14 is substantially below the reference.",
      "Wrong. Normal is about 0.20, not 0.14.",
      "Wrong. Macrosomia raises AC and would lower the ratio only by enlarging the abdomen, but a 0.14 at 28 weeks with normal biometry elsewhere points the other way.",
      "Wrong. The ratio is designed to be independent of gestational age and does not require a BPD.",
    ],
  },
  {
    topic: "biometry",
    q: "Why is EFW less accurate at the extremes of fetal weight?",
    options: [
      "The regression equations were derived in a population dominated by normal-weight fetuses, and soft-tissue assumptions break down",
      "Ultrasound machines cannot measure large fetuses",
      "AC cannot be measured above 35 cm",
      "The equations use gestational age instead of measurements",
    ],
    correct: 0,
    explain:
      "Hadlock-type equations are regressions fitted to a derivation population. At the extremes the model extrapolates beyond its data, and the assumption that AC reliably tracks subcutaneous fat fails in both macrosomia and severe FGR.",
    rationale: [
      "Correct. Extrapolation beyond the derivation range plus soft-tissue assumptions.",
      "Wrong. Machines measure large fetuses perfectly well; the limitation is the model.",
      "Wrong. AC above 35 cm is measurable; it is the equation that becomes less reliable.",
      "Wrong. The equations are measurement-based, not age-based.",
    ],
  },
  {
    topic: "biometry",
    q: "A term EFW of 4,200 g at the 70th centile. Which statement is correct?",
    options: [
      "This meets the ≥4,000 g definition of macrosomia but is not LGA if it remains below the 90th centile",
      "This is LGA because 4,200 g always exceeds the 90th centile",
      "This is neither macrosomia nor LGA",
      "This is Grade 3 macrosomia",
    ],
    correct: 0,
    explain:
      "Macrosomia is an absolute weight threshold (variously ≥4,000 g or ≥4,500 g); LGA is a centile threshold (>90th). The two can diverge, and a 70th-centile baby at 4,200 g is the classic dissociation.",
    rationale: [
      "Correct. The two definitions are independent and can disagree.",
      "Wrong. 4,200 g can be below the 90th centile for a population with high term weights.",
      "Wrong. It does meet the absolute macrosomia definition.",
      "Wrong. Grading of macrosomia is by weight bands, and 4,200 g is at the lower end.",
    ],
  },
  {
    topic: "biometry",
    q: "Serial biometry shows AC growth of 8 mm over 3 weeks at 30–33 weeks. How should this be interpreted?",
    options: [
      "Growth is slower than expected and warrants Doppler and closer surveillance",
      "Growth of 8 mm over 3 weeks is normal",
      "Growth cannot be assessed from AC alone",
      "This indicates macrosomia",
    ],
    correct: 0,
    explain:
      "Normal AC growth in the third trimester is roughly 10–14 mm per week. Eight millimetres over three weeks is far below that and is a growth-velocity red flag even if the centile has not yet fallen below 10.",
    rationale: [
      "Correct. This is a flat growth curve and needs Doppler assessment.",
      "Wrong. That would be about 2.7 mm/week, roughly a quarter of expected.",
      "Wrong. AC velocity is a recognised growth parameter and is more sensitive than a single centile.",
      "Wrong. Macrosomia is the opposite pattern.",
    ],
  },
  {
    topic: "biometry",
    q: "Which measurement plane is correct for the abdominal circumference?",
    options: [
      "A transverse section at the level of the stomach bubble and the umbilical vein–portal sinus, as circular as possible",
      "A transverse section at the level of the kidneys",
      "A coronal section through the spine",
      "Any transverse section below the heart",
    ],
    correct: 0,
    explain:
      "The standard AC plane is a true transverse section showing the stomach bubble and the portal sinus at the level where the umbilical vein enters the liver, with the section as circular as possible and the skin line included. The kidney level is lower and gives a falsely small AC.",
    rationale: [
      "Correct. The stomach bubble plus portal sinus is the defining landmark.",
      "Wrong. The kidney level is too low and systematically underestimates AC, which inflates the apparent severity of FGR.",
      "Wrong. AC is measured in transverse, not coronal.",
      "Wrong. 'Any' transverse section is not standard; the plane is defined by landmarks.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus is symmetrically small with HC, AC and FL all on the 2nd centile at 28 weeks. Which cause should be highest on the differential?",
    options: [
      "An early, global insult such as chromosomal abnormality, infection or early-onset placental insufficiency",
      "Late-onset placental insufficiency",
      "Macrosomia",
      "A dating error alone",
    ],
    correct: 0,
    explain:
      "Symmetric growth restriction reflects an insult acting early, during the period of cellular hyperplasia, and points to chromosomal, infectious or early placental causes. Asymmetric restriction, with a spared head, reflects late-onset insufficiency.",
    rationale: [
      "Correct. Symmetric early restriction suggests a global cause.",
      "Wrong. Late-onset insufficiency characteristically produces asymmetric restriction with brain sparing.",
      "Wrong. Macrosomia is the opposite.",
      "Wrong. While dating must always be checked, a dating error alone does not explain all three parameters being small together when the dates were confirmed early.",
    ],
  },
  {
    topic: "biometry",
    q: "Which is brain sparing on Doppler?",
    options: [
      "Low MCA-PI with normal or high UA-PI",
      "High MCA-PI with high UA-PI",
      "Absent end-diastolic flow in the umbilical artery with high MCA-PI",
      "High ductus venosus a-wave velocity",
    ],
    correct: 0,
    explain:
      "In fetal hypoxaemia the cerebral circulation vasodilates to protect the brain, lowering the MCA resistance index and PI. A falling MCA-PI relative to the umbilical circulation is the definition of brain sparing and is what the CPR quantifies.",
    rationale: [
      "Correct. Low MCA-PI is the vasodilatation of brain sparing.",
      "Wrong. A high MCA-PI is the opposite — increased cerebral resistance.",
      "Wrong. This combination describes decompensation, not sparing.",
      "Wrong. The DV a-wave is assessed as present, absent or reversed, not as a velocity threshold of this kind.",
    ],
  },
  {
    topic: "biometry",
    q: "A 36-week EFW is on the 12th centile, having been on the 50th at 28 weeks. What matters most?",
    options: [
      "The fall across centiles, which indicates growth restriction despite a 'normal' current centile",
      "The current centile alone, which is normal",
      "The EFW in grams, which matters more than the centile",
      "Nothing; the fetus is above the 10th centile",
    ],
    correct: 0,
    explain:
      "Crossing centiles downward is the finding. A fetus that has fallen from the 50th to the 12th has growth restriction even though the absolute centile remains above the 10th threshold — this is the classic 'above the 10th so it must be fine' trap.",
    rationale: [
      "Correct. Centile crossing is the diagnosis, not the absolute centile.",
      "Wrong. A current centile of 12 cannot be read without the previous trajectory.",
      "Wrong. EFW in grams is the least informative single number because it depends on gestation.",
      "Wrong. This is exactly the reasoning that misses FGR.",
    ],
  },
  {
    topic: "biometry",
    q: "Which statement about the 3rd versus 10th centile thresholds is correct?",
    options: [
      "The <3rd centile defines severe SGA and carries a higher risk of adverse outcome than <10th",
      "The 3rd centile is the standard SGA threshold",
      "The 10th centile defines severe SGA",
      "Both thresholds identify the same population",
    ],
    correct: 0,
    explain:
      "The 10th centile is the conventional SGA threshold; the 3rd centile identifies a much smaller group with a substantially higher risk of stillbirth and neonatal morbidity, which is why it is labelled severe SGA.",
    rationale: [
      "Correct. <3rd is severe SGA with higher risk.",
      "Wrong. The standard SGA threshold is <10th.",
      "Wrong. <10th is SGA; <3rd is severe.",
      "Wrong. The populations differ substantially in outcome.",
    ],
  },
  {
    topic: "biometry",
    q: "A growth scan at 22 weeks shows an AC on the 5th centile with the BPD and HC on the 30th. What is the most appropriate next step?",
    options: [
      "Recheck the dating and the AC plane before concluding anything",
      "Diagnose early-onset FGR and deliver",
      "Reassure, because the head is normal",
      "Arrange a repeat scan in 8 weeks",
    ],
    correct: 0,
    explain:
      "A single AC measurement in the second trimester is frequently a plane or caliper error, and an AC on the 5th centile at 22 weeks with otherwise normal biometry is more often technical than pathological. Recheck the plane and the dates first.",
    rationale: [
      "Correct. Verify the measurement plane and the dating before acting on a single AC.",
      "Wrong. Delivery at 22 weeks for a single AC measurement would be catastrophic.",
      "Wrong. The head being normal is brain sparing or normal, not reassurance.",
      "Wrong. Eight weeks is too long to wait when the datum needs checking now.",
    ],
  },
  {
    topic: "biometry",
    q: "Which biometry set allows an EFW when the head cannot be measured?",
    options: [
      "AC and FL — Hadlock I",
      "AC alone",
      "FL alone",
      "BPD and OFD alone",
    ],
    correct: 0,
    explain:
      "AC plus FL is the minimum pair for a Hadlock estimate, using Hadlock I. AC alone or FL alone does not support an EFW in these equations.",
    rationale: [
      "Correct. AC + FL is the minimum.",
      "Wrong. AC alone is not an EFW equation input set.",
      "Wrong. FL alone is even less informative.",
      "Wrong. BPD and OFD are head measurements, which is precisely what is unavailable.",
    ],
  },
  {
    topic: "biometry",
    q: "The HC is measured. Which statement about the ellipse method is correct?",
    options: [
      "Tracing the outer skull border includes the skull table and is the standard for HC",
      "Tracing the inner table is standard for HC",
      "HC should be measured in the coronal plane",
      "HC is derived from BPD alone",
    ],
    correct: 0,
    explain:
      "HC is measured on a transverse axial section at the level of the cavum septi pellucidi and the thalami, by tracing the outer border of the skull. It is more reproducible than BPD in abnormal head shapes.",
    rationale: [
      "Correct. Outer skull border, standard axial plane.",
      "Wrong. The inner table is used for the cisterna magna and some posterior fossa measurements, not for HC.",
      "Wrong. HC is a transverse axial measurement.",
      "Wrong. HC is independent of BPD and is the more robust parameter.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus at 24 weeks has an OFD of 8.0 cm and a BPD of 5.2 cm. Which statement is correct?",
    options: [
      "The CI is about 65, indicating dolichocephaly, and raw BPD will overestimate gestational age",
      "The CI is about 65, indicating brachycephaly",
      "The CI is normal",
      "The OFD cannot exceed the BPD",
    ],
    correct: 0,
    explain:
      "CI = 5.2/8.0 × 100 = 65. Below 74 is dolichocephaly: the head is long and narrow, so the measured BPD is smaller than it would be in a normally shaped head, and raw BPD therefore underestimates head size and overestimates age relative to true size.",
    rationale: [
      "Correct. CI 65 is dolichocephaly, and BPD must be shape-corrected.",
      "Wrong direction. Brachycephaly is a high CI, above 83.",
      "Wrong. Normal is 74–83.",
      "Wrong. OFD is routinely larger than BPD in a normal head.",
    ],
  },
  {
    topic: "biometry",
    q: "Which of the following is the single strongest determinant of the EFW in the Hadlock equations?",
    options: [
      "Abdominal circumference",
      "Biparietal diameter",
      "Femur length",
      "Head circumference",
    ],
    correct: 0,
    explain:
      "AC carries the greatest weight in the Hadlock equations because it captures hepatic size and subcutaneous fat, which vary most with nutritional status. This is why an AC error propagates so strongly into EFW.",
    rationale: [
      "Correct. AC dominates.",
      "Wrong. BPD contributes less and is relatively spared in FGR.",
      "Wrong. FL is a smaller contributor.",
      "Wrong. HC correlates with BPD and contributes less than AC.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus is on the 95th centile at 32 weeks with normal anatomy and normal amniotic fluid. What is the most appropriate interpretation?",
    options: [
      "LGA by size; consider maternal glucose status and the growth trajectory",
      "Definite macrosomia requiring caesarean",
      "FGR",
      "No action; the 95th centile is normal",
    ],
    correct: 0,
    explain:
      "A centile above 90 defines LGA by size. At 32 weeks the useful action is to consider maternal glycaemia and to follow the trajectory, not to make a delivery decision on one scan.",
    rationale: [
      "Correct. LGA, with glycaemia and trajectory to assess.",
      "Wrong. Macrosomia is an absolute weight definition and delivery is not decided at 32 weeks on a centile.",
      "Wrong. FGR is the opposite extreme.",
      "Wrong. A 95th centile warrants assessment even if it is not itself a diagnosis.",
    ],
  },
  {
    topic: "biometry",
    q: "Which is the correct landmark for the BPD measurement plane?",
    options: [
      "Thalami and cavum septi pellucidi, continuous midline echo, symmetric skull",
      "Cisterna magna and cerebellum",
      "Orbits and nasal bone",
      "Lateral ventricles only",
    ],
    correct: 0,
    explain:
      "BPD is measured on an axial section at the level of the thalami and CSP, with a continuous midline echo and symmetric skull, from the outer to the inner table (or outer to outer depending on the convention used) perpendicular to the midline.",
    rationale: [
      "Correct. Thalami and CSP with a continuous midline echo.",
      "Wrong. That is the posterior fossa plane, used for the cisterna magna.",
      "Wrong. That is the facial plane.",
      "Wrong. That plane is for atrial width, not BPD.",
    ],
  },
  {
    topic: "biometry",
    q: "A 30-week fetus has an AC on the 50th and an HC on the 2nd. What should you consider?",
    options: [
      "Microcephaly and chromosomal or infective causes, with a detailed neurosonogram",
      "Constitutionally small head only",
      "Macrosomia",
      "Dating error as the only explanation",
    ],
    correct: 0,
    explain:
      "An isolated HC on the 2nd centile with a normal AC is not the pattern of placental insufficiency, which spares the head. It raises microcephaly and should prompt a dedicated neurosonogram and assessment for chromosomal and infective causes.",
    rationale: [
      "Correct. Isolated small head needs neurosonography and a search for causes.",
      "Wrong. A 2nd centile HC is a red flag, not simply a small variant, until the anatomy is reviewed.",
      "Wrong. Macrosomia is the opposite.",
      "Wrong. Dating error would affect all parameters, not selectively the HC.",
    ],
  },
  {
    topic: "biometry",
    q: "Which statement about customised growth charts is correct?",
    options: [
      "They adjust for maternal height, weight, parity and ethnicity, and can reclassify a fetus between SGA and normal",
      "They are identical to population charts",
      "They remove the need for Doppler",
      "They are only valid in twins",
    ],
    correct: 0,
    explain:
      "Customised charts model the expected birthweight for an individual pregnancy. Their value is that a fetus that is small on a population chart may be normal for a mother who is herself small — and vice versa. They do not replace physiological assessment with Doppler.",
    rationale: [
      "Correct. They adjust for maternal characteristics and change classification.",
      "Wrong. That is the definition of a population chart.",
      "Wrong. Doppler remains the functional assessment of placental insufficiency.",
      "Wrong. They are used in singletons and also adapted for twins.",
    ],
  },
  {
    topic: "biometry",
    q: "Why is the FL measurement less reliable in a fetus with severe FGR?",
    options: [
      "Femur length is relatively spared, so it under-represents the severity of the growth failure and drags the EFW upward",
      "The femur is always abnormal in FGR",
      "FL cannot be measured below 20 weeks",
      "FL is the most sensitive parameter",
    ],
    correct: 0,
    explain:
      "Growth-restricted fetuses spare the skeleton relative to the soft tissues, so FL is closer to normal than AC. Because FL still contributes to the EFW, it pulls the estimate up and can make EFW look better than the AC suggests.",
    rationale: [
      "Correct. Sparing of FL biases EFW upward in FGR.",
      "Wrong. The femur is usually spared rather than abnormal.",
      "Wrong. FL is measurable from the first trimester.",
      "Wrong. AC is the most sensitive parameter.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus at 20 weeks has an EFW on the 1st centile with a normal AC plane, confirmed early dating and a normal anatomy survey. What is the next step?",
    options: [
      "Detailed assessment for chromosomal and infective causes plus serial growth, with Doppler",
      "Deliver immediately",
      "Reassure and discharge",
      "Repeat in 12 weeks",
    ],
    correct: 0,
    explain:
      "Severe early SGA is a different clinical problem from late FGR: the differential includes aneuploidy, infection (CMV, toxoplasmosis) and early placental disease, and the work-up is aetiological as well as surveillance-based.",
    rationale: [
      "Correct. Look for a cause and set up surveillance.",
      "Wrong. Delivery at 20 weeks is not a management option for a live fetus.",
      "Wrong. The 1st centile is not a reassurance finding.",
      "Wrong. Twelve weeks is far too long; the interval is dictated by the severity.",
    ],
  },
  {
    topic: "biometry",
    q: "Which formula set does the app use for EFW, and what happens if only HC and AC are available?",
    options: [
      "Hadlock; HC + AC alone does not support an EFW in this app and the panel says so",
      "Hadlock; HC + AC uses Hadlock II",
      "Shepard; HC + AC is valid",
      "Warsof; any two parameters are valid",
    ],
    correct: 0,
    explain:
      "The Hadlock family requires AC plus at least FL, or AC plus head parameters, depending on the equation. This app uses Hadlock I (AC+FL), II (BPD+AC+FL), III (HC+AC+FL) and IV (all four). HC + AC with no FL is not one of the supported combinations and the app declines rather than substituting an unsupported equation.",
    rationale: [
      "Correct. The app refuses rather than inventing an equation.",
      "Wrong. Hadlock II requires BPD as well as AC and FL.",
      "Wrong. Shepard is a different, older equation and is not what the app implements.",
      "Wrong. Warsof is not implemented here.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus has an AC of 30 cm at 33 weeks. Which statement about the AC–EFW relationship is correct?",
    options: [
      "A large AC drives the EFW up disproportionately and is the main source of false-positive macrosomia",
      "AC has no relationship with EFW",
      "AC only matters below the 10th centile",
      "AC and EFW are independent",
    ],
    correct: 0,
    explain:
      "Because AC carries the largest weight in the equation, an over-measured AC — for example with the skin line included unevenly or a plane that catches a wide section — produces a disproportionately large EFW. This is why macrosomia estimation is the least accurate use of biometry.",
    rationale: [
      "Correct. Large AC drives false-positive macrosomia.",
      "Wrong. AC is the dominant term.",
      "Wrong. AC matters across the range.",
      "Wrong. They are directly linked through the regression.",
    ],
  },
  {
    topic: "biometry",
    q: "A twin pregnancy at 30 weeks has EFWs of 1,550 g and 1,180 g. What does the 24% discordance indicate?",
    options: [
      "Significant discordance requiring assessment of chorionicity, fluid and Doppler",
      "Normal variation in twins",
      "Discordance is not a useful measure",
      "Immediate delivery",
    ],
    correct: 0,
    explain:
      "Discordance of about 20–25% or more is the conventional threshold that prompts evaluation. In monochorionic twins it raises TTTS and sFGR; in dichorionic twins it raises selective FGR and aneuploidy. It is a prompt for assessment, not a delivery indication.",
    rationale: [
      "Correct. Significant discordance warrants evaluation.",
      "Wrong. This exceeds the usual threshold for concern.",
      "Wrong. It is a standard surveillance measure in twins.",
      "Wrong. At 30 weeks, delivery on discordance alone would be premature and unwarranted.",
    ],
  },
  {
    topic: "biometry",
    q: "What does a raised HC/AC ratio indicate in the third trimester?",
    options: [
      "Asymmetric growth restriction with a relatively spared head",
      "Symmetric growth restriction",
      "Macrosomia",
      "Normal growth",
    ],
    correct: 0,
    explain:
      "The HC/AC ratio normally falls to about 1.0 by term. A raised ratio means the head is large relative to the abdomen — the asymmetric pattern of growth restriction with brain sparing.",
    rationale: [
      "Correct. Raised HC/AC is asymmetry with a spared head.",
      "Wrong. Symmetric restriction leaves the ratio near normal.",
      "Wrong. Macrosomia usually lowers the ratio because the abdomen grows more.",
      "Wrong. Normal term ratio is around 1.0, falling.",
    ],
  },
  {
    topic: "biometry",
    q: "A 34-week fetus has an EFW on the 8th centile, normal umbilical artery Doppler and normal interval growth. What is the appropriate label?",
    options: [
      "Small for gestational age without evidence of growth restriction",
      "Growth restriction requiring delivery",
      "Normal, because the centile alone is meaningless",
      "Macrosomia",
    ],
    correct: 0,
    explain:
      "A fetus below the 10th centile is small for gestational age. Growth restriction implies a pathological process, which is supported by abnormal Doppler, falling centiles or other signs — none of which are present here.",
    rationale: [
      "Correct. SGA describes the size; FGR would need evidence of pathology.",
      "Wrong. Normal Doppler and normal growth do not support delivery.",
      "Wrong. The centile is the definition of small, even when it is not itself pathological.",
      "Wrong. Macrosomia is at the other end of the range.",
    ],
  },
  {
    topic: "biometry",
    q: "A 36-week scan gives an EFW of 4,300 g on the 97th centile, with an AC above the 95th. What does this mean, and what limits the estimate?",
    options: [
      "Macrosomia, with the caveat that EFW at the extremes carries the widest error",
      "A normal weight, since the centile is not extreme",
      "Certainty of a birth weight over 4,000 g",
      "An error, because AC cannot exceed the 95th centile",
    ],
    correct: 0,
    explain:
      "An EFW of 4,300 g meets the usual definition of macrosomia, and the AC centile supports the impression. The honest limit is that ultrasound EFW has its largest error at the extremes, so a predicted 4,300 g may be born at 3,900 g or 4,700 g.",
    rationale: [
      "Correct. Macrosomia with the widest error at the extremes of weight.",
      "Wrong. The estimate itself is above 4,000 g and the AC is above the 95th centile, so this is not a normal-weight picture.",
      "Wrong. The estimate carries a substantial confidence interval.",
      "Wrong. AC can sit on any centile, including above the 95th.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus has an HC on the 50th centile and an AC on the 3rd at 32 weeks, with a rising umbilical artery PI. What is the pattern?",
    options: [
      "Asymmetrical growth restriction, with the head spared and the abdomen affected first",
      "Symmetrical growth restriction",
      "A constitutional small fetus",
      "Macrosomia with a small abdomen",
    ],
    correct: 0,
    explain:
      "In placental insufficiency the fetal liver and subcutaneous fat are reduced first, so the AC falls while the head is relatively spared. The brain-sparing head circumference and the abnormal Doppler complete the picture.",
    rationale: [
      "Correct. Asymmetrical FGR with head sparing.",
      "Wrong. Symmetrical FGR affects all parameters together.",
      "Wrong. A constitutional small fetus has proportionate parameters.",
      "Wrong. A small abdomen with a normal head is not macrosomia.",
    ],
  },
  {
    topic: "biometry",
    q: "A 30-week scan shows an AC of 30 cm, which lies above the 95th centile. What is the correct handling?",
    options: [
      "Re-measure in the correct plane and check the measurement against the expected range for the gestation",
      "Accept it and diagnose macrosomia",
      "Subtract 10% to correct for overestimation",
      "Use the HC instead of the AC for the EFW",
    ],
    correct: 0,
    explain:
      "An AC outside the expected range is usually a technique issue, most often a plane that is too high or too low, or a calliper placement that includes skin or excludes the bone. The correct step is to repeat the measurement properly before interpreting it.",
    rationale: [
      "Correct. Re-measure before drawing conclusions.",
      "Wrong. A single out-of-range value should be verified first.",
      "Wrong. Arbitrary corrections are not part of any equation.",
      "Wrong. The AC is required for the EFW equations.",
    ],
  },
  {
    topic: "biometry",
    q: "A growth scan at 28 weeks gives an EFW on the 50th centile, and the previous scan at 24 weeks was on the 90th. What does that interval suggest?",
    options: [
      "Falling growth velocity, which matters even though the current centile is normal",
      "Normal growth, because the EFW is on the 50th centile",
      "Macrosomia",
      "A dating error that should be corrected",
    ],
    correct: 0,
    explain:
      "A centile that falls across two scans is a warning even when the latest value is average, because growth is a trajectory. Crossing centiles downward is the pattern that prompts Doppler and closer surveillance.",
    rationale: [
      "Correct. The fall across centiles is the finding.",
      "Wrong. The current centile alone says nothing about the trajectory.",
      "Wrong. Macrosomia is large, not falling.",
      "Wrong. The early date would normally govern, and re-dating would hide the fall.",
    ],
  },
  {
    topic: "biometry",
    q: "A 31-week AC measures 26 cm. Before accepting the value, which landmark check decides whether the plane was correct?",
    options: [
      "The stomach bubble, the umbilical vein at the portal sinus, and the spine in cross-section",
      "The bladder and the cord insertion",
      "The four-chamber heart",
      "The cisterna magna",
    ],
    correct: 0,
    explain:
      "The AC plane is a true transverse section showing the stomach bubble, the umbilical vein at the level of the portal sinus and the spine in cross-section, with the ribs symmetrical. Higher or lower planes measure the wrong part of the trunk.",
    rationale: [
      "Correct. Those three landmarks define the true transverse plane at the AC level.",
      "Wrong. That plane is lower, in the pelvis, and gives a falsely small circumference.",
      "Wrong. That plane is much too high.",
      "Wrong. That is a posterior fossa landmark.",
    ],
  },
  {
    topic: "biometry",
    q: "A 24-week fetus has an EFW on the 1st centile with normal fluid, normal Doppler and normal anatomy. What is the appropriate action?",
    options: [
      "Assess for causes including infection and aneuploidy, and follow growth closely",
      "Reassure, since a single scan cannot establish a problem",
      "Deliver immediately",
      "Redate the pregnancy",
    ],
    correct: 0,
    explain:
      "A 1st-centile EFW at 24 weeks is well below the expected range and warrants a search for causes — chromosomal, infectious, and maternal — together with serial growth assessment. Serial scans are how a constitutional small fetus is separated from a pathological one.",
    rationale: [
      "Correct. Look for causes and follow growth.",
      "Wrong. A 1st-centile EFW is a significant finding.",
      "Wrong. Delivery at 24 weeks on size alone is not indicated.",
      "Wrong. Re-dating would hide the finding.",
    ],
  },
  {
    topic: "biometry",
    q: "A fetus has a cephalic index of 68 and is breech. What does the index tell you about the EFW?",
    options: [
      "A dolichocephalic head shape makes the BPD less reliable, so the HC should carry the weight in the EFW",
      "The EFW is unaffected by head shape",
      "The BPD is the only parameter needed",
      "The fetus has hydrocephalus",
    ],
    correct: 0,
    explain:
      "A cephalic index under about 70 describes a long, narrow head in which the BPD underestimates the head size. The HC is measured around the perimeter and is therefore more robust, which is why the Hadlock equations can weight it more heavily.",
    rationale: [
      "Correct. Dolichocephaly makes the BPD less reliable, so the HC leads.",
      "Wrong. Head shape changes the relationship between the BPD and HC.",
      "Wrong. The AC and FL are also required.",
      "Wrong. Hydrocephalus enlarges the head; it does not narrow it.",
    ],
  },
  {
    topic: "biometry",
    q: "An EFW at 40 weeks is 4,600 g by ultrasound, but the birth weight is 3,800 g. What does that illustrate?",
    options: [
      "The systematic overestimation of EFW at the top of the range, which is why the estimate is given as a range",
      "That ultrasound always underestimates weight",
      "That the scan was performed incorrectly",
      "That macrosomia cannot be assessed at all",
    ],
    correct: 0,
    explain:
      "EFW equations are known to overestimate at the upper end, partly because of the effect of fetal fat on the AC. This is why the estimate is quoted with an error range, and why clinical decisions are not made from a single predicted weight.",
    rationale: [
      "Correct. Overestimation at the upper end is a recognised limitation.",
      "Wrong. The dominant error at the top of the range is overestimation.",
      "Wrong. A single birth weight differing from the estimate does not imply a technically faulty scan.",
      "Wrong. It is assessed, with a stated confidence range.",
    ],
  },
  {
    topic: "biometry",
    q: "A 29-week scan reports an EFW of 1,100 g. Which equation selection matters most?",
    options: [
      "Which parameters are available, since the equation must match the measurements used",
      "None; all equations give identical results",
      "The patient's weight",
      "The machine brand",
    ],
    correct: 0,
    explain:
      "Hadlock provides equations for different combinations of parameters, and the app picks the one that matches the measurements obtained. Mixing an equation with the wrong inputs produces a wrong weight, which is why the report names the equation.",
    rationale: [
      "Correct. The equation must match the available parameters.",
      "Wrong. Equations differ and are not interchangeable.",
      "Wrong. Maternal weight is not an input to these equations.",
      "Wrong. The brand does not change the equation.",
    ],
  },
];
