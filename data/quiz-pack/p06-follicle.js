/* Advanced pack 06 — Folliculometry and ovulation timing: the numbers behind
   the tracking screen. */
module.exports = [
  {
    topic: "follicle",
    q: "On day 12 a dominant follicle measures 17 mm and the endometrium is 8 mm with a triple-line pattern. What is the expected next step?",
    options: [
      "Continue serial scanning, expecting ovulation within a few days when the follicle reaches roughly 18–24 mm",
      "Trigger ovulation immediately in every cycle",
      "Declare the cycle anovulatory",
      "Stop tracking; the follicle is too small",
    ],
    correct: 0,
    explain:
      "A follicle of 17 mm on day 12 is developing normally. Pre-ovulatory follicles are typically 18–24 mm and grow about 1.5–2 mm per day in the late follicular phase, so a scan in a day or two is the logical step; the decision to trigger is clinical, not automatic.",
    rationale: [
      "Correct. Continue tracking; expect ovulation in a few days.",
      "Wrong. Triggering is a clinical decision with specific indications.",
      "Wrong. A growing follicle is the opposite of anovulation.",
      "Wrong. 17 mm on day 12 is on track.",
    ],
  },
  {
    topic: "follicle",
    q: "A follicle that was 16 mm yesterday measures 14 mm today. What is the most likely explanation?",
    options: [
      "Measurement variation between observers or planes — remeasure in the same plane and average dimensions",
      "The follicle is shrinking because of ovulation",
      "A corpus luteum has formed",
      "The ovary has torted",
    ],
    correct: 0,
    explain:
      "Follicles grow, they do not shrink by 2 mm overnight before ovulation. A decrease of that size usually reflects a different measurement plane or a different observer, so the same plane and the mean of two dimensions should be used for consistency.",
    rationale: [
      "Correct. Measurement variation; standardise the plane.",
      "Wrong. Ovulation produces a collapse and fluid, not a 2 mm reduction.",
      "Wrong. A corpus luteum has a different appearance and follows ovulation.",
      "Wrong. Torsion would produce pain and an enlarged oedematous ovary.",
    ],
  },
  {
    topic: "follicle",
    q: "On day 13 of a 29-day cycle the endometrium is 9 mm with a bright central line and two thin hypoechoic bands either side. What does that pattern indicate?",
    options: [
      "A trilaminar endometrium of the right thickness for the peri-ovulatory window",
      "A homogeneous hyperechoic single layer, which is the secretory pattern",
      "A thin 2 mm linear echo, which belongs to the early follicular phase",
      "An irregular cystic endometrium, which suggests hyperplasia",
    ],
    correct: 0,
    explain:
      "The trilaminar pattern reflects the oestrogen-driven proliferative change and is the classic peri-ovulatory appearance. A homogeneous hyperechoic pattern is more typical of the secretory phase.",
    rationale: [
      "Correct. The three lines are the trilaminar pattern, and 9 mm sits in the 7–11 mm peri-ovulatory range.",
      "Wrong. A homogeneous hyperechoic layer is the secretory appearance, which follows ovulation.",
      "Wrong. A thin linear endometrium belongs to the early follicular phase, not day 13.",
      "Wrong. Cystic change suggests pathology; what is described is three parallel lines.",
    ],
  },
  {
    topic: "follicle",
    q: "A patient has a 35-day cycle. When should follicle tracking start?",
    options: [
      "Around day 17–19, because ovulation is expected about 14 days before the next period",
      "Day 10, the same as a 28-day cycle",
      "Day 28",
      "Day 1",
    ],
    correct: 0,
    explain:
      "The luteal phase is relatively fixed at about 14 days, so in a 35-day cycle ovulation is expected around day 21, and tracking should begin a few days earlier — around day 17–19 — to catch the dominant follicle before it ovulates.",
    rationale: [
      "Correct. About day 17–19.",
      "Wrong. Day 10 would be too early and would miss the dominant follicle.",
      "Wrong. Day 28 is in the luteal phase.",
      "Wrong. No follicle is dominant on day 1.",
    ],
  },
  {
    topic: "follicle",
    q: "Free fluid is seen in the pouch of Douglas on the day after a follicle disappeared. What does this suggest?",
    options: [
      "Ovulation has occurred, with follicular fluid released into the peritoneum",
      "A ruptured ectopic pregnancy",
      "Pelvic inflammatory disease",
      "A normal finding unrelated to the cycle",
    ],
    correct: 0,
    explain:
      "A small amount of anechoic free fluid after follicular collapse is a recognised sign of ovulation. A large volume with echoes in a symptomatic patient would instead raise haemoperitoneum.",
    rationale: [
      "Correct. A small amount supports recent ovulation.",
      "Wrong. That would present with pain, a positive pregnancy test and a different fluid appearance.",
      "Wrong. PID would show tubal change and clinical signs.",
      "Wrong. It is cycle-related in this context, not incidental.",
    ],
  },
  {
    topic: "follicle",
    q: "The corpus luteum on day 20 appears as a thick-walled cyst with a ring of vascularity. What is the correct interpretation?",
    options: [
      "A normal corpus luteum; the peripheral ring of flow is characteristic",
      "A malignant adnexal mass",
      "An endometrioma",
      "An ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "The corpus luteum is a thick-walled, often crenulated cystic structure with a peripheral vascular ring, sometimes with internal echoes from haemorrhage. Recognising it prevents over-investigation of a normal physiological structure.",
    rationale: [
      "Correct. A normal corpus luteum with a peripheral ring.",
      "Wrong. The peripheral ring is typical of a corpus luteum, not malignancy.",
      "Wrong. An endometrioma shows ground-glass contents.",
      "Wrong. An ectopic pregnancy requires a positive hCG and a different adnexal appearance.",
    ],
  },
  {
    topic: "follicle",
    q: "An antral follicle count of 6 in total at day 3. What does it suggest?",
    options: [
      "Reduced ovarian reserve, with an expected lower response to stimulation",
      "Polycystic ovary morphology",
      "A normal reserve",
      "Imminent ovulation",
    ],
    correct: 0,
    explain:
      "An antral follicle count of 2–10 is generally considered low and indicates diminished ovarian reserve, with a correspondingly lower expected oocyte yield. PCOM requires 20 or more with modern transducers, or 12 or more by the Rotterdam criterion.",
    rationale: [
      "Correct. Reduced reserve.",
      "Wrong. That requires a high count.",
      "Wrong. A normal reserve is higher than this.",
      "Wrong. Antral follicles are 2–9 mm, not pre-ovulatory.",
    ],
  },
  {
    topic: "follicle",
    q: "Why is the antral follicle count done in the early follicular phase?",
    options: [
      "Before a dominant follicle emerges, so the count reflects the cohort available in that cycle",
      "Because follicles are largest on day 3",
      "Because the endometrium must be thick",
      "Because the ovaries are only visible then",
    ],
    correct: 0,
    explain:
      "In the early follicular phase the cohort of antral follicles is still uniform. Once a dominant follicle is selected, it suppresses the others and the count no longer reflects the reserve.",
    rationale: [
      "Correct. Before dominance, the cohort is still representative.",
      "Wrong. Follicles are smallest at the start of the cycle.",
      "Wrong. The endometrium is thin at this stage.",
      "Wrong. The ovaries are visible throughout the cycle.",
    ],
  },
  {
    topic: "follicle",
    q: "Two follicles reach 18 mm in the same cycle on clomiphene. What does this mean clinically?",
    options: [
      "A higher chance of a multiple pregnancy, which should be discussed before triggering",
      "Certainty of a twin pregnancy",
      "The cycle must be cancelled",
      "Ovulation will not occur",
    ],
    correct: 0,
    explain:
      "Multifollicular development raises the multiple-pregnancy risk. This is a counselling point before trigger or intercourse timing, not a mandated cancellation.",
    rationale: [
      "Correct. Increased multiple-pregnancy risk, to be discussed.",
      "Wrong. It increases the chance, it does not guarantee it.",
      "Wrong. Cancellation depends on the number of follicles and local protocol.",
      "Wrong. Ovulation is expected.",
    ],
  },
  {
    topic: "follicle",
    q: "A follicle of 26 mm persists on day 18 with a homogeneous endometrium and no free fluid. What should be considered?",
    options: [
      "A luteinised unruptured follicle, where the follicle fails to rupture despite hormonal changes",
      "Normal impending ovulation",
      "An ovarian malignancy",
      "An ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "A follicle that persists and enlarges without rupturing, with secretory endometrial change, suggests a luteinised unruptured follicle. The diagnosis is made by serial scanning showing no collapse.",
    rationale: [
      "Correct. Luteinised unruptured follicle.",
      "Wrong. Ovulation would normally have happened by this size.",
      "Wrong. Malignancy is not suggested by a simple persisting follicle.",
      "Wrong. Ectopic pregnancy requires a positive hCG.",
    ],
  },
  {
    topic: "follicle",
    q: "On day 21 the endometrium measures 13 mm and is homogeneous. In a natural cycle this is:",
    options: [
      "Compatible with the mid-luteal secretory phase",
      "Pathological in every case",
      "Too thick for any phase",
      "Evidence of hyperplasia",
    ],
    correct: 0,
    explain:
      "Secretory endometrium reaches roughly 7–16 mm and becomes homogeneous and hyperechoic. A single measurement in the luteal phase without abnormal bleeding does not diagnose hyperplasia.",
    rationale: [
      "Correct. Compatible with the secretory phase.",
      "Wrong. Thickness alone is not pathology.",
      "Wrong. It is within the secretory range.",
      "Wrong. Hyperplasia needs clinical and histological assessment.",
    ],
  },
  {
    topic: "follicle",
    q: "What does a follicle diameter increase of about 1.5–2 mm per day indicate?",
    options: [
      "Normal late follicular growth, with ovulation expected at roughly 18–24 mm",
      "Abnormally fast growth",
      "Imminent miscarriage",
      "A cystic degeneration",
    ],
    correct: 0,
    explain:
      "Late follicular growth is about 1.5–2 mm per day, and ovulation typically follows when the follicle reaches 18–24 mm. This growth rate is the basis for the interval between tracking scans.",
    rationale: [
      "Correct. Normal growth with ovulation at 18–24 mm.",
      "Wrong. It is the expected rate.",
      "Wrong. Growth rate has no bearing on miscarriage.",
      "Wrong. Cystic degeneration is not characterised by this growth pattern.",
    ],
  },
  {
    topic: "follicle",
    q: "A 4 cm simple cyst in a 24-year-old on day 8. What is the appropriate management?",
    options: [
      "Most likely a functional cyst; follow it up, and it will usually resolve within a few cycles",
      "Immediate surgery",
      "Assume malignancy",
      "Ignore it with no follow-up",
    ],
    correct: 0,
    explain:
      "Functional cysts are common in reproductive-age women and most resolve spontaneously. Follow-up avoids unnecessary surgery while confirming resolution.",
    rationale: [
      "Correct. Functional cyst with follow-up.",
      "Wrong. Surgery is not indicated for a simple functional cyst.",
      "Wrong. Simple morphology is reassuring.",
      "Wrong. The standard is to confirm resolution.",
    ],
  },
  {
    topic: "follicle",
    q: "Which endometrial pattern is associated with a poor response in an assisted cycle?",
    options: [
      "A thin, homogeneous endometrium that fails to develop a trilaminar pattern",
      "A trilaminar pattern of 9 mm",
      "A secretory pattern after ovulation",
      "A 5 mm endometrium on day 3",
    ],
    correct: 0,
    explain:
      "A thin endometrium that does not acquire a trilaminar appearance by the time of trigger is associated with lower implantation rates. A 5 mm endometrium on day 3 is normal for that stage.",
    rationale: [
      "Correct. A thin endometrium without a trilaminar pattern.",
      "Wrong. That is the favourable appearance.",
      "Wrong. The secretory pattern is expected after ovulation.",
      "Wrong. That is normal for early follicular phase.",
    ],
  },
  {
    topic: "follicle",
    q: "A patient reports a positive urinary LH surge on day 13 and the scan on day 15 shows the follicle still present at 19 mm. What is the likely explanation?",
    options: [
      "Ovulation usually follows the surge by about 24–36 hours, so the follicle may still be present at the time of the scan",
      "The LH surge was false",
      "The follicle is a cyst",
      "Ovulation has already happened",
    ],
    correct: 0,
    explain:
      "Ovulation occurs roughly 24–36 hours after the LH surge begins, so a scan within that window can still show an intact pre-ovulatory follicle. A repeat scan a day or two later would show collapse.",
    rationale: [
      "Correct. The timing is consistent with an imminent ovulation.",
      "Wrong. Home tests can be misleading, but the timing here is expected.",
      "Wrong. The follicle is the expected size.",
      "Wrong. Collapse has not been seen.",
    ],
  },
  {
    topic: "follicle",
    q: "Which structure should not be mistaken for a follicle?",
    options: [
      "A paraovarian cyst, which lies separate from the ovary and does not participate in the cycle",
      "A 3 mm antral follicle",
      "A 17 mm dominant follicle",
      "A collapsed post-ovulatory follicle",
    ],
    correct: 0,
    explain:
      "Paraovarian cysts lie in the broad ligament, separate from the ovarian parenchyma, and do not change with the cycle. Confirming the relationship to the ovary is what distinguishes them.",
    rationale: [
      "Correct. A paraovarian cyst.",
      "Wrong. Antral follicles are true follicles.",
      "Wrong. That is a dominant follicle.",
      "Wrong. That is the post-ovulatory appearance.",
    ],
  },
  {
    topic: "follicle",
    q: "On day 10 a 22 mm follicle is seen with a 4 mm endometrium and no trilaminar pattern. What is the concern?",
    options: [
      "The endometrium is thinner than expected for the follicular size, which may reflect an inadequate oestrogen response",
      "Ovulation has occurred",
      "The follicle is not dominant",
      "The cycle is normal in every respect",
    ],
    correct: 0,
    explain:
      "A dominant follicle normally drives endometrial thickening with a trilaminar pattern. A thin endometrium in the presence of a large follicle is a mismatch worth flagging, since endometrial development is part of the assessment.",
    rationale: [
      "Correct. The endometrium is thin relative to the follicle.",
      "Wrong. There is no collapse or free fluid.",
      "Wrong. 22 mm with growth is dominant.",
      "Wrong. The mismatch is the finding.",
    ],
  },
  {
    topic: "follicle",
    q: "A 30-year-old has a 60-day cycle and no dominant follicle on serial scans. What is the appropriate framing?",
    options: [
      "Oligo-anovulation, which needs clinical assessment rather than a scan-based diagnosis of PCOS",
      "Normal because cycles vary",
      "PCOS confirmed by ultrasound",
      "Ovarian failure confirmed",
    ],
    correct: 0,
    explain:
      "Absent ovulation on tracking indicates oligo-anovulation. PCOS is a clinical diagnosis requiring the Rotterdam combination and exclusion of other causes, and ovarian failure needs hormonal confirmation — neither is an ultrasound diagnosis.",
    rationale: [
      "Correct. Oligo-anovulation needing clinical assessment.",
      "Wrong. Sixty-day cycles with no ovulation are not normal.",
      "Wrong. Ultrasound alone cannot diagnose PCOS.",
      "Wrong. Ovarian failure is a hormonal diagnosis.",
    ],
  },
  {
    topic: "follicle",
    q: "Why does the app compute the expected ovulation day from cycle length rather than asking for an LH test?",
    options: [
      "Menstrual history is the information a patient has, and the calculation is only a starting point for tracking",
      "LH testing is inaccurate",
      "Ovulation cannot be detected by any other means",
      "The cycle length is irrelevant",
    ],
    correct: 0,
    explain:
      "The ovulation estimate uses the luteal-phase constant of about 14 days, which converts a known cycle length into an expected ovulation day. That estimate sets the first tracking scan; the scan then confirms what the calculation predicted.",
    rationale: [
      "Correct. History gives a starting estimate for tracking.",
      "Wrong. LH testing has a role; the calculation is a planning tool.",
      "Wrong. Ultrasound and LH testing both detect ovulation.",
      "Wrong. The cycle length is the input to the calculation.",
    ],
  },
  {
    topic: "follicle",
    q: "An ovary measures 6.0 × 3.5 × 3.5 cm with 18 follicles of 5 mm and no dominant follicle. Which statement is correct?",
    options: [
      "The volume is about 38 mL and the count exceeds the modern PCOM threshold, but PCOM is a morphological description, not a diagnosis",
      "This is a normal ovary for any age",
      "This confirms PCOS",
      "This indicates ovarian torsion",
    ],
    correct: 0,
    explain:
      "0.523 × 6.0 × 3.5 × 3.5 = 38.4 mL. Eighteen follicles with a volume of that size in a reproductive-age woman meets PCOM criteria, but PCOM is a description that must be combined with clinical and biochemical features before PCOS can be considered.",
    rationale: [
      "Correct. Large volume and high count, but PCOM is not a diagnosis.",
      "Wrong. The volume is well above the 10 mL upper limit.",
      "Wrong. Ultrasound cannot diagnose PCOS.",
      "Wrong. Torsion presents with acute pain and oedema.",
    ],
  },
  {
    topic: "follicle",
    q: "A woman on day 16 has a 26 mm follicle, a 12 mm endometrium and no free fluid. What is the concern?",
    options: [
      "A possible luteinised unruptured follicle, which is confirmed by continued tracking",
      "A normal pre-ovulatory follicle that will ovulate today",
      "An ovarian malignancy",
      "A cycle that has just ovulated",
    ],
    correct: 0,
    explain:
      "A follicle that reaches this size without collapsing, with a secretory endometrium and no free fluid, raises the possibility of a luteinised unruptured follicle. The diagnosis is by serial scanning showing continued presence rather than collapse.",
    rationale: [
      "Correct. Luteinised unruptured follicle is the concern, confirmed on follow-up.",
      "Wrong. Most follicles ovulate at 18–24 mm and this one has passed that range.",
      "Wrong. A single large follicle is not a malignancy.",
      "Wrong. Ovulation is marked by collapse and free fluid, neither of which is present.",
    ],
  },
  {
    topic: "follicle",
    q: "On day 9 a follicle measures 12 mm and on day 12 it measures 17 mm. What does the growth rate suggest?",
    options: [
      "Normal late follicular growth, with ovulation likely in the next few days",
      "Abnormally fast growth requiring intervention",
      "An anovulatory cycle",
      "A measurement error, because follicles do not grow that quickly",
    ],
    correct: 0,
    explain:
      "Growth of about 1.5–2 mm per day is the expected late follicular pattern, so 5 mm over three days fits. Ovulation typically follows when the follicle reaches 18–24 mm, which is a few days away.",
    rationale: [
      "Correct. The growth rate is normal for the late follicular phase.",
      "Wrong. This is the expected rate.",
      "Wrong. A growing dominant follicle is the opposite of anovulation.",
      "Wrong. Follicles do grow at roughly this rate.",
    ],
  },
  {
    topic: "follicle",
    q: "A 31-year-old has a 2.5 cm cyst with ground-glass contents and a normal ovary on the other side, day 21 of her cycle. Which reading is right?",
    options: [
      "The appearance suggests an endometrioma rather than a functional cyst, so follow-up is warranted",
      "It is a corpus luteum haemorrhagicum that needs no follow-up",
      "It is a simple cyst",
      "It is an ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "Ground-glass contents are characteristic of an endometrioma and do not fit a simple cyst. A lesion followed as a functional cyst that persists unchanged should be reclassified, which is why the description matters.",
    rationale: [
      "Correct. Ground-glass contents suggest an endometrioma and warrant follow-up.",
      "Wrong. A haemorrhagic corpus luteum has a reticular, not ground-glass, pattern.",
      "Wrong. A simple cyst is anechoic.",
      "Wrong. Ectopic pregnancy requires a positive hCG and a different appearance.",
    ],
  },
  {
    topic: "follicle",
    q: "A woman tracking ovulation has a 19 mm follicle on day 14, then a positive LH test the next morning. When is ovulation expected?",
    options: [
      "About 24–36 hours after the surge begins, so the following day or two",
      "Immediately at the moment of the surge",
      "About 5 days later",
      "Seven days later, at implantation",
    ],
    correct: 0,
    explain:
      "Ovulation follows the start of the LH surge by roughly 24–36 hours. That window is the basis for timed intercourse advice and for when a repeat scan would be expected to show follicular collapse.",
    rationale: [
      "Correct. 24–36 hours after the surge begins.",
      "Wrong. There is a delay between the surge and rupture.",
      "Wrong. Five days is well outside the window.",
      "Wrong. Implantation happens after ovulation, not instead of it.",
    ],
  },
  {
    topic: "follicle",
    q: "A 29-year-old has a 30 mm simple cyst on day 10 and a 4 mm endometrium without a trilaminar pattern. What does the mismatch suggest?",
    options: [
      "The endometrium is thin relative to the follicle, which may reflect an inadequate oestrogen response",
      "A normal cycle at this stage",
      "Ovulation has occurred",
      "The follicle is not functional",
    ],
    correct: 0,
    explain:
      "A dominant follicle normally drives endometrial thickening with a trilaminar pattern. A 4 mm endometrium with a 30 mm follicle is a mismatch worth reporting, because the endometrium is part of what the tracking is assessing.",
    rationale: [
      "Correct. The endometrium is thin for a follicle of this size.",
      "Wrong. The two measurements do not fit a normal cycle.",
      "Wrong. There is no collapse and no fluid.",
      "Wrong. The follicle is large; it is the endometrium that is lagging.",
    ],
  },
  {
    topic: "follicle",
    q: "Which of these would not be counted in an antral follicle count performed on day 3?",
    options: [
      "A follicle of 12 mm",
      "A follicle of 4 mm",
      "A follicle of 8 mm",
      "A follicle of 6 mm",
    ],
    correct: 0,
    explain:
      "Antral follicles are defined as 2–9 mm. A 12 mm follicle is already selected and is excluded from the count, which is why the count is performed before a dominant follicle emerges.",
    rationale: [
      "Correct. 12 mm is above the 2–9 mm antral range.",
      "Wrong. 4 mm is an antral follicle.",
      "Wrong. 8 mm is an antral follicle.",
      "Wrong. 6 mm is an antral follicle.",
    ],
  },
  {
    topic: "follicle",
    q: "A woman on clomiphene has three follicles of 18 mm or more at trigger. What should the discussion cover?",
    options: [
      "The multiple-pregnancy risk, before deciding whether to proceed",
      "That triplets are certain",
      "That the cycle must be abandoned in all cases",
      "That no follicle will ovulate",
    ],
    correct: 0,
    explain:
      "Multiple follicles raise the risk of a multiple pregnancy, and the number and the patient's preferences determine whether to proceed, coast or cancel. The counselling is the point, not an automatic cancellation.",
    rationale: [
      "Correct. Discuss the multiple-pregnancy risk before proceeding.",
      "Wrong. Three follicles increase the chance; they do not make it certain.",
      "Wrong. Cancellation is one option, not mandatory.",
      "Wrong. Follicles of this size are expected to ovulate.",
    ],
  },
  {
    topic: "follicle",
    q: "An ovary measures 6 × 4 × 4 cm with 25 follicles of 3–8 mm and no dominant follicle. What does this describe?",
    options: [
      "A volume of about 50 mL with a follicle count that meets PCOM criteria",
      "A normal ovary with a physiological cyst",
      "An ovary with reduced reserve",
      "An ovarian torsion",
    ],
    correct: 0,
    explain:
      "0.523 × 6 × 4 × 4 = 50.2 mL, and 25 follicles per ovary meets the modern PCOM threshold. PCOM is a morphological description that must be combined with clinical features before PCOS is considered.",
    rationale: [
      "Correct. About 50 mL with a high follicle count, meeting PCOM criteria.",
      "Wrong. The volume and count are both well outside normal limits.",
      "Wrong. A high count indicates the opposite of reduced reserve.",
      "Wrong. Torsion is an acute presentation with oedema.",
    ],
  },
  {
    topic: "follicle",
    q: "After ovulation the follicle is replaced by a structure with a thick irregular wall and peripheral flow. What is it, and what does its presence confirm?",
    options: [
      "A corpus luteum, which confirms that ovulation has taken place",
      "An endometrioma, which confirms endometriosis",
      "A dermoid, which confirms a teratoma",
      "A dominant follicle, which confirms ovulation is imminent",
    ],
    correct: 0,
    explain:
      "The corpus luteum forms from the ruptured follicle, has a thick irregular wall and a characteristic peripheral vascular ring, and its presence is evidence that ovulation occurred. Recognising it prevents a physiological structure being investigated as a mass.",
    rationale: [
      "Correct. The corpus luteum, and its presence confirms ovulation.",
      "Wrong. An endometrioma has ground-glass contents and does not appear after ovulation.",
      "Wrong. A dermoid has mixed echogenicity with shadowing.",
      "Wrong. The dominant follicle precedes ovulation, it does not follow it.",
    ],
  },
  {
    topic: "follicle",
    q: "A 32-year-old has a 3-day history of pelvic pain on day 14 and a 4 cm cyst with internal echoes and a fluid level. What is the most likely diagnosis?",
    options: [
      "A haemorrhagic functional cyst, which usually resolves",
      "An endometrioma",
      "A dermoid",
      "An ovarian malignancy",
    ],
    correct: 0,
    explain:
      "Mid-cycle pain with a cyst containing internal echoes and a fluid level is the classic presentation of a haemorrhagic functional cyst. Follow-up in a later cycle confirms resolution, and surgery is avoided.",
    rationale: [
      "Correct. Haemorrhagic functional cyst, usually resolving.",
      "Wrong. An endometrioma shows ground-glass echoes, not a fluid level.",
      "Wrong. A dermoid is echogenic with shadowing.",
      "Wrong. The morphology does not suggest malignancy.",
    ],
  },
];
