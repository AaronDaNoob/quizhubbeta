// quiz-data.js - External JavaScript Quiz Bank Array
const quizData = [
  {
    "id": "chem-u1",
    "name": "Unit 1 - Electrode & Energy Systems",
    "title": "Unit 1 - Electrode & Energy Systems",
    "subject": "Chemistry",
    "category": "Engineering Chemistry",
    "unit": 1,
    "cycle": "chemistry",
    "description": "Chemistry practice quiz for Unit 1. Total 38 questions.",
    "difficulty": "medium",
    "tags": [
      "chemistry",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 38,
    "questions": [
      {
        "id": "chem-u1-q1",
        "text": "1. In a galvanic cell",
        "options": [
          "Anode is positive terminal",
          "Cathode is negative terminal",
          "Anode is negative terminal",
          "Reaction is non-spontaneous"
        ],
        "correct": 2,
        "explanation": "In a galvanic cell, oxidation occurs at the anode making it negative, and reduction occurs at the cathode making it positive.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q2",
        "text": "2. An electrode is considered as a cathode when it has",
        "options": [
          "High reduction potential",
          "Low reduction potential",
          "High oxidation potential",
          "Depends on the nature of metal"
        ],
        "correct": 0,
        "explanation": "The cathode is where reduction takes place, so an electrode with a higher reduction potential is more likely to undergo reduction and act as the cathode.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q3",
        "text": "3. A working concentration cell is made of two half cells having",
        "options": [
          "Identical electrolytes and identical concentrations",
          "Identical electrolytes but different concentrations",
          "Different electrolytes and identical concentrations",
          "Different electrolytes and different concentrations"
        ],
        "correct": 1,
        "explanation": "A concentration cell has the same electrolytes but different concentrations in the two half-cells, creating a potential difference due to the concentration gradient.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q4",
        "text": "4. Electrode potential of calomel electrode",
        "options": [
          "Varies directly with concentration of KCl",
          "Varies inversely with concentration of KCl",
          "Is independent of concentration of KCl",
          "Depends only on the concentration of calomel"
        ],
        "correct": 1,
        "explanation": "The calomel electrode's potential varies inversely with the concentration of KCl because it depends on the activity of Cl- ions.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "potential",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q5",
        "text": "5. When clubbed with copper electrode, calomel electrode acts as",
        "options": [
          "Anode",
          "Cathode",
          "Either as anode or cathode",
          "Auxiliary electrode"
        ],
        "correct": 0,
        "explanation": "Calomel has a lower reduction potential than copper, so it acts as the anode in the galvanic cell.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q6",
        "text": "6. A calomel electrode is an example for",
        "options": [
          "Reference electrode",
          "Ion selective electrode",
          "Inert electrode",
          "Gas electrode"
        ],
        "correct": 0,
        "explanation": "Calomel electrode is a reference electrode because it maintains a constant potential and is used to measure the potential of other electrodes.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q7",
        "text": "7. The calomel electrode is represented as",
        "options": [
          "Hg | Hg2Cl2 (s) | KCl (saturated or standard)",
          "Ag | AgCl (s) | KCl (saturated)",
          "Hg | HgCl2 (s) | KCl (saturated or standard)",
          "Ag | AgCl (s) | HCl (0.1M) | glass"
        ],
        "correct": 0,
        "explanation": "The standard representation of calomel electrode is Hg | Hg2Cl2(s) | KCl(aq), where Hg2Cl2 is the sparingly soluble salt.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q8",
        "text": "8. Which is the sparingly soluble salt present in calomel electrode?",
        "options": [
          "HgCl",
          "Hg2Cl2",
          "KCl",
          "HgCl2"
        ],
        "correct": 1,
        "explanation": "Hg2Cl2 (mercurous chloride or calomel) is the sparingly soluble salt in the calomel electrode.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q9",
        "text": "9. EMF of electrolyte concentration cell is independent of",
        "options": [
          "Number of electrons involved",
          "Temperature",
          "Standard electrode potential of electrode",
          "Electrolyte concentration"
        ],
        "correct": 2,
        "explanation": "In a concentration cell, the EMF depends on the concentration difference, not on the standard electrode potential, which is the same for both electrodes.",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q10",
        "text": "10. The potential of the calomel electrode depends on the concentration of",
        "options": [
          "Hg",
          "Hg2Cl2",
          "KOH",
          "KCl"
        ],
        "correct": 3,
        "explanation": "The potential of the calomel electrode is given by E = EÂ° - (RT/nF) ln([Cl-]), so it depends on the concentration of KCl (source of Cl- ions).",
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "potential",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q11",
        "text": "11. Electrode potential of calomel electrode with saturated KCl at 298K is",
        "options": [
          "0.334 V",
          "0.281 V",
          "0.242 V",
          "0.0591 V"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "potential",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q12",
        "text": "12. The reference electrode used to determine the potential of zinc electrode is",
        "options": [
          "Glass electrode",
          "Platinum electrode",
          "Copper electrode",
          "Calomel electrode"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "potential",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q13",
        "text": "13. A glass electrode is commonly used to measure",
        "options": [
          "Oxidation potential",
          "Reduction potential",
          "pH of a solution",
          "Conductivity of a solution"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q14",
        "text": "14. Glass electrode is sensitive to",
        "options": [
          "Sodium ions",
          "Hydrogen ions",
          "Chloride ions",
          "Hydroxide ions"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q15",
        "text": "15. Which of the following is an example for ion selective electrode?",
        "options": [
          "Platinum electrode",
          "Gas electrode",
          "Calomel electrode",
          "Glass electrode"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q16",
        "text": "16. Identify the statement that does not hold true for glass electrode",
        "options": [
          "The glass membrane is made of a mixture of silicon, sodium and carbon oxides",
          "The glass membrane exhibits electrical conductivity",
          "Potential is combination of boundary, asymmetry, internal reference potentials",
          "Both (ii) and (iii)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q17",
        "text": "17. Which is an example for working concentration cell?",
        "options": [
          "Fe|FeSO4(0.10M)||CuSO4(0.10M)|Cu",
          "Mg|Mg2+||Cd2+|Cd",
          "Ag|AgNO3(0.10M)||AgNO3(0.50M)|Ag",
          "Fe|Fe2+(0.015M)||Ag+(0.13M)|Ag"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q18",
        "text": "18. Which statements are true for concentration cell?",
        "options": [
          "Electrode in dilute solution behaves as anode",
          "Nernst equation is independent of temperature and electrode",
          "Used to measure ion concentration",
          "(i) and (iii) are true"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q19",
        "text": "19. The EMF of concentration cell Ag|Ag+(0.05M)||Ag+(0.05M)|Ag at 298 K is",
        "options": [
          "0.0591 V",
          "0.02955 V",
          "0 V",
          "-0.0591 V"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q20",
        "text": "20. The number of galvanic cells of 1.1V needed to construct an 11V battery is",
        "options": [
          "15",
          "22",
          "11",
          "10"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q21",
        "text": "21. Which of the following is not a component of a battery?",
        "options": [
          "Cathode",
          "Salt-bridge",
          "Anode",
          "Electrolyte"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q22",
        "text": "22. Which is not a feature of secondary batteries?",
        "options": [
          "Rechargeable",
          "Long-lasting",
          "Non-rechargeable",
          "Can be used after recharging"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1"
        ]
      },
      {
        "id": "chem-u1-q23",
        "text": "23. Anode material in commercial Li-ion batteries is",
        "options": [
          "Li intercalated in graphite",
          "Silicon",
          "Lithiated metal oxides",
          "Platinum"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1"
        ]
      },
      {
        "id": "chem-u1-q24",
        "text": "24. Role of polypropylene separator in Li-ion battery is",
        "options": [
          "Block ion flow",
          "Allow ion flow",
          "Allow electron flow",
          "Block electrons"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q25",
        "text": "25. In lithium-ion battery, the electrolyte used is",
        "options": [
          "Polar solvent",
          "Non-polar solvent",
          "Lithium salts in polar solvent",
          "Lithium salts in non-polar solvent"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q26",
        "text": "26. Special property of Lithium making it advantageous as electrode material",
        "options": [
          "Light weight",
          "Low electrical conductivity",
          "High electrode potential",
          "Low cost"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "electrode"
        ]
      },
      {
        "id": "chem-u1-q27",
        "text": "27. During charging of Li-ion battery,",
        "options": [
          "Li+ moves from cathode to anode",
          "Li+ moves from anode to cathode",
          "H+ moves from cathode to anode",
          "H+ moves from anode to cathode"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q28",
        "text": "28. In flow batteries, electro-active material is stored in",
        "options": [
          "Electrode",
          "Electrolyte",
          "Separator",
          "Membrane"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1"
        ]
      },
      {
        "id": "chem-u1-q29",
        "text": "29. Identify incorrect statement for vanadium redox flow battery",
        "options": [
          "Redox reactions involve different oxidation states of V",
          "Electrolytes are stored externally",
          "Energy is stored in electrode material",
          "Electrolytes are rechargeable"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q30",
        "text": "30. In vanadium redox flow battery, electrolyte contains",
        "options": [
          "V ions of same oxidation state",
          "V ions of different oxidation states",
          "Li ions",
          "Cu ions"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q31",
        "text": "31. Ion pair in negative half-cell of VRFB",
        "options": [
          "V3+/V2+",
          "V5+/V4+",
          "Fe3+/Fe2+",
          "Cu2+/Cu+"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q32",
        "text": "32. In VRFBs, battery energy and capacity depend on",
        "options": [
          "Electrode material",
          "Volume & concentration of electrolytes",
          "Membrane size",
          "Operating temperature"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "energy",
          "battery"
        ]
      },
      {
        "id": "chem-u1-q33",
        "text": "33. Photovoltaic cells convert",
        "options": [
          "Chemical â†’ Electrical",
          "Electrical â†’ Chemical",
          "Solar â†’ Electrical",
          "Electrical â†’ Solar"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q34",
        "text": "34. Most commonly used semiconductor in commercial solar cells",
        "options": [
          "GaAs",
          "Si",
          "CdS",
          "Ge"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "semiconductor",
          "cell",
          "solar"
        ]
      },
      {
        "id": "chem-u1-q35",
        "text": "35. Working principle of PV cell is based on",
        "options": [
          "Ohmâ€™s law",
          "Nernst equation",
          "Newtonâ€™s laws",
          "Photoelectric effect"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q36",
        "text": "36. Which statement is true for PV cell?",
        "options": [
          "p-doped layer exposed to sunlight",
          "Depletion zone separates electrons & holes",
          "Both are true",
          "Neither is true"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "chem-u1-q37",
        "text": "37. Which property makes it easy to purify silane & chlorosilanes?",
        "options": [
          "High density",
          "High boiling point",
          "Volatility",
          "Magnetic property"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1"
        ]
      },
      {
        "id": "chem-u1-q38",
        "text": "38. Compound formed when silane is pyrolyzed at 600â€“900Â°C",
        "options": [
          "SiO2",
          "Silicon nitride",
          "Trichlorosilane",
          "Polysilicon"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 1",
        "tags": [
          "chemistry",
          "unit-1"
        ]
      }
    ]
  },
  {
    "id": "chem-u2",
    "name": "Unit 2 - Corrosion Science & Metal Finishing",
    "title": "Unit 2 - Corrosion Science & Metal Finishing",
    "subject": "Chemistry",
    "category": "Engineering Chemistry",
    "unit": 2,
    "cycle": "chemistry",
    "description": "Chemistry practice quiz for Unit 2. Total 35 questions.",
    "difficulty": "medium",
    "tags": [
      "chemistry",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 35,
    "questions": [
      {
        "id": "chem-u2-q1",
        "text": "1. Identify the incorrect statement/s.",
        "options": [
          "(ii) and (iii)",
          "(i) and (ii)",
          "Only (iii)",
          "Only (i)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q2",
        "text": "2. Situation favorable for dry corrosion is",
        "options": [
          "Presence of moisture",
          "Presence of conducting electrolyte",
          "Presence of oxygen or other gases",
          "Presence of non-polar liquids"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q3",
        "text": "3. Reduction of water / moisture in presence of oxygen leads to formation of",
        "options": [
          "Hydrogen gas only",
          "Hydroxyl ions only",
          "Both hydrogen gas and hydroxyl ions",
          "Oxide anions"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "chem-u2-q4",
        "text": "4. Corrosion when two dissimilar metals are coupled and exposed to same environment is called",
        "options": [
          "Galvanic corrosion",
          "Dry corrosion",
          "Pitting corrosion",
          "Passivation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion",
          "environment"
        ]
      },
      {
        "id": "chem-u2-q5",
        "text": "5. Which statement holds true for Galvanic Corrosion?",
        "options": [
          "More cathodic metal gets corroded",
          "Less noble metal gets corroded",
          "Metal with higher reduction potential gets corroded",
          "Metal lower in galvanic series gets corroded"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q6",
        "text": "6. A steel tank fitted with copper tap corrodes in water because",
        "options": [
          "Electrode potentials equal",
          "Steel acts as anode and corrodes",
          "Steel is susceptible to water",
          "Copper acts as anode"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "chem-u2-q7",
        "text": "7. In differential aeration corrosion,",
        "options": [
          "Oxygen-deficient part gets protected",
          "Oxygen-deficient part acts as anode",
          "Oxygen-rich part acts as anode",
          "Metal acts as cathode"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q8",
        "text": "8. Accelerated corrosion of iron under defective tin coatings is due to",
        "options": [
          "Change in electrode potential",
          "Acidic environment",
          "Small cathodic surface area",
          "Small anodic surface area"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q9",
        "text": "9. For accelerated corrosion, ratio of anodic to cathodic area should be",
        "options": [
          "Greater than 1",
          "Lesser than 1",
          "Equal to 1",
          "Greater than 1.5"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q10",
        "text": "10. The metal protected by a layer of its own oxide is",
        "options": [
          "Al",
          "Pt",
          "Zn",
          "Fe"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q11",
        "text": "11. Corrosion is maximum when pH of medium is",
        "options": [
          "Above 7",
          "Equal to 7",
          "Below 7",
          "Equal to 10"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q12",
        "text": "12. Identify the correct statement/s",
        "options": [
          "Lower hydrogen overvoltage â†’ more corrosion",
          "Smaller anodic area â†’ more corrosion",
          "Both (i) and (ii)",
          "Neither (i) nor (ii)"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q13",
        "text": "13. Iron corrodes faster in",
        "options": [
          "Hard water",
          "Soft water",
          "Demineralised water",
          "Distilled water"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q14",
        "text": "14. CPR is expressed in",
        "options": [
          "mg/year",
          "mm/year",
          "mg/hr",
          "mm/hr"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q15",
        "text": "15. Role of NH4Cl flux during galvanization is",
        "options": [
          "Prevents oxidation of Zn",
          "Prevents oxidation of iron",
          "Maintains bath temperature",
          "Prevents Znâ€“Fe reaction"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q16",
        "text": "16. In anodic coatings, coating metals have ______ reduction potential than base metal",
        "options": [
          "Higher",
          "Medium",
          "Lower",
          "Equal"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "potential"
        ]
      },
      {
        "id": "chem-u2-q17",
        "text": "17. Anodic metal coating coats base metal with",
        "options": [
          "More reactive metal",
          "Inert metal",
          "Less reactive metal",
          "Passive metal"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q18",
        "text": "18. Chemical conversion coating is a ______ type of coating",
        "options": [
          "Organic",
          "Inorganic",
          "Polymer",
          "Alloy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q19",
        "text": "19. Anodization is based on principle of",
        "options": [
          "Chemical coating",
          "Chemical conversion coating",
          "Metal coating",
          "Electroless plating"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q20",
        "text": "20. Sacrificial anode method is widely used because",
        "options": [
          "Highly decorative",
          "Ensures uniform strength",
          "Continuously protects base metal by corroding anodic metal",
          "Eliminates anodic metal"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q21",
        "text": "21. Sacrificial anodes for protection of iron are made of",
        "options": [
          "Cu, Ni, Pb",
          "Mg, Zn, Al",
          "C, Pt, Au",
          "Fe, Cr, Ag"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q22",
        "text": "22. Protecting buried pipeline using Mg piece through wire is called",
        "options": [
          "Impressed current protection",
          "Galvanic protection",
          "Sacrificial cathodic protection",
          "Sacrificial anodic protection"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q23",
        "text": "23. Which is not a corrosion prevention technique?",
        "options": [
          "Sacrificial anode",
          "Protective coating",
          "Pickling",
          "Anodizing"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "corrosion"
        ]
      },
      {
        "id": "chem-u2-q24",
        "text": "24. In electroplating, object to be plated is made",
        "options": [
          "Anode",
          "Electrolyte",
          "Cathode",
          "Powerhouse"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q25",
        "text": "25. In electrodeposition, complexing agents are added to",
        "options": [
          "Increase reaction between cathode metal & ions",
          "Make plating ion potential more negative",
          "Enhance anode passivation",
          "Decrease throwing power"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2",
          "electrode"
        ]
      },
      {
        "id": "chem-u2-q26",
        "text": "26. Electrolyte used in chromium electroplating is",
        "options": [
          "Hâ‚‚SOâ‚„",
          "CrOâ‚ƒ + Hâ‚‚SOâ‚„",
          "CrOâ‚ƒ + HCl",
          "HCl"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q27",
        "text": "27. During chromium plating, ______ is used as anode",
        "options": [
          "Chromium",
          "Nickel",
          "Calomel electrode",
          "Inert electrode"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q28",
        "text": "28. Chromium anodes are not used in Cr plating because",
        "options": [
          "Cr passivates strongly in acid sulphate medium",
          "Cr activates strongly",
          "Cr anode forms Cr6+ on dissolution",
          "Cr oxidizes base metal"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q29",
        "text": "29. Electroless plating is characterized by",
        "options": [
          "Use of external current",
          "Chemical reduction without external current",
          "Electrodeposition",
          "Need for conductive substrate"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q30",
        "text": "30. Advantage of electroless plating over electroplating",
        "options": [
          "Higher deposition rate",
          "Better throwing power",
          "Lower cost",
          "Easier control"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q31",
        "text": "31. In PCB fabrication, electroless copper plating uses ______ as reducing agent",
        "options": [
          "Sodium hypophosphite",
          "Sodium borohydride",
          "Hydrazine",
          "Formaldehyde"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q32",
        "text": "32. In double-sided PCBs, through-hole connection is made by",
        "options": [
          "Electroplating",
          "Electroless plating",
          "Molten dip method",
          "Copper wires"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q33",
        "text": "33. Correct statement about electroless vs electrolytic plating",
        "options": [
          "Electroless includes reduction; electrolytic does not",
          "Electrolytic is chemical; electroless is electrochemical",
          "Electroless gives more uniform coatings",
          "Electrolytic is used for through-holes; electroless is not"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q34",
        "text": "34. Electroless plating is used in electronics for",
        "options": [
          "Decorative finishes",
          "Increasing electrical resistance",
          "Creating conductive PCB pathways",
          "Corrosion protection"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      },
      {
        "id": "chem-u2-q35",
        "text": "35. In electronics, PCB stands for",
        "options": [
          "Polished Circuit Board",
          "Printed Circular Board",
          "Polymer Circuit Board",
          "Printed Circuit Board"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 2",
        "tags": [
          "chemistry",
          "unit-2"
        ]
      }
    ]
  },
  {
    "id": "chem-u3",
    "name": "Unit 3 - Analytical Techniques, Memory Devices & Display Systems",
    "title": "Unit 3 - Analytical Techniques, Memory Devices & Display Systems",
    "subject": "Chemistry",
    "category": "Engineering Chemistry",
    "unit": 3,
    "cycle": "chemistry",
    "description": "Chemistry practice quiz for Unit 3. Total 40 questions.",
    "difficulty": "medium",
    "tags": [
      "chemistry",
      "unit-3"
    ],
    "version": "1.0.0",
    "questionsCount": 40,
    "questions": [
      {
        "id": "chem-u3-q1",
        "text": "1. Conductometry is an electrochemical method of analysis based on measuring the",
        "options": [
          "Resistance",
          "Dilution",
          "Absorbance",
          "Viscosity"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q2",
        "text": "2. In conductivity cell, cell constant is the ratio of",
        "options": [
          "l/a",
          "a/l",
          "l/aÂ²",
          "aÂ²/l"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3",
          "cell"
        ]
      },
      {
        "id": "chem-u3-q3",
        "text": "3. ________ is defined as the conductance of a solution containing one mole of an electrolyte.",
        "options": [
          "Specific conductance",
          "Equivalent conductance",
          "Molar conductance",
          "Ionic conductance"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q4",
        "text": "4. In conductometric titration of strong acid vs strong base, the conductance",
        "options": [
          "First decreases steeply then rises rapidly",
          "First rises then decreases steeply",
          "Remains same",
          "Increases gradually"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q5",
        "text": "5. Conductance of an electrolyte is directly proportional to",
        "options": [
          "Mobility & concentration of ions",
          "Resistance",
          "Applied voltage",
          "Temperature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q6",
        "text": "6. In conductometric titration of strong + weak acid, which is true?",
        "options": [
          "Weak acid neutralized first",
          "Strong acid neutralized first",
          "Depends on volumes",
          "Depends on concentrations"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q7",
        "text": "7. In conductometric titrations, equivalence point is obtained from graph of",
        "options": [
          "Conductance vs Volume of alkali",
          "Absorbance vs Concentration",
          "Conductance vs Acid concentration",
          "Conductance vs EMF"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q8",
        "text": "8. At half-equivalence point, pH = pKa because",
        "options": [
          "Acid completely neutralized",
          "Salt and acid concentrations equal",
          "Acid concentration maximum",
          "Salt concentration maximum"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q9",
        "text": "9. In potentiometric titration of FAS vs Kâ‚‚Crâ‚‚Oâ‚‡, sharp increase in potential occurs when",
        "options": [
          "All FeÂ³âº â†’ FeÂ²âº",
          "50% FeÂ³âº â†’ FeÂ²âº",
          "All FeÂ²âº â†’ FeÂ³âº",
          "50% FeÂ²âº â†’ FeÂ³âº"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3",
          "potential"
        ]
      },
      {
        "id": "chem-u3-q10",
        "text": "10. Potentiometric titration measures",
        "options": [
          "Potential between indicator & reference electrode",
          "Resistance",
          "pH",
          "Absorbance"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q11",
        "text": "11. Identify the correct statements (i) Calomel electrode is used as reference electrode. (ii) Platinum electrode is used to measure the conductance of a solution. (iii) Glass electrode is used to measure the potential of a solution.",
        "options": [
          "Only (i)",
          "(ii) and (iii)",
          "(i) and (iii)",
          "(i), (ii) and (iii)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3",
          "potential",
          "electrode"
        ]
      },
      {
        "id": "chem-u3-q12",
        "text": "12. Deviation from Beerâ€“Lambert law is seen at",
        "options": [
          "High analyte concentration",
          "Low analyte concentration",
          "Colorless analytes",
          "Colored analytes"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q13",
        "text": "13. Colorimetric determination of metal depends on",
        "options": [
          "Boyleâ€™s law",
          "Planckâ€™s law",
          "Charleâ€™s law",
          "Beerâ€“Lambert law"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q14",
        "text": "14. In colorimetric estimation of FeÂ³âº, reagent used to form red complex is",
        "options": [
          "Ammonia",
          "Potassium thiocyanate",
          "Acid solution",
          "Copper sulfate"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q15",
        "text": "15. Identify the incorrect statement about copper-ammonia complex",
        "options": [
          "Shows maximum absorbance at 500 nm",
          "Has intense blue color",
          "Both (i) and (ii) incorrect",
          "Neither incorrect"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q16",
        "text": "16. Compared to chemical analysis, instrumental analysis",
        "options": [
          "Slower",
          "Faster",
          "Requires large analyte",
          "Less useful"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q17",
        "text": "17. Instrumental analysis requires",
        "options": [
          "Large analyte",
          "Very small analyte",
          "No analyte",
          "No calibration"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q18",
        "text": "18. In electrochemical sensor, component converting chemical reaction into electrical signal is",
        "options": [
          "Receptor",
          "Amplifier",
          "Detector",
          "Transducer"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q19",
        "text": "19. Industrial detection of NOx & SOx uses",
        "options": [
          "Disposable sensors",
          "Electrochemical sensors",
          "Optical sensors",
          "Thermometric sensors"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q20",
        "text": "20. Key feature of disposable sensors is",
        "options": [
          "High reusability",
          "Single-use",
          "Variable accuracy",
          "No deactivation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q21",
        "text": "21. For memory device, material must not",
        "options": [
          "Switch rapidly",
          "Be sensitive to small voltages",
          "Have unstable states",
          "Store data long-term"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q22",
        "text": "22. A PNP junction is normally found in",
        "options": [
          "Transistor-type memory",
          "Capacitor-type",
          "Resistor-type",
          "Charge-transfer-type"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q23",
        "text": "23. Transistor-type memory device requires ______ terminals",
        "options": [
          "1",
          "3",
          "6",
          "2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q24",
        "text": "24. Charge-transfer effects in memory device occur due to binding between",
        "options": [
          "Donor & Acceptor",
          "Cation & Anion",
          "Diatomic & Polyatomic",
          "Elemental & Macro"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q25",
        "text": "25. Identify the incorrect statement about pentacene",
        "options": [
          "Pentacene is acene derivative",
          "Has five fused benzene rings",
          "Exhibits very low charge mobility",
          "Perfluoropentacene is n-type"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q26",
        "text": "26. Organic molecule replacing n-type semiconductor is",
        "options": [
          "Benzene",
          "Pentacene",
          "Perfluoropentacene",
          "Fluorobenzene"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3",
          "semiconductor"
        ]
      },
      {
        "id": "chem-u3-q27",
        "text": "27. Advantage of organic electronic memory devices is",
        "options": [
          "High operating voltage",
          "Rigidity",
          "Flexibility & low-cost fabrication",
          "Better at high temperature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q28",
        "text": "28. Polymer property suitable for memory device applications is",
        "options": [
          "High resistance",
          "Low thermal stability",
          "Bistable state",
          "Brittleness"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3",
          "polymer"
        ]
      },
      {
        "id": "chem-u3-q29",
        "text": "29. Feature NOT required for liquid crystalline behavior",
        "options": [
          "Rigid core",
          "Heterocyclic moiety",
          "Flexible end group",
          "Bridge group"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q30",
        "text": "30. Orientational behavior of lyotropic crystals depends on",
        "options": [
          "Concentration",
          "Solvent",
          "Both concentration and solvent",
          "Temperature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q31",
        "text": "31. Nematic liquid crystals possess",
        "options": [
          "Positional order",
          "Directional order",
          "Both",
          "Neither"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q32",
        "text": "32. Phase with twisted helical structure is",
        "options": [
          "Nematic",
          "Isotropic",
          "Smectic",
          "Cholesteric"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q33",
        "text": "33. Liquid crystal with layered arrangement is",
        "options": [
          "Nematic",
          "Twisted Nematic",
          "Smectic",
          "Discotic"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q34",
        "text": "34. Liquid crystal most used in LCDs is",
        "options": [
          "Nematic",
          "Twisted Nematic",
          "Smectic",
          "Discotic"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q35",
        "text": "35. LCD liquid crystals tilt polarized light by",
        "options": [
          "45Â°",
          "60Â°",
          "90Â°",
          "120Â°"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q36",
        "text": "36. Identify correct statements on LCD polarizers. (i) In basic LCD, two polarizers are used which are oriented perpendicular to each other. (ii) The role of the polarizers is to allow/block light waves of specific orientation",
        "options": [
          "Only (i)",
          "Only (ii)",
          "Both (i) and (ii)",
          "Neither"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q37",
        "text": "37. A numeric LCD has ______ segments",
        "options": [
          "32",
          "16",
          "8",
          "7"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q38",
        "text": "38. Working principle of LED is",
        "options": [
          "Photoluminescence",
          "Chemiluminescence",
          "Electro-optic effect",
          "Electroluminescence"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q39",
        "text": "39. In OLEDs, organic molecules replace",
        "options": [
          "Anode",
          "Cathode",
          "Both",
          "Semiconducting materials"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      },
      {
        "id": "chem-u3-q40",
        "text": "40. Color emitted by a quantum dot depends on",
        "options": [
          "Voltage",
          "Temperature",
          "Size of quantum dots",
          "Thickness of apparatus"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 3",
        "tags": [
          "chemistry",
          "unit-3"
        ]
      }
    ]
  },
  {
    "id": "chem-u4",
    "name": "Unit 4 - Polymers & Nanomaterials",
    "title": "Unit 4 - Polymers & Nanomaterials",
    "subject": "Chemistry",
    "category": "Engineering Chemistry",
    "unit": 4,
    "cycle": "chemistry",
    "description": "Chemistry practice quiz for Unit 4. Total 36 questions.",
    "difficulty": "medium",
    "tags": [
      "chemistry",
      "unit-4"
    ],
    "version": "1.0.0",
    "questionsCount": 36,
    "questions": [
      {
        "id": "chem-u4-q1",
        "text": "1. The total number of functional groups or bonding sites present in a monomer molecule is called",
        "options": [
          "Degree of Polymerization",
          "Cross-linking",
          "Functionality",
          "Reactivity"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q2",
        "text": "2. Bifunctionality required for addition polymerization is provided by",
        "options": [
          "Unsaturation in monomer",
          "Two functional groups",
          "Catalyst",
          "One functional group"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4",
          "polymer"
        ]
      },
      {
        "id": "chem-u4-q3",
        "text": "3. _________ is defined as the number of repeating units in a polymer chain.",
        "options": [
          "Functionality",
          "Degree of Polymerization",
          "Molecular Weight",
          "Monomer"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4",
          "polymer"
        ]
      },
      {
        "id": "chem-u4-q4",
        "text": "4. Nylon 6.6 can be prepared by",
        "options": [
          "Addition polymerization",
          "Coordination polymerization",
          "Condensation polymerization",
          "Co-polymerization"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q5",
        "text": "5. Vinyl compounds are",
        "options": [
          "Bifunctional monomers",
          "Trifunctional monomers",
          "Polymers",
          "Not monomers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q6",
        "text": "6. The chemical process by which monomers convert into polymers is called",
        "options": [
          "Initiation",
          "Propagation",
          "Polymerization",
          "Substitution"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4",
          "polymer"
        ]
      },
      {
        "id": "chem-u4-q7",
        "text": "7. Which of the following is an example of a monomer?",
        "options": [
          "Ethane",
          "Ethyl chloride",
          "Ethene",
          "Ethyl alcohol"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q8",
        "text": "8. Identify the incorrect statement",
        "options": [
          "Functionality of phenol is 3",
          "Functionality of adipic acid is 2",
          "Functionality of ethene is 2",
          "Functionality of ethanol is 2"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q9",
        "text": "9. Polymers that soften on heating and harden on cooling are called",
        "options": [
          "Thermoplastics",
          "Elastomers",
          "Thermosetting polymers",
          "Resins"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4",
          "polymer"
        ]
      },
      {
        "id": "chem-u4-q10",
        "text": "10. Plasticity in thermoplastics is due to",
        "options": [
          "Strong covalent bonds",
          "Weak secondary forces",
          "Cross-linking",
          "Conjugation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q11",
        "text": "11. Polymer composites are a blend of",
        "options": [
          "Polymer & Metal",
          "Polymer & Fiber",
          "Polymer & Glass",
          "Polymer & Elastomer"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4",
          "polymer"
        ]
      },
      {
        "id": "chem-u4-q12",
        "text": "12. Material used to bind carbon fibers in a composite is",
        "options": [
          "Glass",
          "Rubber",
          "Plastic polymer resin",
          "Metal alloy"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q13",
        "text": "13. Polymer widely used as precursor for carbon fiber is",
        "options": [
          "Polyethylene",
          "Polyacrylonitrile (PAN)",
          "Polystyrene",
          "PVC"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4",
          "polymer"
        ]
      },
      {
        "id": "chem-u4-q14",
        "text": "14. During carbon fiber preparation, hydrogen is expelled at",
        "options": [
          "200â€“300Â°C",
          "600â€“700Â°C",
          "1000â€“1500Â°C",
          "2000â€“2500Â°C"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q15",
        "text": "15. Undoped polyacetylene behaves as an insulator because",
        "options": [
          "High free electrons",
          "Not crystalline",
          "Large bandgap",
          "Lacks conjugation"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q16",
        "text": "16. p-type dopant for polyacetylene is",
        "options": [
          "Sodium naphthalide",
          "Hydrogen peroxide",
          "PAN",
          "Iodine (Iâ‚‚)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q17",
        "text": "17. In oxidative doping of polyacetylene, conduction is due to",
        "options": [
          "Delocalized positive charges",
          "Delocalized negative charges",
          "Both charges",
          "Dopant anions"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q18",
        "text": "18. In reductive doping of polyacetylene, conduction is due to",
        "options": [
          "Delocalized positive charges",
          "Delocalized negative charges",
          "Both charges",
          "Dopant anions"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q19",
        "text": "19. Carbon fiber composites preferred in aerospace because",
        "options": [
          "Cheap & biodegradable",
          "High strength & low density",
          "Highly soluble",
          "Elastic"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q20",
        "text": "20. In doped polyacetylene, soliton band",
        "options": [
          "Lies below valence band",
          "Forms only during oxidative doping",
          "Disappears upon doping",
          "Creates energy states in band gap"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q21",
        "text": "21. 1 nm =",
        "options": [
          "10â»â· m",
          "10â»â¹ m",
          "10â¹ m",
          "10â»Â³ m"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q22",
        "text": "22. Materials with two dimensions in nanoscale are",
        "options": [
          "Zero-D",
          "One-D",
          "Two-D",
          "Three-D"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q23",
        "text": "23. An example of zero-dimensional nanomaterial is",
        "options": [
          "Nanosheets",
          "Nanotubes",
          "Nanospheres",
          "Nanowires"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q24",
        "text": "24. An example of one-dimensional nanomaterial is",
        "options": [
          "Nanosheets",
          "Nanoplates",
          "Nanospheres",
          "Nanowires"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q25",
        "text": "25. An example of two-dimensional nanomaterial is",
        "options": [
          "Nanosheets",
          "Nanotubes",
          "Nanospheres",
          "Nanowires"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q26",
        "text": "26. Property making nanomaterials good catalysts is",
        "options": [
          "Increased volume",
          "Increased melting point",
          "High surface area to volume ratio",
          "Increased conductance"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q27",
        "text": "27. Photolithography uses",
        "options": [
          "UV radiation",
          "IR radiation",
          "Visible light",
          "Solar radiation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q28",
        "text": "28. Identify the incorrect statement on photoresists",
        "options": [
          "Negative photoresist removes exposed material",
          "Positive photoresist dissolves exposed material",
          "Negative photoresist polymerizes on UV",
          "Positive photoresist dissolves on UV"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q29",
        "text": "29. In photolithography, silica wafers are coated by",
        "options": [
          "Dip coating",
          "Spin coating",
          "Painting",
          "Spray coating"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q30",
        "text": "30. Correct order in photolithography",
        "options": [
          "Cleaning â€“ Development â€“ UV â€“ Photoresist â€“ Etching",
          "Cleaning â€“ Photoresist â€“ UV â€“ Development â€“ Etching",
          "Cleaning â€“ Photoresist â€“ UV â€“ Etching â€“ Development",
          "Cleaning â€“ UV â€“ Development â€“ Etching â€“ Photoresist"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q31",
        "text": "31. Precursor used in solâ€“gel synthesis of silica is",
        "options": [
          "Silicon hydride",
          "Silica",
          "Silicon alkoxides",
          "Pure silicon"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q32",
        "text": "32. Incorrect statement for solâ€“gel method",
        "options": [
          "Sol is stable colloidal suspension",
          "Metal alkoxides preferred",
          "Aerogel formation is pressure-driven",
          "Gel formed by polymerization"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q33",
        "text": "33. CVD stands for",
        "options": [
          "Carbon Vapor Dissolution",
          "Chemical Vapor Deposition",
          "Carbon Vapor Deposition",
          "Chemical Vapor Dissolution"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q34",
        "text": "34. Carbon source for CNT synthesis in CVD is",
        "options": [
          "Nitrogen",
          "Argon",
          "Hydrocarbon gas",
          "Hydrogen"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q35",
        "text": "35. CVD involves",
        "options": [
          "Growth from solid precursors",
          "Growth from gaseous precursors",
          "Growth from solid precursors",
          "Growth from molten metals"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      },
      {
        "id": "chem-u4-q36",
        "text": "36. Hydrogen purging during CNT synthesis is used because",
        "options": [
          "Reduces catalyst & prevents oxidation",
          "Converts MWCNT to SWCNT",
          "Acts as precursor",
          "Controls chamber temperature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 4",
        "tags": [
          "chemistry",
          "unit-4"
        ]
      }
    ]
  },
  {
    "id": "chem-u5",
    "name": "Unit 5 â€“ E-Waste Management",
    "title": "Unit 5 â€“ E-Waste Management",
    "subject": "Chemistry",
    "category": "Engineering Chemistry",
    "unit": 5,
    "cycle": "chemistry",
    "description": "Chemistry practice quiz for Unit 5. Total 39 questions.",
    "difficulty": "medium",
    "tags": [
      "chemistry",
      "unit-5"
    ],
    "version": "1.0.0",
    "questionsCount": 39,
    "questions": [
      {
        "id": "chem-u5-q1",
        "text": "1. Which of the following is not a source of e-waste?",
        "options": [
          "Plastic bottles",
          "Printer",
          "Fluorescent lamps",
          "Laptops"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q2",
        "text": "2. Choose the incorrect statement.",
        "options": [
          "e-waste refers to electronic wastes.",
          "e-waste comprises of only toxic substances.",
          "It is possible to extract gold from e-waste.",
          "e-waste can cause soil pollution."
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q3",
        "text": "3. Recycling of e-waste has a direct impact on â€¦",
        "options": [
          "Environment",
          "Economy",
          "Both environment and economy",
          "Neither environment nor economy"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q4",
        "text": "4. Which of the following is an example of halogenated compound found in e-waste?",
        "options": [
          "Cd",
          "Toner dust",
          "CRT",
          "CFC"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q5",
        "text": "5. What is the ill-effect of CFC emission?",
        "options": [
          "It causes lung cancer.",
          "It results in cardiac failure.",
          "It obscures vision.",
          "It accumulates in stratosphere and depletes ozone."
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q6",
        "text": "6. Metal ions released from e-waste can prove hazardous due to their â€¦",
        "options": [
          "easy bioaccumulation",
          "inert nature",
          "tendency to undergo reduction",
          "optical nature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q7",
        "text": "7. Cadmium present in e-waste mainly affects â€¦",
        "options": [
          "Kidney and nervous system",
          "Bone and tooth",
          "Skin",
          "Digestive system"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q8",
        "text": "8. Which is the first step of e-waste recycling?",
        "options": [
          "Chemical dissolution",
          "Physical separation",
          "Biological treatment",
          "Thermal exposure"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q9",
        "text": "9. Technique NOT included during pretreatment of e-waste:",
        "options": [
          "Mechanical grinding",
          "Treatment with leaching agents",
          "Sedimentation",
          "Magnetic separation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q10",
        "text": "10. Magnetic separation during pretreatment enables separation of â€¦",
        "options": [
          "Noble metals from plastics",
          "Glass wastes from plastics",
          "Non-ferrous metals from plastics",
          "Ferrous metals from non-ferrous metals"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q11",
        "text": "11. Direct combustion of e-waste is â€¦",
        "options": [
          "Safe and environment friendly",
          "Neither safe nor environment friendly",
          "A high-cost technique",
          "Safe but not environment friendly"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q12",
        "text": "12. Arrange the processes in correct sequence: (i) Separation of metals (ii) Manual dismantling (iii) Mechanical shredding",
        "options": [
          "(i), (ii), (iii)",
          "(ii), (iii), (i)",
          "(iii), (i), (ii)",
          "(ii), (i), (iii)"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q13",
        "text": "13. Which of the following is NOT a thermal treatment method?",
        "options": [
          "Combustion",
          "Sintering",
          "Extraction",
          "Incineration"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q14",
        "text": "14. Method carried out in absence of oxygen:",
        "options": [
          "Pyrolysis",
          "Gasification",
          "Combustion",
          "Incineration"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q15",
        "text": "15. Disadvantage of thermal treatment:",
        "options": [
          "Simple & cheaper",
          "Releases carcinogens",
          "Quick volume reduction",
          "Easily adaptable"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q16",
        "text": "16. Pyrometallurgy of e-waste involves action of â€¦",
        "options": [
          "Pressure",
          "Heat",
          "Chemicals",
          "Bio-chemicals"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q17",
        "text": "17. During copper smelting, the slurry is rich in â€¦",
        "options": [
          "Copper",
          "Precious metals (Pt, Sb, etc.)",
          "Sand granules",
          "Plastic particulates"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q18",
        "text": "18. In molten salt process, e-waste is treated with â€¦",
        "options": [
          "Organic solvents",
          "Inorganic salts",
          "Molten mercury",
          "Heterocyclic compounds"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q19",
        "text": "19. Hydrometallurgy involves treating e-waste with â€¦",
        "options": [
          "Water",
          "Leaching agents",
          "Organic solvents",
          "Ionic liquids"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q20",
        "text": "20. Most preferred leaching agent for lithium recovery is â€¦",
        "options": [
          "Cyanides",
          "Thiosulphate",
          "Acid",
          "Thiourea"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q21",
        "text": "21. Two stages of hydrometallurgy are â€¦",
        "options": [
          "Leaching & electrodeposition",
          "Electrodeposition & recovery",
          "Leaching & recovery",
          "Extraction & leaching"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q22",
        "text": "22. Method NOT part of pyrometallurgical treatment:",
        "options": [
          "Smelting",
          "Incineration",
          "Pyrolysis",
          "Filtration"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q23",
        "text": "23. Identify the incorrect statement.",
        "options": [
          "Pyrometallurgy involves high temperature.",
          "Combustion is reduction at room temperature.",
          "Leaching converts metals into soluble salts.",
          "Pyrolysis is done without oxygen."
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q24",
        "text": "24. Extraction of metals using HCl is called â€¦ leaching.",
        "options": [
          "Cyanide",
          "Thiourea",
          "Acid",
          "Thiosulphate"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q25",
        "text": "25. Method NOT suitable for gold extraction:",
        "options": [
          "Cyanide leaching",
          "Metal leaching",
          "Halide leaching",
          "Thiosulphate leaching"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q26",
        "text": "26. Leaching agent commonly used for gold recovery:",
        "options": [
          "Aqua regia or cyanides",
          "Strong ammoniacal solution",
          "Mild organic acids",
          "Ionic salt + weak base"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q27",
        "text": "27. During thiourea leaching, the reaction involved is â€¦",
        "options": [
          "Repulsion",
          "Neutralization",
          "Substitution",
          "Complexation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q28",
        "text": "28. Metal recovery process involving transfer of metal ions from inorganic to organic phase is â€¦",
        "options": [
          "Solvent extraction",
          "Adsorption",
          "Ion exchange",
          "Electrodeposition"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q29",
        "text": "29. Statement NOT true for ion exchange:",
        "options": [
          "Extension of solvent extraction",
          "Exchange occurs on polymer beads",
          "Not selective",
          "Environment-friendly"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q30",
        "text": "30. In solvent extraction, leached solutions are treated with â€¦",
        "options": [
          "Excess water",
          "Concentrated acids",
          "Concentrated alkalis",
          "Organic solvents"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q31",
        "text": "31. Activated charcoal is effective for â€¦",
        "options": [
          "Solvent extraction",
          "Adsorption",
          "Ion exchange",
          "Electrodeposition"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q32",
        "text": "32. In ion exchange process used for metal recovery, which is true?",
        "options": [
          "Not environment friendly",
          "Highly selective",
          "Needs high ion concentration",
          "Needs high temperature"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q33",
        "text": "33. Choose the correct statement.",
        "options": [
          "Electrodeposition gives high-purity metal.",
          "Ion exchange involves hydrogen bonding.",
          "Solvent extraction is a three-phase system.",
          "Activated charcoal has least adsorption tendency."
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q34",
        "text": "34. Metal taken as cathode during gold recovery by electrodeposition:",
        "options": [
          "Pt",
          "Cu",
          "Au",
          "Co"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "electrode"
        ]
      },
      {
        "id": "chem-u5-q35",
        "text": "35. During electrodeposition, recovered metal â€¦",
        "options": [
          "Released from anode",
          "Deposited on cathode",
          "Increases process potential",
          "Converts to oxide"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "electrode"
        ]
      },
      {
        "id": "chem-u5-q36",
        "text": "36. CPCB and SPCB are part of â€¦",
        "options": [
          "Producer assets",
          "Consumer groups",
          "Recycling companies",
          "Statutory government regulatory bodies"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      },
      {
        "id": "chem-u5-q37",
        "text": "37. As a stakeholder, which is NOT a recyclerâ€™s responsibility?",
        "options": [
          "Collection of e-waste",
          "Registering with SPCB",
          "Formulating legal frameworks",
          "Following standard recycling norms"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "responsibility"
        ]
      },
      {
        "id": "chem-u5-q38",
        "text": "38. Who frames guidelines for e-waste disposal and recycling?",
        "options": [
          "CPCB",
          "Producers",
          "Consumers",
          "Recyclers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5",
          "waste"
        ]
      },
      {
        "id": "chem-u5-q39",
        "text": "39. A responsible consumer must NOT â€¦",
        "options": [
          "Segregate e-waste",
          "Frequently buy excessive devices",
          "Be aware of regulations",
          "Encourage scientific recycling"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Chemistry - Unit 5",
        "tags": [
          "chemistry",
          "unit-5"
        ]
      }
    ]
  },
  {
    "id": "uhv-u1",
    "name": "Unit 1 â€“ Human Values",
    "title": "Unit 1 â€“ Human Values",
    "subject": "UHV",
    "category": "Universal Human Values",
    "unit": 1,
    "cycle": "chemistry",
    "description": "UHV practice quiz for Unit 1. Total 91 questions.",
    "difficulty": "medium",
    "tags": [
      "uhv",
      "chemistry",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 91,
    "questions": [
      {
        "id": "uhv-u1-q1",
        "text": "1. What is invariant and universal among all human beings?",
        "options": [
          "Natural Acceptance",
          "Understanding",
          "Expectations",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q2",
        "text": "2. Value education helps to",
        "options": [
          "Remove our confusions",
          "Bring harmony in all levels of human living",
          "Removes our contradictions",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q3",
        "text": "3. Holistic development of human beings",
        "options": [
          "Living only with physical facility",
          "Living with relationships",
          "Living for all three â€“ right understanding, relationship and physical facility",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q4",
        "text": "4. Experiential validation of proposal means",
        "options": [
          "Living according to our desires",
          "Living according to proposal after verifying it by natural acceptance",
          "Living according to expectations",
          "Living according to thoughts"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q5",
        "text": "5. Ensuring justice in relationship on the basis of values leads to ______ in society.",
        "options": [
          "Trust",
          "Fearlessness",
          "Respect",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "values"
        ]
      },
      {
        "id": "uhv-u1-q6",
        "text": "6. Which of the following is more pronounced in animal consciousness?",
        "options": [
          "Right understanding",
          "Physical facility",
          "Relationship",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q7",
        "text": "7. Identify the correct order.",
        "options": [
          "Physical facility â†’ Right understanding â†’ Relationship",
          "Physical facility â†’ Relationship â†’ Right understanding",
          "Relationship â†’ Right understanding â†’ Physical facility",
          "Right understanding â†’ Relationship â†’ Physical facility"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q8",
        "text": "8. Self-exploration means",
        "options": [
          "Dialogue between what you are and what you want to be",
          "Self-evaluation through self-investigation",
          "Knowing the human conduct",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q9",
        "text": "9. Which fact is NOT true about profession, if ethics is followed?",
        "options": [
          "Able to earn livelihood",
          "Evaluated by wealth it generates",
          "Requires certain skills",
          "Profession is also a service"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "ethics"
        ]
      },
      {
        "id": "uhv-u1-q10",
        "text": "10. Need for value education:",
        "options": [
          "Correct identification of our aspirations",
          "To fulfill our aspirations in continuity",
          "Evaluation of our beliefs",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q11",
        "text": "11. Universal human aspirations mean",
        "options": [
          "Happiness and Prosperity",
          "Continuity of Happiness and Prosperity",
          "Happiness",
          "Prosperity"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q12",
        "text": "12. What is happiness?",
        "options": [
          "A harmonious state in which you want to be",
          "A state from sensations",
          "A state of preconditioning",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q13",
        "text": "13. The basic guideline for value education is",
        "options": [
          "Cannot be defined",
          "Cannot be universal",
          "Universal, Natural, Rational and Verifiable",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q14",
        "text": "14. Which is NOT part of basic guidelines for Value Education?",
        "options": [
          "Universal",
          "Rational",
          "Leading to disharmony",
          "Verifiable"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q15",
        "text": "15. Which is the attitude of ethical human conduct?",
        "options": [
          "Values",
          "Wealth",
          "Storage",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q16",
        "text": "16. Imagination includes",
        "options": [
          "Desires and Thoughts",
          "Thoughts and Expectations",
          "Desire and Expectations",
          "Desires, Thoughts and Expectations (DTE)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q17",
        "text": "17. One of the dimensions of human endeavour is",
        "options": [
          "Education",
          "Corruption",
          "Competition",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q18",
        "text": "18. The basic desire of human being is",
        "options": [
          "Happy",
          "Prosperous",
          "Happy and Prosperous",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q19",
        "text": "19. Human life is lived at four levels: Individual, Family, ______, Nature.",
        "options": [
          "Community",
          "Imaging",
          "Society",
          "Analyzing"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q20",
        "text": "20. Definitiveness of human conduct in terms of values, policies and character is",
        "options": [
          "Responsibilities",
          "Values",
          "Profession",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "values"
        ]
      },
      {
        "id": "uhv-u1-q21",
        "text": "21. Developing ethical competence in profession ensures",
        "options": [
          "Responsibilities",
          "Ethics",
          "Professionalism",
          "Success"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q22",
        "text": "22. ______ are considered moral standards for judging behaviour.",
        "options": [
          "Responsibilities",
          "Ethics",
          "Professionalism",
          "Success"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q23",
        "text": "23. ______ is the implication of right understanding in profession.",
        "options": [
          "Responsibilities",
          "Ethics",
          "Professionalism",
          "Success"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "uhv-u1-q24",
        "text": "24. Holistic production systems are",
        "options": [
          "Eco-friendly",
          "People friendly",
          "Both eco-friendly and people friendly",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q25",
        "text": "25. Lot of physical facilities can provide",
        "options": [
          "Happiness",
          "Prosperity",
          "Both prosperity and happiness",
          "None of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q26",
        "text": "26. The basic capacity of analyzing is",
        "options": [
          "Desire",
          "Expectation",
          "Thought",
          "Behaviour"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q27",
        "text": "27. Education and right living lead to",
        "options": [
          "Labour",
          "Right understanding",
          "Existence",
          "Co-existence"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "uhv-u1-q28",
        "text": "28. Definiteness of behaviour and work is termed as",
        "options": [
          "Human Behaviour",
          "Human Character",
          "Human Constitution",
          "Human Efforts"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q29",
        "text": "29. Understanding human values leads to practice of",
        "options": [
          "Responsibility",
          "Professional Behaviour",
          "Ethics",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "values"
        ]
      },
      {
        "id": "uhv-u1-q30",
        "text": "30. The second dimension of human being is",
        "options": [
          "Thought",
          "Work",
          "Behaviour",
          "Realization"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q31",
        "text": "31. Setting goals in right direction with right understanding is",
        "options": [
          "Skill domain",
          "Development",
          "Value domain",
          "Prosperity"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "uhv-u1-q32",
        "text": "32. Participation in levels of larger order is called",
        "options": [
          "Behaviour",
          "Efforts",
          "Values",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q33",
        "text": "33. Attention and appreciation from others",
        "options": [
          "Canâ€™t be continuous",
          "Canâ€™t ensure continuous happiness",
          "Create dependency",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q34",
        "text": "34. Programme for health & samyam leads to feeling of ______ in family.",
        "options": [
          "Prosperity",
          "Happiness",
          "Both happiness and prosperity",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q35",
        "text": "35. Production and work provide ______ in family and ______ with nature.",
        "options": [
          "Prosperity, Existence",
          "Happiness, Existence",
          "Prosperity, Co-existence",
          "Happiness, Co-existence"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q36",
        "text": "36. Education has two domains- Value Domain and Skill Domain. Which of the following is true?",
        "options": [
          "Value domain is the part of the skill domain",
          "Value domain is in conflict with skill domain",
          "The value domain deals with the understanding part, while the skill domain deals with the learning part",
          "The value domain deals with the learning part, while the skill domain deals with the understanding part."
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q37",
        "text": "37. Value education leads human being to",
        "options": [
          "Conflicts",
          "Confusion",
          "Harmony",
          "All of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q38",
        "text": "38. The second level of living is",
        "options": [
          "Individual",
          "Society",
          "Nature",
          "Family"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q39",
        "text": "39. We tend to suspect othersâ€™",
        "options": [
          "Intention",
          "Competence",
          "Both intention & competence",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q40",
        "text": "40. Which is NOT a dimension of human being?",
        "options": [
          "Society",
          "Thought",
          "Behaviour",
          "Realization"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q41",
        "text": "41. In self-exploration, we do NOT verify using",
        "options": [
          "Others' perception",
          "Scriptures",
          "Instruments",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q42",
        "text": "42. The fourth level of living is",
        "options": [
          "Society",
          "Nature",
          "Individual",
          "Family"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q43",
        "text": "43. Result of self-exploration is",
        "options": [
          "Realization",
          "Right understanding",
          "Both",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q44",
        "text": "44. Verification of proposal is useful when done",
        "options": [
          "At oneâ€™s own right",
          "Using instruments",
          "Using books",
          "Using othersâ€™ perceptions"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q45",
        "text": "45. Self-exploration is dialogue between â€˜what you areâ€™ and",
        "options": [
          "â€˜what you want to beâ€™",
          "Othersâ€™ views",
          "Societyâ€™s views",
          "All"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q46",
        "text": "46. Continuous happiness & prosperity are",
        "options": [
          "Impractical",
          "Impossible",
          "Basic human aspirations",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q47",
        "text": "47. Being wealthy is ______ to be happy.",
        "options": [
          "Most important",
          "True",
          "Not essential",
          "Fake"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q48",
        "text": "48. Being happy ______ good luck & external circumstances.",
        "options": [
          "Means",
          "Depends on",
          "Does not depend on",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q49",
        "text": "49. A Which one of the following is true?",
        "options": [
          "A human being needs both, relationship as well as physical facilities. One cannot replace the other.",
          "If a human being has abundant (plentiful) of physical facilities, her/his prosperity is ensured.",
          "If a human being has abundant (plentiful) of physical facilities, his/her happiness is ensured.",
          "If a human being is happy in continuity, she/he does not need physical facilities anymore."
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q50",
        "text": "50. Living with physical comforts only is",
        "options": [
          "Animal consciousness",
          "God consciousness",
          "Human consciousness",
          "Real consciousness"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q51",
        "text": "51. Feeling of producing more than required is",
        "options": [
          "Prosperity",
          "Happiness",
          "Success",
          "Satisfaction"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q52",
        "text": "52. Verifying proposals through self-exploration leads to",
        "options": [
          "Assuming",
          "Knowing",
          "Realizing",
          "Preconditioning"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q53",
        "text": "53. Four levels of living are",
        "options": [
          "Individual, Family, Society, Nature",
          "Thought, Behaviour, Work, Realization",
          "Material, Pranic, Animal, Human",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q54",
        "text": "54. If something is .................. to us, without any force or compulsion, then it is often correct, and does not change with people and time.",
        "options": [
          "Not acceptable",
          "Less acceptable",
          "Completely acceptable",
          "Naturally acceptable"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q55",
        "text": "55. Value of any unit is in its ______ in larger order.",
        "options": [
          "Participation",
          "Existence",
          "Performance",
          "Appearance"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q56",
        "text": "56. Four dimensions of human being: Thought, ______, Work, Realization.",
        "options": [
          "Action",
          "Speaking",
          "Behaviour",
          "Performance"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q57",
        "text": "57. We should examine our ______ on continued basis.",
        "options": [
          "Thought system",
          "Performance system",
          "Belief system",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q58",
        "text": "58. Two basics of self-exploration: know desires & how to ______",
        "options": [
          "Perform these",
          "Remove these",
          "Fulfill these",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q59",
        "text": "59. Expression of thought is in",
        "options": [
          "Behaviour",
          "Work",
          "Realization",
          "Behaviour and Work"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q60",
        "text": "60. Universal, rational, verifiable are the ______ of value education.",
        "options": [
          "Needs",
          "Outcomes",
          "Basic guidelines",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q61",
        "text": "61. Value of entity is decided by its",
        "options": [
          "Participation in larger order",
          "MRP",
          "Cost",
          "Physical properties"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q62",
        "text": "62. Value education helps identify our",
        "options": [
          "Goals",
          "Aspirations",
          "Desires",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q63",
        "text": "63. Purpose of value education is to",
        "options": [
          "Foster universal values",
          "Make syllabus easy",
          "Develop values",
          "Both foster & develop values"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q64",
        "text": "64. Values create harmony at four levels",
        "options": [
          "Home, Family, Society, Nation",
          "Individual, Family, Society, Existence",
          "School, Home, Office, Temple",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1",
          "harmony",
          "values"
        ]
      },
      {
        "id": "uhv-u1-q65",
        "text": "65. Self-exploration understands desire & ______ of human being.",
        "options": [
          "Potential",
          "Programme",
          "Purpose",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q66",
        "text": "66. Humanâ€“rest of nature interaction is",
        "options": [
          "Behaviour",
          "Production",
          "Work",
          "Realization"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q67",
        "text": "67. Clarity of comprehensive human goals is called",
        "options": [
          "Science",
          "Work",
          "Wisdom",
          "Behaviour"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q68",
        "text": "68. Comprehensiv Human goals are fulfilled with help of",
        "options": [
          "Wisdom",
          "Science",
          "Preconditioning",
          "All"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q69",
        "text": "69. Ensuring justice from family to world family is",
        "options": [
          "Production",
          "Science",
          "Wisdom",
          "Undivided human society"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q70",
        "text": "70. Ensuring mutual fulfilment & prosperity is",
        "options": [
          "Science",
          "Wisdom",
          "Undivided human society",
          "Universal human order"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q71",
        "text": "71. Not a human goal:",
        "options": [
          "Right understanding",
          "Mastery over nature",
          "Fearlessness",
          "Harmony"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q72",
        "text": "72. Ensuring undivided society across generations is",
        "options": [
          "Wisdom",
          "Undivided human society",
          "Universal human order",
          "Human tradition"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q73",
        "text": "73. Human education leads to",
        "options": [
          "Personal transformation",
          "Societal transformation",
          "Both",
          "Materialistic transformation"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q74",
        "text": "74. Obsession for consumption & pleasure is due to",
        "options": [
          "Knowledge",
          "Assumption",
          "Recognition",
          "Fulfilment"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q75",
        "text": "75. Sound, touch, taste, smell & form are",
        "options": [
          "Traps",
          "Innate faculty",
          "Sensations",
          "Preconditioning"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q76",
        "text": "76. Completion point of feelings is",
        "options": [
          "Outside",
          "Within",
          "Nowhere",
          "Others"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q77",
        "text": "77. One aspiring for universal human order will be",
        "options": [
          "More responsible",
          "More rich",
          "More powerful",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q78",
        "text": "78. â€˜All are our own, interconnectedâ€™ means",
        "options": [
          "Oneness",
          "Worship",
          "Ease",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q79",
        "text": "79. Basis of undivided society is",
        "options": [
          "Love & Oneness",
          "Care & Guidance",
          "Affection & Respect",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q80",
        "text": "80. Teacher should have feeling of ______ for students.",
        "options": [
          "Love",
          "Guidance",
          "Care",
          "Gratitude"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q81",
        "text": "81. Students should have feeling of ______ for teachers.",
        "options": [
          "Love",
          "Guidance",
          "Care",
          "Gratitude"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q82",
        "text": "82. Siblings require feelings of",
        "options": [
          "Love & Trust",
          "Care & Affection",
          "Respect",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q83",
        "text": "83. Feelings at base of relationships are",
        "options": [
          "Reverence, Glory, Gratitude",
          "Trust, Respect, Affection",
          "Care, Guidance, Affection",
          "Trust, Reverence, Glory"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q84",
        "text": "84. Moral value = combination of",
        "options": [
          "Right Speech, Right Action",
          "Right Vision, Right Resolve",
          "Right Livelihood, Right Effort",
          "Right Awareness, Right Concentration"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q85",
        "text": "85. Meditation includes",
        "options": [
          "Right Speech & Action",
          "Right Vision & Resolve",
          "Right Livelihood & Effort",
          "Right Awareness & Concentration"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q86",
        "text": "86. Belief-centric wisdom is",
        "options": [
          "Knowledge from listening",
          "Knowledge by self-realization",
          "Reasoning-based knowledge",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q87",
        "text": "87. Logic-centric wisdom is",
        "options": [
          "Listening-based",
          "Self-realization based",
          "Reasoning-based",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q88",
        "text": "88. Realization-centric wisdom is",
        "options": [
          "Listening-based",
          "Based on self-realization",
          "Reasoning-based",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q89",
        "text": "89. Non-violence means not hurting anyone by",
        "options": [
          "Body",
          "Mind",
          "Speech",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q90",
        "text": "90. Liberation means",
        "options": [
          "Seeing existence clearly",
          "Seeing reality as it is",
          "Being free from misunderstanding",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      },
      {
        "id": "uhv-u1-q91",
        "text": "91. It is natural for ______ to deteriorate slowly.",
        "options": [
          "Physical things",
          "Happiness",
          "Feelings",
          "Relationship"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 1",
        "tags": [
          "uhv",
          "unit-1"
        ]
      }
    ]
  },
  {
    "id": "uhv-u2",
    "name": "Unit 2 â€“ Human Being & Co-existence",
    "title": "Unit 2 â€“ Human Being & Co-existence",
    "subject": "UHV",
    "category": "Universal Human Values",
    "unit": 2,
    "cycle": "chemistry",
    "description": "UHV practice quiz for Unit 2. Total 55 questions.",
    "difficulty": "medium",
    "tags": [
      "uhv",
      "chemistry",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 55,
    "questions": [
      {
        "id": "uhv-u2-q1",
        "text": "1. Employing the body physically for the production and maintenance of physical facilities is called",
        "options": [
          "Asan",
          "Pranayam",
          "Labour",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q2",
        "text": "2. Trust, Respect, Happiness, etc., are the needs of",
        "options": [
          "The Body",
          "The Self (I)",
          "The Self and the Body",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q3",
        "text": "3. The activities of the body (in response) are",
        "options": [
          "Assuming and Knowing",
          "Assuming and Fulfilling",
          "Recognising and Fulfilling",
          "Knowing and Fulfilling"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q4",
        "text": "4. â€˜Seerâ€™ means the one that",
        "options": [
          "Does something",
          "Understands",
          "Experiences",
          "All of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q5",
        "text": "5. Who is responsible for happiness and unhappiness?",
        "options": [
          "Body",
          "Self",
          "Outside situations",
          "Society"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q6",
        "text": "6. Human body is an instrument to facilitate",
        "options": [
          "Sensations",
          "Preconditioning",
          "Right Understanding",
          "Assumptions"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q7",
        "text": "7. When we assume something on the basis of prevailing notion, it is called",
        "options": [
          "Preconditioning",
          "Sensation",
          "Right Understanding",
          "Natural Acceptance"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q8",
        "text": "8. Behaviour on the basis of right understanding and realization is called",
        "options": [
          "Confused behaviour",
          "Wrong behaviour",
          "Self-organized behaviour",
          "All of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "right"
        ]
      },
      {
        "id": "uhv-u2-q9",
        "text": "9. The activity of selecting/tasting is",
        "options": [
          "Continuous",
          "Variable",
          "Uncertain",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q10",
        "text": "10. The power/force for the activity of analyzing is",
        "options": [
          "Desire",
          "Expectations",
          "Realization",
          "Thoughts"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q11",
        "text": "11. Harmony among the parts of the body is called status of",
        "options": [
          "Sanyam",
          "Swasthya",
          "Both Sanyam and Swasthya",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "harmony"
        ]
      },
      {
        "id": "uhv-u2-q12",
        "text": "12. Harmony should be maintained between",
        "options": [
          "Body and Life",
          "Self and Society",
          "Society and Environment",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "harmony"
        ]
      },
      {
        "id": "uhv-u2-q13",
        "text": "13. â€œAll parts of the body performing their expected functionsâ€ refers to",
        "options": [
          "Proper upkeep",
          "Self-regulation",
          "Sanyam",
          "Swasthya"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q14",
        "text": "14. ______ is central to human existence.",
        "options": [
          "Body",
          "Self",
          "Physical facilities",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q15",
        "text": "15. Realization is the activity of",
        "options": [
          "Self",
          "Body",
          "Both Self and Body",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q16",
        "text": "16. â€œSeeing the Self by the Selfâ€ means",
        "options": [
          "Conscious observation of consciousness",
          "Observation of material",
          "Observation of co-existence",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q17",
        "text": "17. Activities of the body are",
        "options": [
          "Temporary in time",
          "Continuous in time",
          "Discrete in nature",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q18",
        "text": "18. ______ is central to existence.",
        "options": [
          "Body",
          "Physical facility",
          "Co-existence",
          "Self"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q19",
        "text": "19. Which does NOT lead to right understanding in the Self (I)?",
        "options": [
          "Following doâ€™s/donâ€™ts without verification",
          "Self-verification",
          "Verification using natural acceptance",
          "Experiential validation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "right"
        ]
      },
      {
        "id": "uhv-u2-q20",
        "text": "20. Which one is correct?",
        "options": [
          "Self = Body",
          "Self and Body are in co-existence",
          "Needs of Self and Body are same",
          "All are correct"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q21",
        "text": "21. Need of the Self is",
        "options": [
          "Temporary",
          "Quantitative",
          "Qualitative",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q22",
        "text": "22. The â€˜Iâ€™ is",
        "options": [
          "The doer",
          "The enjoyer",
          "The Seer",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q23",
        "text": "23. Responses of the Self are",
        "options": [
          "Knowing and Fulfilling",
          "Knowing, Assuming, Recognising and Fulfilling",
          "Knowing and Recognising",
          "Knowing, Recognising and Fulfilling"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q24",
        "text": "24. Needs of the Self are fulfilled by",
        "options": [
          "Right Understanding and Right Feeling",
          "Right Feeling",
          "Right Understanding",
          "Cannot be decided"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q25",
        "text": "25. Which is a material unit?",
        "options": [
          "Body",
          "Physical facility",
          "Physicochemical things",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q26",
        "text": "26. Which is NOT an activity of the body?",
        "options": [
          "Assuming",
          "Recognizing",
          "Fulfilling",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q27",
        "text": "27. Self-organization means",
        "options": [
          "Innateness",
          "Co-existence",
          "Natural characteristics",
          "Form"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q28",
        "text": "28. The Body is a ______ unit; Self is a ______ unit.",
        "options": [
          "Consciousness, Qualitative",
          "Material, Consciousness",
          "Consciousness, Material",
          "Quantitative, Material"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q29",
        "text": "29. Which is a variable unit?",
        "options": [
          "Form",
          "Co-existence",
          "Innateness",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q30",
        "text": "30. ______ is done with help of food, water, air.",
        "options": [
          "Protection of body",
          "Right utilization of body",
          "Nourishment of body",
          "Exploitation of body"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "uhv-u2-q31",
        "text": "31. NOT an indicator of good health of Self and Body:",
        "options": [
          "Self-regulation",
          "Happiness & prosperity",
          "Jealousy, anger, competition",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q32",
        "text": "32. Maximizing accumulation & consumption as main life focus makes us",
        "options": [
          "Anti-social",
          "Anti-ecological",
          "Threat to human survival",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q33",
        "text": "33. On realization & understanding, we get",
        "options": [
          "Assurance",
          "Satisfaction",
          "Universality",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q34",
        "text": "34. Physical facilities are required in ______ quantity.",
        "options": [
          "Uncertain",
          "Limited",
          "Unlimited",
          "Insignificant"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q35",
        "text": "35. Doer means the one who",
        "options": [
          "Understands",
          "Does something",
          "Experiences",
          "All of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q36",
        "text": "36. Basic unit of learning human interaction is",
        "options": [
          "Society",
          "School",
          "Family",
          "Nature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q37",
        "text": "37. In Value Education, â€˜Sanyamâ€™ means",
        "options": [
          "Self-exploration",
          "Self-evaluation",
          "Self-regulation",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q38",
        "text": "38. â€˜Sanyamâ€™ means responsibility for",
        "options": [
          "Nurturing & protection of body",
          "Protection & right utilization",
          "Nurturing & right utilization",
          "Nurturing, protection & right utilization"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "responsibility"
        ]
      },
      {
        "id": "uhv-u2-q39",
        "text": "39. Pleasure from sensations is",
        "options": [
          "Temporary & source of long happiness",
          "Continuous happiness",
          "Short-lived & continuous",
          "Short-lived & temporary"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q40",
        "text": "40. Choices with the world should be based on",
        "options": [
          "Natural acceptance",
          "Preconditioning",
          "Sensations",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q41",
        "text": "41. The Self reads the ______ and gives ______ to the body.",
        "options": [
          "Instructions, Information",
          "Instructions, Sensation",
          "Sensation, Instruction",
          "Sensation, Information"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q42",
        "text": "42. What leads to Resolution?",
        "options": [
          "Assuming",
          "Knowing",
          "Recognising",
          "Fulfilling"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q43",
        "text": "43. Temporary in existence is",
        "options": [
          "Space",
          "Consciousness",
          "Material unit",
          "Co-existence"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q44",
        "text": "44. Ever-existing is",
        "options": [
          "Space",
          "Consciousness",
          "Material unit",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q45",
        "text": "45. Continuous in existence is",
        "options": [
          "Space",
          "Consciousness",
          "Material unit",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q46",
        "text": "46. NOT a characteristic of consciousness:",
        "options": [
          "Cyclic development",
          "Temporary",
          "Continuous",
          "Recognising"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q47",
        "text": "47. ______ wants to live with continuous happiness.",
        "options": [
          "Body",
          "Self",
          "Plants & animals",
          "Material unit"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q48",
        "text": "48. ______ is instrument of ______.",
        "options": [
          "Body, Self",
          "Self, Body",
          "Physical facility, Self",
          "Imagination, Preconditioning"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q49",
        "text": "49. Wrong statement:",
        "options": [
          "Self is seer",
          "Self is doer",
          "Self is enjoyer",
          "Self is instrument of body"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q50",
        "text": "50. Wrong statement:",
        "options": [
          "Seer means sees/understands",
          "Senses are instruments for Self",
          "Self is used as instrument in seeing",
          "Can see within without senses"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q51",
        "text": "51. Wrong statement:",
        "options": [
          "Self decides what to do",
          "Body expresses decisions",
          "Self may or may not use body",
          "What I think is decision of body"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q52",
        "text": "52. NOT correct about Bodyâ€“Self relation:",
        "options": [
          "Self experiences happiness",
          "Body enjoys taste of food",
          "Self feels enthused/depressed",
          "Self feels anger/delight"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q53",
        "text": "53. Correct statement about physical facility:",
        "options": [
          "Needed for Selfâ€™s responsibility toward body",
          "Needed for nurturing/protection/utilization",
          "Quantity can be recognized",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2"
        ]
      },
      {
        "id": "uhv-u2-q54",
        "text": "54. Right utilization of body means",
        "options": [
          "Use body for communication",
          "Use body for work to get facilities",
          "Use for continuity of human tradition",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "right"
        ]
      },
      {
        "id": "uhv-u2-q55",
        "text": "55. Right utilization ensured of",
        "options": [
          "Physical facilities",
          "Body",
          "Self",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 2",
        "tags": [
          "uhv",
          "unit-2",
          "right"
        ]
      }
    ]
  },
  {
    "id": "uhv-u3",
    "name": "Unit 3 â€“ Harmony in Nature & Existence",
    "title": "Unit 3 â€“ Harmony in Nature & Existence",
    "subject": "UHV",
    "category": "Universal Human Values",
    "unit": 3,
    "cycle": "chemistry",
    "description": "UHV practice quiz for Unit 3. Total 90 questions.",
    "difficulty": "medium",
    "tags": [
      "uhv",
      "chemistry",
      "unit-3"
    ],
    "version": "1.0.0",
    "questionsCount": 90,
    "questions": [
      {
        "id": "uhv-u3-q1",
        "text": "1. Transformation of the -------- in nature is more cyclical.",
        "options": [
          "Material things",
          "Plants",
          "Animals",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q2",
        "text": "2. Composition and decomposition is the only activity of which order?",
        "options": [
          "Animal",
          "Plant (Pranic/Bio)",
          "Human",
          "Physical"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q3",
        "text": "3. In existence, â€˜unitsâ€™ are",
        "options": [
          "Unlimited in size and also active",
          "Unlimited in size but inactive",
          "Limited in size and also active",
          "Limited in size and also active"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q4",
        "text": "4. Space is/are",
        "options": [
          "Unlimited",
          "All pervading",
          "No activity",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q5",
        "text": "5. Which order is most fulfilling by the other?",
        "options": [
          "Human",
          "Physical",
          "Animal",
          "Plant (Bio/Pranic)"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q6",
        "text": "6. Natural acceptance:",
        "options": [
          "Does not change with time",
          "Does not depend on place",
          "Does not depend on preconditioning",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q7",
        "text": "7. Animal order is ------------ based inheritance.",
        "options": [
          "Constitution",
          "Seed",
          "Educationâ€“Sanskar",
          "Breed"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q8",
        "text": "8. Order of appearance of four orders:",
        "options": [
          "Plant, Physical, Animal, Human",
          "Human, Animal, Plant, Physical",
          "Human, Physical, Plant, Animal",
          "Physical, Plant, Animal, Human"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q9",
        "text": "9. Right understanding and relationship leads to",
        "options": [
          "Individual Happiness",
          "Mutual prosperity",
          "Both",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "right"
        ]
      },
      {
        "id": "uhv-u3-q10",
        "text": "10. ....................... is the human value which is all encompassing.",
        "options": [
          "Trust",
          "Affection",
          "Love",
          "Respect"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q11",
        "text": "11. Respect means",
        "options": [
          "Right Evaluation",
          "Right Utilization",
          "Right Judgement",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q12",
        "text": "12. One of the following is a complete value by itself.",
        "options": [
          "Trust",
          "Honesty",
          "Love",
          "Gratitude"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q13",
        "text": "13. Trust implies",
        "options": [
          "Clarity that the other wants to make me happy & prosperous",
          "Assurance based on understanding",
          "Seeing that all humans have same intention",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q14",
        "text": "14. Trust = clarity that the other wants to make me ................",
        "options": [
          "Happy",
          "Prosperous",
          "Happy and Prosperous",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q15",
        "text": "15. Each â€˜unitâ€™ is",
        "options": [
          "Self-organized in space",
          "Energised and active in space",
          "Recognising and fulfilling relationships",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q16",
        "text": "16. There is ................. among all units in space.",
        "options": [
          "Existence",
          "Co-existence",
          "Harmony",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q17",
        "text": "17. There is a relationship of ...................... in nature.",
        "options": [
          "Mutual Happiness",
          "Mutual Prosperity",
          "Mutual Understanding",
          "Mutual Fulfilment"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q18",
        "text": "18. To establish Universal Human Order, the starting point has to be",
        "options": [
          "Individual",
          "Family",
          "Society",
          "Nature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q19",
        "text": "19. NOT involved in holistic evaluation of technology:",
        "options": [
          "Appropriate need",
          "To generate huge profit",
          "Eco-friendly",
          "User-friendly"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q20",
        "text": "20. Entry point in implementation of humanistic tradition:",
        "options": [
          "Universal Human Order",
          "Humanistic Education",
          "Humanistic Constitution",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q21",
        "text": "21. Statements: (a) Right understanding is part of comprehensive human goal. (b) Prosperity in every family is also part.",
        "options": [
          "Only (a) is true",
          "Both are true",
          "Only (b) is true",
          "Both are false"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "right"
        ]
      },
      {
        "id": "uhv-u3-q22",
        "text": "22. Feeling for those who made efforts for my excellence is",
        "options": [
          "Glory",
          "Gratitude",
          "Worship",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "cell"
        ]
      },
      {
        "id": "uhv-u3-q23",
        "text": "23. Feeling of responsibility for ensuring right understanding in relatives is",
        "options": [
          "Guidance",
          "Respect",
          "Care",
          "Affection"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "right",
          "responsibility"
        ]
      },
      {
        "id": "uhv-u3-q24",
        "text": "24. ........... is called foundation of value.",
        "options": [
          "Love",
          "Respect",
          "Trust",
          "Affection"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q25",
        "text": "25. I naturally feel related when I have feelings of",
        "options": [
          "Trust and Respect",
          "Pride and Ego",
          "Reverence and Glory",
          "Love and Affection"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q26",
        "text": "26. Harmonious human-human relationship =",
        "options": [
          "Love",
          "Respect",
          "Trust",
          "Justice"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q27",
        "text": "27. Saying â€˜I am good for nothingâ€™ is",
        "options": [
          "Right evaluation",
          "Under-evaluation",
          "Over-evaluation",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q28",
        "text": "28. Everything in nature is expression of",
        "options": [
          "Body",
          "Physical facility",
          "Self",
          "Co-existence"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q29",
        "text": "29. ............... is central in relationship.",
        "options": [
          "Feelings",
          "Trust",
          "Respect",
          "Affection"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q30",
        "text": "30. Human aspiration of continuous happiness & prosperity fulfilled by 1. Having a lot of physical facilities 2. Sensation based living 3. Understanding co-existence 4. Having feeling and thought of co-existence",
        "options": [
          "1 & 2",
          "2 & 4",
          "3 & 4",
          "1 & 4"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q31",
        "text": "31. Feeling & thought of co-existence is expressed as",
        "options": [
          "Mutually fulfilling behaviour",
          "Mutually enriching work",
          "Participation in larger order",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q32",
        "text": "32. NOT a guideline for value education:",
        "options": [
          "Universal",
          "Self-exploration",
          "Systematic & rational study",
          "Preaching doâ€™s/don'ts"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q33",
        "text": "33. NOT a comprehensive human goal:",
        "options": [
          "Right understanding",
          "Mastery over nature",
          "Feeling prosperity in every family",
          "Fearlessness in society"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q34",
        "text": "34. â€œFour orders with definite innateness/self-organizationâ€ deals with",
        "options": [
          "Understanding",
          "Realization",
          "Contemplation",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q35",
        "text": "35. â€œEvery unit has definite participationâ€ relates to",
        "options": [
          "Contemplation",
          "Understanding",
          "Realization",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q36",
        "text": "36. Basic unit of learning human interaction is",
        "options": [
          "Society",
          "School",
          "Family",
          "Nature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q37",
        "text": "37. Basis for deciding feelings & thoughts:",
        "options": [
          "Right understanding",
          "Assumptions",
          "Both",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q38",
        "text": "38. NOT naturally acceptable:",
        "options": [
          "Feeling of relationships",
          "Feeling of harmony",
          "Feeling of struggle",
          "Feeling of co-existence"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q39",
        "text": "39. Category of a prosperous person:",
        "options": [
          "SVDD",
          "SSDD",
          "SSSS",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q40",
        "text": "40. Authentication is dynamic activity of",
        "options": [
          "Realization",
          "Contemplation",
          "Understanding",
          "Comparing"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q41",
        "text": "41. Instructions from Self to Body are from activity of",
        "options": [
          "Selection",
          "Contemplation",
          "Realization",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q42",
        "text": "42. Dynamic activity of â€˜understandingâ€™ is",
        "options": [
          "Authentication",
          "Determination",
          "Imaging",
          "Analyzing"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q43",
        "text": "43. Unanimity means",
        "options": [
          "Working together",
          "Living with feeling of co-existence",
          "Absence of ego",
          "Self-motivated responsibility"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q44",
        "text": "44. Utility value means it helps in",
        "options": [
          "Nurturing & protecting body",
          "Enhancing capacity of body",
          "Both",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q45",
        "text": "45. Artistic value means it helps in",
        "options": [
          "Protecting facility",
          "People-friendly behaviour",
          "Ease in use",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q46",
        "text": "46. Elements of justice are",
        "options": [
          "Four",
          "Eight",
          "Three",
          "Five"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q47",
        "text": "47. Undivided human society is outcome of",
        "options": [
          "Living with justice",
          "Domination",
          "Harmony with nature",
          "More science"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q48",
        "text": "48. Human Development means",
        "options": [
          "From animal â†’ human consciousness",
          "Being best",
          "Superpower nation",
          "Earning wealth"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q49",
        "text": "49. Animal consciousness is",
        "options": [
          "Priority to physical facilities",
          "Priority to relationships",
          "Both",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q50",
        "text": "50. Human consciousness is",
        "options": [
          "Only physical priority",
          "Priority to relationships & understanding",
          "Competitive dominance",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q51",
        "text": "51. Behaviour & work are outcome of",
        "options": [
          "Desires",
          "Thoughts",
          "Expectations",
          "All"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q52",
        "text": "52. Disrespect leads to",
        "options": [
          "Ego",
          "Depression",
          "Acrimony",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q53",
        "text": "53. ........... on intention causes problems in relationships.",
        "options": [
          "Trust",
          "Belief",
          "Doubt",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q54",
        "text": "54. Continuity of plant species maintained by",
        "options": [
          "Right value",
          "Seed conformance",
          "Constitution conformance",
          "Breed conformance"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q55",
        "text": "55. Basic activities of plant order are",
        "options": [
          "Selection/tasting",
          "Knowing/Assuming",
          "Recognition/Fulfilment",
          "Composition/Decomposition"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q56",
        "text": "56. Existence means",
        "options": [
          "Whatever exists",
          "To be in harmony",
          "Unit submerged in space",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q57",
        "text": "57. Compassion is value at level of",
        "options": [
          "Individual",
          "Human-human relationship",
          "Universal human order",
          "Nature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q58",
        "text": "58. Kindness (Daya) is value at level of",
        "options": [
          "Individual",
          "Human-human relationship",
          "Universal human order",
          "Nature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q59",
        "text": "59. Participation when one lacks ability & means is",
        "options": [
          "Compassion",
          "Kindness",
          "Benevolence",
          "Generosity"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q60",
        "text": "60. ............... is sum of harmony within & without.",
        "options": [
          "Preconditioning",
          "Definite human conduct",
          "Indefinite conduct",
          "Inhuman behaviour"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "harmony"
        ]
      },
      {
        "id": "uhv-u3-q61",
        "text": "61. Methods to remove unethical practices:",
        "options": [
          "Audits",
          "Sting operations",
          "Promoting awareness",
          "All"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q62",
        "text": "62. NOT key question for planning production system:",
        "options": [
          "What to produce?",
          "How much to produce?",
          "For whom?",
          "How to make huge profit?"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q63",
        "text": "63. Good policy initiative reflects",
        "options": [
          "Human welfare",
          "Protection & right utilization",
          "Both",
          "None"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q64",
        "text": "64. Perseverance means",
        "options": [
          "Commitment with patience",
          "Helping others understand harmony",
          "Investing self for harmony",
          "All"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q65",
        "text": "65. Bravity means",
        "options": [
          "Commitment with patience",
          "Helping others understand harmony",
          "Investing self for harmony",
          "All"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q66",
        "text": "66. Generosity means",
        "options": [
          "Commitment with patience",
          "Helping others understand harmony",
          "Investing self for harmony",
          "All"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q67",
        "text": "67. Self restraint is expressed value of",
        "options": [
          "Guidance",
          "Gratitude",
          "Trust",
          "Love"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q68",
        "text": "68. There is .............in the 4 orders of the nature",
        "options": [
          "Mutual Fulfilment",
          "Opposition",
          "Balancing tendency",
          "Struggle"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q69",
        "text": "69. Awakening to â€˜realizationâ€™ leads to clarity of",
        "options": [
          "Contemplation",
          "Understanding",
          "Co-existence & submergence",
          "Comparing"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q70",
        "text": "70. Awakening to â€˜understandingâ€™ leads to clarity of",
        "options": [
          "Contemplation",
          "Harmony in nature",
          "Realization",
          "Comparing"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q71",
        "text": "71. Awakening to â€˜contemplationâ€™ leads to clarity of",
        "options": [
          "Relationship & participation",
          "Understanding",
          "Realization",
          "Comparing"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q72",
        "text": "72. Participation in larger order is indicated by",
        "options": [
          "Natural characteristic",
          "Innateness",
          "Co-existence",
          "Form"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q73",
        "text": "73. Self-organization is indicated by",
        "options": [
          "Natural characteristic",
          "Innateness",
          "Co-existence",
          "Form"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q74",
        "text": "74. Submergence is indicated by",
        "options": [
          "Natural characteristic",
          "Innateness",
          "Co-existence",
          "Form"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q75",
        "text": "75. Aspect showing size, colour, density is",
        "options": [
          "Property",
          "Natural characteristic",
          "Form",
          "Co-existence"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q76",
        "text": "76. Aspect of plant that changes with time & space is",
        "options": [
          "Co-existence & innateness",
          "Natural characteristic & innateness",
          "Form & property",
          "Property & co-existence"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q77",
        "text": "77. Innateness of plant is",
        "options": [
          "Existence + Growth",
          "Cruelty",
          "Nurture/Worsen",
          "Will to live"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q78",
        "text": "78. Plant submergence indicated by",
        "options": [
          "Energized in co-existence",
          "Self-organized in co-existence",
          "Recognizes relationships",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q79",
        "text": "79. Contemplation leads to feeling of",
        "options": [
          "Bliss",
          "Happiness",
          "Satisfaction",
          "Peace"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q80",
        "text": "80. Understanding leads to feeling of",
        "options": [
          "Bliss",
          "Happiness",
          "Satisfaction",
          "Peace"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q81",
        "text": "81. Unguided self leads to",
        "options": [
          "Obsession for sensation",
          "Obsession for indulgence",
          "Obsession for profit",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q82",
        "text": "82. Existential Law consists of",
        "options": [
          "Physical Law",
          "Behavioural Law",
          "Societal Law",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q83",
        "text": "83. Base of unconditional relationship is",
        "options": [
          "Right feeling",
          "Thought",
          "Expectation",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q84",
        "text": "84. Right sequence to materialize Human Tradition:",
        "options": [
          "Education â†’ Conduct â†’ Constitution â†’ Order",
          "Constitution â†’ Order â†’ Education â†’ Conduct",
          "Conduct â†’ Order â†’ Education â†’ Constitution",
          "Order â†’ Education â†’ Constitution â†’ Conduct"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "right"
        ]
      },
      {
        "id": "uhv-u3-q85",
        "text": "85. â€˜Co-existenceâ€™ is ever present, ever effective, ever ...............",
        "options": [
          "Expensive",
          "Expressive",
          "Extended",
          "Exhausted"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q86",
        "text": "86. Most effective to attain universal order:",
        "options": [
          "Human Order",
          "Material Order",
          "Pranic Order",
          "Animal Order"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q87",
        "text": "87. Complete alignment of vision with reality is",
        "options": [
          "Education",
          "Qualification",
          "Knowledge",
          "Happiness"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q88",
        "text": "88. Right Mindfulness means",
        "options": [
          "Mind full of thoughts",
          "Continuous awareness",
          "Remembering sequence",
          "Great memory"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3",
          "right"
        ]
      },
      {
        "id": "uhv-u3-q89",
        "text": "89. Justice takes care of",
        "options": [
          "Physical & mental well-being",
          "Relationships",
          "Both",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      },
      {
        "id": "uhv-u3-q90",
        "text": "90. Education & health take care of",
        "options": [
          "Physical & mental well-being",
          "Relationships",
          "Both",
          "None"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "UHV - Unit 3",
        "tags": [
          "uhv",
          "unit-3"
        ]
      }
    ]
  },
  {
    "id": "eme-u1",
    "name": "Unit 1 - Thermal & Energy Basics",
    "title": "Unit 1 - Thermal & Energy Basics",
    "subject": "EME",
    "category": "Elements of Mechanical Engineering",
    "unit": 1,
    "cycle": "physics",
    "description": "EME practice quiz for Unit 1. Total 25 questions.",
    "difficulty": "medium",
    "tags": [
      "eme",
      "physics",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 25,
    "questions": [
      {
        "id": "eme-u1-q1",
        "text": "1. Which of the following is not a mode of heat transfer?",
        "options": [
          "Conduction",
          "Convection",
          "Radiation",
          "Reflection"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q2",
        "text": "2. Heat transfer by conduction occurs mainly in:",
        "options": [
          "Solids",
          "Liquids",
          "Gases",
          "Vacuum"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q3",
        "text": "3. Which of the following is an example of natural convection?",
        "options": [
          "Water boiling in a kettle",
          "Cooling of hot water in a tank",
          "Heat exchanger with pump circulation",
          "Heating of a metal rod"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q4",
        "text": "4. Heat transfer by radiation does not require:",
        "options": [
          "A medium",
          "A temperature difference",
          "Electromagnetic waves",
          "Stefan-Boltzmann constant"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q5",
        "text": "5. According to the First Law of Thermodynamics:",
        "options": [
          "Energy can neither be created nor destroyed",
          "Heat cannot flow from cold to hot without external aid",
          "Entropy always increases",
          "Efficiency of Carnot cycle is 100%"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "thermodynamics"
        ]
      },
      {
        "id": "eme-u1-q6",
        "text": "6. The Second Law of Thermodynamics states that:",
        "options": [
          "Heat flows from hot to cold spontaneously",
          "Energy can neither be created nor destroyed",
          "Enthalpy remains constant",
          "Specific heat is constant"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "thermodynamics"
        ]
      },
      {
        "id": "eme-u1-q7",
        "text": "7. In steam formation, the latent heat of vaporization is:",
        "options": [
          "Heat required to raise temperature by 1Â°C",
          "Heat required to change wet steam to dry steam at constant temperature and pressure",
          "Heat released when steam cools by 1Â°C",
          "Heat absorbed by solids at melting point"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q8",
        "text": "8. Which device uses steam for mechanical power generation?",
        "options": [
          "Steam turbine",
          "Gas turbine",
          "Diesel engine",
          "Petrol engine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q9",
        "text": "9. The main application of steam in industries is:",
        "options": [
          "As a cooling agent",
          "As a cleaning agent",
          "For power generation and heating",
          "For food storage"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q10",
        "text": "10. Superheated steam is defined as:",
        "options": [
          "Steam at 100Â°C",
          "Steam at a higher temperature than saturation temperature at given pressure",
          "Steam containing water particles",
          "Steam formed directly from ice"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q11",
        "text": "11. Which of the following is a non-renewable energy source?",
        "options": [
          "Solar energy",
          "Wind energy",
          "Coal",
          "Biomass"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "eme-u1-q12",
        "text": "12. Hydroelectric power plants work on the principle of:",
        "options": [
          "Conversion of solar energy into electrical energy",
          "Conversion of chemical energy into electrical energy",
          "Conversion of potential energy of water into electrical energy",
          "Conversion of nuclear energy into electrical energy"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q13",
        "text": "13. In a thermal power plant, the fuel used is usually:",
        "options": [
          "Uranium",
          "Coal, oil, or natural gas",
          "Water",
          "Wind"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q14",
        "text": "14. In a nuclear power plant, heat is produced by:",
        "options": [
          "Nuclear fusion",
          "Nuclear fission",
          "Combustion of coal",
          "Conversion of solar energy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q15",
        "text": "15. The working fluid in a thermal power plant is mainly:",
        "options": [
          "Air",
          "Steam",
          "Oil",
          "Helium"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q16",
        "text": "16. In a hydel power plant, the penstock is used to:",
        "options": [
          "Store water",
          "Carry water from reservoir to turbine",
          "Generate electricity directly",
          "Convert electricity into mechanical power"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q17",
        "text": "17. Which of the following is a renewable energy source?",
        "options": [
          "Natural gas",
          "Petroleum",
          "Wind energy",
          "Coal"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "eme-u1-q18",
        "text": "18. Solar thermal power plants generate electricity using:",
        "options": [
          "Direct conversion of sunlight into current",
          "Concentrating sunlight to produce steam for turbines",
          "Photovoltaic panels",
          "Thermoelectric generators"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "solar"
        ]
      },
      {
        "id": "eme-u1-q19",
        "text": "19. Tidal power plants work on:",
        "options": [
          "The motion of ocean currents",
          "The rise and fall of sea level due to gravitational pull of the moon",
          "Ocean temperature differences",
          "The kinetic energy of wind near coasts"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q20",
        "text": "20. The main component of a wind power plant that converts wind energy into rotational motion is:",
        "options": [
          "Generator",
          "Blade (Rotor)",
          "Transformer",
          "Shaft"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "eme-u1-q21",
        "text": "21. Which power plant contributes the most to greenhouse gas emissions?",
        "options": [
          "Nuclear power plant",
          "Solar power plant",
          "Thermal (coal-based) power plant",
          "Hydel power plant"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1"
        ]
      },
      {
        "id": "eme-u1-q22",
        "text": "22. The energy conversion in a nuclear power plant is:",
        "options": [
          "Nuclear â†’ Heat â†’ Mechanical â†’ Electrical",
          "Heat â†’ Nuclear â†’ Electrical",
          "Solar â†’ Nuclear â†’ Mechanical",
          "Nuclear â†’ Mechanical â†’ Electrical"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "eme-u1-q23",
        "text": "23. Which of the following is a major environmental concern with nuclear power plants?",
        "options": [
          "Air pollution",
          "Radioactive waste disposal",
          "Carbon dioxide emissions",
          "Noise pollution"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "eme-u1-q24",
        "text": "24. In a wind turbine, the generator converts:",
        "options": [
          "Heat energy into electrical energy",
          "Mechanical energy into electrical energy",
          "Nuclear energy into electrical energy",
          "Solar energy into electrical energy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "turbine"
        ]
      },
      {
        "id": "eme-u1-q25",
        "text": "25. In tidal power generation, turbines are generally placed in:",
        "options": [
          "Rivers",
          "Reservoirs",
          "Estuaries or bays",
          "Underground pipelines"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1",
        "tags": [
          "eme",
          "unit-1",
          "turbine"
        ]
      }
    ]
  },
  {
    "id": "eme-u2",
    "name": "Unit 2 - Turbines, Pumps & Gas Turbines",
    "title": "Unit 2 - Turbines, Pumps & Gas Turbines",
    "subject": "EME",
    "category": "Elements of Mechanical Engineering",
    "unit": 2,
    "cycle": "physics",
    "description": "EME practice quiz for Unit 2. Total 40 questions.",
    "difficulty": "medium",
    "tags": [
      "eme",
      "physics",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 40,
    "questions": [
      {
        "id": "eme-u2-q1",
        "text": "26. Pumps are mainly used to handle:",
        "options": [
          "Gases",
          "Liquids",
          "Solids",
          "Vapors"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q2",
        "text": "27. Compressors are generally used to handle:",
        "options": [
          "Liquids",
          "Solids",
          "Gases/Air",
          "Vapors only"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q3",
        "text": "28. A centrifugal pump works on the principle of:",
        "options": [
          "Positive displacement",
          "Forced vortex flow",
          "Boyleâ€™s law",
          "Reciprocating motion"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q4",
        "text": "29. In a centrifugal pump, liquid enters at the:",
        "options": [
          "Impeller tip",
          "Impeller eye (center)",
          "Delivery pipe",
          "Casing outlet"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q5",
        "text": "30. In a centrifugal pump, the casing (volute) is used to:",
        "options": [
          "Increase velocity",
          "Convert velocity energy into pressure energy",
          "Store liquid",
          "Provide suction"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q6",
        "text": "31. A single-stage reciprocating compressor works on the principle of:",
        "options": [
          "Centrifugal force",
          "Reciprocating motion of piston",
          "Rotating blades",
          "Steam expansion"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q7",
        "text": "32. In a reciprocating compressor, air intake occurs during:",
        "options": [
          "Compression stroke",
          "Suction stroke",
          "Expansion stroke",
          "Exhaust stroke"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q8",
        "text": "33. In a single-stage reciprocating compressor, air is compressed:",
        "options": [
          "In two cylinders",
          "In one cylinder only",
          "In turbine blades",
          "In nozzle passages"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q9",
        "text": "34. In a reciprocating compressor, compressed air is delivered through the:",
        "options": [
          "Suction valve",
          "Delivery valve",
          "Impeller",
          "Diffuser"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q10",
        "text": "35. Flow from a centrifugal pump is generally:",
        "options": [
          "Pulsating",
          "Intermittent",
          "Continuous and steady",
          "Oscillatory"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q11",
        "text": "36. Flow from a reciprocating compressor is generally:",
        "options": [
          "Continuous",
          "Smooth",
          "Pulsating",
          "Constant velocity"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q12",
        "text": "37. Centrifugal pumps are best suited for:",
        "options": [
          "High head, low discharge",
          "Low head, high discharge",
          "Very high-pressure gases",
          "Compressing liquids"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q13",
        "text": "38. Reciprocating compressors are generally used for:",
        "options": [
          "Low pressure, high volume of gas",
          "Very high pressure, smaller volume of gas",
          "Steam compression",
          "Compressing liquids"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q14",
        "text": "39. The energy conversion in a centrifugal pump is:",
        "options": [
          "Pressure â†’ Kinetic energy",
          "Mechanical â†’ Kinetic â†’ Pressure energy",
          "Thermal â†’ Mechanical energy",
          "Kinetic â†’ Mechanical â†’ Heat energy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "energy",
          "pump"
        ]
      },
      {
        "id": "eme-u2-q15",
        "text": "40. The energy conversion in a reciprocating compressor is:",
        "options": [
          "Mechanical â†’ Pressure energy (of gas)",
          "Pressure â†’ Kinetic energy",
          "Heat â†’ Mechanical â†’ Electrical",
          "Nuclear â†’ Heat â†’ Mechanical"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "energy"
        ]
      },
      {
        "id": "eme-u2-q16",
        "text": "41. An impulse steam turbine works on the principle of:",
        "options": [
          "Reaction force of steam",
          "Impulse force of high-velocity steam jet",
          "Compression of steam",
          "Convection of steam"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q17",
        "text": "42. In an impulse turbine, steam pressure drop occurs in:",
        "options": [
          "Moving blades only",
          "Nozzles only",
          "Both moving and fixed blades",
          "Casing"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q18",
        "text": "43. The De Laval turbine is a:",
        "options": [
          "Single-stage impulse turbine",
          "Multi-stage impulse turbine",
          "Reaction turbine",
          "Gas turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q19",
        "text": "44. In reaction turbines, steam expands:",
        "options": [
          "Only in the nozzles",
          "Only in the moving blades",
          "In both fixed and moving blades",
          "In the casing only"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q20",
        "text": "45. The efficiency of reaction turbines compared to impulse turbines is generally:",
        "options": [
          "Lower",
          "Higher",
          "Equal",
          "Cannot be compared"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q21",
        "text": "46. Which of the following uses nozzles for velocity conversion?",
        "options": [
          "Impulse turbine",
          "Reaction turbine",
          "Both impulse and reaction turbines",
          "Gas turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q22",
        "text": "47. Steam turbines convert:",
        "options": [
          "Heat energy â†’ Mechanical energy",
          "Mechanical energy â†’ Electrical energy",
          "Thermal energy â†’ Electrical energy directly",
          "Kinetic energy â†’ Heat energy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q23",
        "text": "48. In impulse turbines, the blades experience:",
        "options": [
          "Pressure force only",
          "Reaction force only",
          "Impulse force due to momentum change",
          "Both impulse and reaction forces"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q24",
        "text": "49. The Pelton wheel is a:",
        "options": [
          "Impulse turbine",
          "Reaction turbine",
          "Mixed flow turbine",
          "Axial flow turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2"
        ]
      },
      {
        "id": "eme-u2-q25",
        "text": "50. Pelton turbines are suitable for:",
        "options": [
          "High head, low flow",
          "Low head, high flow",
          "Medium head, medium flow",
          "Axial flow only"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q26",
        "text": "51. In a Pelton wheel, water jet strikes the:",
        "options": [
          "Runner vanes",
          "Propeller blades",
          "Buckets",
          "Axial blades"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "eme-u2-q27",
        "text": "52. The Francis turbine is a:",
        "options": [
          "Impulse turbine",
          "Axial flow reaction turbine",
          "Radial flow impulse turbine",
          "Mixed flow reaction turbine"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q28",
        "text": "53. Francis turbines are suitable for:",
        "options": [
          "Very high heads",
          "Medium heads",
          "Very low heads",
          "All ranges of heads"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q29",
        "text": "54. The Kaplan turbine is a:",
        "options": [
          "Impulse turbine",
          "Mixed flow reaction turbine",
          "Axial flow reaction turbine",
          "Radial flow impulse turbine"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q30",
        "text": "55. Kaplan turbines are best suited for:",
        "options": [
          "High head, low discharge",
          "Medium head, medium discharge",
          "Low head, high discharge",
          "High-pressure steam"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q31",
        "text": "56. The blades of Kaplan turbines are:",
        "options": [
          "Fixed",
          "Adjustable (pitch controlled)",
          "Bucket-shaped",
          "Radial only"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q32",
        "text": "57. Which turbine has the widest application in hydropower plants?",
        "options": [
          "Pelton wheel",
          "Francis turbine",
          "Kaplan turbine",
          "De Laval turbine"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q33",
        "text": "58. In Pelton turbines, the energy available at inlet is:",
        "options": [
          "Pressure energy only",
          "Kinetic energy only",
          "Both pressure and kinetic energy",
          "Thermal energy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "energy",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q34",
        "text": "59. In an open cycle gas turbine, the working fluid is:",
        "options": [
          "Recirculated",
          "Reused after cooling",
          "Used once and exhausted",
          "A liquid"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q35",
        "text": "60. In a closed cycle gas turbine, the working fluid:",
        "options": [
          "Is replaced every cycle",
          "Is cooled and recirculated",
          "Is compressed once only",
          "Is discarded into atmosphere"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q36",
        "text": "61. The main advantage of closed cycle gas turbines is:",
        "options": [
          "Low efficiency",
          "High fuel cost",
          "Cleaner operation and higher efficiency",
          "More exhaust losses"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q37",
        "text": "62. The working fluid in gas turbines is usually:",
        "options": [
          "Water",
          "Air or gas",
          "Steam",
          "Oil"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q38",
        "text": "63. In open cycle gas turbines, heat addition occurs in:",
        "options": [
          "Heat exchanger",
          "Boiler",
          "Combustion chamber",
          "Cooling tower"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q39",
        "text": "64. In closed cycle gas turbines, heat addition is through:",
        "options": [
          "Combustion chamber",
          "External heat exchanger",
          "Direct burning",
          "Steam boiler"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      },
      {
        "id": "eme-u2-q40",
        "text": "65. The main disadvantage of an open cycle gas turbine is:",
        "options": [
          "Low exhaust losses",
          "High maintenance cost",
          "High exhaust losses and lower efficiency",
          "High capital cost"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 2",
        "tags": [
          "eme",
          "unit-2",
          "turbine"
        ]
      }
    ]
  },
  {
    "id": "eme-u3",
    "name": "Unit 3 - IC Engines, Refrigeration & EV Basics",
    "title": "Unit 3 - IC Engines, Refrigeration & EV Basics",
    "subject": "EME",
    "category": "Elements of Mechanical Engineering",
    "unit": 3,
    "cycle": "physics",
    "description": "EME practice quiz for Unit 3. Total 28 questions.",
    "difficulty": "medium",
    "tags": [
      "eme",
      "physics",
      "unit-3"
    ],
    "version": "1.0.0",
    "questionsCount": 28,
    "questions": [
      {
        "id": "eme-u3-q1",
        "text": "1. The ratio of brake power to indicated power is called",
        "options": [
          "Indicated thermal efficiency",
          "Relative efficiency",
          "Mechanical efficiency",
          "Volumetric efficiency"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q2",
        "text": "2. Which of the following medium is compressed in a diesel engine cylinder?",
        "options": [
          "Air alone",
          "Air and fuel",
          "Air and lubrication oil",
          "Fuel alone"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q3",
        "text": "3. In a vapor compression cycle, where do we find the lowest temperature?",
        "options": [
          "Evaporator",
          "Condenser",
          "Expansion Valve",
          "Compressor"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q4",
        "text": "4. What does a Vapor Compression refrigerator use in the form of a refrigerant?",
        "options": [
          "Aqua ammonia",
          "Freon",
          "Ammonia",
          "Water"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q5",
        "text": "5. The function of flywheel is to,",
        "options": [
          "Reduce efficiency of engine",
          "Store and release energy during work cycle",
          "Regulate the speed",
          "Increase weight of the engine"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q6",
        "text": "6. Electric vehicles are attracting the world of mobility due to the reason,",
        "options": [
          "Increased pollution by conventional vehicles",
          "Increasing cost of fossil fuel",
          "Easy to drive",
          "Light weight"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q7",
        "text": "7. In a vapor compression type of refrigeration, the highest temperature during the cycle occurs after,",
        "options": [
          "Compression",
          "Condensation",
          "Evaporation",
          "Expansion"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u3-q8",
        "text": "8. Low specific volume of vapor is a desirable property of a refrigerant.",
        "options": [
          "True",
          "False",
          "Partially correct",
          "Depends on cooling capacity"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q9",
        "text": "9. The expansion device in any refrigeration system is connected between",
        "options": [
          "Evaporator and Condensor",
          "Evaporator and Compressor",
          "Compressor and Condensor",
          "Evaporator and Absorber"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u3-q10",
        "text": "10. The refrigerant for a refrigerator should have",
        "options": [
          "High sensible heat",
          "High total heat",
          "Low latent heat",
          "High latent heat"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q11",
        "text": "11. In a four stroke engine, the working cycle is completed in.......",
        "options": [
          "One revolution of the crankshaft",
          "Two revolution of the crankshaft",
          "Three revolution of the crankshaft",
          "Four revolution of the crankshaft"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q12",
        "text": "12. Which of the following medium is compressed in a Diesel engine cylinder?",
        "options": [
          "Air alone",
          "Fuel alone",
          "Air and Fuel",
          "Air and lub oil"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q13",
        "text": "13. The mean piston speed of a diesel engine running at 1500rpm. The engine has a 100mm bore and L/d ratio is 1.5.",
        "options": [
          "450 m/s",
          "7.5 m/s",
          "9.5 m/s",
          "350 m/s"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q14",
        "text": "14. A 42.5 kW petrol engine has a mechanical efficiency of 85%. What is the frictional power of the engine?",
        "options": [
          "7.5 kW",
          "9.5 kW",
          "12 kW",
          "50 kW"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q15",
        "text": "15. Function of a flywheel in an engine isâ€¦",
        "options": [
          "Restores the energy to the piston",
          "Acts as balancing wheel",
          "Converts reciprocating motion of piston in to rotation of crankshaft",
          "None of above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q16",
        "text": "16. One Tonne of refrigeration is equal to",
        "options": [
          "210 kJ/minute",
          "210 MJ/minute",
          "410 kJ/minute",
          "420 kJ/minute"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u3-q17",
        "text": "17. In 4 stroke I.C engine, one cycle is equal to",
        "options": [
          "1 revolution",
          "2 revolutions",
          "2 strokes",
          "360 degrees"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q18",
        "text": "18. Which of the following is not an ideal property of a refrigerant",
        "options": [
          "It must have low boiling point",
          "It must have a very low freezing point",
          "It must be odourless",
          "It must be toxic"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q19",
        "text": "19. Possibility of Auto ignition in Diesel engine is because of",
        "options": [
          "High compression ratio",
          "Low speed",
          "Heavy fly wheel",
          "Low compression ratio"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q20",
        "text": "20. In an I C engine, the load on brake drum is 100kg, spring balance reading is 5kg, diameter of the brake drum is 1.5m, and diameter of the rope 10mm, then the torque on the brake drum is",
        "options": [
          "0.7 kNm",
          "0.07 kNm",
          "70 kNm",
          "70 Nm"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q21",
        "text": "21. What is the primary function of an internal combustion engine (IC engine)?",
        "options": [
          "Generate electricity",
          "Convert heat energy into mechanical work",
          "Purify air",
          "Extract minerals"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q22",
        "text": "22. In a petrol engine, the fuel-air mixture supplied to the engine cylinder is ignited with a",
        "options": [
          "Fuel pump",
          "Fuel injector",
          "Spark plug",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q23",
        "text": "23. In a 4-stroke diesel engine, how is ignition initiated to start the combustion process?",
        "options": [
          "Spark ignition",
          "Compression ignition",
          "Fuel injection",
          "External ignition source"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "eme-u3-q24",
        "text": "24. In an electric vehicle (EV), the primary source of power for propulsion is:",
        "options": [
          "Gasoline",
          "Diesel",
          "Electricity",
          "Natural gas"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q25",
        "text": "25. What is the main differentiator between a hybrid vehicle and a fully electric vehicle?",
        "options": [
          "Battery capacity",
          "Engine power",
          "Fuel type",
          "The presence of an internal combustion engine"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q26",
        "text": "26. Heat is absorbed by refrigerant during a refrigeration cycle in a",
        "options": [
          "Compressor",
          "Condenser",
          "Expansion valve",
          "Evaporator"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u3-q27",
        "text": "27. Which of the following refrigerant is the most commonly used in air conditioner?",
        "options": [
          "Ammonia",
          "Methyl chloride",
          "Freon-22",
          "Sulphur dioxide"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      },
      {
        "id": "eme-u3-q28",
        "text": "28. The lowest temperature in vapour compression cycle occurs after",
        "options": [
          "Compressor",
          "Throttle valve",
          "Evaporator",
          "Condenser"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 3",
        "tags": [
          "eme",
          "unit-3"
        ]
      }
    ]
  },
  {
    "id": "eme-u4",
    "name": "Unit 4 - Gears, Welding, Drives & Workshop Practices",
    "title": "Unit 4 - Gears, Welding, Drives & Workshop Practices",
    "subject": "EME",
    "category": "Elements of Mechanical Engineering",
    "unit": 4,
    "cycle": "physics",
    "description": "EME practice quiz for Unit 4. Total 25 questions.",
    "difficulty": "medium",
    "tags": [
      "eme",
      "physics",
      "unit-4"
    ],
    "version": "1.0.0",
    "questionsCount": 25,
    "questions": [
      {
        "id": "eme-u4-q1",
        "text": "29. Worm gear is used, when two shafts are at",
        "options": [
          "Right angles to each other",
          "Some distance apart",
          "Radial direction",
          "45 cm apart"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q2",
        "text": "30. Electronic components are joined by which of the following methods?",
        "options": [
          "Spot Welding",
          "Seam Welding",
          "Soldering",
          "Brazing"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q3",
        "text": "31. Which joint formed by the following processes is the strongest?",
        "options": [
          "Brazing",
          "Soldering",
          "Gluing",
          "Welding"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q4",
        "text": "32. To obtain a higher torque, driven gear size should be,",
        "options": [
          "Smaller than driver",
          "Larger than driver",
          "Same as driver",
          "Do not depend on gear size"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q5",
        "text": "33. Which of the following is a type of fusion welding?",
        "options": [
          "Ultrasonic welding",
          "Carbon arc welding",
          "Forge welding",
          "Resistance welding"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q6",
        "text": "34. The main purpose of flux in soldering is to",
        "options": [
          "Keep the metal surface clean and oxide free",
          "Reduce melting point",
          "Ensure proper texture",
          "Reduce temperature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q7",
        "text": "35. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane,",
        "options": [
          "Spur",
          "Double helical",
          "Helical",
          "Bevel"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q8",
        "text": "36. Type of oxy-acetylene flame which has highest temperature,",
        "options": [
          "Carburizing",
          "Oxidizing",
          "Neutral",
          "Lower-neutral"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q9",
        "text": "37. Soldering is having proportionate composition of,",
        "options": [
          "Lead and Copper",
          "Zinc and Tin",
          "Tin and Lead",
          "Zinc and Copper"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q10",
        "text": "38. The teeth on the spur gears with respect to axes of gears are",
        "options": [
          "Parallel",
          "Perpendicular",
          "Inclined",
          "Intersecting"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q11",
        "text": "39. The rectilinear motion is converted to circular motion by",
        "options": [
          "Spur gear",
          "Helical gear",
          "Bevel gear",
          "Rack and pinion"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q12",
        "text": "40. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane,",
        "options": [
          "Spur",
          "Double",
          "Helical",
          "Bevel"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q13",
        "text": "41. Solder is an alloy of,",
        "options": [
          "Lead and Copper",
          "Zinc and Tin",
          "Tin and Lead",
          "Zinc and Copper"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q14",
        "text": "42. Oxy-acetylene flame having more acetylene is called",
        "options": [
          "Carburizing",
          "Oxidizing",
          "Neutral",
          "Lower-neutral"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q15",
        "text": "43. In crossed belt drive the driver and driven pulley always rotates in",
        "options": [
          "Same direction",
          "Opposite direction",
          "Any direction",
          "None of above"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q16",
        "text": "44. -------------- gears are used to transmit the power between two shafts having parallel axes",
        "options": [
          "Spur",
          "Rack and pinion",
          "Worm and worm wheel",
          "Helical"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q17",
        "text": "45. Non consumable electrode is used in",
        "options": [
          "MIG",
          "TIG",
          "Arc welding",
          "Gas welding"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4",
          "electrode"
        ]
      },
      {
        "id": "eme-u4-q18",
        "text": "46. Which of the following flame is used for cutting in gas welding",
        "options": [
          "Oxidizing flame",
          "Carburizing flame",
          "Neutral flame",
          "None of the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q19",
        "text": "47. Which type of gear drive is characterized by parallel, co-planar shafts and has teeth that are cut straight across the gear's face?",
        "options": [
          "Spur gear drive",
          "Helical gear drive",
          "Bevel gear drive",
          "Worm gear drive"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q20",
        "text": "48. In a simple gear train, if the driver gear has 20 teeth and the driven gear has 40 teeth, what is the velocity ratio of the gear train?",
        "options": [
          "0.5",
          "2",
          "1",
          "40"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q21",
        "text": "49. V-belt drives are most suitable for applications requiring:",
        "options": [
          "High-speed transmission",
          "High power transmission",
          "Minimal slipping",
          "Noise reduction"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q22",
        "text": "50. In a flat belt drive, if the center distance between the pulleys is 2 meters and the diameter of the larger pulley is 1 meter, what is the length of the belt needed for the drive?",
        "options": [
          "2 meters",
          "4 meters",
          "5 meters",
          "6 meters"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q23",
        "text": "51. Which type of gas welding flame is typically used for cutting steel?",
        "options": [
          "Neutral flame",
          "Carburizing flame",
          "Oxidizing flame",
          "Reducing flame"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q24",
        "text": "52. The intermediate cone is observed in",
        "options": [
          "Reducing flame",
          "Neutral flame",
          "Oxidizing flame",
          "All the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      },
      {
        "id": "eme-u4-q25",
        "text": "53. The melting temperature of soft solder is between",
        "options": [
          "150Â°C to 350Â°C",
          "250Â°C to 450Â°C",
          "0Â°C to 50Â°C",
          "350Â°C to 550Â°C"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 4",
        "tags": [
          "eme",
          "unit-4"
        ]
      }
    ]
  },
  {
    "id": "eme-u5",
    "name": "All EME Units - Combined Questions",
    "title": "All EME Units - Combined Questions",
    "subject": "EME",
    "category": "Elements of Mechanical Engineering",
    "unit": [
      1,
      2,
      3,
      4,
      5
    ],
    "cycle": "physics",
    "description": "EME practice quiz for Unit 1, 2, 3, 4, 5. Total 137 questions.",
    "difficulty": "medium",
    "tags": [
      "eme",
      "physics",
      "unit-1",
      "unit-2",
      "unit-3",
      "unit-4",
      "unit-5"
    ],
    "version": "1.0.0",
    "questionsCount": 137,
    "questions": [
      {
        "id": "eme-u5-q1",
        "text": "1. The slope of the stress-strain curve in the elastic deformation region is",
        "options": [
          "Elastic modulus",
          "Plastic modulus",
          "Poissonâ€™s ratio",
          "Bulk modulus"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q2",
        "text": "2. In hydroelectric power plant",
        "options": [
          "Kinetic energy is transferred to potential",
          "Potential energy is transferred to kinetic",
          "Solar energy is transferred to wind energy",
          "Wind energy is transferred to solar energy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q3",
        "text": "3. Trapped heat inside the earth is known as",
        "options": [
          "Heat energy",
          "Kinetic energy",
          "Geothermal energy",
          "Thermal energy"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q4",
        "text": "4. The heating of dry and saturated steam above saturation temperature is known as",
        "options": [
          "Enthalpy",
          "Superheating",
          "Super saturation",
          "Latent heat"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q5",
        "text": "5. The function of surge tank is to",
        "options": [
          "Supply water at constant pressure",
          "Produce surge in the pipeline",
          "Relieve water hammer pressures in the penstock pipe",
          "Control the water flow through the turbine"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q6",
        "text": "6. The property which permits a material to be drawn out longitudinally under tensile force is",
        "options": [
          "Ductility",
          "Elasticity",
          "Malleability",
          "Plasticity"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q7",
        "text": "7. In liquids and gases, heat transmission is primarily caused by",
        "options": [
          "Conduction",
          "Radiation",
          "Conduction as well as convection",
          "Convection"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q8",
        "text": "8. The form of steam which contains highest amount of energy is",
        "options": [
          "Wet steam",
          "Saturated steam",
          "Dry steam",
          "Superheated steam"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy"
        ]
      },
      {
        "id": "eme-u5-q9",
        "text": "9. The part of the thermal power plant in which steam formation takes place is",
        "options": [
          "Cooling tower",
          "Pulverizer",
          "Boiler",
          "Feed pump"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q10",
        "text": "10. Ability of the material to be deformed into thin sheets / plates is called as",
        "options": [
          "Resilience",
          "Elasticity",
          "Ductility",
          "Malleability"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q11",
        "text": "11. The mode of heat transfer that is generally observed in liquid medium is",
        "options": [
          "Conduction",
          "Convection",
          "Radiation",
          "Both radiation conduction"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q12",
        "text": "12. The boiling point of water with increase of pressure",
        "options": [
          "Decreases",
          "Increases",
          "Remains same",
          "None of above"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "water"
        ]
      },
      {
        "id": "eme-u5-q13",
        "text": "13. Poissonâ€™s ratio is",
        "options": [
          "Lateral strain / Longitudinal strain",
          "Lateral stress / Longitudinal strain",
          "Lateral strain / Longitudinal stress",
          "Lateral stress / Longitudinal stress"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q14",
        "text": "14. Modulus of elasticity is",
        "options": [
          "Direct stress to direct strain",
          "Shear stress to shear strain",
          "Lateral strain / Longitudinal stress",
          "Lateral stress / Longitudinal stress"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q15",
        "text": "15. Surge tanks are found in",
        "options": [
          "Hydroelectric power plant",
          "Nuclear power plant",
          "Thermal power plant",
          "Solar power plants"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q16",
        "text": "16. Coal is used as one of the fuel in",
        "options": [
          "Hydroelectric power plant",
          "Nuclear power plant",
          "Thermal power plant",
          "Solar power plants"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q17",
        "text": "17. _______ is not a conventional source of energy",
        "options": [
          "Coal",
          "Petrol",
          "Flowing water",
          "Solar"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy"
        ]
      },
      {
        "id": "eme-u5-q18",
        "text": "18. The periodic rise and fall of sea level is used to extract",
        "options": [
          "Sea wave energy",
          "Geothermal",
          "Oceanic thermal energy",
          "Tidal energy"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q19",
        "text": "19. What is the primary purpose of studying the mechanical properties of materials?",
        "options": [
          "To understand the chemical composition",
          "To predict material strength",
          "To analyze electrical properties",
          "To explore magnetic behavior"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q20",
        "text": "20. Which term is used to describe the internal resistance of a material to deformation?",
        "options": [
          "Stress",
          "Strain",
          "Elasticity",
          "Modulus"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q21",
        "text": "21. Which mode of heat transfer occurs through movement of fluid?",
        "options": [
          "Conduction",
          "Convection",
          "Radiation",
          "Insulation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q22",
        "text": "22. What application is associated with steam formed in power plants?",
        "options": [
          "Cooking food",
          "Generating electricity",
          "Fueling cars",
          "Air conditioning"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q23",
        "text": "23. Which point on the stress strain curve occurs after the proportionality limit?",
        "options": [
          "Upper yield point",
          "Lower yield point",
          "Elastic limit",
          "Ultimate point"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q24",
        "text": "24. Where is the necking region?",
        "options": [
          "Between lower and upper yield point",
          "Between plastic and elastic limit",
          "Between ultimate point and initial point",
          "Between ultimate point and rupture"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q25",
        "text": "25. Periodic rise and fall of sea level is used to extract",
        "options": [
          "Sea wave energy",
          "Oceanic thermal energy",
          "Tidal energy",
          "Geothermal"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q26",
        "text": "26. The energy stored in the earthâ€™s crust is called",
        "options": [
          "Oceanic thermal energy",
          "Biomass energy",
          "Geo-thermal energy",
          "Potential energy"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy"
        ]
      },
      {
        "id": "eme-u5-q27",
        "text": "27. Centrifugal pumps are used to transport",
        "options": [
          "Pressure",
          "Speed",
          "Power",
          "Fluid"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "pump"
        ]
      },
      {
        "id": "eme-u5-q28",
        "text": "28. A reciprocating compressor works on the principle of",
        "options": [
          "Conversion of pressure energy into kinetic energy",
          "Conversion of kinetic energy into pressure energy",
          "Centripetal action",
          "Generating pressure directly"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q29",
        "text": "29. In an impulse steam turbine",
        "options": [
          "Steam expands in nozzles only",
          "Steam expands in fixed and moving blades",
          "Steam expands in moving blades only",
          "Pressure remains constant"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q30",
        "text": "30. A pipe conveying water from dam to turbine is called",
        "options": [
          "Penstock",
          "Tailstock",
          "Runner",
          "Stator"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine",
          "water"
        ]
      },
      {
        "id": "eme-u5-q31",
        "text": "31. Kaplan turbine is",
        "options": [
          "Axial flow turbine",
          "Inward flow turbine",
          "Tangential flow turbine",
          "Mixed flow turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q32",
        "text": "32. Centrifugal pumps transport fluids by converting",
        "options": [
          "Kinetic energy to hydrodynamic energy",
          "Hydrodynamic energy to kinetic energy",
          "Mechanical energy to kinetic energy",
          "Mechanical energy to hydrodynamic energy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "pump"
        ]
      },
      {
        "id": "eme-u5-q33",
        "text": "33. Function of an air compressor is to",
        "options": [
          "Discharge high pressure water",
          "Suction of fuel in engines",
          "Pressurize air and deliver",
          "Compress the oil"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q34",
        "text": "34. The energy of water entering the reaction turbine is",
        "options": [
          "Fully kinetic energy",
          "Fully pressure energy",
          "Partly pressure and partly kinetic energy",
          "Unpredictable"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy",
          "turbine",
          "water"
        ]
      },
      {
        "id": "eme-u5-q35",
        "text": "35. An example of impulse turbine is",
        "options": [
          "Pelton wheel turbine",
          "Kaplan turbine",
          "Francis turbine",
          "Parsons turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q36",
        "text": "36. An example of a positive displacement pump is",
        "options": [
          "Centrifugal pump",
          "Propeller pump",
          "Reciprocating pump",
          "Hydrodynamic pump"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "pump"
        ]
      },
      {
        "id": "eme-u5-q37",
        "text": "37. Turbine where pressure energy is converted into kinetic energy using a nozzle is",
        "options": [
          "Impulse turbine",
          "Reaction turbine",
          "Francis turbine",
          "Kaplan turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q38",
        "text": "38. Kaplan turbine is a",
        "options": [
          "Axial flow reaction turbine",
          "Axial flow impulse turbine",
          "Radial flow impulse turbine",
          "Mixed flow impulse turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q39",
        "text": "39. Pelton turbine is suitable for",
        "options": [
          "High head and low discharge",
          "High head and high discharge",
          "Low head and high discharge",
          "Low head and low discharge"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q40",
        "text": "40. Pump is a device which",
        "options": [
          "Converts mechanical energy into hydraulic",
          "Converts electrical energy into hydraulic",
          "Converts hydraulic energy into mechanical",
          "Converts hydraulic energy into electrical"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "pump"
        ]
      },
      {
        "id": "eme-u5-q41",
        "text": "41. Function of nozzle in impulse steam turbine",
        "options": [
          "Reduce steam pressure and increase velocity",
          "Reduce steam velocity and increase pressure",
          "Compress the steam",
          "To maintain constant steam pressure"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q42",
        "text": "42. Device which delivers pressurized or high velocity fluid is required.",
        "options": [
          "Turbines",
          "IC engines",
          "Compressor",
          "Pumps"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q43",
        "text": "43. Prime mover in which the heat energy of the steam is transformed into mechanical energy",
        "options": [
          "Steam turbine",
          "IC engine",
          "Gas turbine",
          "Water turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy"
        ]
      },
      {
        "id": "eme-u5-q44",
        "text": "44. The output of the nozzle is",
        "options": [
          "Low pressure and high velocity steam",
          "Low pressure and low velocity steam",
          "High pressure and high velocity steam",
          "Very high pressure and high velocity steam"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q45",
        "text": "45. In reaction steam turbine, pressure",
        "options": [
          "Decreases over all the blades",
          "Decreases over moving blades",
          "Decreases over fixed blades",
          "Increases over all the blades"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q46",
        "text": "46. Which device is primarily designed to increase the pressure of a fluid in a hydraulic system?",
        "options": [
          "Pump",
          "Compressor",
          "Turbine",
          "Heat exchanger"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q47",
        "text": "47. What is the primary working principle of a centrifugal pump?",
        "options": [
          "Positive displacement",
          "Reciprocating motion",
          "Imparting velocity to the fluid",
          "Rotational motion"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "pump"
        ]
      },
      {
        "id": "eme-u5-q48",
        "text": "48. De Laval turbine is an example of which type of steam turbines?",
        "options": [
          "Impulse turbines",
          "Reaction turbines",
          "Water turbines",
          "Gas turbines"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q49",
        "text": "49. Which type of water turbine operates with a high head of water and directs the water onto buckets to generate power?",
        "options": [
          "Pelton wheel",
          "Kaplan turbine",
          "Francis turbine",
          "Impulse turbine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine",
          "water"
        ]
      },
      {
        "id": "eme-u5-q50",
        "text": "50. In a gas turbine, which type of cycle is used where air is compressed and mixed with fuel before ignition?",
        "options": [
          "Open cycle",
          "Closed cycle",
          "Rankine cycle",
          "Otto cycle"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "turbine"
        ]
      },
      {
        "id": "eme-u5-q51",
        "text": "51. The foot valve in centrifugal pump is for",
        "options": [
          "Blocking the impurities",
          "Priming",
          "To increase the temperature",
          "To increase pressure"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "pump"
        ]
      },
      {
        "id": "eme-u5-q52",
        "text": "52. Prime mover in which the heat energy of the steam is transformed into mechanical energy",
        "options": [
          "Water turbine",
          "IC engine",
          "Gas turbine",
          "Steam turbine"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "energy"
        ]
      },
      {
        "id": "eme-u5-q53",
        "text": "53. The ratio of brake power to indicated power is called",
        "options": [
          "Indicated thermal efficiency",
          "Relative efficiency",
          "Mechanical efficiency",
          "Volumetric efficiency"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q54",
        "text": "54. Which of the following medium is compressed in a diesel engine cylinder?",
        "options": [
          "Air alone",
          "Air and fuel",
          "Air and lubrication oil",
          "Fuel alone"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q55",
        "text": "55. In a vapor compression cycle, where do we find the lowest temperature?",
        "options": [
          "Evaporator",
          "Condenser",
          "Expansion valve",
          "Compressor"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q56",
        "text": "56. What does a Vapor Compression refrigerator use in the form of a refrigerant?",
        "options": [
          "Aqua ammonia",
          "Freon",
          "Ammonia",
          "Water"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q57",
        "text": "57. The function of flywheel is to",
        "options": [
          "Reduce efficiency of engine",
          "Store and release energy during work cycle",
          "Regulate the speed",
          "Increase weight of the engine"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q58",
        "text": "58. Electric vehicles are attracting the world of mobility due to the reason",
        "options": [
          "Increased pollution by conventional vehicles",
          "Increasing cost of fossil fuel",
          "Easy to drive",
          "Light weight"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q59",
        "text": "59. In a vapor compression type of refrigeration, the highest temperature during the cycle occurs after",
        "options": [
          "Compression",
          "Condensation",
          "Evaporation",
          "Expansion"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u5-q60",
        "text": "60. Low specific volume of vapor is a desirable property of a refrigerant.",
        "options": [
          "True",
          "False",
          "Partially correct",
          "Depends on cooling capacity"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q61",
        "text": "61. Electric vehicles are attracting the world of mobility due to the reason",
        "options": [
          "Increased pollution by conventional vehicles",
          "Increasing cost of fossil fuel",
          "Easy to drive",
          "Light weight"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q62",
        "text": "62. The expansion device in any refrigeration system is connected between",
        "options": [
          "Evaporator and Condenser",
          "Evaporator and Compressor",
          "Compressor and Condenser",
          "Evaporator and Absorber"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u5-q63",
        "text": "63. The refrigerant for a refrigerator should have",
        "options": [
          "High sensible heat",
          "High total heat",
          "Low latent heat",
          "High latent heat"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q64",
        "text": "64. How does a room air conditioner remove heat from the indoor air?",
        "options": [
          "By heating the air",
          "By compressing the air",
          "By evaporating a refrigerant",
          "By blowing cool outdoor air into the room"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q65",
        "text": "65. In a four stroke engine, the working cycle is completed in",
        "options": [
          "One revolution of the crankshaft",
          "Two revolutions of the crankshaft",
          "Three revolutions of the crankshaft",
          "Four revolutions of the crankshaft"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q66",
        "text": "66. Which of the following medium is compressed in a Diesel engine cylinder?",
        "options": [
          "Air alone",
          "Fuel alone",
          "Air and Fuel",
          "Air and lub oil"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q67",
        "text": "67. The mean piston speed of a diesel engine running at 1500 rpm is? The engine has a 100mm bore and L/d ratio is 1.5.",
        "options": [
          "450 m/s",
          "7.5 m/s",
          "9.5 m/s",
          "350 m/s"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q68",
        "text": "68. A 42.5 kW petrol engine has a mechanical efficiency of 85%. What is the frictional power?",
        "options": [
          "7.5 kW",
          "9.5 kW",
          "12 kW",
          "50 kW"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q69",
        "text": "69. Function of a flywheel in an engine is",
        "options": [
          "Restores the energy to the piston",
          "Acts as balancing wheel",
          "Converts reciprocating motion to rotation of crankshaft",
          "None of above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q70",
        "text": "70. One Tonne of refrigeration is equal to",
        "options": [
          "210 kJ/minute",
          "210 MJ/minute",
          "410 kJ/minute",
          "420 kJ/minute"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u5-q71",
        "text": "71. In 4 stroke I.C engine, one cycle is equal to",
        "options": [
          "1 revolution",
          "2 revolutions",
          "2 strokes",
          "360 degrees"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q72",
        "text": "72. Which of the following is not an ideal property of a refrigerant?",
        "options": [
          "Low boiling point",
          "Very low freezing point",
          "Odourless",
          "Toxic"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q73",
        "text": "73. Possibility of auto ignition in diesel engine is because of",
        "options": [
          "High compression ratio",
          "Low speed",
          "Heavy fly wheel",
          "Low compression ratio"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q74",
        "text": "74. In an I C engine, the load on brake drum is 100kg, spring balance reading is 5kg, diameter of the brake drum is 1.5m, and diameter of the rope 10mm, then the torque on the brake drum is",
        "options": [
          "0.7 kNm",
          "0.07 kNm",
          "70 kNm",
          "70 Nm"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q75",
        "text": "75. What is the primary function of an internal combustion engine?",
        "options": [
          "Generate electricity",
          "Convert heat energy into mechanical work",
          "Purify air",
          "Extract minerals"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q76",
        "text": "76. In a petrol engine, ignition is initiated by",
        "options": [
          "Fuel pump",
          "Fuel injector",
          "Spark plug",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q77",
        "text": "77. In a 4-stroke diesel engine, how is ignition initiated?",
        "options": [
          "Spark ignition",
          "Compression ignition",
          "Fuel injection",
          "External ignition source"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q78",
        "text": "78. In an electric vehicle (EV), the primary source of power is",
        "options": [
          "Gasoline",
          "Diesel",
          "Electricity",
          "Natural gas"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q79",
        "text": "79. Main differentiator between hybrid and fully electric vehicle is",
        "options": [
          "Battery capacity",
          "Engine power",
          "Fuel type",
          "Presence of IC engine"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q80",
        "text": "80. Heat is absorbed by refrigerant during refrigeration in",
        "options": [
          "Compressor",
          "Condenser",
          "Expansion valve",
          "Evaporator"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "refrigeration"
        ]
      },
      {
        "id": "eme-u5-q81",
        "text": "81. Most commonly used refrigerant in air conditioner is",
        "options": [
          "Ammonia",
          "Methyl chloride",
          "Freon-22",
          "Sulphur dioxide"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q82",
        "text": "82. The lowest temperature in vapour compression cycle occurs in",
        "options": [
          "Compressor",
          "Throttle valve",
          "Evaporator",
          "Condenser"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q83",
        "text": "83. Worm gear is used, when two shafts are at",
        "options": [
          "Right angles to each other",
          "Some distance apart",
          "Radial direction",
          "45 cm apart"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q84",
        "text": "84. Helical gear is used for transmitting the power between two",
        "options": [
          "Parallel shafts",
          "Inclined shafts",
          "Shafts located at long distance",
          "Shafts at 90Â°"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q85",
        "text": "85. Electronic components are joined by which of the following methods?",
        "options": [
          "Spot Welding",
          "Seam Welding",
          "Soldering",
          "Brazing"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q86",
        "text": "86. Which joint formed by the following processes is the strongest?",
        "options": [
          "Brazing",
          "Soldering",
          "Gluing",
          "Welding"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q87",
        "text": "87. The difference between the space width and tooth thickness along the pitch circle is",
        "options": [
          "Backlash",
          "Fillet",
          "Face width",
          "Flank"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q88",
        "text": "88. To obtain a higher torque, driven gear size should be",
        "options": [
          "Smaller than driver",
          "Larger than driver",
          "Same as driver",
          "Do not depend on gear size"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q89",
        "text": "89. Which of the following is a type of fusion welding",
        "options": [
          "Ultrasonic welding",
          "Carbon arc welding",
          "Forge welding",
          "Resistance welding"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q90",
        "text": "90. The main purpose of flux in soldering is to",
        "options": [
          "Keep the metal surface clean and oxide free",
          "Reduce melting point",
          "Ensure proper texture",
          "Reduce temperature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q91",
        "text": "91. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane",
        "options": [
          "Spur",
          "Double helical",
          "Helical",
          "Bevel"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q92",
        "text": "92. To obtain a higher torque, driven gear size should be",
        "options": [
          "Smaller than driver",
          "Larger than driver",
          "Same as driver",
          "Do not depend on gear size"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q93",
        "text": "93. Type of oxy-acetylene flame which has highest temperature",
        "options": [
          "Carburizing",
          "Oxidizing",
          "Neutral",
          "Lower-neutral"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q94",
        "text": "94. Soldering is having proportionate composition of",
        "options": [
          "Lead and Copper",
          "Zinc and Tin",
          "Tin and Lead",
          "Zinc and Copper"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q95",
        "text": "95. The teeth on the spur gears with respect to axes of gears are",
        "options": [
          "Parallel",
          "Perpendicular",
          "Inclined",
          "Intersecting"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q96",
        "text": "96. The rectilinear motion is converted to circular motion by",
        "options": [
          "Spur gear",
          "Helical gear",
          "Bevel gear",
          "Rack and pinion"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q97",
        "text": "97. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane",
        "options": [
          "Spur",
          "Double",
          "Helical",
          "Bevel"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q98",
        "text": "98. Solder is an alloy of",
        "options": [
          "Lead and Copper",
          "Zinc and Tin",
          "Tin and Lead",
          "Zinc and Copper"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q99",
        "text": "99. Oxy-acetylene flame having more acetylene is called",
        "options": [
          "Carburizing",
          "Oxidizing",
          "Neutral",
          "Lower-neutral"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q100",
        "text": "100. In cross belt drive the driver and driven pulley always rotates in",
        "options": [
          "Same direction",
          "Opposite direction",
          "Any direction",
          "None of above"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q101",
        "text": "101. Gears are used to transmit the power between two shafts having parallel axes",
        "options": [
          "Spur",
          "Rack and pinion",
          "Worm and worm wheel",
          "Helical"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q102",
        "text": "102. In a belt drive system, when the speed of the belt increases",
        "options": [
          "Coefficient of friction increases",
          "Coefficient of friction decreases",
          "Power transmitted increases",
          "Power transmitted decreases"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q103",
        "text": "103. Non consumable electrode is used in",
        "options": [
          "MIG",
          "TIG",
          "Arc welding",
          "Gas welding"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "electrode"
        ]
      },
      {
        "id": "eme-u5-q104",
        "text": "104. Which of the following flame is used for cutting in gas welding",
        "options": [
          "Oxidizing flame",
          "Carburizing flame",
          "Neutral flame",
          "None of the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q105",
        "text": "105. Which type of gear drive is characterized by parallel, co-planar shafts and straight teeth?",
        "options": [
          "Spur gear drive",
          "Helical gear drive",
          "Bevel gear drive",
          "Worm gear drive"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q106",
        "text": "106. In a simple gear train, if the driver gear has 20 teeth and the driven gear has 40 teeth, what is the velocity ratio?",
        "options": [
          "0.5",
          "2",
          "1",
          "40"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q107",
        "text": "107. V-belt drives are most suitable for applications requiring",
        "options": [
          "High-speed transmission",
          "High power transmission",
          "Minimal slipping",
          "Noise reduction"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q108",
        "text": "In a flat belt drive, if the center distance between the pulleys is 2 meters and the diameter of the larger pulley is 1 meter, what is the length of the belt needed for the drive?",
        "options": [
          "2 meters",
          "4 meters",
          "5 meters",
          "6 meters"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q109",
        "text": "109. Which type of gas welding flame is typically used for cutting steel?",
        "options": [
          "Neutral flame",
          "Carburizing flame",
          "Oxidizing flame",
          "Reducing flame"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q110",
        "text": "110. The intermediate cone is observed in",
        "options": [
          "Reducing flame",
          "Neutral flame",
          "Oxidizing flame",
          "All the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q111",
        "text": "111. The melting temperature of soft solder is between",
        "options": [
          "150ËšC to 350ËšC",
          "250ËšC to 450ËšC",
          "0ËšC to 50ËšC",
          "350ËšC to 550ËšC"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q112",
        "text": "112. Which of the following operation does NOT use a rotating tool?",
        "options": [
          "Reaming",
          "Counter-Boring",
          "Facing",
          "End milling"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q113",
        "text": "113. On drilling machine, which process is known as reaming?",
        "options": [
          "Enlargement of existing hole",
          "Hole made by removal of metal along the hole circumference",
          "Smoothly finishing and accurately sizing a drilled hole",
          "Reducing the diameter of drilled hole by adding material inside"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q114",
        "text": "114. Structures such as gear, linkages, and belts fall under which type of components in a mechatronics system?",
        "options": [
          "Electrical component",
          "Electronic component",
          "Computer control system",
          "Mechanical components"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q115",
        "text": "115. Which one of the following engineering deals with controlling and intelligence of robots?",
        "options": [
          "Electrical",
          "Mechanical",
          "Computer",
          "Architecture"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5",
          "engine"
        ]
      },
      {
        "id": "eme-u5-q116",
        "text": "116. The operation performed on a lathe that generates serrated surfaces is called",
        "options": [
          "Facing",
          "Thread cutting",
          "Knurling",
          "Plain turning"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q117",
        "text": "117. The process of increasing the size of an already drilled hole is called",
        "options": [
          "Boring",
          "Reaming",
          "Counter sinking",
          "Facing"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q118",
        "text": "118. Soft automation is also called",
        "options": [
          "Fixed automation",
          "Integrated automation",
          "Flexible automation",
          "Programmable automation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q119",
        "text": "119. The robot designed with polar configuration has",
        "options": [
          "Three linear movements",
          "Three rotational movements",
          "Two rotational and one linear movement",
          "Two linear and one rotational movement"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q120",
        "text": "120. A lathe operation in which the bar diameter is reduced uniformly along its length",
        "options": [
          "Facing",
          "Parting off",
          "Knurling",
          "Plain turning"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q121",
        "text": "121. Boring is an operation in which the drilled hole diameter is",
        "options": [
          "Enlarged",
          "Reduced",
          "Finished",
          "Texturized"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q122",
        "text": "122. Fixed automation system is suitable for a production line in which",
        "options": [
          "Only one variety of product produced",
          "Multiple variety of products produced",
          "Limited varieties of product produced",
          "Product varieties slightly differ from each other"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q123",
        "text": "123. Cartesian configuration of robot anatomy has",
        "options": [
          "Only spherical movements",
          "Both circular and linear",
          "Only linear movements",
          "Both special and linear"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q124",
        "text": "124. A lathe operation in which the bar length is reduced",
        "options": [
          "Facing",
          "Knurling",
          "Plain turning",
          "Taper turning"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q125",
        "text": "125. Cartesian configuration of robot anatomy has",
        "options": [
          "Only spherical movements",
          "Both circular and linear",
          "Only linear movements",
          "Both special and linear"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q126",
        "text": "126. Conical enlargement of drilled hole is called",
        "options": [
          "Counter sinking",
          "Counter boring",
          "Boring",
          "Reaming"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q127",
        "text": "127. Which of the following fixed automation is suitable?",
        "options": [
          "Only one variety of product produced",
          "Multiple variety of products produced",
          "Limited varieties of product produced",
          "Product varieties slightly differ from each other"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q128",
        "text": "128. Which of the following automation has high production rate?",
        "options": [
          "Flexible automation",
          "Programmable automation",
          "Fixed automation",
          "All the above"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q129",
        "text": "129. The basic components of robot are",
        "options": [
          "The mechanical linkage",
          "User interface and power conversion unit",
          "Sensors and controllers",
          "All the above"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q130",
        "text": "130. The number of movable joints in the base, the arm, and the end effectors of the robot determines",
        "options": [
          "Degrees of freedom",
          "Payload capacity",
          "Operational limits",
          "Flexibility"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q131",
        "text": "131. Producing conical surface on cylindrical work piece is called",
        "options": [
          "Taper turning",
          "Tapping",
          "Thread cutting",
          "Reaming"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q132",
        "text": "132. What is the primary principle of working for a center lathe?",
        "options": [
          "Rotary drilling",
          "Turning workpieces on an axis",
          "Grinding using a grinding wheel",
          "Milling with rotary cutters"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q133",
        "text": "133. Which lathe operation involves removing material from the end of a workpiece to make it flat and perpendicular to the axis?",
        "options": [
          "Turning",
          "Facing",
          "Knurling",
          "Thread cutting"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q134",
        "text": "134. To create a tapered workpiece on a lathe, what part of the lathe is adjusted?",
        "options": [
          "Chuck",
          "Tailstock",
          "Compound rest",
          "Cross-slide"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q135",
        "text": "135. What is the primary meaning of mechatronics?",
        "options": [
          "The study of mechanical systems only",
          "The integration of mechanical engineering with electronics and computer control",
          "A branch of software engineering",
          "The design of electronic circuits"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q136",
        "text": "136. Which part of a robot is responsible for end-effector tasks and tool manipulation?",
        "options": [
          "Controller",
          "Manipulator",
          "Sensor",
          "Actuator"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      },
      {
        "id": "eme-u5-q137",
        "text": "137. How are robots typically classified based on their configuration?",
        "options": [
          "Based on their payload capacity",
          "Based on their speed",
          "Based on their size",
          "Based on their number of joints and axes"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "EME - Unit 1,2,3,4,5",
        "tags": [
          "eme",
          "unit-1",
          "unit-2",
          "unit-3",
          "unit-4",
          "unit-5"
        ]
      }
    ]
  },
  {
    "id": "bio-u1",
    "name": "Unit 1 â€“ Biology for Engineers",
    "title": "Unit 1 â€“ Biology for Engineers",
    "subject": "Biology",
    "category": "Biology for Engineers",
    "unit": 1,
    "cycle": "chemistry",
    "description": "Biology practice quiz for Unit 1. Total 120 questions.",
    "difficulty": "medium",
    "tags": [
      "biology",
      "chemistry",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 120,
    "questions": [
      {
        "id": "bio-u1-q1",
        "text": "The nose of the redesigned Shinkanzen bullet train is inspired by?",
        "options": [
          "Owl Peak",
          "Herons peak",
          "Crane peak",
          "Kingfisher beak"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q2",
        "text": "Passive cooling in sky scrapers is inspired by?",
        "options": [
          "Ant Mounts",
          "Earthwork Mounds",
          "Termite Mounds",
          "Spiro Mounds"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q3",
        "text": "Belt movement of military tanks was inspired by?",
        "options": [
          "Ant Movement",
          "Butterfly Movement",
          "Termite Movement",
          "Caterpillar Movement"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q4",
        "text": "Retinal prosthetic developed by scientists is approved by?",
        "options": [
          "CPCB",
          "USFDA",
          "SPCB",
          "USEPA"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q5",
        "text": "The gene from ____________ was used to develop genetically modified corn?",
        "options": [
          "Bacillus subtilis",
          "Bacillus Anthrasis",
          "Bacillus cereus",
          "Bacillus thuringiensis"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q6",
        "text": "Protein produced by Bacillus thuringiensis which has insecticide property is?",
        "options": [
          "Try Protein",
          "Cry Protein",
          "Res Protein",
          "Taf Protein"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q7",
        "text": "Biofertilizers have the potential to?",
        "options": [
          "Destimulate plant growth",
          "Replace chemical nitrogen and phosphorus",
          "Reduce soil fertility",
          "Reduce crop yield"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "potential"
        ]
      },
      {
        "id": "bio-u1-q8",
        "text": "In the case of self healing concrete the microstructure analysis can be done by?",
        "options": [
          "FTIR",
          "XPS",
          "SEM",
          "XRD"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q9",
        "text": "_______ is a pollution control technique using a bioreactor containing living material to capture and biologically degrade pollutants?",
        "options": [
          "Biomimetics",
          "Bioleaching",
          "Biofiltration",
          "Bioaugmentation"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "bio-u1-q10",
        "text": "A nanoparticle is a small particle that ranges between?",
        "options": [
          "1 to 100 mm",
          "1- 10 Âµm",
          "1 to 100 nm",
          "1-1000 nm"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "article"
        ]
      },
      {
        "id": "bio-u1-q11",
        "text": "The tensile strength of carbon nanotubes is approximately ____________ times greater than that of steel of the same diameter.",
        "options": [
          "50",
          "100",
          "10",
          "25"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q12",
        "text": "Who first used the term nanotechnology and when?",
        "options": [
          "Erix Dexler, 1986",
          "Richard Feyman, 1959",
          "Nario Taniguchi, 1974",
          "Alexander Flemming, 1940"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q13",
        "text": "The width of carbon nanotube?",
        "options": [
          "4.5-6.5 nm",
          "0.5-2.5nm",
          "2.5-4.5nm",
          "0.1-0.5nm"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q14",
        "text": "If 10 hydrogen atoms are laid side by side the length of this chain would be?",
        "options": [
          "10nm",
          "20nm",
          "2nm",
          "7 nm"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q15",
        "text": "Human hair is ____________ nm in size?",
        "options": [
          "500- 1000",
          "500000-1000000",
          "50-100",
          "50000- 100000"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q16",
        "text": "The prefix nano comes from ____________ word nanaos which means dwarf?",
        "options": [
          "Spanish",
          "Latin",
          "French",
          "Greek"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q17",
        "text": "Why is there a need to switch to organic farming?",
        "options": [
          "Increasing environmental pollution",
          "Increasing road accidents",
          "Increasing population",
          "Increasing poverty"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q18",
        "text": "Early detection of cancer can be achieved by?",
        "options": [
          "AI",
          "CCD",
          "BBD",
          "MRIS"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q19",
        "text": "Prokaryotic cell size ranges from ____________ in diameter?",
        "options": [
          "0.1 to 50 Î¼m",
          "0.1 to 5.0 Î¼m",
          "10 to 50 Î¼m",
          "2 to 10Î¼m"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q20",
        "text": "_____________ do not have a true nucleus and membrane-bound organelles?",
        "options": [
          "Prokaryotic cells",
          "Plant cells",
          "Eukaryotic cells",
          "Animal cells"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q21",
        "text": "Mitochondria, Golgi bodies, chloroplast, and lysosomes are absent in?",
        "options": [
          "Prokaryotic cells",
          "Plant cells",
          "Eukaryotic cells",
          "Animal cells"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q22",
        "text": "____________ protein is the important constituents of eukaryotic chromosomes?",
        "options": [
          "Cistone",
          "Histone",
          "Heme",
          "Diasstone"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q23",
        "text": "The asexually mode of division in prokaryotes is by?",
        "options": [
          "Conjugation",
          "Binary fission",
          "Ligation",
          "Mitosis"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q24",
        "text": "The sexual mode of reproduction in prokaryotes is by?",
        "options": [
          "Binary fission",
          "Conjugation",
          "Ligation",
          "Mitosis"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q25",
        "text": "The outer protective covering found in the bacterial cells which helps in attachment is?",
        "options": [
          "Cell wall",
          "Cytoplasm",
          "Cell membrane",
          "Capsule"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q26",
        "text": "____________ are involved in protein synthesis?",
        "options": [
          "Vacuoles",
          "Mitochondria",
          "Ribosomes",
          "Lysosomes"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q27",
        "text": "____________ are hair-like outgrowths that attach to the surface of other bacterial cells?",
        "options": [
          "Flagella",
          "Cilia",
          "Pili",
          "Capsule"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q28",
        "text": "____________ can be used to observe virus?",
        "options": [
          "Naked eye",
          "Fluorescent microscope",
          "Electron Microscope",
          "Light Microscope"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q29",
        "text": "____________ possess extrachromosomal DNA known as plasmids?",
        "options": [
          "Bacteria",
          "Plant cell",
          "Fungi",
          "Yeast"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q30",
        "text": "Cell wall of bacterial cell is composed of?",
        "options": [
          "Chitin",
          "Protein",
          "Peptidoglycan",
          "Cellulose"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q31",
        "text": "Chitin is the structural component present in ____________ cell wall?",
        "options": [
          "Virus",
          "Fungal",
          "Bacterial",
          "Cynobacterial"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q32",
        "text": "Gram Positive bacteria have thick layer of?",
        "options": [
          "Peptidoglycan",
          "Mannose",
          "Chitin",
          "Teichoic Acid"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q33",
        "text": "Gram negative organisms are very _____________ to antibiotics?",
        "options": [
          "Vulnerable",
          "Receptive",
          "Resistant",
          "Susceptible"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q34",
        "text": "____________ content is very low in gram positive bacteria?",
        "options": [
          "Fat",
          "Protein",
          "Carbohydrate",
          "Lipid"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q35",
        "text": "Cell wall thickness of gram positive organism is?",
        "options": [
          "200- 800 nm",
          "2- 8 nm",
          "150- 300nm",
          "20- 80 nm"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q36",
        "text": "When gram positive bacteria is stained by gram staining technique and visualized under the microscope it looks?",
        "options": [
          "Red",
          "Brown",
          "Purple",
          "Pink"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q37",
        "text": "____________ needs to enter a living thing to perform its only function, which is to replicate?",
        "options": [
          "Virus",
          "Yeast",
          "Bacteria",
          "Fungi"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q38",
        "text": "____________ hijacks a person's cellular machinery to produce clones of itself?",
        "options": [
          "Virus",
          "Fungi",
          "Bacteria",
          "Yeast"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q39",
        "text": "Which of the following is not a typical shape of virus?",
        "options": [
          "Polyhedral",
          "Trapezoid",
          "Helical",
          "Spherical"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q40",
        "text": "____________ is commonly known as black bread mold?",
        "options": [
          "Rhizopus stolonifer",
          "Candida albicans",
          "Aspergillus niger",
          "Rhizopus mucoraceae"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q41",
        "text": "Which of the following is not an edible mushroom?",
        "options": [
          "Amanita Mushrooms",
          "Morel Mushrooms",
          "Oyster Mushrooms",
          "Portobello Mushrooms"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q42",
        "text": "The Greek word \"Eu\" means?",
        "options": [
          "round",
          "well",
          "large",
          "embryo"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q43",
        "text": "Which of the following is a eukaryotic cell?",
        "options": [
          "virus",
          "None of these",
          "bacteria",
          "protozoan"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q44",
        "text": "Which of the following is not a eukaryotic cell?",
        "options": [
          "protozoan",
          "animal",
          "bacteria",
          "fungi"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q45",
        "text": "Which of the following is not a characteristic of eukaryotic cell?",
        "options": [
          "circular DNA",
          "membrane bound organelles",
          "cytoskeleton",
          "membrane enclosed nucleus"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q46",
        "text": "The cell wall is present in?",
        "options": [
          "only plant cells",
          "only animal cells",
          "plant and animal cells",
          "protozoans"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q47",
        "text": "The following is not a function of the cell wall?",
        "options": [
          "provides shape to cell",
          "cell to cell interaction",
          "helps in water transport",
          "protection against injury"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q48",
        "text": "Cell membrane is also called as?",
        "options": [
          "Plasma membrane",
          "Cell wall",
          "Plasmalemma",
          "nuclear membrane"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q49",
        "text": "Cell membrane is made up of?",
        "options": [
          "glycolipid layer",
          "phospholipid trilayer",
          "phospholipid bilayer",
          "phospholipid layer"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q50",
        "text": "____________ positions the organelles in a cell?",
        "options": [
          "Cell wall",
          "Cytoplasm",
          "Cytoskeleton",
          "Cell membrane"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q51",
        "text": "____________ is the center of nucleus?",
        "options": [
          "Chromatin",
          "Nucleolus",
          "Nucleoplasm",
          "Nuclear Membrane"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q52",
        "text": "The function of ribosomes is?",
        "options": [
          "chromatin synthesis",
          "protein synthesis",
          "enzyme synthesis",
          "endoplasmic reticulum synthesis"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q53",
        "text": "Ribosome is attached to?",
        "options": [
          "mitochondria",
          "golgi complex",
          "lysozome",
          "Endoplasmic reticulum"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q54",
        "text": "The consistency of cytoplasm is?",
        "options": [
          "liquid",
          "semisolid",
          "solid",
          "gaseous"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q55",
        "text": "Which of the following is not a function of cytoskeleton?",
        "options": [
          "cell movement",
          "positions organelles",
          "cell shape",
          "Transport of ions"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q56",
        "text": "In eukaryotic cells DNA is?",
        "options": [
          "flat",
          "irregular",
          "linear",
          "circular"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q57",
        "text": "The function of the nucleolus is to produce?",
        "options": [
          "proteins",
          "energy",
          "ribosomes",
          "enzymes"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q58",
        "text": "Ribosome is found attached to ____________ and ______________?",
        "options": [
          "ER, mitochondria",
          "nucleus, ER",
          "nucleus, mitochondria",
          "nucleolus, mitochondria"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q59",
        "text": "The function of ribosomes is?",
        "options": [
          "protein synthesis",
          "DNA synthesis",
          "energy synthesis",
          "enzyme synthesis"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q60",
        "text": "The synthesis of cholesterol is done by?",
        "options": [
          "smooth ER",
          "centromere",
          "Golgi complex",
          "Rough ER"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q61",
        "text": "The molecule that functions as energy for cells is?",
        "options": [
          "Adenosine Di Phosphate",
          "Adenosine Mono Phosphate",
          "Adenosine Tri Phosphate",
          "Adenosine Phosphate"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "energy",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q62",
        "text": "The matrix of the mitochondria in animal cells contains DNA and?",
        "options": [
          "ribosomes",
          "centrioles",
          "Endoplasmic Reticulum",
          "vacuoles"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "matrix",
          "cell",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q63",
        "text": "The Golgi complex releases ____________ for package and transport of proteins?",
        "options": [
          "ribosomes",
          "vacuoles",
          "vesicles",
          "centrioles"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q64",
        "text": "____________ are called as suicide bags of the cells?",
        "options": [
          "lysosomes",
          "vacuoles",
          "centrioles",
          "centromeres"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q65",
        "text": "The cytoskeletal components are synthesized by ____________ in the animal cell?",
        "options": [
          "vesicles",
          "ribosomes",
          "centromere",
          "vacuoles"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q66",
        "text": "The membrane around the vacuole is called as?",
        "options": [
          "chloroplast",
          "tonoplast",
          "centroplast",
          "leucoplast"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q67",
        "text": "The shape of plant cells is?",
        "options": [
          "rectangular",
          "circular",
          "flat",
          "irregular"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q68",
        "text": "Which of the following is not a biomolecule?",
        "options": [
          "Calcium sulphate",
          "Lipids",
          "Carbohydrates",
          "Nucleic Acids"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q69",
        "text": "Lipid is comprised on fatty acids and?",
        "options": [
          "Glycerol",
          "Hydrocarbon",
          "Alcohol",
          "Butanol"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q70",
        "text": "Palmitic acid is designated as?",
        "options": [
          "C20",
          "C16",
          "C14",
          "C18"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q71",
        "text": "Fatty acids with no double bonds are?",
        "options": [
          "Unsaturated",
          "Cisaturated",
          "Saturated",
          "Transaturated"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q72",
        "text": "Which of the following is not a type of lipids?",
        "options": [
          "Derived lipids",
          "Saturated lipids",
          "Simple lipids",
          "Complex lipids"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q73",
        "text": "Which is a type of Derived lipids?",
        "options": [
          "Steroids",
          "Glycolipids",
          "Phospholipids",
          "Waxes"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q74",
        "text": "Phospholipids contain fatty acids, glycerol and a?",
        "options": [
          "phosphoric acid",
          "none of these",
          "phosphate group",
          "phosphorous atom"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q75",
        "text": "Glycolipids contain fatty acids, glycerol and?",
        "options": [
          "carbohydrates",
          "fructose",
          "sucrose",
          "glucose"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q76",
        "text": "Terpenes are components of essential oils secreted by?",
        "options": [
          "insects",
          "animal cells",
          "fungi",
          "plant cells"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q77",
        "text": "The component of cell membrane is?",
        "options": [
          "sphingolipid",
          "lipoproteins",
          "phospholipid",
          "glycolipid"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q78",
        "text": "____________ is present in the myelin sheath of nerve fibres?",
        "options": [
          "sphingolipid",
          "lipoproteins",
          "glycolipid",
          "phospholipid"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q79",
        "text": "The general formula for carbohydrates is?",
        "options": [
          "Cn+1(H2O)n",
          "Cn(H2O)n",
          "Cn(H2nO)n",
          "Cn+1(H2nO)n2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "formula"
        ]
      },
      {
        "id": "bio-u1-q80",
        "text": "Which of the following is not a type of complex carbohydrate?",
        "options": [
          "monosaccharide",
          "polysaccharide",
          "oligosaccharide",
          "disaccharide"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q81",
        "text": "Based on ____________, carbohydrates are classified into aldoses and ketoses?",
        "options": [
          "number of saccharides",
          "double bonds",
          "functional group",
          "no of carbon atoms"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q82",
        "text": "Ribose is an example for?",
        "options": [
          "pentose",
          "hexose",
          "triose",
          "heptose"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q83",
        "text": "Starch is a?",
        "options": [
          "polysaccharide",
          "monosaccharide",
          "oligosaccharide",
          "disaccharide"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q84",
        "text": "____________ sugar present in legumes etc causes flatulence?",
        "options": [
          "raffinose",
          "starch",
          "cellulose",
          "glycogen"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q85",
        "text": "There are ____________ amino acids divided into ____________ groups?",
        "options": [
          "20, 7",
          "20, 8",
          "25, 7",
          "25, 8"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q86",
        "text": "Amino acids are joined by ____________ bonds?",
        "options": [
          "peptide bond",
          "hydroxyl bond",
          "phosphodiester bond",
          "amine bond"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q87",
        "text": "Which of the following is an acidic amino acid?",
        "options": [
          "glutamine",
          "alanine",
          "leucine",
          "glycine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q88",
        "text": "Pleated sheet and alpha helix are types of ____________ structures of proteins?",
        "options": [
          "secondary",
          "quaternary",
          "tertiary",
          "primary"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q89",
        "text": "In an alpha helix there exists ____________ amino acids per turn?",
        "options": [
          "4",
          "3",
          "3.6",
          "3.8"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q90",
        "text": "Beta pleated sheets are joined on their sides by ____________ bonds?",
        "options": [
          "hydroxyl",
          "hydrogen",
          "amine",
          "peptide"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q91",
        "text": "____________ strengthens bones and skin?",
        "options": [
          "Collagen",
          "myosin",
          "actin",
          "Raffinose"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q92",
        "text": "Actin and myosin are the proteins involved in?",
        "options": [
          "muscle contraction",
          "bone strengthening",
          "immune development",
          "blood circulation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q93",
        "text": "Antibodies are?",
        "options": [
          "proteins",
          "carbohydrates",
          "lipids",
          "fats"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q94",
        "text": "The process of synthesis of proteins from RNA is?",
        "options": [
          "translation",
          "replication",
          "transfusion",
          "transcription"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q95",
        "text": "In RNA, the nitrogenous base ____________ is replaced by uracil?",
        "options": [
          "thymine",
          "adenine",
          "cytosine",
          "guanine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q96",
        "text": "____________ attached to the phosphate group is called nucleotide in case of nucleic acids?",
        "options": [
          "Nucleoside",
          "Phosphodiester bond",
          "Base",
          "Sugar"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q97",
        "text": "Adenine: Guanine:: Cytosine: ____________ in DNA?",
        "options": [
          "Purine",
          "Uracil",
          "Thymine",
          "Pyrimidine"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q98",
        "text": "The strands of DNA run ____________ to each other?",
        "options": [
          "Anti-parallel",
          "horizontal",
          "parallel",
          "obtuse"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q99",
        "text": "The nitrogenous bases in DNA pair by?",
        "options": [
          "phosphodiester bonds",
          "hydrogen bonds",
          "peptide bonds",
          "phosphotriester bonds"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q100",
        "text": "____________ carries the genetic information of DNA to be used for protein synthesis?",
        "options": [
          "messenger RNA",
          "ribosomal RNA",
          "information RNA",
          "transfer RNA"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "dna",
          "protein"
        ]
      },
      {
        "id": "bio-u1-q101",
        "text": "What is not produced during photosynthesis?",
        "options": [
          "Carbon dioxide",
          "Glucose",
          "Organic compounds",
          "Oxygen"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q102",
        "text": "What is the source of energy for photosynthesis to take place?",
        "options": [
          "Light",
          "Oxygen",
          "Water",
          "ATP"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "bio-u1-q103",
        "text": "Calvin's cycle takes place in the?",
        "options": [
          "Stroma",
          "Thylakoids",
          "Grana",
          "Chlorophyll"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q104",
        "text": "Photosynthesis doesn't depend on?",
        "options": [
          "Chlorophyll content",
          "Light intensity",
          "Temperature",
          "Carbon dioxide"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q105",
        "text": "ATP is a ____________ derivative?",
        "options": [
          "Nucleotide",
          "Protein",
          "Nucleoside",
          "Lipid"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "derivative"
        ]
      },
      {
        "id": "bio-u1-q106",
        "text": "____________ of the ATP contains large amount of energy in the form of high energy electrons?",
        "options": [
          "Phosphate bonds",
          "Nucleotide",
          "Nitrogenous base",
          "Sugar"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "bio-u1-q107",
        "text": "The process by which cell breaks down glucose to give ATP is?",
        "options": [
          "Respiration",
          "Meiosis",
          "Mitosis",
          "Photosynthesis"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q108",
        "text": "Electron transport occurs in ____________ of mitochondria?",
        "options": [
          "Cristae",
          "Cytoplasm",
          "Matrix",
          "Grana"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q109",
        "text": "In aerobic respiration, one glucose molecule releases ____________ molecules of ATP?",
        "options": [
          "2",
          "38",
          "18",
          "22"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q110",
        "text": "In anaerobic respiration, one glucose releases ____________ molecules of ATP?",
        "options": [
          "38",
          "22",
          "18",
          "2"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q111",
        "text": "The function of DNA polymerase is?",
        "options": [
          "Break hydrogen bonds",
          "Replicate DNA",
          "Unwind DNA strand",
          "To join nucleotides to form new DNA strand"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "polymer",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q112",
        "text": "Glucose breaks down to form two pyruvate molecules in?",
        "options": [
          "Krebs cycle",
          "Electron transport chain",
          "Photosynthesis",
          "Glycolysis"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q113",
        "text": "In krebs cycle pyruvate is broken down to give hydrogen and?",
        "options": [
          "Energy",
          "Oxygen",
          "ATP",
          "Carbon dioxide"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q114",
        "text": "DNA replication is forming multiple copies of?",
        "options": [
          "Heredity",
          "Genetic material",
          "RNA",
          "Chromosomes"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "dna"
        ]
      },
      {
        "id": "bio-u1-q115",
        "text": "Which of the following is not a step in mitosis?",
        "options": [
          "Interphase",
          "Metaphase",
          "Anaphase",
          "Prophase"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q116",
        "text": "Cell grows and prepares for mitosis in ____________ step?",
        "options": [
          "Interphase",
          "Prophase",
          "Anaphase",
          "Metaphase"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q117",
        "text": "After cell division the divided cells are referred to as ____________ cells?",
        "options": [
          "Daughter",
          "Product",
          "Offspring",
          "Son"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "bio-u1-q118",
        "text": "Chromatids are joined by ____________ in prophase?",
        "options": [
          "Microtubules",
          "Lysosomes",
          "Cytoskeleton",
          "Centromeres"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q119",
        "text": "In cytokinesis?",
        "options": [
          "Two daughter cells are formed",
          "Spindle fibres are formed",
          "Chromatids divide",
          "Two chromosomes are formed"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      },
      {
        "id": "bio-u1-q120",
        "text": "In photosynthesis raw materials are?",
        "options": [
          "Carbon dioxide and water",
          "Hydrogen and water",
          "Carbon dioxide and Oxygen",
          "Oxygen and water"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 1",
        "tags": [
          "biology",
          "unit-1"
        ]
      }
    ]
  },
  {
    "id": "bio-u2",
    "name": "Unit 2 - Composites & Heat Exchange",
    "title": "Unit 2 - Composites & Heat Exchange",
    "subject": "Biology",
    "category": "Biology for Engineers",
    "unit": 2,
    "cycle": "chemistry",
    "description": "Biology practice quiz for Unit 2. Total 100 questions.",
    "difficulty": "medium",
    "tags": [
      "biology",
      "chemistry",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 100,
    "questions": [
      {
        "id": "bio-u2-q1",
        "text": "Composites are?",
        "options": [
          "Materials with similar chemical properties",
          "Materials with similar physical properties",
          "Two or more constituent materials",
          "Only one material with different shapes, colours"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q2",
        "text": "This is not a beneficial aspect of composites?",
        "options": [
          "Corrosion resistance",
          "Heavy weight",
          "Design flexibility",
          "High durability"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q3",
        "text": "Composites are used?",
        "options": [
          "Only in transportation",
          "Only in constructions",
          "All the fields mentioned",
          "Only in medical applications"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q4",
        "text": "Composite materials are used in construction due to?",
        "options": [
          "Different shapes available",
          "Heavy weight",
          "Better than traditional building materials",
          "Different colours available"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q5",
        "text": "FRP composites are created using?",
        "options": [
          "Ceramic Polymer Resin",
          "Metal Polymer Resin",
          "Plastic Polymer Resin",
          "Glass Polymer Resin"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q6",
        "text": "FRP composites are created through the combination of a plastic polymer resin with strong?",
        "options": [
          "Fibers",
          "Metal",
          "Ceramic",
          "Glass"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "polymer"
        ]
      },
      {
        "id": "bio-u2-q7",
        "text": "Bio-composites are fabricated by combining ____________ in a matrix material?",
        "options": [
          "Synthetic rubber",
          "Natural fibers",
          "Synthetic fibres",
          "Natural rubber"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "bio-u2-q8",
        "text": "This is an example of a natural bio composite?",
        "options": [
          "Cotton",
          "Rubber",
          "Wood",
          "Jute"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q9",
        "text": "Naturals fibers are abundant and have?",
        "options": [
          "High harvesting costs",
          "High growth rate",
          "Low harvesting costs",
          "Low growth rate"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q10",
        "text": "Synthetic fibers have?",
        "options": [
          "Transport issues",
          "Recycling issues",
          "Production issues",
          "Raw material issues"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q11",
        "text": "Synthetic fibers generates?",
        "options": [
          "No byproducts",
          "Neutral byproducts",
          "Toxic byproducts",
          "Non toxic byproducts"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q12",
        "text": "Biocomposites are made using?",
        "options": [
          "Matrice and polymers",
          "Reinforcement and filler",
          "Matrice and thermosets",
          "Reinforcement and matrice"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q13",
        "text": "This is not a natural fiber?",
        "options": [
          "Flax",
          "Isocyanate",
          "Hemp",
          "Cotton"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q14",
        "text": "Hybrid biocomposites are derived by?",
        "options": [
          "Fibers and matrix blending",
          "Only fiber blending",
          "Only polymer blending",
          "Only matrix blending"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q15",
        "text": "This is not expected in case of biocomposites?",
        "options": [
          "Recyclability",
          "Local production",
          "Rottening",
          "Light weight"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q16",
        "text": "The termite mounds sometimes have a diameter of ____________ metres?",
        "options": [
          "30",
          "50",
          "40",
          "60"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q17",
        "text": "The termites will not use this for mound construction?",
        "options": [
          "Soil",
          "Saliva",
          "Dung",
          "Wood"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q18",
        "text": "Although the termite mound appears solid, the structure is incredibly?",
        "options": [
          "Non porous",
          "Wet",
          "Hot",
          "Porous"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q19",
        "text": "The termite mounds are often occupied by?",
        "options": [
          "Bats",
          "Rats",
          "Snakes",
          "Frogs"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q20",
        "text": "Termites mound chimneys use sunlight to heat and cool the structure and ventilate?",
        "options": [
          "Oxygen",
          "Nitrogen",
          "Hydrogen",
          "Carbon dioxide"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q21",
        "text": "Heat exchangers are devices designed to transfer heat between two or more?",
        "options": [
          "Gases",
          "Vapors",
          "liquids",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q22",
        "text": "The heat transferring process in heat exchangers occurs through which separator?",
        "options": [
          "Solid",
          "vapour",
          "Gas",
          "Liquid"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q23",
        "text": "Which prevents the mixing of the fluids or direct fluid contact in heat exchangers?",
        "options": [
          "Liquid separator",
          "Solid separator",
          "Gas separator",
          "vapour separator"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q24",
        "text": "In a heat exchanger, two fluids (hot and cold) flow in opposite directions. The type of fluid flow is?",
        "options": [
          "Cross current",
          "Parallel current",
          "Counter current",
          "Co-current"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q25",
        "text": "Heat exchangers prevents vehicle engines?",
        "options": [
          "Overheat",
          "Overcool",
          "Overspeed",
          "Overcharge"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "engine"
        ]
      },
      {
        "id": "bio-u2-q26",
        "text": "In large fish and aquatic mammals core body temperature is maintained constant by?",
        "options": [
          "Net current exchange",
          "Concurrent heat exchange",
          "Counter current heat exchange",
          "Anti current Exchange"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q27",
        "text": "The tuna fish has core body temperature as like?",
        "options": [
          "Reptiles",
          "Worms",
          "Mammals",
          "Insects"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q28",
        "text": "The tuna fish was often called as?",
        "options": [
          "Slow moving fish",
          "Warm blooded fish",
          "Cold blooded fish",
          "Tiny fish"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q29",
        "text": "Tuna fish while swims, higher amount of heat is generated in the core of the body due to?",
        "options": [
          "Muscle action",
          "Nerve action",
          "blood vessel action",
          "Backbone action"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q30",
        "text": "The core body temperature of an animal may rise even up to ____________ degree celsius, while it is running?",
        "options": [
          "62",
          "82",
          "72",
          "42"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q31",
        "text": "Who drew the first aircraft design art?",
        "options": [
          "Raphael",
          "Donatello",
          "Leonardo da vinci",
          "Michelangelo"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q32",
        "text": "The aircraft design art drawn during 14th century was named as?",
        "options": [
          "Eliptical air screw",
          "Helical air screw",
          "Axial air screw",
          "Rounded air screw"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q33",
        "text": "The wright brothers' first flight name is?",
        "options": [
          "Flyer 1",
          "Trailer 1",
          "Helical 1",
          "Arial 1"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "right"
        ]
      },
      {
        "id": "bio-u2-q34",
        "text": "By observing the birds flying mechanism, the wright brothers are able to control their airplane by?",
        "options": [
          "Wing warping method",
          "Wing wrapping method",
          "Wing stretching method",
          "Wing folding method"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "right"
        ]
      },
      {
        "id": "bio-u2-q35",
        "text": "The contour of bird wing design shows?",
        "options": [
          "Maximum resistance for wind",
          "Minimum resistance for wind",
          "No resistance for wind",
          "Threshold resistance for wind"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q36",
        "text": "The aspect ratio in the wing design is?",
        "options": [
          "Width to thickness",
          "Width to length",
          "Length to thickness",
          "Length to width"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q37",
        "text": "In the birds wing the aspect ratio varies from?",
        "options": [
          "150-180",
          "1.5-1.8",
          "1.5-18",
          "15-18"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q38",
        "text": "As the aspect ratio increases in the wing design, the flight adaptability is?",
        "options": [
          "Worse",
          "No change",
          "Cannot be determined",
          "Better"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q39",
        "text": "When air moves over the wing, the air pressure above the wing?",
        "options": [
          "Remains same",
          "Decreases",
          "Increases",
          "Cannot be determined"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q40",
        "text": "When air moves over the wing, the air pressure below the wing?",
        "options": [
          "Cannot be determined",
          "Increases",
          "Remains same",
          "Decreases"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q41",
        "text": "The blades at the hind edge of the wings of an air plane are withdrawn while on?",
        "options": [
          "Landing",
          "On runway",
          "Take off",
          "Gliding"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q42",
        "text": "In the airplane, wing blades at the hind edge are extended and thrusted downward while?",
        "options": [
          "On runway",
          "Take off",
          "Gliding",
          "Landing"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q43",
        "text": "A bird can change its wing shape by the help of?",
        "options": [
          "Beaks",
          "Legs",
          "Knees",
          "Feathers"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q44",
        "text": "The inventor of modern helicopter?",
        "options": [
          "Jacques breguet",
          "Louis-charles",
          "Igor sikorsky",
          "Wright brothers"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q45",
        "text": "The helicopter analogy is with this living creature?",
        "options": [
          "Dragonfly",
          "birds",
          "Honey bee",
          "Butterfly"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q46",
        "text": "How many sets of wings the dragon fly consists?",
        "options": [
          "Three",
          "One",
          "Two",
          "Four"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q47",
        "text": "Which part serves to stabilize the helicopter during its flight?",
        "options": [
          "Tail boom",
          "Rotor mast",
          "Rotor blades",
          "Tail rotor"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q48",
        "text": "Helicopter changes course by altering angle of attack by the help of?",
        "options": [
          "Electrical cables",
          "Mechanical levers",
          "Landing skids",
          "Cockpits"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q49",
        "text": "During generation of bernoulli lift, the air moves ____________ over the top of the wing compared to the bottom?",
        "options": [
          "Faster",
          "In the opposite direction",
          "In the same speed",
          "slower"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q50",
        "text": "The high lift devices and control surfaces of airplane perform similar functions to which organ of birds?",
        "options": [
          "Bill",
          "Neck",
          "Legs",
          "Wings"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q51",
        "text": "When dragon flies moves forward, what provides them the propulsion?",
        "options": [
          "Front wings",
          "Rear wings",
          "Tail",
          "Legs"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q52",
        "text": "When the dragonfly moves forward, the front set of wings gives the dragonfly?",
        "options": [
          "Pressure",
          "Propulsion",
          "Rotation",
          "Lift"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q53",
        "text": "Absence of what causes the helicopter to rotate about it's own axis?",
        "options": [
          "Tail rotor",
          "Wing sections",
          "Rotor blades",
          "Mechanical levers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q54",
        "text": "The dragonfly wings and the helicopter blades are designed in such a way that?",
        "options": [
          "Air flows slower through the upper region of the wings",
          "Air flows faster through the lower region of the wings",
          "Air flows faster through the upper region of the wings",
          "Air flows slower through the lower region of the wings"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q55",
        "text": "Dragonfly adjusts the angle of attack on it's wings by?",
        "options": [
          "By changing it's mass",
          "By rotating about its own axis",
          "Transitioning it's muscle to beats it's wings slightly different pattern",
          "Fluttering the wings whilst flight"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q56",
        "text": "Blades of helicopter are made up of composite materials to prevent?",
        "options": [
          "Altering of angle of attack",
          "Cracking of blades under stress",
          "Upward suction effect",
          "Lift and propulsion"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q57",
        "text": "The air flow below the rotor blades is slower resulting in high pressure so total effect is that the helicopter is?",
        "options": [
          "Pulled upwards",
          "Pushed upwards",
          "Pushed downwards",
          "Pulled downwards"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q58",
        "text": "The civilian submarines are used for marine and freshwater research projects which is called as?",
        "options": [
          "Marinography",
          "Oceanography",
          "Hydrography",
          "Windography"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "bio-u2-q59",
        "text": "The whale body contour almost resembles to?",
        "options": [
          "Helicopter",
          "Submarine",
          "Cruise ship",
          "Airplane"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q60",
        "text": "The major similarity between whale body and submarine is?",
        "options": [
          "Colour",
          "Shape of body",
          "Capacity",
          "Speed"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q61",
        "text": "Who proposed the information theory in communication industry?",
        "options": [
          "Watson",
          "Adleman",
          "Feynman",
          "Shannon"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q62",
        "text": "DNA backbone, outside the double helix is made up of?",
        "options": [
          "Sugar and nitrogen",
          "Phosphate and nitrogen",
          "Phosphate and sugar",
          "Nitrogen and carbon"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q63",
        "text": "Which of the following statement is true related to DNA?",
        "options": [
          "The two DNA strands are anti-parallel and complementary",
          "The two DNA strands are parallel and non-complementary",
          "The two DNA strands are parallel and complementary",
          "The two DNA strands are anti parallel and non-complementary"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q64",
        "text": "This is the purine nitrogenous base of DNA?",
        "options": [
          "Uracil",
          "Guanine",
          "Cytosine",
          "Thymine"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q65",
        "text": "This is not the pyrimidine nitrogenous base?",
        "options": [
          "Uracil",
          "Cytosine",
          "Adenine",
          "Thymine"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q66",
        "text": "The idea of individual molecules could be used for computation was proposed by?",
        "options": [
          "Shannon",
          "Watson",
          "Adleman",
          "Feynman"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q67",
        "text": "The concept of DNA computing was introduced by?",
        "options": [
          "Shannon",
          "Feynman",
          "Watson",
          "Adleman"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q68",
        "text": "Dr. Adleman has written an article on solving HDP problem. Here HDP problem stands for?",
        "options": [
          "Hamiltonian directed path problem",
          "Highly directed path problem",
          "Halwart directional path problem",
          "Holts directional path problem"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "article"
        ]
      },
      {
        "id": "bio-u2-q69",
        "text": "Adleman put his theory of DNA computing to the test on a problem called the?",
        "options": [
          "Traveling Salesman Problem (TSP)",
          "Ribo Computing Problem (RCP)",
          "Machine Executing Problem (MEP)",
          "Tool salesman Problem (TSP)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q70",
        "text": "Which is the limitation of DNA computing?",
        "options": [
          "Extremely dense information storage",
          "Enormous parallel computing possibilities",
          "Extraordinary energy efficiency",
          "Time consuming laboratory procedures"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q71",
        "text": "The science of using computational tools and systems to answer problems of biology is?",
        "options": [
          "Synthetic Biology",
          "Evolutionary Biology",
          "Bioinformatics",
          "Computational Biology"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q72",
        "text": "Developing theories, algorithms and statistical models to analyze biological data is?",
        "options": [
          "Evolutionary Biology",
          "Synthetic Biology",
          "Bioinformatics",
          "Computational Biology"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q73",
        "text": "Disadvantage of DNA strands for computing is?",
        "options": [
          "The two strands are complementary. Hence is unique.",
          "DNA is organic and decays. Experimentation thus must not be time consuming.",
          "Complementary strands give low scope for error.",
          "The four base pairs AGCT with triplet codes store enormous information."
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q74",
        "text": "This is not the hidden factors affecting complexity of DNA computers?",
        "options": [
          "Unrealistic assessment of how reactant concentrations scale with problem size",
          "DNA, in vitro (in the lab) decays",
          "Arbitrary number of test tubes to be used for experiments",
          "Complementarities of DNA makes it unique for error corrections"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q75",
        "text": "The powerful computing power of DNA computers can be used in future for?",
        "options": [
          "Genetic programming",
          "Data Encryption",
          "Language systems",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2",
          "dna"
        ]
      },
      {
        "id": "bio-u2-q76",
        "text": "What is SONAR?",
        "options": [
          "Sound Navigation And Response",
          "Solar Navigation And Response",
          "Sound Navigation And Ranging",
          "Solar Navigation And Ranging"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q77",
        "text": "Which among the following is widely used submarine applications?",
        "options": [
          "Electromagnetic waves",
          "SONAR",
          "LIDAR",
          "RADAR"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q78",
        "text": "Which creatures use sound waves to locate objects?",
        "options": [
          "Dragonflies",
          "Bats",
          "Eagles",
          "Butterflies"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q79",
        "text": "Bats sense their direction through?",
        "options": [
          "Echolocation",
          "Nose",
          "Wings",
          "Sense of sight"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q80",
        "text": "Along with the position information, bats can also discriminate objects based on?",
        "options": [
          "Texture",
          "Size",
          "Shape",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q81",
        "text": "A pacemaker system consists of?",
        "options": [
          "Ventricle blocker, leads",
          "Pulse generator, leads",
          "Atrium blocker, leads",
          "Expansion generator, leads"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q82",
        "text": "The name given to the condition in which the electrical impulses may be blocked along the pathway through the heart?",
        "options": [
          "Heart impulse",
          "Heart attack",
          "Heart block",
          "Heart Clog"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q83",
        "text": "A single-chamber pacemaker paces?",
        "options": [
          "Left atrium only",
          "Right ventricle only",
          "Right/left atrium or right/left ventricle",
          "Right atrium only"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q84",
        "text": "The weight/mass of the pacemaker is about?",
        "options": [
          "22-50 gms",
          "220-500 gms",
          "2.2-5 gms",
          "0.22-0.5 gms"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q85",
        "text": "The Dual-chamber pacemaker senses?",
        "options": [
          "Only right ventricle activity",
          "Only right atrial activity",
          "Both atrial and ventricular activity",
          "Only left ventricular activity"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q86",
        "text": "The Biventricular-chamber pacemaker paces?",
        "options": [
          "Right ventricle only",
          "Right/left atrium and both right/left ventricle",
          "Left ventricle only",
          "Left atrium only"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q87",
        "text": "In which type of pacemaker the patient body serves as the grounding source?",
        "options": [
          "Multipolar",
          "Bipolar",
          "Non-polar",
          "Unipolar"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q88",
        "text": "In which type of pacemaker there is less chance for electromagnetic interference?",
        "options": [
          "Bipolar",
          "Multipolar",
          "Unipolar",
          "Non-polar"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q89",
        "text": "The insulated wire that carries the stimulus from a pulse generator to the heart in an artificial pace-maker is called?",
        "options": [
          "Lead",
          "Generator",
          "Pulsar",
          "Pacer"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q90",
        "text": "Leads in an Artificial Pacemakers are wires threaded through ____________ and attached to the heart muscles carrying impulses?",
        "options": [
          "Aorta",
          "Veins",
          "Venacava",
          "Arteries"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q91",
        "text": "The Bionic eye provokes visual sensations in the brain by directly stimulating different parts of?",
        "options": [
          "Optic nerve",
          "Cornea",
          "Eye lid",
          "Eye lens"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q92",
        "text": "Age related loss of central vision and blurred peripheral vision is?",
        "options": [
          "Macular degeneration",
          "Glaucoma",
          "Cataract",
          "Retinopathy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q93",
        "text": "The genetic eye disease, where loss of peripheral vision occurs?",
        "options": [
          "Retinopathy",
          "Glaucoma",
          "Retinitis Pigmentosa",
          "Macular degeneration"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q94",
        "text": "The two medical conditions of eye that bionic eye aims to address are?",
        "options": [
          "Retinitis Pigmentosa and Retinopathy",
          "Glaucoma and Cataract",
          "Macular degeneration and Retinopathy",
          "Macular degeneration and Retinitis Pigmentosa"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q95",
        "text": "Cochlear implant captures sound and turns it into digital code with the help of?",
        "options": [
          "Stimulator",
          "Transmitter",
          "Sound processor",
          "Microphone"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q96",
        "text": "The cochlear technology is to help people who?",
        "options": [
          "Who has 50% or less or sentence recognition test score",
          "All of these",
          "Who has little or no benefit from hearing aid",
          "Who have moderate hearing loss in both of ears"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q97",
        "text": "This is worn behind the ear or on the body, captures sound and turns it into digital code?",
        "options": [
          "Electrode array",
          "Sound processor",
          "Battery",
          "Transmitting coil"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q98",
        "text": "Choose the correct answer for which the benefits of a cochlear implant for hearing impaired person is not true?",
        "options": [
          "Feel safer",
          "Cannot focus better when in noisy environment",
          "Reconnect with missed sounds",
          "Hear well"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q99",
        "text": "Since 1972 more than ____________ different cochlear implants have been done?",
        "options": [
          "17",
          "16",
          "19",
          "18"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      },
      {
        "id": "bio-u2-q100",
        "text": "The hearing aids in the ear?",
        "options": [
          "Makes sound silent",
          "Makes sound louder",
          "Makes sound smoother",
          "Makes sound noiseless"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 2",
        "tags": [
          "biology",
          "unit-2"
        ]
      }
    ]
  },
  {
    "id": "bio-u3",
    "name": "Unit 3 - Environment & Medical",
    "title": "Unit 3 - Environment & Medical",
    "subject": "Biology",
    "category": "Biology for Engineers",
    "unit": 3,
    "cycle": "chemistry",
    "description": "Biology practice quiz for Unit 3. Total 49 questions.",
    "difficulty": "medium",
    "tags": [
      "biology",
      "chemistry",
      "unit-3"
    ],
    "version": "1.0.0",
    "questionsCount": 49,
    "questions": [
      {
        "id": "bio-u3-q1",
        "text": "Name of the first biodegradable leather is?",
        "options": [
          "Bionic",
          "Desserto",
          "Adriano Di Marti",
          "Exhale"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q2",
        "text": "The first biodegradable leather was developed in?",
        "options": [
          "Mexico",
          "Canada",
          "Brazil",
          "USA"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q3",
        "text": "The company which patented and manufacturing first biodegradable leather?",
        "options": [
          "Desserto",
          "Prickly pear",
          "Lakhaani - Arman",
          "Adriano Di Marti"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q4",
        "text": "The cactus from which leather is manufactured is also known as?",
        "options": [
          "Breathing Leaf",
          "Prickly pear",
          "Arborea",
          "Indian Cactus"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q5",
        "text": "What motivated the inventors to design the biodegradable leather?",
        "options": [
          "Environmental Pollution",
          "Surplus production of Cactus",
          "Lot of aerable land available",
          "Large land requirement for leather industry"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q6",
        "text": "Whether biodegradable leather be used in fabric manufacturing?",
        "options": [
          "Yes, without any modification",
          "Only limited fabrics can be designed",
          "No, it cannot be used",
          "Yes, but chemical treatment is necessary"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q7",
        "text": "Carbon sequestering capacity of cactus leather: absorbs 8000 tons CO2/year. It produces CO2 at the rate of?",
        "options": [
          "15 tons per year",
          "15300 tons per year",
          "8000 tons per year",
          "5000 tons per year"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q8",
        "text": "To produce 1 linear metre of biodegradable leather, how many fully grown cactus leaves are required?",
        "options": [
          "3",
          "10",
          "30",
          "1"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q9",
        "text": "To manufacture leather from Cactus, full Cactus plant needs to be harvested?",
        "options": [
          "No, only fully grown leaves are removed leaving the plant intact",
          "Yes, full plant is removed but small cutting cultivated again",
          "Yes, plant is completely harvested each year",
          "No, all leaves removed but plant left"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q10",
        "text": "Which of these is TRUE for biodegradable leather?",
        "options": [
          "There is No Water pollution with Chromium salts",
          "Consumes lot of water for processing",
          "Consumes lot of energy for drying",
          "Emits more carbon to environment"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q11",
        "text": "LCA of leathers indicates?",
        "options": [
          "Biodegradable leather is more sustainable",
          "PU leather is more sturdy",
          "Animal leather requires lesser energy",
          "Leather types cannot be compared"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q12",
        "text": "GHG Carbon emission is lowest in?",
        "options": [
          "Desserto Leather",
          "Animal Leather",
          "PU Leather",
          "Artificial Leather"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q13",
        "text": "Name of bionic chandelier designed by Julian Melchiorri?",
        "options": [
          "Exhale",
          "Breathing leaf",
          "Inhale",
          "Arborea"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q14",
        "text": "What does the bionic chandelier do?",
        "options": [
          "Purifies indoor air by producing oxygen",
          "Decreases moisture content",
          "Produces natural glowing light",
          "Decreases intensity of light"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q15",
        "text": "How many leaves are there in the bionic chandelier?",
        "options": [
          "70",
          "3",
          "24",
          "numerous"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q16",
        "text": "What does the bionic chandelier contain?",
        "options": [
          "Photosynthetic algae",
          "Metallic structure only",
          "Light emitting flourospores",
          "Artificial air purifier"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q17",
        "text": "Why is bionic chandelier connected to life support device?",
        "options": [
          "To provide nutrient to algae",
          "To replenish flourospores",
          "No such unit exists",
          "To remove odor"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q18",
        "text": "Bionic chandelier establishes a symbiotic relationship between?",
        "options": [
          "Object and Human",
          "Human and Environment",
          "Algae and Light",
          "Object and Environment"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q19",
        "text": "Which byproduct of oil refinery is used for roads?",
        "options": [
          "Bitumen",
          "Kerosene",
          "Coal",
          "Asphalt"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q20",
        "text": "Bitumen in asphalt acts as?",
        "options": [
          "Binder material",
          "Coloring material",
          "Base material",
          "Not part of asphalt"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q21",
        "text": "Correct order of waste plastic processing?",
        "options": [
          "Clean - Dry - Shred - Melt",
          "Clean - Melt - Dry - Shred",
          "Dry - Shred - Clean - Melt",
          "Melt - Dry - Clean - Shred"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "waste"
        ]
      },
      {
        "id": "bio-u3-q22",
        "text": "Natural alternative to Bitumen?",
        "options": [
          "Lignin",
          "Cactus powder",
          "Binder enzymes",
          "PET / PP / HDPE"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q23",
        "text": "Which process demonstrated lignin as binding agent?",
        "options": [
          "Pyrolysis",
          "Hydrolysis",
          "Metabolism",
          "Photosynthesis"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q24",
        "text": "Is natural lignin a complete replacement for Bitumen?",
        "options": [
          "No, 50-50 mix demonstrated",
          "Yes, 100% replacement shown",
          "Only 10% can be replaced",
          "Not a suitable alternative"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q25",
        "text": "Solar powered pest control system was developed at?",
        "options": [
          "IIT Kharagpur",
          "IIT Kanpur",
          "IIT Madras",
          "Thyagarajar College of Engg"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "solar"
        ]
      },
      {
        "id": "bio-u3-q26",
        "text": "In solar pest system, what pressurizes liquid?",
        "options": [
          "DC Motor",
          "Solar Panel",
          "AC Motor",
          "Nozzles"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "solar"
        ]
      },
      {
        "id": "bio-u3-q27",
        "text": "How larger spray width achieved?",
        "options": [
          "Use of multiple nozzles",
          "Large solar panel",
          "Low viscosity pesticides",
          "Multiple DC motors"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q28",
        "text": "Administrator of solar pest unit is required to?",
        "options": [
          "Monitor spray module movement",
          "Carry pesticide backpack",
          "Spray manually",
          "Need not be present"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "solar"
        ]
      },
      {
        "id": "bio-u3-q29",
        "text": "Solar pest control system aligns with?",
        "options": [
          "Atmanirbhar Bharat Abhiyan",
          "Skill India",
          "Jan Dhan Yojana",
          "Stand Up India"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "solar"
        ]
      },
      {
        "id": "bio-u3-q30",
        "text": "BioDCM nanoparticle pesticide protects from?",
        "options": [
          "Both bacterial & fungal",
          "Fungal only",
          "None",
          "Bacterial only"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "article"
        ]
      },
      {
        "id": "bio-u3-q31",
        "text": "Leading institute developing BioDCM?",
        "options": [
          "IIT Kharagpur",
          "IIT Bombay",
          "IIT Madras",
          "IIT Kanpur"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q32",
        "text": "Full form of BioDCM?",
        "options": [
          "Bio-Degradable-Carbonoid-Metabolite",
          "Commercial Metabolite",
          "Chemical Molecule",
          "Carbon-Metal Complex"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q33",
        "text": "BioDCM extracted from?",
        "options": [
          "Trichoderma asperellum",
          "Arabidopsis thaliana",
          "Bacillus anthracis",
          "Xanthomonas oryzae"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q34",
        "text": "BioDCM is extracted from?",
        "options": [
          "Fungal strain",
          "Bacterial strain",
          "Virus",
          "Chemically synthesized"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q35",
        "text": "Trichoderma asperellum is a?",
        "options": [
          "Common soil fungus",
          "Crop variety",
          "Bacterium",
          "Virus"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q36",
        "text": "To measure water potential via turgor pressure, which sensors?",
        "options": [
          "Mechanical sensors",
          "Optical sensors",
          "Acoustic sensors",
          "Chemical sensors"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3",
          "potential",
          "water"
        ]
      },
      {
        "id": "bio-u3-q37",
        "text": "To measure geometric structure of plant?",
        "options": [
          "Optical sensors",
          "Mechanical sensors",
          "Chemical sensors",
          "Acoustic sensors"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q38",
        "text": "Sensors that use their own light?",
        "options": [
          "Active optical sensor",
          "Passive optical sensor",
          "Acoustic sensor",
          "Mechanical sensor"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q39",
        "text": "Sensors useful to measure nitrogen content?",
        "options": [
          "Optical sensors",
          "Mechanical sensors",
          "Chemical sensors",
          "Acoustic sensors"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q40",
        "text": "Device giving real-time glucose data?",
        "options": [
          "Continuous Glucose Monitor",
          "Glucometer",
          "Diabetescare",
          "Canadian Glucose Machine"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q41",
        "text": "Why use CGM?",
        "options": [
          "To Monitor Blood Glucose level",
          "To inject insulin",
          "To check cholesterol",
          "To monitor genetic syndrome"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q42",
        "text": "Sensor life of Freestyle Navigator?",
        "options": [
          "5 days",
          "10 days",
          "8 days",
          "6 days"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q43",
        "text": "DexCom 7 Plus needs calibration?",
        "options": [
          "Every 12 hours",
          "Every 15 days",
          "Every 12 days",
          "Every 15 hours"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q44",
        "text": "In 1985 PUMA 560 robot placed needle for ______ biopsy?",
        "options": [
          "Brain",
          "Lung",
          "Heart",
          "Skin"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q45",
        "text": "Robots first introduced in ______ with laparoscopic surgery?",
        "options": [
          "1987",
          "2001",
          "1988",
          "1897"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q46",
        "text": "Robotic surgery means?",
        "options": [
          "Microsurgery performed via robot-controlled hands",
          "Robot does surgery automatically",
          "Microsurgery remotely done",
          "Surgery for robots"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q47",
        "text": "Retractor system present in which robot type?",
        "options": [
          "Passive",
          "Manual",
          "Active",
          "Both Passive and Active"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q48",
        "text": "Name of a robot used in medical technology?",
        "options": [
          "PUMA 560",
          "ROMA 560",
          "DOLLY 650",
          "ROBO 110"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      },
      {
        "id": "bio-u3-q49",
        "text": "DexCom 7 Plus is a?",
        "options": [
          "CGM available in Market",
          "Robot for brain surgery",
          "Medical software",
          "Heart monitoring system"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Biology - Unit 3",
        "tags": [
          "biology",
          "unit-3"
        ]
      }
    ]
  },
  {
    "id": "math-u1",
    "name": "Unit 1 - Matrices",
    "title": "Unit 1 - Matrices",
    "subject": "Maths",
    "category": "Engineering Mathematics",
    "unit": 1,
    "cycle": "physics",
    "description": "Maths practice quiz for Unit 1. Total 20 questions.",
    "difficulty": "medium",
    "tags": [
      "maths",
      "physics",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 20,
    "questions": [
      {
        "id": "math-u1-q1",
        "text": "1. If every minor of order 3 of matrix A is zero, then rank of A is",
        "options": [
          "3",
          "0",
          "less than 3",
          "none of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q2",
        "text": "2. Rank of an identity matrix of order 4 is",
        "options": [
          "4",
          "0",
          "1",
          "none of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q3",
        "text": "3. If the rank of a matrix A is 3 then the rank of transpose of A is",
        "options": [
          "less than 3",
          "equal to 3",
          "greater than 3",
          "none"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q4",
        "text": "4. If A is 3x4 matrix the maximum possible value of the rank A is",
        "options": [
          "4",
          "3",
          "2",
          "0"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q5",
        "text": "5. Let AX = B be a system of 3 linear equations in 3 unknowns and Ï(A) = Ï(A : B) = 3, then the system of equations is",
        "options": [
          "inconsistent with no solution",
          "has two solutions",
          "consistent and has infinite solutions",
          "consistent and has a unique solution"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q6",
        "text": "6. If rank of a coefficient matrix and rank of the augmented matrix are equal then system is",
        "options": [
          "inconsistent",
          "Consistent",
          "equal",
          "none"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q7",
        "text": "7. Rank of the matrix [[2,0,0,0],[0,2,0,0],[0,0,1,0],[0,0,10,10]] is",
        "options": [
          "1",
          "2",
          "4",
          "3"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q8",
        "text": "8. If A = [4 3 2 1; 0 1 2 4; 0 0 (k/3 -6) 2] then the value of k for which AX = B is inconsistent is",
        "options": [
          "18",
          "10",
          "4",
          "3"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q9",
        "text": "9. Find the rank of the matrix A = [[1,3,5],[4,6,7],[1,2,2]]",
        "options": [
          "3",
          "2",
          "1",
          "0"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q10",
        "text": "10. Given A = [[2, -0.1],[0,3]] and A^{-1} = [[1/2, a],[0, b]] then find a + b",
        "options": [
          "6/20",
          "7/20",
          "8/20",
          "5/20"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q11",
        "text": "11. The value of k for which the following equations have infinite solutions is",
        "options": [
          "2",
          "3",
          "-3",
          "1"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q12",
        "text": "12. The system of equations x + 2y + z = 9, 2x + y + 3z = 7 can be expressed as",
        "options": [
          "[1 2 1; 2 1 3] = [9 7]^T[x y z]^T (format A)",
          "[1 2 1; 2 1 3][9 7]^T  = [x y z]^T (format B)",
          "[1 2 1; 2 1 3][x y z]^T = [9 7]^T (format C)",
          "none"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q13",
        "text": "13. If 3x + 2y + z = 0, x + 4y + z = 0, 2x + y + 4z = 0, then the system of equations",
        "options": [
          "it is inconsistent",
          "it has only the trivial solution x=0, y=0, z=0",
          "it can be reduced to a single equation and so a solution does not exist",
          "determinant of the matrix of coefficient is zero"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q14",
        "text": "14. If A is a square matrix such that A A' = I, then value of A' A is",
        "options": [
          "A^2",
          "I",
          "A^{-1}",
          "0"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q15",
        "text": "15. If every minor of order r of a matrix A is zero, then rank of A is",
        "options": [
          "greater than r",
          "equal to r",
          "less than or equal to r",
          "less than"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q16",
        "text": "16. The rank of matrix [[2, -1, 3, 1],[1, 4, -2, 1],[5, 2, 4, 2]] is",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q17",
        "text": "17. If rank(A) = 2, rank(B) = 3 then rank(AB) is",
        "options": [
          "equal to 6",
          "not equal to 6",
          "0",
          "one"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1"
        ]
      },
      {
        "id": "math-u1-q18",
        "text": "18. If the rank of a matrix A is 3 then the rank of transpose of A is",
        "options": [
          "less than 3",
          "equal to 3",
          "greater than 3",
          "equal to 0"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q19",
        "text": "19. If a matrix A is reduced to row echelon form then rank of the matrix is",
        "options": [
          "number of zero rows",
          "number of non-zero rows",
          "total number of rows",
          "none"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      },
      {
        "id": "math-u1-q20",
        "text": "20. If A is 5 x 4 matrix the maximum possible value of the rank A is",
        "options": [
          "5",
          "4",
          "3",
          "0"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 1",
        "tags": [
          "maths",
          "unit-1",
          "matrix"
        ]
      }
    ]
  },
  {
    "id": "math-u2",
    "name": "Unit 2 - Eigenvalues & Eigenvectors",
    "title": "Unit 2 - Eigenvalues & Eigenvectors",
    "subject": "Maths",
    "category": "Engineering Mathematics",
    "unit": 2,
    "cycle": "physics",
    "description": "Maths practice quiz for Unit 2. Total 20 questions.",
    "difficulty": "medium",
    "tags": [
      "maths",
      "physics",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 20,
    "questions": [
      {
        "id": "math-u2-q1",
        "text": "1. The characteristic equation of the matrix A = [[4,1],[1,4]] is",
        "options": [
          "Î»^2 + 8Î» - 15 = 0",
          "-Î»^2 - 8Î» + 15 = 0",
          "Î»^2 - 8Î» + 15 = 0",
          "-Î»^2 + 8Î» + 15 = 0"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "math-u2-q2",
        "text": "2. The eigenvalues of a real symmetric matrix are",
        "options": [
          "Always complex",
          "Always imaginary",
          "Always zero",
          "Always real"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix",
          "eigenvalue",
          "values"
        ]
      },
      {
        "id": "math-u2-q3",
        "text": "3. If 5 is one of the eigenvalues of A, then 25 is an eigenvalue of which matrix?",
        "options": [
          "A + I",
          "A^2",
          "A^{-1}",
          "2A"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix",
          "eigenvalue",
          "values"
        ]
      },
      {
        "id": "math-u2-q4",
        "text": "4. The sum and product of the eigenvalues of the matrix [[2,-3],[4,-2]] are",
        "options": [
          "0 and 8",
          "-4 and -20",
          "0 and -20",
          "-4 and 8"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix",
          "eigenvalue",
          "values"
        ]
      },
      {
        "id": "math-u2-q5",
        "text": "5. The eigenvalues of the inverse of A = [[3,2],[2,3]] are",
        "options": [
          "1 and 5",
          "3 and 3",
          "1 and 1/5",
          "2 and 4"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "eigenvalue",
          "values"
        ]
      },
      {
        "id": "math-u2-q6",
        "text": "6. If matrix A has eigenvalues 1, 3 and 5, then tr(A) =",
        "options": [
          "15",
          "8",
          "9",
          "5"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix",
          "eigenvalue",
          "values"
        ]
      },
      {
        "id": "math-u2-q7",
        "text": "7. The power method estimates",
        "options": [
          "All eigenvalues",
          "All eigenvectors",
          "Determinant",
          "Dominant eigenvalue"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2"
        ]
      },
      {
        "id": "math-u2-q8",
        "text": "8. In each iteration of the Power Method, the next vector is obtained by",
        "options": [
          "Multiplying the matrix with the current vector",
          "Multiplying the current vector by the inverse of the matrix",
          "Taking the transpose of the matrix",
          "Solving a linear system"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2"
        ]
      },
      {
        "id": "math-u2-q9",
        "text": "9. Which matrix is likely to converge using the Power Method?",
        "options": [
          "[[2,0],[0,2]]",
          "[[0,1],[1,0]]",
          "[[-1,0],[0,1]]",
          "[[5,2],[1,3]]"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "math-u2-q10",
        "text": "10. Consider A = [[2,1],[1,2]]. Then _____ is the dominant eigenvalue of A.",
        "options": [
          "1",
          "2",
          "3",
          "0"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "eigenvalue"
        ]
      },
      {
        "id": "math-u2-q11",
        "text": "11. Jacobi's method is used to find",
        "options": [
          "Solution of ODEs",
          "Eigenvalues of symmetric matrices",
          "Inverse of matrix",
          "Determinant"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2"
        ]
      },
      {
        "id": "math-u2-q12",
        "text": "12. In Jacobi's method, the matrix becomes",
        "options": [
          "Upper triangular",
          "Tri-diagonal",
          "Diagonal",
          "Skew-symmetric"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "math-u2-q13",
        "text": "13. Given a symmetric matrix A = [[a11,a12],[a21,a22]], after the first Jacobi rotation, the goal is to",
        "options": [
          "Eliminate the entries a12 and a21",
          "Eliminate the entry a11",
          "Make the matrix singular",
          "Find the determinant"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "math-u2-q14",
        "text": "14. In Jacobi's method the rotation angle Î¸ is typically determined from",
        "options": [
          "Based on the determinant",
          "From the trace of the matrix",
          "From the off-diagonal elements using tan(2Î¸)",
          "From the matrix norm"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2"
        ]
      },
      {
        "id": "math-u2-q15",
        "text": "15. The Givens rotation targets _____ elements at a time.",
        "options": [
          "One element",
          "One row and one column",
          "One off-diagonal element",
          "All elements in a row"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2"
        ]
      },
      {
        "id": "math-u2-q16",
        "text": "16. The purpose of applying the Givens rotation to a matrix is to",
        "options": [
          "Increase its trace",
          "Reduce it to tridiagonal form",
          "Make all elements zero",
          "Make it symmetric"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "math-u2-q17",
        "text": "17. In Givens' method, the rotation angle Î¸ is typically determined using the formula",
        "options": [
          "tan(2Î¸) = 2a_{ij}/(a_{ii}-a_{jj})",
          "tan(Î¸) = a_{12}/a_{13}",
          "tan(2Î¸) = 2a_{ij}/(a_{ii}+a_{jj})",
          "tan(Î¸) = a_{13}/a_{12}"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "formula"
        ]
      },
      {
        "id": "math-u2-q18",
        "text": "18. For A= [[1,2,3],[2,1,2],[3,2,1]] when a Given's rotation is applied to eliminate A13 = 3 while maintaining symmetry, another element that becomes zero automatically is",
        "options": [
          "A31",
          "A12",
          "A23",
          "A22"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2"
        ]
      },
      {
        "id": "math-u2-q19",
        "text": "18. A diagonalized matrix has:",
        "options": [
          "Only zero eigenvalues",
          "Zero determinant",
          "Diagonal elements as eigenvalues",
          "Only real eigenvectors"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      },
      {
        "id": "math-u2-q20",
        "text": "20. Diagonalization of a matrix can be applicable for:",
        "options": [
          "Solving ODEs",
          "Computing powers of matrix",
          "Matrix inversion",
          "Rank calculation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 2",
        "tags": [
          "maths",
          "unit-2",
          "matrix"
        ]
      }
    ]
  },
  {
    "id": "math-u3",
    "name": "Unit 3 - Curvature & Radius of Curvature",
    "title": "Unit 3 - Curvature & Radius of Curvature",
    "subject": "Maths",
    "category": "Engineering Mathematics",
    "unit": 3,
    "cycle": "physics",
    "description": "Maths practice quiz for Unit 3. Total 20 questions.",
    "difficulty": "medium",
    "tags": [
      "maths",
      "physics",
      "unit-3"
    ],
    "version": "1.0.0",
    "questionsCount": 20,
    "questions": [
      {
        "id": "math-u3-q1",
        "text": "1. The derivative of arc S for the curve y = f(x) is dS/dx = ________",
        "options": [
          "1 + (dx/dy)Â²",
          "âˆš(1 + (dy/dx)Â²)",
          "âˆš(1 + dÂ²y/dxÂ²)",
          "1 + dx/dy"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3",
          "derivative"
        ]
      },
      {
        "id": "math-u3-q2",
        "text": "2. The radius of curvature for the curve y = eË£ at the point where it crosses the y-axis is ________",
        "options": [
          "âˆš2",
          "2âˆš2",
          "âˆš2 / 2",
          "2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q3",
        "text": "3. The derivative of arc S for the curve x = f(t), y = g(t) is dS/dt = ________",
        "options": [
          "(dx/dt) + (dy/dt)",
          "âˆš((dx/dt)Â² + (dy/dt)Â²)",
          "(dx/dt)Â² + (dy/dt)Â²",
          "âˆš((dx/dt)Â² âˆ’ (dy/dt)Â²)"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3",
          "derivative"
        ]
      },
      {
        "id": "math-u3-q4",
        "text": "4. The derivative of arc S for the curve r = f(Î¸) is dS/dÎ¸ = ________",
        "options": [
          "âˆš(rÂ² + (dr/dÎ¸)Â²)",
          "r + (dr/dÎ¸)Â²",
          "(r)Â² âˆ’ (dr/dÎ¸)Â²",
          "(r)Â² + (dr/dÎ¸)Â²"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3",
          "derivative"
        ]
      },
      {
        "id": "math-u3-q5",
        "text": "5. The derivative of arc S for the curve r = f(Î¸) is dS/dÎ¸ = ________",
        "options": [
          "âˆš(1 + (r dÎ¸/dr)Â²)",
          "(r)Â² + (dr/dÎ¸)Â²",
          "âˆš(rÂ² + (dr/dÎ¸)Â²)",
          "r + (dr/dÎ¸)Â²"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3",
          "derivative"
        ]
      },
      {
        "id": "math-u3-q6",
        "text": "6. The radius of curvature for the curve x = f(t), y = g(t) is Ï = ________",
        "options": [
          "{((xâ€²)Â² + (yâ€²)Â²)Â³/Â²} / (xâ€²yâ€³ âˆ’ xâ€³yâ€²)",
          "{((xâ€²)Â² âˆ’ (yâ€²)Â²)Â³/Â²} / (xâ€²yâ€³ âˆ’ xâ€³yâ€²)",
          "{((xâ€²) + (yâ€²))Â³/Â²} / (xâ€²yâ€³ âˆ’ xâ€³yâ€²)",
          "{((xâ€²)Â² + (yâ€²)Â²)Â³/Â²} / (2xâ€²yâ€³ âˆ’ xâ€³yâ€²)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q7",
        "text": "7. If Ï† is the angle between the tangent and radius vector at any point on the curve r = f(Î¸) then tanÏ† = ________",
        "options": [
          "dr/ds",
          "dÎ¸/ds",
          "r dÎ¸/dr",
          "r dÎ¸/ds"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q8",
        "text": "8. The radius of curvature for the curve r = f(Î¸) is Ï = ________",
        "options": [
          "{(rÂ² + (râ‚)Â²)Â³/Â²} / |rÂ² + 2(râ‚)Â² âˆ’ r râ‚‚|",
          "{(rÂ² + (râ‚)Â²)Â²/Â³} / |rÂ² + 2(râ‚)Â² âˆ’ r râ‚‚|",
          "{(rÂ² + (râ‚)Â³)Â³/Â²} / |rÂ² + 2(râ‚)Â² + r râ‚‚|",
          "{(rÂ² + (râ‚)Â²)Â³/Â²} / |rÂ² âˆ’ 2(râ‚)Â² âˆ’ r râ‚‚|"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q9",
        "text": "9. The derivative of arc S for the curve x = f(y) is dS/dy = ________",
        "options": [
          "âˆš(1 + (dx/dy)Â²)",
          "âˆš(1 + (dy/dx)Â²)",
          "âˆš(1 + dÂ²y/dxÂ²)",
          "âˆš(1 + dx/dy)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3",
          "derivative"
        ]
      },
      {
        "id": "math-u3-q10",
        "text": "10. Curvature of a straight line is ________",
        "options": [
          "3",
          "1",
          "2",
          "0"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q11",
        "text": "11. The angle between the radius vector and the tangent for the curve r = 2 sin Î¸ is ________",
        "options": [
          "Ï€/4 + Î¸",
          "Ï€ âˆ’ Î¸",
          "Î¸",
          "Ï€/2 + Î¸"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q12",
        "text": "12. The radius of curvature for the curve y = f(x) is Ï = ________",
        "options": [
          "(1 + yâ‚Â²)Â³/Â² / yâ‚‚",
          "(1 âˆ’ yâ‚Â²)Â³/Â² / yâ‚‚",
          "(1 + yâ‚‚Â²)Â³/Â² / yâ‚‚",
          "(1 + yâ‚Â²)Â² / yâ‚‚"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q13",
        "text": "13. The radius of curvature for the curve x = eáµ—, y = eâ»áµ— at t = 0 is ________",
        "options": [
          "2",
          "âˆš3",
          "1",
          "âˆš2"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q14",
        "text": "14. If f :|1 4| â†’ R is a differentiable function and f(2) = f(3) then ________â€‹",
        "options": [
          "fâ€²(c) â‰  0 for some c âˆˆ (2,3)",
          "fâ€²(c) = 0 for some c âˆˆ (1,4)",
          "fâ€²(c) = 0 for some c âˆˆ (1,2)",
          "fâ€²(c) = 0 for some c âˆˆ (3,4)"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q15",
        "text": "15. Two polar curves intersect orthogonally if ________",
        "options": [
          "tanÏ†â‚ Â· tanÏ†â‚‚ = 1",
          "tanÏ†â‚ Â· tanÏ†â‚‚ = Ï€/2",
          "tanÏ†â‚ + tanÏ†â‚‚ = 1",
          "tanÏ†â‚ Â· tanÏ†â‚‚ = âˆ’1"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q16",
        "text": "16. The value of c got by applying Lagrangeâ€™s mean value theorem to the function f(x) = log(x) in [1,e] is ________",
        "options": [
          "e âˆ’ 1",
          "1",
          "e + 1",
          "e"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q17",
        "text": "17. The value of c got by applying Lagrangeâ€™s mean value theorem to the function f(x) = xÂ² in [0,4] is ________",
        "options": [
          "3",
          "4",
          "2",
          "1"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q18",
        "text": "18. The value of c got by applying Lagrangeâ€™s mean value theorem to the function f(x) = eË£ in [0,1] is ________â€‹",
        "options": [
          "e",
          "1",
          "log(e âˆ’ 1)",
          "e âˆ’ 1"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q19",
        "text": "19. The polar form of the cartesian equation xÂ² + yÂ² = 9 is ________",
        "options": [
          "rÂ² = 81",
          "r = 3",
          "r sin Î¸ = 3",
          "r = 9"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      },
      {
        "id": "math-u3-q20",
        "text": "20. The radius of curvature of the curve y = xÂ² when x = 0 is ________",
        "options": [
          "1/2",
          "5",
          "1/âˆš2",
          "2"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 3",
        "tags": [
          "maths",
          "unit-3"
        ]
      }
    ]
  },
  {
    "id": "math-u4",
    "name": "Unit 4 - Partial Differentiation",
    "title": "Unit 4 - Partial Differentiation",
    "subject": "Maths",
    "category": "Engineering Mathematics",
    "unit": 4,
    "cycle": "physics",
    "description": "Maths practice quiz for Unit 4. Total 20 questions.",
    "difficulty": "medium",
    "tags": [
      "maths",
      "physics",
      "unit-4"
    ],
    "version": "1.0.0",
    "questionsCount": 20,
    "questions": [
      {
        "id": "math-u4-q1",
        "text": "1. If u = y^x then âˆ‚u/âˆ‚y =",
        "options": [
          "y^x",
          "y^x logy",
          "y^x log(x)",
          "xy^(x-1)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q2",
        "text": "2. If f(x,y,z) = e^(xyz) then f_x(2,2,2) =",
        "options": [
          "4e^8",
          "2e^8",
          "8e^2",
          "4"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q3",
        "text": "3. Given u = x + y, v = xy then âˆ‚(u,v)/âˆ‚(x,y)=",
        "options": [
          "x + y",
          "0",
          "x - y",
          "1"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q4",
        "text": "4. If f(x,y) = x + y, where x = sint, y = cost then df/dt at t = Ï€/2 is",
        "options": [
          "âˆ’1",
          "âˆ’2",
          "âˆš2",
          "0"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q5",
        "text": "5. If x = rcosÎ¸, y = rsinÎ¸ then the value of âˆ‚(x,y)/âˆ‚(r,Î¸) is",
        "options": [
          "r",
          "1",
          "0",
          "-r"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q6",
        "text": "6. If r=fxx, s=fxy, t=fyy, then f(x,y) has minimum at (a,b) if,",
        "options": [
          "rt - sÂ² > 0 & r < 0 at (a,b)",
          "rt - sÂ² < 0 & r > 0 at (a,b)",
          "rt - sÂ² > 0 & r > 0 at (a,b)",
          "rt - sÂ² < 0 & r > 0 at (a,b)"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q7",
        "text": "7. For the function f(x,y) = xÂ³yÂ²(1 - x - y)) one of the critical point is",
        "options": [
          "(1,1)",
          "(3/5, 2/5)",
          "(1/2, 1/3)",
          "(1, 0)"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q8",
        "text": "8. If (0, 0) is the critical point of f(x,y) = xâ´ + yâ´ - xÂ² - yÂ² + 1 then which of the following is true?",
        "options": [
          "at (0,0) f is maximum",
          "at (0,0) f is minimum",
          "At (0,0) f is neither maximum nor minimum",
          "Î”t (0,0) f_xx f_yy - (f_xy)Â² = 0"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q9",
        "text": "9. If u = xÂ³ + yÂ³, then âˆ‚Â²u/âˆ‚xâˆ‚y is",
        "options": [
          "3",
          "0",
          "3x + 3y",
          "âˆ’3"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q10",
        "text": "10. If x(y^3) + xÂ²y = 2 is the equation of the curve, then the slope of the tangent at (1,1) is",
        "options": [
          "âˆ’3",
          "âˆ’3/4",
          "4",
          "âˆ’4/4"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q11",
        "text": "11. If r = f_xx, s = f_xy, t = f_yy, then f(x,y) has maximum at (a,b) if,",
        "options": [
          "rt - sÂ² > 0 & r < 0 at (a,b)",
          "rt - sÂ² < 0 & r < 0 at (a,b)",
          "rt - sÂ² > 0 & r > 0 at (a,b)",
          "rt - sÂ² < 0 & r > 0 at (a,b)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q12",
        "text": "12. If u = x + y and v = x - y the value of Î»(u,v/x,y) is",
        "options": [
          "2",
          "âˆ’2",
          "âˆ’1",
          "1"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q13",
        "text": "13. If u = y^x then âˆ‚u/âˆ‚x =",
        "options": [
          "y^x logy",
          "1/y^x logy",
          "xy^(xâˆ’1)",
          "y^x"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q14",
        "text": "14. If f(x,y) = sin(x) + cos(y) + xyÂ², where x = cos(t), y = sin(t), then df/dt at t = Ï€/2 is",
        "options": [
          "2",
          "âˆ’2",
          "âˆ’1",
          "0"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q15",
        "text": "15. If r = f_xx, s = f_xy, t = f_yy, then f(x,y) has neither maximum nor minimum at (a,b) if,",
        "options": [
          "rt - sÂ² > 0 & r < 0 at (a,b)",
          "rt - sÂ² < 0 & r < 0 at (a,b)",
          "rt - sÂ² > 0 & r > 0 at (a,b)",
          "rt - sÂ² < 0 at (a,b)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q16",
        "text": "16. If p = x + y + z, q = y + z, r = z then the value of âˆ‚(p,q,r)/âˆ‚(x,y,z) is",
        "options": [
          "âˆ’1",
          "1",
          "0",
          "2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q17",
        "text": "17. If u = 3xÂ²yz + 4xz - 7, then the value of u_xx at (1,1,0) is",
        "options": [
          "4",
          "0",
          "3",
          "5"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q18",
        "text": "18. If u = xÂ² - yÂ², x = 2r - 3s + 4, y = âˆ’r + 8s - 5 then âˆ‚u/âˆ‚r =",
        "options": [
          "4x - 2y",
          "0",
          "x - y",
          "4x + 2y"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q19",
        "text": "19. If u = 5(x^4)y - 7xyz + 9xy, then the value of f_xx at (1,0,1) is",
        "options": [
          "21",
          "11",
          "22",
          "0"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      },
      {
        "id": "math-u4-q20",
        "text": "20. Given f_xx = 6x, f_xy = 0, f_yy = 6y then the stationary point (âˆ’1, 2) of f is",
        "options": [
          "A point of maximum",
          "A point of minimum",
          "a saddle point",
          "Can't decide"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 4",
        "tags": [
          "maths",
          "unit-4"
        ]
      }
    ]
  },
  {
    "id": "math-u5",
    "name": "Unit 5 - Multiple Integrals",
    "title": "Unit 5 - Multiple Integrals",
    "subject": "Maths",
    "category": "Engineering Mathematics",
    "unit": 5,
    "cycle": "physics",
    "description": "Maths practice quiz for Unit 5. Total 20 questions.",
    "difficulty": "medium",
    "tags": [
      "maths",
      "physics",
      "unit-5"
    ],
    "version": "1.0.0",
    "questionsCount": 20,
    "questions": [
      {
        "id": "math-u5-q1",
        "text": "1. The value of âˆ«â‚€Â¹ âˆ«â‚€Ë£ dy dx is",
        "options": [
          "1",
          "2",
          "0",
          "1/2"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q2",
        "text": "2. The value of âˆ«â‚€Â¹ âˆ«â‚€^âˆšx dydx =",
        "options": [
          "2/3",
          "3/2",
          "1/3",
          "3"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q3",
        "text": "3. The value of âˆ«â‚€^(Ï€/2) âˆ«â‚Â² r dr dÎ¸ =",
        "options": [
          "Ï€/4",
          "Ï€/2",
          "3Ï€/2",
          "3Ï€/4"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q4",
        "text": "4. Which of the following formula can be used to find area of a plane region in the cartesian form?",
        "options": [
          "A = âˆ¬ x dx dy",
          "A = âˆ¬ y dx dy",
          "A = âˆ¬ f(x,y) dx dy",
          "A = âˆ¬ dx dy"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5",
          "formula"
        ]
      },
      {
        "id": "math-u5-q5",
        "text": "5. The value of âˆ«â‚‹â‚Â¹ âˆ«â‚€Â¹ âˆ«â‚‹â‚â° dx dy dz =",
        "options": [
          "2",
          "0",
          "-1",
          "1"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q6",
        "text": "6. âˆ«â‚€Â¹ âˆ«â‚€^(x^2) dy dx represents",
        "options": [
          "The area bounded by the parabola y = xÂ², the line x = 1 and the x-axis",
          "The area bounded by the parabolas y = xÂ² and yÂ² = x",
          "The area bounded by the parabola y = xÂ², the line y = 1 and the y = axis",
          "The area bounded by the parabola y = xÂ², the line y = 1 and the x = axis"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q7",
        "text": "7. âˆ«â‚€Â¹ âˆ«â‚€Ë£ eÊ¸ dy dx =",
        "options": [
          "e + 2",
          "e",
          "e - 2",
          "2e"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q8",
        "text": "8. The value of âˆ«â‚€^c âˆ«â‚€^b âˆ«â‚€^a dz dy dx is",
        "options": [
          "ab",
          "c",
          "ab/2c",
          "abc"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q9",
        "text": "9. Area of a region R in terms of polar co-ordinate is",
        "options": [
          "A = âˆ¬_R r dr dÎ¸",
          "A = âˆ¬_R dr dÎ¸",
          "A = âˆ¬_R rÂ² dr dÎ¸",
          "A = âˆ¬_R (r + 1) dr dÎ¸"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q10",
        "text": "10. The value of âˆ«â‚€Â¹ âˆ«â‚€Â² xy dx dy is",
        "options": [
          "2",
          "4",
          "0",
          "1"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q11",
        "text": "11. After changing the order of integration, the integral value of âˆ«â‚€^âˆž âˆ«â‚“^âˆž e^(-y)/y dy dx is same as",
        "options": [
          "âˆ«â‚€^âˆž âˆ«â‚€^y (e^(-y))/y dx.dy",
          "âˆ«â‚€^âˆž âˆ«â‚€^âˆž e^(-y)/y dx.dy",
          "âˆ«â‚€^x âˆ«â‚€^y e^(-y)/y dx.dy",
          "âˆ«â‚€^1 âˆ«â‚“^âˆž e^(-y)/y dx.dy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5",
          "integral"
        ]
      },
      {
        "id": "math-u5-q12",
        "text": "12. In polar form, the integral âˆ«â‚€^âˆž âˆ«â‚€^âˆž e^(-(xÂ²+yÂ²)) dxdy is equal to",
        "options": [
          "âˆ«â‚€^(Ï€/2) âˆ«â‚€^âˆž e^(-rÂ²) r dr dÎ¸",
          "âˆ«â‚€^(2Ï€) âˆ«â‚€^âˆž e^(-rÂ²) dr dÎ¸",
          "âˆ«â‚€^(Ï€/2) âˆ«â‚€^âˆž e^(-(rÂ² + Î¸Â²)) dr dÎ¸",
          "âˆ«â‚€^Ï€ âˆ«â‚€^âˆž e^(-r) r dr dÎ¸"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5",
          "integral"
        ]
      },
      {
        "id": "math-u5-q13",
        "text": "13. The value of Î“(1/2) =",
        "options": [
          "âˆšÏ€/2",
          "âˆšÏ€",
          "âˆšÏ€/3",
          "Ï€/2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q14",
        "text": "14. Which of the following is true?",
        "options": [
          "Î“(n) = Î“(n+1)",
          "Î“(n+1) = nÎ“(n)",
          "Î“(n+1) = n + 2Î“(n)",
          "Î“(n+2) = nÎ“(n)"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q15",
        "text": "15. The value of âˆ«â‚€^(Ï€/2) sinÂ³x cos^4 x dx is",
        "options": [
          "3Ï€/280",
          "2/35",
          "Ï€âˆšÏ€/35",
          "35/27"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q16",
        "text": "16. The value of Î²(3, 2) is:",
        "options": [
          "1/12",
          "1/2",
          "1/10",
          "1/24"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q17",
        "text": "17. For any m > 0, Î²(m, 1) =",
        "options": [
          "1",
          "m",
          "0",
          "1/m"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q18",
        "text": "18. If m, n > 0 then Î²(m,n+1)/Î²(m+1,n) equals",
        "options": [
          "m/n",
          "n/m",
          "1",
          "0"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q19",
        "text": "19. The value Î²(1/2, 1/2) is",
        "options": [
          "1",
          "-1",
          "Ï€",
          "âˆšÏ€"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      },
      {
        "id": "math-u5-q20",
        "text": "20. The value of âˆ«â‚€^âˆž e^(-xÂ²) dx is",
        "options": [
          "âˆšÏ€",
          "(âˆšÏ€)/2",
          "âˆšÏ€/2",
          "Ï€/2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "Maths - Unit 5",
        "tags": [
          "maths",
          "unit-5"
        ]
      }
    ]
  },
  {
    "id": "ess-u1",
    "name": "Unit 1",
    "title": "Unit 1",
    "subject": "ESS",
    "category": "Environmental Studies & Sustainability",
    "unit": 1,
    "cycle": "physics",
    "description": "ESS practice quiz for Unit 1. Total 196 questions.",
    "difficulty": "medium",
    "tags": [
      "ess",
      "physics",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 196,
    "questions": [
      {
        "id": "ess-u1-q1",
        "text": "Which of the following is not an abiotic component of an ecosystem?",
        "options": [
          "Bacteria",
          "Soil",
          "Water",
          "Temperature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q2",
        "text": "In the 10% law of energy flow, if plants capture 10,000 kcal of energy, how much will be available to herbivores?",
        "options": [
          "10 kcal",
          "5,000 kcal",
          "1000 kcal",
          "1,000 kcal"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q3",
        "text": "Which of the following is a biotic component of an ecosystem?",
        "options": [
          "Temperature",
          "Fungi",
          "Light",
          "Water"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q4",
        "text": "The primary source of energy driving ecological cycles is:",
        "options": [
          "Soil minerals",
          "Solar radiation",
          "Water cycle",
          "Wind"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q5",
        "text": "The second law of thermodynamics explains why:",
        "options": [
          "Energy transfer between trophic levels is inefficient",
          "Energy can be recycled in ecosystems",
          "Decomposers cannot recycle minerals",
          "Nutrients are lost in food chains"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "thermodynamics"
        ]
      },
      {
        "id": "ess-u1-q6",
        "text": "Which ecosystem has the highest net primary productivity per unit area?",
        "options": [
          "Open ocean",
          "Tropical rainforest",
          "Desert scrub",
          "Coral reefs"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q7",
        "text": "The pyramids of number in a grassland ecosystem is usually:",
        "options": [
          "Irregular",
          "Inverted",
          "Upright",
          "Spindle-shaped"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q8",
        "text": "Which one of the following statements is false?",
        "options": [
          "Herbivores are primary consumers",
          "Energy flow in an ecosystem is unidirectional",
          "Matter cycles within an ecosystem",
          "Decomposers are absent in aquatic ecosystems"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q9",
        "text": "A self-sustaining natural ecosystem is:",
        "options": [
          "Garden",
          "Agricultural field",
          "Pond",
          "Aquarium"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q10",
        "text": "Which process in the ecosystem directly connects biotic and abiotic components?",
        "options": [
          "Predation",
          "Competition",
          "Parasitism",
          "Photosynthesis"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q11",
        "text": "Which ecological pyramid can never be inverted?",
        "options": [
          "Pyramid of energy",
          "All pyramids",
          "Pyramid of biomass",
          "Pyramid of number"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q12",
        "text": "In a forest ecosystem, primary consumers are:",
        "options": [
          "Omnivores",
          "Decomposers",
          "Herbivores",
          "Carnivores"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q13",
        "text": "The most stable ecosystem is:",
        "options": [
          "Forest",
          "Ocean",
          "Grassland",
          "Desert"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q14",
        "text": "Which of the following represents the correct sequence of energy flow?",
        "options": [
          "Sun → Producer → Secondary consumer → Primary consumer → Decomposer",
          "Sun → Primary consumer → Producer → Decomposer → Secondary consumer",
          "Producer → Sun → Primary consumer → Secondary consumer → Decomposer",
          "Sun → Producer → Primary consumer → Secondary consumer → Decomposer"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q15",
        "text": "Which term refers to the maximum energy available to a consumer population after respiration losses of producers?",
        "options": [
          "Biomass productivity",
          "Gross primary productivity (GPP)",
          "Secondary productivity",
          "Net primary productivity (NPP)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q16",
        "text": "In ecological succession, the first species to colonize a barren area are called:",
        "options": [
          "Pioneer species",
          "Climax community",
          "Secondary species",
          "Keystone species"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q17",
        "text": "The ecosystem where decomposers play the most significant role in recycling nutrients is:",
        "options": [
          "Tundra",
          "Desert",
          "Open ocean",
          "Forest floor"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q18",
        "text": "Which factor limits energy flow efficiency between trophic levels?",
        "options": [
          "Abundance of producers",
          "Herbivore population size",
          "Nutrient cycling",
          "Heat loss through respiration"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q19",
        "text": "The sequence of organisms through which energy flows in an ecosystem is called:",
        "options": [
          "Ecological succession",
          "Food web",
          "Food pyramid",
          "Food chain"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q20",
        "text": "Which of the following represents a grazing food chain?",
        "options": [
          "Grass → Grasshopper → Frog → Snake",
          "Dead plants → Fungi → Bacteria",
          "Algae → Zooplankton → Fish",
          "Lion → Hyena → Vulture"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q21",
        "text": "The interconnected network of food chains in an ecosystem is known as:",
        "options": [
          "Food web",
          "Food pyramid",
          "Trophic level",
          "Food chain"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q22",
        "text": "In a food chain, the green plants are always:",
        "options": [
          "Producers",
          "Secondary consumers",
          "Decomposers",
          "Primary consumers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q23",
        "text": "The largest artificial ecosystem on Earth is:",
        "options": [
          "Urban cities",
          "Reservoirs",
          "Aquarium",
          "Agricultural fields"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q24",
        "text": "Which ecological pyramid is always upright?",
        "options": [
          "Pyramid of energy",
          "All pyramids",
          "Pyramid of biomass",
          "Pyramid of number"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "ess-u1-q25",
        "text": "In a food pyramid, the largest number of organisms is found at the:",
        "options": [
          "Top carnivore level",
          "Producer level",
          "Tertiary consumer level",
          "Secondary consumer level"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q26",
        "text": "Which of the following organisms occupies the highest trophic level in a food chain?",
        "options": [
          "Top carnivores",
          "Decomposers",
          "Herbivores",
          "Producers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q27",
        "text": "In a detritus food chain, the primary source of energy is:",
        "options": [
          "Herbivores",
          "Producers",
          "Sunlight",
          "Dead organic matter"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q28",
        "text": "Which food chain correctly shows the flow of energy in a pond ecosystem?",
        "options": [
          "Zooplankton → Phytoplankton → Small fish → Large fish",
          "Phytoplankton → Small fish → Zooplankton → Large fish",
          "Large fish → Small fish → Zooplankton → Phytoplankton",
          "Phytoplankton → Zooplankton → Small fish → Large fish"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q29",
        "text": "Why does the pyramid of energy never get inverted?",
        "options": [
          "Biomass is always constant",
          "Energy flows in cycles",
          "Energy decreases at each trophic level",
          "Number of organisms increases at higher levels"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q30",
        "text": "In a food web, organisms that feed on both plants and animals are called:",
        "options": [
          "Carnivores",
          "Producers",
          "Omnivores",
          "Herbivores"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q31",
        "text": "Which ecological pyramid may sometimes appear inverted?",
        "options": [
          "Pyramid of biomass",
          "All pyramids",
          "Pyramid of numbers",
          "Pyramid of energy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q32",
        "text": "The amount of energy transferred from one trophic level to the next is approximately:",
        "options": [
          "10%",
          "50%",
          "25%",
          "1%"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q33",
        "text": "The lion in a grassland food chain is an example of:",
        "options": [
          "Tertiary consumer",
          "Primary consumer",
          "Secondary consumer",
          "Producer"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q34",
        "text": "The flow of energy in an ecosystem is always:",
        "options": [
          "Reversible",
          "Linear",
          "Multidirectional",
          "Cyclic"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q35",
        "text": "Food webs provide more stability to the ecosystem than food chains because:",
        "options": [
          "They have fewer trophic levels",
          "They depend only on producers",
          "They are shorter than food chains",
          "They offer alternative pathways for energy flow"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q36",
        "text": "The variety of life forms at all levels of biological organization is called:",
        "options": [
          "Biomass",
          "Ecosystem",
          "Ecology",
          "Biodiversity"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q37",
        "text": "Which type of biodiversity refers to variations within the same species?",
        "options": [
          "Habitat diversity",
          "Species diversity",
          "Genetic diversity",
          "Ecosystem diversity"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q38",
        "text": "Which type of biodiversity refers to the variety of species in a given area?",
        "options": [
          "Ecosystem diversity",
          "Genetic diversity",
          "Population diversity",
          "Species diversity"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q39",
        "text": "Which type of biodiversity refers to different habitats, biotic communities, and ecological processes?",
        "options": [
          "Habitat diversity",
          "Genetic diversity",
          "Ecosystem diversity",
          "Species diversity"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q40",
        "text": "India is recognized as a mega-diversity nation because:",
        "options": [
          "It has only endemic species",
          "It has maximum wetlands",
          "It has the largest forests",
          "It has a wide variety of species and ecosystems"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q41",
        "text": "The Himalaya and Indo-Burma regions are examples of:",
        "options": [
          "Ex-situ conservation sites",
          "Genetic reserves",
          "Biodiversity hotspots",
          "Wildlife sanctuaries"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q42",
        "text": "Which of the following is a consumptive use value of biodiversity?",
        "options": [
          "Recreational value",
          "Fuel wood",
          "Cultural value",
          "Aesthetic value"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q43",
        "text": "Which of the following is a non-consumptive use value of biodiversity?",
        "options": [
          "Medicine",
          "Timber",
          "Food",
          "Ecotourism"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q44",
        "text": "The greatest threat to biodiversity is:",
        "options": [
          "Habitat loss",
          "Medicinal plant use",
          "Ecotourism",
          "Ex-situ conservation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q45",
        "text": "Which of the following ecosystems has the highest productivity?",
        "options": [
          "Grassland",
          "Tundra",
          "Estuary",
          "Desert"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q46",
        "text": "The species found only in a particular area and nowhere else are called:",
        "options": [
          "Endemic species",
          "Vulnerable species",
          "Exotic species",
          "Endangered species"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q47",
        "text": "Which of the following is NOT a threat to biodiversity?",
        "options": [
          "Poaching of wildlife",
          "Ex-situ conservation",
          "Man-wildlife conflict",
          "Habitat destruction"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q48",
        "text": "Which biodiversity hotspot in India is richest in endemism?",
        "options": [
          "Gangetic plains",
          "Sundarbans",
          "Indo-Burma region",
          "Himalaya"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q49",
        "text": "Which of the following represents the option value of biodiversity?",
        "options": [
          "Spiritual value of biodiversity",
          "Future potential use of biodiversity",
          "Cultural value of biodiversity",
          "Current use of biodiversity"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q50",
        "text": "The Western Ghats are a hotspot of biodiversity because they:",
        "options": [
          "Harbor a large number of endemic species",
          "Are rich in minerals",
          "Are densely populated",
          "Are used for agriculture"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q51",
        "text": "Which international agreement focuses on the conservation of biodiversity?",
        "options": [
          "Kyoto Protocol",
          "Paris Agreement",
          "Montreal Protocol",
          "Convention on Biological Diversity (CBD)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q52",
        "text": "Which Indian state is part of both the Indo-Burma and Himalaya hotspots?",
        "options": [
          "Kerala",
          "Arunachal Pradesh",
          "Rajasthan",
          "Maharashtra"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q53",
        "text": "Which of the following is an example of in-situ conservation of biodiversity?",
        "options": [
          "Botanical garden",
          "Seed bank",
          "National park",
          "Zoo"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q54",
        "text": "The IUCN Red List provides information about:",
        "options": [
          "Types of ecosystems",
          "Levels of biodiversity",
          "Agricultural practices",
          "Conservation status of species"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q55",
        "text": "The ethical value of biodiversity refers to:",
        "options": [
          "Commercial use of species",
          "Food and medicine",
          "Recreation",
          "The right of all species to exist"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q56",
        "text": "Which level of consumers directly depends on green plants for energy?",
        "options": [
          "Tertiary consumers",
          "Quaternary consumers",
          "Primary consumers",
          "Secondary consumers"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q57",
        "text": "Overexploitation of resources primarily leads to:",
        "options": [
          "Formation of new species",
          "Loss of biodiversity",
          "Increase in biodiversity",
          "Stabilization of ecosystems"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q58",
        "text": "The term 'Ecosystem' was first coined by:",
        "options": [
          "A.G. Tansley",
          "Charles Darwin",
          "Odum",
          "Ernst Haeckel"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q59",
        "text": "The word 'Ecology' was first coined by:",
        "options": [
          "Ernst Haeckel",
          "A.G. Tansley",
          "Charles Elton",
          "Linnaeus"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q60",
        "text": "The root word 'Eco' in Ecology and Ecosystem is derived from Greek 'Oikos', meaning:",
        "options": [
          "Nature",
          "Organism",
          "Environment",
          "House or dwelling place"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q61",
        "text": "Ecology is mainly concerned with:",
        "options": [
          "Interactions between organisms and their environment",
          "Genetic variations",
          "Geological processes",
          "Evolution of organisms"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q62",
        "text": "The relationship between Ecology and Ecosystem can be defined as:",
        "options": [
          "They are unrelated concepts",
          "Ecology is smaller than an Ecosystem",
          "Ecology studies interactions, Ecosystem is the structural and functional unit",
          "Ecosystem creates species, Ecology destroys them"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q63",
        "text": "In an ecosystem, which organisms return nutrients back to the soil?",
        "options": [
          "Primary consumers",
          "Decomposers",
          "Secondary consumers",
          "Producers"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q64",
        "text": "Which one of the following is a man-made/artificial ecosystem?",
        "options": [
          "Aquarium",
          "Grassland",
          "Forest",
          "Pond"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q65",
        "text": "The source of all energy in an ecosystem is:",
        "options": [
          "Sunlight",
          "Water",
          "Soil nutrients",
          "Oxygen"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy",
          "ecosystem"
        ]
      },
      {
        "id": "ess-u1-q66",
        "text": "Which organization monitors environmental issues globally?",
        "options": [
          "UNESCO",
          "UNICEF",
          "WHO",
          "UNEP"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "ess-u1-q67",
        "text": "Which term refers to the variety of life on Earth?",
        "options": [
          "Biodiversity",
          "Conservation",
          "Habitat",
          "Ecology"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q68",
        "text": "What does the 3Rs principle stand for?",
        "options": [
          "Rebuild, Reuse, Reboot",
          "Reduce, Recycle, Recover",
          "Reduce, Reuse, Recycle",
          "Recycle, Reuse, Repeat"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q69",
        "text": "The Environment (Protection) Act was enacted in which year?",
        "options": [
          "1986",
          "2000",
          "1972",
          "1992"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "ess-u1-q70",
        "text": "World Environment Day is celebrated on:",
        "options": [
          "March 21",
          "June 5",
          "April 22",
          "December 1"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "ess-u1-q71",
        "text": "The Environment (Protection) Act was enacted after which global event?",
        "options": [
          "Stockholm Conference",
          "Kyoto Protocol",
          "Rio Earth Summit",
          "Bhopal Gas Tragedy"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "ess-u1-q72",
        "text": "The most common indicator of water pollution is:",
        "options": [
          "pH",
          "Dissolved Oxygen",
          "Salinity",
          "Conductivity"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution",
          "water"
        ]
      },
      {
        "id": "ess-u1-q73",
        "text": "Which parameter indicates the amount of oxygen required by microorganisms to decompose organic matter?",
        "options": [
          "COD",
          "TOC",
          "BOD",
          "DO"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q74",
        "text": "COD in water represents:",
        "options": [
          "Oxygen dissolved in water",
          "Oxygen required to oxidize organic & inorganic matter chemically",
          "Oxygen used by microorganisms",
          "Oxygen consumed by fish"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q75",
        "text": "Which type of waste increases BOD levels in water?",
        "options": [
          "Plastic waste",
          "Salts",
          "Heavy metals",
          "Organic waste"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste",
          "water"
        ]
      },
      {
        "id": "ess-u1-q76",
        "text": "High BOD in a river indicates:",
        "options": [
          "Heavy organic pollution",
          "Low organic load",
          "Good water quality",
          "High dissolved oxygen"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q77",
        "text": "Dissolved Oxygen (DO) is essential for:",
        "options": [
          "Reducing hardness",
          "Maintaining pH",
          "Neutralizing toxins",
          "Aquatic life survival"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q78",
        "text": "Typical BOD of clean drinking water is:",
        "options": [
          "50 mg/L",
          "100 mg/L",
          "< 1 mg/L",
          "10 mg/L"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q79",
        "text": "When sewage is discharged into water, DO levels:",
        "options": [
          "Become zero immediately",
          "Remain constant",
          "Increase",
          "Decrease"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q80",
        "text": "The presence of high COD compared to BOD indicates:",
        "options": [
          "Presence of toxic pollutants",
          "No pollution",
          "Absence of chemicals",
          "Only biodegradable waste"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q81",
        "text": "Major source of organic pollution in rivers is:",
        "options": [
          "Industrial salts",
          "Domestic sewage",
          "Mining",
          "Thermal pollution"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q82",
        "text": "In a polluted river, DO levels are usually:",
        "options": [
          "> 20 mg/L",
          "8–10 mg/L",
          "< 4 mg/L",
          "12–15 mg/L"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q83",
        "text": "Eutrophication of lakes is mainly due to:",
        "options": [
          "Low COD",
          "High DO",
          "Neutral pH",
          "Excess nutrients (N, P)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q84",
        "text": "Which unit is used to express BOD and COD?",
        "options": [
          "%",
          "mg/L",
          "g/L",
          "ppm"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q85",
        "text": "DO in water is replenished mainly by:",
        "options": [
          "Sedimentation",
          "Photosynthesis & Atmospheric diffusion",
          "Oxidation",
          "Decomposition"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q86",
        "text": "The self-purification of rivers is due to:",
        "options": [
          "Evaporation",
          "Acidification",
          "Re-aeration & microbial degradation",
          "COD increase"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q87",
        "text": "Which is more rapid as a test for pollution?",
        "options": [
          "COD test",
          "DO test",
          "pH test",
          "BOD test"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q88",
        "text": "If BOD = 300 mg/L in wastewater, the water quality is:",
        "options": [
          "Moderately polluted",
          "Potable",
          "Highly polluted",
          "Clean"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste",
          "water"
        ]
      },
      {
        "id": "ess-u1-q89",
        "text": "The most important parameter for measuring organic pollution load is:",
        "options": [
          "Turbidity",
          "Hardness",
          "Alkalinity",
          "BOD"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q90",
        "text": "The major pollutant responsible for acid rain is:",
        "options": [
          "CO₂",
          "CH₄",
          "SO₂",
          "O₃"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q91",
        "text": "Photochemical smog is mainly caused by:",
        "options": [
          "O₂ and N₂",
          "CO₂ and SO₂",
          "NOx and hydrocarbons",
          "CO and CO₂"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q92",
        "text": "The Air Quality Index (AQI) indicates:",
        "options": [
          "Temperature variation",
          "Level of air pollution affecting health",
          "Wind speed",
          "Rainfall prediction"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q93",
        "text": "The most harmful type of particulate matter for human lungs is:",
        "options": [
          "Dust particles > 100 µm",
          "PM10",
          "PM2.5",
          "PM100"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q94",
        "text": "The disease 'Black lung disease' is associated with:",
        "options": [
          "Lead poisoning",
          "Tobacco smoke",
          "Coal miners (particulates)",
          "Asbestos"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q95",
        "text": "Ozone in the stratosphere is:",
        "options": [
          "Beneficial, absorbs UV rays",
          "Harmful, greenhouse gas",
          "Cause of smog",
          "A heavy metal"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q96",
        "text": "Ozone in the troposphere is:",
        "options": [
          "Harmful air pollutant",
          "Neutral gas",
          "Protective layer",
          "Not significant"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q97",
        "text": "Carbon monoxide pollution mainly affects:",
        "options": [
          "Oxygen transport in blood",
          "Nervous system",
          "Vision",
          "Bones"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q98",
        "text": "The main pollutant from automobiles is:",
        "options": [
          "Methane",
          "CFCs",
          "Carbon monoxide",
          "Sulphur dioxide"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q99",
        "text": "Which gas causes respiratory irritation and bronchitis?",
        "options": [
          "CO₂",
          "SO₂",
          "H₂",
          "CH₄"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q100",
        "text": "Which of the following is a greenhouse gas?",
        "options": [
          "Ar",
          "N₂",
          "O₂",
          "CO₂"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q101",
        "text": "The Bhopal gas tragedy (1984) was caused by leakage of:",
        "options": [
          "SOâ‚‚",
          "Ammonia",
          "Chlorine",
          "Methyl isocyanate (MIC)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q102",
        "text": "Lead pollution in air mainly comes from:",
        "options": [
          "Soil erosion",
          "Forest fires",
          "Old vehicle exhaust (leaded petrol)",
          "Nuclear plants"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q103",
        "text": "The colorless, odorless, toxic gas that binds to hemoglobin is:",
        "options": [
          "Methane",
          "Nitrous oxide",
          "Sulphur dioxide",
          "Carbon monoxide"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q104",
        "text": "AQI value above 400 indicates:",
        "options": [
          "Good air quality",
          "Moderate air quality",
          "Severe pollution",
          "Satisfactory"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q105",
        "text": "Which pollutant damages the nervous system, especially in children?",
        "options": [
          "SOâ‚‚",
          "COâ‚‚",
          "Oâ‚ƒ",
          "Lead"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q106",
        "text": "The major cause of soil pollution is:",
        "options": [
          "Waterlogging",
          "Soil organisms",
          "Wind erosion",
          "Excessive use of chemicals (pesticides, fertilizers)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q107",
        "text": "Soil pollution by heavy metals mainly comes from:",
        "options": [
          "Oxygen depletion",
          "Biomass burning",
          "Industrial effluents",
          "Acid rain"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q108",
        "text": "Excess nitrate in soil leads to:",
        "options": [
          "Ozone depletion",
          "Soil erosion",
          "Groundwater pollution",
          "Acid rain"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q109",
        "text": "Which of the following is not a biodegradable solid waste?",
        "options": [
          "Plastic",
          "Food waste",
          "Paper",
          "Wood"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q110",
        "text": "Municipal solid waste (MSW) in India is largely composed of:",
        "options": [
          "Metal",
          "Glass",
          "Organic matter",
          "Plastic"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q111",
        "text": "The process of controlled burning of solid waste at high temperatures is:",
        "options": [
          "Landfilling",
          "Composting",
          "Vermiculture",
          "Incineration"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q112",
        "text": "The process of converting organic waste into manure is:",
        "options": [
          "Gasification",
          "Recycling",
          "Incineration",
          "Composting"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q113",
        "text": "Sanitary landfills are used for:",
        "options": [
          "Soil erosion control",
          "Irrigation",
          "Safe disposal of solid waste",
          "Mining"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q114",
        "text": "Biomedical waste should be disposed of by:",
        "options": [
          "Open dumping",
          "Landfilling",
          "Composting",
          "Incineration"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q115",
        "text": "Which is considered hazardous waste?",
        "options": [
          "E-waste",
          "Food waste",
          "Yard waste",
          "Paper waste"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q116",
        "text": "E-waste mainly contains:",
        "options": [
          "Harmless salts",
          "Toxic heavy metals and plastics",
          "Pure biodegradable compounds",
          "Only organic matter"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q117",
        "text": "Which metal is most common in e-waste?",
        "options": [
          "Sodium",
          "Potassium",
          "Calcium",
          "Lead"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q118",
        "text": "Mercury pollution in soil is commonly associated with:",
        "options": [
          "Textile industry",
          "Forest fires",
          "Electronic waste",
          "Agriculture"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q119",
        "text": "The best method of managing biodegradable solid waste is:",
        "options": [
          "Deep burial",
          "Burning",
          "Open dumping",
          "Composting"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q120",
        "text": "Which electronic device contributes the maximum to e-waste in India?",
        "options": [
          "Mobile phones & computers",
          "Refrigerators",
          "Air conditioners",
          "Printers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q121",
        "text": "Which method is most eco-friendly for solid waste management?",
        "options": [
          "Reduce, Reuse, Recycle (3Rs)",
          "Incineration",
          "Landfilling",
          "Open dumping"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q122",
        "text": "Which of the following pollutants is most commonly associated with agricultural runoff?",
        "options": [
          "Nitrates and phosphates",
          "Asbestos",
          "Lead",
          "Mercury"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q123",
        "text": "What is eutrophication?",
        "options": [
          "Removal of pollutants from water",
          "Depletion of nutrients in water",
          "Increase in oxygen levels in water",
          "Excessive growth of algae due to nutrient pollution"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q124",
        "text": "The presence of which of the following in drinking water indicates contamination by human or animal waste?",
        "options": [
          "Nitrates",
          "Iron",
          "Escherichia coli (E. coli)",
          "Chlorine"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste",
          "water"
        ]
      },
      {
        "id": "ess-u1-q125",
        "text": "Acid rain is a type of water pollution caused mainly by:",
        "options": [
          "Methane and hydrogen",
          "Sulfur dioxide and nitrogen oxides",
          "Carbon monoxide and nitrogen",
          "Oxygen and helium"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution",
          "water"
        ]
      },
      {
        "id": "ess-u1-q126",
        "text": "The process of removing salt from seawater is called:",
        "options": [
          "Chlorination",
          "Filtration",
          "Desalination",
          "Sedimentation"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q127",
        "text": "Which of these is not a water-borne disease?",
        "options": [
          "Dysentery",
          "Cholera",
          "Typhoid",
          "Malaria"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q128",
        "text": "Point source pollution refers to pollution that:",
        "options": [
          "Comes from rain",
          "Has no specific origin",
          "Can be traced to a specific location",
          "Comes from the atmosphere"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q129",
        "text": "Which of these is a biological method of water purification?",
        "options": [
          "Reverse osmosis",
          "Boiling",
          "Activated sludge process",
          "Chlorination"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q130",
        "text": "Pesticides and fertilizers are primarily responsible for:",
        "options": [
          "Soil pollution",
          "Increasing biodiversity",
          "Improving soil texture",
          "Erosion control"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q131",
        "text": "Which of the following is a biodegradable pollutant?",
        "options": [
          "Glass",
          "Paper",
          "DDT",
          "Plastic"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q132",
        "text": "What is bioremediation?",
        "options": [
          "Use of microorganisms to clean pollutants",
          "Soil erosion control",
          "Burning of waste",
          "Use of chemicals to remove pollution"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q133",
        "text": "Landfills are a source of:",
        "options": [
          "Soil contamination",
          "Soil improvement",
          "Groundwater recharge",
          "Pest control"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q134",
        "text": "What is leaching in soil?",
        "options": [
          "Fertilizer application",
          "Addition of humus",
          "Removal of nutrients by water",
          "Aeration of soil"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q135",
        "text": "What is smog primarily composed of?",
        "options": [
          "Water vapor and dust",
          "Ozone and carbon dioxide",
          "Smoke and fog",
          "Nitrogen and oxygen"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q136",
        "text": "Which of the following is a greenhouse gas contributing to global warming?",
        "options": [
          "Nitrogen",
          "Argon",
          "Neon",
          "Methane"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q137",
        "text": "What is the effect of ozone depletion?",
        "options": [
          "Increased greenhouse effect",
          "Increased ultraviolet radiation reaching Earth",
          "Decreased rainfall",
          "More acid rain"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q138",
        "text": "Which unit is commonly used to measure air pollution levels (such as particulate matter concentration)?",
        "options": [
          "Micrograms per cubic meter (Âµg/mÂ³)",
          "Hertz (Hz)",
          "Decibel (dB)",
          "Watts (W)"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q139",
        "text": "Which of the following is a natural source of air pollution?",
        "options": [
          "Factory emissions",
          "Volcanic eruptions",
          "Burning fossil fuels",
          "Automobile exhaust"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "pollution"
        ]
      },
      {
        "id": "ess-u1-q140",
        "text": "Which unit is used to measure noise levels?",
        "options": [
          "Newton",
          "Watt",
          "Hertz",
          "Decibel (dB)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q141",
        "text": "What noise level is generally considered the threshold for harmful noise?",
        "options": [
          "60 dB",
          "30 dB",
          "85 dB",
          "120 dB"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q142",
        "text": "What does MSW stand for in waste management?",
        "options": [
          "Managed Solid Waste",
          "Mixed Solid Waste",
          "Municipal Solid Waste",
          "Medical Solid Waste"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q143",
        "text": "Which type of waste is classified as hazardous?",
        "options": [
          "Plastic bottles",
          "Food waste",
          "Paper waste",
          "Chemical solvents"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q144",
        "text": "The process of converting organic waste into nutrient-rich compost is called:",
        "options": [
          "Recycling",
          "Composting",
          "Landfilling",
          "Incineration"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q145",
        "text": "What is leachate?",
        "options": [
          "A type of hazardous waste",
          "Liquid formed when waste decomposes in a landfill",
          "Gas produced during incineration",
          "Solid waste material"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q146",
        "text": "Which international treaty deals with hazardous waste movement?",
        "options": [
          "Montreal Protocol",
          "Basel Convention",
          "Paris Agreement",
          "Kyoto Protocol"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q147",
        "text": "Incineration of hazardous waste primarily helps in:",
        "options": [
          "Increasing toxicity",
          "Producing compost",
          "Groundwater recharge",
          "Waste volume reduction"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q148",
        "text": "Which of the following is a solid waste segregation technique?",
        "options": [
          "Bulk dumping",
          "Open burning",
          "Source separation",
          "Leachate treatment"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q149",
        "text": "Which hazardous waste treatment process involves heating waste in the absence of oxygen?",
        "options": [
          "Landfilling",
          "Pyrolysis",
          "Incineration",
          "Composting"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q150",
        "text": "Which solid waste management method recovers energy from waste?",
        "options": [
          "Landfilling",
          "Composting",
          "Recycling",
          "Incineration"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q151",
        "text": "Burning e-waste can release:",
        "options": [
          "Chlorofluorocarbons",
          "Oxygen",
          "Carbon dioxide only",
          "Dioxins and furans"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q152",
        "text": "What is one of the most hazardous materials found in e-waste?",
        "options": [
          "Plastic",
          "Aluminium",
          "Glass",
          "Lead"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "waste"
        ]
      },
      {
        "id": "ess-u1-q153",
        "text": "Which international standard is commonly used for OHASMS?",
        "options": [
          "ISO 45001",
          "ISO 14001",
          "ISO 27001",
          "ISO 9001"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q154",
        "text": "The primary aim of OHASMS is to:",
        "options": [
          "Prevent workplace injuries and illnesses",
          "Manage environmental impact",
          "Increase production speed",
          "Improve product quality"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q155",
        "text": "Which international event led to the celebration of World Environment Day?",
        "options": [
          "Kyoto Protocol",
          "Stockholm Conference",
          "Paris Agreement",
          "Rio Earth Summit"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "ess-u1-q156",
        "text": "Energy conservation refers to:",
        "options": [
          "Efficient and wise use of energy resources",
          "Avoiding renewable energy sources",
          "Using more energy",
          "Generating electricity using coal"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q157",
        "text": "Energy efficiency means:",
        "options": [
          "Using less energy to perform the same task",
          "Using energy wastefully",
          "Using more energy than required",
          "Replacing energy with fuel"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q158",
        "text": "Which device helps in energy conservation in homes?",
        "options": [
          "Incandescent bulb",
          "Diesel generator",
          "Ceiling fan",
          "LED light"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q159",
        "text": "Which energy management technique involves studying energy usage patterns?",
        "options": [
          "Fuel combustion",
          "Load shedding",
          "Billing system",
          "Energy audit"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q160",
        "text": "The energy conservation act in India was passed in:",
        "options": [
          "2005",
          "2001",
          "2010",
          "1995"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q161",
        "text": "Which body is responsible for energy efficiency in India?",
        "options": [
          "SEBI",
          "RBI",
          "ISRO",
          "BEE"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q162",
        "text": "Energy Star label on an appliance indicates:",
        "options": [
          "Low warranty",
          "Low price",
          "Energy efficiency",
          "Poor performance"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q163",
        "text": "One unit of electricity is equal to:",
        "options": [
          "1 kilowatt",
          "1 megawatt",
          "1 kilowatt-hour",
          "1 watt"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q164",
        "text": "Which of the following is a renewable energy source?",
        "options": [
          "Solar Energy",
          "Coal",
          "Nuclear Energy",
          "Natural Gas"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q165",
        "text": "Which device is used to convert sunlight directly into electricity?",
        "options": [
          "Biomass generator",
          "Photovoltaic cell",
          "Hydroelectric dam",
          "Wind turbine"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q166",
        "text": "Which gas is mainly responsible for the greenhouse effect?",
        "options": [
          "Nitrogen",
          "Oxygen",
          "Carbon Dioxide",
          "Helium"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q167",
        "text": "Which renewable energy source is generated from organic matter?",
        "options": [
          "Solar",
          "Wind",
          "Biomass",
          "Hydropower"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q168",
        "text": "Wind turbines convert:",
        "options": [
          "Mechanical energy into heat",
          "Solar energy into electricity",
          "Heat energy into electricity",
          "Kinetic energy into electricity"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "turbine"
        ]
      },
      {
        "id": "ess-u1-q169",
        "text": "Which is the cleanest renewable energy source?",
        "options": [
          "Solar",
          "Oil",
          "Coal",
          "Natural Gas"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q170",
        "text": "What is biomass energy primarily derived from?",
        "options": [
          "Fossil fuels",
          "Organic matter",
          "Nuclear reactions",
          "Wind"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q171",
        "text": "Which gas is produced during anaerobic digestion of biomass?",
        "options": [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Methane"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q172",
        "text": "Which process converts biomass into liquid biofuels?",
        "options": [
          "Photosynthesis",
          "Combustion",
          "Fermentation",
          "Gasification"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q173",
        "text": "Bioethanol is mainly produced from:",
        "options": [
          "Coal",
          "Solar energy",
          "Corn and sugarcane",
          "Wood"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q174",
        "text": "Which type of biomass energy technology produces heat and electricity directly by burning biomass?",
        "options": [
          "Gasification",
          "Combustion",
          "Fermentation",
          "Anaerobic digestion"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q175",
        "text": "Biodiesel is mainly produced from:",
        "options": [
          "Wood",
          "Vegetable oils and animal fats",
          "Coal",
          "Natural gas"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q176",
        "text": "Hydrogen fuel cells convert:",
        "options": [
          "Electrical energy into mechanical energy",
          "Mechanical energy into chemical energy",
          "Chemical energy directly into heat",
          "Chemical energy into electricity"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "ess-u1-q177",
        "text": "Electrolysis of water produces hydrogen and:",
        "options": [
          "Nitrogen",
          "Methane",
          "Carbon dioxide",
          "Oxygen"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "ess-u1-q178",
        "text": "What is a major challenge of using hydrogen as a fuel?",
        "options": [
          "High carbon emissions",
          "Low energy content",
          "Limited fuel availability",
          "Storage and transportation difficulties"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q179",
        "text": "Which of the following is NOT a common method of hydrogen production?",
        "options": [
          "Combustion",
          "Steam methane reforming",
          "Electrolysis",
          "Biomass gasification"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q180",
        "text": "Fuel cells require:",
        "options": [
          "Nuclear fuel",
          "Hydrogen and oxygen",
          "Coal",
          "Constant supply of fossil fuels"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "cell"
        ]
      },
      {
        "id": "ess-u1-q181",
        "text": "Tidal barrages work similarly to:",
        "options": [
          "Solar panels",
          "Hydroelectric dams",
          "Geothermal plants",
          "Wind turbines"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q182",
        "text": "Which country operates the largest tidal power station?",
        "options": [
          "South Korea",
          "Canada",
          "United States",
          "France"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q183",
        "text": "Ocean energy is considered:",
        "options": [
          "Renewable",
          "Polluting",
          "Non-renewable",
          "Fossil fuel-based"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q184",
        "text": "Which device is used to harness energy from ocean waves?",
        "options": [
          "Steam turbine",
          "Photovoltaic cells",
          "Oscillating water column",
          "Pelton wheel"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q185",
        "text": "The unit used to measure tidal range is:",
        "options": [
          "Pascals",
          "Joules",
          "Meters",
          "Kilowatts"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q186",
        "text": "Tidal energy is converted into electricity using:",
        "options": [
          "Solar panels",
          "Batteries",
          "Turbines",
          "Gas engines"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q187",
        "text": "The height difference between high tide and low tide is called:",
        "options": [
          "Wave height",
          "Tide range",
          "Tidal flow",
          "Tidal speed"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q188",
        "text": "What is the primary source of geothermal energy?",
        "options": [
          "Sunlight",
          "Wind movement",
          "Ocean currents",
          "Heat from Earth's interior"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q189",
        "text": "Which of the following best describes the source of geothermal energy?",
        "options": [
          "Burning of coal",
          "Ocean waves",
          "Radioactive decay of materials in Earth's core",
          "Photosynthesis"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q190",
        "text": "The first commercial geothermal power plant was established in:",
        "options": [
          "1950",
          "1904",
          "1975",
          "1864"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q191",
        "text": "Which layer of the Earth is the hottest and contributes most to geothermal heat?",
        "options": [
          "Outer core",
          "Inner core",
          "Mantle",
          "Crust"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q192",
        "text": "What type of rock is typically associated with geothermal activity?",
        "options": [
          "Limestone",
          "Metamorphic",
          "Sedimentary",
          "Igneous"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q193",
        "text": "Geothermal energy is found most abundantly in:",
        "options": [
          "High-altitude mountains",
          "Desert areas",
          "Volcanic regions and tectonic plate boundaries",
          "Coastal regions"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      },
      {
        "id": "ess-u1-q194",
        "text": "The transfer of geothermal heat from the Earth's interior to the surface is primarily through:",
        "options": [
          "Convection",
          "Conduction",
          "Evaporation",
          "Radiation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q195",
        "text": "Which radioactive elements are mainly responsible for geothermal heat?",
        "options": [
          "Uranium, thorium, and potassium",
          "Sodium, chlorine, and magnesium",
          "Nitrogen, oxygen, and argon",
          "Iron, carbon, and silicon"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1"
        ]
      },
      {
        "id": "ess-u1-q196",
        "text": "In which of the Earth's layers is geothermal energy stored?",
        "options": [
          "Hydrosphere",
          "Lithosphere",
          "Atmosphere",
          "Exosphere"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 1",
        "tags": [
          "ess",
          "unit-1",
          "energy"
        ]
      }
    ]
  },
  {
    "id": "ess-u2",
    "name": "Unit 2",
    "title": "Unit 2",
    "subject": "ESS",
    "category": "Environmental Studies & Sustainability",
    "unit": 2,
    "cycle": "physics",
    "description": "ESS practice quiz for Unit 2. Total 96 questions.",
    "difficulty": "medium",
    "tags": [
      "ess",
      "physics",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 96,
    "questions": [
      {
        "id": "ess-u2-q1",
        "text": "Q1. Sustainability focuses on:",
        "options": [
          "Profit maximization",
          "Meeting present needs without compromising future needs",
          "Future generations only",
          "Present generation only"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q2",
        "text": "Q2. The three main aspects of sustainability are:",
        "options": [
          "Environmental, social, economic",
          "Political, cultural, ecological",
          "Scientific, ecological, spiritual",
          "Financial, agricultural, cultural"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q3",
        "text": "Q3. How many Sustainable Development Goals (SDGs) are there?",
        "options": [
          "18",
          "15",
          "17",
          "16"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q4",
        "text": "Q4. SDG 13 deals with:",
        "options": [
          "Gender equality",
          "Climate action",
          "Life on Land",
          "Clean water"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q5",
        "text": "Q5. The Montreal Protocol is related to:",
        "options": [
          "Carbon credits",
          "Ozone layer protection",
          "Solid waste management",
          "Climate change"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q6",
        "text": "Q6. Carbon credit is earned by:",
        "options": [
          "Reducing greenhouse gas emissions",
          "Increasing industrial waste",
          "Using more fossil fuels",
          "Importing resources"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q7",
        "text": "Q7. The Brundtland Commission Report (1987) is famous for:",
        "options": [
          "Definition of sustainable development",
          "Environmental accounting",
          "Carbon footprint analysis",
          "SDG targets"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q8",
        "text": "Q8. The Paris Agreement was signed in",
        "options": [
          "2016",
          "1992",
          "2015",
          "1987"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q9",
        "text": "Q9. The water footprint measures:",
        "options": [
          "Total freshwater consumed directly and indirectly",
          "Only industrial water use",
          "Rainwater alone",
          "Ocean water level"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q10",
        "text": "Q10. Assertion (A): Renewable energy sources reduce greenhouse gas emissions. Reason (R): They do not emit COâ‚‚ during operation.",
        "options": [
          "A and R true, but unrelated",
          "A and R true, R is correct explanation",
          "A false, R true",
          "A true, R false"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "energy"
        ]
      },
      {
        "id": "ess-u2-q11",
        "text": "Q11. Which is a social aspect of sustainability?",
        "options": [
          "Biodiversity",
          "Public health",
          "Recycling",
          "Energy efficiency"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q12",
        "text": "Q12. Kyoto Protocol is related to:",
        "options": [
          "Forest laws",
          "Greenhouse gas reduction",
          "Ozone protection",
          "Biodiversity"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q13",
        "text": "Q13. A carbon credit equals:",
        "options": [
          "1 kg COâ‚‚",
          "1 tonne COâ‚‚",
          "10 tonnes COâ‚‚",
          "100 tonnes COâ‚‚"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q14",
        "text": "Q14. Which SDG ensures â€œAffordable and Clean Energyâ€?",
        "options": [
          "SDG 5",
          "SDG 7",
          "SDG 6",
          "SDG 8"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "energy"
        ]
      },
      {
        "id": "ess-u2-q15",
        "text": "Q15. Which is an example of climate change mitigation?",
        "options": [
          "Overfishing",
          "Afforestation",
          "Burning coal",
          "Urban sprawl"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q16",
        "text": "Q16. Assertion (A): SDG 14 relates to Life below Water. Reason (R): It addresses marine pollution.",
        "options": [
          "A false, R true",
          "A and R true, R is correct explanation",
          "A true, R false",
          "Both false"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "pollution",
          "water"
        ]
      },
      {
        "id": "ess-u2-q17",
        "text": "Q17. Which stage has highest carbon footprint in manufacturing?",
        "options": [
          "Packaging",
          "Raw material extraction",
          "Disposal",
          "Transport"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q18",
        "text": "Q18. The main GHG from agriculture is:",
        "options": [
          "COâ‚‚",
          "Methane",
          "Nitrous oxide",
          "Ozone"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q19",
        "text": "Q19. Carbon neutrality means:",
        "options": [
          "Balancing emitted & absorbed COâ‚‚",
          "Zero energy use",
          "Only solar energy",
          "Avoiding trees"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q20",
        "text": "Q20. Which SDG relates to Responsible Consumption & Production?",
        "options": [
          "SDG 11",
          "SDG 12",
          "SDG 13",
          "SDG 10"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q21",
        "text": "Q21. Blue water in water footprint means:",
        "options": [
          "Surface & groundwater",
          "Rainwater",
          "Polluted water",
          "Desalinated water"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q22",
        "text": "Q22. Which industry is largest COâ‚‚ emitter?",
        "options": [
          "Energy sector",
          "Transport",
          "Agriculture",
          "Tourism"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q23",
        "text": "Q23. ISO 14001 is related to:",
        "options": [
          "Environmental management",
          "Product safety",
          "Profit maximization",
          "Food quality"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q24",
        "text": "Q24. The Clean Development Mechanism (CDM) is linked to:",
        "options": [
          "Kyoto Protocol",
          "Paris Agreement",
          "Montreal Protocol",
          "Doha Amendment"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q25",
        "text": "Q25. Assertion (A): Paris Agreement is legally binding. Reason (R): Countries must follow strict international targets.",
        "options": [
          "A true, R false",
          "A and R true",
          "A false, R true",
          "Both false"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q26",
        "text": "Q26. If a factory emits 500 tonnes COâ‚‚ and offsets 600 tonnes via afforestation, it is:",
        "options": [
          "Neutral",
          "Carbon negative",
          "Positive",
          "None"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q27",
        "text": "Q27. Grey water in footprint means:",
        "options": [
          "Rainwater",
          "Household wastewater",
          "Water needed to dilute pollutants",
          "Irrigation water"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q28",
        "text": "Q28. Assertion (A): EVs have zero carbon footprint. Reason (R): They produce no tailpipe emissions.",
        "options": [
          "A false, R true",
          "Both true",
          "A true, R false",
          "Both false"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q29",
        "text": "Q29. Circular economy promotes:",
        "options": [
          "Export growth",
          "Reuse, recycling, repair",
          "Single-use plastics",
          "More mining"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q30",
        "text": "Q30. Main challenge in SDG 6 for developing nations:",
        "options": [
          "Overpopulation",
          "High literacy",
          "Water scarcity",
          "Excess rainfall"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q31",
        "text": "Q31. The precautionary principle means:",
        "options": [
          "Follow only rules",
          "Act without full certainty to prevent harm",
          "Wait for proof",
          "Reduce costs first"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q32",
        "text": "Q32. Largest contributor to global warming is:",
        "options": [
          "Nitrous oxide",
          "Hydrogen",
          "Carbon dioxide",
          "Ozone"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q33",
        "text": "Q33. Assertion (A): Poverty eradication is essential for sustainability. Reason (R): SDG 1 is No Poverty.",
        "options": [
          "A true, R false",
          "Both true, not explanation",
          "Both true, R correct explanation",
          "A false, R true"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q34",
        "text": "Q34. Carbon trading may fail because:",
        "options": [
          "Encourages renewable energy",
          "Can be misused for greenwashing",
          "Encourages afforestation",
          "Promotes innovation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q35",
        "text": "Q35. Ecological footprint measures:",
        "options": [
          "Water use",
          "Air emissions",
          "Land required to sustain consumption",
          "Pollution"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q36",
        "text": "Q36. Which SDG ensures â€œLife on Landâ€?",
        "options": [
          "14",
          "15",
          "16",
          "13"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q37",
        "text": "Q37. Industrial case studies of sustainability highlight:",
        "options": [
          "Profit-only models",
          "Cleaner production, waste minimization",
          "More exports",
          "Energy-intensive growth"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q38",
        "text": "Q38. One carbon credit equals reduction of:",
        "options": [
          "100 tonnes COâ‚‚",
          "1 kg COâ‚‚",
          "1 tonne COâ‚‚",
          "100 g COâ‚‚"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q39",
        "text": "Q39. Which gas has highest Global Warming Potential?",
        "options": [
          "Methane",
          "Nâ‚‚O",
          "SFâ‚† (Sulfur hexafluoride)",
          "COâ‚‚"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "potential"
        ]
      },
      {
        "id": "ess-u2-q40",
        "text": "Q40. Green buildings contribute to sustainability by:",
        "options": [
          "Reducing costs only",
          "Reducing energy and water consumption",
          "Using more steel",
          "Eliminating vegetation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q41",
        "text": "Q41. Environmental management systems in industries aim at:",
        "options": [
          "Export promotion",
          "Pollution prevention",
          "Worker reduction",
          "Profit maximization"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q42",
        "text": "Q42. Assertion (A): Recycling reduces resource depletion. Reason (R): It increases landfill waste.",
        "options": [
          "Both false",
          "A false, R true",
          "Both true",
          "A true, R false"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "waste"
        ]
      },
      {
        "id": "ess-u2-q43",
        "text": "Q43. Which SDG relates to â€œZero Hungerâ€?",
        "options": [
          "3",
          "5",
          "2",
          "4"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q44",
        "text": "Q44. Which is NOT a renewable energy source?",
        "options": [
          "Wind",
          "Natural gas",
          "Biomass",
          "Hydro"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "energy"
        ]
      },
      {
        "id": "ess-u2-q45",
        "text": "Q45. The principle of â€œPolluter Paysâ€ means:",
        "options": [
          "Victims bear costs",
          "Government funds cleanup",
          "Polluters bear cost of cleanup",
          "Subsidy for polluters"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q46",
        "text": "Q46. Which SDG targets gender equality?",
        "options": [
          "6",
          "5",
          "4",
          "3"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q47",
        "text": "Q47. Ozone depletion is mainly caused by:",
        "options": [
          "COâ‚‚",
          "CFCs",
          "Dust",
          "Methane"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q48",
        "text": "Q48. Assertion (A): Climate change is purely natural. Reason (R): Human activity does not impact climate.",
        "options": [
          "A false, R true",
          "Both true",
          "Both false",
          "A true, R false"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q49",
        "text": "Q49. Assertion (A): Many Indian cities face difficulty in adopting sustainable solid waste management practices. Reason (R): This is mainly because decentralized waste segregation at source is poorly implemented due to lack of awareness and weak enforcement mechanisms.",
        "options": [
          "Both A and R are true, but R is not the correct explanation of A.",
          "A is true, but R is false.",
          "Both A and R are true, and R is the correct explanation of A.",
          "A is false, but R is true."
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "waste"
        ]
      },
      {
        "id": "ess-u2-q50",
        "text": "Q50. Assertion (A): Transitioning to renewable energy in rural India is often slower despite abundant solar potential. Reason (R): Rural communities face high initial costs of solar panels, poor grid integration, and limited technical support, which reduce adoption rates.",
        "options": [
          "A is false, but R is true.",
          "Both A and R are true, but R is not the correct explanation of A.",
          "Both A and R are true, and R is the correct explanation of A.",
          "A is true, but R is false."
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "energy",
          "potential",
          "solar"
        ]
      },
      {
        "id": "ess-u2-q51",
        "text": "Q51. Assertion (A): Sustainability requires balancing environmental, economic, and social dimensions. Reason (R): Focusing only on environmental protection without considering social equity or economic growth may create unsustainable trade-offs.",
        "options": [
          "A is false, but R is true.",
          "Both A and R are true, but R is not the correct explanation of A.",
          "Both A and R are true, and R is the correct explanation of A",
          "A is true, but R is false."
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q52",
        "text": "Q52. Assertion (A): The UN Sustainable Development Goals (SDGs) provide a universal framework for achieving sustainability. Reason (R): The SDGs address only poverty eradication and ignore climate change, biodiversity, and responsible consumption.",
        "options": [
          "Both A and R are true, and R is the correct explanation of A.",
          "A is true, but R is false.",
          "Both A and R are true, but R is not the correct explanation of A.",
          "nan"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q53",
        "text": "Q53. Which of the following industries in India is most commonly linked to Carbon Credit generation through Clean Development Mechanism (CDM)?",
        "options": [
          "Automobile Industry",
          "Textile Sector",
          "Renewable Energy Projects",
          "IT Sector"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q54",
        "text": "Q54. Assertion (A): Carbon Footprint is measured in terms of equivalent COâ‚‚ emissions. Reason (R): Different greenhouse gases (like CHâ‚„, Nâ‚‚O) are converted into COâ‚‚ equivalents using their Global Warming Potential (GWP).",
        "options": [
          "A is false, but R is true",
          "Both A and R are true, and R is the correct explanation of A",
          "Both A and R are true, but R is not the correct explanation of A",
          "A is true, but R is false"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "potential"
        ]
      },
      {
        "id": "ess-u2-q55",
        "text": "Q55. The Water Footprint of a product considers: i) Blue water (surface/groundwater used) ii) Green water (rainwater used) iii) Grey water (polluted water requiring treatment)",
        "options": [
          "i and ii only",
          "i, ii and iii",
          "ii and iii only",
          "i and iii only"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q56",
        "text": "Q56. Assertion (A): Many industries adopt ISO 14001 certification for environmental management. Reason (R): ISO 14001 provides guidelines for energy efficiency but does not address waste and water management.",
        "options": [
          "Both A and R are true, and R is the correct explanation of A",
          "A is false, but R is true",
          "A is true, but R is false",
          "Both A and R are true, but R is not the correct explanation of A"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "energy",
          "waste",
          "environment",
          "water"
        ]
      },
      {
        "id": "ess-u2-q57",
        "text": "Q57. Assertion (A): SDG 13 (Climate Action) is interconnected with SDG 7 (Affordable and Clean Energy). Reason (R): Transition to renewable energy directly reduces greenhouse gas emissions, thereby mitigating climate change.",
        "options": [
          "A is false, but R is true",
          "Both A and R are true, and R is the correct explanation of A",
          "A is true, but R is false",
          "Both A and R are true, but R is not the correct explanation of A"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "energy"
        ]
      },
      {
        "id": "ess-u2-q58",
        "text": "Q58. A coastal city in India experiences frequent urban flooding due to climate changeâ€“driven sea-level rise and unplanned development. Which set of interventions aligns with both SDG 11 (Sustainable Cities) and SDG 13 (Climate Action)?",
        "options": [
          "Increasing diesel pump stations for flood control",
          "Relocating industries without considering urban planning",
          "Promoting green infrastructure, rainwater harvesting, and mangrove restoration",
          "Expanding impervious roads and widening highways"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q59",
        "text": "Q59. Which of the following combinations correctly matches regional environmental issue â€“ SDG intervention area â€“ possible solution? i) Indo-Gangetic Plain â€“ Air pollution â€“ Adoption of clean cooking fuels ii) Sub-Saharan Africa â€“ Water scarcity â€“ Drip irrigation and desalination iii) Small Island Nations â€“ Climate vulnerability â€“ Climate-resilient infrastructure iv) Western Europe â€“ Desertification â€“ Afforestation of tropical forests",
        "options": [
          "i and ii only",
          "All four (i, ii, iii, iv)",
          "ii and iv only",
          "i, ii, and iii only"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment",
          "pollution",
          "water"
        ]
      },
      {
        "id": "ess-u2-q60",
        "text": "Q60. ISO 14000 standards are developed by:",
        "options": [
          "World Trade Organization",
          "International Organization for Standardization (ISO)",
          "World Bank",
          "United Nations"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q61",
        "text": "Q61. The Millennium Development Goals (MDGs) were adopted in which year?",
        "options": [
          "2015",
          "2000",
          "1992",
          "2010"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q62",
        "text": "Q62. How many goals were included in the Millennium Development Goals framework?",
        "options": [
          "12",
          "8",
          "10",
          "15"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q63",
        "text": "Q63. The primary objective of the MDGs was to reduce which of the following by 2015?",
        "options": [
          "Carbon emissions",
          "Global poverty",
          "Population growth",
          "Industrial pollution"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q64",
        "text": "Q64. The Millennium Development Goals were succeeded by which global agenda?",
        "options": [
          "Paris Climate Agreement",
          "Green Economy Initiative",
          "Kyoto Protocol",
          "Sustainable Development Goals (SDGs)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q65",
        "text": "Q65. The main international standard for Environmental Management Systems is:",
        "options": [
          "ISO 9001",
          "ISO 50001",
          "ISO 45001",
          "ISO 14001"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q66",
        "text": "Q66. The primary purpose of an Environmental Management System is to:",
        "options": [
          "Reduce employee turnover",
          "Enhance marketing strategy",
          "Improve environmental performance",
          "Increase production speed"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q67",
        "text": "Q67. The â€œPlan-Do-Check-Actâ€ (PDCA) cycle is associated with:",
        "options": [
          "Energy audits",
          "Hazard identification",
          "Wastewater treatment",
          "Continuous improvement in EMS"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q68",
        "text": "Q68. In an EMS, environmental policy is usually:",
        "options": [
          "A safety regulation",
          "A statement of the organizationâ€™s commitment to the environment",
          "A financial target",
          "A marketing plan"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q69",
        "text": "Q69. What does the term 'water footprint' primarily measure?",
        "options": [
          "Water pollution index",
          "Energy footprint",
          "Total volume of freshwater used directly and indirectly by an individual or organization",
          "Amount of wastewater generated"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q70",
        "text": "Q70. Which component of water footprint refers to rainwater consumed in the production process?",
        "options": [
          "Blue water footprint",
          "Grey water footprint",
          "Black water footprint",
          "Green water footprint"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q71",
        "text": "Q71. Which of the following sectors generally has the largest water footprint globally?",
        "options": [
          "Transport sector",
          "Industrial sector",
          "Agriculture sector",
          "Service sector"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q72",
        "text": "Q72. The 'blue water footprint' refers to the use of which type of water?",
        "options": [
          "Wastewater used for irrigation",
          "Surface and groundwater used for production",
          "Recycled water usage",
          "Rainwater used for crops"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q73",
        "text": "Q73. The 'grey water footprint' represents:",
        "options": [
          "The recycled water volume used in industry",
          "The volume of freshwater required to assimilate pollutants",
          "The water used for cooling systems",
          "The amount of rainwater used for crops"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q74",
        "text": "Q74. The total water footprint of a product includes:",
        "options": [
          "Only blue water",
          "Green, blue, and grey water components",
          "Only grey water",
          "Only groundwater"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q75",
        "text": "Q75. Virtual water refers to:",
        "options": [
          "Recycled wastewater",
          "Surface water stored in dams",
          "The hidden flow of water used in producing goods and services",
          "Water stored in virtual databases"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q76",
        "text": "Q76. Reducing water footprint in agriculture can be achieved by:",
        "options": [
          "Increasing fertilizer use",
          "Drip irrigation and crop selection",
          "Pumping more groundwater",
          "Expanding irrigation areas"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q77",
        "text": "Q77. Which organization publishes the global water footprint assessment reports?",
        "options": [
          "UNFCCC",
          "World Bank",
          "Water Footprint Network",
          "UNEP"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "water"
        ]
      },
      {
        "id": "ess-u2-q78",
        "text": "Q78. Carbon footprint primarily measures:",
        "options": [
          "Only carbon dioxide in the atmosphere",
          "Water usage in production",
          "Total greenhouse gas emissions caused directly and indirectly by an individual, organization, or product",
          "Energy consumption of a household"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q79",
        "text": "Q79. Which of the following contributes the most to an individualâ€™s carbon footprint?",
        "options": [
          "Using smartphones",
          "Transportation (cars, planes)",
          "Watching TV",
          "Wearing clothes"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q80",
        "text": "Q80. Which gases are included in the carbon footprint calculation?",
        "options": [
          "Only COâ‚‚",
          "Hydrogen and helium",
          "Oxygen and nitrogen",
          "COâ‚‚, CHâ‚„, Nâ‚‚O, and other greenhouse gases"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q81",
        "text": "Q81. Reducing carbon footprint can be achieved by:",
        "options": [
          "Burning fossil fuels",
          "Deforestation",
          "Using renewable energy and energy-efficient appliances",
          "Increasing meat consumption"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q82",
        "text": "Q82. What is a carbon credit?",
        "options": [
          "A permit for deforestation",
          "A certificate for water usage",
          "A tax on renewable energy",
          "A permit allowing a company to emit a certain amount of COâ‚‚ or equivalent greenhouse gases"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q83",
        "text": "Q83. Carbon credits are mainly traded under which mechanism?",
        "options": [
          "Water conservation market",
          "Cap-and-trade system",
          "Biodiversity offset system",
          "Free market energy exchange"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q84",
        "text": "Q84. The purpose of carbon credits is to:",
        "options": [
          "Promote deforestation",
          "Increase industrial production",
          "Reduce water usage",
          "Encourage reduction of greenhouse gas emissions"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q85",
        "text": "Q85. Which is not an SDG?",
        "options": [
          "Gender equality",
          "Life on land",
          "Space exploration for all",
          "No poverty"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q86",
        "text": "Q86. The â€œPolluter Pays Principleâ€ was first articulated in:",
        "options": [
          "Kyoto Protocol",
          "OECD guidelines",
          "Paris Agreement",
          "Rio Declaration"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q87",
        "text": "Q87. The main cause of climate change is:",
        "options": [
          "Plate tectonics",
          "Rotation of Earth",
          "Solar eclipses",
          "Increase in greenhouse gas emissions due to human activity"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q88",
        "text": "Q88. Example of a successful environmental management case study in India:",
        "options": [
          "Exxon Valdez oil spill",
          "Chernobyl recovery",
          "Patancheru effluent treatment initiative",
          "Dust Bowl management"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q89",
        "text": "Q89. Which SDG promotes â€œDecent Work and Economic Growthâ€?",
        "options": [
          "7",
          "9",
          "8",
          "10"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q90",
        "text": "Q90. The 2030 Agenda for Sustainable Development was adopted by:",
        "options": [
          "IMF",
          "World Bank",
          "United Nations",
          "WTO"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q91",
        "text": "Q91. Which is a major goal of industrial ecology?",
        "options": [
          "Promote landfills",
          "Maximize extraction",
          "Focus on energy exports",
          "Waste from one process becomes input for another"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q92",
        "text": "Q92. In environmental management, â€œEMSâ€ stands for:",
        "options": [
          "Environmental Mapping Survey",
          "Energy Management Setup",
          "Environmental Monitoring Station",
          "Environmental Management System"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2",
          "environment"
        ]
      },
      {
        "id": "ess-u2-q93",
        "text": "Q93. A company calculating its â€œScope 3 emissionsâ€ is focusing on:",
        "options": [
          "Vehicle emissions only",
          "Indirect emissions from supply chains",
          "Emissions from renewable sources",
          "Direct emissions from its own processes"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q94",
        "text": "Q94. Which SDG emphasizes partnerships to achieve the goals?",
        "options": [
          "13",
          "12",
          "17",
          "11"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q95",
        "text": "Q95. The Global Reporting Initiative (GRI) is associated with:",
        "options": [
          "Ozone monitoring",
          "Fossil fuel exploration",
          "Sustainability reporting standards",
          "Carbon credit trading"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      },
      {
        "id": "ess-u2-q96",
        "text": "Q96. Which is an example of local-level sustainability initiative?",
        "options": [
          "Paris Agreement",
          "G7 Summit",
          "UNFCCC meetings",
          "Community-based rainwater harvesting"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 2",
        "tags": [
          "ess",
          "unit-2"
        ]
      }
    ]
  },
  {
    "id": "ess-u3",
    "name": "Unit 3",
    "title": "Unit 3",
    "subject": "ESS",
    "category": "Environmental Studies & Sustainability",
    "unit": 3,
    "cycle": "physics",
    "description": "ESS practice quiz for Unit 3. Total 60 questions.",
    "difficulty": "medium",
    "tags": [
      "ess",
      "physics",
      "unit-3"
    ],
    "version": "1.0.0",
    "questionsCount": 60,
    "questions": [
      {
        "id": "ess-u3-q1",
        "text": "Which of the following is NOT a principle of the 3R concept?",
        "options": [
          "Reduce",
          "Refuel",
          "Recycle",
          "Reuse"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q2",
        "text": "Zero waste strategy aims at:",
        "options": [
          "Reducing cost of production",
          "Producing energy from waste",
          "Using only renewable resources",
          "Complete elimination of waste generation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "waste"
        ]
      },
      {
        "id": "ess-u3-q3",
        "text": "In circular economy, the main focus is on:",
        "options": [
          "Product reuse and resource efficiency",
          "Increasing fossil fuel use",
          "Linear consumption of resources",
          "Exporting waste to other countries"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q4",
        "text": "The linear economy model follows which sequence?",
        "options": [
          "Extractâ€“Produceâ€“Dispose",
          "Reuseâ€“Recycleâ€“Remanufacture",
          "Reduceâ€“Reuseâ€“Recycle",
          "Makeâ€“Useâ€“Recycle"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q5",
        "text": "â€œCradle-to-cradleâ€ approach is linked with:",
        "options": [
          "Circular economy",
          "Fossil energy use",
          "Urban sprawl",
          "Linear economy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q6",
        "text": "Which international organization popularized the concept of circular economy?",
        "options": [
          "Ellen MacArthur Foundation",
          "UNEP",
          "World Bank",
          "UNDP"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q7",
        "text": "Industrial symbiosis in circular economy refers to:",
        "options": [
          "Sharing of waste/resources among industries",
          "Offsetting carbon emissions",
          "Building energy-efficient homes",
          "Disposal of waste in landfills"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q8",
        "text": "A â€œZero-waste cityâ€ ensures:",
        "options": [
          "100% incineration of waste",
          "Disposal in controlled landfills",
          "More energy consumption",
          "100% recycling and recovery of materials"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "waste"
        ]
      },
      {
        "id": "ess-u3-q9",
        "text": "LCA stands for:",
        "options": [
          "Life Cycle Assessment",
          "Long-term Climate Action",
          "Low Carbon Adaptation",
          "Life Carbon Analysis"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q10",
        "text": "ISO 14040 standard deals with:",
        "options": [
          "Life Cycle Assessment framework",
          "Wastewater treatment",
          "Environmental auditing",
          "Energy labeling"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q11",
        "text": "Which is NOT a phase of Life Cycle Assessment?",
        "options": [
          "Inventory analysis",
          "Revenue generation",
          "Impact assessment",
          "Goal and scope definition"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q12",
        "text": "Functional unit in LCA represents:",
        "options": [
          "Standardized measure of service/product performance",
          "The emission per factory",
          "Total cost of product",
          "Recyclable component"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q13",
        "text": "â€œCradle-to-graveâ€ assessment includes:",
        "options": [
          "Extraction to disposal",
          "Use phase only",
          "Transport emissions only",
          "Recycling only"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q14",
        "text": "ISO 14001 primarily relates to:",
        "options": [
          "Product quality standards",
          "Energy audits",
          "Environmental management systems",
          "Occupational health and safety"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q15",
        "text": "Carbon footprint assessment is an example of:",
        "options": [
          "Environmental audit",
          "Costâ€“benefit analysis",
          "Green building certification",
          "LCA impact assessment"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q16",
        "text": "In LCA, midpoint indicators measure:",
        "options": [
          "Direct financial savings",
          "Biodiversity conservation",
          "Cause-effect chain at problem level",
          "Socio-economic effects"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q17",
        "text": "Which of the following is a limitation of LCA?",
        "options": [
          "It requires assumptions and large data",
          "It ignores energy consumption",
          "It cannot compare materials",
          "It cannot be standardized"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q18",
        "text": "EIA is mandated in India under which Act?",
        "options": [
          "Air Act 1981",
          "Water Act 1974",
          "Environment Protection Act 1986",
          "Factories Act 1948"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q19",
        "text": "Scoping in EIA refers to:",
        "options": [
          "Monitoring post-project impacts",
          "Identifying potential impacts and issues",
          "Licensing industries",
          "Auditing industrial waste"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q20",
        "text": "Which of the following is a limitation of EIA?",
        "options": [
          "Prevents pollution",
          "Encourages renewable use",
          "Protects biodiversity",
          "Cannot predict cumulative impacts accurately"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q21",
        "text": "Rapid EIA refers to assessment within:",
        "options": [
          "1 week",
          "6 months",
          "1 year",
          "3 months"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q22",
        "text": "Social impact assessment (SIA) is usually part of:",
        "options": [
          "LCA",
          "ISO 9001",
          "Green building certification",
          "EIA"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q23",
        "text": "Which one is NOT an EIA methodology?",
        "options": [
          "Checklist method",
          "Pareto chart",
          "Network method",
          "Overlay mapping"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q24",
        "text": "The public hearing stage in EIA is important for:",
        "options": [
          "Industrial profit",
          "Technical validation only",
          "Environmental clearance bypass",
          "Transparency and participation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q25",
        "text": "Which rating system is used in India for green buildings?",
        "options": [
          "BREEAM",
          "GRIHA",
          "WELL",
          "LEED"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q26",
        "text": "Fly ash bricks are considered a:",
        "options": [
          "Hazardous material",
          "Non-renewable material",
          "Synthetic material",
          "Green building material"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q27",
        "text": "Which of the following is NOT a feature of green buildings?",
        "options": [
          "Natural lighting",
          "Energy efficiency",
          "Rainwater harvesting",
          "High embodied energy materials"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q28",
        "text": "Embodied energy of a material refers to:",
        "options": [
          "Energy used in lighting the building",
          "Operational energy",
          "Energy saved through recycling",
          "Total energy consumed during production, transport, and installation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "energy"
        ]
      },
      {
        "id": "ess-u3-q29",
        "text": "The concept of passive solar design in buildings aims to:",
        "options": [
          "Increase artificial heating",
          "Increase fossil fuel dependence",
          "Minimize use of air conditioning",
          "Reduce natural lighting"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "solar"
        ]
      },
      {
        "id": "ess-u3-q30",
        "text": "Which material has the highest embodied energy?",
        "options": [
          "Glass",
          "Timber",
          "Brick",
          "Cement"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "energy"
        ]
      },
      {
        "id": "ess-u3-q31",
        "text": "Net-zero energy buildings are those that:",
        "options": [
          "Produce as much energy as they consume",
          "Generate energy from fossil fuels",
          "Do not use any energy",
          "Are built with only recycled materials"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "energy"
        ]
      },
      {
        "id": "ess-u3-q32",
        "text": "Which is the most sustainable transport mode among the following?",
        "options": [
          "Bicycle",
          "Bus",
          "Airplane",
          "Car"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q33",
        "text": "The primary aim of sustainable transport is:",
        "options": [
          "Promoting private vehicle ownership",
          "Building more highways",
          "Encouraging air travel",
          "Reducing carbon emissions and congestion"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q34",
        "text": "Electric vehicles are more sustainable mainly because:",
        "options": [
          "They have zero tailpipe emissions",
          "They require no energy input",
          "They are cheaper than petrol cars",
          "They increase fossil fuel demand"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q35",
        "text": "Which of the following is NOT a non-conventional energy source?",
        "options": [
          "Solar",
          "Nuclear",
          "Biomass",
          "Wind"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "energy"
        ]
      },
      {
        "id": "ess-u3-q36",
        "text": "Hydrogen fuel cells produce electricity with by-product:",
        "options": [
          "Methane",
          "Sulphur",
          "Water",
          "COâ‚‚"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "cell"
        ]
      },
      {
        "id": "ess-u3-q37",
        "text": "Energy cycle related to emission and sequestration mainly refers to:",
        "options": [
          "Nitrogen cycle",
          "Phosphorus cycle",
          "Carbon cycle",
          "Sulphur cycle"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "energy"
        ]
      },
      {
        "id": "ess-u3-q38",
        "text": "Carbon sequestration can be enhanced by:",
        "options": [
          "Mining activities",
          "Burning fossil fuels",
          "Deforestation",
          "Afforestation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q39",
        "text": "Which renewable source is most location-specific?",
        "options": [
          "Solar",
          "Biomass",
          "Wind",
          "Tidal"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q40",
        "text": "Which technology is most suitable for decentralized rural electrification?",
        "options": [
          "Coal-fired power",
          "Gas turbines",
          "Solar PV",
          "Nuclear"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q41",
        "text": "Green engineering primarily aims at:",
        "options": [
          "Reducing labor cost",
          "Increasing fossil fuel efficiency",
          "Maximizing profit",
          "Designing products and processes with minimal environmental impact"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "ess-u3-q42",
        "text": "Eco-design principle in green engineering emphasizes:",
        "options": [
          "Design for waste",
          "Design for environment",
          "Design for rapid obsolescence",
          "Design for profit"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "ess-u3-q43",
        "text": "Sustainable urbanization is MOST closely linked with:",
        "options": [
          "Overpopulation",
          "Urban sprawl",
          "Industrialization",
          "Smart cities concept"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q44",
        "text": "Which UN goal focuses on sustainable cities and communities?",
        "options": [
          "SDG 10",
          "SDG 11",
          "SDG 9",
          "SDG 13"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q45",
        "text": "Mixed land use planning in cities helps in:",
        "options": [
          "Increasing pollution",
          "Decreasing walkability",
          "Encouraging automobile use",
          "Reducing commuting distances"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q46",
        "text": "Socio-economic sustainability in cities includes:",
        "options": [
          "Housing for all",
          "Access to healthcare and education",
          "Employment opportunities",
          "All of the above"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q47",
        "text": "Which urban transport strategy reduces emissions most effectively?",
        "options": [
          "Express highways",
          "Carpooling",
          "Fuel subsidies",
          "Free parking zones"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q48",
        "text": "One key principle of sustainable urban development is:",
        "options": [
          "Increasing car ownership",
          "Compact city design",
          "Higher waste generation",
          "Relocation of industries only"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q49",
        "text": "Which factor is NOT directly linked with sustainable urbanization?",
        "options": [
          "Urban greenery",
          "Higher consumerism",
          "Renewable energy adoption",
          "Energy-efficient buildings"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q50",
        "text": "Which is an example of technological change for sustainable cities?",
        "options": [
          "Solar rooftops",
          "Smart grids",
          "Electric mobility",
          "All of the above"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q51",
        "text": "A city that reuses treated wastewater for irrigation follows:",
        "options": [
          "Fossil economy",
          "Zero waste principle",
          "EIA",
          "ISO 9000"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "waste",
          "water"
        ]
      },
      {
        "id": "ess-u3-q52",
        "text": "Which combination best ensures low-carbon concrete?",
        "options": [
          "OPC + Fly Ash + GGBS",
          "OPC + Sand + Steel",
          "OPC + Limestone only",
          "OPC + Plastic"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q53",
        "text": "â€œWaste-to-energy plantsâ€ fall under which sustainability practice?",
        "options": [
          "Circular economy",
          "ISO 14040",
          "Green transport",
          "Green engineering"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "energy",
          "waste"
        ]
      },
      {
        "id": "ess-u3-q54",
        "text": "The major drawback of solar PV is:",
        "options": [
          "No emissions",
          "Intermittent power generation",
          "Scalability",
          "Easy installation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "solar"
        ]
      },
      {
        "id": "ess-u3-q55",
        "text": "In urban mobility, BRTS stands for:",
        "options": [
          "Bio Renewable Transport Strategy",
          "Bus Rapid Transit System",
          "Built Renewable Transport Scheme",
          "Battery Recycling Transport System"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q56",
        "text": "Which is an example of sequestration technology?",
        "options": [
          "Direct air capture",
          "Steel production",
          "Coal mining",
          "Fossil fuel burning"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q57",
        "text": "Life cycle cost analysis of a building would include:",
        "options": [
          "Operation, maintenance, and disposal cost",
          "Initial cost only",
          "Decoration cost only",
          "Land cost only"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q58",
        "text": "Which one is a socio-economic benefit of green buildings?",
        "options": [
          "Increased productivity",
          "Reduced health costs",
          "Better indoor air quality",
          "All of the above"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      },
      {
        "id": "ess-u3-q59",
        "text": "Which practice directly aligns with â€œGreen Engineeringâ€?",
        "options": [
          "Burning fossil fuels efficiently",
          "Using asbestos in construction",
          "Designing biodegradable plastics",
          "Landfilling industrial waste"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3",
          "engine"
        ]
      },
      {
        "id": "ess-u3-q60",
        "text": "Sustainable development is best described as:",
        "options": [
          "Unlimited growth at any cost",
          "Meeting present needs without compromising future generations",
          "Exclusive use of fossil fuels",
          "Maximum profit orientation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "ESS - Unit 3",
        "tags": [
          "ess",
          "unit-3"
        ]
      }
    ]
  },
  {
    "id": "scr-u1",
    "name": "SCR Unit:1 - Rural & Social Topics",
    "title": "SCR Unit:1 - Rural & Social Topics",
    "subject": "SCR",
    "category": "Social Connect and Responsibility",
    "unit": 1,
    "cycle": "physics",
    "description": "SCR practice quiz for Unit 1. Total 114 questions.",
    "difficulty": "medium",
    "tags": [
      "scr",
      "physics",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 114,
    "questions": [
      {
        "id": "scr-u1-q1",
        "text": "Q1. Which of the following is not a feature of a village?",
        "options": [
          "Less population",
          "Less diversity",
          "Impersonal relationship",
          "Predominance of primary sector and allied activities"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q2",
        "text": "Q2. Which among the following is not a form of diversity in India?",
        "options": [
          "Geographical diversity",
          "Linguistic diversity",
          "Religious diversity",
          "None of the above"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q3",
        "text": "Q3. Caste is not a/an ....................",
        "options": [
          "Endogamous system",
          "Hereditary system",
          "Hierarchical system",
          "Exogamous system"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q4",
        "text": "Q4. Marriage of one man with several sisters is called .......................",
        "options": [
          "Monogamous marriage",
          "Sororal polygyny",
          "Non-Sororal polygyny",
          "Levirate"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q5",
        "text": "Q5. The Hindu Marriage Act was enacted in the year .......................",
        "options": [
          "1945",
          "1955",
          "1965",
          "1975"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q6",
        "text": "Q6. 'History of Human Marriage' is written by .....................",
        "options": [
          "Malinowski",
          "Westermarck",
          "A.R. Desai",
          "S.C. Dube"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q7",
        "text": "Q7. More women and less men may lead to ....................",
        "options": [
          "Polygamy",
          "Polygyny",
          "Polyandry",
          "None of the above"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q8",
        "text": "Q8. Which among the following is not an endogamous group?",
        "options": [
          "Caste",
          "Varna",
          "Gotra",
          "Religion"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q9",
        "text": "Q9. Kinship relations established through blood is called ......................",
        "options": [
          "Affinal",
          "Conjugal",
          "Consanguineous",
          "None of the above"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q10",
        "text": "Q10. Marriage of high caste man with a low caste woman is called.......................",
        "options": [
          "Hypogamy",
          "Hypergamy",
          "Monogamy",
          "Endogamy"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q11",
        "text": "Q11. When a man marries the sister of his death wife is called......................",
        "options": [
          "Exogamy",
          "Endogamy",
          "Sororate",
          "Levirate"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q12",
        "text": "Q12. Which of the following factors may bring changes in marriage system?",
        "options": [
          "Traditional values",
          "Customs",
          "Folkways",
          "Modern education"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q13",
        "text": "Q13. Private property in land introduced in India during ....................",
        "options": [
          "Ancient period",
          "Medieval period",
          "British period",
          "After Independence"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q14",
        "text": "Q14. Fragmentation of land may not lead to ..............................",
        "options": [
          "Less yielding",
          "Poverty",
          "Higher production",
          "Growth of indebtedness"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q15",
        "text": "Q15. The example of non-cultivating owners of land is ..........................",
        "options": [
          "Absentee landlord",
          "Farmers",
          "Peasants",
          "None of the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q16",
        "text": "Q16. The full form of OBC is........................",
        "options": [
          "Other Backward Class",
          "Other Backward Caste",
          "Over Backward Class",
          "Over Backward Caste"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q17",
        "text": "Q17. Common territory is a feature of ............................",
        "options": [
          "SC",
          "ST",
          "OBC",
          "All of the above"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q18",
        "text": "Q18. Geographical isolation is a problem for ......................................",
        "options": [
          "Caste",
          "Class",
          "Tribe",
          "Religion"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q19",
        "text": "Q19. Which of the following statement is NOT correct about Pradhan Mantra Kaushal Vikas Yojna?",
        "options": [
          "It was launched in March 2015.",
          "It will be implemented by the ministry of skill development and entrepreneurship.",
          "It will provide training to 300 million youths.",
          "It will focus on the class X and class XII students."
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q20",
        "text": "Q20. Launching of Sansad Adarsh Gram Yojna is related to the................",
        "options": [
          "Vallabh Bhai Patel",
          "Deen Dayal Upadhyay",
          "Mahatma Gandhi",
          "Jai Prakash Narayan"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q21",
        "text": "Q21. Jawahar Gram Samriddhi Yojna was launched in...................",
        "options": [
          "1999",
          "2001",
          "1996",
          "1995"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q22",
        "text": "Q22. \"TRYSEM\" a Programme made for the",
        "options": [
          "Employment to Rural youths",
          "Employment to Urban youths",
          "Development of nutrition intake in the food of poor of the country.",
          "Providing road connectivity to the villages"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q23",
        "text": "Q23. When National Horticulture Mission was launched?",
        "options": [
          "2001",
          "2010",
          "2005",
          "2007"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q24",
        "text": "Q24. A scientific distinction between rural and urban community can be made on the basis of",
        "options": [
          "density of population",
          "area covered",
          "occupation followed by people.",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q25",
        "text": "Q25. Industrialization weakens the ......................",
        "options": [
          "Role of religion in social life",
          "Father's authority in the family",
          "Caste system",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q26",
        "text": "Q26. Unlike village community, urban society lacks in ..............................",
        "options": [
          "Secondary social control",
          "Social tolerance",
          "Self - sufficiency",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q27",
        "text": "Q27. ......................... is a self - contained unit where members share a sense of belonging and a common territorial base.",
        "options": [
          "Society",
          "Community",
          "Association",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q28",
        "text": "Q28. is the term used to refer the relationship between human beings and their physical environment",
        "options": [
          "Human physiology",
          "Human ecology",
          "Human environment",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "environment"
        ]
      },
      {
        "id": "scr-u1-q29",
        "text": "Q29. The change in village community may be seen in.........................",
        "options": [
          "Caste system",
          "Jajmani system",
          "Family system",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q30",
        "text": "Q30. Why did villages in India tend to have more autonomy than villages in surrounding countries?",
        "options": [
          "Villages in India were recognized as independent social units, each with their own council of leaders",
          "Each village in India had its own army, which meant that villages had more political autonomy",
          "Villages in India had higher income which meant that villages had more economic autonomy",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q31",
        "text": "Q31. Why are the villages in India witnessing a change in their overall economic activities?",
        "options": [
          "Bigger families and less sources of income",
          "Small agricultural lands with less productivity",
          "After getting educated, the younger generation does not want to stay in the villages",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q32",
        "text": "Q32. In India, which of the following year the Department of Ministry for Women and Child development was formed?",
        "options": [
          "1983",
          "1985",
          "1987",
          "1991"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q33",
        "text": "Q33. Which of the following factors responsible for contributing in social change?",
        "options": [
          "Cultural pluralism",
          "Outstanding leadership",
          "Technological development",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q34",
        "text": "Q34. There were several evil social practices like sati, child marriage, ban on widow remarriage, practice of polygamy, etc. which wes a matter of debate during.................",
        "options": [
          "17th Century",
          "18th Century",
          "19th Century",
          "20th Century"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q35",
        "text": "Q35. Schedule V and VI of the Indian constitution are related to...............",
        "options": [
          "Decide state boundaries between the states",
          "Decide the powers and responsibilities of Panchayati Raj",
          "Protection of rights of tribals",
          "Protection of minorities in the country"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "scr-u1-q36",
        "text": "Q36. Which one of the following is not the basis of community?",
        "options": [
          "Common locality",
          "Community sentiment",
          "Common political ideology",
          "Common way of life"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q37",
        "text": "Q37. Which among the following is the distinctive characteristic of human society?",
        "options": [
          "Capacity to propagate offspring's",
          "Aggressive behaviour",
          "Culture",
          "Self or We feeling"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q38",
        "text": "Q38. ............................. is a socially defined position in a group or society.",
        "options": [
          "Role",
          "Interaction",
          "Status",
          "Deviance"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q39",
        "text": "Q39. Farming is the chief occupation of the people belonging to ......................",
        "options": [
          "The pastoral classes",
          "The agricultural classes",
          "The commercial classes",
          "None of the above"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q40",
        "text": "Q40. In an agrarian society, who are living by tilling the lands of others on a crop sharing basis?",
        "options": [
          "Cultivators",
          "Share croppers",
          "Overseers",
          "Seasonal peasants"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q41",
        "text": "Q41. Patriarchal society means ......................",
        "options": [
          "a society dominated by men",
          "a society dominated by women",
          "a society where there is equality between men and women",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q42",
        "text": "Q42. The Equal Remuneration Act, of _______ provides that equal wages should be paid to equal work.",
        "options": [
          "1977",
          "1976",
          "1986",
          "2021"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q43",
        "text": "Q43. The National Average of child sex ratio (number of girl children per thousand boys) in the country as per Census 2011 was ....................................",
        "options": [
          "961",
          "944",
          "914",
          "1020"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q44",
        "text": "Q44. ........................... are those laws that deal with family-related matters such as marriage, divorce, adoption, inheritance, etc.",
        "options": [
          "Family Laws",
          "Law of Inheritance",
          "Religious Laws",
          "State Laws"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q45",
        "text": "Q45. Deforestation may reduce the chances of ..............................",
        "options": [
          "Rainfall",
          "Soil Erosion",
          "Landslides",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q46",
        "text": "Q46. What is the main significance of sustainable development?",
        "options": [
          "to preserve the natural resources for the needs of the future generation",
          "to exploit the available resource for rapid improvement",
          "to increase the cost of available natural resources",
          "to increase the reservoirs of natural resources"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q47",
        "text": "Q47. Which of the following is not a natural resource?",
        "options": [
          "Water",
          "Electricity",
          "Air",
          "Soil"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q48",
        "text": "Q48. Which sector is the backbone of Indian economy?",
        "options": [
          "Agriculture sector",
          "Industrial sector",
          "Financial Sector",
          "Tourism Sector"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q49",
        "text": "Q49. Which among the following does not belong to welfare schemes for the farmers?",
        "options": [
          "Kisan Credit Card Scheme",
          "SHG Bank Linkage Programme",
          "National Agricultural Insurance Scheme",
          "Employee Referral Scheme"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q50",
        "text": "Q50. When was On Farm Water Management Scheme launched?",
        "options": [
          "July 2000",
          "March 2002",
          "March 2004",
          "January 2004"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q51",
        "text": "Q51. Which of the following is the major source of fresh water which is available in India?",
        "options": [
          "Ocean Water",
          "River Water",
          "Pond Water",
          "Ground Water"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q52",
        "text": "Q52. The rank of India in terms of water availability per person pain the world is......................",
        "options": [
          "130",
          "131",
          "132",
          "133"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q53",
        "text": "Q53. Ground water is accessed by",
        "options": [
          "Drilling/Digging Wells",
          "Drip Irrigation",
          "Bamboo Irrigation",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q54",
        "text": "Q54. Which Is Not a Source of Fresh Water?",
        "options": [
          "Glaciers and ice sheets",
          "Oceans",
          "Rivers",
          "Surface run-off water"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q55",
        "text": "Q55. Which of the following is/are not causes of water scarcity?",
        "options": [
          "Growing Population",
          "Growing water intensive crops",
          "Expansion of Irrigation facilities",
          "Water harvesting techniques"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q56",
        "text": "Q56. The Ministry of Water Resources estimates total water demand rising to in 2025 is .............",
        "options": [
          "1093 BCM",
          "3003 BCM",
          "4053 BCM",
          "5083 BCM"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q57",
        "text": "Q57. Which Policy stipulates water allocation priorities?",
        "options": [
          "Jal Kranti Abhiyan",
          "National mission for Ganga clean",
          "National water policy",
          "Jal Shakti mission"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q58",
        "text": "Q58. The Water (Prevention and Control of Pollution) Act was enacted in the year ..................",
        "options": [
          "1979",
          "1974",
          "2004",
          "1994"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "pollution",
          "water"
        ]
      },
      {
        "id": "scr-u1-q59",
        "text": "Q59. The rapid reduction in groundwater table in several regions in India is primarily the result is....",
        "options": [
          "Climate change",
          "Over exploitation of the ground water for irrigation",
          "Ground water use for domestic purposes",
          "Lack of artificial recharge of ground water"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q60",
        "text": "Q60. What is 'virtual water'?",
        "options": [
          "Wastewater generated from domestic activities",
          "The volume of water used in the production of goods and services",
          "Water used for irrigation",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q61",
        "text": "Q61. A major portion of the rural population consists of ........................  income groups.",
        "options": [
          "Low",
          "Medium",
          "High",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q62",
        "text": "Q62. Many companies are now turning their attention to .................  markets",
        "options": [
          "Urban",
          "Rural",
          "Global",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q63",
        "text": "Q63. For rural marketing ..............................  pricing is more suitable.",
        "options": [
          "Penetration",
          "Skimming",
          "Going",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q64",
        "text": "Q64. Marketing research is a part of .............................  stage of rural marketing strategy.",
        "options": [
          "Execution",
          "Planning",
          "Feedback",
          "Implementation"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q65",
        "text": "Q65. White revolution relates  to .....................",
        "options": [
          "Agriculture",
          "Dairy (Milk) farming",
          "Aquaculture",
          "Mineral resources"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q66",
        "text": "Q66. Green Revolution relates to .................",
        "options": [
          "Agriculture",
          "Dairy (Milk) farming",
          "Aquaculture",
          "Mineral resources"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q67",
        "text": "Q67. Blue revolution relates to ...................",
        "options": [
          "Aquaculture",
          "Agriculture",
          "Milk production",
          "Bee Keeping"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q68",
        "text": "Q68. Consider the following statements: 1) The Accelerated Irrigation Benefits Programme was launched during 1996-97 to provide loan assistance to poor farmers. 2) The Command Area Development Programme was launched in 1974-75 for the development of water-use efficiency. Which of these statements is/are correct?",
        "options": [
          "1 only",
          "Both 1 and 2",
          "2 only",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q69",
        "text": "Q69. Unnat Bharat Ahiyaan is the flagship programme of the .........................",
        "options": [
          "Ministry of Women and Child Welfare",
          "Ministry of Human Resource Development (MHRD)",
          "Ministry of Agriculture",
          "Ministry of Rural Development"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q70",
        "text": "Q70. How many higher educational institutions have been identified for the implementation of Unnat Bharat Abhiyaan?",
        "options": [
          "720",
          "750",
          "710",
          "950"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q71",
        "text": "Q71. Which of the following is the 'National Coordinating Institute' for the implementation of Unnat Bharat Abhiyaan?",
        "options": [
          "IIT Chenai",
          "IIT Bombay",
          "IISc Bangalore",
          "IIT Delhi"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q72",
        "text": "Q72. The Unnat Bharat Abhiyaan is focused to promote development of rural areas based on .........",
        "options": [
          "Ghandhian vision of 'rural republics' using local resources and decentralized eco-friendly technologies",
          "Ghandian vision of religious tolerance and grama swaraj",
          "Ghandian principle separation of politics from the influence of religion",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q73",
        "text": "Q73. Unnat Bharat Abhyaan has an intention to ...............",
        "options": [
          "To build strong base of rural education in higher educational institutions",
          "To leverage knowledge and resources of premier educational and research institute in rural development",
          "To inform the students about government schemes and programmes for rural development",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q74",
        "text": "Q74. Unnat Bharat Abhiyaan focus on intervention in the following areas of rural development: 1. Human Resource Development 2. Material/Economic Development",
        "options": [
          "1 only",
          "2 only",
          "Both 1 and 2",
          "Neither 1 nor 2"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q75",
        "text": "Q75. One of the following is not a characteristic of rural lifestyle.",
        "options": [
          "Lower population density",
          "Better job opportunity in MNCs and higher level of income",
          "A smaller choice when it comes to shopping, medical services, etc.",
          "All of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q76",
        "text": "Q76. 'Pongal' and 'Baisakhi' are the harvest festival of the following states respectively.",
        "options": [
          "Panjab and Karnataka",
          "Tamil Nadu and Karnataka",
          "Tamil Nadu and Punjab",
          "Punjab and Tamil Nadu"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q77",
        "text": "Q77. 'Geographical isolation' is one of the",
        "options": [
          "Chronic health issues observed in rural areas of India",
          "One of the disparities faced by the rural people in India",
          "Method of punishment to the social offenders during traditional village life",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q78",
        "text": "Q78. One of the following is the basic unit of society.",
        "options": [
          "Family",
          "Non Governmental Organizations",
          "Religious units",
          "Social clubs"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q79",
        "text": "Q79. 'Coresidentiality' means",
        "options": [
          "that the residences are located in the same locality in the rural area",
          "that they have joint ownership of property",
          "that members of a family live under the same roof",
          "that they eat together using a common kitchen"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q80",
        "text": "Q80. 'Commensality' implies",
        "options": [
          "that the residences are located in the same locality in the rural area",
          "that they have joint ownership of property",
          "that members of a family live under the same roof",
          "that they eat together using a common kitchen"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q81",
        "text": "Q81. 'Co-parcenary' means",
        "options": [
          "that the residences are located in the same locality in the rural area",
          "that they have joint ownership of property",
          "that members of a family live under the same roof",
          "that they eat together using a common kitchen"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q82",
        "text": "Q82. 'Linear Settlement' means ....................",
        "options": [
          "the houses are strung out, each surrounded by its own compound. However, there is little to physically demarcate where one village ends and another begins.",
          "a tight cluster of houses is surrounded by the fields of the villagers.",
          "simply a scattering of homesteads or clusters of two or three houses. In this case also physical demarcation of villages is not clear.",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q83",
        "text": "Q83. The biological and psychological function of a family include: 1. Reproduction 2. Division of Labour 3. Love and Affection 4. Selection of Life mate",
        "options": [
          "1 only",
          "Both 1 and 2",
          "Both 1 and 3",
          "All of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q84",
        "text": "Q84. Which of the following is not a social and economic function of a family? 1. Status establishment 2. Division of Labour 3. Love and Affection 4. Selection of Life mate",
        "options": [
          "1 only",
          "Both 1 and 2",
          "4 only",
          "3 only"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q85",
        "text": "Q85. Which of the following are the characteristics of caste system?",
        "options": [
          "Restricted Food habits",
          "Reinforcement by Religious Beliefs",
          "Caste Associations",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q86",
        "text": "Q86. Caste and Gender are..............",
        "options": [
          "Not related",
          "Highly correlated",
          "Caste has no influence on gender behaviour",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q87",
        "text": "Q87. Chastity of Women strongly related to ...............",
        "options": [
          "Caste status",
          "Social behaviour of women",
          "Religious practices",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q88",
        "text": "Q88. Rural Value System is primarily ....................................",
        "options": [
          "Individualistic",
          "Communitarian and relational",
          "Self oriented",
          "All of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q89",
        "text": "Q89. One of the following is the reward of Rural Value System.",
        "options": [
          "Economic dominance",
          "Political Status in the society",
          "Emotional Support",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q90",
        "text": "Q90. Which of the following underpins the existence of human society and civilization?",
        "options": [
          "Regular source of income",
          "Socio-economic status",
          "Muscle and Money power",
          "Nature"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q91",
        "text": "Q91. Which one of the following is a type of resource based on the sources of its origin?",
        "options": [
          "Potential Resources",
          "Biotic and Abiotic resources",
          "Community Resources",
          "All of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q92",
        "text": "Q92. Who stated 'Soul of India lives in her villages'.",
        "options": [
          "Bala Gangadhara Tilak",
          "Mahatma Gandhiji",
          "Sardar Vallabha Bhai Patel",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q93",
        "text": "Q93. Gandhiji emphasised that all social property should be held in trust. This related to .............",
        "options": [
          "Trusteeship",
          "Panchayat Raj System",
          "Democratic Decentralization",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q94",
        "text": "Q94. Which of the following related with development of Rural Road infrastructure?",
        "options": [
          "Pradhan Mantri Kisan Samman Yojana (PMKSY)",
          "Pradhan Mantri Awaas Yojana - Gramin (PMAY â€“ G)",
          "Pradhan Mantri Gram Sadak Yojana (PMGSY)",
          "All of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q95",
        "text": "Q95. The Deendayal Upadhyaya Gram Jyoti Yojana (DDUGJY) was launched in ...........",
        "options": [
          "2021",
          "2015",
          "2020",
          "2019"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q96",
        "text": "Q96. The Pradhan Mantri Ujjwala Yojana (PMUY) aims to provide .....................",
        "options": [
          "clean cooking fuel to rural poor",
          "Electricity connection to rural households",
          "Supply of pure and clear drinking water rural households",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q97",
        "text": "Q97. Which one of the following is instrumental Indian Green Revolution?",
        "options": [
          "Former Prime Minister Smt. Indira Gandhi",
          "Shri M S Swaminathan",
          "Shri Varghese Kurian",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q98",
        "text": "Q98. Paramparagat Krishi Vikas Yojana (PKVY) was launched in 2015 by the Prime Minister Sri Narendra Modi regime to promote ..........................",
        "options": [
          "Cultivation of commercial crops",
          "Dairy farming",
          "Organic farming",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q99",
        "text": "Q99. Which of the following is/are determinants of Rural Livelihood? 1. Gender 2. Caste 3. Inherited livelihood 4. Education and migration",
        "options": [
          "1 and 2 only",
          "1, 2, and 4 only",
          "2, 3, and 4 only",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q100",
        "text": "Q100. Which of the following is/are not a factor determining the Rural Livelihood Diversification? 1. Age 2. Consumption habits and preferences 3. Access to the Credit facility and ability to borrow 4. Dependency Ratio",
        "options": [
          "2 only",
          "1 and 3 only",
          "1, 2, and 4 only",
          "1, 3, and 4 only"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q101",
        "text": "Q101. 'De Jure Possession' with respect to the ownership of land means ..............",
        "options": [
          "Possession in the eyes of law with legal title to the land ownership",
          "Mere occupation and use of land and property",
          "Ownership of the land for being in possession for relatively longer period",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q102",
        "text": "Q102. The formal ownership rights/presumptive titling is based on legal documents such as ..............",
        "options": [
          "Sale Deed",
          "Tax Receipts",
          "Record of Rights",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "scr-u1-q103",
        "text": "Q103. Which of the following Act aims at 'digitization' of land records?",
        "options": [
          "'Draft Model of Land Title Act, 2019' by NITI Aayog.",
          "National Sample Survey Report, 2019",
          "Land Redistribution and Reforms Policy, 2007",
          "Forest Rights Act, 2006"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q104",
        "text": "Q104. Which of the following grants equal rights to the women of Hindu community to the ancestral property?",
        "options": [
          "Hindu Marriage and Succession Act, 2005",
          "Hindu Succession (Amendment) Act, 2005",
          "Draft Model of Land Titles Act, 2019",
          "Land Redistribution and Reforms Policy, 2007"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "scr-u1-q105",
        "text": "Q105. The percentage amount of water locked up in glaciers is ............... of the water on earth.",
        "options": [
          "5%",
          "3%",
          "2%",
          "97%"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q106",
        "text": "Q106. Which of the following is not a water management method?",
        "options": [
          "Desiltation",
          "Artificial rains and feeding",
          "Afforestation",
          "All of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "water"
        ]
      },
      {
        "id": "scr-u1-q107",
        "text": "Q107. The Water (Prevention and Control of Pollution) Act was enacted in ............... to provide for the prevention and control of water pollution, and for the maintaining or restoring of wholesomeness of water in the country.",
        "options": [
          "1974",
          "1997",
          "2003",
          "2021"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1",
          "pollution",
          "water"
        ]
      },
      {
        "id": "scr-u1-q108",
        "text": "Q108. Animal husbandry refers ..........................",
        "options": [
          "to livestock raising and selective breeding",
          "to aquaculture",
          "Commercial exploitation of animals",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q109",
        "text": "Q109. Apiculture and Pisciculture related to the following respectively.",
        "options": [
          "Fish Farming and Bee Farming",
          "Bee Farming and Fish Farming",
          "Bee Farming and Dairy Farming",
          "Poultry Farming and Fish Farming"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q110",
        "text": "Q110. JAM Trinity for rural non-farm livelihood promotion means.....................",
        "options": [
          "Job, Achievement and Money",
          "Jan Dhan, Aadhar and Mobile",
          "Jan Dhan, Account and Money",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q111",
        "text": "Q111. 'Skill India' campaign was launched in ...................",
        "options": [
          "2020",
          "2015",
          "2018",
          "2022"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q112",
        "text": "Q112. NRLM stands for:",
        "options": [
          "National Rural Labour Mission",
          "National Rural Livelihood Mission",
          "National Rural Legislative Mission",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q113",
        "text": "Q113. Rural marketing is nowadays understood through the axes of 4A's which are",
        "options": [
          "Availability, Affordability, Acceptability, and Awareness",
          "Availability, Affordability, Acceptability, and Ability",
          "Availability, Affordability, Ability, and Awareness",
          "Availability, Ability, Acceptability, and Awareness"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      },
      {
        "id": "scr-u1-q114",
        "text": "Q114. Which of the following is/are the challenges of Rural Marketing?",
        "options": [
          "Dispersed markets",
          "Lack of communication and transport facilities",
          "Prevalence of spurious brands and seasonal demand",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 1",
        "tags": [
          "scr",
          "unit-1"
        ]
      }
    ]
  },
  {
    "id": "scr-u2",
    "name": "SCR Unit:2 - Beti Bachao Beti Padhao + Welfare",
    "title": "SCR Unit:2 - Beti Bachao Beti Padhao + Welfare",
    "subject": "SCR",
    "category": "Social Connect and Responsibility",
    "unit": 2,
    "cycle": "physics",
    "description": "SCR practice quiz for Unit 2. Total 102 questions.",
    "difficulty": "medium",
    "tags": [
      "scr",
      "physics",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 102,
    "questions": [
      {
        "id": "scr-u2-q1",
        "text": "Q1. Which of the following are the objectives of the Beti Bachao Beti Padhao scheme?",
        "options": [
          "1,3,4",
          "2,3,4",
          "3 and 4",
          "All"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q2",
        "text": "Q2. Which festival was organized on the theme of Beti Bachao Beti Padhao?",
        "options": [
          "Kala Mahotsava",
          "Mala Utsav",
          "Jana Utsav",
          "Kala Utsav"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q3",
        "text": "Q3. Which of the following is a nodal ministry for Beti Bachao Beti Padhao scheme?",
        "options": [
          "Ministry of Home Affairs",
          "Ministry of Health and Family Welfare",
          "Ministry of Women and Child Development",
          "Niti Ayog"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q4",
        "text": "Q4. Who gave the slogan â€˜Beti Bachao Beti Padhaoâ€™?",
        "options": [
          "Women and Child Development Minister Smriti Irani",
          "Prime Minister Sri Narendra Modi",
          "Home Minister Amit Saha",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q5",
        "text": "Q5. When did â€˜Beti Bachao Beti Padhao abhiyanâ€™ start?",
        "options": [
          "22 January 2016",
          "22 January 2015",
          "22 January 2018",
          "22 January 2022"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q6",
        "text": "Q6. Which is the National Girl Child Day?",
        "options": [
          "12 January",
          "24 January",
          "14 January",
          "10 January"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q7",
        "text": "Q7. â€˜Beti Bachao Beti Padhaoâ€™ was launched in",
        "options": [
          "Rajasthan",
          "Haryana",
          "Punjab",
          "Karnataka"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q8",
        "text": "Q8. Who designed the logo of â€˜Beti Bachao Beti Padhaoâ€™ abhiyan?",
        "options": [
          "Sri Narendra Modi",
          "Dr Manmohan Singh",
          "Shri A J Raghuvendra",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q9",
        "text": "Q9. Customary Village Councils (CVCs) are",
        "options": [
          "State sponsored organizations for local administration",
          "Privately managed administrative bodies with government financial support",
          "Traditional, non-state and unofficial local bodies participating in rural administration",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q10",
        "text": "Q10. â€˜Khap Panchayatâ€™ is an example of",
        "options": [
          "Traditional and non-official local institution participating in village administration",
          "Government sponsored traditional private establishments of village administration",
          "A form of government approved judicial institutions functioning in Indian village administration",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q11",
        "text": "Q11. One of the following started promoting Self Help Groups (SHGs) since 1992 with primary focus on empowerment of women and marginalized sections of the society.",
        "options": [
          "Reserve Bank of India (RBI)",
          "Regional Rural Banks",
          "National Bank for Agriculture and Rural Development (NABARD)",
          "Village Cooperative Societies"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q12",
        "text": "Q12. Which of the following problems is faced by Self Help Groups (SHGs)?",
        "options": [
          "Inadequate financial assistance",
          "Poor financial management",
          "Lack of stability and unity",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q13",
        "text": "Q13. Which of the following committees is connected with matters relating to Panchayat Raj system?",
        "options": [
          "Balwant Rai Mehta Committee",
          "Ashok Mehta Committee",
          "G V K Rao Committee",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q14",
        "text": "Q14. Which Constitutional Amendment Act provides for establishment of Panchayats and Grama Sabha as the foundation of Panchayat Raj System?",
        "options": [
          "73rd Constitutional Amendment Act, 1990",
          "74th Constitutional Amendment Act, 1992",
          "73rd Constitutional Amendment Act, 1992",
          "74th Constitutional Amendment Act, 1994"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "constitution",
          "amendment"
        ]
      },
      {
        "id": "scr-u2-q15",
        "text": "Q15. Panchayat Raj is a",
        "options": [
          "Three-tier system",
          "Two-tier system",
          "Single layer system",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q16",
        "text": "Q16. Not less than .............. of the total number of seats to be reserved for women, further not less than ..................... of the total number of offices for chairperson at all levels of the panchayat to be reserved for women.",
        "options": [
          "One-third ; One-third",
          "One-third and two-third",
          "Two-third: One-third",
          "One-third; one-fourth"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q17",
        "text": "Q17. Which Article of Indian Constitution makes provisions for disqualifications from Panchayats membership?",
        "options": [
          "Article 243B",
          "Article 243F",
          "Article 243J",
          "Article 243K"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "constitution",
          "article"
        ]
      },
      {
        "id": "scr-u2-q18",
        "text": "Q18. Minimum age prescribed to contest in Panchayat elections is",
        "options": [
          "25 years",
          "30 years",
          "21 years",
          "18 years"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q19",
        "text": "Q19. Article ... enshrines the provisions with respect to elections of the Panchayats.",
        "options": [
          "Article 243O",
          "Article 243F",
          "Article 243J",
          "Article 243K"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "article"
        ]
      },
      {
        "id": "scr-u2-q20",
        "text": "Q20. Article ... bars the courts to interfere in Panchayat matters.",
        "options": [
          "Article 243O",
          "Article 243F",
          "Article 243J",
          "Article 243K"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "article"
        ]
      },
      {
        "id": "scr-u2-q21",
        "text": "Q21. PESA Act means",
        "options": [
          "Panchayat Extension and Stipulated Activities Act",
          "Panchayats Extension to Scheduled Area Act",
          "People Empowerment and Skill Augmentation Act",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q22",
        "text": "Q22. Who is recognized as â€˜Father of Rural Developmentâ€™ in India?",
        "options": [
          "S K Dey",
          "Rabindranath Tagore",
          "Raja Ram Mohan Roy",
          "Sardar Vallabha Bai Patel"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q23",
        "text": "Q23. What is the Swachh Bharat Cess (SBC) rate shall be levied and collected in accordance with the provisions of Chapter VI of the Finance Act, 2015?",
        "options": [
          "1.5% of the value of taxable service",
          "0.75% of the value of taxable service",
          "0.5% of the value of taxable service",
          "0.25% of the value of taxable service"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q24",
        "text": "Q24. Which committee is not connected with Panchayat Raj?",
        "options": [
          "Drafting Committee",
          "Balwant Rai Mehta Committee",
          "Ashok Mehta Committee",
          "GVK Rao Committee"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q25",
        "text": "Q25. Balwant Rai Mehta Committee was appointed in the year",
        "options": [
          "1968",
          "1947",
          "1950",
          "1957"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q26",
        "text": "Q26. Who is called the â€˜Father of Panchayat Raj Systemâ€™ in India?",
        "options": [
          "L M Singhvi",
          "Ashok Mehta",
          "Balwant Rai Mehta",
          "G V K Rao"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q27",
        "text": "Q27. Which is the primary and permanent body of Panchayat Raj system?",
        "options": [
          "Standing Committee",
          "Gram Sabha",
          "Khap Panchayat",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q28",
        "text": "Q28. Who holds a record book of details like the map of the land, the crops that are grown there, the ownerâ€™s name, etc.",
        "options": [
          "District Collector",
          "Patwari (Land Measurer)",
          "Panchayat President",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q29",
        "text": "Q29. Sarva Shiksha Abhiyan (SSA) is a comprehensive and integrated flagship programme of Government of India to attain .................",
        "options": [
          "Quality Higher Education",
          "Proficiency in Technical Education",
          "Skill and Expertise in Medical Education",
          "Universal Elementary Education (UEE)"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q30",
        "text": "Q30. RTE came into force on",
        "options": [
          "1 April 2010",
          "22 April 2010",
          "11 April 2010",
          "1 April 2018"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q31",
        "text": "Q31. â€˜Padhe Bharat Badhe Bharatâ€™ is a nation-wide sub-programme of",
        "options": [
          "Holistic Education",
          "New Education Policy (NEP)",
          "National Education Policy (NEP)",
          "Sarva Siksha Abhiyan"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q32",
        "text": "Q32. NIPUN Bharat Mission was launched as part of",
        "options": [
          "Sarva Shiksha Abhiyan in 2021",
          "Samagra Shiksha Abhiyan in 2021",
          "National Education Policy (NEP) in 2021",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q33",
        "text": "Q33. A government of India initiative launched by the then Prime Minister Dr. Manmohan Singh to create a literate society through a variety of teachingâ€“learning programmes for the non-literate and neo-literate of 15 years and above is called as ....................",
        "options": [
          "Samagra Shiksha Abhiyan",
          "Sarva Shiksha Abhiyan",
          "Madhyamika Shiksha Abhiyan",
          "Saakshar Bharat"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q34",
        "text": "Q34. Who was brand ambassador of Beti Bachao Beti Padhao?",
        "options": [
          "Olympian Sakshi Mallik",
          "Olympian Nirav Chopra",
          "Olympian Vijendra Kuman",
          "Olympian Abhinav Bindra"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q35",
        "text": "Q35. Who started â€˜Selfie With Daughterâ€™ initiative?",
        "options": [
          "Narendra Modi",
          "Dr Manmohan Singh",
          "Sunil Jaglan",
          "Smt Smriti Irani"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q36",
        "text": "Q36. Indian healthcare has evolved over the past three decades and is currently at a very critical juncture to achieve the 3As of healthcare; where 3As mean:",
        "options": [
          "Affordability, Accountability, Accuracy",
          "Accessibility, Availability, Accountability",
          "Affordability, Accessibility and Availability",
          "Accessibility, Authenticity, Accountability"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q37",
        "text": "Q37. â€˜Ayushman Bharatâ€™ initiative aiming at achieving Universal Health Coverage was launched in the year .......................",
        "options": [
          "2021",
          "2015",
          "2018",
          "2022"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q38",
        "text": "Q38. National Health Protection Mission will have a defined benefit cover of ............... per family per year",
        "options": [
          "Rs. 3 lakhs",
          "Rs. 10 lakhs",
          "Rs. 5 lakhs",
          "Rs. 1.5 lakhs"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q39",
        "text": "Q39. Indiaâ€™s largest National Health Protection Scheme has been implemented under the name .............",
        "options": [
          "Samman Bharat",
          "Ayushman Bharat",
          "Adarsh Bharat",
          "Nirmaan Bharat"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q40",
        "text": "Q40. Who will head the Ayushman Bharat National Health Protection Mission Council (ABNHPMC) formed at national level to implement the scheme?",
        "options": [
          "Prime Minister",
          "Minister of Health and Family Welfare",
          "Minister of Ayush",
          "Chairman of NITI Ayog"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q41",
        "text": "Q41. The states and UTs are required to set up SHA for the implementation of the scheme. What does SHA stands for?",
        "options": [
          "State Health Agency",
          "Society Health Agency",
          "Strategic Health Agency",
          "Social Health Agency"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q42",
        "text": "Q42. The Ayushman Bharat aims to target about .................... beneficiaries under the scheme?",
        "options": [
          "100 crore",
          "10.74 crore",
          "10.47 crore",
          "10.65 crore"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q43",
        "text": "Q43. The government has partnered with which entity to make the process cashless?",
        "options": [
          "Paytm",
          "Reliance",
          "NITI Ayog",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q44",
        "text": "Q44. Under the Ayushman Bharat programme, government has announced two major initiatives namely National Health Protection Scheme and Health and Wellness Centre as the two flagship programme with the aim to build New India by ..........................",
        "options": [
          "2022",
          "2021",
          "2030",
          "2047"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q45",
        "text": "Q45. With reference to â€˜Ayushman Bharatâ€™ initiative, which of the following statement is correct? 1. Under the Ayushman Bharat programme, government has announced two major initiatives namely National Health Protection Scheme and Health and Wellness Centre as the two flagship programme with the aim to build New India 2. The expenses incurred in this scheme are shared between the Centre and the States in 60:40 ratio.",
        "options": [
          "1 only",
          "2 only",
          "Both 1 and 2",
          "Neither 1 nor 2"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q46",
        "text": "Q46. Which of the following is linked with Ayushman Bharat yojana",
        "options": [
          "ABHA",
          "ASHA",
          "USHA",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q47",
        "text": "Q47. ABHA stands for...... in Ayushman Bharat",
        "options": [
          "All Body Health Assessment",
          "Ayushman Bharat Health Account",
          "Ayushman Bharat Health Assessment",
          "Agreement of Body and Health Assessment"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q48",
        "text": "Q48. Who is eligible for ABHA ID card",
        "options": [
          "All Indian Citizens",
          "Citizens with annual income below Rs. 5 lakhs",
          "Citizens with BPL Card facility",
          "SC, ST and EWS of the society"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q49",
        "text": "Q49. NDHM means",
        "options": [
          "National Direct Health Medication",
          "Natinal Digital Health Monitoring",
          "National Doctors and Health Mentors",
          "National Digital Health Mission"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q50",
        "text": "Q50. With reference to Ayushman Bharat Pradhan Mantri Jana Arogya Yojana (AB-PMJAY) consider the following statements: 1. It has been launched to achieve Universal Health Coverage 2. It is the worldâ€™s largest health insurance scheme fully financed by the government and the cost of implementation is shared between the Centre and the State at 60:40 ratio 3. It is applicable to the people aged 60 and above only",
        "options": [
          "1 only",
          "1 and 2 only",
          "1 and 3 only",
          "2 and 3 only"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q51",
        "text": "Q51. When was the â€˜Swachh Bharat Abhiyanâ€™ initiated?",
        "options": [
          "2016",
          "2015",
          "2018",
          "2014"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q52",
        "text": "Q52. â€˜Swachh Bharat Missionâ€™ aims at: 1. Eliminate open defecation 2. Solid Waste Management",
        "options": [
          "1 only",
          "2 only",
          "Neither 1 nor 2",
          "Both 1 and 2"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "waste"
        ]
      },
      {
        "id": "scr-u2-q53",
        "text": "Q53. â€˜Swachh Bharat Abhiyanâ€™ is a restructured version of",
        "options": [
          "â€˜Nirmal Bharat Abhiyanâ€™, 2009",
          "Clean India Campaign, 2009",
          "Clean City Campaign, 2009",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q54",
        "text": "Q54. Mahatma Gandhiâ€™s 150 birth anniversary was celebrated on",
        "options": [
          "2 October 2019",
          "2 October 2020",
          "2 October 2021",
          "2 October 2018"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q55",
        "text": "Q55. The tagline â€˜Ek Kadam Swachhata Ki Aurâ€™ is given by",
        "options": [
          "Shri Anant Khasbardar of Kolhapur, Maharashtra",
          "Sri Narendra Modi",
          "M S Swaminathan",
          "Ms. Bhagyasri Sheth of Rajkot, Gujarat"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q56",
        "text": "Q56. Who designed the logo of â€˜Swachh Bharat Abhiyanâ€™?",
        "options": [
          "Shri Anant Khasbardar of Kolhapur, Maharashtra",
          "Sri Narendra Modi",
          "M S Swaminathan",
          "Ms. Bhagyasri Sheth of Rajkot, Gujarat"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q57",
        "text": "Q57. Budget fixed for Swachh Bharat Mission â€“ Urban 2.0 (2021-2026) is",
        "options": [
          "100 crores",
          "10.4 thousand crores",
          "75.1 thousand crores",
          "1.41 lakh crores"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q58",
        "text": "Q58. Which civil servant led the â€˜Swachh Bharat Missionâ€™?",
        "options": [
          "Hari Chandana Dasari",
          "Parameswaran Iyer",
          "Renu Raj",
          "Kunwar Bai Yadav"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q59",
        "text": "Q59. At a rally in Champaran the Prime Minister called the campaign â€˜satyagraha se swachhagrahâ€™ in reference Gandhi Champaran Satyagrah launched on .............",
        "options": [
          "13 April 1919",
          "10 April 1916",
          "12 March 1931",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q60",
        "text": "Q60. \"Clean India Mission\" (Swachh Bharat Mission) was officially launched at",
        "options": [
          "Patna, Bihar",
          "Rajghat, New Delhi",
          "Lucknow, UP",
          "Kurukshetra, Haryana"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q61",
        "text": "Q61. Number of sub missions in Swachh Bharat Abhiyan",
        "options": [
          "Two",
          "Four",
          "Six",
          "Three"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q62",
        "text": "Q62. Nirmal Bharat Abhiyan was launched in",
        "options": [
          "2013",
          "2009",
          "2020",
          "2012"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q63",
        "text": "Q63. Objective(s) of Swachh Bharat Abhiyan",
        "options": [
          "To eliminate open defecation",
          "Eradication of manual scavenging",
          "Effective solid waste management",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q64",
        "text": "Q64. Twitter hashtag for Swachh Bharat Mission",
        "options": [
          "#MyIncredibleIndia",
          "#MyCleanIndia",
          "#MyNeatIndia",
          "#MYSmartIndia"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q65",
        "text": "Q65. World Toilet Day observed in India on",
        "options": [
          "14 August",
          "19 November",
          "13 February",
          "15 September"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q66",
        "text": "Q66. First city in India free of manual scavenging",
        "options": [
          "Alwar",
          "Bharuch",
          "Trichy",
          "Jaipur"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q67",
        "text": "Q67. Cleanest village of India",
        "options": [
          "Mawlynnong",
          "Punsari",
          "Dharani",
          "Ballia"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q68",
        "text": "Q68. Tagline of Swachh Bharat Abhiyan",
        "options": [
          "One India, Clean India",
          "Swachh Bharat Mera Bharat",
          "Ek Kadam Swachhata Ki Ore",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q69",
        "text": "Q69. Committee recommended Panchayat Raj system",
        "options": [
          "Drafting Committee",
          "Balwant Rai Mehta Committee",
          "Ashok Mehta Committee",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q70",
        "text": "Q70. System established on direct election",
        "options": [
          "Panchayat Raj",
          "Block Committee",
          "Zilla Parishad",
          "All of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q71",
        "text": "Q71. Article related to Panchayati Raj",
        "options": [
          "Article 324",
          "Article 326",
          "Article 194",
          "Article 243"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "article"
        ]
      },
      {
        "id": "scr-u2-q72",
        "text": "Q72. Main purpose behind Panchayati Raj",
        "options": [
          "Decentralization of political power",
          "Prevent criminalization of politics",
          "Development of villages",
          "To reduce election expenses"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q73",
        "text": "Q73. Schedule added by 73rd Constitutional Amendment",
        "options": [
          "8 Schedule",
          "11 Schedule",
          "12 Schedule",
          "10 Schedule"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2",
          "constitution",
          "amendment"
        ]
      },
      {
        "id": "scr-u2-q74",
        "text": "Q74. Incorrect statement regarding Gram Sabha",
        "options": [
          "It is a body consisting of persons registered in electoral rolls",
          "It is a village assembly of all registered voters",
          "Its power is determined by central government",
          "Its powers/functions are like state legislature"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q75",
        "text": "Q75. True about Panchayati Raj",
        "options": [
          "1 only",
          "2 and 4 only",
          "1 and 3 only",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q76",
        "text": "Q76. Reserved posts for women at all levels in Panchayati Raj",
        "options": [
          "Oneâ€“third",
          "One-fourth",
          "Two-third",
          "No reservation"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q77",
        "text": "Q77. SBSV campaign run by ministry of",
        "options": [
          "Environment and Forest",
          "Human Resource Development",
          "Agriculture",
          "Urban Development"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q78",
        "text": "Q78. Primary goal/focus of Swachh Bharat Mission",
        "options": [
          "Clean India",
          "Digital India",
          "Smart India",
          "Skill India"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q79",
        "text": "Q79. Skill India mission launched on",
        "options": [
          "15 July 2018",
          "15 August 2016",
          "15 July 2015",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q80",
        "text": "Q80. Country partnered in Skill India programme",
        "options": [
          "Bhutan",
          "Russia",
          "USA",
          "UK"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q81",
        "text": "Q81. SANKALP means",
        "options": [
          "Skill Awareness and Knowledge Awareness for Loan Processing Programme",
          "Skill Acquisition and Knowledge Awareness for Livelihood Promotion Programme",
          "Social Acquisition and Knowledge Acquisition for Livelihood Promotion Programme",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q82",
        "text": "Q82. Skill India programmes are managed by",
        "options": [
          "National Skills Development Corporation of India (NSDC)",
          "Urban Development Corporation of India",
          "Labour Unions",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q83",
        "text": "Q83. Skill India Mission associated with ministry",
        "options": [
          "Labour and Family Welfare",
          "Human Resource Development",
          "Skill Development and Entrepreneurship",
          "NITI Ayog"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q84",
        "text": "Q84. Initiative of Skill India Mission",
        "options": [
          "Food for Life Programme",
          "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
          "Right to Education",
          "Grammen Sadak Yojana"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q85",
        "text": "Q85. NRLM statements -1 promotes self-employment.. 2 supported by World Bank",
        "options": [
          "1 only",
          "2 only",
          "Both 1 and 2",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q86",
        "text": "Q86. NRLM â€“ Ajeevika launched by ministry",
        "options": [
          "Labour and Family Welfare",
          "Rural Development",
          "Urban Development",
          "Human Resource Development"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q87",
        "text": "Q87. Platform for sharing experiences of SHGs",
        "options": [
          "Cluster Level Forum",
          "Community Level Forum",
          "Common Leave Facility",
          "None of these"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q88",
        "text": "Q88. NRLM follows",
        "options": [
          "Supply Based Production Strategy",
          "Demand Driven Strategy",
          "Income Driven Strategy",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q89",
        "text": "Q89. World Bank termed which initiative as 'stellar example of rural development'",
        "options": [
          "NRLM",
          "Rural Livelihood Mission",
          "NREGA, 2005",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q90",
        "text": "Q90. NREGA wage employment days",
        "options": [
          "180",
          "200",
          "150",
          "100"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q91",
        "text": "Q91. Key functionary in MNREGA village-level implementation",
        "options": [
          "Village Secretary",
          "Gram Rozgar Sahayak",
          "Gramin Vikas Adhikari",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q92",
        "text": "Q92. First state to employ differently-abled in MNREGA",
        "options": [
          "Kerala",
          "Tamilnadu",
          "Gujarat",
          "Karnataka"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q93",
        "text": "Q93. Job card registration validity in MNREGA",
        "options": [
          "Five",
          "Four",
          "Ten",
          "For life time"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q94",
        "text": "Q94. Who selects Social Audit Committee under MNREGA?",
        "options": [
          "Members of Zilla Panchayat",
          "District Collector",
          "Grama Sabha",
          "Minister for Rural Development"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q95",
        "text": "Q95. Workdays increased from 100 to 150 under MGNREGA in",
        "options": [
          "Karnataka",
          "Tamil Nadu",
          "Kerala",
          "Bihar"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q96",
        "text": "Q96. Largest DBT head in cash benefits last year",
        "options": [
          "MNREGA",
          "LPG Subsidy",
          "Fertilizer Subsidy",
          "Compensation to farmers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q97",
        "text": "Q97. Pradhan Mantri Awaas Yojana â€” Gramin statements",
        "options": [
          "1 only",
          "2 only",
          "Both 1 and 2",
          "Neither 1 nor 2"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q98",
        "text": "Q98. Workdays increased to ... in drought areas under MGNREGA",
        "options": [
          "120",
          "200",
          "150",
          "280"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q99",
        "text": "Q99. National Mission for a Green India merged with",
        "options": [
          "National River Conservation Scheme",
          "Swachh Bharat Abhiyan",
          "National Afforestation Programme",
          "MNREGA"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q100",
        "text": "Q100. MGNREGS statements correct",
        "options": [
          "1 only",
          "1 and 3 only",
          "2 and 3 only",
          "1 and 2 only"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q101",
        "text": "Q101. Development of human resource helped by",
        "options": [
          "Skill development",
          "Improving literacy and access to information",
          "Training",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      },
      {
        "id": "scr-u2-q102",
        "text": "Q102. Rural development aims at",
        "options": [
          "1 only",
          "2 only",
          "1 and 3 only",
          "1, 2, and 3"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "SCR - Unit 2",
        "tags": [
          "scr",
          "unit-2"
        ]
      }
    ]
  },
  {
    "id": "coi-u1",
    "name": "Unit 1",
    "title": "Unit 1",
    "subject": "COI",
    "category": "Constitution of India",
    "unit": 1,
    "cycle": "physics",
    "description": "COI practice quiz for Unit 1. Total 100 questions.",
    "difficulty": "medium",
    "tags": [
      "coi",
      "physics",
      "unit-1"
    ],
    "version": "1.0.0",
    "questionsCount": 100,
    "questions": [
      {
        "id": "coi-u1-q1",
        "text": "Q1. The Constitution of India was enacted by a Constituent Assembly set up",
        "options": [
          "under a resolution of the Provisional Government",
          "under the Cabinet Mission Plan, 1946",
          "by the Indian National Congress",
          "under the Indian Independence Act, 1947"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q2",
        "text": "Q2. The members of the Constituent Assembly were",
        "options": [
          "directly elected by the people",
          "nominated by various political parties",
          "nominated by the rulers of the Indian state",
          "elected by the provincial assemblies"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q3",
        "text": "Q3. The Constituent Assembly set up under the Cabinet Mission Plan had a strength of",
        "options": [
          "389 members",
          "487 members",
          "298 members",
          "411 members"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q4",
        "text": "Q4. The first meeting of the Constituent Assembly of India was held on",
        "options": [
          "16th August 1947",
          "09th December 1946",
          "26th November 1947",
          "26th January 1948"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q5",
        "text": "Q5. Which one of the following acted as the Provisional President of the Constituent Assembly?",
        "options": [
          "C. Rajagopalachari",
          "Dr. Sachhidanand Sinha",
          "Dr. Rajendra Prasad",
          "Jawaharlal Nehru"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q6",
        "text": "Q6. On December 11, 1946 the Constituent Assembly elected ------ as its permanent Chairman / President.",
        "options": [
          "Jawaharlal Nehru",
          "Dr. Rajendra Prasad",
          "K.M. Munshi",
          "Dr. B.R. Ambedkar"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q7",
        "text": "Q7. Who acted as the Chairman of the Drafting Committee of the Constituent Assembly?",
        "options": [
          "C. Rajagopalachari",
          "Rajendra Prasad",
          "Jawaharlal Nehru",
          "B.R. Ambedkar"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q8",
        "text": "Q8. The strength of the Constituent Assembly, after the withdrawal of the Muslim League, was reduced to",
        "options": [
          "329 members",
          "359 members",
          "299 members",
          "331 members"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q9",
        "text": "Q9. The Objective Resolution, which outlined the philosophy of the Indian Constitution, was moved in the Constituent Assembly by",
        "options": [
          "B.R. Ambedkar",
          "Dr. Rajendra Prasad",
          "Jawaharlal Nehru",
          "Dr. S. Radhakrishnan"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q10",
        "text": "Q10. The Drafting Committee of the Constitution, including the chairman, comprised of",
        "options": [
          "seven members",
          "nine members",
          "eight members",
          "five members"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q11",
        "text": "Q11. The Constitution of India was adopted on",
        "options": [
          "26th November 1949",
          "26th January 1949",
          "31st December 1949",
          "26 January 1950"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q12",
        "text": "Q12. Who of the following is regarded as the architect of the Indian Constitution?",
        "options": [
          "B.R. Ambedkar",
          "B. N. Rau",
          "Rajendra Prasad",
          "Jawaharlal Nehru"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q13",
        "text": "Q13. Who of the following acted as the Constitutional Advisor to the Constituent Assembly?",
        "options": [
          "Dr. Sachhidanand Sinha",
          "Dr. Rajendra Prasad",
          "B.R. Amebdkar",
          "B.N. Rau"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q14",
        "text": "Q14. The Constitution of India came into force on",
        "options": [
          "26th January 1950",
          "26th January 1952",
          "26th November 1949",
          "16 August, 1948"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q15",
        "text": "Q15. The Constituent Assembly of India took all decisions by",
        "options": [
          "two-thirds majority",
          "all the above methods",
          "consensus",
          "simple majority"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q16",
        "text": "Q16. The Constitution of India, at present, contains",
        "options": [
          "over 440 Articles",
          "295 Articles",
          "259 Articles",
          "395 Articles"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q17",
        "text": "Q17. How many schedules the Constitution of India contains?",
        "options": [
          "10",
          "12",
          "9",
          "11"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q18",
        "text": "Q18. Into how many parts or chapters has Indian Constitution been divided?",
        "options": [
          "22",
          "1",
          "11",
          "21"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q19",
        "text": "Q19. The Constitution describes the Indian Union as",
        "options": [
          "None of these",
          "India, i.e., Bharat",
          "India, i.e., Hindustan",
          "India, i.e., Bharatvarsha"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q20",
        "text": "Q20. The idea of the Constitution of India was flashed for the first time by",
        "options": [
          "Dr. Rajendra Prasad",
          "B R Ambedkar",
          "M K Gandhi",
          "None of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q21",
        "text": "Q21. The Constitution of India",
        "options": [
          "provides single citizenship",
          "provides double citizenship",
          "provides multiple citizenship",
          "contains no provision regarding citizenship"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q22",
        "text": "Q22. Right to freedom can be restricted",
        "options": [
          "on all the above noted grounds",
          "in the interest of friendly relations foreign states",
          "in the interest of public order",
          "in the interest of security of the states"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q23",
        "text": "Q23. Which one of the following freedom, enshrined in Article 19 of the Constitution, has been abolished?",
        "options": [
          "freedom to assemble peacefully with arms",
          "freedom to reside and settle in any part of the country",
          "freedom to acquire, hold, use and dispose of property",
          "freedom to carry on any profession, occupation, trade or business"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "article"
        ]
      },
      {
        "id": "coi-u1-q24",
        "text": "Q24. Which one of the following exercised the most profound influence on the Indian Constitution?",
        "options": [
          "The Government of India Act, 1935",
          "The U.S. Constitution",
          "The UN Charter",
          "British Constitution"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q25",
        "text": "Q25. The theory of 'basic structure of the Constitution' implies",
        "options": [
          "that certain features of the Constitution can be changed only after seeking prior approval of the majority of the judges of the Supreme Court",
          "that certain features of the Constitution are so basic to the Constitution that they cannot be abrogated",
          "none of the above",
          "that certain features of the Constitution can be changed by the Parliament with the prior approval of the majority of the state legislatures"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q26",
        "text": "Q26. Mountbatten plan refers to",
        "options": [
          "Giving total independence to India by transferring power",
          "Partition of India",
          "Elect the members to form a Constituent Assembly",
          "None of these"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q27",
        "text": "Q27. One of the following was not a member of the Cabinet Mission visited India in the year 1946",
        "options": [
          "None of these",
          "Lord Pethick Lawrance",
          "Sir Stafford Cripps",
          "A. V. Alexander"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q28",
        "text": "Q28. The voting age in general elections was reduced from 21 years to 18 years by the",
        "options": [
          "44th Constitutional Amendment",
          "42nd Constitutional Amendment",
          "72nd Constitutional Amendment",
          "61st Constitutional Amendment"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q29",
        "text": "Q29. The National Flag of India adopted in the name of",
        "options": [
          "Women of India",
          "Freedom fighters",
          "M K Gandhi",
          "Queen Elizabeth"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q30",
        "text": "Q30. What is the chief source of political power in India?",
        "options": [
          "the Constitution",
          "the people",
          "the Parliament",
          "the Parliament and State Legislature"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q31",
        "text": "Q31. The Fundamental Rights of Indian citizens are contained in",
        "options": [
          "none of these",
          "Part III of the Constitution",
          "Part IV of the Constitution",
          "the Seventh Schedule of the Constitution"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q32",
        "text": "Q32. Which one of the following ceased to be a Fundamental Right?",
        "options": [
          "right to freedom of speech",
          "all these",
          "right to property",
          "right to constitutional remedies"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q33",
        "text": "Q33. The Fundamental Rights of Indian citizens",
        "options": [
          "can be suspended by the President during national emergency",
          "cannot be suspended under any condition",
          "can be suspended by the President with the prior approval of the Supreme Court at any time",
          "can be suspended by the President during all types of emergencies"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q34",
        "text": "Q34. Who has been vested with the power to decide whether the restrictions imposed on the Fundamental Rights of Indian citizen are reasonable or not?",
        "options": [
          "none of these",
          "the Judiciary",
          "the President",
          "the Parliament"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q35",
        "text": "Q35. The Government of India introduced Bharat Ratna and Padma awards under",
        "options": [
          "Article 18 of the Constitution",
          "Article 25 of the Constitution",
          "Article 14 of the Constitution",
          "none of the above Articles"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q36",
        "text": "Q36. Under the provisions of which Article of the Constitution the government abolished the practice of untouchability?",
        "options": [
          "Article 16",
          "Article 20",
          "Article 17",
          "Article 18"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "article"
        ]
      },
      {
        "id": "coi-u1-q37",
        "text": "Q37. The Fundamental Rights of a citizen can be suspended",
        "options": [
          "by the Supreme Court",
          "by the Parliament through a law enacted by two-thirds majority",
          "by the President during a national emergency",
          "none of these"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q38",
        "text": "Q38. For the enforcement of Fundamental Rights, the courts can issue",
        "options": [
          "a writ",
          "an ordinance",
          "a notification",
          "a decree"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q39",
        "text": "Q39. The Constitution guarantees right against exploitation of 1. Children, 2. Women, 3. Tribal, 4. Dalits. Select the correct answer using the following codes:",
        "options": [
          "1,2 and 3",
          "2,3 and 4",
          "1 and 2",
          "1 and 3"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "right"
        ]
      },
      {
        "id": "coi-u1-q40",
        "text": "Q40. Which one of the following is a bulwark of personal freedom?",
        "options": [
          "Habeas Corpus",
          "Mandamus",
          "Quo Warranto",
          "Certiorari"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q41",
        "text": "Q41. Under the Indian Constitution, a citizen",
        "options": [
          "cannot be deprived of his life and liberty under any condition",
          "can be deprived of life and liberty only in accordance with the procedure established by law",
          "None of these",
          "can be deprived of life and liberty by the President during emergency"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q42",
        "text": "Q42. The writ of Habeas Corpus is issued",
        "options": [
          "in the former of an order to stop proceedings in a certain case",
          "in the form of an order calling upon a person who has detained another person to bring that person before court and show authority for such detention",
          "by a superior court to the lower court directing it to transfer the record of proceedings in a case for its review",
          "by a superior court to do something in the nature of his allotted duty"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q43",
        "text": "Q43. The writ of Quo Warranto is an order from a superior court",
        "options": [
          "the produce a person detained by an official before the nearest court within 24 hours",
          "to an inferior court to stop proceedings in a particular case",
          "to the lower court to transfer a case pending before it to the superior court for trial.",
          "whereby it can call upon a person to show under what authority he is holding the office"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q44",
        "text": "Q44. The writ of Mandamus is issued by a superior court",
        "options": [
          "to produce an illegally detained person before a court within 24 hours",
          "to command a person or public authority to do something in the nature of public duty",
          "in all these cases",
          "to command a person or public authority to stop proceedings in a case in national interest"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q45",
        "text": "Q45. The writ of Certiorari is issued by a superior court",
        "options": [
          "to an inferior court to transfer the record of proceedings in a case for its review",
          "to an officer to show his right to hold a particular office",
          "to a public authority to produce a person detained by it before the court within 24 hours",
          "to an inferior court to stop further proceedings in a particular case"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q46",
        "text": "Q46. Which of the following writs literally means 'you may have the body'?",
        "options": [
          "Certiorari",
          "Quo Warranto",
          "Mandamus",
          "Habeas Corpus"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q47",
        "text": "Q47. A writ of Prohibition is issued by a superior court",
        "options": [
          "to prevent an inferior court or tribunal from exceeding its jurisdiction or acting contrary to the rules of natural justice",
          "to an inferior court of body exercising judicial or quasi-judicial functions to transfer the record of proceedings in a case for its review",
          "whereby it can call upon a person to show under what authority he is holding the office",
          "to an authority to produce an illegally detained person before the court"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q48",
        "text": "Q48. Which one of the following writs literally means 'what is your authority'?",
        "options": [
          "Prohibition",
          "Habeas Corpus",
          "Quo Warranto",
          "Certiorari"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q49",
        "text": "Q49. Jobs are reserved for SC and ST category",
        "options": [
          "on the basis of annual income",
          "at the time of appointment",
          "on all these conditions",
          "at the time of pay review"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q50",
        "text": "Q50. Right to Privacy includes",
        "options": [
          "right to reside in any part of",
          "right to personal liberty",
          "right to practice any profession and carry on any occupation",
          "right to move freely throughout the"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q51",
        "text": "Q51. Minority may be",
        "options": [
          "Linguistic or religious",
          "Gender and racial",
          "Regional or national",
          "Racial or regional"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q52",
        "text": "Q52. Freedom of Press is included in",
        "options": [
          "right to equality before law",
          "right to carry on any occupation or profession",
          "right to freedom of speech and expression",
          "right to personal liberty"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q53",
        "text": "Q53. A person arrested under punitive detention enjoys the right to",
        "options": [
          "to be produced before the magistrate",
          "to be informed of the reason for the arrest and detention",
          "all these",
          "consult a lawyer of his choice"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q54",
        "text": "Q54. Which of the following comes under the jurisdiction of both the High Courts and the Supreme Court?",
        "options": [
          "disputes between the Centre and the States",
          "disputes between the states inter state",
          "protection of the Fundamental Rights",
          "protection against violation of the Constitution."
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q55",
        "text": "Q55. A Member of Parliament enjoys immunity from prosecution for having said anything",
        "options": [
          "at a Press Conference",
          "in the Parliament and its committees",
          "at any of these places",
          "during the session of the Parliament"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q56",
        "text": "Q56. Which of the following is the guardian of the Fundamental Rights of the people enshrined in the Constitution?",
        "options": [
          "The Supreme Court of India",
          "The President of India",
          "The Legislature",
          "The Parliament"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "right"
        ]
      },
      {
        "id": "coi-u1-q57",
        "text": "Q57. The following Article is available even to aliens",
        "options": [
          "Article 20",
          "Article 30",
          "Article 19",
          "Article 29"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "article"
        ]
      },
      {
        "id": "coi-u1-q58",
        "text": "Q58. Which of the following confers upon the citizen, the right to approach a court of law for the protection and restoration of fundamental rights?",
        "options": [
          "Right to life and liberty",
          "Right against Exploitation",
          "Right to Equality",
          "Right to Constitutional Remedy"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q59",
        "text": "Q59. The Fundamental Rights imply the rights",
        "options": [
          "which are indispensable for the growth of human personality",
          "which a man inherits from the nature at the time of his birth",
          "which are enforced by the State",
          "which impose no obligation on a State"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "right"
        ]
      },
      {
        "id": "coi-u1-q60",
        "text": "Q60. Which of the following immunities is available to the Governor of a State?",
        "options": [
          "He cannot be arrested",
          "No criminal suit can be filed against the Governor",
          "No civil suit can be filed against the Governor",
          "All of the above"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q61",
        "text": "Q61. As per Article 21A the State shall provide free and compulsory education for all children until they complete the age of",
        "options": [
          "20 years",
          "18 years",
          "10 years",
          "14 years"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "article"
        ]
      },
      {
        "id": "coi-u1-q62",
        "text": "Q62. In which Articles the Right to Freedom of Religion is guaranteed under the Constitution of India?",
        "options": [
          "19 â€“ 21",
          "36 â€“ 51",
          "14 â€“ 18",
          "25 â€“ 28"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "article",
          "right"
        ]
      },
      {
        "id": "coi-u1-q63",
        "text": "Q63. Which one of the following Fundamental Rights was described by Dr. B.R. Ambedkar as 'the heart and soul of Constitution'?",
        "options": [
          "right to constitutional remedies",
          "right to religion",
          "all the above",
          "right to equality"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "right"
        ]
      },
      {
        "id": "coi-u1-q64",
        "text": "Q64. A person cannot be detained under Preventive Detention law beyond a period of",
        "options": [
          "six months",
          "two months",
          "three months",
          "six weeks"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q65",
        "text": "Q65. Article 33 of Indian Constitution prohibits",
        "options": [
          "the right of the armed forces personnel to form association and unions",
          "discrimination on matters of public appointment",
          "all the above",
          "the practice of 'Untouchability' in any form"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution",
          "article"
        ]
      },
      {
        "id": "coi-u1-q66",
        "text": "Q66. Constitution empowers the state governments to make special law and provisions for",
        "options": [
          "Women and Children",
          "Workers in the Mines",
          "All of these",
          "Farmers"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q67",
        "text": "Q67. Who are not entitled to form association",
        "options": [
          "Farmers",
          "Police Constables",
          "Merchants",
          "Teachers"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q68",
        "text": "Q68. Fundamental Duties of the Indian citizens were",
        "options": [
          "added to the Constitution by the 441 Amendment",
          "added to the Constitution by the 42 amendment",
          "enshrined in the original Constitution",
          "added to the Constitution in the wake the Supreme Court judgment Keshavananda Bharati case, with consent of all the political parties"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q69",
        "text": "Q69. The Fundamental Duties of citizens",
        "options": [
          "lie scattered throughout the Constitution",
          "are contained in the Presidential Order issued in 1979",
          "are contained in Schedule IX of Constitution",
          "are contained in Part IV-A of Constitution"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q70",
        "text": "Q70. Which one of the following has wrongly listed as a duty of Indian citizens",
        "options": [
          "to promote harmony and the spirit common brotherhood among the people of India",
          "To uphold and protect the sovereign unity and integrity of the country",
          "to protect and preserve the natural environment",
          "to practice family planning and control population"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q71",
        "text": "Q71. Fundamental duty demands",
        "options": [
          "To avoid corruption and delay in work",
          "To abide by the Constitution",
          "To work sincerely",
          "To abide by moral rules"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q72",
        "text": "Q72. Fundamental duties were incorporated in the constitution by the",
        "options": [
          "42nd Amendment Act, 1978",
          "44th Amendment Act, 1978",
          "42nd Amendment Act, 1976",
          "25th Amendment Act, 1976"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q73",
        "text": "Q73. An integral part of the Parliament is",
        "options": [
          "the Prime Minister of India",
          "the Chief Justice of India",
          "the Election Commissioner",
          "the President of India"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "integral"
        ]
      },
      {
        "id": "coi-u1-q74",
        "text": "Q74. The function of the Pro-Temp Speaker is to",
        "options": [
          "Check if the election certificates of the members are in order",
          "swear-in members and hold charge till a regular Speaker is elected",
          "conduct the proceedings of the house in the absence of the Speaker",
          "officiate as Speaker when the Speaker is unlikely to be elected"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q75",
        "text": "Q75. The differences between the two houses of Parliament are resolved through",
        "options": [
          "the mediation of Minister for Parliamentary Affair",
          "a joint committee of the two houses, specially constituted for this purpose",
          "a joint session of the two houses",
          "mediatory efforts of the officers of the two houses"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q76",
        "text": "Q76. The quorum or minimum number of members required to hold the meeting of either house of Parliament is",
        "options": [
          "one-tenth",
          "one-fifth",
          "one-third",
          "one-fourth"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q77",
        "text": "Q77. Which of the following bills can be introduced in the Parliament only with the prior approval of the President?",
        "options": [
          "Money Bills",
          "all these",
          "bill pertaining to impeachment of President",
          "bill pertaining to powers of the Supreme Court"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q78",
        "text": "Q78. The Speaker of the Lok Sabha has to address his letter of resignation to",
        "options": [
          "the Prime Minister",
          "the Deputy Speaker of the Lok Sabha",
          "the President",
          "the Vice-President"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q79",
        "text": "Q79. Who of the following is considered the custodian of Lok Sabha?",
        "options": [
          "the leader of the Opposition",
          "the Chief Whip of the ruling party",
          "the Prime Minister",
          "the Speaker"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q80",
        "text": "Q80. Who among the following may belong to the Rajya Sabha but can speak in both the Lok Sabha and the Rajya Sabha",
        "options": [
          "ministers who are members of the Rajya Sabha",
          "the leader of the house in the Rajya Sabha",
          "the Deputy Chairman of the Rajya Sabha",
          "nominated members of the Rajya Sabha who are experts of a particular field"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q81",
        "text": "Q81. A member, after being elected as Speaker of Lok Sabha, generally",
        "options": [
          "becomes the Chief Spokesman of his party",
          "continues to be a member of the party and seeks to promote its interests",
          "cuts off his connections with his party",
          "joins the ruling party"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q82",
        "text": "Q82. The Constitution has vested the executive power of the Union Government in",
        "options": [
          "all the above three",
          "the Council of Ministers",
          "the President",
          "the Prime Minister"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q83",
        "text": "Q83. To be eligible for election as President a candidate must be",
        "options": [
          "over 35 years of age",
          "over 55 years of age",
          "over 60 years of age",
          "there is no age limit prescribed by the Constitution"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q84",
        "text": "Q84. Who decides the disputes regarding election of the President?",
        "options": [
          "the Parliament",
          "the Election Commission",
          "the Supreme Court",
          "both Supreme Court and High Courts"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q85",
        "text": "Q85. If the President wishes to tender his resignation before the expiry of his normal term, he has to address the same to",
        "options": [
          "the Chief Justice of India",
          "the Vice-President of India",
          "the Speaker of Lok Sabha",
          "the Election Commission"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q86",
        "text": "Q86. The Vice-President is the ex-officio Chairman of",
        "options": [
          "the National Development Council",
          "the Rajya Sabha",
          "None of the above",
          "the Planning Commission"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q87",
        "text": "Q87. What is the maximum strength of the Lok Sabha at any time in future?",
        "options": [
          "545",
          "550",
          "525",
          "543"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q88",
        "text": "Q88. The members of Lok Sabha are",
        "options": [
          "partly nominated and partly elected indirectly",
          "directly elected by the people",
          "indirectly elected through state legislatures",
          "partly elected directly and partly elected indirectly"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q89",
        "text": "Q89. The Speaker of the Lok Sabha is",
        "options": [
          "elected by the members of the two houses at a joint sitting",
          "elected by the members of the Lok Sabha",
          "appointed by the President on the recommendations of the Prime Minister",
          "appointed by the President"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q90",
        "text": "Q90. The Parliament or a state legislature can declare a seat vacant if a member is absent without permission from the sessions for",
        "options": [
          "120 days",
          "30 days",
          "90 days",
          "60 days"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q91",
        "text": "Q91. No person can contest elections for the membership of the Lok Sabha at the union legislature and Vidhan Sabha of the state legislature unless he is a citizen of India and has completed the age of",
        "options": [
          "25 years",
          "18 years and 21 years respectively",
          "30 years",
          "28 years and 30 years respectively"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q92",
        "text": "Q92. Who of the following is the executive head of a State?",
        "options": [
          "the President",
          "the Chief Minister",
          "None of these",
          "the Governor"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q93",
        "text": "Q93. The Indian Judiciary is a",
        "options": [
          "dependent system on legislature and executive",
          "single and integrated judicial system",
          "Highest law making body",
          "Act on the orders by the Indian Parliament"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q94",
        "text": "Q94. The administrators of Union Territories are designated as",
        "options": [
          "Commissioner",
          "Governor",
          "Lieutenant Governor",
          "Chief Secretary"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q95",
        "text": "Q95. The Supreme Court of India enjoys the power of judicial review which implies that it can declare the laws passed by the legislature and orders issued by the executive as unconstitutional, if",
        "options": [
          "initiate cases at its own discretion",
          "review its own judgements",
          "they contravene any provision of the Constitution",
          "review the working of the subordinate courts"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1",
          "constitution"
        ]
      },
      {
        "id": "coi-u1-q96",
        "text": "Q96. While imparting justice, the Supreme Court relies on the principle of",
        "options": [
          "Due process of law",
          "Procedure established by law",
          "Rule of Law",
          "All of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q97",
        "text": "Q97. A judge of the Supreme Court can relinquish office before the completion of his tenure addressing his resignation to",
        "options": [
          "the Union Law Minister",
          "the Chief Justice of India",
          "the President",
          "the Prime Minister of India"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q98",
        "text": "Q98. The members of the State Legislative Council are",
        "options": [
          "wholly nominated",
          "wholly elected indirectly",
          "wholly elected directly by the people",
          "partly elected and partly nominated"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q99",
        "text": "Q99. The maximum gap between two sessions of Parliament can be",
        "options": [
          "four months",
          "one year",
          "six months",
          "nine months"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      },
      {
        "id": "coi-u1-q100",
        "text": "Q100. The Chief Justice and other judges of the High Court are appointed by",
        "options": [
          "the Governor",
          "the Prime Minister",
          "the President of India",
          "the Chief Justice of India"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 1",
        "tags": [
          "coi",
          "unit-1"
        ]
      }
    ]
  },
  {
    "id": "coi-u2",
    "name": "Unit 2",
    "title": "Unit 2",
    "subject": "COI",
    "category": "Constitution of India",
    "unit": 2,
    "cycle": "physics",
    "description": "COI practice quiz for Unit 2. Total 100 questions.",
    "difficulty": "medium",
    "tags": [
      "coi",
      "physics",
      "unit-2"
    ],
    "version": "1.0.0",
    "questionsCount": 100,
    "questions": [
      {
        "id": "coi-u2-q1",
        "text": "Q1. The power to form new states or change the boundaries of existing states rests with",
        "options": [
          "the Election Commission",
          "the President",
          "the Parliament",
          "none of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q2",
        "text": "Q2. The states were reorganized on linguistic basis in",
        "options": [
          "1956",
          "1951",
          "1947",
          "1966"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q3",
        "text": "Q3. Which state enjoys the distinction of be the first linguistic state of India?",
        "options": [
          "Tamil Nadu",
          "Andhra Pradesh",
          "Punjab",
          "West Bengal"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q4",
        "text": "Q4. The structure of administration in various union territories",
        "options": [
          "is determined by the President",
          "has been prescribed in the Constitution",
          "is determined by the Union Home Minister",
          "is determined by the Parliament"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q5",
        "text": "Q5. The administrators of Union Territories are designated as",
        "options": [
          "Chief Commissioners",
          "Administrators",
          "Lieutenant Governor",
          "all these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q6",
        "text": "Q6. What is the maximum percentage of jobs that can be reserved by a state for backward class people in the government jobs?",
        "options": [
          "75%",
          "50%",
          "22.50%",
          "27%"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q7",
        "text": "Q7. The President can dismiss a member of the Council of Ministers",
        "options": [
          "with the consent of the Speaker",
          "at his discretion",
          "none of these",
          "on the recommendation of the Prime Minister"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q8",
        "text": "Q8. The President of India is bound to follow the advice given by the",
        "options": [
          "Chief Justice of India",
          "Union Council of Ministers",
          "Attorney General of India",
          "Prime Minister of India"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q9",
        "text": "Q9. The ministers hold office during the pleasure of the President which in fact means during the pleasure of",
        "options": [
          "None of these",
          "the parliament",
          "the Lok Sabha",
          "the Prime Minister"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q10",
        "text": "Q10. A member of a Parliament or a state legislature can be elected as President but",
        "options": [
          "he has to relinquish his seat as soon as he is elected",
          "he has to resign his seat before contesting the election",
          "a member of Parliament can contest but a member of state legislature cannot contest",
          "he has to relinquish his seat within six months of his election"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q11",
        "text": "Q11. The Presidential address is prepared by",
        "options": [
          "the Special Secretary of the President",
          "the Minister for Parliamentary Affairs",
          "the Prime Minister and his Cabinet",
          "a Cabinet Minister of the President's choice"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q12",
        "text": "Q12. To which of the following bills must the President accord his sanction without sending it back for reconsideration?",
        "options": [
          "Money Bills",
          "Ordinary Bills",
          "bills seeking amendment to the Constitution",
          "bills passed by both the houses of Parliament"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q13",
        "text": "Q13. After a bill is passed by the Parliament it is sent to the President for his assent, who can return it for reconsideration to the Lok Sabha. But if the bill is re-passed by the Parliament and sent to the President for his assent he",
        "options": [
          "has to sign it",
          "can submit the same to the people for referendum",
          "can get it nullified through the Supreme Court",
          "can send the bill to the Parliament for reconsideration for the second time"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q14",
        "text": "Q14. The defeat of government in Rajya Sabha leads to",
        "options": [
          "its dismissal by the President",
          "None of these",
          "resignation of the Prime Minister",
          "advice by the President to the Prime Minister to relinquish office"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q15",
        "text": "Q15. The minimum age at which a person can be appointed Prime Minister of India is",
        "options": [
          "35 years",
          "30 years",
          "25 years",
          "21 years"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q16",
        "text": "Q16. In the event of the resignation or death of the Prime Minister",
        "options": [
          "the Council of Ministers stands automatically dissolved",
          "the President can take any of the above actions wrong",
          "the senior most member of the Council of Ministers automatically becomes the Prime Minister",
          "The Lok Sabha stands automatically dissolved and fresh elections must be held within six months"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q17",
        "text": "Q17. Who can dissolve the Lok Sabha before the expiry of its normal term of five years?",
        "options": [
          "the President",
          "the President on the recommendation of the Prime Minister",
          "the Prime Minister",
          "the President on the recommendation of the Speaker"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q18",
        "text": "Q18. The President can call a joint session of the two houses of Parliament",
        "options": [
          "if the amendment proposed to the bill by one house is not acceptable to the other house",
          "under all these conditions",
          "if the house does not take any action for six months on a bill remitted by other house",
          "if a bill passed by one house is rejected by the other"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q19",
        "text": "Q19. Who presides over the joint sessions of the Parliament?",
        "options": [
          "the Speaker",
          "the Vice-President",
          "the President",
          "the Speaker and Vice-President by rotation"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q20",
        "text": "Q20. The Speaker of the Lok Sabha makes use of his casting vote only",
        "options": [
          "in case of emergency",
          "in case of constitutional amendments",
          "to save the existing government",
          "in case of a tie"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q21",
        "text": "Q21. Lok Sabha passes vote on account to",
        "options": [
          "assert its supremacy over finances",
          "to meet expenditure on secret services",
          "meet the expenditure during the period between the introduction of Budget and its passage",
          "to enable the government to spend on unexpected demands"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q22",
        "text": "Q22. The maximum gap between the two sessions of Parliament",
        "options": [
          "nine months",
          "six months",
          "three months",
          "four months"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q23",
        "text": "Q23. Who convenes the joint sessions of the Lok Sabha and Rajya Sabha?",
        "options": [
          "the Chairman of the Rajya Sabha",
          "the President",
          "the Speaker",
          "the Minister for Parliamentary Affairs"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q24",
        "text": "Q24. A Money Bill passed by the Lok Sabha can be delayed by the Rajya Sabha for a maximum period of",
        "options": [
          "one month",
          "14 days",
          "three months",
          "two months"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q25",
        "text": "Q25. What happens if a Money Bill passed by the Lok Sabha is partially amended by the Rajya Sabha?",
        "options": [
          "a joint sitting of the two houses is called to resolve the differences",
          "The Lok Sabha has to send back the bill for the reconsideration of the Rajya Sabha",
          "the bill lapses",
          "the Lok Sabha can proceed with the Bill without the amendments proposed by the Rajya Sabha"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q26",
        "text": "Q26. A Money Bill can originate",
        "options": [
          "only in the Rajya Sabha",
          "only in the Lok Sabha",
          "only in a joint sitting of the two houses",
          "in either house of Parliament"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q27",
        "text": "Q27. Which one of the following sets of Bills is presented to the Parliament along with the Budget?",
        "options": [
          "Finance Bill and Appropriation Bill",
          "Contingency Bill and Appropriation Bill",
          "Finance Bill and Contingency Bill",
          "Direct Taxes and Indirect Taxes Bill"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q28",
        "text": "Q28. The Council of Ministers has to tender its resignation if a vote of no-confidence is passed against it",
        "options": [
          "by the two houses at a joint sitting",
          "by the Lok Sabha",
          "by the two houses of Parliament by two thirds majority",
          "by the Rajya Sabha"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q29",
        "text": "Q29. Who decides whether a bill is a Money Bill or not?",
        "options": [
          "Speaker of Lok Sabha",
          "President",
          "select Parliamentary Committee",
          "Prime Minister"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q30",
        "text": "Q30. The Parliament of India cannot be considered a sovereign body because",
        "options": [
          "of all these factors",
          "of the presence of certain Fundamental Rights of citizens in the constitution",
          "its authority is confined to jurisdiction earmarked by the Constitution",
          "laws passed by the Parliament can be declared unconstitutional by the Supreme Court"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q31",
        "text": "Q31. In case of differences between the two houses of Parliament over a bill, a joint session of the two houses is held where decision is taken by majority vote. In case there is a tie (votes in favour and against a bill are equal) how is the same resolved?",
        "options": [
          "the bill is again submitted to vote of the two houses at a joint sitting after a gap of four weeks",
          "The bill is shelved for the session and taken up for consideration at the next session afresh",
          "the Speaker can make use of his casting vote",
          "the Chairman of the Rajya Sabha can make use of his casting vote"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q32",
        "text": "Q32. The Prime Minister is the link between",
        "options": [
          "All these",
          "the President of India and Union Council of Ministers",
          "the President of India and both the Houses of Parliament",
          "the Legislature and the Executive"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q33",
        "text": "Q33. The size of the Council of Ministers at the centre decided by the strength of the",
        "options": [
          "No such restriction",
          "Rajya Sabha",
          "parliament",
          "Lok Sabha"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q34",
        "text": "Q34. The size of the Ministry in a state is decided by the",
        "options": [
          "Governor",
          "Members of the Legislative Assembly",
          "None of these",
          "Chief Minister"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q35",
        "text": "Q35. The seat of a member of the house declared vacant if he or she is",
        "options": [
          "if accused of an offence for which the life or death punishment may be awarded",
          "if indulges in anti-party activity",
          "None of these",
          "absent to the session continuously for sixty days without prior notice and permission"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "easy",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q36",
        "text": "Q36. Which of the following is not explicitly stated in the Constitution of India but followed as a convention?",
        "options": [
          "All the parts of India are to be represented in the Council of Ministers",
          "The Finance Minister is to be a member of the Lower House",
          "The Prime Minister has to resign if he loses majority in the Lower House",
          "The Speaker of the Lok Sabha officiate as President of India in the absence of both the President and Vice â€“ Presidents of India"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q37",
        "text": "Q37. If the Prime Minister of India belonged to the Uppers House of Parliament",
        "options": [
          "he can make statements only in the Upper House",
          "he has to become a member of the Lower House within six months after being sworn in as the Prime Minister",
          "he will not be able to speak on the budget in the Lower House",
          "he will not be able to vote in his favour in the event of no confidence motion"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q38",
        "text": "Q38. What is the duration of Zero Hour in the Lok Sabha",
        "options": [
          "none of these",
          "30 minutes",
          "15 minutes",
          "One hour"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q39",
        "text": "Q39. According to the Preamble, our Constitution envisages",
        "options": [
          "Social justice",
          "Political Justice",
          "All these",
          "Economic justice"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q40",
        "text": "Q40. The Union Budget is presented to the Parliament normally on",
        "options": [
          "the last day of February",
          "15th March",
          "the last day of March",
          "1st April"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q41",
        "text": "Q41. The maximum permissible interval between two sessions of Parliament as prescribed in our Constitution is",
        "options": [
          "06 months",
          "One year",
          "09 months",
          "03 months"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q42",
        "text": "Q42. The Constitution of India does not mention the post of",
        "options": [
          "Deputy Speaker of Lok Sabha",
          "Deputy Chairperson of Rajya Sabha",
          "All these",
          "Deputy Prime Minister of India"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q43",
        "text": "Q43. India is a Republic, because",
        "options": [
          "the head of the State is elected for a fixed tenure",
          "it has an elected parliament",
          "it is a member of commonwealth",
          "it has a written Constitution"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q44",
        "text": "Q44. Indian Constitution provides for a",
        "options": [
          "Bicameral system",
          "Unitary System",
          "Presidential System",
          "Unicameral system"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q45",
        "text": "Q45. An interpretation of the Indian Constitution is based on the spirit of the",
        "options": [
          "Fundamental Rights",
          "Fundamental Duties",
          "Preamble",
          "Directive Principles of State Policies"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q46",
        "text": "Q46. The size of the Council of Ministers is decided by",
        "options": [
          "Parliament",
          "President of India",
          "Strength of Lok Sabha",
          "Election Commission"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q47",
        "text": "Q47. The words 'socialist secular' and 'and integrity' were added to the Preamble of Indian Constitution by the ______ Amendment",
        "options": [
          "42nd",
          "25th",
          "44th",
          "none of these"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution",
          "amendment"
        ]
      },
      {
        "id": "coi-u2-q48",
        "text": "Q48. Indian Constitution has emphasized on securing social, economic and political justice to the citizens of the country. These objectives aim at establishing India as a",
        "options": [
          "Sovereign State",
          "Secular State",
          "Developed State",
          "Welfare State"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q49",
        "text": "Q49. Who describes the Prime Minister of India as 'Primus Inter Pares' (first among equals)?",
        "options": [
          "Lord Morley",
          "K. M. Munshi",
          "Harold Laski",
          "Sir William Vernon"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q50",
        "text": "Q50. The President will decide the question as to disqualification of the Members of Parliament in consultation with the",
        "options": [
          "Speaker",
          "Prime Minister",
          "Election Commission",
          "Chief Justice of Inida"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q51",
        "text": "Q51. Which article provides that there shall be the Prime Minister of India?",
        "options": [
          "Art. 74",
          "Art. 124",
          "Art. 52",
          "Art. 153"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "article"
        ]
      },
      {
        "id": "coi-u2-q52",
        "text": "Q52. Who announces the Government policies on the floor of the House?",
        "options": [
          "President",
          "Prime Minister",
          "Speaker of the Lok Sabha",
          "Finance Minister"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q53",
        "text": "Q53. Who presides over the meetings of the Union Council of Ministers?",
        "options": [
          "Vice President",
          "Prime Minister",
          "President",
          "Speaker of Lok Sabha"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q54",
        "text": "Q54. Council of Ministers shall hold the office during the pleasure of",
        "options": [
          "Prime Minister",
          "Members of the House",
          "President",
          "Speaker"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q55",
        "text": "Q55. Budget in India Constitution is classified into",
        "options": [
          "Two types",
          "No such classification",
          "Three types",
          "Four types"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q56",
        "text": "Q56. Who among the following is referred as one of the officers of the parliament",
        "options": [
          "None of these",
          "Deputy Speaker",
          "Council of Minister",
          "Prime Minister"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q57",
        "text": "Q57. Joint session is called in case of dead lock between the two Houses of the Parliament with regard to",
        "options": [
          "Ordinary Bill",
          "Financial Bill",
          "Money Bill",
          "Both Ordinary and Financial Bill"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q58",
        "text": "Q58. According to the 91st Constitutional Amendment of 2003, the total strength of the Council of Ministers should not exceed ------------ of the total strength of the Lok Sabha.",
        "options": [
          "25%",
          "10%",
          "15%",
          "22.50%"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution",
          "amendment"
        ]
      },
      {
        "id": "coi-u2-q59",
        "text": "Q59. The President of India can nominate to the Rajya Sabha",
        "options": [
          "20 members",
          "12 members",
          "08 members",
          "None"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q60",
        "text": "Q60. The number of Ministers in the Central Government is fixed by the",
        "options": [
          "Prime Minister",
          "Speaker",
          "President",
          "Parliament"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q61",
        "text": "Q61. The salaries and allowances of the members of the Council of Ministers",
        "options": [
          "are determined by the President in consultation with the Prime Minister",
          "have been stipulated in the Constitution",
          "are determined by the Parliament from time to time",
          "are fixed by the President in consultation with the Speaker"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q62",
        "text": "Q62. The power to control the expenditure of the Government of India rests exclusively with",
        "options": [
          "the Comptroller and Auditor General",
          "the Parliament",
          "the Union Finance Minister",
          "the President"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q63",
        "text": "Q63. Who will appoint the Chief Minister of a State?",
        "options": [
          "President of India",
          "Governor of that State",
          "Chief Justice of High Court of that State",
          "Prime Minister of India"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q64",
        "text": "Q64. The Chief Minister, who is the head of the government in a state, is",
        "options": [
          "appointed by the governor on the advice of Chief Justice of the High Court",
          "appointed by the President",
          "appointed by the governor of that state",
          "elected by the state legislature"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q65",
        "text": "Q65. Who of the following is regarded the head of the state council of ministers?",
        "options": [
          "the Chief Minister",
          "none of these",
          "the Governor",
          "the Speaker"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q66",
        "text": "Q66. A member of the council of ministers can hold office without being a member of the state legislature for a maximum period of",
        "options": [
          "three months",
          "one year",
          "two years",
          "six months"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q67",
        "text": "Q67. Who among the following enjoys the distinction of being the first woman Dalit Chief Minister of a state?",
        "options": [
          "PadmajaNaidu",
          "Nandani Satpati",
          "Sarojani Naidu",
          "Mayawati"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q68",
        "text": "Q68. What is the main function of the Lok Sabha?",
        "options": [
          "All of these",
          "to function as a court",
          "to levy taxes",
          "to legislate"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q69",
        "text": "Q69. Which part of the constitution deals with citizenship?",
        "options": [
          "Part I",
          "Part IV",
          "Part II",
          "Part III"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q70",
        "text": "Q70. The Constitution of India was adopted on",
        "options": [
          "15 August 1948",
          "26 January 1950",
          "26 November 1949",
          "1 January 1949"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q71",
        "text": "Q71. How many schedules are there in the Indian Constitution?",
        "options": [
          "12",
          "10",
          "14",
          "8"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q72",
        "text": "Q72. The title of the President of India is?",
        "options": [
          "The President of India",
          "All the above",
          "The President of the Indian Union",
          "The Head of State"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q73",
        "text": "Q73. The President of India can take decisions on?",
        "options": [
          "all matters related to external affairs",
          "All of these",
          "matters relating to national security",
          "matters relating to defense"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q74",
        "text": "Q74. The Vice-President of India is elected by?",
        "options": [
          "Members of state legislatures",
          "people of India",
          "None of the above",
          "Members of both houses of Parliament"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q75",
        "text": "Q75. The Chief Justice of India is appointed by?",
        "options": [
          "None of the above",
          "President of India",
          "Prime Minister",
          "members of Parliament"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "medium",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q76",
        "text": "Q76. The Constitution of India is?",
        "options": [
          "Written constitution of equal length to others",
          "Unwritten constitution",
          "The longest written constitution",
          "The shor test written constitution"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q77",
        "text": "Q77. Which is the supreme law of the land in India?",
        "options": [
          "The Parliament laws",
          "The Judiciary decisions",
          "The Executive Orders",
          "The Constitution"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q78",
        "text": "Q78. The fundamental duties are enshrined in?",
        "options": [
          "Part IV-A",
          "Part V-A",
          "Part III",
          "Part III-A"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q79",
        "text": "Q79. The Directive Principles of State Policy are?",
        "options": [
          "justiciable",
          "partially justiciable",
          "not justiciable",
          "None of the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q80",
        "text": "Q80. The President of India can declare a national emergency under?",
        "options": [
          "Article 360",
          "Article 352",
          "All of the above",
          "Article 356"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q81",
        "text": "Q81. Which article of the Constitution deals with the abolition of untouchability?",
        "options": [
          "Article 25",
          "Article 17",
          "Article 29",
          "Article 15"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution",
          "article"
        ]
      },
      {
        "id": "coi-u2-q82",
        "text": "Q82. The right to property is?",
        "options": [
          "A Fundamental Right",
          "A Legal Right",
          "A Constitutional Right",
          "None of the above"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "right"
        ]
      },
      {
        "id": "coi-u2-q83",
        "text": "Q83. The Indian Constitution provides for?",
        "options": [
          "Universal Adult Suffrage",
          "All of the above",
          "Reserved seats for women",
          "Reserved seats for minorities"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q84",
        "text": "Q84. The power to amend the Constitution is vested in?",
        "options": [
          "The President",
          "The Supreme Court",
          "The people of India",
          "The Parliament"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q85",
        "text": "Q85. The constitution can be amended by?",
        "options": [
          "Unanimity in Parliament",
          "Three-fourths majority in Parliament",
          "Simple majority in Parliament",
          "Two-thirds majority in Parliament"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q86",
        "text": "Q86. Which amendment granted voting rights to women in India?",
        "options": [
          "20th Amendment",
          "14th Amendment",
          "19th Amendment",
          "Constitution itself"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "amendment",
          "right"
        ]
      },
      {
        "id": "coi-u2-q87",
        "text": "Q87. The Lok Sabha has a maximum strength of?",
        "options": [
          "545",
          "500",
          "552",
          "600"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q88",
        "text": "Q88. The Rajya Sabha has a maximum strength of?",
        "options": [
          "250",
          "350",
          "300",
          "200"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q89",
        "text": "Q89. The tenure of Lok Sabha members is?",
        "options": [
          "3 years",
          "6 years",
          "4 years",
          "5 years"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q90",
        "text": "Q90. The tenure of Rajya Sabha members is?",
        "options": [
          "6 years",
          "4 years",
          "3 years",
          "5 years"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q91",
        "text": "Q91. The state government is headed by?",
        "options": [
          "Chief Judge",
          "Chief Minister",
          "Chief Commissioner",
          "Chief Secretary"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q92",
        "text": "Q92. The state legislature can have?",
        "options": [
          "Three houses",
          "Both (a) and (b)",
          "Two houses",
          "Only one house"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q93",
        "text": "Q93. The power to declare war and peace rests with?",
        "options": [
          "Union Cabinet",
          "Prime Minister",
          "President",
          "Parliament"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q94",
        "text": "Q94. The Supreme Court has how many judges including the Chief Justice?",
        "options": [
          "25",
          "31",
          "35",
          "30"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q95",
        "text": "Q95. The constitutional amendment which gave constitutional status to village panchayats is the?",
        "options": [
          "71st Amendment",
          "74th Amendment",
          "73rd Amendment",
          "72nd Amendment"
        ],
        "correct": 0,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution",
          "amendment"
        ]
      },
      {
        "id": "coi-u2-q96",
        "text": "Q96. Choosing eco-friendly transportation supports?",
        "options": [
          "Cultural heritage",
          "Global inequality",
          "Political reforms",
          "Sustainability"
        ],
        "correct": 1,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2"
        ]
      },
      {
        "id": "coi-u2-q97",
        "text": "Q97. The constitution grants citizenship based on?",
        "options": [
          "Both descent and place of birth",
          "Government discretion",
          "Place of birth only",
          "Descent only"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q98",
        "text": "Q98. How many languages are listed in the 8th Schedule of the Constitution?",
        "options": [
          "18",
          "25",
          "22",
          "15"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q99",
        "text": "Q99. The constitutional position of the Prime Minister is the?",
        "options": [
          "Judicial officer",
          "Legislative head",
          "Executive head",
          "Both (a) and (b)"
        ],
        "correct": 2,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "constitution"
        ]
      },
      {
        "id": "coi-u2-q100",
        "text": "Q100. Which article abolishes the practice of untouchability?",
        "options": [
          "Article 16",
          "Article 17",
          "Article 18",
          "Article 15"
        ],
        "correct": 3,
        "explanation": null,
        "difficulty": "hard",
        "category": "COI - Unit 2",
        "tags": [
          "coi",
          "unit-2",
          "article"
        ]
      }
    ]
  }
];

if (typeof window !== 'undefined') {
  window.quizData = quizData;
  window.QUIZ_BANK_DATA = quizData;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = quizData;
}
