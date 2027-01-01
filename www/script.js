/* ============================================================
   Class 10 Science — Samacheer Kalvi Book-Back MCQ Practice
   Data format:
   [ question, [options], correctIndex, type?, verifiedNote? ]
   type: undefined => "Choose"; "AR" => Assertion & Reason
   ============================================================ */

const CHAPTERS = [
  {
    n: 1,
    title: "Laws of Motion",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-1/",
    page: "Not printed on the online source page",
    qs: [
      ["Inertia of a body depends on:", ["weight of the object", "acceleration due to gravity of the planet", "mass of the object", "both (a) & (b)"], 2],
      ["Impulse is equals to ______.", ["rate of change of momentum", "rate of force and time", "change of momentum", "rate of change of mass"], 2],
      ["Newton’s III law is applicable:", ["for a body is at rest", "for a body in motion", "both (a) & (b)", "only for bodies with equal masses"], 2, null, "Source key said (b); corrected to (c) because the third law applies to bodies at rest and in motion."],
      ["Plotting a graph for momentum on the X-axis and time on Y-axis. Slope of momentum-time graph gives _____.", ["Impulsive force", "Acceleration", "Force", "Rate of force"], 2],
      ["In which of the following sport the turning effect of force is used?", ["swimming", "tennis", "cycling", "hockey"], 2],
      ["The unit of ‘g’ is ms⁻². It can also be expressed as:", ["cm s⁻²", "N kg⁻¹", "N m² kg⁻¹", "cm² s⁻²"], 1, null, "Source key gives (a); (b) is the SI-derived unit equivalent to m s⁻². Treat this item as ambiguous."],
      ["One kilogram force equals to _____.", ["9.8 dyne", "9.8 × 10⁴ N", "98 × 10⁴ dyne", "980 dyne"], 2],
      ["The mass of a body is measured on planet Earth as M kg. When it is taken to a planet of radius half that of the Earth then its value will be ____ kg.", ["4 M", "2 M", "M/4", "M"], 3, null, "Source key said (c); corrected to (d). Mass does not change from place to place."],
      ["If the Earth shrinks to 50% of its real radius its mass remaining the same, the weight of a body on the Earth will:", ["decrease by 50%", "increase by 50%", "decrease by 25%", "increase by 300%"], 3, null, "Source key said (c); corrected to (d). g becomes 4g, so weight becomes 4W, an increase of 300%."],
      ["To project the rockets which of the following principle(s) is / (are) required?", ["Newton’s third law of motion", "Newton’s law of gravitation", "law of conservation of linear momentum", "both a and c"], 3]
    ]
  },
  {
    n: 2,
    title: "Optics",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-2/",
    page: "Not printed on the online source page",
    qs: [
      ["The refractive index of four substances A, B, C and D are 1.31, 1.43, 1.33, 2.4 respectively. The speed of light is maximum in:", ["A", "B", "C", "D"], 0],
      ["Where should an object be placed so that a real and inverted image of same size is obtained by a convex lens?", ["f", "2f", "infinity", "between f and 2f"], 1],
      ["Magnification of a convex lens is _____.", ["positive", "negative", "either positive or negative", "zero"], 2, null, "Source key said (b); corrected to (c). A convex lens gives negative magnification for real images and positive magnification for virtual images."],
      ["A convex lens forms a real, diminished point sized image at focus. Then the position of the object is at:", ["focus", "infinity", "at 2f", "between f and 2f"], 1],
      ["Power of a lens is −4 D, then its focal length is:", ["4 m", "−40 m", "−0.25 m", "−2.5 m"], 2, null, "Source key said (d); corrected to (c). f = 1/P = 1/(−4) = −0.25 m."],
      ["In a myopic eye, the image of the object is formed _____.", ["behind the retina", "on the retina", "in front of the retina", "on the blind spot"], 2],
      ["The eye defect ‘presbyopia’ can be corrected by:", ["convex lens", "concave lens", "convex mirror", "bi focal lenses"], 3],
      ["Which of the following lens would you prefer to use while reading small letters found in a dictionary?", ["A convex lens of focal length 5 cm", "A concave lens of focal length 5 cm", "A convex lens of focal length 10 cm", "A concave lens of focal length 10 cm"], 0, null, "Source key said (d); corrected to (a). A short-focus convex lens works as a magnifying glass."],
      ["If V_B, V_G, V_R be the velocity of blue, green and red light respectively in a glass prism, then which of the following statement gives the correct relation?", ["V_B = V_G = V_R", "V_B > V_G > V_R", "V_B < V_G < V_R", "V_B < V_G > V_R"], 2],
      ["Assertion: If the refractive index of the medium is high (denser medium) the velocity of the light in that medium will be small. Reason: Refractive index of the medium is inversely proportional to the velocity of the light.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 0, "AR"],
      ["Assertion: Myopia is due to the increase in the converging power of eye lens. Reason: Myopia can be corrected with the help of concave lens.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 0, "AR"]
    ]
  },
  {
    n: 3,
    title: "Thermal Physics",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-3/",
    page: "Not printed on the online source page",
    qs: [
      ["The value of universal gas constant:", ["3.81 mol⁻¹ K⁻¹", "8.03 mol⁻¹ K⁻¹", "1.38 mol⁻¹ K⁻¹", "8.31 mol⁻¹ K⁻¹"], 3],
      ["If a substance is heated or cooled, the change in mass of that substance is:", ["positive", "negative", "zero", "none of the above"], 2, null, "Source key said (b); corrected to (c). Mass is unchanged by heating or cooling."],
      ["If a substance is heated or cooled, the linear expansion occurs along the axis of ______.", ["X or −X", "Y or −Y", "both (a) and (b)", "either (a) or (b)"], 2],
      ["Temperature is the average ______ of the molecules of a substance.", ["difference in K.E and P.E", "sum of P.E and K.E", "difference in T.E and P.E", "difference in K.E and T.E"], 1],
      ["Assertion: There is no effects on other end when one end of the rod is only heated. Reason: Heat always flows from a region of lower temperature to higher temperature of the rod.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 1, "AR"],
      ["Assertion: Gas is highly compressible than solid and liquid. Reason: Interatomic or intermolecular distance in the gas is comparably high.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 0, "AR"]
    ]
  },
  {
    n: 4,
    title: "Electricity",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-4/",
    page: "Not printed on the online source page",
    qs: [
      ["Which of the following is correct?", ["Rate of change of charge is electrical power.", "Rate of change of charge is current.", "Rate of change of energy is current.", "Rate of change of current is charge."], 1],
      ["SI unit of resistance is:", ["mho", "joule", "ohm", "ohm meter"], 2],
      ["In a simple circuit, why does the bulb glow when you close the switch?", ["The switch produces electricity.", "Closing the switch completes the circuit.", "Closing the switch breaks the circuit.", "The bulb is getting charged."], 1],
      ["Kilowatt hour is the unit of:", ["resistivity", "conductivity", "electrical energy", "electrical power"], 2],
      ["Assertion: Electric appliances with a metallic body have three wire connections. Reason: Three pin connections reduce heating of the connecting wires.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 1, "AR"],
      ["Assertion: In a simple battery circuit the point of highest potential is the positive terminal of the battery. Reason: The current flows towards the point of the highest potential.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 2, "AR", "Source key said (b); corrected to (c). Current flows from higher to lower potential, so the reason is false."],
      ["Assertion: LED bulbs are far better than incandescent bulbs. Reason: LED bulbs consume less power than incandescent bulbs.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 0, "AR"]
    ]
  },
  {
    n: 5,
    title: "Acoustics",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-5/",
    page: "Not printed on the online source page",
    qs: [
      ["When a sound wave travels through air, the air particles:", ["vibrate along the direction of the wave motion.", "vibrate but not in any fixed direction.", "vibrate perpendicular to the direction of the wave motion.", "do not vibrate."], 0],
      ["The velocity of sound in a gaseous medium is 330 ms⁻¹. If the pressure is increased by 4 times without causing a change in the temperature, the velocity of sound in the gas is _____.", ["330 ms⁻¹", "660 ms⁻¹", "156 ms⁻¹", "990 ms⁻¹"], 0],
      ["The frequency, which is audible to the human ear is:", ["50 kHz", "20 kHz", "15000 kHz", "10000 kHz"], 1],
      ["The velocity of sound in air at a particular temperature is 330 ms⁻¹. What will be its value when the temperature is doubled and the pressure is halved?", ["330 ms⁻¹", "165 ms⁻¹", "330 × √2 ms⁻¹", "320/√2 ms⁻¹"], 2],
      ["If a sound wave travels with a frequency of 1.25 × 10⁴ Hz at 344 ms⁻¹, the wavelength will be:", ["27.52 m", "275.2 m", "0.02752 m", "2.752 m"], 2],
      ["The sound waves are reflected from an obstacle into the same medium from which they were incident. Which of the following changes?", ["speed", "frequency", "wavelength", "none of these"], 3],
      ["The velocity of sound in the atmosphere of a planet is 500 ms⁻¹. The minimum distance between the sources of sound and the obstacle to hearing the echo should be ______.", ["17 m", "20 m", "25 m", "50 m"], 2],
      ["Assertion: Sound travels faster in solids than in gases. Reason: Solid posses a greater density than that of gases.", ["(a) both assertion and reason are true and reason is the correct explanation of assertion", "(b) both assertion and reason are true but reason is not the correct explanation of assertion", "(c) assertion is true but reason is false", "(d) assertion is false but reason is true"], 2, "AR"]
    ]
  },
  {
    n: 6,
    title: "Nuclear Physics",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-6/",
    page: "Not printed on the online source page",
    qs: [
      ["Man-made radioactivity is also known as:", ["Induced radioactivity", "Spontaneous radioactivity", "Artificial radioactivity", "(a) and (c)"], 0],
      ["Unit of radioactivity is _____.", ["roentgen", "curie", "becquerel", "all the above"], 3],
      ["Artificial radioactivity was discovered by:", ["Becquerel", "Irene Curie", "Roentgen", "Neils Bohr"], 1],
      ["In which of the following, no change in mass number of the daughter nuclei takes place _____. (i) α decay (ii) β decay (iii) γ decay (iv) neutron decay", ["(i) is correct", "(ii) and (iii) are correct", "(i) & (iv) are correct", "(ii) & (iv) are correct"], 1],
      ["……. isotope is used for the treatment of cancer.", ["Radio Iodine", "Radio Cobalt", "Radio Carbon", "Radio Nickel"], 1],
      ["Gaming radiations are dangerous because of _____.", ["it affects eyes & bones", "it affects tissues", "it produces genetic disorder", "it produces an enormous amount of heat"], 2],
      ["……… aprons are used to protect us from gamma radiations.", ["Lead oxide", "Iron", "Lead", "Aluminium"], 2],
      ["Which of the following statements is/are correct? (i) α particles are photons. (ii) Penetrating power of γ radiation is very low. (iii) Ionization power is maximum for α rays. (iv) Penetrating power of γ radiation is very high.", ["(i) & (ii) are correct", "(ii) & (iii) are correct", "(iv) only correct", "(iii) & (iv) are correct"], 3],
      ["Proton-Proton chain reaction is an example of _____.", ["Nuclear fission", "α – decay", "Nuclear fusion", "β – decay"], 2],
      ["Kamini reactor is located at:", ["Kalpakkam", "Koodankulam", "Mumbai", "Rajasthan"], 0],
      ["Which of the following is/are correct? (i) Chain reaction takes place in a nuclear reactor and an atomic bomb. (ii) The chain reaction in a nuclear reactor is controlled. (iii) The chain reaction in a nuclear reactor is not controlled. (iv) No chain reaction takes place in an atom bomb.", ["(i) only correct", "(i) & (ii) are correct", "(iv) only correct", "(iii) & (iv) are correct"], 1]
    ]
  },
  {
    n: 7,
    title: "Atoms and Molecules",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-7/",
    page: "Not printed on the online source page",
    qs: [
      ["Which of the following has the smallest mass?", ["6.023 × 10²³ atoms of He", "1 atom of He", "2 g of He", "1-mole atoms of He"], 1],
      ["Which of the following is a triatomic molecule?", ["Glucose", "Helium", "Carbon dioxide", "Hydrogen"], 2],
      ["The volume occupied by 4.4 g of CO₂ at S.T.P:", ["22.4 litre", "2.24 litre", "0.24 litre", "0.1 litre"], 1],
      ["Mass of 1 mole of Nitrogen atom is _____.", ["28 amu", "14 amu", "28 g", "14 g"], 3, null, "Source key said (b); corrected to (d). 1 mole of N atoms has mass 14 g."],
      ["Which of the following represents 1 amu?", ["Mass of a C–12 atom", "Mass of a hydrogen atom", "1/12th of the mass of a C–12 atom", "Mass of O–16 atom"], 2],
      ["Which of the following statement is incorrect?", ["One gram of C–12 contains Avogadro’s number of atoms.", "One mole of oxygen gas contains Avogadro’s number of molecules.", "One mole of hydrogen gas contains Avogadro’s number of atoms.", "One mole of electrons stands for 6.023 × 10²³ electrons."], 0],
      ["The volume occupied by 1 mole of a diatomic gas at S.T.P is:", ["11.2 litre", "5.6 litre", "22.4 litre", "44.8 litre"], 2],
      ["In the nucleus of ₂₀Ca⁴⁰, there are", ["20 protons and 40 neutrons", "20 protons and 20 neutrons", "20 protons and 40 electrons", "40 protons and 20 electrons"], 1],
      ["The gram molecular mass of oxygen molecule is _____.", ["16 g", "18 g", "32 g", "17 g"], 2],
      ["1 mole of any substance contains molecules.", ["6.023 × 10²³", "6.023 × 10⁻²³", "3.0115 × 10²³", "12.046 × 10²³"], 0],
      ["Assertion: Atomic mass of aluminium is 27. Reason: An atom of aluminium is 27 times heavier than 1/12th of the mass of the C-12 atom.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 0, "AR"],
      ["Assertion: The Relative Molecular Mass of Chlorine is 35.5 a.m.u. Reason: The natural abundance of Chlorine isotopes are not equal.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 0, "AR", "Source key said (c); corrected to (a). The assertion is correct, and the unequal isotope abundance explains the average value."]
    ]
  },
  {
    n: 8,
    title: "Periodic Classification of Elements",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-8/",
    page: "Not printed on the online source page",
    qs: [
      ["The number of periods and groups in the periodic table are:", ["6, 16", "7, 17", "8, 18", "7, 18"], 3],
      ["The basis of modern periodic law is ____.", ["atomic number", "atomic mass", "isotopic mass", "number of neutrons"], 0],
      ["……….. group contains the member of the halogen family.", ["17th", "15th", "18th", "16th"], 0],
      ["_______ is a relative periodic property.", ["atomic radii", "ionic radii", "electron affinity", "electronegativity"], 1],
      ["Chemical formula of rust is:", ["Fe0.xH₂O", "Fe04.xH₂O", "Fe₂O₃.xH₂O", "FeO"], 2],
      ["In the aluminothermic process the role of Al is:", ["oxidizing agent", "reducing agent", "hydrogenating agent", "sulphurising agent"], 1],
      ["The process of coating the surface of the metal with a thin layer of zinc is called ____.", ["painting", "thinning", "galvanization", "electroplating"], 2],
      ["Which of the following inert gas has electrons in the outermost shell?", ["He", "Ne", "Ar", "Kr"], 0],
      ["Neon shows zero electron affinity due to ____.", ["stable arrangement of neutrons", "stable configuration of electrons", "reduced size", "increased density"], 1],
      ["……….. is an important metal to form amalgam.", ["Ag", "Hg", "Mg", "Al"], 1],
      ["Assertion: The nature of bond in HF molecule is ionic. Reason: The electronegativity difference between H and F is 1.9.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 0, "AR"],
      ["Assertion: Magnesium is used to protect steel from rusting. Reason: Magnesium is more reactive than iron.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 0, "AR"],
      ["Assertion: An uncleaned copper vessel is covered with greenish layer. Reason: Copper is not attacked by alkali.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 3, "AR"]
    ]
  },
  {
    n: 9,
    title: "Solutions",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-9/",
    page: "Not printed on the online source page",
    qs: [
      ["A solution is a ______ mixture.", ["homogeneous", "heterogeneous", "homogeneous and heterogeneous", "non-homogeneous"], 0],
      ["The number of components in a binary solution is ______.", ["2", "3", "4", "5"], 0],
      ["Which of the following is the universal solvent?", ["Acetone", "Benzene", "Water", "Alcohol"], 2],
      ["A solution in which no more solute can be dissolved in a definite amount of solvent at a given temperature is called ______.", ["Saturated solution", "Unsaturated solution", "Supersaturated solution", "Dilute solution"], 0],
      ["Identify the non-aqueous solution.", ["sodium chloride in water", "glucose in water", "copper sulphate in water", "sulphur in carbon-di-sulphide"], 3],
      ["When pressure is increased at a constant temperature the solubility of gases in liquid ______.", ["No change", "increases", "decreases", "no reaction"], 1],
      ["Solubility of NaCl in 100 ml water is 36 g. If 25 g of salt is dissolved in 100 ml of water how much more salt is required for saturation:", ["12 g", "11 g", "16 g", "20 g"], 1],
      ["A 25% alcohol solution means ______.", ["25 ml of alcohol in 100 ml of water", "25 ml of alcohol in 25 ml of water", "25 ml of alcohol in 75 ml of water", "75 ml of alcohol in 25 ml of water"], 2],
      ["Deliquescence is due to:", ["Strong affinity to water", "Less affinity to water", "Strong hatred to water", "Inertness to water"], 0],
      ["Which of the following is hygroscopic in nature?", ["ferric chloride", "copper sulphate pentahydrate", "silica gel", "none of the above"], 2]
    ]
  },
  {
    n: 10,
    title: "Types of Chemical Reactions",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-10/",
    page: "Not printed on the online source page",
    qs: [
      ["H₂(g) + Cl₂(g) → 2HCl(g) is a:", ["Decomposition Reaction", "Combination Reaction", "Single Displacement Reaction", "Double Displacement Reaction"], 1, null, "Source key said (a); corrected to (b). Two elements combine to form one compound."],
      ["Photolysis is a decomposition reaction caused by ______.", ["heat", "electricity", "light", "mechanical energy"], 2],
      ["A reaction between carbon and oxygen is represented by C(s) + O₂(g) → CO₂(g) + Heat. In which of the type(s), the above reaction can be classified? (i) Combination Reaction (ii) Combustion Reaction (iii) Decomposition Reaction (iv) Irreversible Reaction", ["(i) and (ii)", "(i) and (iv)", "(i), (ii) and (iii)", "(i), (ii) and (iv)"], 3],
      ["Which of the following statements are correct about a chemical equilibrium? (i) It is dynamic in nature (ii) The rate of the forward and backward reactions are equal at equilibrium (iii) Irreversible reactions do not attain chemical equilibrium (iv) The concentration of reactants and products may be different", ["(i), (ii) and (iii)", "(i), (ii) and (iv)", "(ii), (iii) and (iv)", "(i), (iii) and (iv)"], 0],
      ["A single displacement reaction is represented by (i) Zn (ii) Ag (iii) Cu (iv) Mg. Choose the best pair.", ["i and ii", "ii and iii", "iii and iv", "i and iv"], 3],
      ["Which of the following is not an “element + element → compound” type reaction?", ["C(s) + O₂(g) → CO₂(g)", "2K(s) + Br₂(l) → 2KBr(s)", "2CO(g) + O₂(g) → 2CO₂(g)", "4Fe(s) + 3O₂(g) → 2Fe₂O₃(s)"], 2],
      ["Which of the following represents a precipitation reaction?", ["A(s) + B(s) → C(s) + D(s)", "A(s) + B(aq) → C(aq) + D(l)", "A(aq) + B(aq) → C(s) + D(aq)", "A(aq) + B(s) → C(aq) + D(l)"], 2],
      ["The pH of a solution is 3. Its [OH⁻] concentration is ______.", ["1 × 10⁻³ M", "3 M", "1 × 10⁻¹¹ M", "11 M"], 2],
      ["Powdered CaCO₃ reacts more rapidly than flaky CaCO₃ because of:", ["large surface area", "high pressure", "high concentration", "high temperature"], 0]
    ]
  },
  {
    n: 11,
    title: "Carbon and its Compounds",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-11/",
    page: "Not printed on the online source page",
    qs: [
      ["The molecular formula of an open-chain organic compound is C₃H₆. The class of the compound is:", ["alkane", "alkene", "alkyne", "alcohol"], 1],
      ["The IUPAC name of an organic compound is 3-Methyl butan-1-ol. What type of compound it is?", ["Aldehyde", "Carboxylic acid", "Ketone", "Alcohol"], 3],
      ["The secondary suffix used in IUPAC nomenclature of an aldehyde is:", ["– ol", "– oic acid", "– al", "– one"], 2],
      ["Which of the following pairs can be the successive members of a homologous series?", ["C₃H₈ and C₄H₁₀", "C₂H₂ and C₂H₄", "CH₄ and C₃H₆", "C₂H₅OH and C₄H₈OH"], 0],
      ["C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O is a:", ["Reduction of ethanol", "Combustion of ethanol", "Oxidation of ethanoic acid", "Oxidation of ethanal"], 1],
      ["Rectified spirit is an aqueous solution which contains about ______ of ethanol.", ["95.5 %", "75.5 %", "55.5 %", "45.5 %"], 0],
      ["Which of the following are used as anaesthetics?", ["Carboxylic acids", "Ethers", "Esters", "Aldehydes"], 1],
      ["TFM in soaps represents _____ content in soap.", ["mineral", "vitamin", "fatty acid", "carbohydrate"], 2],
      ["Which of the following statements is wrong about detergents?", ["It is a sodium salt of long chain fatty acids", "It is sodium salts of sulphonic acids", "The ionic part in a detergent is –SO₃⁻Na⁺", "It is effective even in hard water."], 0],
      ["Assertion: Detergents are more effective cleansing agents than soaps in hard water. Reason: Calcium and magnesium salts of detergents are water soluble.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 0, "AR"],
      ["Assertion: Alkanes are saturated hydrocarbons. Reason: Hydrocarbons consist of covalent bonds.", ["(a) Assertion and Reason are correct, Reason explains the Assertion.", "(b) Assertion is correct, Reason is wrong.", "(c) Assertion is wrong, Reason is correct.", "(d) Assertion and Reason are correct, Reason doesn’t explains Assertion."], 3, "AR"]
    ]
  },
  {
    n: 12,
    title: "Plant Anatomy and Plant Physiology",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-12/",
    page: "Not printed on the online source page",
    qs: [
      ["Casparian strips are present in ______ of the root.", ["cortex", "pith", "pericycle", "endodermis"], 3],
      ["The endarch condition is the characteristic feature of ______.", ["root", "stem", "leaves", "flower"], 1],
      ["The xylem and phloem arranged side by side on same radius is called:", ["radial", "amphivasal", "conjoint", "None of these"], 2],
      ["Which is formed during anaerobic respiration:", ["Carbohydrate", "Ethyl alcohol", "Acetyl CoA", "Pyruvate"], 1],
      ["Kreb’s cycle takes place in ______.", ["chloroplast", "mitochondrial matrix", "stomata", "inner mitochondrial membrane"], 1],
      ["Oxygen is produced at what point during photosynthesis?", ["when ATP is converted to ADP", "when CO₂ is fixed", "when H₂O is splitted", "All of these"], 2, null, "Source key said (d); corrected to (c). Oxygen is released during the photolysis of water."]
    ]
  },
  {
    n: 13,
    title: "Structural Organisation of Animals",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-13/",
    page: "Not printed on the online source page",
    qs: [
      ["In leech locomotion is performed by:", ["Anterior sucker", "Posterior sucker", "Setae", "None of the above"], 0],
      ["The segments of leech are known as _____.", ["Metameres (somites)", "Proglottids", "Strobila", "All the above"], 0],
      ["Pharyngeal ganglion in leech is a part of:", ["Excretory system", "Nervous system", "Reproductive system", "Respiratory system"], 1],
      ["The brain of leech lies above the _____.", ["Mouth", "Buccal Cavity", "Pharynx", "Crop"], 2],
      ["The body of leech has:", ["23 segments", "33 segments", "38 segments", "30 segments"], 1],
      ["Mammals are ______ animals.", ["Cold blooded", "Warm blooded", "Poikilothermic", "All the above"], 1],
      ["The animals which give birth to young ones are _____.", ["Oviparous", "Viviparous", "Ovoviviparous", "All the above"], 1, null, "Source key said (d); corrected to (b). Viviparous animals give birth to young ones."]
    ]
  },
  {
    n: 14,
    title: "Transportation in Plants and Circulation in Animals",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-14/",
    page: "Not printed on the online source page",
    qs: [
      ["Active transport involves:", ["movement of molecules from lower to higher concentration", "expenditure of energy", "it is an uphill task", "all of the above"], 3],
      ["Water which is absorbed by roots is transported to aerial parts of the plant through ______.", ["cortex", "epidermis", "phloem", "xylem"], 3],
      ["During transpiration there is loss of:", ["carbon dioxide", "oxygen", "water", "none of the above"], 2],
      ["Root hairs are ______.", ["cortical cell", "projection of the epidermal cell", "unicellular", "both b and c"], 1],
      ["Which of the following process requires energy?", ["active transport", "diffusion", "osmosis", "all of them"], 0],
      ["The wall of the human heart is made of ______.", ["Endocardium", "Epicardium", "Myocardium", "All of the above"], 3],
      ["Which is the sequence of correct blood flow?", ["ventricle – atrium – vein – arteries", "atrium – ventricle – veins – arteries", "atrium – ventricle – arteries – vein", "ventricles – vein – atrium – arteries"], 2],
      ["A patient with blood group O was injured in an accident and has blood loss. Which blood group the doctor should effectively use for transfusion in this condition?", ["O group", "AB group", "A or B group", "all blood group"], 0, null, "Source key said (d); corrected to (a). Group O patients should receive group O blood."],
      ["‘Heart of heart’ is called:", ["SA node", "AV node", "Purkinje fibres", "Bundle of His"], 0],
      ["Which one of the following regarding blood composition is correct?", ["Plasma – Blood + Lymphocyte", "Serum – Blood + Fibrinogen", "Lymph – Plasma + RBC + WBC", "Blood – Plasma + RBC + WBC + Platelets"], 3]
    ]
  },
  {
    n: 15,
    title: "Nervous System",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-15/",
    page: "Not printed on the online source page",
    qs: [
      ["Bipolar neurons are found in:", ["retina of eye", "cerebral cortex", "embryo", "respiratory epithelium"], 0],
      ["The site for processing of vision, hearing, memory, speech, intelligence, and thought is ______.", ["kidney", "ear", "brain", "lungs"], 2],
      ["In reflex action, the reflex arc is formed by:", ["brain, spinal cord, muscle", "receptor, muscle, spinal cord", "muscle, receptor, brain", "receptor, spinal cord, muscle"], 3],
      ["Dendrites transmit impulse ______ cell body and axon transmit impulse ______ cell body.", ["away from, away from", "towards, away from", "towards, towards", "away from, towards"], 1],
      ["The outer most of the three cranial meninges is:", ["arachnoid membrane", "piamater", "duramater", "myelin sheath"], 2],
      ["There are …….. pairs of cranial nerves and ………. pairs of spinal nerves.", ["12, 31", "31, 12", "12, 13", "12, 21"], 0],
      ["The neurons which carries impulse from the central nervous system to the muscle fibre _____", ["afferent neurons", "association neuron", "efferent neuron", "unipolar neuron"], 2],
      ["Which nervous band connects the two cerebral hemispheres of brain?", ["thalamus", "hypothalamus", "corpus callosum", "pons"], 2],
      ["Node of Ranvier is found in:", ["muscles", "axons", "dendrites", "cyton"], 1],
      ["Vomiting centre is located in ______.", ["medulla oblongata", "stomach", "cerebrum", "hypothalamus"], 0],
      ["Nerve cells do not possess:", ["neurilemma", "sarcolemma", "axon", "dendrites"], 1],
      ["A person who met with an accident lost control of body temperature, water balance, and hunger. Which of the following part of the brain is supposed to be damaged?", ["medulla oblongata", "cerebrum", "pons", "hypothalamus"], 3],
      ["Assertion: Cerebrospinal fluid is present throughout the central nervous system. Reason: Cerebrospinal fluid has no such functions.", ["(a) Assertion is correct and reason is wrong.", "(b) Reason is correct and the assertion is wrong.", "(c) Both assertion and reason are correct.", "(d) Both assertion and reason are wrong."], 0, "AR"],
      ["Assertion: Corpus callosum is present in space between the duramater and piamater. Reason: It serves to maintain the constant intracranial pressure.", ["(a) Assertion is correct and reason is wrong.", "(b) Reason is correct and the assertion is wrong.", "(c) Both assertion and reason are correct.", "(d) Both assertion and reason are wrong."], 3, "AR"]
    ]
  },
  {
    n: 16,
    title: "Plant and Animal Hormones",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-16/",
    page: "Not printed on the online source page",
    qs: [
      ["Gibberellins cause:", ["Shortening of genetically tall plants", "Elongation of dwarf plants", "Promotion of rooting", "Yellowing of young leaves"], 1],
      ["The hormone which has a positive effect on apical dominance is _____.", ["Cytokinin", "Auxin", "Gibberellin", "Ethylene"], 1],
      ["Which one of the following hormones is naturally not found in plants?", ["2, 4-D", "GA₃", "Gibberellin", "IAA"], 0],
      ["Avena coleoptile test was conducted by _____.", ["Darwin", "N. Smit", "Paal", "F.W. Went"], 3],
      ["To increase the sugar production in sugarcanes they are sprayed with ______.", ["Auxin", "Cytokinin", "Gibberellins", "Ethylene"], 3],
      ["LH is secreted by _____.", ["Adrenal gland", "Thyroid gland", "Anterior pituitary", "Hypothalamus"], 2],
      ["Identify the exocrine gland:", ["Pituitary gland", "Adrenal gland", "Salivary gland", "Thyroid gland"], 2],
      ["Which organ acts as both exocrine gland as well as endocrine gland?", ["Pancreas", "Kidney", "Liver", "Lungs"], 0],
      ["Which one is referred to as “Master Gland”?", ["Pineal gland", "Pituitary gland", "Thyroid gland", "Adrenal gland"], 1],
      ["Assertion (A): Application of cytokinin to marketed vegetables can keep them fresh for several days. Reason (R): Cytokinins delay senescence of leaves and other organs by mobilisation of nutrients.", ["(a) If both A and R are true and R is correct explanation of A", "(b) If both A and R are true but R is not the correct explanation of A", "(c) A is true but R is false", "(d) Both A and R are false"], 0, "AR", "Source key said (b); corrected to (a). The reason directly explains the freshness effect."],
      ["Assertion (A): Pituitary gland is referred as “Master gland”. Reason (R): It controls the functioning of other endocrine glands.", ["(a) If both A and R are true and R is correct explanation of A", "(b) If both A and R are true but R is not the correct explanation of A", "(c) A is true but R is false", "(d) Both A and R are false"], 0, "AR"],
      ["Assertion (A): Diabetes mellitus increases the blood sugar levels. Reason (R): Insulin decreases the blood sugar levels.", ["(a) If both A and R are true and R is correct explanation of A", "(b) If both A and R are true but R is not the correct explanation of A", "(c) A is true but R is false", "(d) Both A and R are false"], 0, "AR"]
    ]
  },
  {
    n: 17,
    title: "Reproduction in Plants and Animals",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-17/",
    page: "Not printed on the online source page",
    qs: [
      ["The plant which propagates with the help of its leaves is:", ["Onion", "Neem", "Ginger", "Bryophyllum"], 3],
      ["Asexual reproduction takes place through budding in ______.", ["Amoeba", "Yeast", "Plasmodium", "Bacteria"], 1],
      ["Syngamy results in the formation of:", ["Zoospores", "Conidia", "Zygote", "Chlamydospores"], 2],
      ["The essential parts of a flower are ______.", ["Calyx and Corolla", "Calyx and Androecium", "Corolla and Gynoecium", "Androecium and Gynoecium"], 3],
      ["Anemophilous flowers have:", ["Sessile stigma", "Small smooth stigma", "Colored flower", "Large feathery stigma"], 3],
      ["Male gametes in angiosperms are formed by the division of ______.", ["Generative cell", "Vegetative cell", "Microspore mother cell", "Microspore"], 0],
      ["What is true of gametes?", ["They are diploid", "They give rise to gonads", "They produce hormones", "They are formed from gonads"], 3],
      ["A single highly coiled tube where sperms are stored, get concentrated and mature is known as ______.", ["Epididymis", "Vasa efferentia", "Vas deferens", "Seminiferous tubules"], 0, null, "Source key said (d); corrected to (a). Storage, concentration and maturation occur in the epididymis."],
      ["The large elongated cells that provide nutrition to developing sperms are:", ["Primary germ cells", "Sertoli cells", "Leydig cells", "Spermatogonia"], 1],
      ["Estrogen is secreted by ______.", ["Anterior pituitary", "Primary follicle", "Graafian follicle", "Corpus luteum"], 2, null, "Source key said (b); corrected to (c). The Graafian follicle secretes estrogen."],
      ["Which one of the following is an IUCD?", ["Copper – T", "Oral pills", "Diaphragm", "Tubectomy"], 0]
    ]
  },
  {
    n: 18,
    title: "Heredity",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-18/",
    page: "Not printed on the online source page",
    qs: [
      ["According to Mendel alleles have the following character:", ["Pair of genes", "Responsible for character", "Production of gametes", "Recessive factors"], 1],
      ["9 : 3 : 3 : 1 ratio is due to ______.", ["Segregation", "Crossing over", "Independent assortment", "Recessiveness"], 2],
      ["The region of the chromosome where the spindle fibres get attached during cell division:", ["Chromomere", "Centrosome", "Centromere", "Chromonema"], 2],
      ["The centromere is found at the centre of the ______ chromosome.", ["Telocentric", "Metacentric", "Sub-metacentric", "Acrocentric"], 1],
      ["The units form the backbone of the DNA.", ["5 carbon sugar", "Phosphate", "Nitrogenous bases", "Sugar phosphate"], 3],
      ["Okazaki fragments are joined together by ______.", ["Helicase", "DNA polymerase", "RNA primer", "DNA ligase"], 3],
      ["The number of chromosomes found in human beings are:", ["22 pairs of autosomes and 1 pair of allosomes", "22 autosomes and 1 allosome", "46 autosomes", "46 pairs autosomes and 1 pair of allosomes"], 0],
      ["The loss of one or more chromosome in ploidy is called ______.", ["Tetraploidy", "Aneuploidy", "Euploidy", "Polyploidy"], 1]
    ]
  },
  {
    n: 19,
    title: "Origin and Evolution of Life",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-19/",
    page: "Not printed on the online source page",
    qs: [
      ["Biogenetic law states that:", ["Ontogeny and phylogeny go together", "Ontogeny recapitulates phylogeny", "Phylogeny recapitulates ontogeny", "There is no relationship between phylogeny and ontogeny"], 1],
      ["The ‘use and disuse theory’ was proposed by:", ["Charles Darwin", "Ernst Haeckel", "Jean Baptiste Lamarck", "Gregor Mendel"], 2],
      ["Paleontologists deal with:", ["Embryological evidences", "Fossil evidences", "Vestigial organ evidences", "All the above"], 1, null, "Source key said (a); corrected to (b). Paleontologists study fossils."],
      ["The best way of direct dating fossils of recent origin is by:", ["Radio-carbon method", "Uranium lead method", "Potassium-argon method", "Both (a) and (c)"], 0],
      ["The term Ethnobotany was coined by:", ["Khorana", "J.W. Harshberger", "Ronald Ross", "Hugo de Vries"], 1]
    ]
  },
  {
    n: 20,
    title: "Breeding and Biotechnology",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-20/",
    page: "Not printed on the online source page",
    qs: [
      ["Which method of crop improvement can be practised by a farmer if he is inexperienced?", ["clonal selection", "mass selection", "pureline selection", "hybridisation"], 1],
      ["Pusa Komal is a disease resistant variety of ______.", ["sugarcane", "rice", "cow pea", "maize"], 2],
      ["Himgiri developed by hybridisation and selection for disease resistance against rust pathogens is a variety of:", ["chilli", "maize", "sugarcane", "wheat"], 3],
      ["The miracle rice which saved millions of lives and celebrated its 50th birthday is ______.", ["IR – 8", "IR – 24", "Atomita – 2", "Ponni"], 0],
      ["Which of the following is used to produce products useful to humans by biotechnology techniques?", ["enzyme from organism", "live organism", "vitamins", "both (a) and (b)"], 0],
      ["We can cut the DNA with the help of ______.", ["scissors", "restriction endonucleases", "knife", "RNAase"], 1],
      ["rDNA is a:", ["vector DNA", "circular DNA", "recombinant of vector DNA and desired DNA", "satellite DNA"], 2],
      ["DNA fingerprinting is based on the principle of identifying ______ sequences of DNA.", ["single-stranded", "mutated", "polymorphic", "repetitive"], 3],
      ["Organisms with modified endogenous gene or a foreign gene are also known as:", ["transgenic organisms", "genetically modified", "mutated", "both (a) and (b)"], 0],
      ["In a hexaploid wheat (2n = 6x = 42) the haploid (n) and the basic (x) number of chromosomes respectively are ______.", ["n = 7 and x = 21", "n = 21 and x = 21", "n = 7 and x = 7", "n = 21 and x = 7"], 3],
      ["Assertion: Hybrid is superior than either of its parents. Reason: Hybrid vigour is lost upon inbreeding.", ["(a) Assertion is correct and reason is wrong.", "(b) Reason is correct and the assertion is wrong.", "(c) Both assertion and reason is correct.", "(d) Both assertion and reason is wrong."], 2, "AR"],
      ["Assertion: Colchicine reduces the chromosome number. Reason: It promotes the movement of sister chromatids to the opposite poles.", ["(a) Assertion is correct and reason is wrong.", "(b) Reason is correct and the assertion is wrong.", "(c) Both assertion and reason is correct.", "(d) Both assertion and reason is wrong."], 3, "AR"],
      ["Assertion: rDNA is superior over hybridisation techniques. Reason: Desired genes are inserted without introducing the undesirable genes in target organisms.", ["(a) Assertion is correct and reason is wrong.", "(b) Reason is correct and the assertion is wrong.", "(c) Both assertion and reason is correct.", "(d) Both assertion and reason is wrong."], 2, "AR", "Source key said (a); corrected to (c). The reason is also correct and supports the assertion."]
    ]
  },
  {
    n: 21,
    title: "Health and Diseases",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-21/",
    page: "Not printed on the online source page",
    qs: [
      ["Tobacco consumption is known to stimulate secretion of adrenaline. The component causing this could be:", ["Nicotine", "Tannic acid", "Curcumin", "heptin"], 0],
      ["World ‘No Tobacco Day’ is observed on _______.", ["May 31", "June 6", "April 22", "October 2"], 0],
      ["Cancer cells are more easily damaged by radiations than normal cells because they are:", ["Different in structure", "Non-dividing", "Starved mutation", "Undergoing rapid division"], 3],
      ["Which type of cancer affects lymph nodes and spleen?", ["Carcinoma", "Sarcoma", "Leukaemia", "Lymphoma"], 3, null, "Source key said (c); corrected to (d). Lymphoma affects lymph nodes and spleen."],
      ["Excessive consumption of alcohol leads to:", ["Loss of memory", "Cirrhosis of liver", "State of hallucination", "Suppression of brain"], 1],
      ["Coronary heart disease is due to _______.", ["Streptococci bacteria", "Inflammation of pericardium", "The weakening of heart valves", "Insufficient blood supply to heart muscles"], 3],
      ["Cancer of the epithelial cells is called:", ["Leukemia", "Sarcoma", "Carcinoma", "Lipoma"], 2],
      ["Metastasis is associated with _______.", ["Malignant tumour", "Benign tumour", "Both (a) and (b)", "Crown gall tumour"], 0],
      ["Polyphagia is a condition seen in:", ["Obesity", "Diabetes mellitus", "Diabetes insipidus", "AIDS"], 1],
      ["Where does alcohol effect immediately after drinking?", ["Eyes", "Auditory region", "Liver", "Central nervous system"], 3]
    ]
  },
  {
    n: 22,
    title: "Environmental Management",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-22/",
    page: "Not printed on the online source page",
    qs: [
      ["Which of the following is / are a fossil fuel? (i) Tar (ii) Coal (iii) Petroleum", ["(i) only", "(i) and (ii)", "(ii) and (iii)", "(i), (ii) and (iii)"], 2],
      ["What are the steps will you adopt for better waste management?", ["reduce the amount of waste formed", "reuse the waste", "recycle the waste", "all of the above"], 3],
      ["The gas released from vehicles exhaust are: (i) carbon monoxide (ii) Sulphur dioxide (iii) Oxides of nitrogen", ["(i) and (ii)", "(i) and (iii)", "(ii) and (iii)", "(i), (ii) and (iii)"], 1],
      ["Soil erosion can be prevented by ______.", ["deforestation", "afforestation", "over growing", "removal of vegetation"], 1],
      ["A renewable source of energy is:", ["petroleum", "coal", "nuclear fuel", "trees"], 3],
      ["Soil erosion is more where there is _______.", ["no rainfall", "low rainfall", "rainfall is high", "none of these"], 2],
      ["An inexhaustible resource is:", ["wind power", "soil fertility", "wild life", "all of the above"], 0, null, "Source key said (d); corrected to (a). Wind power is the inexhaustible resource among the options."],
      ["Common energy source in village is ______.", ["electricity", "coal", "biogas", "wood and animal dung"], 3],
      ["Green house effect refers to:", ["cooling of earth", "trapping of UV rays", "cultivation of plants", "warming of earth"], 3],
      ["A cheap, conventional, commercial and inexhaustible source of energy is _____", ["hydropower", "solar energy", "wind energy", "thermal energy"], 1],
      ["Global warming will cause", ["raise in level of oceans", "melting of glaciers", "sinking of islands", "all of these"], 3],
      ["Which of the following statement is wrong with respect to wind energy?", ["wind energy is a renewable energy", "the blades of windmill are operated with the help of an electric motor", "production of wind energy is pollution-free", "usage of wind energy can reduce the consumption of fossil fuels"], 1]
    ]
  },
  {
    n: 23,
    title: "Visual Communication",
    src: "https://samacheerkalvi.guide/samacheer-kalvi-10th-science-guide-chapter-23/",
    page: "Not printed on the online source page",
    qs: [
      ["Which software is used to create animation?", ["Paint", "PDF", "MS Word", "Scratch"], 3],
      ["All files are stored in the _______.", ["folder", "box", "pai", "scanner"], 0],
      ["Which is used to build scripts?", ["Script area", "Block palette", "Stage", "Sprite"], 0],
      ["Which is used to edit programs?", ["Inkscape", "Script editor", "Stage", "Sprite"], 1],
      ["Where you will create category of blocks?", ["Block palette", "Block menu", "Script area", "sprite"], 1],
      ["Assertion (A): Pictures and audio-visuals gives us more understanding than teaching and writing on the black board. Reason (R): The device which helps in explaining the concepts easily through pictures is known as visual communication device.", ["(a) Both assertion and reason are true, and reason is the correct explanation of assertion.", "(b) Both assertion and reason are true, but reason is not the correct explanation of assertion.", "(c) Assertion is true but reason is false.", "(d) Assertion is false but reason is true."], 0, "AR"]
    ]
  }
];

/* ============================================================
   App state and DOM
   ============================================================ */

const state = {
  currentChapter: null,
  answers: {},
  submitted: false
};

const homeView = document.getElementById("home");
const practiceView = document.getElementById("practice");
const chapterGrid = document.getElementById("chapterGrid");
const quizForm = document.getElementById("quizForm");
const practiceEyebrow = document.getElementById("practiceEyebrow");
const practiceTitle = document.getElementById("practiceTitle");
const practiceMeta = document.getElementById("practiceMeta");
const progressLabel = document.getElementById("progressLabel");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");
const submitBtn = document.getElementById("submitBtn");
const resultPanel = document.getElementById("result");
const backTop = document.getElementById("backTop");
const backBottom = document.getElementById("backBottom");

const LETTERS = ["A", "B", "C", "D"];

/* ============================================================
   Helpers
   ============================================================ */

function totalQuestions() {
  return CHAPTERS.reduce((sum, chapter) => sum + chapter.qs.length, 0);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function questionType(q) {
  return q[3] === "AR" ? "Assertion & Reason" : "Choose";
}

function questionNote(q) {
  return q[4] || "";
}

function correctOptionText(q) {
  return q[1][q[2]];
}

/* ============================================================
   Home page
   ============================================================ */

function renderHome() {
  chapterGrid.innerHTML = CHAPTERS.map((chapter) => {
    return `
      <button class="chapter-card" type="button" data-chapter="${chapter.n}">
        <div class="chapter-top">
          <span class="chapter-number">${String(chapter.n).padStart(2, "0")}</span>
          <span class="chapter-count">${chapter.qs.length} MCQs</span>
        </div>
        <h3>${escapeHtml(chapter.title)}</h3>
        <p>Book-back Choose and Assertion–Reason questions from the chapter.</p>
        <span class="chapter-open">Open practice <span aria-hidden="true">→</span></span>
      </button>
    `;
  }).join("");

  chapterGrid.querySelectorAll(".chapter-card").forEach((card) => {
    card.addEventListener("click", () => {
      openChapter(Number(card.dataset.chapter));
    });
  });
}

/* ============================================================
   Open chapter
   ============================================================ */

function openChapter(chapterNumber) {
  const chapter = CHAPTERS.find((item) => item.n === chapterNumber);
  if (!chapter) return;

  state.currentChapter = chapter;
  state.answers = {};
  state.submitted = false;

  homeView.classList.remove("active");
  practiceView.classList.add("active");

  practiceEyebrow.textContent = `Chapter ${String(chapter.n).padStart(2, "0")} · Book-back practice`;
  practiceTitle.textContent = chapter.title;
  practiceMeta.innerHTML = `Source: <a href="${escapeHtml(chapter.src)}" target="_blank" rel="noopener noreferrer">Samacheer Kalvi Guide — Text Book Back Q&A</a> · Page: ${escapeHtml(chapter.page)} · ${chapter.qs.length} questions`;

  resultPanel.classList.add("hidden");
  resultPanel.innerHTML = "";
  submitBtn.disabled = false;
  submitBtn.textContent = "Submit Answers";

  renderQuiz(chapter);
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   Render all questions for the chapter
   ============================================================ */

function renderQuiz(chapter) {
  quizForm.innerHTML = chapter.qs.map((q, index) => {
    const type = questionType(q);
    const note = questionNote(q);
    const options = q[1].map((option, optionIndex) => {
      return `
        <button class="option" type="button" data-q="${index}" data-opt="${optionIndex}" aria-pressed="false">
          <span class="opt-letter">${LETTERS[optionIndex]}</span>
          <span class="opt-text">${escapeHtml(option)}</span>
        </button>
      `;
    }).join("");

    return `
      <article class="q-card" data-q-card="${index}">
        <div class="q-top">
          <span class="q-num">Q${index + 1}</span>
          <span class="q-type">${type}</span>
        </div>
        <p class="q-text">${escapeHtml(q[0])}</p>
        <div class="options" role="group" aria-label="Options for question ${index + 1}">
          ${options}
        </div>
        <div class="feedback" data-feedback="${index}"></div>
        ${note ? `<div class="verified-note">Verified note: ${escapeHtml(note)}</div>` : ""}
      </article>
    `;
  }).join("");

  quizForm.querySelectorAll(".option").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.submitted) return;

      const qIndex = Number(button.dataset.q);
      const optIndex = Number(button.dataset.opt);

      state.answers[qIndex] = optIndex;

      quizForm.querySelectorAll(`.option[data-q="${qIndex}"]`).forEach((optButton) => {
        const selected = Number(optButton.dataset.opt) === optIndex;
        optButton.classList.toggle("selected", selected);
        optButton.setAttribute("aria-pressed", String(selected));
      });

      updateProgress();
    });
  });
}

/* ============================================================
   Progress
   ============================================================ */

function updateProgress() {
  const chapter = state.currentChapter;
  if (!chapter) return;

  const total = chapter.qs.length;
  const answered = Object.keys(state.answers).length;
  const percent = total ? Math.round((answered / total) * 100) : 0;

  progressLabel.textContent = `Answered ${answered} of ${total}`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

/* ============================================================
   Submit and review
   ============================================================ */

function submitAnswers() {
  const chapter = state.currentChapter;
  if (!chapter || state.submitted) return;

  state.submitted = true;
  submitBtn.disabled = true;
  submitBtn.textContent = "Answers Submitted";

  let correct = 0;
  let wrong = 0;
  let unanswered = 0;

  chapter.qs.forEach((q, index) => {
    const card = quizForm.querySelector(`.q-card[data-q-card="${index}"]`);
    const selected = state.answers[index];
    const correctIndex = q[2];

    card.classList.add("review");

    quizForm.querySelectorAll(`.option[data-q="${index}"]`).forEach((button) => {
      const optionIndex = Number(button.dataset.opt);
      button.classList.add("locked");
      button.disabled = true;

      if (optionIndex === correctIndex) {
        button.classList.add("correct");
      }

      if (selected !== undefined && optionIndex === selected && selected !== correctIndex) {
        button.classList.add("wrong");
      }
    });

    const feedback = card.querySelector(`[data-feedback="${index}"]`);

    if (selected === undefined) {
      unanswered += 1;
      card.classList.add("wrong");
      feedback.className = "feedback missed";
      feedback.textContent = `Not answered. Correct answer: ${LETTERS[correctIndex]}. ${correctOptionText(q)}`;
    } else if (selected === correctIndex) {
      correct += 1;
      card.classList.add("correct");
      feedback.className = "feedback good";
      feedback.textContent = `Correct. ${LETTERS[correctIndex]}. ${correctOptionText(q)}`;
    } else {
      wrong += 1;
      card.classList.add("wrong");
      feedback.className = "feedback bad";
      feedback.textContent = `Incorrect. You chose ${LETTERS[selected]}. Correct answer: ${LETTERS[correctIndex]}. ${correctOptionText(q)}`;
    }
  });

  const total = chapter.qs.length;
  const percent = total ? Math.round((correct / total) * 100) : 0;

  resultPanel.classList.remove("hidden");
  resultPanel.innerHTML = `
    <div class="result-head">
      <div>
        <p class="eyebrow">Your result</p>
        <h3>${escapeHtml(chapter.title)}</h3>
      </div>
      <div class="score-big">${correct}/${total}</div>
    </div>
    <div class="result-grid">
      <div class="result-stat"><strong>${percent}%</strong><span>Score</span></div>
      <div class="result-stat"><strong>${correct}</strong><span>Correct</span></div>
      <div class="result-stat"><strong>${wrong}</strong><span>Wrong</span></div>
      <div class="result-stat"><strong>${unanswered}</strong><span>Unanswered</span></div>
    </div>
    <p style="margin:14px 0 0;color:#667085;font-size:.82rem;line-height:1.55;">
      Review every question above. Green = correct answer, red = your wrong choice,
      amber = unanswered. You can go back and choose another chapter.
    </p>
  `;

  progressLabel.textContent = `Score ${correct} of ${total}`;
  progressPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;

  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ============================================================
   Back to chapters
   ============================================================ */

function goHome() {
  state.currentChapter = null;
  state.answers = {};
  state.submitted = false;

  practiceView.classList.remove("active");
  homeView.classList.add("active");

  resultPanel.classList.add("hidden");
  resultPanel.innerHTML = "";
  quizForm.innerHTML = "";
  submitBtn.disabled = false;
  submitBtn.textContent = "Submit Answers";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ============================================================
   Events
   ============================================================ */

submitBtn.addEventListener("click", submitAnswers);
backTop.addEventListener("click", goHome);
backBottom.addEventListener("click", goHome);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && practiceView.classList.contains("active")) {
    goHome();
  }
});

/* ============================================================
   Init
   ============================================================ */

renderHome();