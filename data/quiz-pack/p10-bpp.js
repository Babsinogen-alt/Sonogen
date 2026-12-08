/* Advanced pack 10 — The biophysical profile: its five components, the
   scoring that families hear, and the trap of a normal score with a
   reassuring-looking Doppler. */
module.exports = [
  {
    topic: "bpp",
    q: "A growth-restricted fetus at 28 weeks scores 8/10 for the biophysical profile, losing two points for absent fetal breathing. What is a reasonable next step?",
    options: [
      "Repeat the BPP within a few hours or start continuous monitoring, since breathing is cyclic and a single window can miss it",
      "Deliver immediately on the score alone",
      "Discharge with routine follow-up",
      "Ignore the score because BPP is not evidence-based",
    ],
    correct: 0,
    explain:
      "Fetal breathing is episodic, and normal episodes last about 30 minutes interspersed with absent periods. A single 30-minute observation without breathing is prolonged observation rather than a diagnosis, so a repeat or monitoring is the right response.",
    rationale: [
      "Correct. Breathing cycles, so repeat or monitor rather than delivering on one score.",
      "Wrong. One score with a cyclic variable is not a delivery indication.",
      "Wrong. A 8/10 with growth restriction needs continued surveillance.",
      "Wrong. The BPP is a validated assessment, with recognised limits.",
    ],
  },
  {
    topic: "bpp",
    q: "A growth-restricted fetus scores 6/10 with variable decelerations on cardiotocography. What does the combination mean?",
    options: [
      "The combination is more concerning than either alone, prompting further assessment and likely delivery",
      "A 6/10 is reassuring, so the decelerations can be ignored",
      "The BPP should be repeated weekly",
      "The CTG finding is irrelevant to the fetal state",
    ],
    correct: 0,
    explain:
      "A BPP of 6/10 with decelerations constitutes combined evidence of fetal compromise, and the management is urgent assessment rather than a routine repeat. Neither test is interpreted in isolation.",
    rationale: [
      "Correct. The combination is concerning and prompts urgent assessment.",
      "Wrong. 6/10 is equivocal, not reassuring.",
      "Wrong. A weekly interval with documented compromise is unsafe.",
      "Wrong. Decelerations are a sign of fetal state.",
    ],
  },
  {
    topic: "bpp",
    q: "What are the five components of the Manning biophysical profile?",
    options: [
      "Breathing, body movement, tone, amniotic fluid and the non-stress test",
      "Breathing, heart rate, tone, fluid and the umbilical artery PI",
      "Body movement, tone, fluid, heart rate and the MCA-PSV",
      "Breathing, movement, tone, fluid and the CPR",
    ],
    correct: 0,
    explain:
      "The Manning score combines four ultrasound observations — fetal breathing, gross body movement, limb tone and amniotic fluid volume — with the non-stress test, giving 2 points each for a maximum of 10. Doppler indices are not components.",
    rationale: [
      "Correct. The four ultrasound observations plus the non-stress test.",
      "Wrong. The umbilical artery PI is not a Manning component.",
      "Wrong. The MCA-PSV is not a component.",
      "Wrong. The CPR is not a component.",
    ],
  },
  {
    topic: "bpp",
    q: "A 34-week fetus has a BPP of 8/10 with a single deepest pocket of 1.6 cm and normal breathing, movement and tone. What does the fluid component add?",
    options: [
      "A reduced fluid volume in an otherwise reassuring BPP, which warrants closer surveillance",
      "Nothing, because 8/10 is reassuring overall",
      "A diagnosis of membrane rupture",
      "An indication for immediate delivery",
    ],
    correct: 0,
    explain:
      "Amniotic fluid is the most chronic of the BPP variables and can be reduced while the acute variables remain normal. A pocket under 2 cm with a reassuring score still calls for closer surveillance.",
    rationale: [
      "Correct. Reduced fluid needs closer surveillance even with a reassuring score.",
      "Wrong. The fluid component contributes to the total and to the interpretation.",
      "Wrong. PPROM is a clinical diagnosis confirmed by examination.",
      "Wrong. The other variables are normal and delivery is not immediate.",
    ],
  },
  {
    topic: "bpp",
    q: "How is the biophysical profile score interpreted at 2/10 with no fluid?",
    options: [
      "Strongly abnormal, prompting urgent delivery planning",
      "Equivocal, so repeat in a week",
      "Normal, because two points were given for tone",
      "A technical failure",
    ],
    correct: 0,
    explain:
      "A score of 4 or less, and particularly a score of 2, is strongly associated with asphyxia and is an indication for urgent assessment and delivery planning. Oligohydramnios adds to the picture.",
    rationale: [
      "Correct. A score this low is strongly abnormal.",
      "Wrong. A week is far too long.",
      "Wrong. The total, not one component, determines the interpretation.",
      "Wrong. A low score is not a technical failure.",
    ],
  },
  {
    topic: "bpp",
    q: "A 30-week fetus has a BPP of 10/10 but an absent ductus venosus a-wave. Which finding matters more, and why?",
    options: [
      "The venous Doppler, because a normal BPP can coexist with venous decompensation",
      "The BPP, because a perfect score overrides the Doppler",
      "Neither; the two are equivalent",
      "The BPP, because Doppler indices are not validated",
    ],
    correct: 0,
    explain:
      "The BPP's acute variables can appear normal while venous Doppler already shows decompensation, which is why Doppler is added in growth-restricted fetuses rather than replaced by the score. The most abnormal finding governs.",
    rationale: [
      "Correct. Venous Doppler can deteriorate before the BPP does.",
      "Wrong. A perfect score does not neutralise an abnormal venous Doppler.",
      "Wrong. They measure different things and are not interchangeable.",
      "Wrong. Doppler is validated and is part of FGR surveillance.",
    ],
  },
  {
    topic: "bpp",
    q: "A 26-week fetus has a BPP of 4/10. What is the correct approach to the score at this gestation?",
    options: [
      "Interpret it with gestation in mind, because the components are less reliable at extreme prematurity",
      "Treat it exactly as at term",
      "Ignore the score until 32 weeks",
      "Deliver immediately regardless of gestation",
    ],
    correct: 0,
    explain:
      "BPP components mature with gestation, and at 26 weeks the score must be interpreted with caution and with the clinical context. Delivery decisions weigh a very preterm gestation heavily, which is why the score is not the only input.",
    rationale: [
      "Correct. The score is interpreted with gestational age.",
      "Wrong. Term thresholds do not transfer directly.",
      "Wrong. BPP is used before 32 weeks, with interpretation caveats.",
      "Wrong. Gestation is central to the delivery decision.",
    ],
  },
  {
    topic: "bpp",
    q: "A BPP is performed and the fetus is in a quiet sleep state for the whole 30 minutes. What should be done?",
    options: [
      "Continue observation or rescan later, since sleep cycles can suppress movement and breathing",
      "Score the quiet state as abnormal and deliver",
      "Score it as 10/10 because sleep is normal",
      "Stop performing BPPs",
    ],
    correct: 0,
    explain:
      "Fetal behavioural states cycle, with quiet sleep lasting about 20–40 minutes. A score taken entirely within a quiet period may under-represent the fetus, so extended observation or a repeat is the appropriate response.",
    rationale: [
      "Correct. Continue or repeat, because sleep cycles suppress activity.",
      "Wrong. The state must be accounted for before acting.",
      "Wrong. A score requires observed activity, not an assumption.",
      "Wrong. The test remains useful.",
    ],
  },
  {
    topic: "bpp",
    q: "A patient asks why the BPP includes the amniotic fluid when the baby is moving well. What is the correct explanation?",
    options: [
      "Fluid reflects chronic placental function, while movement reflects the state in the last few minutes",
      "Fluid has no relation to placental function",
      "Fluid is included only to make the score out of ten",
      "Movement is the more chronic marker",
    ],
    correct: 0,
    explain:
      "The acute variables — breathing, movement and tone — change over minutes, while amniotic fluid volume changes over days and reflects chronic placental function. Combining them gives one score that covers both timescales.",
    rationale: [
      "Correct. Fluid is the chronic marker and the others are acute.",
      "Wrong. Fetal urine production depends on placental perfusion.",
      "Wrong. It is a physiological marker, not padding.",
      "Wrong. Movement is the acute marker.",
    ],
  },
  {
    topic: "bpp",
    q: "A BPP of 6/10 in a fetus with normal growth, normal Doppler and normal fluid. What is the reasonable plan?",
    options: [
      "Repeat the BPP, and look for a reversible cause such as maternal glucose or a sleep state",
      "Deliver at once",
      "Discharge with no follow-up",
      "Perform an MRI",
    ],
    correct: 0,
    explain:
      "An equivocal score with otherwise normal growth, Doppler and fluid is often a state or maternal-factor effect. A repeat after an interval is the standard response, with delivery reserved for persistent abnormality.",
    rationale: [
      "Correct. Repeat the BPP and look for a reversible cause.",
      "Wrong. The other parameters are normal.",
      "Wrong. An equivocal score needs follow-up.",
      "Wrong. MRI is not the next test for this problem.",
    ],
  },
  {
    topic: "bpp",
    q: "Which statement about the modified biophysical profile is correct?",
    options: [
      "It combines the non-stress test with the amniotic fluid index, dropping the four ultrasound observations",
      "It is the same as the Manning score",
      "It uses only Doppler indices",
      "It replaces the need for any ultrasound",
    ],
    correct: 0,
    explain:
      "The modified BPP pairs the non-stress test, an acute marker, with the amniotic fluid index, a chronic marker. It is faster to perform than the full Manning score and is used widely for antenatal surveillance.",
    rationale: [
      "Correct. NST plus AFI.",
      "Wrong. The Manning score has five components.",
      "Wrong. Doppler is not part of it.",
      "Wrong. The AFI requires ultrasound.",
    ],
  },
  {
    topic: "bpp",
    q: "A 38-week fetus has a BPP of 8/10 with reduced fluid and a normal non-stress test. What is the reasonable action?",
    options: [
      "Consider delivery, since reduced fluid at term with a reassuring acute assessment still carries risk",
      "Repeat weekly",
      "Discharge until 41 weeks",
      "Ignore the fluid because the NST is normal",
    ],
    correct: 0,
    explain:
      "At term, reduced amniotic fluid with an otherwise reassuring assessment is associated with an increased risk of cord compression and oligohydramnios-related compromise, so delivery is commonly considered rather than prolonged surveillance.",
    rationale: [
      "Correct. At term, reduced fluid commonly prompts delivery.",
      "Wrong. Weekly review is too infrequent at term with reduced fluid.",
      "Wrong. Prolonging to 41 weeks increases risk.",
      "Wrong. Fluid is a chronic marker and is not overridden by the NST.",
    ],
  },
  {
    topic: "bpp",
    q: "What does a BPP of 0/10 mean, and what is the first question to ask?",
    options: [
      "It is a critical result, and the first question is whether the observation was technically adequate and long enough",
      "It is a normal score",
      "It means the fetus is asleep and needs no action",
      "It is a scoring error in every case",
    ],
    correct: 0,
    explain:
      "A 0/10 is a critical result requiring immediate senior review and delivery planning. Before acting, the adequacy of the observation — duration, technique, maternal factors — must be confirmed, because a technically inadequate study can produce a falsely abnormal score.",
    rationale: [
      "Correct. Critical result, with technical adequacy checked first.",
      "Wrong. 0/10 is the worst possible score.",
      "Wrong. Sleep does not produce a genuinely absent score across all variables.",
      "Wrong. It is usually real, but adequacy must be confirmed.",
    ],
  },
  {
    topic: "bpp",
    q: "A woman with a preterm fetus at 29 weeks has a BPP of 6/10. Which factor most changes the management?",
    options: [
      "The gestational age, because the risks of preterm delivery weigh heavily against the score",
      "The mother's preference alone",
      "The time of day",
      "The machine used",
    ],
    correct: 0,
    explain:
      "At 29 weeks the neonatal risks of delivery are substantial, so an equivocal score is interpreted with more caution and with repeat assessment. Gestation is the dominant modifier of any delivery decision in preterm surveillance.",
    rationale: [
      "Correct. Gestation dominates the risk balance.",
      "Wrong. Preference matters but does not replace the clinical assessment.",
      "Wrong. Time of day has no bearing.",
      "Wrong. The machine does not change the interpretation.",
    ],
  },
];
