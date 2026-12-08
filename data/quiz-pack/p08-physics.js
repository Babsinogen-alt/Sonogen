/* Advanced pack 08 — Physics, artefacts, image quality and bioeffects: the
   questions that explain why the picture looks the way it does. */
module.exports = [
  {
    topic: "physics",
    q: "The ultrasound beam is steered through a fluid-filled cyst and the structures behind it appear brighter. What is this called?",
    options: [
      "Posterior acoustic enhancement, caused by lower attenuation through the fluid",
      "Posterior acoustic shadowing",
      "Reverberation",
      "Refraction",
    ],
    correct: 0,
    explain:
      "Fluid attenuates sound less than the surrounding tissue, so the echoes returning from behind it are stronger than expected, producing enhancement. Shadowing is the opposite: attenuation greater than the surrounding tissue.",
    rationale: [
      "Correct. Enhancement from reduced attenuation.",
      "Wrong. Shadowing is a dark band, not a bright one.",
      "Wrong. Reverberation produces equidistant repeating echoes.",
      "Wrong. Refraction displaces structures rather than brightening them.",
    ],
  },
  {
    topic: "physics",
    q: "A gallstone produces a dark band behind it while a small cyst produces a bright band behind it. What is the difference?",
    options: [
      "Strong reflection and attenuation at the stone cause shadowing; weak attenuation through fluid causes enhancement",
      "Both are artefacts of refraction",
      "The cyst shadow is due to calcification",
      "The stone enhances because it is dense",
    ],
    correct: 0,
    explain:
      "A calculus reflects and absorbs most of the beam, leaving little energy behind it, so the area distal to it is dark. A cyst attenuates little, so distal echoes are relatively strong. Both are real acoustic consequences, not equipment faults.",
    rationale: [
      "Correct. Shadowing versus enhancement.",
      "Wrong. Refraction is a direction change, not an attenuation difference.",
      "Wrong. Cysts do not calcify in the simple form.",
      "Wrong. Density produces shadowing, not enhancement.",
    ],
  },
  {
    topic: "physics",
    q: "Which artefact causes a structure to appear deeper than it truly is?",
    options: [
      "Velocity error from assuming a constant speed of sound of 1540 m/s in a medium where sound travels faster",
      "Shadowing",
      "Reverberation",
      "Mirror image artefact",
    ],
    correct: 0,
    explain:
      "The machine converts time to distance using an assumed speed of 1540 m/s. Where the true speed is higher, echoes return sooner than expected and structures are placed too shallow — and where it is lower, too deep. The same assumption also causes the apparent discontinuity at the edge of a fatty liver.",
    rationale: [
      "Correct. A velocity (speed-of-sound) error.",
      "Wrong. Shadowing reduces amplitude, not position accuracy.",
      "Wrong. Reverberation adds spurious echoes along the beam.",
      "Wrong. A mirror image duplicates a structure across a strong reflector.",
    ],
  },
  {
    topic: "physics",
    q: "Which manoeuvre best reduces a reverberation artefact from the abdominal wall?",
    options: [
      "Change the angle of insonation and apply more gel to improve contact",
      "Increase the depth",
      "Increase the overall gain",
      "Reduce the frame rate",
    ],
    correct: 0,
    explain:
      "Reverberation arises from sound bouncing between two strong reflectors, often the transducer face and the abdominal wall. Altering the angle changes the geometry, and better contact removes the near-field interface that generates the repeats. Gain and depth do not remove it.",
    rationale: [
      "Correct. Change the angle and improve contact.",
      "Wrong. Depth does not change the artefact.",
      "Wrong. Gain makes it more visible.",
      "Wrong. Frame rate is unrelated.",
    ],
  },
  {
    topic: "physics",
    q: "Aliasing on colour Doppler. What is the most direct cause?",
    options: [
      "The Doppler shift exceeds the Nyquist limit for the pulse repetition frequency",
      "The gain is too low",
      "The angle of insonation is zero",
      "The vessel is too deep to image at all",
    ],
    correct: 0,
    explain:
      "Aliasing occurs when the measured Doppler shift is more than half the pulse repetition frequency, the Nyquist limit, so the displayed direction wraps around. Raising the PRF, lowering the frequency, or increasing the angle reduces it.",
    rationale: [
      "Correct. Exceeding the Nyquist limit.",
      "Wrong. Low gain reduces sensitivity rather than causing aliasing.",
      "Wrong. A zero angle maximises the Doppler shift, but is not the definition of aliasing.",
      "Wrong. Depth reduces sensitivity, not the Nyquist relationship.",
    ],
  },
  {
    topic: "physics",
    q: "Which change will increase the Doppler shift measured from a vessel?",
    options: [
      "Increasing the transmitted frequency",
      "Increasing the pulse repetition frequency",
      "Decreasing the transmitted frequency",
      "Increasing the depth of the vessel",
    ],
    correct: 0,
    explain:
      "The Doppler shift is proportional to the transmitted frequency, the blood velocity and the cosine of the angle. A higher transmit frequency raises the shift, which is why higher-frequency probes are better for slow flow but penetrate less.",
    rationale: [
      "Correct. Higher frequency, larger shift.",
      "Wrong. The PRF affects aliasing, not the magnitude of the shift.",
      "Wrong. That lowers the shift.",
      "Wrong. Depth does not change the physics of the shift.",
    ],
  },
  {
    topic: "physics",
    q: "A 5 MHz probe is used instead of a 3.5 MHz probe for a deep abdominal structure. What is the trade-off?",
    options: [
      "Better axial resolution but poorer penetration",
      "Better penetration but poorer resolution",
      "Both resolution and penetration improve",
      "No difference in either",
    ],
    correct: 0,
    explain:
      "Higher frequency gives a shorter wavelength and better axial resolution, but attenuation increases with frequency, so penetration falls. Resolution and penetration always trade against each other.",
    rationale: [
      "Correct. Better resolution, worse penetration.",
      "Wrong. That is what a lower frequency gives.",
      "Wrong. They trade off.",
      "Wrong. Frequency changes both.",
    ],
  },
  {
    topic: "physics",
    q: "Which statement about the ALARA principle is correct?",
    options: [
      "Exposure should be kept as low as reasonably achievable while obtaining the diagnostic information needed, with particular care in the first trimester",
      "Ultrasound should be avoided entirely in pregnancy",
      "Output should be maximised to shorten the examination",
      "ALARA applies only to CT",
    ],
    correct: 0,
    explain:
      "ALARA means keeping the acoustic output and dwell time to the minimum that still answers the clinical question. No epidemiological evidence links diagnostic ultrasound to fetal harm, but the precautionary principle still applies, and the first trimester is treated with particular care.",
    rationale: [
      "Correct. Minimum exposure consistent with the diagnostic need.",
      "Wrong. Ultrasound is the first-line imaging modality in pregnancy.",
      "Wrong. That is the opposite of ALARA.",
      "Wrong. It applies to all ionising and non-ionising imaging, including ultrasound.",
    ],
  },
  {
    topic: "physics",
    q: "What does the thermal index describe?",
    options: [
      "The potential for tissue heating from absorbed acoustic energy",
      "The likelihood of cavitation from microbubbles",
      "The image frame rate",
      "The axial resolution",
    ],
    correct: 0,
    explain:
      "The thermal index estimates temperature rise from absorption of ultrasound energy, and the mechanical index estimates the potential for cavitation. Both are displayed as safety indices and should be watched during prolonged or high-output examinations.",
    rationale: [
      "Correct. Heating potential.",
      "Wrong. That is the mechanical index.",
      "Wrong. Frame rate is a display property.",
      "Wrong. Resolution relates to frequency and pulse length.",
    ],
  },
  {
    topic: "physics",
    q: "A mirror image artefact appears behind the diaphragm. What causes it?",
    options: [
      "The strong reflector delays the beam and the machine places the returning echoes beyond it",
      "The machine's gain is too high",
      "Blood flow is too fast",
      "There is gas in the stomach",
    ],
    correct: 0,
    explain:
      "A mirror image is produced by a large, smooth reflector such as the diaphragm. The beam reflects off it, interrogates tissue on the far side, and the returning echoes are mapped as if they lay beyond the reflector, duplicating the structure.",
    rationale: [
      "Correct. A strong reflector creates a duplicated image.",
      "Wrong. Gain affects brightness, not duplication.",
      "Wrong. Flow velocity relates to Doppler.",
      "Wrong. Gas produces shadowing and ring-down, not a mirror image.",
    ],
  },
  {
    topic: "physics",
    q: "Which factor most improves lateral resolution?",
    options: [
      "Focusing the beam at the depth of interest",
      "Increasing the overall gain",
      "Increasing the depth setting",
      "Reducing the frame rate",
    ],
    correct: 0,
    explain:
      "Lateral resolution depends on beam width, which is narrowest at the focal zone. Moving the focus to the depth of the structure of interest is the practical way to sharpen it. Gain changes brightness, not width.",
    rationale: [
      "Correct. Focus at the target depth.",
      "Wrong. Gain does not change beam width.",
      "Wrong. Depth setting changes the field of view.",
      "Wrong. Frame rate does not affect beam width.",
    ],
  },
  {
    topic: "physics",
    q: "Which of these is the correct definition of the mechanical index?",
    options: [
      "Peak negative pressure divided by the square root of the frequency",
      "Peak positive pressure times the frequency",
      "The ratio of frame rate to depth",
      "The intensity divided by the beam area",
    ],
    correct: 0,
    explain:
      "The mechanical index relates the peak rarefactional pressure to the square root of the centre frequency; it estimates the likelihood of cavitation. Higher values carry more risk, particularly with gas bodies or contrast agents.",
    rationale: [
      "Correct. The standard definition.",
      "Wrong. The relationship is inverse with frequency and uses the negative pressure.",
      "Wrong. That is unrelated.",
      "Wrong. Intensity and area are not the mechanical index.",
    ],
  },
  {
    topic: "physics",
    q: "A shadow appears behind the edge of a curved structure such as a cyst. This is:",
    options: [
      "Edge (refractive) shadowing, from refraction at the curved interface",
      "True attenuation shadowing from calcification",
      "Posterior enhancement",
      "Reverberation",
    ],
    correct: 0,
    explain:
      "At a curved interface between media with different propagation speeds, the beam is refracted and a narrow band of reduced intensity appears behind the edge. It is a grey-scale artefact and can mimic a real shadow, which is why its position at the edge of the structure matters.",
    rationale: [
      "Correct. Refractive edge shadowing.",
      "Wrong. That would be a clean dark band behind a dense structure.",
      "Wrong. Enhancement is bright.",
      "Wrong. Reverberation produces repeating echoes.",
    ],
  },
  {
    topic: "physics",
    q: "Which setting change will most reduce aliasing in a high-velocity vessel?",
    options: [
      "Raising the pulse repetition frequency and using a lower-frequency probe for Doppler",
      "Increasing the colour gain",
      "Decreasing the scale",
      "Increasing the depth",
    ],
    correct: 0,
    explain:
      "Aliasing is resolved by raising the PRF (which raises the Nyquist limit) or by lowering the Doppler frequency so the shift is smaller. Increasing the colour scale is the same idea as raising the PRF; decreasing it makes aliasing worse.",
    rationale: [
      "Correct. Higher PRF and lower frequency.",
      "Wrong. Gain does not change the Nyquist limit.",
      "Wrong. That makes aliasing worse.",
      "Wrong. Depth does not raise the Nyquist limit.",
    ],
  },
  {
    topic: "physics",
    q: "Which statement about the safety of Doppler in the first trimester is most defensible?",
    options: [
      "Spectral and colour Doppler raise local energy deposition and should be used only when there is a clinical indication, at the lowest output for the shortest time",
      "Doppler is completely risk-free at any output",
      "Doppler should never be used in the first trimester",
      "Doppler energy is lower than B-mode at all settings",
    ],
    correct: 0,
    explain:
      "Doppler modes deposit more energy in a smaller volume than B-mode, so the precautionary approach is to use them for a defined clinical question at the lowest output. There is no evidence of harm at diagnostic levels, but there is also no benefit in setting the output high by default.",
    rationale: [
      "Correct. Use only with an indication, minimum output, minimum time.",
      "Wrong. No imaging modality is risk-free by assertion.",
      "Wrong. It has clear first-trimester indications, such as confirming viability where needed.",
      "Wrong. Doppler can deposit more energy, not less.",
    ],
  },
  {
    topic: "physics",
    q: "A structure is measured with calipers on a frozen image. Which of these would make the measurement unreliable?",
    options: [
      "Measuring across an oblique plane rather than the true maximum diameter",
      "Using the same plane as the previous measurement",
      "Averaging two orthogonal dimensions",
      "Measuring the inner-to-inner distance as specified",
    ],
    correct: 0,
    explain:
      "An oblique plane underestimates the true diameter. Reproducible measurement requires the fixed definition of each structure and the plane in which that definition is applied, which is why the app states the convention for each measurement.",
    rationale: [
      "Correct. An oblique plane misrepresents the diameter.",
      "Wrong. Using the same plane is what makes measurements comparable.",
      "Wrong. Averaging is standard practice for follicles.",
      "Wrong. Inner-to-inner is the specified convention for several measurements.",
    ],
  },
  {
    topic: "physics",
    q: "A 4 MHz curvilinear probe and a 9 MHz linear probe are both available for a 12 cm deep liver lesion. Which is the honest choice, and why?",
    options: [
      "The 4 MHz curvilinear probe, because penetration matters more than resolution at that depth",
      "The 9 MHz linear probe, because higher frequency is always better",
      "Either will give the same image at that depth",
      "Neither can image a lesion at 12 cm",
    ],
    correct: 0,
    explain:
      "Attenuation rises with frequency, so a 9 MHz probe will not reach a 12 cm depth usefully. The curvilinear 4 MHz probe gives a coarser but diagnostic image, which is the correct trade: an image with resolution you cannot see through is worth less than one you can.",
    rationale: [
      "Correct. Depth favours the lower frequency, and the curvilinear footprint suits the abdomen.",
      "Wrong. Resolution is useless without penetration.",
      "Wrong. Attenuation differs with frequency, so the images are not equivalent.",
      "Wrong. A 4 MHz curvilinear probe images 12 cm routinely.",
    ],
  },
  {
    topic: "physics",
    q: "A fetal long bone is measured in two orthogonal planes and gives 28 mm and 34 mm. What is the best explanation?",
    options: [
      "The longer measurement probably includes a cartilaginous end or is off-axis; both must be reviewed",
      "The shorter measurement is always correct",
      "The difference is within the tolerance for bone measurement",
      "The longer measurement is the true length and should be reported",
    ],
    correct: 0,
    explain:
      "A 6 mm discrepancy in a 30 mm bone is not measurement noise, it is a technique difference: including the epiphysis, or measuring a foreshortened off-axis view. The correct response is to find the plane that satisfies the definition and use it consistently.",
    rationale: [
      "Correct. Look for the cause of the discrepancy in the plane and the landmarks.",
      "Wrong. The shorter value is not automatically right.",
      "Wrong. A 20% difference is well outside typical inter-observer variation.",
      "Wrong. The longer measurement may be the wrong one when it includes cartilage.",
    ],
  },
  {
    topic: "physics",
    q: "Which artefact can make a gestational sac appear to contain a fetal pole that is not there?",
    options: [
      "Reverberation from a strong reflector, producing a repeating spurious echo",
      "Posterior acoustic enhancement",
      "Refractive edge shadowing",
      "Side-lobe or grating-lobe artefact",
    ],
    correct: 0,
    explain:
      "Reverberation produces echoes at multiples of the reflector distance, which can mimic a structure inside a fluid-filled space. To distinguish a real structure, change the angle and the focal zone: a true structure persists, and an artefact moves or disappears.",
    rationale: [
      "Correct. Reverberation creates spurious repeating echoes.",
      "Wrong. Enhancement brightens the region behind a fluid; it does not imitate a structure.",
      "Wrong. Edge shadowing produces a dark band behind a curved interface.",
      "Wrong. Side lobes produce low-level echogenicity outside the main beam, not a discrete internal structure.",
    ],
  },
  {
    topic: "physics",
    q: "A colour Doppler image of a fetal heart shows flow in one direction as red and the opposite as blue, with a bright mix at the centre of a high-velocity jet. What is happening?",
    options: [
      "Aliasing where the velocity exceeds the Nyquist limit, mixed with variance display",
      "Reversal of flow in both directions at once",
      "A normal colour map for any speed",
      "Evidence of a septal defect",
    ],
    correct: 0,
    explain:
      "Colour maps encode direction as hue and speed as brightness, and wrap when the shift exceeds the Nyquist limit. A high-velocity jet with a bright mixed centre is aliasing plus variance, and it is avoided by raising the scale or lowering the frequency rather than by diagnosing from the colour alone.",
    rationale: [
      "Correct. Aliasing at the centre of a high-velocity jet.",
      "Wrong. Flow does not reverse direction at the centre of a jet.",
      "Wrong. The map is normal; the velocity has exceeded what the settings can encode.",
      "Wrong. Colour cannot diagnose a septal defect on its own.",
    ],
  },
  {
    topic: "physics",
    q: "The thermal index is 1.3 during a prolonged colour Doppler examination in the first trimester. What is the principle behind what that number asks you to do?",
    options: [
      "Reduce dwell time and output, because it estimates heating and ALARA applies most strictly early on",
      "Increase the output to finish sooner",
      "Nothing, because the thermal index only applies in the third trimester",
      "Switch off the safety indices, as they are advisory only",
    ],
    correct: 0,
    explain:
      "The thermal index estimates the potential temperature rise. It is a prompt to keep exposure as low as reasonably achievable — shorter dwell time, lower output, Doppler only where there is a clinical question — and the first trimester gets the most conservative reading.",
    rationale: [
      "Correct. Shorter, lower, and justified by a clinical question.",
      "Wrong. That is the opposite of ALARA.",
      "Wrong. The indices apply throughout pregnancy and are watched most closely early.",
      "Wrong. The indices exist to be read.",
    ],
  },
  {
    topic: "physics",
    q: "A liver appears brighter than the right kidney cortex, and the diaphragm looks less bright than expected. What combination explains this?",
    options: [
      "Increased hepatic echogenicity with deep attenuation, the pattern of hepatic steatosis",
      "A shadow from a gallstone",
      "Posterior enhancement behind the gallbladder",
      "A mirror image at the diaphragm",
    ],
    correct: 0,
    explain:
      "Fatty infiltration raises hepatic echogenicity and attenuates the beam, so deep structures and the diaphragm appear less bright. The two findings together are the classic fatty-liver pattern, and the degree of brightness tracks the degree of steatosis.",
    rationale: [
      "Correct. Bright liver with deep attenuation is the steatosis pattern.",
      "Wrong. Shadowing is a focal dark band, not a diffuse brightness difference.",
      "Wrong. Enhancement is focal brightening behind a fluid collection.",
      "Wrong. A mirror image duplicates a structure, not changes its echogenicity.",
    ],
  },
  {
    topic: "physics",
    q: "A 3 mm stone and a 3 mm polyp are both in the gallbladder. Which finding separates them?",
    options: [
      "The stone moves with posture and shadows; the polyp is fixed to the wall and does not shadow",
      "The stone is echogenic and the polyp is anechoic",
      "The stone enhances the tissue behind it",
      "They cannot be separated by ultrasound",
    ],
    correct: 0,
    explain:
      "Gallstones are mobile, dependently sited and cast an acoustic shadow, while polyps are fixed, non-mobile and do not shadow. That combination of mobility, position and shadowing is what distinguishes them.",
    rationale: [
      "Correct. Mobility and shadowing separate a stone from a polyp.",
      "Wrong. Polyps are echogenic too; anechoic describes fluid.",
      "Wrong. Stones attenuate, producing shadowing rather than enhancement.",
      "Wrong. The distinction is made routinely with these signs.",
    ],
  },
  {
    topic: "physics",
    q: "Which change improves the signal-to-noise ratio in a deep, attenuating structure without changing the displayed scale?",
    options: [
      "Raising the time gain compensation in the far field",
      "Lowering the overall gain",
      "Narrowing the field of view only",
      "Increasing the frame rate only",
    ],
    correct: 0,
    explain:
      "Time gain compensation compensates for depth-dependent attenuation, so raising the far-field gain restores echoes from deep tissue that would otherwise be lost. Overall gain raises everything, including noise near the transducer.",
    rationale: [
      "Correct. Far-field TGC compensates for attenuation with depth.",
      "Wrong. That reduces the whole image, including the deep signal.",
      "Wrong. Field of view does not compensate for attenuation.",
      "Wrong. Frame rate is a temporal property.",
    ],
  },
  {
    topic: "physics",
    q: "A shadow behind the fetal skull and a bright band behind the bladder are both artefacts of the same physical property. Which one?",
    options: [
      "Attenuation — high behind bone, low through fluid",
      "The speed of sound — higher in bone and lower in fluid",
      "Refraction — at curved interfaces",
      "The Doppler effect",
    ],
    correct: 0,
    explain:
      "Both are consequences of how much energy is lost to the beam as it travels. Bone absorbs and reflects strongly, so what lies behind it receives little and appears dark; fluid absorbs little, so what lies behind it appears bright.",
    rationale: [
      "Correct. Different attenuation produces both the shadow and the enhancement.",
      "Wrong. The speed of sound explains position and refraction effects, not these brightness changes.",
      "Wrong. Refraction accounts for edge shadowing specifically, not for enhancement.",
      "Wrong. The Doppler effect concerns moving blood.",
    ],
  },
  {
    topic: "physics",
    q: "A fetal spine is imaged at 45 degrees to the beam, and the posterior elements appear brighter than the vertebral bodies. What does this tell you about the examination?",
    options: [
      "The angle is changing which interfaces return echoes most strongly, so the bony detail is not being shown at its best",
      "The spine is abnormal",
      "The gain is set too high",
      "Nothing; the appearance is angle-independent",
    ],
    correct: 0,
    explain:
      "Reflection is strongest when the beam meets an interface at 90 degrees, so the appearance of bone depends heavily on the angle of insonation. A spinal survey requires a sweep through several angles, and a single oblique view is not a survey.",
    rationale: [
      "Correct. The angle governs which interfaces reflect, so the view is not diagnostic alone.",
      "Wrong. Angle-dependent brightness is not an abnormality.",
      "Wrong. Gain changes overall brightness, not the angle effect.",
      "Wrong. Reflection is angle-dependent.",
    ],
  },
  {
    topic: "physics",
    q: "A cyst appears to have internal echoes that disappear when the patient is scanned from a different angle. What is the most likely explanation?",
    options: [
      "Slice-thickness or partial-volume artefact, where echoes from adjacent tissue are included in the slice",
      "A true solid component",
      "Posterior enhancement",
      "Aliasing",
    ],
    correct: 0,
    explain:
      "A thick slice includes tissue above and below the plane, so echoes from the wall or surrounding tissue can appear inside a fluid collection. Changing the angle or narrowing the slice makes the spurious echoes disappear, which is how they are distinguished from real contents.",
    rationale: [
      "Correct. Partial-volume artefact from a thick slice.",
      "Wrong. A solid component does not vanish with a change of angle.",
      "Wrong. Enhancement brightens behind the cyst.",
      "Wrong. Aliasing concerns Doppler velocities.",
    ],
  },
  {
    topic: "physics",
    q: "Which adjustment reduces the frame rate most directly?",
    options: [
      "Increasing the depth and the number of focal zones",
      "Increasing the overall gain",
      "Decreasing the depth",
      "Narrowing the sector width",
    ],
    correct: 0,
    explain:
      "Frame rate falls as the machine has to wait longer for echoes and to process more focal zones. Depth and focal zone number are the two settings that most directly trade temporal resolution for image quality.",
    rationale: [
      "Correct. Deeper imaging and more focal zones both lower the frame rate.",
      "Wrong. Gain changes brightness, not acquisition time.",
      "Wrong. Less depth raises the frame rate.",
      "Wrong. A narrower sector raises the frame rate.",
    ],
  },
  {
    topic: "physics",
    q: "A needle appears to bend as it passes through a fascial plane on ultrasound. What is the explanation?",
    options: [
      "Refraction at the interface between tissues with different propagation speeds",
      "The needle is flexible and is physically bending",
      "The needle is out of the plane",
      "Aliasing",
    ],
    correct: 0,
    explain:
      "Refraction bends the beam as it crosses an interface between media of different acoustic impedance, so a straight needle can appear displaced or bent. Recognising it prevents the operator chasing a needle that has not moved.",
    rationale: [
      "Correct. Refraction at a tissue interface.",
      "Wrong. Physical bending is possible but a sudden apparent kink at a fascial plane is refractive.",
      "Wrong. Out-of-plane shows a dot, not a bend.",
      "Wrong. Aliasing concerns Doppler.",
    ],
  },
  {
    topic: "physics",
    q: "Which statement best explains why harmonic imaging improves image quality in a large patient?",
    options: [
      "Tissue harmonics are generated in the beam and suppress side-lobe and reverberation clutter",
      "Harmonics increase the penetration of the fundamental beam",
      "Harmonics double the frame rate",
      "Harmonics remove the need for gain adjustment",
    ],
    correct: 0,
    explain:
      "Harmonic imaging receives at twice the transmitted frequency, where artefact energy from side lobes and reverberation is relatively low. The result is a cleaner image in a technically difficult patient, at some cost in penetration.",
    rationale: [
      "Correct. Harmonics reduce clutter from side lobes and reverberation.",
      "Wrong. Harmonics reduce penetration slightly rather than increasing it.",
      "Wrong. Frame rate is not the mechanism.",
      "Wrong. Gain still has to be set.",
    ],
  },
  {
    topic: "physics",
    q: "A 12-week scan shows a live fetus, and the operator wants to document the heart rate. Which approach respects ALARA?",
    options: [
      "Use the lowest output and shortest time needed to obtain the rate, since spectral Doppler deposits more energy",
      "Run spectral Doppler for a minute to obtain a clean trace",
      "Use maximum output so the trace is obtained quickly",
      "Skip the measurement, since heart rate is not clinically useful",
    ],
    correct: 0,
    explain:
      "Spectral Doppler concentrates energy and is the highest-output mode in routine use. The ALARA approach is to obtain the measurement in as short a time and at as low an output as will give a diagnostic trace, rather than running it longer than needed.",
    rationale: [
      "Correct. Minimum output and time for a diagnostic trace.",
      "Wrong. Prolonged exposure for a cosmetic trace is not justified.",
      "Wrong. That is the opposite of ALARA.",
      "Wrong. Heart rate is clinically relevant.",
    ],
  },
  {
    topic: "physics",
    q: "A structure measures 6 cm on screen but the patient's body habitus suggests it should be smaller. What could cause a systematic overestimation?",
    options: [
      "A speed-of-sound error where the true propagation speed is lower than the assumed 1540 m/s",
      "Posterior enhancement",
      "A high frame rate",
      "Reduced gain",
    ],
    correct: 0,
    explain:
      "Distance is calculated from time and an assumed speed. Where sound travels more slowly than the assumption, echoes take longer than expected and structures are placed too deep.",
    rationale: [
      "Correct. A lower true speed produces overestimation of depth and size.",
      "Wrong. Enhancement changes brightness.",
      "Wrong. Frame rate is a temporal property.",
      "Wrong. Gain changes brightness.",
    ],
  },
  {
    topic: "physics",
    q: "Which of these best explains why a large cyst shows through-transmission?",
    options: [
      "Fluid attenuates less than the surrounding soft tissue, so distal echoes are relatively strong",
      "Fluid reflects more than soft tissue",
      "Fluid has a higher acoustic impedance",
      "Fluid produces harmonics",
    ],
    correct: 0,
    explain:
      "Through-transmission, or posterior enhancement, is the visible consequence of low attenuation in fluid. It is a useful sign that a structure is cystic, and it is the mirror image of the shadow cast by a stone.",
    rationale: [
      "Correct. Low attenuation in fluid produces relative brightening behind it.",
      "Wrong. Strong reflection produces shadowing, not enhancement.",
      "Wrong. Fluid has a lower impedance than most soft tissue.",
      "Wrong. Harmonics relate to nonlinear propagation, not to this sign.",
    ],
  },
  {
    topic: "physics",
    q: "An operator cannot see the deep aspect of a large fibroid. Which combination of changes is most appropriate?",
    options: [
      "Lower the frequency, reduce the number of focal zones and accept a lower frame rate",
      "Raise the frequency and increase the frame rate",
      "Increase the gain only",
      "Narrow the sector and raise the frequency",
    ],
    correct: 0,
    explain:
      "Penetration is the problem, and penetration improves with a lower frequency. Reducing the focal zones partly offsets the frame-rate cost, so the deep aspect can be seen with an acceptable temporal resolution.",
    rationale: [
      "Correct. Lower frequency with fewer focal zones is the penetration trade.",
      "Wrong. Higher frequency reduces penetration.",
      "Wrong. Gain cannot recover echoes that never return.",
      "Wrong. Higher frequency works against penetration.",
    ],
  },
  {
    topic: "physics",
    q: "A spectral Doppler trace shows a mirrored waveform above and below the baseline. What is the likely cause?",
    options: [
      "The gain is too high, so the system is displaying noise as a mirror image of the true trace",
      "The vessel is stenosed",
      "Aliasing at the Nyquist limit",
      "The angle of insonation is zero",
    ],
    correct: 0,
    explain:
      "Excessive Doppler gain produces a mirror-image artefact, with a faint copy of the waveform on the other side of the baseline. Reducing the gain until the spectral window is clean removes it.",
    rationale: [
      "Correct. Too much Doppler gain creates the mirror image.",
      "Wrong. Stenosis raises velocity; it does not mirror the trace.",
      "Wrong. Aliasing wraps the peak, which looks different.",
      "Wrong. A zero angle maximises the signal without mirroring.",
    ],
  },
];
