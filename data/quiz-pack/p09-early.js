/* Advanced pack 09 — Early pregnancy and the OB emergency: SRU lexicon,
   ectopic, molar pregnancy, vasa praevia, cord prolapse and PPH. */
module.exports = [
  {
    topic: "early",
    q: "A CRL of 9 mm with no cardiac activity on a transvaginal scan. What conclusion follows from the SRU criteria?",
    options: [
      "Diagnostic of early pregnancy loss, since CRL of 7 mm or more without cardiac activity meets the diagnostic criterion",
      "Concerning, but a repeat scan is mandatory",
      "Indeterminate",
      "A normal finding",
    ],
    correct: 0,
    explain:
      "The SRU 2024 lexicon retains the Doubilet thresholds: a CRL of 7 mm or more with no cardiac activity is diagnostic of early pregnancy loss, with no need for a repeat scan. A 'concerning' finding is one below the diagnostic threshold.",
    rationale: [
      "Correct. 9 mm exceeds the 7 mm diagnostic threshold.",
      "Wrong. Repeat scanning applies to findings below the diagnostic threshold.",
      "Wrong. The criterion is met, so it is no longer indeterminate.",
      "Wrong. Absent cardiac activity at that CRL is abnormal.",
    ],
  },
  {
    topic: "early",
    q: "A CRL of 4 mm with no cardiac activity on a transvaginal scan. What is the correct management?",
    options: [
      "Repeat the scan, since the CRL is below the 7 mm diagnostic threshold",
      "Diagnose early pregnancy loss",
      "Reassure and discharge",
      "Perform surgical evacuation",
    ],
    correct: 0,
    explain:
      "Below the diagnostic thresholds, absence of cardiac activity is not conclusive. A CRL under 7 mm with no cardiac activity is a 'concerning' finding requiring a repeat scan to demonstrate growth and cardiac activity.",
    rationale: [
      "Correct. Repeat scan; the threshold is not met.",
      "Wrong. The criterion for diagnosis is not met.",
      "Wrong. Reassurance without follow-up risks missing a loss.",
      "Wrong. Evacuation without a diagnosis is not justified.",
    ],
  },
  {
    topic: "early",
    q: "A gestational sac with a mean sac diameter of 26 mm and no visible embryo. What does the SRU 2024 lexicon say?",
    options: [
      "Diagnostic of early pregnancy loss, since an MSD of 25 mm or more without an embryo is a diagnostic criterion",
      "A repeat scan is needed",
      "This is an anembryonic pregnancy of uncertain significance",
      "It is a normal finding",
    ],
    correct: 0,
    explain:
      "The 25 mm MSD threshold without an embryo is unchanged. The lexicon also renames the condition: what used to be called a blighted ovum is now an anembryonic pregnancy.",
    rationale: [
      "Correct. Diagnostic at 25 mm or more.",
      "Wrong. The criterion is met.",
      "Wrong. It is a diagnosed anembryonic pregnancy, not a finding of uncertain significance.",
      "Wrong. No embryo at that sac size is abnormal.",
    ],
  },
  {
    topic: "early",
    q: "Which term has the SRU 2024 lexicon retired in favour of newer wording?",
    options: [
      "'Blighted ovum' — now anembryonic pregnancy",
      "'Gestational sac'",
      "'Crown-rump length'",
      "'Yolk sac'",
    ],
    correct: 0,
    explain:
      "The lexicon retires pregnancy failure in favour of early pregnancy loss and replaces blighted ovum with anembryonic pregnancy, missed abortion with embryonic or fetal demise, and heartbeat with cardiac activity. It also discourages viable, nonviable and living.",
    rationale: [
      "Correct. Blighted ovum becomes anembryonic pregnancy.",
      "Wrong. Gestational sac remains the term.",
      "Wrong. CRL remains the term.",
      "Wrong. Yolk sac remains the term.",
    ],
  },
  {
    topic: "early",
    q: "A woman with a positive pregnancy test has an empty uterus on TV scan and an adnexal mass separate from the ovary, with free fluid. What is the priority?",
    options: [
      "Suspected ectopic pregnancy — urgent gynaecological assessment with hCG correlation and a plan for surgical or medical management",
      "Early intrauterine pregnancy, repeat in 2 weeks",
      "Normal pregnancy",
      "Molar pregnancy",
    ],
    correct: 0,
    explain:
      "An extrauterine mass with an empty uterus and free fluid in a woman with a positive hCG is an ectopic pregnancy until proven otherwise. This is a time-critical diagnosis because of the risk of rupture and haemorrhage.",
    rationale: [
      "Correct. Urgent assessment for ectopic pregnancy.",
      "Wrong. A repeat in two weeks risks rupture.",
      "Wrong. The findings are abnormal.",
      "Wrong. A molar pregnancy shows a cystic intrauterine mass.",
    ],
  },
  {
    topic: "early",
    q: "Which finding is a reliable sign of an interstitial ectopic pregnancy?",
    options: [
      "An echogenic line extending from the endometrial cavity to the gestational sac in the cornual region",
      "A sac within the endometrial cavity",
      "A corpus luteum",
      "Free fluid alone",
    ],
    correct: 0,
    explain:
      "The interstitial line sign — a thin echogenic line from the cavity to the sac — is a recognised feature of an interstitial ectopic, which is dangerous because of the rich vascular supply of that region and its capacity to bleed catastrophically.",
    rationale: [
      "Correct. The interstitial line sign.",
      "Wrong. That describes an intrauterine pregnancy.",
      "Wrong. A corpus luteum is a normal ovarian finding.",
      "Wrong. Free fluid is non-specific.",
    ],
  },
  {
    topic: "early",
    q: "Which finding suggests a complete hydatidiform mole on ultrasound?",
    options: [
      "A cystic, 'snowstorm' intrauterine mass with no fetus and a markedly elevated hCG",
      "A normal gestational sac",
      "An empty uterus with free fluid",
      "A single fetal pole with cardiac activity",
    ],
    correct: 0,
    explain:
      "A complete mole shows a heterogeneous, cystic mass filling the cavity with no fetal parts, and the hCG is typically very high. A partial mole may show a fetus with an abnormal placenta, and the diagnosis is confirmed histologically.",
    rationale: [
      "Correct. The cystic snowstorm appearance with high hCG.",
      "Wrong. That is a normal pregnancy.",
      "Wrong. That suggests ectopic or completed loss.",
      "Wrong. A complete mole has no fetus.",
    ],
  },
  {
    topic: "early",
    q: "A bilobed placenta with vessels crossing the internal os. What is the diagnosis and risk?",
    options: [
      "Vasa praevia, with a high risk of fetal exsanguination if the membranes rupture",
      "Placenta praevia, with maternal haemorrhage only",
      "A normal variant",
      "Cord prolapse",
    ],
    correct: 0,
    explain:
      "Unprotected fetal vessels crossing the os are vasa praevia. Rupture of the membranes can tear them, and because the fetal blood volume is small, exsanguination can occur quickly — which is why antenatal diagnosis changes the delivery plan.",
    rationale: [
      "Correct. Vasa praevia with fetal exsanguination risk.",
      "Wrong. Praevia concerns the placental mass over the os, with maternal bleeding.",
      "Wrong. Vasa praevia is not a benign variant.",
      "Wrong. Cord prolapse is a separate intrapartum event.",
    ],
  },
  {
    topic: "early",
    q: "A diagnosis of vasa praevia is made at 30 weeks. What changes?",
    options: [
      "The pregnancy is planned for caesarean delivery in a unit with immediate neonatal transfusion available",
      "Nothing; vaginal delivery is still planned",
      "Delivery at 24 weeks",
      "Amniocentesis",
    ],
    correct: 0,
    explain:
      "Antenatal diagnosis of vasa praevia converts a sudden unpredictable intrapartum catastrophe into a planned caesarean with blood available for the neonate. This is the reason for targeted screening of at-risk placentas.",
    rationale: [
      "Correct. Planned caesarean with neonatal support.",
      "Wrong. Vaginal delivery risks fetal exsanguination.",
      "Wrong. The timing is individualised, not automatically at 24 weeks.",
      "Wrong. Amniocentesis is unrelated.",
    ],
  },
  {
    topic: "early",
    q: "A cord presentation is seen during labour with fetal bradycardia. What is the immediate action?",
    options: [
      "Relieve cord compression — elevate the presenting part, position the mother and arrange immediate delivery",
      "Await spontaneous delivery",
      "Perform a scan before acting",
      "Give tocolysis and send home",
    ],
    correct: 0,
    explain:
      "Cord prolapse is an obstetric emergency in which the cord is compressed between the presenting part and the pelvis, cutting off fetal oxygenation. Immediate manual elevation and delivery are required; imaging has no role at this point.",
    rationale: [
      "Correct. Relieve compression and deliver.",
      "Wrong. Time is the fetal brain.",
      "Wrong. The diagnosis is clinical in labour.",
      "Wrong. That would delay delivery.",
    ],
  },
  {
    topic: "early",
    q: "Which is the correct first-line imaging step in a woman with a positive pregnancy test and abdominal pain, to distinguish intrauterine from ectopic pregnancy?",
    options: [
      "Transvaginal ultrasound with correlation of the hCG level",
      "Transabdominal ultrasound only",
      "MRI",
      "CT",
    ],
    correct: 0,
    explain:
      "Transvaginal ultrasound is the first-line investigation. Correlating with hCG is essential because a very early intrauterine pregnancy may not be visible, and the discriminatory zone informs the interpretation.",
    rationale: [
      "Correct. TV scan with hCG correlation.",
      "Wrong. TV has higher resolution for early pregnancy.",
      "Wrong. MRI is a problem-solving tool, not first-line.",
      "Wrong. CT involves ionising radiation and is not first-line.",
    ],
  },
  {
    topic: "early",
    q: "An intrauterine gestational sac is seen but it is located in the lower uterine segment with an empty cavity above. What should be considered?",
    options: [
      "A caesarean scar ectopic pregnancy, which needs urgent specialist assessment",
      "A normal intrauterine pregnancy",
      "A cervical pregnancy only",
      "A completed miscarriage",
    ],
    correct: 0,
    explain:
      "A sac implanted in the lower uterine segment at the site of a previous caesarean scar is a scar ectopic, which carries a risk of uterine rupture and major haemorrhage, and needs specialist management.",
    rationale: [
      "Correct. Caesarean scar ectopic.",
      "Wrong. The location is abnormal.",
      "Wrong. A cervical ectopic is lower still, within the cervix.",
      "Wrong. The cavity above is empty, not the sac collapsed.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 9 weeks has a yolk sac of 8 mm. What does the SRU lexicon say?",
    options: [
      "A yolk sac over 7 mm is a concerning finding for early pregnancy loss, warranting follow-up",
      "It is diagnostic of early pregnancy loss",
      "It is normal",
      "It indicates a molar pregnancy",
    ],
    correct: 0,
    explain:
      "A yolk sac larger than 7 mm is listed among the findings concerning for early pregnancy loss, alongside a CRL under 7 mm with no cardiac activity, an MSD of 16–24 mm with no embryo, an empty amnion and an MSD minus CRL under 5 mm. Concerning findings prompt follow-up rather than immediate diagnosis.",
    rationale: [
      "Correct. Concerning; follow up.",
      "Wrong. Only the diagnostic criteria establish the diagnosis.",
      "Wrong. Over 7 mm is abnormal.",
      "Wrong. Molar pregnancy has a different appearance.",
    ],
  },
  {
    topic: "early",
    q: "Why does the SRU 2024 lexicon discourage the word 'viable'?",
    options: [
      "It conflates a scan finding with a prognosis, and the lexicon prefers descriptive terms such as 'intrauterine pregnancy with cardiac activity'",
      "Because viability cannot be assessed by ultrasound at all",
      "Because the term is legally protected",
      "Because it is a synonym for ectopic",
    ],
    correct: 0,
    explain:
      "A scan can show cardiac activity and normal development; it cannot promise that the pregnancy will continue. The lexicon replaces viable and nonviable with descriptive statements so the report states what was seen rather than what is predicted.",
    rationale: [
      "Correct. It conflates observation with prognosis.",
      "Wrong. Cardiac activity is directly observed.",
      "Wrong. It is not a legal term.",
      "Wrong. It has nothing to do with ectopic location.",
    ],
  },
  {
    topic: "early",
    q: "A placenta is low-lying at the 20-week scan. What is the appropriate follow-up?",
    options: [
      "Repeat the scan in the third trimester, since most low-lying placentas resolve with uterine growth",
      "Diagnose placenta praevia permanently",
      "Immediate caesarean",
      "No follow-up",
    ],
    correct: 0,
    explain:
      "At 20 weeks the uterus has not finished growing, and most low-lying placentas appear to migrate away from the os as the lower segment forms. A third-trimester scan is what establishes praevia.",
    rationale: [
      "Correct. Re-scan in the third trimester.",
      "Wrong. Most low-lying placentas resolve as the lower segment grows.",
      "Wrong. There is no indication at 20 weeks.",
      "Wrong. Follow-up is required.",
    ],
  },
  {
    topic: "early",
    q: "Which ultrasound finding supports the diagnosis of a retained product of conception?",
    options: [
      "An echogenic mass within the cavity with internal vascularity, in a woman with ongoing bleeding and an empty uterus on earlier scanning",
      "A thin, regular endometrium",
      "A normal gestational sac",
      "Free fluid in the pouch of Douglas alone",
    ],
    correct: 0,
    explain:
      "Retained tissue appears as an echogenic intracavitary mass, and internal vascularity on colour Doppler helps distinguish it from a blood clot. The lexicon now prefers incomplete early pregnancy loss, with retained products of conception still acceptable.",
    rationale: [
      "Correct. An echogenic vascular intracavitary mass.",
      "Wrong. That suggests complete resolution.",
      "Wrong. A normal sac is a pregnancy, not retained tissue.",
      "Wrong. Free fluid alone is non-specific.",
    ],
  },
  {
    topic: "early",
    q: "A pseudo-sac is suspected on ultrasound. What is the modern term and what does it indicate?",
    options: [
      "Intracavitary fluid — a small fluid collection in the cavity associated with an ectopic pregnancy, not a true gestational sac",
      "A true gestational sac",
      "A molar pregnancy",
      "A fibroid",
    ],
    correct: 0,
    explain:
      "The lexicon replaces pseudosac with intracavitary fluid. It is a small, often irregular fluid collection without a yolk sac or double decidual sign, and it is associated with ectopic pregnancy rather than being a pregnancy itself.",
    rationale: [
      "Correct. Intracavitary fluid associated with ectopic pregnancy.",
      "Wrong. It lacks the features of a true sac.",
      "Wrong. Molar change is different.",
      "Wrong. A fibroid is a solid myometrial lesion.",
    ],
  },
  {
    topic: "early",
    q: "Which of these is a diagnostic criterion for early pregnancy loss in the SRU 2024 lexicon?",
    options: [
      "No cardiac activity at a CRL of 7 mm or more",
      "A yolk sac of 5 mm",
      "An MSD of 20 mm with no embryo",
      "A CRL of 5 mm with no cardiac activity",
    ],
    correct: 0,
    explain:
      "The diagnostic criteria are a CRL of 7 mm or more with no cardiac activity, an MSD of 25 mm or more with no embryo, and no cardiac activity at or beyond 11 weeks 0 days. The other values fall into the concerning range.",
    rationale: [
      "Correct. CRL 7 mm or more with no cardiac activity.",
      "Wrong. A 5 mm yolk sac is within normal limits.",
      "Wrong. The MSD threshold is 25 mm.",
      "Wrong. That is concerning, not diagnostic.",
    ],
  },
  {
    topic: "early",
    q: "A 35-year-old with a history of two caesareans has a low-lying placenta and anterior uterine wall thinning at 32 weeks. What is the concern?",
    options: [
      "Placenta accreta spectrum with a high risk of massive haemorrhage at delivery",
      "A normal finding",
      "Vasa praevia",
      "Cord prolapse",
    ],
    correct: 0,
    explain:
      "Prior caesareans with an anterior low-lying placenta and myometrial thinning is the classic risk profile for accreta spectrum, which requires delivery planning in a specialist centre with blood products and a multidisciplinary team.",
    rationale: [
      "Correct. Accreta spectrum.",
      "Wrong. The combination is high risk.",
      "Wrong. Vasa praevia concerns fetal vessels over the os.",
      "Wrong. Cord prolapse is an intrapartum event.",
    ],
  },
  {
    topic: "early",
    q: "A 31-year-old, 7 weeks by dates, has a fever, pelvic pain and an adnexal mass with a thick wall and internal echoes. What does the picture demand?",
    options: [
      "Urgent assessment for a tubo-ovarian abscess alongside the possibility of an ectopic pregnancy",
      "Reassurance that a thick-walled mass is a corpus luteum",
      "Elective surgery booked for the following month",
      "A repeat scan in six weeks",
    ],
    correct: 0,
    explain:
      "In a woman of reproductive age with fever, pain and a complex adnexal mass, a tubo-ovarian abscess is the leading concern, and a pregnancy test plus hCG is required because an ectopic pregnancy can present the same way. Both are time-sensitive.",
    rationale: [
      "Correct. TOA and ectopic pregnancy both need urgent assessment.",
      "Wrong. A corpus luteum does not explain fever and pain with a thick-walled complex mass.",
      "Wrong. This is an acute presentation, not an elective one.",
      "Wrong. Waiting six weeks risks rupture or sepsis.",
    ],
  },
  {
    topic: "early",
    q: "Which finding in a first-trimester scan changes a 'concerning' label into a diagnostic one?",
    options: [
      "CRL reaching 7 mm or more with no cardiac activity",
      "A yolk sac of 5 mm with an embryo of 3 mm",
      "An MSD of 20 mm with no embryo",
      "A single measurement of an empty sac on a transabdominal scan",
    ],
    correct: 0,
    explain:
      "The diagnostic criteria are CRL of 7 mm or more with no cardiac activity, MSD of 25 mm or more with no embryo, and no cardiac activity at 11w0d or beyond. Everything below those numbers is concerning and calls for a repeat scan, not a diagnosis.",
    rationale: [
      "Correct. Reaching the 7 mm CRL without cardiac activity is diagnostic.",
      "Wrong. A 5 mm yolk sac with a 3 mm embryo is within normal limits for an early pregnancy.",
      "Wrong. The MSD threshold for diagnosis is 25 mm.",
      "Wrong. Transabdominal measurement is not the reference technique and a single view is not enough.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 9 weeks has a positive pregnancy test, an empty uterus, and a small amount of anechoic fluid in the cavity. What is that fluid and why does it matter?",
    options: [
      "Intracavitary fluid associated with an ectopic pregnancy, not a true gestational sac",
      "A definitive gestational sac, so the pregnancy is intrauterine",
      "A sign of a molar pregnancy",
      "An artefact that should be ignored",
    ],
    correct: 0,
    explain:
      "The 2024 lexicon replaces pseudosac with intracavitary fluid: a small irregular collection without a yolk sac or a double decidual sign. It is associated with ectopic pregnancy, and calling it a sac is the error that delays the diagnosis.",
    rationale: [
      "Correct. It is intracavitary fluid and it raises the concern for ectopic pregnancy.",
      "Wrong. A true sac shows a decidual reaction and, in time, a yolk sac.",
      "Wrong. Molar change produces a cystic mass, not a small fluid collection.",
      "Wrong. It is a real finding with a specific association.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 11 weeks has a CRL of 45 mm and no cardiac activity. Which statement is correct?",
    options: [
      "This meets a diagnostic criterion for early pregnancy loss at this gestation",
      "A repeat scan in two weeks is required before any conclusion",
      "The embryo is too small to assess cardiac activity",
      "The finding is concerning but not diagnostic",
    ],
    correct: 0,
    explain:
      "A CRL of 45 mm is far above the 7 mm threshold, and no cardiac activity at that size is diagnostic of early pregnancy loss. The 11w0d criterion covers fetuses assessed by gestational age rather than CRL, and this scan meets both routes.",
    rationale: [
      "Correct. The 7 mm threshold is exceeded many times over, so the diagnosis is made.",
      "Wrong. Repeat scanning is for findings below the diagnostic threshold.",
      "Wrong. Cardiac activity is expected well before 45 mm.",
      "Wrong. The criterion is met, so it is diagnostic.",
    ],
  },
  {
    topic: "early",
    q: "Which of these is a concerning finding for early pregnancy loss rather than a diagnostic one?",
    options: [
      "An empty amnion next to a yolk sac",
      "An MSD of 30 mm with no embryo",
      "No cardiac activity at 12 weeks",
      "A CRL of 12 mm with no cardiac activity",
    ],
    correct: 0,
    explain:
      "An empty amnion — an amnion with no embryo in it — is listed among the findings concerning for early pregnancy loss. The 30 mm MSD, the 12-week absence of cardiac activity and the 12 mm CRL all meet diagnostic criteria.",
    rationale: [
      "Correct. An empty amnion is a concerning finding that needs follow-up.",
      "Wrong. Over 25 mm without an embryo is diagnostic.",
      "Wrong. No cardiac activity at or beyond 11w0d is diagnostic.",
      "Wrong. A CRL of 12 mm exceeds the 7 mm diagnostic threshold.",
    ],
  },
  {
    topic: "early",
    q: "A 22-year-old has a positive hCG, a 3 cm adnexal mass separate from the ovary, and free fluid. What is the safest framing of the report?",
    options: [
      "Suspected ectopic pregnancy, with the findings listed and urgent clinical correlation requested",
      "A definite ectopic pregnancy, so management can be planned from the scan alone",
      "An ovarian cyst, with a repeat in six weeks",
      "A normal early pregnancy, since the uterus was not fully seen",
    ],
    correct: 0,
    explain:
      "The report states what is seen and what it suggests: an extrauterine mass with free fluid in a woman with a positive hCG is a suspected ectopic until excluded. Management — expectant, medical or surgical — is a clinical decision made with hCG trends and symptoms.",
    rationale: [
      "Correct. Suspected ectopic pregnancy with urgent correlation is the honest framing.",
      "Wrong. The scan raises the diagnosis; it does not by itself choose the management.",
      "Wrong. This presentation is not safe to defer for six weeks.",
      "Wrong. An incomplete view does not make an extrauterine mass normal.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 8 weeks has a gestational sac with a yolk sac but no embryo on two scans 11 days apart. Which SRU criterion applies?",
    options: [
      "No embryo 11 days or more after a sac with a yolk sac is diagnostic of early pregnancy loss",
      "The pregnancy is normal because the sac is growing",
      "A further scan is needed before any conclusion",
      "The finding indicates an ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "The interval criteria are unchanged: 11 days or more after a sac with a yolk sac with no embryo, or 2 weeks or more after a sac without a yolk sac, is diagnostic. The yolk sac version is the shorter interval because the expected appearance of an embryo comes sooner once a yolk sac is present.",
    rationale: [
      "Correct. The 11-day interval after a yolk sac is a diagnostic criterion.",
      "Wrong. A growing sac without an embryo at this interval is not a normal pregnancy.",
      "Wrong. The interval criterion is met.",
      "Wrong. The sac is intrauterine, so this is not ectopic.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 10 weeks has a CRL of 30 mm, cardiac activity, and a small subchorionic haematoma. What is the correct interpretation?",
    options: [
      "A live early pregnancy with a small haematoma, which is a finding to describe and follow rather than a diagnosis of loss",
      "An inevitable miscarriage",
      "A molar pregnancy",
      "A normal finding that needs no mention",
    ],
    correct: 0,
    explain:
      "Cardiac activity at a CRL of 30 mm means a live pregnancy. A subchorionic haematoma is associated with an increased risk of bleeding and loss, but a small one often resolves, and it is described rather than converted into a diagnosis.",
    rationale: [
      "Correct. A live pregnancy with a finding to describe and follow.",
      "Wrong. Cardiac activity means the pregnancy is not lost.",
      "Wrong. Molar change looks entirely different.",
      "Wrong. It is a real finding that should be reported.",
    ],
  },
  {
    topic: "early",
    q: "A 28-year-old has an intrauterine pregnancy with cardiac activity and a coexisting adnexal mass. What must be excluded before the mass is assumed to be a corpus luteum?",
    options: [
      "A heterotopic pregnancy, which is more common with assisted conception",
      "A molar pregnancy",
      "An ovarian torsion",
      "A fibroid",
    ],
    correct: 0,
    explain:
      "An intrauterine pregnancy does not exclude an ectopic pregnancy — heterotopic pregnancy is uncommon spontaneously but markedly more frequent after assisted reproduction. The adnexal mass is therefore assessed on its own features rather than assumed to be luteal.",
    rationale: [
      "Correct. Heterotopic pregnancy must be considered, especially after ART.",
      "Wrong. Molar pregnancy is an intrauterine diagnosis.",
      "Wrong. Torsion is a separate acute presentation, not what the mass must be distinguished from.",
      "Wrong. Fibroids are uterine, not adnexal.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 6 weeks has an MSD of 18 mm with no embryo and no yolk sac. What is the correct action?",
    options: [
      "Repeat the scan, since 18 mm is below the 25 mm diagnostic threshold",
      "Diagnose an anembryonic pregnancy",
      "Arrange surgical evacuation",
      "Reassure and discharge with no follow-up",
    ],
    correct: 0,
    explain:
      "An MSD of 16–24 mm without an embryo is a concerning finding, not a diagnostic one. The diagnostic threshold is 25 mm, so the correct action is a repeat scan to demonstrate development or its absence.",
    rationale: [
      "Correct. Below the diagnostic threshold, so repeat the scan.",
      "Wrong. The diagnosis requires 25 mm or more.",
      "Wrong. Evacuation without a diagnosis is not justified.",
      "Wrong. Concerning findings need follow-up.",
    ],
  },
  {
    topic: "early",
    q: "A 27-year-old with a 5 cm left ovarian dermoid is admitted with acute pain. What is the main concern, and why does her age matter?",
    options: [
      "Torsion or rupture of the dermoid, which is a risk at any age but more likely with a mass over 5 cm",
      "Malignant transformation, which is the usual cause of pain at her age",
      "An ectopic pregnancy, which can be excluded by the dermoid's appearance",
      "Nothing; dermoids are always asymptomatic until they infringe on the bladder",
    ],
    correct: 0,
    explain:
      "Teratomas are associated with torsion and rupture, and the risk rises with size. Malignant transformation is rare and occurs mainly in postmenopausal women, so it is not the concern in an acute presentation at 27.",
    rationale: [
      "Correct. Torsion or rupture is the acute risk, and size over 5 cm increases it.",
      "Wrong. Malignant change is rare and more common after menopause.",
      "Wrong. A dermoid's appearance does not exclude a coexisting pregnancy.",
      "Wrong. Dermoids can cause acute pain from torsion or rupture.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 6 weeks has a gestational sac in the lower uterine segment and two prior caesarean sections. What is the concern?",
    options: [
      "A caesarean scar ectopic pregnancy, which needs specialist management",
      "A normal low implantation that will migrate upward",
      "A cervical ectopic pregnancy",
      "A complete miscarriage",
    ],
    correct: 0,
    explain:
      "A sac implanted in the lower uterine segment at a prior scar is a scar ectopic. It can invade the myometrium and cause major haemorrhage or uterine rupture, so it needs specialist assessment rather than routine follow-up.",
    rationale: [
      "Correct. A scar ectopic, needing specialist management.",
      "Wrong. Sacs do not migrate upward from the lower segment.",
      "Wrong. A cervical ectopic is lower still, inside the cervix.",
      "Wrong. The sac is present and in the wrong place, which is not a completed miscarriage.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 9 weeks has a CRL of 25 mm and a heart rate of 75 bpm. What is the correct interpretation?",
    options: [
      "Bradycardia at this gestation is strongly associated with early pregnancy loss",
      "A normal rate, since the rate is below 100 early on",
      "A rate that cannot be interpreted before 12 weeks",
      "Evidence of a chromosomal abnormality in itself",
    ],
    correct: 0,
    explain:
      "Early fetal heart rate rises with gestation, and bradycardia at a CRL that should show a rate above about 100–120 bpm is strongly associated with loss. It is a prognostic finding, which is exactly what the lexicon insists should be described as such rather than as a diagnosis.",
    rationale: [
      "Correct. Bradycardia at this size carries a poor prognosis.",
      "Wrong. The rate should be higher by a CRL of 25 mm.",
      "Wrong. Fetal heart rate is measured and interpreted from the first trimester.",
      "Wrong. A slow rate is not itself a chromosomal diagnosis.",
    ],
  },
  {
    topic: "early",
    q: "A woman with a positive pregnancy test has a 2 cm adnexal mass with a yolk sac inside it. What does that establish?",
    options: [
      "A definite ectopic pregnancy, since a yolk sac outside the uterus confirms implantation there",
      "A corpus luteum with a cyst",
      "A heterotopic pregnancy",
      "A presumed ectopic that still needs a repeat scan",
    ],
    correct: 0,
    explain:
      "Visualising a yolk sac within an extrauterine mass establishes the diagnosis of ectopic pregnancy, rather than merely raising suspicion. It is one of the few first-trimester findings that ends the differential.",
    rationale: [
      "Correct. A yolk sac outside the uterus confirms the implantation site.",
      "Wrong. A corpus luteum does not contain a yolk sac.",
      "Wrong. Heterotopic means a coexisting intrauterine pregnancy, which is not described here.",
      "Wrong. The yolk sac converts a suspicion into a diagnosis.",
    ],
  },
  {
    topic: "early",
    q: "At 13 weeks the placenta lies over the internal os. What is the correct description, and what follow-up applies?",
    options: [
      "Placenta praevia at this gestation, with a repeat scan in the third trimester",
      "A normal placental position that needs no comment",
      "Placenta accreta, which can be diagnosed now",
      "A low-lying placenta that cannot change",
    ],
    correct: 0,
    explain:
      "A placenta covering the os at the end of the first trimester is described as praevia, but most resolve as the lower segment forms. Accreta spectrum requires additional features and is not diagnosed from position alone.",
    rationale: [
      "Correct. Describe praevia and re-scan in the third trimester.",
      "Wrong. Placental position is reported and abnormal positions are followed.",
      "Wrong. Accreta needs lacunae, loss of the clear zone or bladder involvement.",
      "Wrong. Most low placentas change as the uterus grows.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 10 weeks has a uterine cavity filled with a cystic mass and no fetus, and a very high hCG. What is the diagnosis and the key risk?",
    options: [
      "A complete hydatidiform mole, with the risk of persistent trophoblastic disease and choriocarcinoma",
      "A missed miscarriage with retained tissue",
      "A partial mole, which always contains a fetus",
      "An ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "A complete mole fills the cavity with cystic tissue without fetal parts and produces a markedly elevated hCG. The important risk is persistent trophoblastic disease, which is why hCG surveillance follows evacuation.",
    rationale: [
      "Correct. Complete mole with the risk of persistent trophoblastic disease.",
      "Wrong. Retained tissue does not produce a snowstorm cavity with a very high hCG.",
      "Wrong. A partial mole may contain a fetus; a complete mole does not.",
      "Wrong. The abnormality is intrauterine.",
    ],
  },
  {
    topic: "early",
    q: "A 33-year-old at 12 weeks has a placenta with multiple lacunae and a loss of the normal retroplacental clear zone, with no prior caesarean. What does this mean?",
    options: [
      "Features suspicious for accreta spectrum, which need specialist assessment even without a prior scar",
      "A normal placenta",
      "Certainty of placenta praevia",
      "A placental infarction",
    ],
    correct: 0,
    explain:
      "Prior caesarean and praevia are the strongest risk factors, but the morphological signs of accreta — lacunae, loss of the clear zone, bladder involvement — can occur without them. The finding prompts specialist assessment rather than dismissal on the basis of a negative history.",
    rationale: [
      "Correct. The signs are suspicious and need specialist assessment.",
      "Wrong. Lacunae with loss of the clear zone are not normal.",
      "Wrong. Praevia is about position over the os.",
      "Wrong. Infarction does not produce these features.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 7 weeks has a gestational sac, a yolk sac, and a fetal pole of 3 mm with no cardiac activity. What is the right next step?",
    options: [
      "Repeat the scan, since a 3 mm pole is well below the diagnostic threshold",
      "Diagnose early pregnancy loss now",
      "Arrange evacuation",
      "Discharge with no follow-up",
    ],
    correct: 0,
    explain:
      "Below a CRL of 7 mm the absence of cardiac activity is not diagnostic, and a 3 mm pole may be at the very start of visible cardiac activity. The correct step is a repeat scan after an interval.",
    rationale: [
      "Correct. Repeat the scan; 3 mm is below the diagnostic threshold.",
      "Wrong. The criterion is 7 mm or more.",
      "Wrong. Evacuation without a diagnosis is not justified.",
      "Wrong. A concerning finding needs follow-up.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 33 weeks has painless vaginal bleeding with a placenta over the internal os. What is the immediate priority?",
    options: [
      "Assess maternal and fetal stability, avoid a digital vaginal examination, and involve senior obstetric staff",
      "Perform a speculum examination to see the bleeding source",
      "Send home with iron tablets",
      "Arrange an outpatient scan in two weeks",
    ],
    correct: 0,
    explain:
      "In suspected placenta praevia, a digital examination can provoke catastrophic bleeding. The priority is stability, avoidance of vaginal examination, and senior involvement with imaging to define placental position.",
    rationale: [
      "Correct. Stability first, no digital examination, senior involvement.",
      "Wrong. Instrumental examination risks provoking haemorrhage.",
      "Wrong. Painless bleeding with praevia is not an outpatient problem.",
      "Wrong. This is an acute presentation.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 20 weeks has an incidentally detected 5 cm simple ovarian cyst with a normal pregnancy. What is the appropriate management?",
    options: [
      "Describe it, and follow it with ultrasound unless it causes symptoms or complications",
      "Remove it at 20 weeks",
      "Ignore it completely",
      "Deliver early because of the cyst",
    ],
    correct: 0,
    explain:
      "Most simple cysts in pregnancy are functional and resolve, and surgery carries its own risks. The standard is description and follow-up, reserving intervention for torsion, rupture, rapid growth or features suggesting malignancy.",
    rationale: [
      "Correct. Describe and follow unless there are complications.",
      "Wrong. Asymptomatic simple cysts do not need antenatal surgery.",
      "Wrong. It should be described and followed.",
      "Wrong. There is no delivery indication.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 7 weeks has a gestational sac of 20 mm with a yolk sac and no embryo. What is the correct classification?",
    options: [
      "A concerning finding that requires a repeat scan",
      "A diagnostic early pregnancy loss",
      "A normal pregnancy at this sac size",
      "An ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "An MSD of 16–24 mm without an embryo is a concerning finding. The diagnostic threshold is 25 mm, so this scan calls for a repeat rather than a conclusion.",
    rationale: [
      "Correct. Concerning, so repeat the scan.",
      "Wrong. The diagnostic MSD threshold is 25 mm.",
      "Wrong. At 20 mm an embryo should usually be visible.",
      "Wrong. The sac is intrauterine.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 12 weeks has a CRL of 55 mm and a heart rate of 165 bpm. What does the report say?",
    options: [
      "An intrauterine pregnancy with cardiac activity present and a normal rate for this gestation",
      "A viable pregnancy, that is, one guaranteed to continue",
      "Tachycardia requiring urgent review",
      "A pregnancy that cannot be assessed before 20 weeks",
    ],
    correct: 0,
    explain:
      "A rate of 165 bpm is within the normal range at this gestation, and the report describes cardiac activity rather than predicting the outcome. The lexicon discourages viable, because a scan cannot promise the pregnancy will continue.",
    rationale: [
      "Correct. Cardiac activity present, with a normal rate.",
      "Wrong. The lexicon discourages viable for exactly that reason.",
      "Wrong. 165 bpm is a normal first-trimester rate.",
      "Wrong. The first trimester is when this is assessed.",
    ],
  },
  {
    topic: "early",
    q: "A woman with a positive pregnancy test has an empty uterus, no adnexal mass and free fluid. What is the appropriate next step?",
    options: [
      "Correlate with serial hCG and keep the pregnancy of unknown location under surveillance",
      "Discharge with reassurance",
      "Diagnose a completed miscarriage",
      "Arrange an elective scan in three months",
    ],
    correct: 0,
    explain:
      "A pregnancy of unknown location — positive hCG with no visible pregnancy — needs serial hCG and follow-up scanning, because it may become a viable intrauterine pregnancy, a failing one or an ectopic. Free fluid adds to the concern.",
    rationale: [
      "Correct. Serial hCG with continued surveillance.",
      "Wrong. An undiagnosed pregnancy of unknown location is not safe to discharge.",
      "Wrong. A completed miscarriage needs a falling hCG and a thin endometrium.",
      "Wrong. That delay could allow an ectopic to rupture.",
    ],
  },
  {
    topic: "early",
    q: "Which statement about the 2024 SRU lexicon's interval criteria is correct?",
    options: [
      "Two weeks after a sac without a yolk sac, or 11 days after a sac with one, with no embryo, is diagnostic",
      "Both intervals are now one week",
      "The interval criteria were abolished",
      "The intervals apply only after 10 weeks",
    ],
    correct: 0,
    explain:
      "The interval criteria are unchanged: 2 weeks or more after a sac without a yolk sac, or 11 days or more after a sac with a yolk sac, with no embryo, is diagnostic of early pregnancy loss.",
    rationale: [
      "Correct. Two weeks without a yolk sac, 11 days with one.",
      "Wrong. The intervals were not shortened.",
      "Wrong. They remain part of the lexicon.",
      "Wrong. They apply in early pregnancy.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 34 weeks has a low-lying placenta and painless bleeding. What must be avoided, and why?",
    options: [
      "A digital vaginal examination, because it can provoke catastrophic haemorrhage",
      "Any ultrasound, because it displaces the placenta",
      "All maternal observation, because it is not relevant",
      "Corticosteroids, because they worsen bleeding",
    ],
    correct: 0,
    explain:
      "In suspected placenta praevia a digital examination can disturb the placenta over the os and cause major haemorrhage. Assessment is by history, observation and imaging, with senior obstetric involvement.",
    rationale: [
      "Correct. Avoid a digital examination.",
      "Wrong. Ultrasound is the imaging method used to locate the placenta.",
      "Wrong. Maternal observation is essential.",
      "Wrong. Steroids may be indicated for anticipated preterm delivery.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 9 weeks has a gestational sac with a yolk sac and no embryo, and the sac measures 14 mm. What is the correct interpretation?",
    options: [
      "Within the range where an embryo may not yet be visible, so a repeat scan is appropriate",
      "Diagnostic of an anembryonic pregnancy",
      "A molar pregnancy",
      "A normal finding that needs no follow-up at all",
    ],
    correct: 0,
    explain:
      "At an MSD of 14 mm and a yolk sac, the absence of an embryo can be normal. The diagnostic threshold is 25 mm, and the interval criteria apply to repeat scans rather than a single image.",
    rationale: [
      "Correct. Below the diagnostic threshold, so repeat the scan.",
      "Wrong. The diagnosis requires 25 mm or more.",
      "Wrong. Molar change looks entirely different.",
      "Wrong. A repeat scan confirms development.",
    ],
  },
  {
    topic: "early",
    q: "A 30-year-old at 8 weeks has a subchorionic haematoma and a live embryo. What is the appropriate counselling point?",
    options: [
      "The finding raises the risk of bleeding and loss but many haematomas resolve, so follow-up is the plan",
      "The pregnancy is certain to fail",
      "The haematoma has no clinical significance at all",
      "Immediate delivery is required",
    ],
    correct: 0,
    explain:
      "A subchorionic haematoma is associated with an increased risk of loss, and the risk rises with size, but a live embryo with a small collection often progresses normally. The correct position is honest risk with follow-up rather than certainty in either direction.",
    rationale: [
      "Correct. Increased risk with follow-up, not certainty.",
      "Wrong. Many such pregnancies continue.",
      "Wrong. It is a reportable finding with a risk association.",
      "Wrong. Delivery is not possible or indicated at 8 weeks.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 11 weeks has a CRL of 30 mm, no cardiac activity, and a repeat scan a week later shows no growth. What follows?",
    options: [
      "The two findings together confirm early pregnancy loss beyond doubt",
      "A third scan is needed before any conclusion",
      "The pregnancy is normal but slow-growing",
      "The findings indicate an ectopic pregnancy",
    ],
    correct: 0,
    explain:
      "Absent cardiac activity at a CRL of 30 mm already meets the diagnostic threshold, and no growth over a week confirms it. Management options — expectant, medical or surgical — are then discussed with the patient.",
    rationale: [
      "Correct. Both findings confirm the diagnosis.",
      "Wrong. The diagnosis is already established.",
      "Wrong. No growth with no cardiac activity is not a normal pregnancy.",
      "Wrong. The pregnancy is intrauterine.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 26 weeks presents with reduced fetal movements and a normal CTG. What is the role of ultrasound?",
    options: [
      "Assess growth, fluid and Doppler to look for a cause, while the normal CTG is reassuring but not conclusive",
      "Replace the CTG as the primary test",
      "Confirm the fetal sex",
      "Nothing; a normal CTG excludes all pathology",
    ],
    correct: 0,
    explain:
      "A normal CTG is reassuring but does not assess growth or placental function, so ultrasound with biometry and Doppler adds the information needed. Reduced movements can be the first sign of placental insufficiency.",
    rationale: [
      "Correct. Ultrasound adds growth, fluid and Doppler information.",
      "Wrong. The tests are complementary.",
      "Wrong. Fetal sex is not the question.",
      "Wrong. A normal CTG does not exclude growth restriction or insufficiency.",
    ],
  },
  {
    topic: "early",
    q: "A woman at 20 weeks has a single deepest pocket of 1.8 cm with normal anatomy. What does this mean?",
    options: [
      "Oligohydramnios by the pocket criterion, which needs assessment of membranes, growth and the renal tract",
      "A normal fluid volume",
      "Polyhydramnios",
      "An indication for immediate delivery",
    ],
    correct: 0,
    explain:
      "A single deepest pocket under 2 cm defines oligohydramnios. At 20 weeks, membrane rupture, placental insufficiency and a fetal renal cause are the main mechanisms to assess, and the finding needs investigation rather than immediate delivery.",
    rationale: [
      "Correct. Oligohydramnios, needing assessment of the cause.",
      "Wrong. Under 2 cm is reduced.",
      "Wrong. Polyhydramnios is the opposite.",
      "Wrong. Delivery at 20 weeks is not indicated by the fluid alone.",
    ],
  },
];
