/* Advanced pack 03 — Fetal Doppler: umbilical artery, MCA, CPR, ductus venosus,
   uterine artery, and the physiology behind each threshold. */
module.exports = [
  {
    topic: "doppler",
    q: "A 30-week pregnancy has an EFW on the 6th centile and an umbilical artery showing absent end-diastolic flow. Which statement best explains the finding?",
    options: [
      "Obliterated villous arterioles have raised placental resistance until diastolic flow ceases",
      "A normal variant at this gestation that needs no surveillance",
      "Fetal anaemia, which this Doppler pattern identifies",
      "Maternal hypertension alone, with no fetal implication",
    ],
    correct: 0,
    explain:
      "AEDF reflects obliteration of the placental villous arterioles, which raises downstream resistance until forward flow stops in diastole. It is a marker of severe placental insufficiency and is associated with a substantial risk of progression to reversed flow, acidaemia and stillbirth if the pregnancy continues unmonitored.",
    rationale: [
      "Correct. Rising placental vascular resistance from obliterated villous arterioles, which is what the absent diastolic flow reflects.",
      "Wrong. AEDF is pathological at any gestation and is not managed without surveillance.",
      "Wrong. Anaemia is assessed with the MCA-PSV, not the umbilical artery waveform.",
      "Wrong. Maternal disease may coexist, but the finding is itself a direct fetal risk marker.",
    ],
  },
  {
    topic: "doppler",
    q: "Which sequence best describes the typical progression of Doppler abnormalities in deteriorating fetal growth restriction?",
    options: [
      "Raised UA-PI → absent end-diastolic flow → reversed end-diastolic flow → abnormal ductus venosus",
      "Abnormal ductus venosus → MCA-PI falls → UA-PI rises",
      "Reversed UA flow → AEDF → raised UA-PI",
      "MCA-PI rises first, then UA-PI falls",
    ],
    correct: 0,
    explain:
      "The classical sequence begins with increased umbilical artery resistance, progresses to absent and then reversed end-diastolic flow, and only late in the process does the venous circulation fail, shown by an absent or reversed ductus venosus a-wave. Venous changes are the last and most ominous stage.",
    rationale: [
      "Correct. Arterial changes precede venous decompensation.",
      "Wrong. The venous changes come after, not before, the arterial ones.",
      "Wrong. This is the sequence backwards.",
      "Wrong. In hypoxaemia the MCA-PI falls because the cerebral circulation vasodilates.",
    ],
  },
  {
    topic: "doppler",
    q: "An MCA-PSV is 1.60 MoM at 28 weeks. What is the most likely explanation?",
    options: [
      "Fetal anaemia, for example from red-cell alloimmunisation or parvovirus",
      "Fetal hypoxaemia",
      "A normal finding",
      "Maternal diabetes",
    ],
    correct: 0,
    explain:
      "MCA peak systolic velocity rises with fetal anaemia because reduced blood viscosity and increased cardiac output raise flow velocity. An MCA-PSV above 1.5 MoM is the standard non-invasive threshold for moderate-to-severe anaemia and the trigger for cordocentesis if transfusion is contemplated.",
    rationale: [
      "Correct. MCA-PSV >1.5 MoM is the anaemia threshold.",
      "Wrong. Hypoxaemia lowers the MCA-PI (brain sparing); it does not raise the PSV to this degree.",
      "Wrong. 1.60 MoM is above the threshold and is abnormal.",
      "Wrong. Diabetes does not produce this pattern.",
    ],
  },
  {
    topic: "doppler",
    q: "Which vessel is sampled for the MCA-PSV, and where?",
    options: [
      "The proximal MCA, close to the circle of Willis, with a zero angle of insonation",
      "The distal MCA in the temporal region",
      "The basilar artery",
      "The sagittal sinus",
    ],
    correct: 0,
    explain:
      "The MCA is sampled in an axial plane at the level of the sphenoid wings, with the circle of Willis visible, taking the proximal segment closest to the transducer and keeping the angle of insonation at zero. Sampling distal to that raises the measured velocity because of the changing angle.",
    rationale: [
      "Correct. Proximal MCA with a zero angle.",
      "Wrong. The distal segment gives a different and falsely high velocity.",
      "Wrong. The basilar artery is used in specific circumstances, not for the standard PSV.",
      "Wrong. The sagittal sinus is a venous structure.",
    ],
  },
  {
    topic: "doppler",
    q: "A CPR of 0.9 at 34 weeks. What does this indicate?",
    options: [
      "Relative cerebral vasodilatation suggesting the fetus is compensating for hypoxaemia",
      "Fetal anaemia",
      "Normal cerebral and umbilical resistance",
      "Reversed umbilical flow",
    ],
    correct: 0,
    explain:
      "CPR is the MCA-PI divided by the UA-PI. A value below about 1.0 (some use <1.08) indicates that the cerebral resistance has fallen relative to the placental circulation — brain sparing, a compensatory response to hypoxaemia.",
    rationale: [
      "Correct. CPR <1 reflects brain sparing.",
      "Wrong. Anaemia raises the MCA-PSV; the CPR is a resistance ratio.",
      "Wrong. A normal CPR is above about 1.0.",
      "Wrong. Reversed flow is an umbilical artery finding, not a ratio result.",
    ],
  },
  {
    topic: "doppler",
    q: "Why must the uterine artery PI be interpreted differently before and after 24 weeks?",
    options: [
      "Notching and high resistance are normal in early pregnancy and should resolve with trophoblast invasion by the second half",
      "The uterine artery cannot be sampled before 24 weeks",
      "The PI falls with gestational age in the umbilical artery but not the uterine",
      "The measurement is invalid after 24 weeks",
    ],
    correct: 0,
    explain:
      "Normal placentation involves trophoblast invasion of the spiral arteries, which lowers uterine artery resistance through pregnancy and abolishes the diastolic notch. Persistent notching or a high PI at or after 24 weeks is the abnormal finding associated with pre-eclampsia and FGR.",
    rationale: [
      "Correct. Notching is physiological early and pathological if it persists.",
      "Wrong. It is routinely sampled from the first trimester in research and clinical practice.",
      "Wrong. The uterine artery PI does fall with gestation as resistance drops.",
      "Wrong. It is most useful in the second half of pregnancy.",
    ],
  },
  {
    topic: "doppler",
    q: "What does an absent a-wave in the ductus venosus signify?",
    options: [
      "Impaired forward flow in atrial systole, reflecting cardiac decompensation and a high risk of acidaemia",
      "Normal flow at this gestation",
      "Fetal anaemia",
      "Increased placental resistance alone",
    ],
    correct: 0,
    explain:
      "The ductus venosus a-wave represents atrial systole. Its absence or reversal means the pressure gradient driving umbilical venous return has been lost — a late, ominous sign in placental insufficiency that correlates with acidaemia and stillbirth risk.",
    rationale: [
      "Correct. Absent a-wave is a marker of decompensation.",
      "Wrong. The a-wave should be present throughout normal pregnancy.",
      "Wrong. Anaemia is assessed with MCA-PSV.",
      "Wrong. It reflects venous and cardiac compromise, not just placental resistance.",
    ],
  },
  {
    topic: "doppler",
    q: "A 26-week fetus has a raised UA-PI but a normal MCA-PI and normal ductus venosus. What does this mean?",
    options: [
      "Early placental insufficiency with preserved fetal compensation; close surveillance",
      "Normal because the MCA is normal",
      "Immediate delivery",
      "The Doppler result should be ignored",
    ],
    correct: 0,
    explain:
      "A raised UA-PI with preserved cerebral and venous Doppler is the earliest detectable stage of placental insufficiency. It is not a normal result, and it is not by itself an indication for delivery — it sets the surveillance interval and prompts steroids if early delivery becomes likely.",
    rationale: [
      "Correct. Early insufficiency with compensation; surveil.",
      "Wrong. A raised UA-PI is abnormal even when the rest is normal.",
      "Wrong. Delivery at 26 weeks on this finding alone would be unjustified.",
      "Wrong. This is exactly the finding that drives management.",
    ],
  },
  {
    topic: "doppler",
    q: "Which Doppler parameter has been shown to reduce perinatal mortality when used in high-risk pregnancy surveillance?",
    options: [
      "Umbilical artery Doppler",
      "MCA Doppler as a screening test in all pregnancies",
      "Uterine artery Doppler in the third trimester",
      "Ductus venosus in low-risk pregnancies",
    ],
    correct: 0,
    explain:
      "Umbilical artery Doppler in high-risk pregnancies is one of the best-evidenced interventions in obstetrics for reducing perinatal mortality. MCA and uterine artery Doppler are not validated as universal screening tests in low-risk populations.",
    rationale: [
      "Correct. Umbilical artery Doppler in high-risk pregnancy.",
      "Wrong. MCA Doppler is not a population screening test.",
      "Wrong. Uterine artery Doppler is most useful as an early second-trimester predictor, not as a universal third-trimester test.",
      "Wrong. Ductus venosus is a late surveillance tool, not a low-risk screen.",
    ],
  },
  {
    topic: "doppler",
    q: "Reversed end-diastolic flow in the umbilical artery at 28 weeks. What is the immediate management priority?",
    options: [
      "Admit, give antenatal corticosteroids and magnesium, and plan delivery after a discussion of the risks of prematurity against the risk of continuing",
      "Discharge with a repeat scan in 2 weeks",
      "Reassure; reversed flow can be normal",
      "Wait until 34 weeks",
    ],
    correct: 0,
    explain:
      "REDF is an indication for intensive inpatient monitoring and delivery planning, with steroids and neuroprotection for the preterm fetus. The exact timing balances gestational age against the risk of intrauterine death, which is substantial with REDF.",
    rationale: [
      "Correct. Admission, steroids, magnesium, delivery planning.",
      "Wrong. REDF is not manageable on an outpatient scan interval in this way.",
      "Wrong. Reversed flow is never normal.",
      "Wrong. Waiting until 34 weeks with REDF carries an unacceptable stillbirth risk.",
    ],
  },
  {
    topic: "doppler",
    q: "Why is the umbilical artery PI expected to rise in placental insufficiency?",
    options: [
      "Obliteration of tertiary villous arterioles increases downstream resistance, reducing diastolic flow",
      "The fetal heart rate falls",
      "The umbilical vein dilates",
      "The cord is shorter",
    ],
    correct: 0,
    explain:
      "The umbilical artery supplies the placental villous tree. As placental vascular pathology obliterates the small vessels, resistance rises, so diastolic velocity falls and the PI rises. It is a direct functional read-out of the placental lesion.",
    rationale: [
      "Correct. Rising downstream resistance.",
      "Wrong. The fetal heart rate is not the mechanism.",
      "Wrong. The vein is the return limb and is not the mechanism.",
      "Wrong. Cord length is not related.",
    ],
  },
  {
    topic: "doppler",
    q: "At what angle of insonation is the MCA-PSV valid?",
    options: [
      "As close to zero degrees as possible, because the angle is not corrected for",
      "45 degrees",
      "60 degrees",
      "Any angle, because the machine auto-corrects",
    ],
    correct: 0,
    explain:
      "MCA velocities are measured without angle correction, so the insonation angle must be as close to zero as possible. An oblique angle underestimates the true velocity, which is why a seemingly normal PSV at a bad angle can miss anaemia.",
    rationale: [
      "Correct. Zero angle, no correction applied.",
      "Wrong. A 45-degree angle produces a substantial error.",
      "Wrong. A 60-degree angle gives a much larger error than 45 degrees.",
      "Wrong. No auto-correction is applied for MCA-PSV.",
    ],
  },
  {
    topic: "doppler",
    q: "A 32-week fetus has a UA-PI on the 97th centile and an MCA-PI on the 3rd centile. What is the CPR and what does it mean?",
    options: [
      "A low CPR, indicating established brain sparing",
      "A high CPR, indicating normal compensation",
      "A normal CPR",
      "The CPR cannot be calculated from these values",
    ],
    correct: 0,
    explain:
      "CPR = MCA-PI / UA-PI. A low MCA-PI divided by a high UA-PI gives a low ratio, which quantifies the redistribution of cardiac output toward the brain.",
    rationale: [
      "Correct. A low ratio from a low MCA-PI and high UA-PI.",
      "Wrong. High CPR would need a high MCA-PI and low UA-PI.",
      "Wrong. These two values together are abnormal.",
      "Wrong. The CPR is exactly the ratio of these two measurements.",
    ],
  },
  {
    topic: "doppler",
    q: "Which statement about the cerebroplacental ratio as a predictor is most accurate?",
    options: [
      "An abnormal CPR can precede overt FGR and identifies fetuses at increased risk even when the EFW centile is normal",
      "The CPR is only valid below 28 weeks",
      "The CPR replaces EFW",
      "The CPR is only used in twins",
    ],
    correct: 0,
    explain:
      "The CPR adds information beyond the EFW centile. A fetus with normal biometry but a low CPR is at increased risk of adverse outcome, which is why some units use it at term in the assessment of small-for-dates fetuses.",
    rationale: [
      "Correct. The CPR can be abnormal before biometry falls.",
      "Wrong. It is used from 24 weeks onwards.",
      "Wrong. It complements, not replaces, biometry.",
      "Wrong. It is used in singletons and in twins.",
    ],
  },
  {
    topic: "doppler",
    q: "A ductus venosus PI on the 99th centile at 29 weeks with normal UA and MCA Doppler. What does this suggest?",
    options: [
      "Early cardiac or venous involvement, and an indication for closer monitoring and a fetal echocardiogram",
      "A normal finding",
      "Fetal anaemia",
      "A technique error only",
    ],
    correct: 0,
    explain:
      "An isolated raised DV PI can precede the arterial changes, and it may reflect cardiac dysfunction or an early cardiomyopathy. It warrants fetal echocardiography and closer surveillance rather than dismissal.",
    rationale: [
      "Correct. Isolated raised DV PI needs cardiac assessment.",
      "Wrong. A 99th centile value is not normal.",
      "Wrong. Anaemia is diagnosed from the MCA-PSV.",
      "Wrong. Technique must be checked, but a reproducible finding at the 99th centile needs explanation.",
    ],
  },
  {
    topic: "doppler",
    q: "What is the principal clinical value of uterine artery Doppler at 20–24 weeks?",
    options: [
      "Identifying pregnancies at increased risk of pre-eclampsia and FGR for intensified surveillance",
      "Diagnosing fetal anaemia",
      "Timing delivery",
      "Excluding chromosomal abnormality",
    ],
    correct: 0,
    explain:
      "A high uterine artery PI with bilateral notching at 20–24 weeks identifies a subgroup at higher risk of early-onset pre-eclampsia and FGR. Its value is risk stratification for surveillance, not diagnosis of either condition.",
    rationale: [
      "Correct. Risk stratification.",
      "Wrong. That is MCA-PSV.",
      "Wrong. Delivery timing is driven by fetal Doppler and maternal condition.",
      "Wrong. Uterine Doppler is not a screening test for aneuploidy.",
    ],
  },
  {
    topic: "doppler",
    q: "The umbilical vein shows pulsatile flow at 31 weeks. What does this indicate?",
    options: [
      "Abnormal venous pulsatility, reflecting rising end-diastolic pressure and fetal compromise",
      "A normal finding at this gestation",
      "Maternal position artefact only",
      "Fetal anaemia",
    ],
    correct: 0,
    explain:
      "Umbilical venous flow is normally continuous. Pulsatility indicates transmission of atrial pressure changes back into the umbilical vein — a sign of cardiac decompensation in a growth-restricted fetus.",
    rationale: [
      "Correct. Venous pulsatility is a decompensation sign.",
      "Wrong. It is not a normal finding in the third trimester.",
      "Wrong. Artefact must be excluded, but genuine pulsatility is pathological.",
      "Wrong. Anaemia is assessed with MCA-PSV.",
    ],
  },
  {
    topic: "doppler",
    q: "Which of these will make an umbilical artery PI measurement unreliable?",
    options: [
      "Sampling during vigorous fetal breathing movements",
      "Sampling at the placental cord insertion",
      "Averaging three consecutive waveforms",
      "Sampling a free loop of cord with a stable angle",
    ],
    correct: 0,
    explain:
      "Fetal breathing and body movements introduce artefactual beat-to-beat variation, so the PI measured during them does not represent the placental circulation. The measurement is most reproducible at the placental cord end or a free loop with a stable angle, averaged over several waveforms.",
    rationale: [
      "Correct. Breathing movements make the waveform unrepresentative.",
      "Wrong. The placental insertion is a recommended, stable sampling site.",
      "Wrong. Averaging several waveforms is correct practice.",
      "Wrong. A free loop with a stable angle is acceptable technique.",
    ],
  },
  {
    topic: "doppler",
    q: "A fetus has UA-PI on the 50th centile and MCA-PI on the 50th centile. What is the CPR and its interpretation?",
    options: [
      "About 1.0, normal for this gestation",
      "About 0.5, abnormal",
      "About 2.0, abnormal",
      "Cannot be calculated",
    ],
    correct: 0,
    explain:
      "Equal PIs give a ratio of about 1.0, which is the expected normal value from about 24 weeks onward. The ratio is designed so that the two circulations can be compared within the same fetus.",
    rationale: [
      "Correct. Ratio ~1.0 is normal.",
      "Wrong. 0.5 would require a much lower MCA-PI or higher UA-PI.",
      "Wrong. 2.0 would require the opposite pattern.",
      "Wrong. The values are directly divisible.",
    ],
  },
  {
    topic: "doppler",
    q: "Why does fetal hypoxaemia lower the MCA-PI?",
    options: [
      "Cerebral vasodilatation redistributes cardiac output to protect the brain",
      "Cerebral vasoconstriction reduces flow",
      "The heart rate rises",
      "Blood viscosity falls",
    ],
    correct: 0,
    explain:
      "Hypoxaemia triggers cerebral vasodilatation as a compensatory mechanism, lowering resistance and therefore the PI. The redistribution is the physiological basis of the brain-sparing pattern.",
    rationale: [
      "Correct. Vasodilatation.",
      "Wrong. Constriction would raise the PI.",
      "Wrong. Heart rate is not the mechanism.",
      "Wrong. Viscosity affects velocity, not the resistance index in this way.",
    ],
  },
  {
    topic: "doppler",
    q: "Which finding most strongly suggests that a growth-restricted fetus is approaching the limits of compensation?",
    options: [
      "Absent ductus venosus a-wave with reversed umbilical artery flow",
      "A low MCA-PI alone",
      "A raised UA-PI alone",
      "A normal amniotic fluid volume",
    ],
    correct: 0,
    explain:
      "Combined venous and arterial decompensation is the pattern that most strongly predicts acidaemia and stillbirth. Each finding alone is less powerful than their combination.",
    rationale: [
      "Correct. Combined venous and arterial decompensation.",
      "Wrong. Brain sparing may persist for weeks as compensation.",
      "Wrong. A raised UA-PI is an early sign.",
      "Wrong. Normal fluid is reassuring but does not indicate decompensation.",
    ],
  },
  {
    topic: "doppler",
    q: "A 24-week scan reports an umbilical artery PI on the 95th centile with a normal MCA and DV. The fluid is normal. What is the reasonable interval to the next scan?",
    options: [
      "About 2 weeks, with growth and Doppler reassessment",
      "Routine 4–6 weeks as in a low-risk pregnancy",
      "Immediate delivery",
      "No further Doppler",
    ],
    correct: 0,
    explain:
      "An isolated raised UA-PI at 24 weeks warrants a shortened surveillance interval — typically two weeks — so that progression can be detected while there is time to act. It does not warrant delivery.",
    rationale: [
      "Correct. Around two weeks.",
      "Wrong. Routine intervals are for low-risk pregnancies.",
      "Wrong. Delivery at 24 weeks on an isolated Doppler finding is unwarranted.",
      "Wrong. The finding needs follow-up Doppler.",
    ],
  },
  {
    topic: "doppler",
    q: "What is the physiological reason the ductus venosus is used to assess fetal well-being?",
    options: [
      "It carries oxygenated umbilical venous blood directly to the heart, so its waveform reflects atrial and ventricular function",
      "It drains the lower limbs",
      "It supplies the placenta",
      "It is the largest fetal artery",
    ],
    correct: 0,
    explain:
      "The ductus venosus shunts oxygenated blood from the umbilical vein to the inferior vena cava and the left atrium. Its waveform therefore encodes cardiac filling and atrial systole, making it sensitive to decompensation.",
    rationale: [
      "Correct. It carries oxygenated blood and reflects cardiac function.",
      "Wrong. That describes the iliac veins.",
      "Wrong. The umbilical arteries supply the placenta.",
      "Wrong. It is a venous shunt.",
    ],
  },
  {
    topic: "doppler",
    q: "A 33-week twin pregnancy: the recipient twin has an MCA-PSV of 1.7 MoM, and the donor does not. What does this add?",
    options: [
      "Anaemia in the recipient, which TTTS staging does not capture on its own",
      "Evidence that the donor twin is the anaemic one this time",
      "A normal finding for the recipient twin at this gestation",
      "Proof of twin anaemia-polycythaemia sequence in both twins",
    ],
    correct: 0,
    explain:
      "Peak systolic velocity is measured in each twin separately because anaemia is bilateral in only some cases. In TTTS the recipient can become anaemic — from the polycythaemia that follows volume loading, or after laser — and the MCA-PSV is the only non-invasive marker that detects it before hydrops.",
    rationale: [
      "Correct. The raised MCA-PSV marks anaemia in that twin, which the Quintero stage does not describe.",
      "Wrong. The donor's normal PSV argues against donor anaemia in this pregnancy.",
      "Wrong. 1.7 MoM exceeds the 1.5 MoM threshold used for moderate-to-severe anaemia.",
      "Wrong. TAPS is defined by discordant PSV with an absent or reversed ductus venosus a-wave after laser, not by TTTS criteria.",
    ],
  },
  {
    topic: "doppler",
    q: "A 36-week growth-restricted fetus has a CPR of 0.85 and a normal umbilical artery PI. What is the reasonable interpretation?",
    options: [
      "Late-onset FGR with brain sparing despite a reassuring umbilical artery",
      "A normal CPR for this gestation, so the fetus is not growth restricted",
      "Severe early-onset FGR needing delivery within the hour",
      "Evidence that the estimated fetal weight is overestimated",
    ],
    correct: 0,
    explain:
      "In late-onset FGR the umbilical artery PI is often normal while the CPR falls, which is why a normal umbilical artery does not exclude placental insufficiency near term. The CPR is the more sensitive index in that window.",
    rationale: [
      "Correct. Brain sparing can be present with a normal umbilical artery, which is the late-onset pattern.",
      "Wrong. Below about 1.0 the CPR is abnormal, and 0.85 sits below it.",
      "Wrong. The umbilical artery is normal and the CPR is only mildly reduced, which is not a delivery-now picture.",
      "Wrong. Nothing here suggests the EFW is wrong; the ratio is an independent observation.",
    ],
  },
  {
    topic: "doppler",
    q: "A 28-week IUGR fetus has a rising UA-PI over two weeks, then absent end-diastolic flow, and now a reversed ductus venosus a-wave. How is this read?",
    options: [
      "The sequence is worsening placental insufficiency with venous decompensation",
      "The venous change indicates the umbilical artery result was wrong",
      "This is the expected recovery pattern after treatment",
      "The findings conflict, so a single scan cannot be interpreted",
    ],
    correct: 0,
    explain:
      "Progression from rising umbilical artery resistance through absent to reversed flow, with venous changes appearing last, is the classic decompensation sequence. A reversed ductus venosus a-wave is the most ominous of the three and correlates with acidaemia.",
    rationale: [
      "Correct. Arterial deterioration followed by venous decompensation is exactly the expected progression.",
      "Wrong. The two findings are consistent and describe different limbs of the circulation.",
      "Wrong. No treatment reverses this sequence; the changes mark deterioration.",
      "Wrong. The combination is interpretable and is the point of serial scanning.",
    ],
  },
  {
    topic: "doppler",
    q: "At 25 weeks, an umbilical artery PI on the 97th centile with a normal MCA-PI and a normal ductus venosus. What is the main value of repeating the scan?",
    options: [
      "Catching progression before decompensation, when delivery has time to be planned",
      "Confirming that the PI elevation will always resolve on its own",
      "Deciding the fetal sex at a later gestation",
      "Ruling out aneuploidy with Doppler alone",
    ],
    correct: 0,
    explain:
      "Serial assessment is what converts an isolated abnormal index into a trend. The interval is chosen so that a change to absent flow, a falling CPR or a venous abnormality is found while there is still time to give steroids and plan delivery.",
    rationale: [
      "Correct. The purpose of the repeat is to catch deterioration while delivery can still be planned.",
      "Wrong. An isolated raised PI may progress; it cannot be assumed to resolve.",
      "Wrong. Doppler has no role in fetal sex determination.",
      "Wrong. Aneuploidy is assessed by screening and diagnostic testing, not by Doppler.",
    ],
  },
  {
    topic: "doppler",
    q: "An MCA-PSV is 1.55 MoM at 27 weeks in an alloimmunised pregnancy, with no hydrops. What is the next step?",
    options: [
      "Refer for cordocentesis and possible intrauterine transfusion",
      "Repeat the scan in four weeks and reassure the parents",
      "Deliver immediately by caesarean section",
      "Start maternal corticosteroids for fetal lung maturity",
    ],
    correct: 0,
    explain:
      "An MCA-PSV above 1.5 MoM is the accepted threshold for moderate-to-severe fetal anaemia, and it is the trigger for diagnostic cordocentesis with transfusion in the same procedure. Delivery is reserved for a fetus that cannot be transfused or is at term.",
    rationale: [
      "Correct. Above 1.5 MoM, cordocentesis with possible transfusion is the standard next step.",
      "Wrong. Waiting four weeks risks hydrops and fetal death.",
      "Wrong. Delivery at 27 weeks for treatable anaemia exposes the fetus to prematurity unnecessarily.",
      "Wrong. Steroids are for anticipated preterm delivery, not for anaemia.",
    ],
  },
  {
    topic: "doppler",
    q: "A 29-week fetus has a normal UA-PI but an MCA-PI on the 4th centile. What does this isolated finding mean?",
    options: [
      "Reduced cerebral resistance, which may be early compensation and needs a CPR and a repeat study",
      "A normal finding, because the umbilical artery is normal",
      "Severe fetal anaemia",
      "Certainty of fetal hypoxaemia",
    ],
    correct: 0,
    explain:
      "A low MCA-PI indicates cerebral vasodilatation. When the umbilical artery is normal, the CPR resolves the relationship and a repeat study establishes whether the finding is persistent. A single isolated value is a reason for closer assessment, not a diagnosis.",
    rationale: [
      "Correct. Reduced cerebral resistance, with the CPR and a repeat study to judge it.",
      "Wrong. A 4th-centile MCA-PI is not normal.",
      "Wrong. Anaemia raises the MCA-PSV; the PI is a resistance measure.",
      "Wrong. Hypoxaemia is suggested rather than proven by one index.",
    ],
  },
  {
    topic: "doppler",
    q: "In a growth-restricted fetus at 30 weeks the UA-PI is on the 99th centile and the MCA-PI on the 2nd. What is the CPR doing, and what does it add?",
    options: [
      "It is markedly reduced, and it quantifies the redistribution the two indices describe separately",
      "It is elevated because both indices are abnormal",
      "It is normal because the ratio cancels out",
      "It cannot be calculated unless the ductus venosus is measured",
    ],
    correct: 0,
    explain:
      "Dividing a low MCA-PI by a high UA-PI gives a low CPR, which is the numerical expression of brain sparing. It adds a single number that tracks the relationship between the two circulations.",
    rationale: [
      "Correct. The ratio is low, which quantifies the redistribution.",
      "Wrong. Abnormal in opposite directions gives a low ratio, not a high one.",
      "Wrong. The ratio does not cancel; it captures the divergence.",
      "Wrong. The CPR uses only the MCA and umbilical artery.",
    ],
  },
  {
    topic: "doppler",
    q: "A 24-week scan shows a mean uterine artery PI on the 97th centile with bilateral notching. What is the appropriate action?",
    options: [
      "Flag the pregnancy as higher risk and arrange closer surveillance for pre-eclampsia and growth restriction",
      "Diagnose pre-eclampsia now",
      "Plan delivery at 28 weeks",
      "Repeat the scan only at term",
    ],
    correct: 0,
    explain:
      "A high uterine artery PI with bilateral notching at 20–24 weeks is a risk marker for early-onset pre-eclampsia and FGR. It changes the surveillance plan, not the diagnosis, and it does not by itself indicate delivery.",
    rationale: [
      "Correct. Risk stratification with closer surveillance.",
      "Wrong. Pre-eclampsia is a clinical diagnosis.",
      "Wrong. No delivery indication at 24 weeks.",
      "Wrong. Closer, not routine, surveillance is the point.",
    ],
  },
  {
    topic: "doppler",
    q: "The umbilical vein shows continuous flow with a single brief pause during a fetal breath. What is the appropriate interpretation?",
    options: [
      "A respiratory variation that is not the pathological pulsatility of venous decompensation",
      "Pathological pulsatility needing urgent delivery",
      "A sign of fetal anaemia",
      "An artefact of the mother's breathing",
    ],
    correct: 0,
    explain:
      "Brief variation with fetal breathing is physiological. Pathological pulsatility is regular and tied to the cardiac cycle, and it is interpreted together with the ductus venosus and the arterial findings rather than from one waveform.",
    rationale: [
      "Correct. Breathing-related variation is physiological.",
      "Wrong. Single respiratory variation is not decompensation.",
      "Wrong. Anaemia is assessed with the MCA-PSV.",
      "Wrong. The variation is fetal, not maternal.",
    ],
  },
  {
    topic: "doppler",
    q: "An MCA-PSV is measured at 1.35 MoM at 30 weeks in an alloimmunised pregnancy, with a previous value of 1.20 MoM two weeks earlier. What is the reasonable plan?",
    options: [
      "Continue surveillance at a short interval, since the trend is rising but has not crossed the 1.5 MoM threshold",
      "Proceed to cordocentesis now",
      "Stop surveillance until term",
      "Deliver immediately",
    ],
    correct: 0,
    explain:
      "Below 1.5 MoM the standard is continued surveillance, with the interval set by the trend. The value is approaching the threshold, which argues for a short interval rather than for or against an invasive procedure.",
    rationale: [
      "Correct. Below the threshold with a rising trend, so continue close surveillance.",
      "Wrong. Cordocentesis is reserved for values above the threshold.",
      "Wrong. Surveillance continues until delivery.",
      "Wrong. Delivery is not indicated for a value below the threshold.",
    ],
  },
  {
    topic: "doppler",
    q: "A 33-week fetus has absent end-diastolic flow and a normal ductus venosus. How should the timing of delivery be reasoned?",
    options: [
      "Balancing gestation against the risk of progression, with steroids given and delivery planned before venous decompensation",
      "Deliver immediately without steroids",
      "Wait until 39 weeks",
      "Wait for reversed flow before acting",
    ],
    correct: 0,
    explain:
      "AEDF is a high-risk state in which delivery is planned after steroids, before the venous circulation fails, with the exact timing set by gestation and the unit's protocol. Waiting for reversal would mean acting after decompensation has begun.",
    rationale: [
      "Correct. Steroids, then planned delivery before venous decompensation.",
      "Wrong. Steroids need time to act and are part of the plan.",
      "Wrong. Waiting to 39 weeks with AEDF is unsafe.",
      "Wrong. Reversed flow is a later and worse stage.",
    ],
  },
  {
    topic: "doppler",
    q: "A ductus venosus waveform shows a reversed a-wave with an otherwise normal umbilical artery. What is the significance?",
    options: [
      "A late sign of cardiac decompensation, which is more ominous than an arterial abnormality alone",
      "A normal variant in the third trimester",
      "A marker of fetal anaemia",
      "A measurement error unless the umbilical artery is also abnormal",
    ],
    correct: 0,
    explain:
      "A reversed a-wave means atrial systole no longer produces forward flow in the ductus venosus, which reflects rising cardiac filling pressures. It is a late and ominous finding in placental insufficiency, and it can appear while the umbilical artery still looks acceptable.",
    rationale: [
      "Correct. Reversed a-wave is late decompensation and is ominous.",
      "Wrong. The a-wave should remain forward throughout.",
      "Wrong. Anaemia is assessed with the MCA-PSV.",
      "Wrong. It has real meaning independent of the umbilical artery.",
    ],
  },
  {
    topic: "doppler",
    q: "A renal artery Doppler shows turbulence at the origin with a peak systolic velocity of 240 cm/s and a post-stenotic parvus tardus waveform. What does the combination indicate?",
    options: [
      "A significant stenosis, with the parvus tardus pattern downstream confirming the haemodynamic effect",
      "A normal renal artery",
      "A renal vein thrombosis",
      "An artefact of the angle of insonation",
    ],
    correct: 0,
    explain:
      "A focal velocity increase at the origin with a damped downstream waveform is the classic duplex signature of a haemodynamic stenosis. The parvus tardus pattern is what distinguishes a stenosis that matters from an incidental velocity increase.",
    rationale: [
      "Correct. The focal jet with downstream damping indicates a significant stenosis.",
      "Wrong. The velocity is well above normal for a renal artery.",
      "Wrong. Venous thrombosis shows absent venous flow, not an arterial jet.",
      "Wrong. The two findings together are a recognised pattern.",
    ],
  },
  {
    topic: "doppler",
    q: "A carotid Doppler shows a PSV of 210 cm/s with a plaque at the bulb. What does the velocity add to the grey-scale finding?",
    options: [
      "It grades the degree of stenosis, which the plaque appearance alone cannot do",
      "It identifies the plaque as malignant",
      "It replaces the need to measure the plaque",
      "It confirms an occlusion",
    ],
    correct: 0,
    explain:
      "Grey-scale shows the plaque; the velocity across it grades the stenosis. An occlusion would show no flow, not a high velocity, which is why the two findings are complementary rather than substitutes.",
    rationale: [
      "Correct. Velocity grades the stenosis that the plaque creates.",
      "Wrong. Plaque is not malignant or benign in that sense.",
      "Wrong. Both the plaque and the velocity are reported.",
      "Wrong. Occlusion means no flow, not high velocity.",
    ],
  },
  {
    topic: "doppler",
    q: "A 26-week twin pregnancy: one twin has a UA-PI on the 99th centile and the other on the 50th. What is the appropriate approach?",
    options: [
      "Assess each twin separately with its own Doppler and fluid, and interpret the discordance in the context of chorionicity",
      "Average the two Dopplers for the pregnancy",
      "Apply the singleton thresholds to the pregnancy as a whole",
      "Assume both twins are equally affected",
    ],
    correct: 0,
    explain:
      "In twins each fetus has its own placental territory, so each needs its own assessment. Chorionicity determines how the placentas are shared and therefore how a discordant Doppler should be interpreted.",
    rationale: [
      "Correct. Separate assessment for each twin, read against chorionicity.",
      "Wrong. Averaging hides the affected twin.",
      "Wrong. Each twin is assessed against its own reference.",
      "Wrong. Discordance is precisely what must be characterised.",
    ],
  },
];
