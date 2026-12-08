/* Advanced pack 05 — The anomaly scan: CNS, face, thorax, heart, abdomen,
   skeleton, fluid and placenta. */
module.exports = [
  {
    topic: "anomaly",
    q: "At the 20-week scan the cisterna magna measures 12 mm with a normal cerebellum. What should you do next?",
    options: [
      "Measure and describe it, check for other posterior fossa findings, and consider fetal medicine referral — a large cisterna magna can be an isolated variant",
      "Report it as Dandy-Walker malformation",
      "Ignore it, since the cerebellum is normal",
      "Diagnose Blake's pouch cyst",
    ],
    correct: 0,
    explain:
      "A cisterna magna over 10 mm is enlarged. It may be an isolated variant, or part of Dandy-Walker continuum, a Blake's pouch cyst, a posterior fossa arachnoid cyst or a chromosomal association. The honest report describes it and arranges assessment rather than naming a specific malformation.",
    rationale: [
      "Correct. Describe, look for associated findings, refer.",
      "Wrong. Dandy-Walker requires vermian hypoplasia with cystic dilation of the fourth ventricle, not a measurement alone.",
      "Wrong. An enlarged cisterna magna warrants assessment even with a normal cerebellum.",
      "Wrong. Blake's pouch cyst needs specific vermian and fourth-ventricle findings.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 'lemon' sign with a 'banana' sign at 19 weeks. What does this suggest?",
    options: [
      "Open spina bifida, with frontal bone scalloping and a curved cerebellum",
      "A normal variant of head shape",
      "Holoprosencephaly",
      "Agenesis of the corpus callosum",
    ],
    correct: 0,
    explain:
      "The lemon sign is scalloping of the frontal bones and the banana sign is the cerebellum wrapping around the brainstem, both caused by the Arnold-Chiari II malformation that accompanies open spina bifida. Together they should prompt a careful spinal survey.",
    rationale: [
      "Correct. Open spina bifida with Chiari II.",
      "Wrong. Both signs are abnormal.",
      "Wrong. Holoprosencephaly shows a monoventricle and fused thalami.",
      "Wrong. Agenesis of the corpus callosum shows absent cavum septi pellucidi and colpocephaly.",
    ],
  },
  {
    topic: "anomaly",
    q: "Absent cavum septi pellucidi at 21 weeks. Which is the most appropriate response?",
    options: [
      "Look for holoprosencephaly, agenesis of the corpus callosum and schizencephaly, and refer for detailed assessment",
      "Report a normal variant",
      "Diagnose septo-optic dysplasia",
      "Repeat in 4 weeks and do nothing else",
    ],
    correct: 0,
    explain:
      "The cavum septi pellucidi should be visible from about 18 to 37 weeks. Its absence is associated with a group of midline forebrain anomalies and with septo-optic dysplasia, which cannot be excluded on a single scan — hence detailed assessment and referral.",
    rationale: [
      "Correct. Search for the associated anomalies and refer.",
      "Wrong. Absent CSP is not a normal variant at 21 weeks.",
      "Wrong. Septo-optic dysplasia cannot be diagnosed on the mid-trimester scan alone.",
      "Wrong. Deferring without assessment risks missing a serious anomaly.",
    ],
  },
  {
    topic: "anomaly",
    q: "Which measurement defines ventriculomegaly at the atrium of the lateral ventricle?",
    options: [
      "Over 10 mm measured inner edge to inner edge on an axial plane at the level of the parieto-occipital fissure",
      "Over 5 mm",
      "Over 15 mm only",
      "Any visible ventricle",
    ],
    correct: 0,
    explain:
      "The atrium is measured inner edge to inner edge, perpendicular to the long axis of the ventricle, on the axial plane showing the parieto-occipital fissure and choroid plexus. Over 10 mm is ventriculomegaly; 10–12 mm is mild, 13–15 mm moderate, and over 15 mm severe.",
    rationale: [
      "Correct. Over 10 mm, with the standard technique.",
      "Wrong. Five millimetres is within normal limits.",
      "Wrong. Over 15 mm defines severe ventriculomegaly, not ventriculomegaly itself.",
      "Wrong. A small amount of fluid is normal.",
    ],
  },
  {
    topic: "anomaly",
    q: "A four-chamber view shows the heart occupying more than half the thoracic area with the apex against the chest wall. What is this called?",
    options: [
      "Cardiomegaly with dextroposition, needing assessment for causes such as Ebstein anomaly or a space-occupying lesion",
      "Normal cardiac situs",
      "Tetralogy of Fallot",
      "Aortic stenosis",
    ],
    correct: 0,
    explain:
      "A heart occupying over about 50% of the thoracic area, or with its apex against the chest wall, is abnormal. The differential includes cardiomegaly from structural disease or anaemia, and dextroposition from a lung or diaphragmatic lesion pushing the heart.",
    rationale: [
      "Correct. Cardiomegaly or dextroposition; needs assessment.",
      "Wrong. The normal heart occupies about a third of the thoracic area.",
      "Wrong. Tetralogy of Fallot is defined by outflow tract findings.",
      "Wrong. Aortic stenosis is not assessed by cardiac area.",
    ],
  },
  {
    topic: "anomaly",
    q: "The fetal stomach is not visible at 22 weeks with normal amniotic fluid. What is the next step?",
    options: [
      "Re-scan later to allow the stomach to fill, and look for a left-sided diaphragmatic hernia or oesophageal atresia",
      "Diagnose oesophageal atresia immediately",
      "Diagnose a normal variant",
      "Recommend delivery",
    ],
    correct: 0,
    explain:
      "The stomach empties and refills, so a single non-visualisation is not diagnostic. A repeat scan after a interval, together with a careful search for a hernia or a small stomach with polyhydramnios, is the right approach; oesophageal atresia usually presents with polyhydramnios later.",
    rationale: [
      "Correct. Repeat and look for associated findings.",
      "Wrong. One scan cannot make that diagnosis.",
      "Wrong. It is not normal, but it may be transient.",
      "Wrong. There is no delivery indication here.",
    ],
  },
  {
    topic: "anomaly",
    q: "A left-sided congenital diaphragmatic hernia. Which finding would you expect in the chest?",
    options: [
      "The stomach and bowel in the thorax with mediastinal shift to the right",
      "A uniformly echogenic left lung",
      "Right-sided cardiac displacement with a normal left chest",
      "Bilateral small lungs with a normal stomach position",
    ],
    correct: 0,
    explain:
      "In a left CDH the stomach and bowel herniate through the defect, so the left chest contains cystic and peristaltic structures and the mediastinum shifts right. The key prognostic measurement is the observed-to-expected lung-to-head ratio.",
    rationale: [
      "Correct. Bowel in the left chest with rightward shift.",
      "Wrong. The lung is compressed, not uniformly echogenic.",
      "Wrong. The shift is away from the hernia.",
      "Wrong. The stomach is usually intrathoracic.",
    ],
  },
  {
    topic: "anomaly",
    q: "Bilateral echogenic kidneys with enlarged size and no bladder visible at 20 weeks. What is the leading diagnosis?",
    options: [
      "Autosomal recessive polycystic kidney disease, with oligohydramnios expected",
      "Autosomal dominant polycystic kidney disease",
      "A normal finding",
      "Renal agenesis",
    ],
    correct: 0,
    explain:
      "ARPKD presents with bilaterally enlarged, echogenic kidneys in the second trimester, often with oligohydramnios because fetal urine output is impaired. ADPKD rarely manifests in utero; renal agenesis would show empty renal fossae.",
    rationale: [
      "Correct. ARPKD with oligohydramnios.",
      "Wrong. ADPKD typically presents in adulthood, though rare prenatal cases occur.",
      "Wrong. These findings are abnormal.",
      "Wrong. In agenesis the kidneys are absent, not enlarged.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 'keyhole' appearance of the bladder outlet with a thick-walled bladder at 20 weeks suggests:",
    options: [
      "Posterior urethral valves in a male fetus",
      "A normal bladder",
      "Cloacal exstrophy",
      "Prune belly syndrome only",
    ],
    correct: 0,
    explain:
      "A thick-walled, distended bladder with a dilated posterior urethra produces the keyhole sign, classic for posterior urethral valves in a male fetus. Prune belly syndrome also causes a large bladder but with a thin wall and absent abdominal musculature.",
    rationale: [
      "Correct. Posterior urethral valves, which obstruct the male urethra and produce the thick-walled bladder and dilated posterior urethra.",
      "Wrong. The bladder wall is thick and the outlet dilated.",
      "Wrong. Exstrophy shows no visible bladder.",
      "Wrong. Prune belly has a thin-walled bladder and is not the keyhole pattern.",
    ],
  },
  {
    topic: "anomaly",
    q: "An omphalocele is identified. What additional assessment matters most?",
    options: [
      "Karyotype and detailed anatomy, because omphalocele is strongly associated with chromosomal and cardiac anomalies",
      "Serial growth scans only",
      "Maternal diabetes screening only",
      "Nothing further; it resolves spontaneously",
    ],
    correct: 0,
    explain:
      "Unlike gastroschisis, an omphalocele is covered by a membrane and is associated with aneuploidy, cardiac defects and Beckwith-Wiedemann syndrome. Karyotyping and detailed anatomical assessment change the prognosis substantially.",
    rationale: [
      "Correct. Karyotype and detailed anatomy.",
      "Wrong. Growth surveillance does not address the main association.",
      "Wrong. Diabetes is a risk factor but not the dominant association.",
      "Wrong. Small defects may reduce, but the associations must still be excluded.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 'double bubble' with polyhydramnios at 28 weeks suggests:",
    options: [
      "Duodenal atresia, with a strong association with trisomy 21",
      "Oesophageal atresia",
      "Anterior abdominal wall defect",
      "Normal bowel",
    ],
    correct: 0,
    explain:
      "The double bubble is the dilated stomach plus a dilated proximal duodenum, and duodenal atresia is associated with Down syndrome in a substantial proportion of cases. Polyhydramnios follows because the fetus cannot absorb amniotic fluid distally.",
    rationale: [
      "Correct. Duodenal atresia with trisomy 21 association.",
      "Wrong. Oesophageal atresia shows an absent stomach and polyhydramnios.",
      "Wrong. That would show bowel outside the abdomen.",
      "Wrong. The double bubble is a pathological sign.",
    ],
  },
  {
    topic: "anomaly",
    q: "Which is the correct description of the nuchal translucency measurement at 11–14 weeks?",
    options: [
      "Maximum thickness of the fluid space between the skin and soft tissue over the cervical spine, measured in a mid-sagittal plane with the fetus neutral",
      "The nuchal fold measured in an axial plane at 20 weeks",
      "The crown-rump length",
      "The thickness of the nasal bone",
    ],
    correct: 0,
    explain:
      "NT is measured in a true mid-sagittal plane with the fetal head in a neutral position and the magnification such that the neck occupies most of the image, calipers on the inner borders of the fluid space. Hyperextension, flexion and a transverse plane all change the value.",
    rationale: [
      "Correct. Mid-sagittal, neutral, inner-to-inner.",
      "Wrong. That is the nuchal fold at the mid-trimester anomaly scan.",
      "Wrong. CRL is a length, not a translucency.",
      "Wrong. The nasal bone is assessed separately.",
    ],
  },
  {
    topic: "anomaly",
    q: "An NT of 3.8 mm at 12 weeks with a normal CRL. What is the appropriate counselling point?",
    options: [
      "An increased NT raises the risk of aneuploidy, cardiac defects and genetic syndromes even with a normal karyotype",
      "It is diagnostic of trisomy 21",
      "It requires immediate termination counselling",
      "It can be dismissed if the karyotype is normal",
    ],
    correct: 0,
    explain:
      "An NT above the 95th centile is a marker, not a diagnosis. It raises the risk of aneuploidy and also of structural cardiac defects and rare genetic conditions, so a normal karyotype does not conclude the assessment — a fetal echocardiogram and follow-up are usual.",
    rationale: [
      "Correct. A marker for aneuploidy, cardiac defects and syndromes.",
      "Wrong. It is a screening marker, not a diagnosis.",
      "Wrong. Counselling is about further testing, not termination.",
      "Wrong. A normal karyotype leaves the cardiac and syndromic risk.",
    ],
  },
  {
    topic: "anomaly",
    q: "A nasal bone is not visualised at 12 weeks with a CRL of 62 mm. What does this mean?",
    options: [
      "It is a soft marker that increases the aneuploidy risk, and should be combined with the other markers and the NT",
      "It confirms trisomy 21",
      "It is normal at this gestation",
      "It excludes aneuploidy",
    ],
    correct: 0,
    explain:
      "Absent nasal bone at 11–14 weeks is more common in aneuploid fetuses but also occurs in a proportion of euploid fetuses, particularly in certain ethnic groups. It is used as one component of combined risk, not as a stand-alone diagnosis.",
    rationale: [
      "Correct. A soft marker used within combined risk.",
      "Wrong. It does not confirm anything.",
      "Wrong. It is more frequent than expected in aneuploidy.",
      "Wrong. It raises, rather than excludes, the risk.",
    ],
  },
  {
    topic: "anomaly",
    q: "At 32 weeks the lateral ventricles measure 9 mm and the cisterna magna 6 mm. What is the classification?",
    options: [
      "Both are within normal limits",
      "Mild ventriculomegaly",
      "An enlarged cisterna magna",
      "Severe ventriculomegaly",
    ],
    correct: 0,
    explain:
      "The atrium is normal up to 10 mm and the cisterna magna up to 10 mm, so 9 mm and 6 mm are both within the normal range. The thresholds must be applied exactly as defined, without relabelling a normal measurement.",
    rationale: [
      "Correct. Both normal.",
      "Wrong. Ventriculomegaly requires over 10 mm.",
      "Wrong. The cisterna magna is normal below 10 mm.",
      "Wrong. Severe is over 15 mm.",
    ],
  },
  {
    topic: "anomaly",
    q: "A single umbilical artery is found at the anomaly scan. What follow-up is appropriate?",
    options: [
      "Detailed cardiac and renal assessment and growth surveillance, since associated anomalies are more common",
      "No follow-up",
      "Immediate karyotyping in every case",
      "Delivery at 34 weeks",
    ],
    correct: 0,
    explain:
      "A single umbilical artery is associated with an increased incidence of cardiac and renal anomalies and of growth restriction. Detailed anatomy with growth surveillance is the standard approach; routine karyotyping is not indicated when the anatomy is normal.",
    rationale: [
      "Correct. Detailed assessment plus growth surveillance.",
      "Wrong. It carries an increased risk of associated anomalies.",
      "Wrong. Karyotype is not routine when anatomy is normal.",
      "Wrong. There is no delivery indication.",
    ],
  },
  {
    topic: "anomaly",
    q: "Polyhydramnios with an absent stomach and a small abdomen at 30 weeks. What is the most likely diagnosis?",
    options: [
      "Oesophageal atresia, with a tracheo-oesophageal fistula variant possible",
      "Duodenal atresia",
      "Posterior urethral valves",
      "Normal pregnancy",
    ],
    correct: 0,
    explain:
      "Oesophageal atresia prevents swallowed fluid from reaching the stomach, producing an absent or small stomach bubble and progressive polyhydramnios. Duodenal atresia shows a double bubble; PUV causes oligohydramnios.",
    rationale: [
      "Correct. Oesophageal atresia.",
      "Wrong. Duodenal atresia shows the double bubble.",
      "Wrong. PUV causes a large bladder and oligohydramnios.",
      "Wrong. The combination is abnormal.",
    ],
  },
  {
    topic: "anomaly",
    q: "Bilateral clubfoot is seen at 21 weeks. What is the key next step?",
    options: [
      "Detailed anatomical and neurological survey, because clubfoot is often associated with other anomalies or aneuploidy",
      "Reassurance, since it is isolated in most cases",
      "Immediate karyotype in all cases",
      "No further imaging",
    ],
    correct: 0,
    explain:
      "A clubfoot may be isolated, and isolated cases have a good prognosis with orthopaedic treatment, but it is associated with neuromuscular and chromosomal conditions. A detailed survey is what determines whether it is isolated.",
    rationale: [
      "Correct. Detailed survey to establish whether it is isolated.",
      "Wrong. Reassurance is only valid after the survey shows it is isolated.",
      "Wrong. Karyotype is not routine for an isolated clubfoot.",
      "Wrong. Imaging is exactly what is needed.",
    ],
  },
  {
    topic: "anomaly",
    q: "A choroid plexus cyst is seen at 19 weeks with otherwise normal anatomy. What is the correct statement?",
    options: [
      "It is a soft marker whose significance depends on the other risk markers and the aneuploidy risk assessment",
      "It is diagnostic of trisomy 18",
      "It requires immediate termination",
      "It always resolves and needs no mention",
    ],
    correct: 0,
    explain:
      "Choroid plexus cysts occur in a proportion of euploid fetuses and are more frequent in trisomy 18, so their significance is contextual. With normal anatomy and a low a priori risk, they are usually benign.",
    rationale: [
      "Correct. A soft marker interpreted in context.",
      "Wrong. It is not diagnostic.",
      "Wrong. That is not a proportionate response.",
      "Wrong. It should be described, and its context assessed.",
    ],
  },
  {
    topic: "anomaly",
    q: "An echogenic intracardiac focus is seen at 20 weeks. What is its significance?",
    options: [
      "A soft marker, more common in euploid fetuses, whose weight depends on the overall risk assessment",
      "A structural cardiac defect",
      "A sign of fetal anaemia",
      "An indication for delivery",
    ],
    correct: 0,
    explain:
      "An echogenic intracardiac focus is a papillary muscle calcification. It is a soft marker for aneuploidy, common in normal fetuses, and does not represent structural heart disease; it does not affect cardiac function.",
    rationale: [
      "Correct. A soft marker, interpreted with the overall risk.",
      "Wrong. It is not a structural defect.",
      "Wrong. Anaemia is assessed with the MCA-PSV.",
      "Wrong. No delivery implication.",
    ],
  },
  {
    topic: "anomaly",
    q: "At 20 weeks the femur length is on the 2nd centile with normal head and abdominal circumference. What should be considered?",
    options: [
      "Skeletal dysplasia, aneuploidy, and constitutional short stature, with assessment of the other long bones and the thorax",
      "Only growth restriction",
      "Only Down syndrome",
      "A dating error alone",
    ],
    correct: 0,
    explain:
      "An isolated short femur has several explanations. Comparing all long bones, the thoracic circumference and the shape of the skull distinguishes a skeletal dysplasia from aneuploidy and from constitutional variation; the earlier dating scan is what supports or refutes a dating error.",
    rationale: [
      "Correct. A differential that includes dysplasia, aneuploidy and constitution.",
      "Wrong. Growth restriction usually affects the AC as well.",
      "Wrong. Down syndrome is one possibility among several.",
      "Wrong. Dating error matters but is not the only consideration.",
    ],
  },
  {
    topic: "anomaly",
    q: "The fetal abdomen shows bowel echogenicity equal to bone at 20 weeks. What does this mean?",
    options: [
      "Echogenic bowel is a soft marker associated with aneuploidy, cystic fibrosis, infection and swallowed blood",
      "It is diagnostic of cystic fibrosis",
      "It is always normal",
      "It indicates bowel obstruction",
    ],
    correct: 0,
    explain:
      "Echogenic bowel has a broad differential: aneuploidy, cystic fibrosis, congenital infection such as CMV, swallowed blood from a bleed, and growth restriction. It is a marker that triggers investigation of that differential rather than a diagnosis.",
    rationale: [
      "Correct. A broad differential of which CF is one part.",
      "Wrong. It cannot diagnose CF alone.",
      "Wrong. It is not normal when as echogenic as bone.",
      "Wrong. Obstruction shows dilated bowel loops, not just echogenicity.",
    ],
  },
  {
    topic: "anomaly",
    q: "Which finding is most specific for a neural tube defect on the anomaly scan?",
    options: [
      "A sacral defect with herniated contents, with the lemon and banana signs",
      "A single umbilical artery",
      "Mild pyelectasis",
      "An echogenic intracardiac focus",
    ],
    correct: 0,
    explain:
      "Direct visualisation of the spinal defect with the associated cranial signs is the specific finding. The other options are soft markers with much broader differentials.",
    rationale: [
      "Correct. The spinal defect with cranial signs.",
      "Wrong. A soft marker with many associations.",
      "Wrong. Pyelectasis relates to the renal tract.",
      "Wrong. An EIF is a soft marker.",
    ],
  },
  {
    topic: "anomaly",
    q: "A left-sided cardiac axis of 70 degrees at 20 weeks. What is the likely explanation?",
    options: [
      "An abnormal axis suggesting a cardiac anomaly or extracardiac cause; the normal axis is about 45 degrees",
      "A normal variant",
      "A measurement error only",
      "Dextrocardia",
    ],
    correct: 0,
    explain:
      "The normal fetal cardiac axis is about 45 degrees (range roughly 20–60). A leftward deviation beyond that is associated with conotruncal anomalies and with extracardiac causes such as a diaphragmatic hernia; dextrocardia would be a rightward axis with the apex to the right.",
    rationale: [
      "Correct. An abnormal axis around 70 degrees needs assessment.",
      "Wrong. It falls outside the normal range.",
      "Wrong. It must be confirmed, but a real deviation is significant.",
      "Wrong. Dextrocardia points the apex to the right.",
    ],
  },
  {
    topic: "anomaly",
    q: "Agenesis of the corpus callosum is suspected because the cavum septi pellucidi is absent and the ventricles are parallel. What is the confirmatory view?",
    options: [
      "A mid-sagittal or coronal view of the corpus callosum, ideally with fetal MRI for confirmation",
      "A four-chamber cardiac view",
      "A longitudinal spine view",
      "A three-vessel view",
    ],
    correct: 0,
    explain:
      "The corpus callosum is best assessed in the mid-sagittal plane, supplemented by coronal views. Fetal MRI adds detail, particularly for associated anomalies, which determine the prognosis.",
    rationale: [
      "Correct. Sagittal and coronal views, with MRI.",
      "Wrong. That does not show the corpus callosum.",
      "Wrong. That shows the spine.",
      "Wrong. That shows the great vessels.",
    ],
  },
  {
    topic: "anomaly",
    q: "The three-vessel view shows only two vessels. What should you suspect?",
    options: [
      "A conotruncal anomaly such as tetralogy of Fallot or truncus arteriosus, requiring fetal echocardiography",
      "A normal variant",
      "Coarctation of the aorta",
      "An isolated ventricular septal defect",
    ],
    correct: 0,
    explain:
      "The three-vessel view shows the pulmonary artery, aorta and superior vena cava in a left-to-right size progression. A missing or abnormally sized vessel points to a conotruncal anomaly, which needs formal echocardiography.",
    rationale: [
      "Correct. Conotruncal anomaly needing echo.",
      "Wrong. Two vessels is abnormal.",
      "Wrong. Coarctation is assessed in the arch views.",
      "Wrong. A VSD is not primarily a three-vessel-view finding.",
    ],
  },
  {
    topic: "anomaly",
    q: "Which statement about an isolated mild pyelectasis at 20 weeks is correct?",
    options: [
      "It usually resolves and is followed with a postnatal or third-trimester scan, but it is a soft marker for aneuploidy",
      "It requires immediate intervention",
      "It is diagnostic of vesicoureteric reflux",
      "It excludes renal disease",
    ],
    correct: 0,
    explain:
      "Renal pelvic diameter of 4–7 mm at 20 weeks is mild pyelectasis. Most cases resolve, and follow-up imaging is the standard approach, but the finding is also a soft marker and is combined with the overall risk assessment.",
    rationale: [
      "Correct. Usually resolves; needs follow-up; is a soft marker.",
      "Wrong. No prenatal intervention is indicated.",
      "Wrong. VUR cannot be diagnosed prenatally.",
      "Wrong. It prompts follow-up rather than excluding disease.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 'strawberry' skull with a 'cloverleaf' skull shape suggests:",
    options: [
      "The strawberry skull is associated with trisomy 18; the cloverleaf skull with thanatophoric dysplasia",
      "Both are normal variants",
      "Both indicate trisomy 21",
      "Both indicate neural tube defect",
    ],
    correct: 0,
    explain:
      "The strawberry-shaped skull is a feature of trisomy 18, and the cloverleaf (Kleeblattschädel) skull reflects craniosynostosis, classically in thanatophoric dysplasia. Each is a clue that directs the rest of the survey.",
    rationale: [
      "Correct. Trisomy 18 and thanatophoric dysplasia respectively.",
      "Wrong. Neither is a normal variant.",
      "Wrong. Trisomy 21 has a brachycephalic tendency, not these shapes.",
      "Wrong. Neural tube defects produce the lemon sign.",
    ],
  },
  {
    topic: "anomaly",
    q: "Oligohydramnios with a small chest and normal kidneys at 24 weeks. What should you consider?",
    options: [
      "Premature rupture of membranes, placental insufficiency, or a renal cause not yet seen — the sequence matters",
      "Normal amniotic fluid",
      "Polyhydramnios",
      "An isolated cardiac finding",
    ],
    correct: 0,
    explain:
      "Oligohydramnios has three main mechanisms: membrane rupture, placental insufficiency and fetal urine production failure. With normal kidneys on this scan the first two become more likely, but renal function can be impaired without gross structural change.",
    rationale: [
      "Correct. PPROM, placental insufficiency or a renal cause.",
      "Wrong. The fluid is reduced.",
      "Wrong. The finding is the opposite.",
      "Wrong. Cardiac disease more often causes hydrops than isolated oligohydramnios.",
    ],
  },
  {
    topic: "anomaly",
    q: "Why is the four-chamber view alone insufficient to exclude congenital heart disease?",
    options: [
      "Many conotruncal and outflow tract lesions have a normal four-chamber view, so the outflow tracts and arches must also be examined",
      "Because the four-chamber view is not part of the standard scan",
      "Because the heart cannot be seen before 24 weeks",
      "Because colour Doppler is mandatory",
    ],
    correct: 0,
    explain:
      "Lesions such as transposition, tetralogy of Fallot, truncus arteriosus and coarctation can have an entirely normal four-chamber view. Adding the outflow tract and three-vessel views substantially increases detection.",
    rationale: [
      "Correct. Outflow tract lesions can look normal in four chambers.",
      "Wrong. It is the core of the cardiac assessment.",
      "Wrong. It is assessed from 18 weeks.",
      "Wrong. Colour Doppler is an adjunct, not a mandatory requirement.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 20-week scan in a diabetic pregnancy shows a normal four-chamber view. What else must be examined, and why?",
    options: [
      "The outflow tracts and arches, because conotruncal and septal defects are more common in diabetic pregnancies",
      "Nothing; a normal four-chamber view excludes congenital heart disease",
      "Only the femur length",
      "Only the amniotic fluid volume",
    ],
    correct: 0,
    explain:
      "Maternal diabetes raises the risk of congenital heart disease, particularly conotruncal and septal defects, many of which leave the four-chamber view normal. The outflow tract views and the three-vessel view are what find them.",
    rationale: [
      "Correct. The outflow tracts and arches must be examined.",
      "Wrong. Many lesions have a normal four-chamber view.",
      "Wrong. Femur length does not assess the heart.",
      "Wrong. Fluid volume is not a cardiac assessment.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 32-week scan shows a right-sided stomach and the cardiac apex to the left. What does this suggest?",
    options: [
      "Situs anomalies, which need a full assessment of the arrangement of the organs",
      "A normal variant",
      "Isolated dextrocardia only",
      "A diaphragmatic hernia",
    ],
    correct: 0,
    explain:
      "A right-sided stomach with a left apex — situs inversus with levocardia or heterotaxy — points to an abnormality of organ arrangement, which carries a high rate of associated cardiac and splenic anomalies and needs a systematic survey rather than a label.",
    rationale: [
      "Correct. Situs abnormality with the whole arrangement to be assessed.",
      "Wrong. The stomach is on the wrong side.",
      "Wrong. The apex is on the left, so this is not isolated dextrocardia.",
      "Wrong. A hernia displaces bowel into the chest; it does not put the stomach on the right.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 22-week scan shows a nuchal fold of 7 mm. What does this measurement mean?",
    options: [
      "It is a second-trimester marker above the usual 6 mm threshold, so it needs assessment in context",
      "It is the same measurement as the first-trimester nuchal translucency",
      "It is normal at any value under 10 mm",
      "It diagnoses trisomy 21",
    ],
    correct: 0,
    explain:
      "The nuchal fold is measured in an axial plane at the level of the cerebellum in the second trimester, and over 6 mm is a soft marker. It is not the nuchal translucency, which is measured in a sagittal plane at 11–14 weeks.",
    rationale: [
      "Correct. Above 6 mm it is a marker to interpret with the other findings.",
      "Wrong. The fold and the translucency are different measurements at different planes and gestations.",
      "Wrong. The threshold is about 6 mm.",
      "Wrong. A soft marker raises risk; it does not diagnose.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 21-week scan shows a single umbilical artery with otherwise normal anatomy. What follow-up is reasonable?",
    options: [
      "Growth surveillance, since the finding is associated with growth restriction",
      "No follow-up, because a single artery is harmless",
      "Immediate karyotyping in every case",
      "Delivery at 32 weeks",
    ],
    correct: 0,
    explain:
      "With normal anatomy, a single umbilical artery carries an increased risk of growth restriction, so serial growth assessment is the standard. Karyotyping is not indicated when the anatomy is otherwise normal.",
    rationale: [
      "Correct. Growth surveillance is the reasonable follow-up.",
      "Wrong. The association with FGR is the reason to follow.",
      "Wrong. Routine karyotyping is not indicated with normal anatomy.",
      "Wrong. There is no delivery indication.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 20-week scan shows a normal four-chamber view and a diaphragmatic hernia. What explains the cardiac finding?",
    options: [
      "The heart is displaced rather than structurally abnormal, so assessment of the axis and position is part of the survey",
      "The hernia cannot coexist with cardiac disease",
      "A normal four-chamber view excludes cardiac anomalies in hernia cases",
      "The cardiac axis is irrelevant",
    ],
    correct: 0,
    explain:
      "In a diaphragmatic hernia the heart is displaced and rotated, which shifts the axis. A displaced heart can be structurally normal, so the axes and positions are assessed along with the chambers and outflow tracts.",
    rationale: [
      "Correct. Displacement is the mechanism, and axis assessment is part of the survey.",
      "Wrong. Cardiac anomalies can coexist with a hernia.",
      "Wrong. A normal four-chamber view does not exclude all cardiac disease.",
      "Wrong. The axis is exactly what displacement alters.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 24-week scan shows a large left-sided abdominal mass that is cystic and multilocular, displacing the bowel to the right. What is the differential?",
    options: [
      "A cystic renal mass such as a multicystic dysplastic kidney, an ovarian cyst or a mesenteric cyst",
      "An omphalocele",
      "A duodenal atresia",
      "A neural tube defect",
    ],
    correct: 0,
    explain:
      "A cystic multilocular abdominal mass has a renal, genital or mesenteric differential. Locating it relative to the kidney and the gut, and looking at the contralateral kidney, is what narrows it.",
    rationale: [
      "Correct. The differential is cystic masses of renal, genital or mesenteric origin.",
      "Wrong. An omphalocele is an anterior wall defect with bowel outside the abdomen.",
      "Wrong. Duodenal atresia produces the double bubble.",
      "Wrong. A neural tube defect is a spinal or cranial lesion.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 30-week scan shows polyhydramnios with a normal stomach and no structural anomaly found. What is the reasonable next step?",
    options: [
      "Look for a cause including maternal diabetes, and follow with growth and fluid assessment",
      "Diagnose an idiopathic polyhydramnios and discharge",
      "Deliver immediately",
      "Stop checking the fluid",
    ],
    correct: 0,
    explain:
      "Polyhydramnios can be idiopathic, but diabetes, an unrecognised swallowing problem and other causes need to be considered. Growth and fluid surveillance is the reasonable approach, with delivery reserved for maternal or fetal compromise.",
    rationale: [
      "Correct. Look for a cause and follow with growth and fluid assessment.",
      "Wrong. Idiopathic is a diagnosis of exclusion, not a default.",
      "Wrong. No indication for immediate delivery is given.",
      "Wrong. Fluid is followed, not ignored.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 19-week scan shows a small chest, short ribs and a bell-shaped thorax with short limbs. What should be suspected?",
    options: [
      "A skeletal dysplasia with pulmonary hypoplasia, which has a poor prognosis",
      "Constitutional short stature",
      "A neural tube defect",
      "A normal variant",
    ],
    correct: 0,
    explain:
      "A small chest with short ribs and a bell-shaped thorax is the pattern of a lethal skeletal dysplasia, and the thoracic circumference relative to the abdomen predicts pulmonary hypoplasia. That is a different trajectory from constitutional short stature, which spares the chest.",
    rationale: [
      "Correct. Skeletal dysplasia with pulmonary hypoplasia.",
      "Wrong. Constitutional short stature does not produce a small thorax with short ribs.",
      "Wrong. Neural tube defects produce cranial and spinal signs.",
      "Wrong. The combination is not a normal variant.",
    ],
  },
  {
    topic: "anomaly",
    q: "At 18 weeks the fetal bladder is not seen and the amniotic fluid is normal. What is the correct approach?",
    options: [
      "Re-scan after a short interval, since the bladder cycles and a single empty view is not diagnostic",
      "Diagnose renal agenesis",
      "Diagnose posterior urethral valves",
      "Reassure without further imaging",
    ],
    correct: 0,
    explain:
      "The fetal bladder empties periodically, so a single non-visualisation with normal fluid is often transient. Repeat imaging, along with a careful renal survey, is the correct step, and oligohydramnios would raise the concern substantially.",
    rationale: [
      "Correct. The bladder cycles, so repeat the scan.",
      "Wrong. Renal agenesis usually involves oligohydramnios and empty fossae.",
      "Wrong. Valves produce a distended thick-walled bladder, not an absent one.",
      "Wrong. An absent bladder needs a follow-up view.",
    ],
  },
  {
    topic: "anomaly",
    q: "A 20-week scan shows an echogenic focus in the left ventricle and a normal anatomy survey. What is the appropriate framing?",
    options: [
      "A soft marker of aneuploidy that is common in normal fetuses and is weighed with the overall risk",
      "Structural heart disease requiring surgery",
      "A sign of fetal anaemia",
      "An indication for immediate delivery",
    ],
    correct: 0,
    explain:
      "An echogenic intracardiac focus is a calcified papillary muscle, found in a substantial proportion of normal fetuses, particularly in some ethnic groups. It carries weight only in the context of the overall aneuploidy risk and the other markers.",
    rationale: [
      "Correct. A soft marker, weighed with the overall risk.",
      "Wrong. It is not structural heart disease.",
      "Wrong. Anaemia is assessed with the MCA-PSV.",
      "Wrong. There is no delivery indication.",
    ],
  },
];
