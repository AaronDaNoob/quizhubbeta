
let sidebarCollapsed = false; // track collapsed state (sidebar overlays content)

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const cont = document.querySelector('.container');
  sidebarCollapsed = !sidebarCollapsed;
  sidebar.classList.toggle('collapsed', sidebarCollapsed);
  if (cont) cont.classList.toggle('sidebar-open', !sidebarCollapsed);
  localStorage.setItem('sidebarCollapsed', sidebarCollapsed);
}


function loadSidebarState() {
  const saved = localStorage.getItem('sidebarCollapsed');
  const cont = document.querySelector('.container');
  const isMobile = window.innerWidth <= 768;
  
  // If no saved state and on mobile, start collapsed
  if (saved === null && isMobile) {
    sidebarCollapsed = true;
    document.getElementById('sidebar').classList.add('collapsed');
    localStorage.setItem('sidebarCollapsed', true);
  } else if (saved === 'true') {
    sidebarCollapsed = true;
    document.getElementById('sidebar').classList.add('collapsed');
  }
  if (cont) cont.classList.toggle('sidebar-open', !sidebarCollapsed);
}

// adjust sidebar position (and optionally container height) to sit below navbar
function adjustSidebarOffset() {
  const nav = document.querySelector('.navbar');
  const sb = document.getElementById('sidebar');
  // const cont = document.querySelector('.container');
  if (nav && sb) {
    const h = nav.getBoundingClientRect().height;
    sb.style.top = h + 'px';
    // the sidebar is absolutely positioned inside the container with top/bottom 0,
    // so it will automatically stretch to the container's full height (which now
    // grows with the page). no need to manually set sb.style.height here.
  }
  // we removed the code that limited the container's height; letting it expand
  // naturally allows the sidebar to run all the way to the end of the page.
}
window.addEventListener('load', adjustSidebarOffset);
window.addEventListener('resize', adjustSidebarOffset);

// Auto-collapse sidebar on mobile devices when resizing
window.addEventListener('resize', function() {
  const isMobile = window.innerWidth <= 768;
  const sidebar = document.getElementById('sidebar');
  const cont = document.querySelector('.container');
  
  // On mobile and sidebar is showing, collapse it
  if (isMobile && !sidebarCollapsed) {
    sidebarCollapsed = true;
    sidebar.classList.add('collapsed');
    if (cont) cont.classList.remove('sidebar-open');
    localStorage.setItem('sidebarCollapsed', true);
  }
  // On desktop and sidebar is collapsed (and wasn't manually collapsed), show it
  else if (!isMobile && sidebarCollapsed && localStorage.getItem('sidebarCollapsed') !== 'true') {
    sidebarCollapsed = false;
    sidebar.classList.remove('collapsed');
    if (cont) cont.classList.add('sidebar-open');
    localStorage.setItem('sidebarCollapsed', false);
  }
});

// detect horizontal swipes to toggle sidebar on touch devices
(function() {
  let startX = 0, startY = 0;
  const threshold = 50; // min px for swipe
  document.addEventListener('touchstart', function(e) {
    if (e.touches.length === 1) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }
  });
  document.addEventListener('touchend', function(e) {
    if (e.changedTouches.length === 1) {
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const dx = endX - startX;
      const dy = endY - startY;
      if (Math.abs(dx) > threshold && Math.abs(dy) < threshold) {
        if (dx > 0 && sidebarCollapsed) {
          // swipe right when collapsed -> open
          toggleSidebar();
        } else if (dx < 0 && !sidebarCollapsed) {
          // swipe left when open -> close
          toggleSidebar();
        }
      }
    }
  });
})();

function toggleTheme() {
  const body = document.body;
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');
  
  body.classList.toggle('light-mode');
  body.classList.toggle('dark-mode');
  
  sunIcon.style.display = body.classList.contains('light-mode') ? 'block' : 'none';
  moonIcon.style.display = body.classList.contains('dark-mode') ? 'block' : 'none';
  
  localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  const body = document.body;
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');
  
  if (savedTheme === 'dark') {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
  }
}

function getScoreColorClass(score) {
  if (score === 100) return 'score-green';
  if (score >= 90) return 'score-green';
  if (score >= 75) return 'score-yellow';
  if (score >= 50) return 'score-orange';
  return 'score-red';
}

// Subject color helper
function getSubjectColor(subject) {
  const colors = {
    'Chemistry': '#FF2D2D',      // Punchy Red
    'UHV': '#4ECDC4',             // Tea
    'Biology': '#45B7D1',          // Blue
    'EME': '#FFA500',              // Orange
    'Maths': '#9B59B6',       // Amethyst 
    'ESS': '#27AE60',             // green
    'SCR': '#9B2FD9',              // Purple
    'IKS': '#FF8C00',               // Orange
    'COI': '#FF8C00',               // Bright Orange
    'Kannada': '#FF69B4'             // Pink
  };
  return colors[subject] || '#999';
}

// Chemistry Quizzes
function getChemistryQuizzes() {
  return [
    {
  id: "chem-u1",
  subject: "Chemistry",
  unit: 1,
  name: "Unit 1 - Electrode & Energy Systems",
  questions: [
    {"text":"1. In a galvanic cell","options":["Anode is positive terminal","Cathode is negative terminal","Anode is negative terminal","Reaction is non-spontaneous"],"correct":2,"explanation":"In a galvanic cell, oxidation occurs at the anode making it negative, and reduction occurs at the cathode making it positive."},
    {"text":"2. An electrode is considered as a cathode when it has","options":["High reduction potential","Low reduction potential","High oxidation potential","Depends on the nature of metal"],"correct":0,"explanation":"The cathode is where reduction takes place, so an electrode with a higher reduction potential is more likely to undergo reduction and act as the cathode."},
    {"text":"3. A working concentration cell is made of two half cells having","options":["Identical electrolytes and identical concentrations","Identical electrolytes but different concentrations","Different electrolytes and identical concentrations","Different electrolytes and different concentrations"],"correct":1,"explanation":"A concentration cell has the same electrolytes but different concentrations in the two half-cells, creating a potential difference due to the concentration gradient."},
    {"text":"4. Electrode potential of calomel electrode","options":["Varies directly with concentration of KCl","Varies inversely with concentration of KCl","Is independent of concentration of KCl","Depends only on the concentration of calomel"],"correct":1,"explanation":"The calomel electrode's potential varies inversely with the concentration of KCl because it depends on the activity of Cl- ions."},
    {"text":"5. When clubbed with copper electrode, calomel electrode acts as","options":["Anode","Cathode","Either as anode or cathode","Auxiliary electrode"],"correct":0,"explanation":"Calomel has a lower reduction potential than copper, so it acts as the anode in the galvanic cell."},
    {"text":"6. A calomel electrode is an example for","options":["Reference electrode","Ion selective electrode","Inert electrode","Gas electrode"],"correct":0,"explanation":"Calomel electrode is a reference electrode because it maintains a constant potential and is used to measure the potential of other electrodes."},
    {"text":"7. The calomel electrode is represented as","options":["Hg | Hg2Cl2 (s) | KCl (saturated or standard)","Ag | AgCl (s) | KCl (saturated)","Hg | HgCl2 (s) | KCl (saturated or standard)","Ag | AgCl (s) | HCl (0.1M) | glass"],"correct":0,"explanation":"The standard representation of calomel electrode is Hg | Hg2Cl2(s) | KCl(aq), where Hg2Cl2 is the sparingly soluble salt."},
    {"text":"8. Which is the sparingly soluble salt present in calomel electrode?","options":["HgCl","Hg2Cl2","KCl","HgCl2"],"correct":1,"explanation":"Hg2Cl2 (mercurous chloride or calomel) is the sparingly soluble salt in the calomel electrode."},
    {"text":"9. EMF of electrolyte concentration cell is independent of","options":["Number of electrons involved","Temperature","Standard electrode potential of electrode","Electrolyte concentration"],"correct":2,"explanation":"In a concentration cell, the EMF depends on the concentration difference, not on the standard electrode potential, which is the same for both electrodes."},
    {"text":"10. The potential of the calomel electrode depends on the concentration of","options":["Hg","Hg2Cl2","KOH","KCl"],"correct":3,"explanation":"The potential of the calomel electrode is given by E = E° - (RT/nF) ln([Cl-]), so it depends on the concentration of KCl (source of Cl- ions)."},
    {"text":"11. Electrode potential of calomel electrode with saturated KCl at 298K is","options":["0.334 V","0.281 V","0.242 V","0.0591 V"],"correct":2},
    {"text":"12. The reference electrode used to determine the potential of zinc electrode is","options":["Glass electrode","Platinum electrode","Copper electrode","Calomel electrode"],"correct":3},
    {"text":"13. A glass electrode is commonly used to measure","options":["Oxidation potential","Reduction potential","pH of a solution","Conductivity of a solution"],"correct":2},
    {"text":"14. Glass electrode is sensitive to","options":["Sodium ions","Hydrogen ions","Chloride ions","Hydroxide ions"],"correct":1},
    {"text":"15. Which of the following is an example for ion selective electrode?","options":["Platinum electrode","Gas electrode","Calomel electrode","Glass electrode"],"correct":3},
    {"text":"16. Identify the statement that does not hold true for glass electrode","options":["The glass membrane is made of a mixture of silicon, sodium and carbon oxides","The glass membrane exhibits electrical conductivity","Potential is combination of boundary, asymmetry, internal reference potentials","Both (ii) and (iii)"],"correct":0},
    {"text":"17. Which is an example for working concentration cell?","options":["Fe|FeSO4(0.10M)||CuSO4(0.10M)|Cu","Mg|Mg2+||Cd2+|Cd","Ag|AgNO3(0.10M)||AgNO3(0.50M)|Ag","Fe|Fe2+(0.015M)||Ag+(0.13M)|Ag"],"correct":2},
    {"text":"18. Which statements are true for concentration cell?","options":["Electrode in dilute solution behaves as anode","Nernst equation is independent of temperature and electrode","Used to measure ion concentration","(i) and (iii) are true"],"correct":3},
    {"text":"19. The EMF of concentration cell Ag|Ag+(0.05M)||Ag+(0.05M)|Ag at 298 K is","options":["0.0591 V","0.02955 V","0 V","-0.0591 V"],"correct":2},
    {"text":"20. The number of galvanic cells of 1.1V needed to construct an 11V battery is","options":["15","22","11","10"],"correct":3},
    {"text":"21. Which of the following is not a component of a battery?","options":["Cathode","Salt-bridge","Anode","Electrolyte"],"correct":1},
    {"text":"22. Which is not a feature of secondary batteries?","options":["Rechargeable","Long-lasting","Non-rechargeable","Can be used after recharging"],"correct":2},
    {"text":"23. Anode material in commercial Li-ion batteries is","options":["Li intercalated in graphite","Silicon","Lithiated metal oxides","Platinum"],"correct":0},
    {"text":"24. Role of polypropylene separator in Li-ion battery is","options":["Block ion flow","Allow ion flow","Allow electron flow","Block electrons"],"correct":1},
    {"text":"25. In lithium-ion battery, the electrolyte used is","options":["Polar solvent","Non-polar solvent","Lithium salts in polar solvent","Lithium salts in non-polar solvent"],"correct":3},
    {"text":"26. Special property of Lithium making it advantageous as electrode material","options":["Light weight","Low electrical conductivity","High electrode potential","Low cost"],"correct":0},
    {"text":"27. During charging of Li-ion battery,","options":["Li+ moves from cathode to anode","Li+ moves from anode to cathode","H+ moves from cathode to anode","H+ moves from anode to cathode"],"correct":0},
    {"text":"28. In flow batteries, electro-active material is stored in","options":["Electrode","Electrolyte","Separator","Membrane"],"correct":1},
    {"text":"29. Identify incorrect statement for vanadium redox flow battery","options":["Redox reactions involve different oxidation states of V","Electrolytes are stored externally","Energy is stored in electrode material","Electrolytes are rechargeable"],"correct":2},
    {"text":"30. In vanadium redox flow battery, electrolyte contains","options":["V ions of same oxidation state","V ions of different oxidation states","Li ions","Cu ions"],"correct":1},
    {"text":"31. Ion pair in negative half-cell of VRFB","options":["V3+/V2+","V5+/V4+","Fe3+/Fe2+","Cu2+/Cu+"],"correct":0},
    {"text":"32. In VRFBs, battery energy and capacity depend on","options":["Electrode material","Volume & concentration of electrolytes","Membrane size","Operating temperature"],"correct":1},
    {"text":"33. Photovoltaic cells convert","options":["Chemical → Electrical","Electrical → Chemical","Solar → Electrical","Electrical → Solar"],"correct":2},
    {"text":"34. Most commonly used semiconductor in commercial solar cells","options":["GaAs","Si","CdS","Ge"],"correct":1},
    {"text":"35. Working principle of PV cell is based on","options":["Ohm’s law","Nernst equation","Newton’s laws","Photoelectric effect"],"correct":3},
    {"text":"36. Which statement is true for PV cell?","options":["p-doped layer exposed to sunlight","Depletion zone separates electrons & holes","Both are true","Neither is true"],"correct":1},
    {"text":"37. Which property makes it easy to purify silane & chlorosilanes?","options":["High density","High boiling point","Volatility","Magnetic property"],"correct":2},
    {"text":"38. Compound formed when silane is pyrolyzed at 600–900°C","options":["SiO2","Silicon nitride","Trichlorosilane","Polysilicon"],"correct":3}
  ]
}
,
    {
  id: "chem-u2",
  subject: "Chemistry",
  unit: 2,
  name: "Unit 2 - Corrosion Science & Metal Finishing",
  questions: [
    {"text":"1. Identify the incorrect statement/s.","options":["(ii) and (iii)","(i) and (ii)","Only (iii)","Only (i)"],"correct":0},
    {"text":"2. Situation favorable for dry corrosion is","options":["Presence of moisture","Presence of conducting electrolyte","Presence of oxygen or other gases","Presence of non-polar liquids"],"correct":2},
    {"text":"3. Reduction of water / moisture in presence of oxygen leads to formation of","options":["Hydrogen gas only","Hydroxyl ions only","Both hydrogen gas and hydroxyl ions","Oxide anions"],"correct":1},
    {"text":"4. Corrosion when two dissimilar metals are coupled and exposed to same environment is called","options":["Galvanic corrosion","Dry corrosion","Pitting corrosion","Passivation"],"correct":0},
    {"text":"5. Which statement holds true for Galvanic Corrosion?","options":["More cathodic metal gets corroded","Less noble metal gets corroded","Metal with higher reduction potential gets corroded","Metal lower in galvanic series gets corroded"],"correct":1},
    {"text":"6. A steel tank fitted with copper tap corrodes in water because","options":["Electrode potentials equal","Steel acts as anode and corrodes","Steel is susceptible to water","Copper acts as anode"],"correct":1},
    {"text":"7. In differential aeration corrosion,","options":["Oxygen-deficient part gets protected","Oxygen-deficient part acts as anode","Oxygen-rich part acts as anode","Metal acts as cathode"],"correct":1},
    {"text":"8. Accelerated corrosion of iron under defective tin coatings is due to","options":["Change in electrode potential","Acidic environment","Small cathodic surface area","Small anodic surface area"],"correct":3},
    {"text":"9. For accelerated corrosion, ratio of anodic to cathodic area should be","options":["Greater than 1","Lesser than 1","Equal to 1","Greater than 1.5"],"correct":1},
    {"text":"10. The metal protected by a layer of its own oxide is","options":["Al","Pt","Zn","Fe"],"correct":0},
    {"text":"11. Corrosion is maximum when pH of medium is","options":["Above 7","Equal to 7","Below 7","Equal to 10"],"correct":2},
    {"text":"12. Identify the correct statement/s","options":["Lower hydrogen overvoltage → more corrosion","Smaller anodic area → more corrosion","Both (i) and (ii)","Neither (i) nor (ii)"],"correct":2},
    {"text":"13. Iron corrodes faster in","options":["Hard water","Soft water","Demineralised water","Distilled water"],"correct":0},
    {"text":"14. CPR is expressed in","options":["mg/year","mm/year","mg/hr","mm/hr"],"correct":1},
    {"text":"15. Role of NH4Cl flux during galvanization is","options":["Prevents oxidation of Zn","Prevents oxidation of iron","Maintains bath temperature","Prevents Zn–Fe reaction"],"correct":0},
    {"text":"16. In anodic coatings, coating metals have ______ reduction potential than base metal","options":["Higher","Medium","Lower","Equal"],"correct":2},
    {"text":"17. Anodic metal coating coats base metal with","options":["More reactive metal","Inert metal","Less reactive metal","Passive metal"],"correct":0},
    {"text":"18. Chemical conversion coating is a ______ type of coating","options":["Organic","Inorganic","Polymer","Alloy"],"correct":1},
    {"text":"19. Anodization is based on principle of","options":["Chemical coating","Chemical conversion coating","Metal coating","Electroless plating"],"correct":1},
    {"text":"20. Sacrificial anode method is widely used because","options":["Highly decorative","Ensures uniform strength","Continuously protects base metal by corroding anodic metal","Eliminates anodic metal"],"correct":2},
    {"text":"21. Sacrificial anodes for protection of iron are made of","options":["Cu, Ni, Pb","Mg, Zn, Al","C, Pt, Au","Fe, Cr, Ag"],"correct":1},
    {"text":"22. Protecting buried pipeline using Mg piece through wire is called","options":["Impressed current protection","Galvanic protection","Sacrificial cathodic protection","Sacrificial anodic protection"],"correct":3},
    {"text":"23. Which is not a corrosion prevention technique?","options":["Sacrificial anode","Protective coating","Pickling","Anodizing"],"correct":2},
    {"text":"24. In electroplating, object to be plated is made","options":["Anode","Electrolyte","Cathode","Powerhouse"],"correct":2},
    {"text":"25. In electrodeposition, complexing agents are added to","options":["Increase reaction between cathode metal & ions","Make plating ion potential more negative","Enhance anode passivation","Decrease throwing power"],"correct":1},
    {"text":"26. Electrolyte used in chromium electroplating is","options":["H₂SO₄","CrO₃ + H₂SO₄","CrO₃ + HCl","HCl"],"correct":1},
    {"text":"27. During chromium plating, ______ is used as anode","options":["Chromium","Nickel","Calomel electrode","Inert electrode"],"correct":3},
    {"text":"28. Chromium anodes are not used in Cr plating because","options":["Cr passivates strongly in acid sulphate medium","Cr activates strongly","Cr anode forms Cr6+ on dissolution","Cr oxidizes base metal"],"correct":0},
    {"text":"29. Electroless plating is characterized by","options":["Use of external current","Chemical reduction without external current","Electrodeposition","Need for conductive substrate"],"correct":1},
    {"text":"30. Advantage of electroless plating over electroplating","options":["Higher deposition rate","Better throwing power","Lower cost","Easier control"],"correct":1},
    {"text":"31. In PCB fabrication, electroless copper plating uses ______ as reducing agent","options":["Sodium hypophosphite","Sodium borohydride","Hydrazine","Formaldehyde"],"correct":3},
    {"text":"32. In double-sided PCBs, through-hole connection is made by","options":["Electroplating","Electroless plating","Molten dip method","Copper wires"],"correct":1},
    {"text":"33. Correct statement about electroless vs electrolytic plating","options":["Electroless includes reduction; electrolytic does not","Electrolytic is chemical; electroless is electrochemical","Electroless gives more uniform coatings","Electrolytic is used for through-holes; electroless is not"],"correct":2},
    {"text":"34. Electroless plating is used in electronics for","options":["Decorative finishes","Increasing electrical resistance","Creating conductive PCB pathways","Corrosion protection"],"correct":2},
    {"text":"35. In electronics, PCB stands for","options":["Polished Circuit Board","Printed Circular Board","Polymer Circuit Board","Printed Circuit Board"],"correct":3}
  ],
  
}
,
    {
  id: "chem-u3",
  subject: "Chemistry",
  unit: 3,
  name: "Unit 3 - Analytical Techniques, Memory Devices & Display Systems",
  questions: [
    {"text":"1. Conductometry is an electrochemical method of analysis based on measuring the","options":["Resistance","Dilution","Absorbance","Viscosity"],"correct":0},
    {"text":"2. In conductivity cell, cell constant is the ratio of","options":["l/a","a/l","l/a²","a²/l"],"correct":0},
    {"text":"3. ________ is defined as the conductance of a solution containing one mole of an electrolyte.","options":["Specific conductance","Equivalent conductance","Molar conductance","Ionic conductance"],"correct":2},
    {"text":"4. In conductometric titration of strong acid vs strong base, the conductance","options":["First decreases steeply then rises rapidly","First rises then decreases steeply","Remains same","Increases gradually"],"correct":0},
    {"text":"5. Conductance of an electrolyte is directly proportional to","options":["Mobility & concentration of ions","Resistance","Applied voltage","Temperature"],"correct":0},
    {"text":"6. In conductometric titration of strong + weak acid, which is true?","options":["Weak acid neutralized first","Strong acid neutralized first","Depends on volumes","Depends on concentrations"],"correct":1},
    {"text":"7. In conductometric titrations, equivalence point is obtained from graph of","options":["Conductance vs Volume of alkali","Absorbance vs Concentration","Conductance vs Acid concentration","Conductance vs EMF"],"correct":0},
    {"text":"8. At half-equivalence point, pH = pKa because","options":["Acid completely neutralized","Salt and acid concentrations equal","Acid concentration maximum","Salt concentration maximum"],"correct":1},
    {"text":"9. In potentiometric titration of FAS vs K₂Cr₂O₇, sharp increase in potential occurs when","options":["All Fe³⁺ → Fe²⁺","50% Fe³⁺ → Fe²⁺","All Fe²⁺ → Fe³⁺","50% Fe²⁺ → Fe³⁺"],"correct":2},
    {"text":"10. Potentiometric titration measures","options":["Potential between indicator & reference electrode","Resistance","pH","Absorbance"],"correct":0},
    {"text":"11. Identify the correct statements (i) Calomel electrode is used as reference electrode. (ii) Platinum electrode is used to measure the conductance of a solution. (iii) Glass electrode is used to measure the potential of a solution.","options":["Only (i)","(ii) and (iii)","(i) and (iii)","(i), (ii) and (iii)"],"correct":0},
    {"text":"12. Deviation from Beer–Lambert law is seen at","options":["High analyte concentration","Low analyte concentration","Colorless analytes","Colored analytes"],"correct":0},
    {"text":"13. Colorimetric determination of metal depends on","options":["Boyle’s law","Planck’s law","Charle’s law","Beer–Lambert law"],"correct":3},
    {"text":"14. In colorimetric estimation of Fe³⁺, reagent used to form red complex is","options":["Ammonia","Potassium thiocyanate","Acid solution","Copper sulfate"],"correct":1},
    {"text":"15. Identify the incorrect statement about copper-ammonia complex","options":["Shows maximum absorbance at 500 nm","Has intense blue color","Both (i) and (ii) incorrect","Neither incorrect"],"correct":0},
    {"text":"16. Compared to chemical analysis, instrumental analysis","options":["Slower","Faster","Requires large analyte","Less useful"],"correct":1},
    {"text":"17. Instrumental analysis requires","options":["Large analyte","Very small analyte","No analyte","No calibration"],"correct":1},
    {"text":"18. In electrochemical sensor, component converting chemical reaction into electrical signal is","options":["Receptor","Amplifier","Detector","Transducer"],"correct":3},
    {"text":"19. Industrial detection of NOx & SOx uses","options":["Disposable sensors","Electrochemical sensors","Optical sensors","Thermometric sensors"],"correct":1},
    {"text":"20. Key feature of disposable sensors is","options":["High reusability","Single-use","Variable accuracy","No deactivation"],"correct":1},
    {"text":"21. For memory device, material must not","options":["Switch rapidly","Be sensitive to small voltages","Have unstable states","Store data long-term"],"correct":2},
    {"text":"22. A PNP junction is normally found in","options":["Transistor-type memory","Capacitor-type","Resistor-type","Charge-transfer-type"],"correct":0},
    {"text":"23. Transistor-type memory device requires ______ terminals","options":["1","3","6","2"],"correct":1},
    {"text":"24. Charge-transfer effects in memory device occur due to binding between","options":["Donor & Acceptor","Cation & Anion","Diatomic & Polyatomic","Elemental & Macro"],"correct":0},
    {"text":"25. Identify the incorrect statement about pentacene","options":["Pentacene is acene derivative","Has five fused benzene rings","Exhibits very low charge mobility","Perfluoropentacene is n-type"],"correct":2},
    {"text":"26. Organic molecule replacing n-type semiconductor is","options":["Benzene","Pentacene","Perfluoropentacene","Fluorobenzene"],"correct":2},
    {"text":"27. Advantage of organic electronic memory devices is","options":["High operating voltage","Rigidity","Flexibility & low-cost fabrication","Better at high temperature"],"correct":2},
    {"text":"28. Polymer property suitable for memory device applications is","options":["High resistance","Low thermal stability","Bistable state","Brittleness"],"correct":2},
    {"text":"29. Feature NOT required for liquid crystalline behavior","options":["Rigid core","Heterocyclic moiety","Flexible end group","Bridge group"],"correct":1},
    {"text":"30. Orientational behavior of lyotropic crystals depends on","options":["Concentration","Solvent","Both concentration and solvent","Temperature"],"correct":2},
    {"text":"31. Nematic liquid crystals possess","options":["Positional order","Directional order","Both","Neither"],"correct":1},
    {"text":"32. Phase with twisted helical structure is","options":["Nematic","Isotropic","Smectic","Cholesteric"],"correct":3},
    {"text":"33. Liquid crystal with layered arrangement is","options":["Nematic","Twisted Nematic","Smectic","Discotic"],"correct":2},
    {"text":"34. Liquid crystal most used in LCDs is","options":["Nematic","Twisted Nematic","Smectic","Discotic"],"correct":1},
    {"text":"35. LCD liquid crystals tilt polarized light by","options":["45°","60°","90°","120°"],"correct":2},
    {"text":"36. Identify correct statements on LCD polarizers. (i) In basic LCD, two polarizers are used which are oriented perpendicular to each other. (ii) The role of the polarizers is to allow/block light waves of specific orientation","options":["Only (i)","Only (ii)","Both (i) and (ii)","Neither"],"correct":2},
    {"text":"37. A numeric LCD has ______ segments","options":["32","16","8","7"],"correct":3},
    {"text":"38. Working principle of LED is","options":["Photoluminescence","Chemiluminescence","Electro-optic effect","Electroluminescence"],"correct":3},
    {"text":"39. In OLEDs, organic molecules replace","options":["Anode","Cathode","Both","Semiconducting materials"],"correct":3},
    {"text":"40. Color emitted by a quantum dot depends on","options":["Voltage","Temperature","Size of quantum dots","Thickness of apparatus"],"correct":2}
  ]
}
,
    {
  id: "chem-u4",
  subject: "Chemistry",
  unit: 4,
  name: "Unit 4 - Polymers & Nanomaterials",
  questions: [
    {"text":"1. The total number of functional groups or bonding sites present in a monomer molecule is called","options":["Degree of Polymerization","Cross-linking","Functionality","Reactivity"],"correct":2},
    {"text":"2. Bifunctionality required for addition polymerization is provided by","options":["Unsaturation in monomer","Two functional groups","Catalyst","One functional group"],"correct":0},
    {"text":"3. _________ is defined as the number of repeating units in a polymer chain.","options":["Functionality","Degree of Polymerization","Molecular Weight","Monomer"],"correct":1},
    {"text":"4. Nylon 6.6 can be prepared by","options":["Addition polymerization","Coordination polymerization","Condensation polymerization","Co-polymerization"],"correct":2},
    {"text":"5. Vinyl compounds are","options":["Bifunctional monomers","Trifunctional monomers","Polymers","Not monomers"],"correct":0},
    {"text":"6. The chemical process by which monomers convert into polymers is called","options":["Initiation","Propagation","Polymerization","Substitution"],"correct":2},
    {"text":"7. Which of the following is an example of a monomer?","options":["Ethane","Ethyl chloride","Ethene","Ethyl alcohol"],"correct":2},
    {"text":"8. Identify the incorrect statement","options":["Functionality of phenol is 3","Functionality of adipic acid is 2","Functionality of ethene is 2","Functionality of ethanol is 2"],"correct":3},
    {"text":"9. Polymers that soften on heating and harden on cooling are called","options":["Thermoplastics","Elastomers","Thermosetting polymers","Resins"],"correct":0},
    {"text":"10. Plasticity in thermoplastics is due to","options":["Strong covalent bonds","Weak secondary forces","Cross-linking","Conjugation"],"correct":1},
    {"text":"11. Polymer composites are a blend of","options":["Polymer & Metal","Polymer & Fiber","Polymer & Glass","Polymer & Elastomer"],"correct":1},
    {"text":"12. Material used to bind carbon fibers in a composite is","options":["Glass","Rubber","Plastic polymer resin","Metal alloy"],"correct":2},
    {"text":"13. Polymer widely used as precursor for carbon fiber is","options":["Polyethylene","Polyacrylonitrile (PAN)","Polystyrene","PVC"],"correct":1},
    {"text":"14. During carbon fiber preparation, hydrogen is expelled at","options":["200–300°C","600–700°C","1000–1500°C","2000–2500°C"],"correct":1},
    {"text":"15. Undoped polyacetylene behaves as an insulator because","options":["High free electrons","Not crystalline","Large bandgap","Lacks conjugation"],"correct":2},
    {"text":"16. p-type dopant for polyacetylene is","options":["Sodium naphthalide","Hydrogen peroxide","PAN","Iodine (I₂)"],"correct":3},
    {"text":"17. In oxidative doping of polyacetylene, conduction is due to","options":["Delocalized positive charges","Delocalized negative charges","Both charges","Dopant anions"],"correct":0},
    {"text":"18. In reductive doping of polyacetylene, conduction is due to","options":["Delocalized positive charges","Delocalized negative charges","Both charges","Dopant anions"],"correct":1},
    {"text":"19. Carbon fiber composites preferred in aerospace because","options":["Cheap & biodegradable","High strength & low density","Highly soluble","Elastic"],"correct":1},
    {"text":"20. In doped polyacetylene, soliton band","options":["Lies below valence band","Forms only during oxidative doping","Disappears upon doping","Creates energy states in band gap"],"correct":3},
    {"text":"21. 1 nm =","options":["10⁻⁷ m","10⁻⁹ m","10⁹ m","10⁻³ m"],"correct":1},
    {"text":"22. Materials with two dimensions in nanoscale are","options":["Zero-D","One-D","Two-D","Three-D"],"correct":1},
    {"text":"23. An example of zero-dimensional nanomaterial is","options":["Nanosheets","Nanotubes","Nanospheres","Nanowires"],"correct":2},
    {"text":"24. An example of one-dimensional nanomaterial is","options":["Nanosheets","Nanoplates","Nanospheres","Nanowires"],"correct":3},
    {"text":"25. An example of two-dimensional nanomaterial is","options":["Nanosheets","Nanotubes","Nanospheres","Nanowires"],"correct":0},
    {"text":"26. Property making nanomaterials good catalysts is","options":["Increased volume","Increased melting point","High surface area to volume ratio","Increased conductance"],"correct":2},
    {"text":"27. Photolithography uses","options":["UV radiation","IR radiation","Visible light","Solar radiation"],"correct":0},
    {"text":"28. Identify the incorrect statement on photoresists","options":["Negative photoresist removes exposed material","Positive photoresist dissolves exposed material","Negative photoresist polymerizes on UV","Positive photoresist dissolves on UV"],"correct":0},
    {"text":"29. In photolithography, silica wafers are coated by","options":["Dip coating","Spin coating","Painting","Spray coating"],"correct":1},
    {"text":"30. Correct order in photolithography","options":["Cleaning – Development – UV – Photoresist – Etching","Cleaning – Photoresist – UV – Development – Etching","Cleaning – Photoresist – UV – Etching – Development","Cleaning – UV – Development – Etching – Photoresist"],"correct":1},
    {"text":"31. Precursor used in sol–gel synthesis of silica is","options":["Silicon hydride","Silica","Silicon alkoxides","Pure silicon"],"correct":2},
    {"text":"32. Incorrect statement for sol–gel method","options":["Sol is stable colloidal suspension","Metal alkoxides preferred","Aerogel formation is pressure-driven","Gel formed by polymerization"],"correct":2},
    {"text":"33. CVD stands for","options":["Carbon Vapor Dissolution","Chemical Vapor Deposition","Carbon Vapor Deposition","Chemical Vapor Dissolution"],"correct":1},
    {"text":"34. Carbon source for CNT synthesis in CVD is","options":["Nitrogen","Argon","Hydrocarbon gas","Hydrogen"],"correct":2},
    {"text":"35. CVD involves","options":["Growth from solid precursors","Growth from gaseous precursors","Growth from solid precursors","Growth from molten metals"],"correct":1},
    {"text":"36. Hydrogen purging during CNT synthesis is used because","options":["Reduces catalyst & prevents oxidation","Converts MWCNT to SWCNT","Acts as precursor","Controls chamber temperature"],"correct":0}
  ]
}
,
    {
  id: "chem-u5",
  subject: "Chemistry",
  unit: 5,
  name: "Unit 5 – E-Waste Management",
  questions: [
    {"text":"1. Which of the following is not a source of e-waste?","options":["Plastic bottles","Printer","Fluorescent lamps","Laptops"],"correct":0},
    {"text":"2. Choose the incorrect statement.","options":["e-waste refers to electronic wastes.","e-waste comprises of only toxic substances.","It is possible to extract gold from e-waste.","e-waste can cause soil pollution."],"correct":1},
    {"text":"3. Recycling of e-waste has a direct impact on …","options":["Environment","Economy","Both environment and economy","Neither environment nor economy"],"correct":2},
    {"text":"4. Which of the following is an example of halogenated compound found in e-waste?","options":["Cd","Toner dust","CRT","CFC"],"correct":3},
    {"text":"5. What is the ill-effect of CFC emission?","options":["It causes lung cancer.","It results in cardiac failure.","It obscures vision.","It accumulates in stratosphere and depletes ozone."],"correct":3},
    {"text":"6. Metal ions released from e-waste can prove hazardous due to their …","options":["easy bioaccumulation","inert nature","tendency to undergo reduction","optical nature"],"correct":0},
    {"text":"7. Cadmium present in e-waste mainly affects …","options":["Kidney and nervous system","Bone and tooth","Skin","Digestive system"],"correct":0},
    {"text":"8. Which is the first step of e-waste recycling?","options":["Chemical dissolution","Physical separation","Biological treatment","Thermal exposure"],"correct":1},
    {"text":"9. Technique NOT included during pretreatment of e-waste:","options":["Mechanical grinding","Treatment with leaching agents","Sedimentation","Magnetic separation"],"correct":1},
    {"text":"10. Magnetic separation during pretreatment enables separation of …","options":["Noble metals from plastics","Glass wastes from plastics","Non-ferrous metals from plastics","Ferrous metals from non-ferrous metals"],"correct":3},
    {"text":"11. Direct combustion of e-waste is …","options":["Safe and environment friendly","Neither safe nor environment friendly","A high-cost technique","Safe but not environment friendly"],"correct":1},
    {"text":"12. Arrange the processes in correct sequence: (i) Separation of metals (ii) Manual dismantling (iii) Mechanical shredding","options":["(i), (ii), (iii)","(ii), (iii), (i)","(iii), (i), (ii)","(ii), (i), (iii)"],"correct":1},
    {"text":"13. Which of the following is NOT a thermal treatment method?","options":["Combustion","Sintering","Extraction","Incineration"],"correct":2},
    {"text":"14. Method carried out in absence of oxygen:","options":["Pyrolysis","Gasification","Combustion","Incineration"],"correct":0},
    {"text":"15. Disadvantage of thermal treatment:","options":["Simple & cheaper","Releases carcinogens","Quick volume reduction","Easily adaptable"],"correct":1},
    {"text":"16. Pyrometallurgy of e-waste involves action of …","options":["Pressure","Heat","Chemicals","Bio-chemicals"],"correct":1},
    {"text":"17. During copper smelting, the slurry is rich in …","options":["Copper","Precious metals (Pt, Sb, etc.)","Sand granules","Plastic particulates"],"correct":1},
    {"text":"18. In molten salt process, e-waste is treated with …","options":["Organic solvents","Inorganic salts","Molten mercury","Heterocyclic compounds"],"correct":1},
    {"text":"19. Hydrometallurgy involves treating e-waste with …","options":["Water","Leaching agents","Organic solvents","Ionic liquids"],"correct":1},
    {"text":"20. Most preferred leaching agent for lithium recovery is …","options":["Cyanides","Thiosulphate","Acid","Thiourea"],"correct":2},
    {"text":"21. Two stages of hydrometallurgy are …","options":["Leaching & electrodeposition","Electrodeposition & recovery","Leaching & recovery","Extraction & leaching"],"correct":2},
    {"text":"22. Method NOT part of pyrometallurgical treatment:","options":["Smelting","Incineration","Pyrolysis","Filtration"],"correct":3},
    {"text":"23. Identify the incorrect statement.","options":["Pyrometallurgy involves high temperature.","Combustion is reduction at room temperature.","Leaching converts metals into soluble salts.","Pyrolysis is done without oxygen."],"correct":1},
    {"text":"24. Extraction of metals using HCl is called … leaching.","options":["Cyanide","Thiourea","Acid","Thiosulphate"],"correct":2},
    {"text":"25. Method NOT suitable for gold extraction:","options":["Cyanide leaching","Metal leaching","Halide leaching","Thiosulphate leaching"],"correct":1},
    {"text":"26. Leaching agent commonly used for gold recovery:","options":["Aqua regia or cyanides","Strong ammoniacal solution","Mild organic acids","Ionic salt + weak base"],"correct":0},
    {"text":"27. During thiourea leaching, the reaction involved is …","options":["Repulsion","Neutralization","Substitution","Complexation"],"correct":3},
    {"text":"28. Metal recovery process involving transfer of metal ions from inorganic to organic phase is …","options":["Solvent extraction","Adsorption","Ion exchange","Electrodeposition"],"correct":0},
    {"text":"29. Statement NOT true for ion exchange:","options":["Extension of solvent extraction","Exchange occurs on polymer beads","Not selective","Environment-friendly"],"correct":2},
    {"text":"30. In solvent extraction, leached solutions are treated with …","options":["Excess water","Concentrated acids","Concentrated alkalis","Organic solvents"],"correct":3},
    {"text":"31. Activated charcoal is effective for …","options":["Solvent extraction","Adsorption","Ion exchange","Electrodeposition"],"correct":1},
    {"text":"32. In ion exchange process used for metal recovery, which is true?","options":["Not environment friendly","Highly selective","Needs high ion concentration","Needs high temperature"],"correct":1},
    {"text":"33. Choose the correct statement.","options":["Electrodeposition gives high-purity metal.","Ion exchange involves hydrogen bonding.","Solvent extraction is a three-phase system.","Activated charcoal has least adsorption tendency."],"correct":0},
    {"text":"34. Metal taken as cathode during gold recovery by electrodeposition:","options":["Pt","Cu","Au","Co"],"correct":2},
    {"text":"35. During electrodeposition, recovered metal …","options":["Released from anode","Deposited on cathode","Increases process potential","Converts to oxide"],"correct":1},
    {"text":"36. CPCB and SPCB are part of …","options":["Producer assets","Consumer groups","Recycling companies","Statutory government regulatory bodies"],"correct":3},
    {"text":"37. As a stakeholder, which is NOT a recycler’s responsibility?","options":["Collection of e-waste","Registering with SPCB","Formulating legal frameworks","Following standard recycling norms"],"correct":2},
    {"text":"38. Who frames guidelines for e-waste disposal and recycling?","options":["CPCB","Producers","Consumers","Recyclers"],"correct":0},
    {"text":"39. A responsible consumer must NOT …","options":["Segregate e-waste","Frequently buy excessive devices","Be aware of regulations","Encourage scientific recycling"],"correct":1}
  ]
}
  ];
}

// UHV Quizzes
function getUHVQuizzes() {
  return [
    {
  id: "uhv-u1",
  subject: "UHV",
  unit: 1,
  name: "Unit 1 – Human Values",
  questions: [
    {"text":"1. What is invariant and universal among all human beings?","options":["Natural Acceptance","Understanding","Expectations","None of these"],"correct":0},
    {"text":"2. Value education helps to","options":["Remove our confusions","Bring harmony in all levels of human living","Removes our contradictions","All of these"],"correct":3},
    {"text":"3. Holistic development of human beings","options":["Living only with physical facility","Living with relationships","Living for all three – right understanding, relationship and physical facility","None of these"],"correct":2},
    {"text":"4. Experiential validation of proposal means","options":["Living according to our desires","Living according to proposal after verifying it by natural acceptance","Living according to expectations","Living according to thoughts"],"correct":1},
    {"text":"5. Ensuring justice in relationship on the basis of values leads to ______ in society.","options":["Trust","Fearlessness","Respect","None of these"],"correct":1},
    {"text":"6. Which of the following is more pronounced in animal consciousness?","options":["Right understanding","Physical facility","Relationship","None of these"],"correct":1},
    {"text":"7. Identify the correct order.","options":["Physical facility → Right understanding → Relationship","Physical facility → Relationship → Right understanding","Relationship → Right understanding → Physical facility","Right understanding → Relationship → Physical facility"],"correct":3},
    {"text":"8. Self-exploration means","options":["Dialogue between what you are and what you want to be","Self-evaluation through self-investigation","Knowing the human conduct","All of these"],"correct":3},
    {"text":"9. Which fact is NOT true about profession, if ethics is followed?","options":["Able to earn livelihood","Evaluated by wealth it generates","Requires certain skills","Profession is also a service"],"correct":1},
    {"text":"10. Need for value education:","options":["Correct identification of our aspirations","To fulfill our aspirations in continuity","Evaluation of our beliefs","All of these"],"correct":3},
    {"text":"11. Universal human aspirations mean","options":["Happiness and Prosperity","Continuity of Happiness and Prosperity","Happiness","Prosperity"],"correct":1},
    {"text":"12. What is happiness?","options":["A harmonious state in which you want to be","A state from sensations","A state of preconditioning","All of these"],"correct":0},
    {"text":"13. The basic guideline for value education is","options":["Cannot be defined","Cannot be universal","Universal, Natural, Rational and Verifiable","None of these"],"correct":2},
    {"text":"14. Which is NOT part of basic guidelines for Value Education?","options":["Universal","Rational","Leading to disharmony","Verifiable"],"correct":2},
    {"text":"15. Which is the attitude of ethical human conduct?","options":["Values","Wealth","Storage","None of these"],"correct":0},
    {"text":"16. Imagination includes","options":["Desires and Thoughts","Thoughts and Expectations","Desire and Expectations","Desires, Thoughts and Expectations (DTE)"],"correct":3},
    {"text":"17. One of the dimensions of human endeavour is","options":["Education","Corruption","Competition","None of these"],"correct":0},
    {"text":"18. The basic desire of human being is","options":["Happy","Prosperous","Happy and Prosperous","None of these"],"correct":2},
    {"text":"19. Human life is lived at four levels: Individual, Family, ______, Nature.","options":["Community","Imaging","Society","Analyzing"],"correct":2},
    {"text":"20. Definitiveness of human conduct in terms of values, policies and character is","options":["Responsibilities","Values","Profession","None of these"],"correct":1},
    {"text":"21. Developing ethical competence in profession ensures","options":["Responsibilities","Ethics","Professionalism","Success"],"correct":1},
    {"text":"22. ______ are considered moral standards for judging behaviour.","options":["Responsibilities","Ethics","Professionalism","Success"],"correct":1},
    {"text":"23. ______ is the implication of right understanding in profession.","options":["Responsibilities","Ethics","Professionalism","Success"],"correct":1},
    {"text":"24. Holistic production systems are","options":["Eco-friendly","People friendly","Both eco-friendly and people friendly","None of these"],"correct":2},
    {"text":"25. Lot of physical facilities can provide","options":["Happiness","Prosperity","Both prosperity and happiness","None of these"],"correct":3},
    {"text":"26. The basic capacity of analyzing is","options":["Desire","Expectation","Thought","Behaviour"],"correct":2},
    {"text":"27. Education and right living lead to","options":["Labour","Right understanding","Existence","Co-existence"],"correct":3},
    {"text":"28. Definiteness of behaviour and work is termed as","options":["Human Behaviour","Human Character","Human Constitution","Human Efforts"],"correct":1},
    {"text":"29. Understanding human values leads to practice of","options":["Responsibility","Professional Behaviour","Ethics","None of these"],"correct":2},
    {"text":"30. The second dimension of human being is","options":["Thought","Work","Behaviour","Realization"],"correct":3},
    {"text":"31. Setting goals in right direction with right understanding is","options":["Skill domain","Development","Value domain","Prosperity"],"correct":2},
    {"text":"32. Participation in levels of larger order is called","options":["Behaviour","Efforts","Values","None of these"],"correct":2},
    {"text":"33. Attention and appreciation from others","options":["Can’t be continuous","Can’t ensure continuous happiness","Create dependency","All of these"],"correct":3},
    {"text":"34. Programme for health & samyam leads to feeling of ______ in family.","options":["Prosperity","Happiness","Both happiness and prosperity","None of these"],"correct":2},
    {"text":"35. Production and work provide ______ in family and ______ with nature.","options":["Prosperity, Existence","Happiness, Existence","Prosperity, Co-existence","Happiness, Co-existence"],"correct":2},
    {"text":"36. Education has two domains- Value Domain and Skill Domain. Which of the following is true?","options":["Value domain is the part of the skill domain","Value domain is in conflict with skill domain","The value domain deals with the understanding part, while the skill domain deals with the learning part","The value domain deals with the learning part, while the skill domain deals with the understanding part."],"correct":2},
    {"text":"37. Value education leads human being to","options":["Conflicts","Confusion","Harmony","All of these"],"correct":2},
    {"text":"38. The second level of living is","options":["Individual","Society","Nature","Family"],"correct":3},
    {"text":"39. We tend to suspect others’","options":["Intention","Competence","Both intention & competence","None"],"correct":2},
    {"text":"40. Which is NOT a dimension of human being?","options":["Society","Thought","Behaviour","Realization"],"correct":0},
    {"text":"41. In self-exploration, we do NOT verify using","options":["Others' perception","Scriptures","Instruments","All of these"],"correct":3},
    {"text":"42. The fourth level of living is","options":["Society","Nature","Individual","Family"],"correct":1},
    {"text":"43. Result of self-exploration is","options":["Realization","Right understanding","Both","None"],"correct":2},
    {"text":"44. Verification of proposal is useful when done","options":["At one’s own right","Using instruments","Using books","Using others’ perceptions"],"correct":0},
    {"text":"45. Self-exploration is dialogue between ‘what you are’ and","options":["‘what you want to be’","Others’ views","Society’s views","All"],"correct":0},
    {"text":"46. Continuous happiness & prosperity are","options":["Impractical","Impossible","Basic human aspirations","None"],"correct":2},
    {"text":"47. Being wealthy is ______ to be happy.","options":["Most important","True","Not essential","Fake"],"correct":3},
    {"text":"48. Being happy ______ good luck & external circumstances.","options":["Means","Depends on","Does not depend on","None"],"correct":2},
    {"text":"49. A Which one of the following is true? ","options":["A human being needs both, relationship as well as physical facilities. One cannot replace the other.","If a human being has abundant (plentiful) of physical facilities, her/his prosperity is ensured.","If a human being has abundant (plentiful) of physical facilities, his/her happiness is ensured.","If a human being is happy in continuity, she/he does not need physical facilities anymore."],"correct":1},
    {"text":"50. Living with physical comforts only is","options":["Animal consciousness","God consciousness","Human consciousness","Real consciousness"],"correct":0},
    {"text":"51. Feeling of producing more than required is","options":["Prosperity","Happiness","Success","Satisfaction"],"correct":0},
    {"text":"52. Verifying proposals through self-exploration leads to","options":["Assuming","Knowing","Realizing","Preconditioning"],"correct":1},
    {"text":"53. Four levels of living are","options":["Individual, Family, Society, Nature","Thought, Behaviour, Work, Realization","Material, Pranic, Animal, Human","None"],"correct":0},
    {"text":"54. If something is .................. to us, without any force or compulsion, then it is often correct, and does not change with people and time.","options":["Not acceptable","Less acceptable","Completely acceptable","Naturally acceptable"],"correct":3},
    {"text":"55. Value of any unit is in its ______ in larger order.","options":["Participation","Existence","Performance","Appearance"],"correct":0},
    {"text":"56. Four dimensions of human being: Thought, ______, Work, Realization.","options":["Action","Speaking","Behaviour","Performance"],"correct":2},
    {"text":"57. We should examine our ______ on continued basis.","options":["Thought system","Performance system","Belief system","None"],"correct":2},
    {"text":"58. Two basics of self-exploration: know desires & how to ______","options":["Perform these","Remove these","Fulfill these","None"],"correct":2},
    {"text":"59. Expression of thought is in","options":["Behaviour","Work","Realization","Behaviour and Work"],"correct":3},
    {"text":"60. Universal, rational, verifiable are the ______ of value education.","options":["Needs","Outcomes","Basic guidelines","None"],"correct":1},
    {"text":"61. Value of entity is decided by its","options":["Participation in larger order","MRP","Cost","Physical properties"],"correct":0},
    {"text":"62. Value education helps identify our","options":["Goals","Aspirations","Desires","All of these"],"correct":3},
    {"text":"63. Purpose of value education is to","options":["Foster universal values","Make syllabus easy","Develop values","Both foster & develop values"],"correct":3},
    {"text":"64. Values create harmony at four levels","options":["Home, Family, Society, Nation","Individual, Family, Society, Existence","School, Home, Office, Temple","None"],"correct":1},
    {"text":"65. Self-exploration understands desire & ______ of human being.","options":["Potential","Programme","Purpose","None"],"correct":1},
    {"text":"66. Human–rest of nature interaction is","options":["Behaviour","Production","Work","Realization"],"correct":2},
    {"text":"67. Clarity of comprehensive human goals is called","options":["Science","Work","Wisdom","Behaviour"],"correct":2},
    {"text":"68. Comprehensiv Human goals are fulfilled with help of","options":["Wisdom","Science","Preconditioning","All"],"correct":1},
    {"text":"69. Ensuring justice from family to world family is","options":["Production","Science","Wisdom","Undivided human society"],"correct":3},
    {"text":"70. Ensuring mutual fulfilment & prosperity is","options":["Science","Wisdom","Undivided human society","Universal human order"],"correct":3},
    {"text":"71. Not a human goal:","options":["Right understanding","Mastery over nature","Fearlessness","Harmony"],"correct":1},
    {"text":"72. Ensuring undivided society across generations is","options":["Wisdom","Undivided human society","Universal human order","Human tradition"],"correct":3},
    {"text":"73. Human education leads to","options":["Personal transformation","Societal transformation","Both","Materialistic transformation"],"correct":2},
    {"text":"74. Obsession for consumption & pleasure is due to","options":["Knowledge","Assumption","Recognition","Fulfilment"],"correct":1},
    {"text":"75. Sound, touch, taste, smell & form are","options":["Traps","Innate faculty","Sensations","Preconditioning"],"correct":2},
    {"text":"76. Completion point of feelings is","options":["Outside","Within","Nowhere","Others"],"correct":1},
    {"text":"77. One aspiring for universal human order will be","options":["More responsible","More rich","More powerful","None"],"correct":0},
    {"text":"78. ‘All are our own, interconnected’ means","options":["Oneness","Worship","Ease","None"],"correct":0},
    {"text":"79. Basis of undivided society is","options":["Love & Oneness","Care & Guidance","Affection & Respect","None"],"correct":0},
    {"text":"80. Teacher should have feeling of ______ for students.","options":["Love","Guidance","Care","Gratitude"],"correct":1},
    {"text":"81. Students should have feeling of ______ for teachers.","options":["Love","Guidance","Care","Gratitude"],"correct":3},
    {"text":"82. Siblings require feelings of","options":["Love & Trust","Care & Affection","Respect","All of these"],"correct":3},
    {"text":"83. Feelings at base of relationships are","options":["Reverence, Glory, Gratitude","Trust, Respect, Affection","Care, Guidance, Affection","Trust, Reverence, Glory"],"correct":1},
    {"text":"84. Moral value = combination of","options":["Right Speech, Right Action","Right Vision, Right Resolve","Right Livelihood, Right Effort","Right Awareness, Right Concentration"],"correct":0},
    {"text":"85. Meditation includes","options":["Right Speech & Action","Right Vision & Resolve","Right Livelihood & Effort","Right Awareness & Concentration"],"correct":3},
    {"text":"86. Belief-centric wisdom is","options":["Knowledge from listening","Knowledge by self-realization","Reasoning-based knowledge","None"],"correct":0},
    {"text":"87. Logic-centric wisdom is","options":["Listening-based","Self-realization based","Reasoning-based","None"],"correct":2},
    {"text":"88. Realization-centric wisdom is","options":["Listening-based","Based on self-realization","Reasoning-based","None"],"correct":1},
    {"text":"89. Non-violence means not hurting anyone by","options":["Body","Mind","Speech","All of these"],"correct":3},
    {"text":"90. Liberation means","options":["Seeing existence clearly","Seeing reality as it is","Being free from misunderstanding","All of these"],"correct":3},
    {"text":"91. It is natural for ______ to deteriorate slowly.","options":["Physical things","Happiness","Feelings","Relationship"],"correct":0}
  ]
}
,
    {
  id: "uhv-u2",
  subject: "UHV",
  unit: 2,
  name: "Unit 2 – Human Being & Co-existence",
  questions: [
    {"text":"1. Employing the body physically for the production and maintenance of physical facilities is called","options":["Asan","Pranayam","Labour","None of these"],"correct":2},
    {"text":"2. Trust, Respect, Happiness, etc., are the needs of","options":["The Body","The Self (I)","The Self and the Body","None of these"],"correct":1},
    {"text":"3. The activities of the body (in response) are","options":["Assuming and Knowing","Assuming and Fulfilling","Recognising and Fulfilling","Knowing and Fulfilling"],"correct":2},
    {"text":"4. ‘Seer’ means the one that","options":["Does something","Understands","Experiences","All of these"],"correct":1},
    {"text":"5. Who is responsible for happiness and unhappiness?","options":["Body","Self","Outside situations","Society"],"correct":1},
    {"text":"6. Human body is an instrument to facilitate","options":["Sensations","Preconditioning","Right Understanding","Assumptions"],"correct":2},
    {"text":"7. When we assume something on the basis of prevailing notion, it is called","options":["Preconditioning","Sensation","Right Understanding","Natural Acceptance"],"correct":0},
    {"text":"8. Behaviour on the basis of right understanding and realization is called","options":["Confused behaviour","Wrong behaviour","Self-organized behaviour","All of these"],"correct":2},
    {"text":"9. The activity of selecting/tasting is","options":["Continuous","Variable","Uncertain","None of these"],"correct":0},
    {"text":"10. The power/force for the activity of analyzing is","options":["Desire","Expectations","Realization","Thoughts"],"correct":3},
    {"text":"11. Harmony among the parts of the body is called status of","options":["Sanyam","Swasthya","Both Sanyam and Swasthya","None of these"],"correct":1},
    {"text":"12. Harmony should be maintained between","options":["Body and Life","Self and Society","Society and Environment","All of these"],"correct":3},
    {"text":"13. “All parts of the body performing their expected functions” refers to","options":["Proper upkeep","Self-regulation","Sanyam","Swasthya"],"correct":3},
    {"text":"14. ______ is central to human existence.","options":["Body","Self","Physical facilities","None of these"],"correct":1},
    {"text":"15. Realization is the activity of","options":["Self","Body","Both Self and Body","None of these"],"correct":0},
    {"text":"16. “Seeing the Self by the Self” means","options":["Conscious observation of consciousness","Observation of material","Observation of co-existence","None of these"],"correct":0},
    {"text":"17. Activities of the body are","options":["Temporary in time","Continuous in time","Discrete in nature","None of these"],"correct":0},
    {"text":"18. ______ is central to existence.","options":["Body","Physical facility","Co-existence","Self"],"correct":2},
    {"text":"19. Which does NOT lead to right understanding in the Self (I)?","options":["Following do’s/don’ts without verification","Self-verification","Verification using natural acceptance","Experiential validation"],"correct":0},
    {"text":"20. Which one is correct?","options":["Self = Body","Self and Body are in co-existence","Needs of Self and Body are same","All are correct"],"correct":1},
    {"text":"21. Need of the Self is","options":["Temporary","Quantitative","Qualitative","None of these"],"correct":2},
    {"text":"22. The ‘I’ is","options":["The doer","The enjoyer","The Seer","All of these"],"correct":3},
    {"text":"23. Responses of the Self are","options":["Knowing and Fulfilling","Knowing, Assuming, Recognising and Fulfilling","Knowing and Recognising","Knowing, Recognising and Fulfilling"],"correct":1},
    {"text":"24. Needs of the Self are fulfilled by","options":["Right Understanding and Right Feeling","Right Feeling","Right Understanding","Cannot be decided"],"correct":0},
    {"text":"25. Which is a material unit?","options":["Body","Physical facility","Physicochemical things","All of these"],"correct":3},
    {"text":"26. Which is NOT an activity of the body?","options":["Assuming","Recognizing","Fulfilling","All of these"],"correct":0},
    {"text":"27. Self-organization means","options":["Innateness","Co-existence","Natural characteristics","Form"],"correct":0},
    {"text":"28. The Body is a ______ unit; Self is a ______ unit.","options":["Consciousness, Qualitative","Material, Consciousness","Consciousness, Material","Quantitative, Material"],"correct":1},
    {"text":"29. Which is a variable unit?","options":["Form","Co-existence","Innateness","All of these"],"correct":0},
    {"text":"30. ______ is done with help of food, water, air.","options":["Protection of body","Right utilization of body","Nourishment of body","Exploitation of body"],"correct":2},
    {"text":"31. NOT an indicator of good health of Self and Body:","options":["Self-regulation","Happiness & prosperity","Jealousy, anger, competition","None of these"],"correct":2},
    {"text":"32. Maximizing accumulation & consumption as main life focus makes us","options":["Anti-social","Anti-ecological","Threat to human survival","All of these"],"correct":3},
    {"text":"33. On realization & understanding, we get","options":["Assurance","Satisfaction","Universality","All of these"],"correct":3},
    {"text":"34. Physical facilities are required in ______ quantity.","options":["Uncertain","Limited","Unlimited","Insignificant"],"correct":1},
    {"text":"35. Doer means the one who","options":["Understands","Does something","Experiences","All of these"],"correct":1},
    {"text":"36. Basic unit of learning human interaction is","options":["Society","School","Family","Nature"],"correct":2},
    {"text":"37. In Value Education, ‘Sanyam’ means","options":["Self-exploration","Self-evaluation","Self-regulation","None"],"correct":2},
    {"text":"38. ‘Sanyam’ means responsibility for","options":["Nurturing & protection of body","Protection & right utilization","Nurturing & right utilization","Nurturing, protection & right utilization"],"correct":3},
    {"text":"39. Pleasure from sensations is","options":["Temporary & source of long happiness","Continuous happiness","Short-lived & continuous","Short-lived & temporary"],"correct":3},
    {"text":"40. Choices with the world should be based on","options":["Natural acceptance","Preconditioning","Sensations","All of these"],"correct":0},
    {"text":"41. The Self reads the ______ and gives ______ to the body.","options":["Instructions, Information","Instructions, Sensation","Sensation, Instruction","Sensation, Information"],"correct":2},
    {"text":"42. What leads to Resolution?","options":["Assuming","Knowing","Recognising","Fulfilling"],"correct":1},
    {"text":"43. Temporary in existence is","options":["Space","Consciousness","Material unit","Co-existence"],"correct":2},
    {"text":"44. Ever-existing is","options":["Space","Consciousness","Material unit","None"],"correct":0},
    {"text":"45. Continuous in existence is","options":["Space","Consciousness","Material unit","None"],"correct":1},
    {"text":"46. NOT a characteristic of consciousness:","options":["Cyclic development","Temporary","Continuous","Recognising"],"correct":1},
    {"text":"47. ______ wants to live with continuous happiness.","options":["Body","Self","Plants & animals","Material unit"],"correct":1},
    {"text":"48. ______ is instrument of ______.","options":["Body, Self","Self, Body","Physical facility, Self","Imagination, Preconditioning"],"correct":1},
    {"text":"49. Wrong statement:","options":["Self is seer","Self is doer","Self is enjoyer","Self is instrument of body"],"correct":3},
    {"text":"50. Wrong statement:","options":["Seer means sees/understands","Senses are instruments for Self","Self is used as instrument in seeing","Can see within without senses"],"correct":2},
    {"text":"51. Wrong statement:","options":["Self decides what to do","Body expresses decisions","Self may or may not use body","What I think is decision of body"],"correct":3},
    {"text":"52. NOT correct about Body–Self relation:","options":["Self experiences happiness","Body enjoys taste of food","Self feels enthused/depressed","Self feels anger/delight"],"correct":1},
    {"text":"53. Correct statement about physical facility:","options":["Needed for Self’s responsibility toward body","Needed for nurturing/protection/utilization","Quantity can be recognized","All of these"],"correct":3},
    {"text":"54. Right utilization of body means","options":["Use body for communication","Use body for work to get facilities","Use for continuity of human tradition","All of these"],"correct":3},
    {"text":"55. Right utilization ensured of","options":["Physical facilities","Body","Self","All of these"],"correct":3}
  ]
}
,
    {
  id: "uhv-u3",
  subject: "UHV",
  unit: 3,
  name: "Unit 3 – Harmony in Nature & Existence",
  questions: [
    {"text":"1. Transformation of the -------- in nature is more cyclical.","options":["Material things","Plants","Animals","All of these"],"correct":0},
    {"text":"2. Composition and decomposition is the only activity of which order?","options":["Animal","Plant (Pranic/Bio)","Human","Physical"],"correct":3},
    {"text":"3. In existence, ‘units’ are","options":["Unlimited in size and also active","Unlimited in size but inactive","Limited in size and also active","Limited in size and also active"],"correct":2},
    {"text":"4. Space is/are","options":["Unlimited","All pervading","No activity","All of these"],"correct":3},
    {"text":"5. Which order is most fulfilling by the other?","options":["Human","Physical","Animal","Plant (Bio/Pranic)"],"correct":1},
    {"text":"6. Natural acceptance:","options":["Does not change with time","Does not depend on place","Does not depend on preconditioning","All of these"],"correct":3},
    {"text":"7. Animal order is ------------ based inheritance.","options":["Constitution","Seed","Education–Sanskar","Breed"],"correct":3},
    {"text":"8. Order of appearance of four orders:","options":["Plant, Physical, Animal, Human","Human, Animal, Plant, Physical","Human, Physical, Plant, Animal","Physical, Plant, Animal, Human"],"correct":3},
    {"text":"9. Right understanding and relationship leads to","options":["Individual Happiness","Mutual prosperity","Both","None of these"],"correct":1},
    {"text":"10. ....................... is the human value which is all encompassing.","options":["Trust","Affection","Love","Respect"],"correct":2},
    {"text":"11. Respect means","options":["Right Evaluation","Right Utilization","Right Judgement","All of these"],"correct":0},
    {"text":"12. One of the following is a complete value by itself.","options":["Trust","Honesty","Love","Gratitude"],"correct":2},
    {"text":"13. Trust implies","options":["Clarity that the other wants to make me happy & prosperous","Assurance based on understanding","Seeing that all humans have same intention","All of these"],"correct":3},
    {"text":"14. Trust = clarity that the other wants to make me ................","options":["Happy","Prosperous","Happy and Prosperous","None of these"],"correct":2},
    {"text":"15. Each ‘unit’ is","options":["Self-organized in space","Energised and active in space","Recognising and fulfilling relationships","All of these"],"correct":3},
    {"text":"16. There is ................. among all units in space.","options":["Existence","Co-existence","Harmony","None of these"],"correct":1},
    {"text":"17. There is a relationship of ...................... in nature.","options":["Mutual Happiness","Mutual Prosperity","Mutual Understanding","Mutual Fulfilment"],"correct":3},
    {"text":"18. To establish Universal Human Order, the starting point has to be","options":["Individual","Family","Society","Nature"],"correct":0},
    {"text":"19. NOT involved in holistic evaluation of technology:","options":["Appropriate need","To generate huge profit","Eco-friendly","User-friendly"],"correct":1},
    {"text":"20. Entry point in implementation of humanistic tradition:","options":["Universal Human Order","Humanistic Education","Humanistic Constitution","None of these"],"correct":1},
    {"text":"21. Statements: (a) Right understanding is part of comprehensive human goal. (b) Prosperity in every family is also part.","options":["Only (a) is true","Both are true","Only (b) is true","Both are false"],"correct":1},
    {"text":"22. Feeling for those who made efforts for my excellence is","options":["Glory","Gratitude","Worship","None of these"],"correct":1},
    {"text":"23. Feeling of responsibility for ensuring right understanding in relatives is","options":["Guidance","Respect","Care","Affection"],"correct":0},
    {"text":"24. ........... is called foundation of value.","options":["Love","Respect","Trust","Affection"],"correct":2},
    {"text":"25. I naturally feel related when I have feelings of","options":["Trust and Respect","Pride and Ego","Reverence and Glory","Love and Affection"],"correct":0},
    {"text":"26. Harmonious human-human relationship =","options":["Love","Respect","Trust","Justice"],"correct":3},
    {"text":"27. Saying ‘I am good for nothing’ is","options":["Right evaluation","Under-evaluation","Over-evaluation","None of these"],"correct":1},
    {"text":"28. Everything in nature is expression of","options":["Body","Physical facility","Self","Co-existence"],"correct":3},
    {"text":"29. ............... is central in relationship.","options":["Feelings","Trust","Respect","Affection"],"correct":0},
    {"text":"30. Human aspiration of continuous happiness & prosperity fulfilled by 1. Having a lot of physical facilities 2. Sensation based living 3. Understanding co-existence 4. Having feeling and thought of co-existence","options":["1 & 2","2 & 4","3 & 4","1 & 4"],"correct":2},
    {"text":"31. Feeling & thought of co-existence is expressed as","options":["Mutually fulfilling behaviour","Mutually enriching work","Participation in larger order","All of these"],"correct":3},
    {"text":"32. NOT a guideline for value education:","options":["Universal","Self-exploration","Systematic & rational study","Preaching do’s/don'ts"],"correct":3},
    {"text":"33. NOT a comprehensive human goal:","options":["Right understanding","Mastery over nature","Feeling prosperity in every family","Fearlessness in society"],"correct":1},
    {"text":"34. “Four orders with definite innateness/self-organization” deals with","options":["Understanding","Realization","Contemplation","None"],"correct":0},
    {"text":"35. “Every unit has definite participation” relates to","options":["Contemplation","Understanding","Realization","None"],"correct":0},
    {"text":"36. Basic unit of learning human interaction is","options":["Society","School","Family","Nature"],"correct":2},
    {"text":"37. Basis for deciding feelings & thoughts:","options":["Right understanding","Assumptions","Both","None"],"correct":2},
    {"text":"38. NOT naturally acceptable:","options":["Feeling of relationships","Feeling of harmony","Feeling of struggle","Feeling of co-existence"],"correct":2},
    {"text":"39. Category of a prosperous person:","options":["SVDD","SSDD","SSSS","None"],"correct":2},
    {"text":"40. Authentication is dynamic activity of","options":["Realization","Contemplation","Understanding","Comparing"],"correct":0},
    {"text":"41. Instructions from Self to Body are from activity of","options":["Selection","Contemplation","Realization","None"],"correct":0},
    {"text":"42. Dynamic activity of ‘understanding’ is","options":["Authentication","Determination","Imaging","Analyzing"],"correct":1},
    {"text":"43. Unanimity means","options":["Working together","Living with feeling of co-existence","Absence of ego","Self-motivated responsibility"],"correct":1},
    {"text":"44. Utility value means it helps in","options":["Nurturing & protecting body","Enhancing capacity of body","Both","None"],"correct":2},
    {"text":"45. Artistic value means it helps in","options":["Protecting facility","People-friendly behaviour","Ease in use","All of these"],"correct":3},
    {"text":"46. Elements of justice are","options":["Four","Eight","Three","Five"],"correct":0},
    {"text":"47. Undivided human society is outcome of","options":["Living with justice","Domination","Harmony with nature","More science"],"correct":0},
    {"text":"48. Human Development means","options":["From animal → human consciousness","Being best","Superpower nation","Earning wealth"],"correct":0},
    {"text":"49. Animal consciousness is","options":["Priority to physical facilities","Priority to relationships","Both","None"],"correct":0},
    {"text":"50. Human consciousness is","options":["Only physical priority","Priority to relationships & understanding","Competitive dominance","None"],"correct":1},
    {"text":"51. Behaviour & work are outcome of","options":["Desires","Thoughts","Expectations","All"],"correct":3},
    {"text":"52. Disrespect leads to","options":["Ego","Depression","Acrimony","All of these"],"correct":3},
    {"text":"53. ........... on intention causes problems in relationships.","options":["Trust","Belief","Doubt","None"],"correct":2},
    {"text":"54. Continuity of plant species maintained by","options":["Right value","Seed conformance","Constitution conformance","Breed conformance"],"correct":1},
    {"text":"55. Basic activities of plant order are","options":["Selection/tasting","Knowing/Assuming","Recognition/Fulfilment","Composition/Decomposition"],"correct":2},
    {"text":"56. Existence means","options":["Whatever exists","To be in harmony","Unit submerged in space","All of these"],"correct":3},
    {"text":"57. Compassion is value at level of","options":["Individual","Human-human relationship","Universal human order","Nature"],"correct":2},
    {"text":"58. Kindness (Daya) is value at level of","options":["Individual","Human-human relationship","Universal human order","Nature"],"correct":2},
    {"text":"59. Participation when one lacks ability & means is","options":["Compassion","Kindness","Benevolence","Generosity"],"correct":0},
    {"text":"60. ............... is sum of harmony within & without.","options":["Preconditioning","Definite human conduct","Indefinite conduct","Inhuman behaviour"],"correct":1},
    {"text":"61. Methods to remove unethical practices:","options":["Audits","Sting operations","Promoting awareness","All"],"correct":3},
    {"text":"62. NOT key question for planning production system:","options":["What to produce?","How much to produce?","For whom?","How to make huge profit?"],"correct":3},
    {"text":"63. Good policy initiative reflects","options":["Human welfare","Protection & right utilization","Both","None"],"correct":2},
    {"text":"64. Perseverance means","options":["Commitment with patience","Helping others understand harmony","Investing self for harmony","All"],"correct":0},
    {"text":"65. Bravity means","options":["Commitment with patience","Helping others understand harmony","Investing self for harmony","All"],"correct":1},
    {"text":"66. Generosity means","options":["Commitment with patience","Helping others understand harmony","Investing self for harmony","All"],"correct":2},
    {"text":"67. Self restraint is expressed value of","options":["Guidance","Gratitude","Trust","Love"],"correct":1},
    {"text":"68. There is .............in the 4 orders of the nature","options":["Mutual Fulfilment","Opposition","Balancing tendency","Struggle"],"correct":0},
    {"text":"69. Awakening to ‘realization’ leads to clarity of","options":["Contemplation","Understanding","Co-existence & submergence","Comparing"],"correct":2},
    {"text":"70. Awakening to ‘understanding’ leads to clarity of","options":["Contemplation","Harmony in nature","Realization","Comparing"],"correct":1},
    {"text":"71. Awakening to ‘contemplation’ leads to clarity of","options":["Relationship & participation","Understanding","Realization","Comparing"],"correct":0},
    {"text":"72. Participation in larger order is indicated by","options":["Natural characteristic","Innateness","Co-existence","Form"],"correct":0},
    {"text":"73. Self-organization is indicated by","options":["Natural characteristic","Innateness","Co-existence","Form"],"correct":1},
    {"text":"74. Submergence is indicated by","options":["Natural characteristic","Innateness","Co-existence","Form"],"correct":2},
    {"text":"75. Aspect showing size, colour, density is","options":["Property","Natural characteristic","Form","Co-existence"],"correct":2},
    {"text":"76. Aspect of plant that changes with time & space is","options":["Co-existence & innateness","Natural characteristic & innateness","Form & property","Property & co-existence"],"correct":2},
    {"text":"77. Innateness of plant is","options":["Existence + Growth","Cruelty","Nurture/Worsen","Will to live"],"correct":0},
    {"text":"78. Plant submergence indicated by","options":["Energized in co-existence","Self-organized in co-existence","Recognizes relationships","All of these"],"correct":3},
    {"text":"79. Contemplation leads to feeling of","options":["Bliss","Happiness","Satisfaction","Peace"],"correct":2},
    {"text":"80. Understanding leads to feeling of","options":["Bliss","Happiness","Satisfaction","Peace"],"correct":0},
    {"text":"81. Unguided self leads to","options":["Obsession for sensation","Obsession for indulgence","Obsession for profit","All of these"],"correct":3},
    {"text":"82. Existential Law consists of","options":["Physical Law","Behavioural Law","Societal Law","All of these"],"correct":3},
    {"text":"83. Base of unconditional relationship is","options":["Right feeling","Thought","Expectation","None"],"correct":0},
    {"text":"84. Right sequence to materialize Human Tradition:","options":["Education → Conduct → Constitution → Order","Constitution → Order → Education → Conduct","Conduct → Order → Education → Constitution","Order → Education → Constitution → Conduct"],"correct":0},
    {"text":"85. ‘Co-existence’ is ever present, ever effective, ever ...............","options":["Expensive","Expressive","Extended","Exhausted"],"correct":1},
    {"text":"86. Most effective to attain universal order:","options":["Human Order","Material Order","Pranic Order","Animal Order"],"correct":0},
    {"text":"87. Complete alignment of vision with reality is","options":["Education","Qualification","Knowledge","Happiness"],"correct":2},
    {"text":"88. Right Mindfulness means","options":["Mind full of thoughts","Continuous awareness","Remembering sequence","Great memory"],"correct":1},
    {"text":"89. Justice takes care of","options":["Physical & mental well-being","Relationships","Both","None"],"correct":1},
    {"text":"90. Education & health take care of","options":["Physical & mental well-being","Relationships","Both","None"],"correct":0}
  ]
}
  

  ];
}

// EME Quizzes (added by assistant)
function getEMEQuizzes() {
  return [
    {
      id: "eme-u1",
      subject: "EME",
      unit: 1,
      name: "Unit 1 - Thermal & Energy Basics",
      questions: [
        {"text":"1. Which of the following is not a mode of heat transfer?","options":["Conduction","Convection","Radiation","Reflection"],"correct":3},
        {"text":"2. Heat transfer by conduction occurs mainly in:","options":["Solids","Liquids","Gases","Vacuum"],"correct":0},
        {"text":"3. Which of the following is an example of natural convection?","options":["Water boiling in a kettle","Cooling of hot water in a tank","Heat exchanger with pump circulation","Heating of a metal rod"],"correct":1},
        {"text":"4. Heat transfer by radiation does not require:","options":["A medium","A temperature difference","Electromagnetic waves","Stefan-Boltzmann constant"],"correct":0},
        {"text":"5. According to the First Law of Thermodynamics:","options":["Energy can neither be created nor destroyed","Heat cannot flow from cold to hot without external aid","Entropy always increases","Efficiency of Carnot cycle is 100%"],"correct":0},
        {"text":"6. The Second Law of Thermodynamics states that:","options":["Heat flows from hot to cold spontaneously","Energy can neither be created nor destroyed","Enthalpy remains constant","Specific heat is constant"],"correct":0},
        {"text":"7. In steam formation, the latent heat of vaporization is:","options":["Heat required to raise temperature by 1°C","Heat required to change wet steam to dry steam at constant temperature and pressure","Heat released when steam cools by 1°C","Heat absorbed by solids at melting point"],"correct":1},
        {"text":"8. Which device uses steam for mechanical power generation?","options":["Steam turbine","Gas turbine","Diesel engine","Petrol engine"],"correct":0},
        {"text":"9. The main application of steam in industries is:","options":["As a cooling agent","As a cleaning agent","For power generation and heating","For food storage"],"correct":2},
        {"text":"10. Superheated steam is defined as:","options":["Steam at 100°C","Steam at a higher temperature than saturation temperature at given pressure","Steam containing water particles","Steam formed directly from ice"],"correct":1},
        {"text":"11. Which of the following is a non-renewable energy source?","options":["Solar energy","Wind energy","Coal","Biomass"],"correct":2},
        {"text":"12. Hydroelectric power plants work on the principle of:","options":["Conversion of solar energy into electrical energy","Conversion of chemical energy into electrical energy","Conversion of potential energy of water into electrical energy","Conversion of nuclear energy into electrical energy"],"correct":2},
        {"text":"13. In a thermal power plant, the fuel used is usually:","options":["Uranium","Coal, oil, or natural gas","Water","Wind"],"correct":1},
        {"text":"14. In a nuclear power plant, heat is produced by:","options":["Nuclear fusion","Nuclear fission","Combustion of coal","Conversion of solar energy"],"correct":1},
        {"text":"15. The working fluid in a thermal power plant is mainly:","options":["Air","Steam","Oil","Helium"],"correct":1},
        {"text":"16. In a hydel power plant, the penstock is used to:","options":["Store water","Carry water from reservoir to turbine","Generate electricity directly","Convert electricity into mechanical power"],"correct":1},
        {"text":"17. Which of the following is a renewable energy source?","options":["Natural gas","Petroleum","Wind energy","Coal"],"correct":2},
        {"text":"18. Solar thermal power plants generate electricity using:","options":["Direct conversion of sunlight into current","Concentrating sunlight to produce steam for turbines","Photovoltaic panels","Thermoelectric generators"],"correct":1},
        {"text":"19. Tidal power plants work on:","options":["The motion of ocean currents","The rise and fall of sea level due to gravitational pull of the moon","Ocean temperature differences","The kinetic energy of wind near coasts"],"correct":1},
        {"text":"20. The main component of a wind power plant that converts wind energy into rotational motion is:","options":["Generator","Blade (Rotor)","Transformer","Shaft"],"correct":1},
        {"text":"21. Which power plant contributes the most to greenhouse gas emissions?","options":["Nuclear power plant","Solar power plant","Thermal (coal-based) power plant","Hydel power plant"],"correct":2},
        {"text":"22. The energy conversion in a nuclear power plant is:","options":["Nuclear → Heat → Mechanical → Electrical","Heat → Nuclear → Electrical","Solar → Nuclear → Mechanical","Nuclear → Mechanical → Electrical"],"correct":0},
        {"text":"23. Which of the following is a major environmental concern with nuclear power plants?","options":["Air pollution","Radioactive waste disposal","Carbon dioxide emissions","Noise pollution"],"correct":1},
        {"text":"24. In a wind turbine, the generator converts:","options":["Heat energy into electrical energy","Mechanical energy into electrical energy","Nuclear energy into electrical energy","Solar energy into electrical energy"],"correct":1},
        {"text":"25. In tidal power generation, turbines are generally placed in:","options":["Rivers","Reservoirs","Estuaries or bays","Underground pipelines"],"correct":2}
      ]
    },
    {
      id: "eme-u2",
      subject: "EME",
      unit: 2,
      name: "Unit 2 - Turbines, Pumps & Gas Turbines",
      questions: [
        {"text":"26. Pumps are mainly used to handle:","options":["Gases","Liquids","Solids","Vapors"],"correct":1},
        {"text":"27. Compressors are generally used to handle:","options":["Liquids","Solids","Gases/Air","Vapors only"],"correct":2},
        {"text":"28. A centrifugal pump works on the principle of:","options":["Positive displacement","Forced vortex flow","Boyle’s law","Reciprocating motion"],"correct":1},
        {"text":"29. In a centrifugal pump, liquid enters at the:","options":["Impeller tip","Impeller eye (center)","Delivery pipe","Casing outlet"],"correct":1},
        {"text":"30. In a centrifugal pump, the casing (volute) is used to:","options":["Increase velocity","Convert velocity energy into pressure energy","Store liquid","Provide suction"],"correct":1},
        {"text":"31. A single-stage reciprocating compressor works on the principle of:","options":["Centrifugal force","Reciprocating motion of piston","Rotating blades","Steam expansion"],"correct":1},
        {"text":"32. In a reciprocating compressor, air intake occurs during:","options":["Compression stroke","Suction stroke","Expansion stroke","Exhaust stroke"],"correct":1},
        {"text":"33. In a single-stage reciprocating compressor, air is compressed:","options":["In two cylinders","In one cylinder only","In turbine blades","In nozzle passages"],"correct":1},
        {"text":"34. In a reciprocating compressor, compressed air is delivered through the:","options":["Suction valve","Delivery valve","Impeller","Diffuser"],"correct":1},
        {"text":"35. Flow from a centrifugal pump is generally:","options":["Pulsating","Intermittent","Continuous and steady","Oscillatory"],"correct":2},
        {"text":"36. Flow from a reciprocating compressor is generally:","options":["Continuous","Smooth","Pulsating","Constant velocity"],"correct":2},
        {"text":"37. Centrifugal pumps are best suited for:","options":["High head, low discharge","Low head, high discharge","Very high-pressure gases","Compressing liquids"],"correct":1},
        {"text":"38. Reciprocating compressors are generally used for:","options":["Low pressure, high volume of gas","Very high pressure, smaller volume of gas","Steam compression","Compressing liquids"],"correct":1},
        {"text":"39. The energy conversion in a centrifugal pump is:","options":["Pressure → Kinetic energy","Mechanical → Kinetic → Pressure energy","Thermal → Mechanical energy","Kinetic → Mechanical → Heat energy"],"correct":1},
        {"text":"40. The energy conversion in a reciprocating compressor is:","options":["Mechanical → Pressure energy (of gas)","Pressure → Kinetic energy","Heat → Mechanical → Electrical","Nuclear → Heat → Mechanical"],"correct":0},
        {"text":"41. An impulse steam turbine works on the principle of:","options":["Reaction force of steam","Impulse force of high-velocity steam jet","Compression of steam","Convection of steam"],"correct":1},
        {"text":"42. In an impulse turbine, steam pressure drop occurs in:","options":["Moving blades only","Nozzles only","Both moving and fixed blades","Casing"],"correct":1},
        {"text":"43. The De Laval turbine is a:","options":["Single-stage impulse turbine","Multi-stage impulse turbine","Reaction turbine","Gas turbine"],"correct":0},
        {"text":"44. In reaction turbines, steam expands:","options":["Only in the nozzles","Only in the moving blades","In both fixed and moving blades","In the casing only"],"correct":2},
        {"text":"45. The efficiency of reaction turbines compared to impulse turbines is generally:","options":["Lower","Higher","Equal","Cannot be compared"],"correct":1},
        {"text":"46. Which of the following uses nozzles for velocity conversion?","options":["Impulse turbine","Reaction turbine","Both impulse and reaction turbines","Gas turbine"],"correct":0},
        {"text":"47. Steam turbines convert:","options":["Heat energy → Mechanical energy","Mechanical energy → Electrical energy","Thermal energy → Electrical energy directly","Kinetic energy → Heat energy"],"correct":0},
        {"text":"48. In impulse turbines, the blades experience:","options":["Pressure force only","Reaction force only","Impulse force due to momentum change","Both impulse and reaction forces"],"correct":2},
        {"text":"49. The Pelton wheel is a:","options":["Impulse turbine","Reaction turbine","Mixed flow turbine","Axial flow turbine"],"correct":0},
        {"text":"50. Pelton turbines are suitable for:","options":["High head, low flow","Low head, high flow","Medium head, medium flow","Axial flow only"],"correct":0},
        {"text":"51. In a Pelton wheel, water jet strikes the:","options":["Runner vanes","Propeller blades","Buckets","Axial blades"],"correct":2},
        {"text":"52. The Francis turbine is a:","options":["Impulse turbine","Axial flow reaction turbine","Radial flow impulse turbine","Mixed flow reaction turbine"],"correct":3},
        {"text":"53. Francis turbines are suitable for:","options":["Very high heads","Medium heads","Very low heads","All ranges of heads"],"correct":1},
        {"text":"54. The Kaplan turbine is a:","options":["Impulse turbine","Mixed flow reaction turbine","Axial flow reaction turbine","Radial flow impulse turbine"],"correct":2},
        {"text":"55. Kaplan turbines are best suited for:","options":["High head, low discharge","Medium head, medium discharge","Low head, high discharge","High-pressure steam"],"correct":2},
        {"text":"56. The blades of Kaplan turbines are:","options":["Fixed","Adjustable (pitch controlled)","Bucket-shaped","Radial only"],"correct":1},
        {"text":"57. Which turbine has the widest application in hydropower plants?","options":["Pelton wheel","Francis turbine","Kaplan turbine","De Laval turbine"],"correct":1},
        {"text":"58. In Pelton turbines, the energy available at inlet is:","options":["Pressure energy only","Kinetic energy only","Both pressure and kinetic energy","Thermal energy"],"correct":1},
        {"text":"59. In an open cycle gas turbine, the working fluid is:","options":["Recirculated","Reused after cooling","Used once and exhausted","A liquid"],"correct":2},
        {"text":"60. In a closed cycle gas turbine, the working fluid:","options":["Is replaced every cycle","Is cooled and recirculated","Is compressed once only","Is discarded into atmosphere"],"correct":1},
        {"text":"61. The main advantage of closed cycle gas turbines is:","options":["Low efficiency","High fuel cost","Cleaner operation and higher efficiency","More exhaust losses"],"correct":2},
        {"text":"62. The working fluid in gas turbines is usually:","options":["Water","Air or gas","Steam","Oil"],"correct":1},
        {"text":"63. In open cycle gas turbines, heat addition occurs in:","options":["Heat exchanger","Boiler","Combustion chamber","Cooling tower"],"correct":2},
        {"text":"64. In closed cycle gas turbines, heat addition is through:","options":["Combustion chamber","External heat exchanger","Direct burning","Steam boiler"],"correct":1},
        {"text":"65. The main disadvantage of an open cycle gas turbine is:","options":["Low exhaust losses","High maintenance cost","High exhaust losses and lower efficiency","High capital cost"],"correct":2}
      ]
    }
    ,
    {
      id: "eme-u3",
      subject: "EME",
      unit: 3,
      name: "Unit 3 - IC Engines, Refrigeration & EV Basics",
      questions: [
        {"text":"1. The ratio of brake power to indicated power is called","options":["Indicated thermal efficiency","Relative efficiency","Mechanical efficiency","Volumetric efficiency"],"correct":2},
        {"text":"2. Which of the following medium is compressed in a diesel engine cylinder?","options":["Air alone","Air and fuel","Air and lubrication oil","Fuel alone"],"correct":0},
        {"text":"3. In a vapor compression cycle, where do we find the lowest temperature?","options":["Evaporator","Condenser","Expansion Valve","Compressor"],"correct":0},
        {"text":"4. What does a Vapor Compression refrigerator use in the form of a refrigerant?","options":["Aqua ammonia","Freon","Ammonia","Water"],"correct":1},
        {"text":"5. The function of flywheel is to,","options":["Reduce efficiency of engine","Store and release energy during work cycle","Regulate the speed","Increase weight of the engine"],"correct":1},
        {"text":"6. Electric vehicles are attracting the world of mobility due to the reason,","options":["Increased pollution by conventional vehicles","Increasing cost of fossil fuel","Easy to drive","Light weight"],"correct":0},
        {"text":"7. In a vapor compression type of refrigeration, the highest temperature during the cycle occurs after,","options":["Compression","Condensation","Evaporation","Expansion"],"correct":0},
        {"text":"8. Low specific volume of vapor is a desirable property of a refrigerant.","options":["True","False","Partially correct","Depends on cooling capacity"],"correct":0},
        {"text":"9. The expansion device in any refrigeration system is connected between","options":["Evaporator and Condensor","Evaporator and Compressor","Compressor and Condensor","Evaporator and Absorber"],"correct":0},
        {"text":"10. The refrigerant for a refrigerator should have","options":["High sensible heat","High total heat","Low latent heat","High latent heat"],"correct":3},
        {"text":"11. In a four stroke engine, the working cycle is completed in.......","options":["One revolution of the crankshaft","Two revolution of the crankshaft","Three revolution of the crankshaft","Four revolution of the crankshaft"],"correct":1},
        {"text":"12. Which of the following medium is compressed in a Diesel engine cylinder?","options":["Air alone","Fuel alone","Air and Fuel","Air and lub oil"],"correct":0},
        {"text":"13. The mean piston speed of a diesel engine running at 1500rpm. The engine has a 100mm bore and L/d ratio is 1.5.","options":["450 m/s","7.5 m/s","9.5 m/s","350 m/s"],"correct":1},
        {"text":"14. A 42.5 kW petrol engine has a mechanical efficiency of 85%. What is the frictional power of the engine?","options":["7.5 kW","9.5 kW","12 kW","50 kW"],"correct":0},
        {"text":"15. Function of a flywheel in an engine is…","options":["Restores the energy to the piston","Acts as balancing wheel","Converts reciprocating motion of piston in to rotation of crankshaft","None of above"],"correct":0},
        {"text":"16. One Tonne of refrigeration is equal to","options":["210 kJ/minute","210 MJ/minute","410 kJ/minute","420 kJ/minute"],"correct":0},
        {"text":"17. In 4 stroke I.C engine, one cycle is equal to","options":["1 revolution","2 revolutions","2 strokes","360 degrees"],"correct":1},
        {"text":"18. Which of the following is not an ideal property of a refrigerant","options":["It must have low boiling point","It must have a very low freezing point","It must be odourless","It must be toxic"],"correct":3},
        {"text":"19. Possibility of Auto ignition in Diesel engine is because of","options":["High compression ratio","Low speed","Heavy fly wheel","Low compression ratio"],"correct":0},
        {"text":"20. In an I C engine, the load on brake drum is 100kg, spring balance reading is 5kg, diameter of the brake drum is 1.5m, and diameter of the rope 10mm, then the torque on the brake drum is","options":["0.7 kNm","0.07 kNm","70 kNm","70 Nm"],"correct":0},
        {"text":"21. What is the primary function of an internal combustion engine (IC engine)?","options":["Generate electricity","Convert heat energy into mechanical work","Purify air","Extract minerals"],"correct":1},
        {"text":"22. In a petrol engine, the fuel-air mixture supplied to the engine cylinder is ignited with a","options":["Fuel pump","Fuel injector","Spark plug","None of these"],"correct":2},
        {"text":"23. In a 4-stroke diesel engine, how is ignition initiated to start the combustion process?","options":["Spark ignition","Compression ignition","Fuel injection","External ignition source"],"correct":1},
        {"text":"24. In an electric vehicle (EV), the primary source of power for propulsion is:","options":["Gasoline","Diesel","Electricity","Natural gas"],"correct":2},
        {"text":"25. What is the main differentiator between a hybrid vehicle and a fully electric vehicle?","options":["Battery capacity","Engine power","Fuel type","The presence of an internal combustion engine"],"correct":3},
        {"text":"26. Heat is absorbed by refrigerant during a refrigeration cycle in a","options":["Compressor","Condenser","Expansion valve","Evaporator"],"correct":3},
        {"text":"27. Which of the following refrigerant is the most commonly used in air conditioner?","options":["Ammonia","Methyl chloride","Freon-22","Sulphur dioxide"],"correct":2},
        {"text":"28. The lowest temperature in vapour compression cycle occurs after","options":["Compressor","Throttle valve","Evaporator","Condenser"],"correct":1}
      ]
    },
    {
      id: "eme-u4",
      subject: "EME",
      unit: 4,
      name: "Unit 4 - Gears, Welding, Drives & Workshop Practices",
      questions: [
        {"text":"29. Worm gear is used, when two shafts are at","options":["Right angles to each other","Some distance apart","Radial direction","45 cm apart"],"correct":0},
        {"text":"30. Electronic components are joined by which of the following methods?","options":["Spot Welding","Seam Welding","Soldering","Brazing"],"correct":2},
        {"text":"31. Which joint formed by the following processes is the strongest?","options":["Brazing","Soldering","Gluing","Welding"],"correct":3},
        {"text":"32. To obtain a higher torque, driven gear size should be,","options":["Smaller than driver","Larger than driver","Same as driver","Do not depend on gear size"],"correct":1},
        {"text":"33. Which of the following is a type of fusion welding?","options":["Ultrasonic welding","Carbon arc welding","Forge welding","Resistance welding"],"correct":1},
        {"text":"34. The main purpose of flux in soldering is to","options":["Keep the metal surface clean and oxide free","Reduce melting point","Ensure proper texture","Reduce temperature"],"correct":0},
        {"text":"35. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane,","options":["Spur","Double helical","Helical","Bevel"],"correct":3},
        {"text":"36. Type of oxy-acetylene flame which has highest temperature,","options":["Carburizing","Oxidizing","Neutral","Lower-neutral"],"correct":1},
        {"text":"37. Soldering is having proportionate composition of,","options":["Lead and Copper","Zinc and Tin","Tin and Lead","Zinc and Copper"],"correct":2},
        {"text":"38. The teeth on the spur gears with respect to axes of gears are","options":["Parallel","Perpendicular","Inclined","Intersecting"],"correct":0},
        {"text":"39. The rectilinear motion is converted to circular motion by","options":["Spur gear","Helical gear","Bevel gear","Rack and pinion"],"correct":3},
        {"text":"40. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane,","options":["Spur","Double","Helical","Bevel"],"correct":3},
        {"text":"41. Solder is an alloy of,","options":["Lead and Copper","Zinc and Tin","Tin and Lead","Zinc and Copper"],"correct":3},
        {"text":"42. Oxy-acetylene flame having more acetylene is called","options":["Carburizing","Oxidizing","Neutral","Lower-neutral"],"correct":0},
        {"text":"43. In crossed belt drive the driver and driven pulley always rotates in","options":["Same direction","Opposite direction","Any direction","None of above"],"correct":1},
        {"text":"44. -------------- gears are used to transmit the power between two shafts having parallel axes","options":["Spur","Rack and pinion","Worm and worm wheel","Helical"],"correct":0},
        {"text":"45. Non consumable electrode is used in","options":["MIG","TIG","Arc welding","Gas welding"],"correct":1},
        {"text":"46. Which of the following flame is used for cutting in gas welding","options":["Oxidizing flame","Carburizing flame","Neutral flame","None of the above"],"correct":0},
        {"text":"47. Which type of gear drive is characterized by parallel, co-planar shafts and has teeth that are cut straight across the gear's face?","options":["Spur gear drive","Helical gear drive","Bevel gear drive","Worm gear drive"],"correct":0},
        {"text":"48. In a simple gear train, if the driver gear has 20 teeth and the driven gear has 40 teeth, what is the velocity ratio of the gear train?","options":["0.5","2","1","40"],"correct":1},
        {"text":"49. V-belt drives are most suitable for applications requiring:","options":["High-speed transmission","High power transmission","Minimal slipping","Noise reduction"],"correct":1},
        {"text":"50. In a flat belt drive, if the center distance between the pulleys is 2 meters and the diameter of the larger pulley is 1 meter, what is the length of the belt needed for the drive?","options":["2 meters","4 meters","5 meters","6 meters"],"correct":2},
        {"text":"51. Which type of gas welding flame is typically used for cutting steel?","options":["Neutral flame","Carburizing flame","Oxidizing flame","Reducing flame"],"correct":2},
        {"text":"52. The intermediate cone is observed in","options":["Reducing flame","Neutral flame","Oxidizing flame","All the above"],"correct":0},
        {"text":"53. The melting temperature of soft solder is between","options":["150°C to 350°C","250°C to 450°C","0°C to 50°C","350°C to 550°C"],"correct":0}
      ]
    }
    ,
    {
      id: "eme-u5",
      subject: "EME",
      unit: [1,2,3,4,5],
      name: "All EME Units - Combined Questions",
      questions: [
  {
    "text": "1. The slope of the stress-strain curve in the elastic deformation region is",
    "options": ["Elastic modulus", "Plastic modulus", "Poisson’s ratio", "Bulk modulus"],
    "correct": 0
  },
  {
    "text": "2. In hydroelectric power plant",
    "options": ["Kinetic energy is transferred to potential", "Potential energy is transferred to kinetic", "Solar energy is transferred to wind energy", "Wind energy is transferred to solar energy"],
    "correct": 1
  },
  {
    "text": "3. Trapped heat inside the earth is known as",
    "options": ["Heat energy", "Kinetic energy", "Geothermal energy", "Thermal energy"],
    "correct": 2
  },
  {
    "text": "4. The heating of dry and saturated steam above saturation temperature is known as",
    "options": ["Enthalpy", "Superheating", "Super saturation", "Latent heat"],
    "correct": 1
  },
  {
    "text": "5. The function of surge tank is to",
    "options": ["Supply water at constant pressure", "Produce surge in the pipeline", "Relieve water hammer pressures in the penstock pipe", "Control the water flow through the turbine"],
    "correct": 2
  },
  {
    "text": "6. The property which permits a material to be drawn out longitudinally under tensile force is",
    "options": ["Ductility", "Elasticity", "Malleability", "Plasticity"],
    "correct": 0
  },
  {
    "text": "7. In liquids and gases, heat transmission is primarily caused by",
    "options": ["Conduction", "Radiation", "Conduction as well as convection", "Convection"],
    "correct": 3
  },
  {
    "text": "8. The form of steam which contains highest amount of energy is",
    "options": ["Wet steam", "Saturated steam", "Dry steam", "Superheated steam"],
    "correct": 3
  },
  {
    "text": "9. The part of the thermal power plant in which steam formation takes place is",
    "options": ["Cooling tower", "Pulverizer", "Boiler", "Feed pump"],
    "correct": 2
  },
  {
    "text": "10. Ability of the material to be deformed into thin sheets / plates is called as",
    "options": ["Resilience", "Elasticity", "Ductility", "Malleability"],
    "correct": 3
  },
  {
    "text": "11. The mode of heat transfer that is generally observed in liquid medium is",
    "options": ["Conduction", "Convection", "Radiation", "Both radiation conduction"],
    "correct": 1
  },
  {
    "text": "12. The boiling point of water with increase of pressure",
    "options": ["Decreases", "Increases", "Remains same", "None of above"],
    "correct": 1
  },
  {
    "text": "13. Poisson’s ratio is",
    "options": ["Lateral strain / Longitudinal strain", "Lateral stress / Longitudinal strain", "Lateral strain / Longitudinal stress", "Lateral stress / Longitudinal stress"],
    "correct": 0
  },
  {
    "text": "14. Modulus of elasticity is",
    "options": ["Direct stress to direct strain", "Shear stress to shear strain", "Lateral strain / Longitudinal stress", "Lateral stress / Longitudinal stress"],
    "correct": 0
  },
  {
    "text": "15. Surge tanks are found in",
    "options": ["Hydroelectric power plant", "Nuclear power plant", "Thermal power plant", "Solar power plants"],
    "correct": 0
  },
  {
    "text": "16. Coal is used as one of the fuel in",
    "options": ["Hydroelectric power plant", "Nuclear power plant", "Thermal power plant", "Solar power plants"],
    "correct": 2
  },
  {
    "text": "17. _______ is not a conventional source of energy",
    "options": ["Coal", "Petrol", "Flowing water", "Solar"],
    "correct": 3
  },
  {
    "text": "18. The periodic rise and fall of sea level is used to extract",
    "options": ["Sea wave energy", "Geothermal", "Oceanic thermal energy", "Tidal energy"],
    "correct": 3
  },
  {
    "text": "19. What is the primary purpose of studying the mechanical properties of materials?",
    "options": ["To understand the chemical composition", "To predict material strength", "To analyze electrical properties", "To explore magnetic behavior"],
    "correct": 1
  },
  {
    "text": "20. Which term is used to describe the internal resistance of a material to deformation?",
    "options": ["Stress", "Strain", "Elasticity", "Modulus"],
    "correct": 0
  },
  {
    "text": "21. Which mode of heat transfer occurs through movement of fluid?",
    "options": ["Conduction", "Convection", "Radiation", "Insulation"],
    "correct": 1
  },
  {
    "text": "22. What application is associated with steam formed in power plants?",
    "options": ["Cooking food", "Generating electricity", "Fueling cars", "Air conditioning"],
    "correct": 1
  },
  {
    "text": "23. Which point on the stress strain curve occurs after the proportionality limit?",
    "options": ["Upper yield point", "Lower yield point", "Elastic limit", "Ultimate point"],
    "correct": 2
  },
  {
    "text": "24. Where is the necking region?",
    "options": ["Between lower and upper yield point", "Between plastic and elastic limit", "Between ultimate point and initial point", "Between ultimate point and rupture"],
    "correct": 3
  },
  {
    "text": "25. Periodic rise and fall of sea level is used to extract",
    "options": ["Sea wave energy", "Oceanic thermal energy", "Tidal energy", "Geothermal"],
    "correct": 2
  },
  {
    "text": "26. The energy stored in the earth’s crust is called",
    "options": ["Oceanic thermal energy", "Biomass energy", "Geo-thermal energy", "Potential energy"],
    "correct": 2
  },
  {
    "text": "27. Centrifugal pumps are used to transport",
    "options": ["Pressure", "Speed", "Power", "Fluid"],
    "correct": 3
  },
  {
    "text": "28. A reciprocating compressor works on the principle of",
    "options": ["Conversion of pressure energy into kinetic energy", "Conversion of kinetic energy into pressure energy", "Centripetal action", "Generating pressure directly"],
    "correct": 1
  },
  {
    "text": "29. In an impulse steam turbine",
    "options": ["Steam expands in nozzles only", "Steam expands in fixed and moving blades", "Steam expands in moving blades only", "Pressure remains constant"],
    "correct": 0
  },
  {
    "text": "30. A pipe conveying water from dam to turbine is called",
    "options": ["Penstock", "Tailstock", "Runner", "Stator"],
    "correct": 0
  },
  {
    "text": "31. Kaplan turbine is",
    "options": ["Axial flow turbine", "Inward flow turbine", "Tangential flow turbine", "Mixed flow turbine"],
    "correct": 0
  },
  {
    "text": "32. Centrifugal pumps transport fluids by converting",
    "options": ["Kinetic energy to hydrodynamic energy", "Hydrodynamic energy to kinetic energy", "Mechanical energy to kinetic energy", "Mechanical energy to hydrodynamic energy"],
    "correct": 0
  },
  {
    "text": "33. Function of an air compressor is to",
    "options": ["Discharge high pressure water", "Suction of fuel in engines", "Pressurize air and deliver", "Compress the oil"],
    "correct": 2
  },
  {
    "text": "34. The energy of water entering the reaction turbine is",
    "options": ["Fully kinetic energy", "Fully pressure energy", "Partly pressure and partly kinetic energy", "Unpredictable"],
    "correct": 2
  },
  {
    "text": "35. An example of impulse turbine is",
    "options": ["Pelton wheel turbine", "Kaplan turbine", "Francis turbine", "Parsons turbine"],
    "correct": 0
  },
  {
    "text": "36. An example of a positive displacement pump is",
    "options": ["Centrifugal pump", "Propeller pump", "Reciprocating pump", "Hydrodynamic pump"],
    "correct": 2
  },
  {
    "text": "37. Turbine where pressure energy is converted into kinetic energy using a nozzle is",
    "options": ["Impulse turbine", "Reaction turbine", "Francis turbine", "Kaplan turbine"],
    "correct": 0
  },
  {
    "text": "38. Kaplan turbine is a",
    "options": ["Axial flow reaction turbine", "Axial flow impulse turbine", "Radial flow impulse turbine", "Mixed flow impulse turbine"],
    "correct": 0
  },
  {
    "text": "39. Pelton turbine is suitable for",
    "options": ["High head and low discharge", "High head and high discharge", "Low head and high discharge", "Low head and low discharge"],
    "correct": 0
  },
  {
    "text": "40. Pump is a device which",
    "options": ["Converts mechanical energy into hydraulic", "Converts electrical energy into hydraulic", "Converts hydraulic energy into mechanical", "Converts hydraulic energy into electrical"],
    "correct": 0
  },
  {
    "text": "41. Function of nozzle in impulse steam turbine",
    "options": ["Reduce steam pressure and increase velocity", "Reduce steam velocity and increase pressure", "Compress the steam", "To maintain constant steam pressure"],
    "correct": 0
  },
  {
    "text": "42. Device which delivers pressurized or high velocity fluid is required.",
    "options": ["Turbines", "IC engines", "Compressor", "Pumps"],
    "correct": 3
  },
  {
    "text": "43. Prime mover in which the heat energy of the steam is transformed into mechanical energy",
    "options": ["Steam turbine", "IC engine", "Gas turbine", "Water turbine"],
    "correct": 0
  },
  {
    "text": "44. The output of the nozzle is",
    "options": ["Low pressure and high velocity steam", "Low pressure and low velocity steam", "High pressure and high velocity steam", "Very high pressure and high velocity steam"],
    "correct": 3
  },
  {
    "text": "45. In reaction steam turbine, pressure",
    "options": ["Decreases over all the blades", "Decreases over moving blades", "Decreases over fixed blades", "Increases over all the blades"],
    "correct": 0
  },
  {
    "text": "46. Which device is primarily designed to increase the pressure of a fluid in a hydraulic system?",
    "options": ["Pump", "Compressor", "Turbine", "Heat exchanger"],
    "correct": 0
  },
  {
    "text": "47. What is the primary working principle of a centrifugal pump?",
    "options": ["Positive displacement", "Reciprocating motion", "Imparting velocity to the fluid", "Rotational motion"],
    "correct": 2
  },
  {
    "text": "48. De Laval turbine is an example of which type of steam turbines?",
    "options": ["Impulse turbines", "Reaction turbines", "Water turbines", "Gas turbines"],
    "correct": 0
  },
  {
    "text": "49. Which type of water turbine operates with a high head of water and directs the water onto buckets to generate power?",
    "options": ["Pelton wheel", "Kaplan turbine", "Francis turbine", "Impulse turbine"],
    "correct": 0
  },
  {
    "text": "50. In a gas turbine, which type of cycle is used where air is compressed and mixed with fuel before ignition?",
    "options": ["Open cycle", "Closed cycle", "Rankine cycle", "Otto cycle"],
    "correct": 0
  },
  {
    "text": "51. The foot valve in centrifugal pump is for",
    "options": ["Blocking the impurities", "Priming", "To increase the temperature", "To increase pressure"],
    "correct": 1
  },
  {
    "text": "52. Prime mover in which the heat energy of the steam is transformed into mechanical energy",
    "options": ["Water turbine", "IC engine", "Gas turbine", "Steam turbine"],
    "correct": 3
  },
  {
    "text": "53. The ratio of brake power to indicated power is called",
    "options": ["Indicated thermal efficiency", "Relative efficiency", "Mechanical efficiency", "Volumetric efficiency"],
    "correct": 2
  },
  {
    "text": "54. Which of the following medium is compressed in a diesel engine cylinder?",
    "options": ["Air alone", "Air and fuel", "Air and lubrication oil", "Fuel alone"],
    "correct": 0
  },
  {
    "text": "55. In a vapor compression cycle, where do we find the lowest temperature?",
    "options": ["Evaporator", "Condenser", "Expansion valve", "Compressor"],
    "correct": 0
  },
  {
    "text": "56. What does a Vapor Compression refrigerator use in the form of a refrigerant?",
    "options": ["Aqua ammonia", "Freon", "Ammonia", "Water"],
    "correct": 1
  },
  {
    "text": "57. The function of flywheel is to",
    "options": ["Reduce efficiency of engine", "Store and release energy during work cycle", "Regulate the speed", "Increase weight of the engine"],
    "correct": 1
  },
  {
    "text": "58. Electric vehicles are attracting the world of mobility due to the reason",
    "options": ["Increased pollution by conventional vehicles", "Increasing cost of fossil fuel", "Easy to drive", "Light weight"],
    "correct": 0
  },
  {
    "text": "59. In a vapor compression type of refrigeration, the highest temperature during the cycle occurs after",
    "options": ["Compression", "Condensation", "Evaporation", "Expansion"],
    "correct": 0
  },
  {
    "text": "60. Low specific volume of vapor is a desirable property of a refrigerant.",
    "options": ["True", "False", "Partially correct", "Depends on cooling capacity"],
    "correct": 0
  },
  {
    "text": "61. Electric vehicles are attracting the world of mobility due to the reason",
    "options": ["Increased pollution by conventional vehicles", "Increasing cost of fossil fuel", "Easy to drive", "Light weight"],
    "correct": 0
  },
  {
    "text": "62. The expansion device in any refrigeration system is connected between",
    "options": ["Evaporator and Condenser", "Evaporator and Compressor", "Compressor and Condenser", "Evaporator and Absorber"],
    "correct": 0
  },
  {
    "text": "63. The refrigerant for a refrigerator should have",
    "options": ["High sensible heat", "High total heat", "Low latent heat", "High latent heat"],
    "correct": 3
  },
  {
    "text": "64. How does a room air conditioner remove heat from the indoor air?",
    "options": ["By heating the air", "By compressing the air", "By evaporating a refrigerant", "By blowing cool outdoor air into the room"],
    "correct": 2
  },
  {
    "text": "65. In a four stroke engine, the working cycle is completed in",
    "options": ["One revolution of the crankshaft", "Two revolutions of the crankshaft", "Three revolutions of the crankshaft", "Four revolutions of the crankshaft"],
    "correct": 1
  },
  {
    "text": "66. Which of the following medium is compressed in a Diesel engine cylinder?",
    "options": ["Air alone", "Fuel alone", "Air and Fuel", "Air and lub oil"],
    "correct": 0
  },
{
  "text": "67. The mean piston speed of a diesel engine running at 1500 rpm is? The engine has a 100mm bore and L/d ratio is 1.5.",
  "options": ["450 m/s", "7.5 m/s", "9.5 m/s", "350 m/s"],
    "correct": 1
  },
  {
    "text": "68. A 42.5 kW petrol engine has a mechanical efficiency of 85%. What is the frictional power?",
    "options": ["7.5 kW", "9.5 kW", "12 kW", "50 kW"],
    "correct": 0
  },
  {
    "text": "69. Function of a flywheel in an engine is",
    "options": ["Restores the energy to the piston", "Acts as balancing wheel", "Converts reciprocating motion to rotation of crankshaft", "None of above"],
    "correct": 0
  },
  {
    "text": "70. One Tonne of refrigeration is equal to",
    "options": ["210 kJ/minute", "210 MJ/minute", "410 kJ/minute", "420 kJ/minute"],
    "correct": 0
  },
  {
    "text": "71. In 4 stroke I.C engine, one cycle is equal to",
    "options": ["1 revolution", "2 revolutions", "2 strokes", "360 degrees"],
    "correct": 1
  },
  {
    "text": "72. Which of the following is not an ideal property of a refrigerant?",
    "options": ["Low boiling point", "Very low freezing point", "Odourless", "Toxic"],
    "correct": 3
  },
  {
    "text": "73. Possibility of auto ignition in diesel engine is because of",
    "options": ["High compression ratio", "Low speed", "Heavy fly wheel", "Low compression ratio"],
    "correct": 0
  },
  {
    "text": "74. In an I C engine, the load on brake drum is 100kg, spring balance reading is 5kg, diameter of the brake drum is 1.5m, and diameter of the rope 10mm, then the torque on the brake drum is",
    "options": ["0.7 kNm", "0.07 kNm", "70 kNm", "70 Nm"],
    "correct": 0
  },
  {
    "text": "75. What is the primary function of an internal combustion engine?",
    "options": ["Generate electricity", "Convert heat energy into mechanical work", "Purify air", "Extract minerals"],
    "correct": 1
  },
  {
    "text": "76. In a petrol engine, ignition is initiated by",
    "options": ["Fuel pump", "Fuel injector", "Spark plug", "None of these"],
    "correct": 2
  },
  {
    "text": "77. In a 4-stroke diesel engine, how is ignition initiated?",
    "options": ["Spark ignition", "Compression ignition", "Fuel injection", "External ignition source"],
    "correct": 1
  },
  {
    "text": "78. In an electric vehicle (EV), the primary source of power is",
    "options": ["Gasoline", "Diesel", "Electricity", "Natural gas"],
    "correct": 2
  },
  {
    "text": "79. Main differentiator between hybrid and fully electric vehicle is",
    "options": ["Battery capacity", "Engine power", "Fuel type", "Presence of IC engine"],
    "correct": 3
  },
  {
    "text": "80. Heat is absorbed by refrigerant during refrigeration in",
    "options": ["Compressor", "Condenser", "Expansion valve", "Evaporator"],
    "correct": 3
  },
  {
    "text": "81. Most commonly used refrigerant in air conditioner is",
    "options": ["Ammonia", "Methyl chloride", "Freon-22", "Sulphur dioxide"],
    "correct": 2
  },
  {
    "text": "82. The lowest temperature in vapour compression cycle occurs in",
    "options": ["Compressor", "Throttle valve", "Evaporator", "Condenser"],
    "correct": 1
  },
  {
    "text": "83. Worm gear is used, when two shafts are at",
    "options": ["Right angles to each other", "Some distance apart", "Radial direction", "45 cm apart"],
    "correct": 0
  },
  {
    "text": "84. Helical gear is used for transmitting the power between two",
    "options": ["Parallel shafts", "Inclined shafts", "Shafts located at long distance", "Shafts at 90°"],
    "correct": 0
  },
  {
    "text": "85. Electronic components are joined by which of the following methods?",
    "options": ["Spot Welding", "Seam Welding", "Soldering", "Brazing"],
    "correct": 2
  },
  {
    "text": "86. Which joint formed by the following processes is the strongest?",
    "options": ["Brazing", "Soldering", "Gluing", "Welding"],
    "correct": 3
  },
  {
    "text": "87. The difference between the space width and tooth thickness along the pitch circle is",
    "options": ["Backlash", "Fillet", "Face width", "Flank"],
    "correct": 0
  },
  {
    "text": "88. To obtain a higher torque, driven gear size should be",
    "options": ["Smaller than driver", "Larger than driver", "Same as driver", "Do not depend on gear size"],
    "correct": 1
  },
  {
    "text": "89. Which of the following is a type of fusion welding",
    "options": ["Ultrasonic welding", "Carbon arc welding", "Forge welding", "Resistance welding"],
    "correct": 1
  },
  {
    "text": "90. The main purpose of flux in soldering is to",
    "options": ["Keep the metal surface clean and oxide free", "Reduce melting point", "Ensure proper texture", "Reduce temperature"],
    "correct": 0
  },
  {
    "text": "91. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane",
    "options": ["Spur", "Double helical", "Helical", "Bevel"],
    "correct": 3
  },
  {
    "text": "92. To obtain a higher torque, driven gear size should be",
    "options": ["Smaller than driver", "Larger than driver", "Same as driver", "Do not depend on gear size"],
    "correct": 1
  },
  {
    "text": "93. Type of oxy-acetylene flame which has highest temperature",
    "options": ["Carburizing", "Oxidizing", "Neutral", "Lower-neutral"],
    "correct": 1
  },
  {
    "text": "94. Soldering is having proportionate composition of",
    "options": ["Lead and Copper", "Zinc and Tin", "Tin and Lead", "Zinc and Copper"],
    "correct": 2
  },
  {
    "text": "95. The teeth on the spur gears with respect to axes of gears are",
    "options": ["Parallel", "Perpendicular", "Inclined", "Intersecting"],
    "correct": 0
  },
  {
    "text": "96. The rectilinear motion is converted to circular motion by",
    "options": ["Spur gear", "Helical gear", "Bevel gear", "Rack and pinion"],
    "correct": 3
  },
  {
    "text": "97. The gear type used for power transmission when the axes of the shafts are perpendicular to each other and are in same plane",
    "options": ["Spur", "Double", "Helical", "Bevel"],
    "correct": 3
  },
  {
    "text": "98. Solder is an alloy of",
    "options": ["Lead and Copper", "Zinc and Tin", "Tin and Lead", "Zinc and Copper"],
    "correct": 2
  },
  {
    "text": "99. Oxy-acetylene flame having more acetylene is called",
    "options": ["Carburizing", "Oxidizing", "Neutral", "Lower-neutral"],
    "correct": 0
  },
  {
    "text": "100. In cross belt drive the driver and driven pulley always rotates in",
    "options": ["Same direction", "Opposite direction", "Any direction", "None of above"],
    "correct": 1
  },
  {
    "text": "101. Gears are used to transmit the power between two shafts having parallel axes",
    "options": ["Spur", "Rack and pinion", "Worm and worm wheel", "Helical"],
    "correct": 0
  },
  {
    "text": "102. In a belt drive system, when the speed of the belt increases",
    "options": ["Coefficient of friction increases", "Coefficient of friction decreases", "Power transmitted increases", "Power transmitted decreases"],
    "correct": 2
  },
  {
    "text": "103. Non consumable electrode is used in",
    "options": ["MIG", "TIG", "Arc welding", "Gas welding"],
    "correct": 1
  },
  {
    "text": "104. Which of the following flame is used for cutting in gas welding",
    "options": ["Oxidizing flame", "Carburizing flame", "Neutral flame", "None of the above"],
    "correct": 0
  },
  {
    "text": "105. Which type of gear drive is characterized by parallel, co-planar shafts and straight teeth?",
    "options": ["Spur gear drive", "Helical gear drive", "Bevel gear drive", "Worm gear drive"],
    "correct": 0
  },
  {
    "text": "106. In a simple gear train, if the driver gear has 20 teeth and the driven gear has 40 teeth, what is the velocity ratio?",
    "options": ["0.5", "2", "1", "40"],
    "correct": 1
  },
  {
    "text": "107. V-belt drives are most suitable for applications requiring",
    "options": ["High-speed transmission", "High power transmission", "Minimal slipping", "Noise reduction"],
    "correct": 1
  },
  {
    "text": "In a flat belt drive, if the center distance between the pulleys is 2 meters and the diameter of the larger pulley is 1 meter, what is the length of the belt needed for the drive?",
    "options": ["2 meters", "4 meters", "5 meters", "6 meters"],
    "correct": 2
  },
  {
    "text": "109. Which type of gas welding flame is typically used for cutting steel?",
    "options": ["Neutral flame", "Carburizing flame", "Oxidizing flame", "Reducing flame"],
    "correct": 2
  },
  {
    "text": "110. The intermediate cone is observed in",
    "options": ["Reducing flame", "Neutral flame", "Oxidizing flame", "All the above"],
    "correct": 0
  },
  {
    "text": "111. The melting temperature of soft solder is between",
    "options": ["150˚C to 350˚C", "250˚C to 450˚C", "0˚C to 50˚C", "350˚C to 550˚C"],
    "correct": 0
  },
  {
    "text": "112. Which of the following operation does NOT use a rotating tool?",
    "options": ["Reaming", "Counter-Boring", "Facing", "End milling"],
    "correct": 2
  },
  {
    "text": "113. On drilling machine, which process is known as reaming?",
    "options": [
      "Enlargement of existing hole",
      "Hole made by removal of metal along the hole circumference",
      "Smoothly finishing and accurately sizing a drilled hole",
      "Reducing the diameter of drilled hole by adding material inside"
    ],
    "correct": 2
  },
  {
    "text": "114. Structures such as gear, linkages, and belts fall under which type of components in a mechatronics system?",
    "options": ["Electrical component", "Electronic component", "Computer control system", "Mechanical components"],
    "correct": 3
  },
  {
    "text": "115. Which one of the following engineering deals with controlling and intelligence of robots?",
    "options": ["Electrical", "Mechanical", "Computer", "Architecture"],
    "correct": 2
  },
  {
    "text": "116. The operation performed on a lathe that generates serrated surfaces is called",
    "options": ["Facing", "Thread cutting", "Knurling", "Plain turning"],
    "correct": 2
  },
  {
    "text": "117. The process of increasing the size of an already drilled hole is called",
    "options": ["Boring", "Reaming", "Counter sinking", "Facing"],
    "correct": 0
  },
  {
    "text": "118. Soft automation is also called",
    "options": ["Fixed automation", "Integrated automation", "Flexible automation", "Programmable automation"],
    "correct": 3
  },
  {
    "text": "119. The robot designed with polar configuration has",
    "options": [
      "Three linear movements",
      "Three rotational movements",
      "Two rotational and one linear movement",
      "Two linear and one rotational movement"
    ],
    "correct": 2
  },
  {
    "text": "120. A lathe operation in which the bar diameter is reduced uniformly along its length",
    "options": ["Facing", "Parting off", "Knurling", "Plain turning"],
    "correct": 3
  },
  {
    "text": "121. Boring is an operation in which the drilled hole diameter is",
    "options": ["Enlarged", "Reduced", "Finished", "Texturized"],
    "correct": 0
  },
  {
    "text": "122. Fixed automation system is suitable for a production line in which",
    "options": [
      "Only one variety of product produced",
      "Multiple variety of products produced",
      "Limited varieties of product produced",
      "Product varieties slightly differ from each other"
    ],
    "correct": 0
  },
  {
    "text": "123. Cartesian configuration of robot anatomy has",
    "options": [
      "Only spherical movements",
      "Both circular and linear",
      "Only linear movements",
      "Both special and linear"
    ],
    "correct": 2
  },
  {
    "text": "124. A lathe operation in which the bar length is reduced",
    "options": ["Facing", "Knurling", "Plain turning", "Taper turning"],
    "correct": 0
  },
  {
    "text": "125. Cartesian configuration of robot anatomy has",
    "options": [
      "Only spherical movements",
      "Both circular and linear",
      "Only linear movements",
      "Both special and linear"
    ],
    "correct": 2
  },
  {
    "text": "126. Conical enlargement of drilled hole is called",
    "options": ["Counter sinking", "Counter boring", "Boring", "Reaming"],
    "correct": 0
  },
  {
    "text": "127. Which of the following fixed automation is suitable?",
    "options": [
      "Only one variety of product produced",
      "Multiple variety of products produced",
      "Limited varieties of product produced",
      "Product varieties slightly differ from each other"
    ],
    "correct": 0
  },
  {
    "text": "128. Which of the following automation has high production rate?",
    "options": ["Flexible automation", "Programmable automation", "Fixed automation", "All the above"],
    "correct": 2
  },
  {
    "text": "129. The basic components of robot are",
    "options": [
      "The mechanical linkage",
      "User interface and power conversion unit",
      "Sensors and controllers",
      "All the above"
    ],
    "correct": 3
  },
  {
    "text": "130. The number of movable joints in the base, the arm, and the end effectors of the robot determines",
    "options": ["Degrees of freedom", "Payload capacity", "Operational limits", "Flexibility"],
    "correct": 0
  },
  {
    "text": "131. Producing conical surface on cylindrical work piece is called",
    "options": ["Taper turning", "Tapping", "Thread cutting", "Reaming"],
    "correct": 0
  },
  {
    "text": "132. What is the primary principle of working for a center lathe?",
    "options": [
      "Rotary drilling",
      "Turning workpieces on an axis",
      "Grinding using a grinding wheel",
      "Milling with rotary cutters"
    ],
    "correct": 1
  },
  {
    "text": "133. Which lathe operation involves removing material from the end of a workpiece to make it flat and perpendicular to the axis?",
    "options": ["Turning", "Facing", "Knurling", "Thread cutting"],
    "correct": 1
  },
  {
    "text": "134. To create a tapered workpiece on a lathe, what part of the lathe is adjusted?",
    "options": ["Chuck", "Tailstock", "Compound rest", "Cross-slide"],
    "correct": 2
  },
  {
    "text": "135. What is the primary meaning of mechatronics?",
    "options": [
      "The study of mechanical systems only",
      "The integration of mechanical engineering with electronics and computer control",
      "A branch of software engineering",
      "The design of electronic circuits"
    ],
    "correct": 1
  },
  {
    "text": "136. Which part of a robot is responsible for end-effector tasks and tool manipulation?",
    "options": ["Controller", "Manipulator", "Sensor", "Actuator"],
    "correct": 1
  },
  {
    "text": "137. How are robots typically classified based on their configuration?",
    "options": [
      "Based on their payload capacity",
      "Based on their speed",
      "Based on their size",
      "Based on their number of joints and axes"
    ],
    "correct": 3
  }
]

    }
  ];
}

// Biology Quizzes
function getBiologyQuizzes() {
  return [
    {
  id: "bio-u1",
  subject: "Biology",
  unit: 1,
  name: "Unit 1 – Biology for Engineers",
  questions: [
    {"text":"The nose of the redesigned Shinkanzen bullet train is inspired by?","options":["Owl Peak","Herons peak","Crane peak","Kingfisher beak"],"correct":3},
    {"text":"Passive cooling in sky scrapers is inspired by?","options":["Ant Mounts","Earthwork Mounds","Termite Mounds","Spiro Mounds"],"correct":2},
    {"text":"Belt movement of military tanks was inspired by?","options":["Ant Movement","Butterfly Movement","Termite Movement","Caterpillar Movement"],"correct":3},
    {"text":"Retinal prosthetic developed by scientists is approved by?","options":["CPCB","USFDA","SPCB","USEPA"],"correct":1},
    {"text":"The gene from ____________ was used to develop genetically modified corn?","options":["Bacillus subtilis","Bacillus Anthrasis","Bacillus cereus","Bacillus thuringiensis"],"correct":3},
    {"text":"Protein produced by Bacillus thuringiensis which has insecticide property is?","options":["Try Protein","Cry Protein","Res Protein","Taf Protein"],"correct":1},
    {"text":"Biofertilizers have the potential to?","options":["Destimulate plant growth","Replace chemical nitrogen and phosphorus","Reduce soil fertility","Reduce crop yield"],"correct":1},
    {"text":"In the case of self healing concrete the microstructure analysis can be done by?","options":["FTIR","XPS","SEM","XRD"],"correct":2},
    {"text":"_______ is a pollution control technique using a bioreactor containing living material to capture and biologically degrade pollutants?","options":["Biomimetics","Bioleaching","Biofiltration","Bioaugmentation"],"correct":2},
    {"text":"A nanoparticle is a small particle that ranges between?","options":["1 to 100 mm","1- 10 µm","1 to 100 nm","1-1000 nm"],"correct":2},
    {"text":"The tensile strength of carbon nanotubes is approximately ____________ times greater than that of steel of the same diameter.","options":["50","100","10","25"],"correct":1},
    {"text":"Who first used the term nanotechnology and when?","options":["Erix Dexler, 1986","Richard Feyman, 1959","Nario Taniguchi, 1974","Alexander Flemming, 1940"],"correct":2},
    {"text":"The width of carbon nanotube?","options":["4.5-6.5 nm","0.5-2.5nm","2.5-4.5nm","0.1-0.5nm"],"correct":1},
    {"text":"If 10 hydrogen atoms are laid side by side the length of this chain would be?","options":["10nm","20nm","2nm","7 nm"],"correct":3},
    {"text":"Human hair is ____________ nm in size?","options":["500- 1000","500000-1000000","50-100","50000- 100000"],"correct":3},
    {"text":"The prefix nano comes from ____________ word nanaos which means dwarf?","options":["Spanish","Latin","French","Greek"],"correct":3},
    {"text":"Why is there a need to switch to organic farming?","options":["Increasing environmental pollution","Increasing road accidents","Increasing population","Increasing poverty"],"correct":0},
    {"text":"Early detection of cancer can be achieved by?","options":["AI","CCD","BBD","MRIS"],"correct":0},

    {"text":"Prokaryotic cell size ranges from ____________ in diameter?","options":["0.1 to 50 μm","0.1 to 5.0 μm","10 to 50 μm","2 to 10μm"],"correct":1},
    {"text":"_____________ do not have a true nucleus and membrane-bound organelles?","options":["Prokaryotic cells","Plant cells","Eukaryotic cells","Animal cells"],"correct":0},
    {"text":"Mitochondria, Golgi bodies, chloroplast, and lysosomes are absent in?","options":["Prokaryotic cells","Plant cells","Eukaryotic cells","Animal cells"],"correct":0},
    {"text":"____________ protein is the important constituents of eukaryotic chromosomes?","options":["Cistone","Histone","Heme","Diasstone"],"correct":1},
    {"text":"The asexually mode of division in prokaryotes is by?","options":["Conjugation","Binary fission","Ligation","Mitosis"],"correct":1},
    {"text":"The sexual mode of reproduction in prokaryotes is by?","options":["Binary fission","Conjugation","Ligation","Mitosis"],"correct":1},
    {"text":"The outer protective covering found in the bacterial cells which helps in attachment is?","options":["Cell wall","Cytoplasm","Cell membrane","Capsule"],"correct":3},
    {"text":"____________ are involved in protein synthesis?","options":["Vacuoles","Mitochondria","Ribosomes","Lysosomes"],"correct":2},
    {"text":"____________ are hair-like outgrowths that attach to the surface of other bacterial cells?","options":["Flagella","Cilia","Pili","Capsule"],"correct":2},
    {"text":"____________ can be used to observe virus?","options":["Naked eye","Fluorescent microscope","Electron Microscope","Light Microscope"],"correct":2},
    {"text":"____________ possess extrachromosomal DNA known as plasmids?","options":["Bacteria","Plant cell","Fungi","Yeast"],"correct":0},
    {"text":"Cell wall of bacterial cell is composed of?","options":["Chitin","Protein","Peptidoglycan","Cellulose"],"correct":2},
    {"text":"Chitin is the structural component present in ____________ cell wall?","options":["Virus","Fungal","Bacterial","Cynobacterial"],"correct":1},
    {"text":"Gram Positive bacteria have thick layer of?","options":["Peptidoglycan","Mannose","Chitin","Teichoic Acid"],"correct":0},
    {"text":"Gram negative organisms are very _____________ to antibiotics?","options":["Vulnerable","Receptive","Resistant","Susceptible"],"correct":2},
    {"text":"____________ content is very low in gram positive bacteria?","options":["Fat","Protein","Carbohydrate","Lipid"],"correct":3},
    {"text":"Cell wall thickness of gram positive organism is?","options":["200- 800 nm","2- 8 nm","150- 300nm","20- 80 nm"],"correct":3},
    {"text":"When gram positive bacteria is stained by gram staining technique and visualized under the microscope it looks?","options":["Red","Brown","Purple","Pink"],"correct":2},
    {"text":"____________ needs to enter a living thing to perform its only function, which is to replicate?","options":["Virus","Yeast","Bacteria","Fungi"],"correct":0},
    {"text":"____________ hijacks a person's cellular machinery to produce clones of itself?","options":["Virus","Fungi","Bacteria","Yeast"],"correct":0},
    {"text":"Which of the following is not a typical shape of virus?","options":["Polyhedral","Trapezoid","Helical","Spherical"],"correct":1},
    {"text":"____________ is commonly known as black bread mold?","options":["Rhizopus stolonifer","Candida albicans","Aspergillus niger","Rhizopus mucoraceae"],"correct":0},
    {"text":"Which of the following is not an edible mushroom?","options":["Amanita Mushrooms","Morel Mushrooms","Oyster Mushrooms","Portobello Mushrooms"],"correct":0},

    {"text":"The Greek word \"Eu\" means?","options":["round","well","large","embryo"],"correct":1},
    {"text":"Which of the following is a eukaryotic cell?","options":["virus","None of these","bacteria","protozoan"],"correct":3},
    {"text":"Which of the following is not a eukaryotic cell?","options":["protozoan","animal","bacteria","fungi"],"correct":2},
    {"text":"Which of the following is not a characteristic of eukaryotic cell?","options":["circular DNA","membrane bound organelles","cytoskeleton","membrane enclosed nucleus"],"correct":0},
    {"text":"The cell wall is present in?","options":["only plant cells","only animal cells","plant and animal cells","protozoans"],"correct":0},
    {"text":"The following is not a function of the cell wall?","options":["provides shape to cell","cell to cell interaction","helps in water transport","protection against injury"],"correct":2},
    {"text":"Cell membrane is also called as?","options":["Plasma membrane","Cell wall","Plasmalemma","nuclear membrane"],"correct":0},
    {"text":"Cell membrane is made up of?","options":["glycolipid layer","phospholipid trilayer","phospholipid bilayer","phospholipid layer"],"correct":2},
    {"text":"____________ positions the organelles in a cell?","options":["Cell wall","Cytoplasm","Cytoskeleton","Cell membrane"],"correct":2},
    {"text":"____________ is the center of nucleus?","options":["Chromatin","Nucleolus","Nucleoplasm","Nuclear Membrane"],"correct":1},
    {"text":"The function of ribosomes is?","options":["chromatin synthesis","protein synthesis","enzyme synthesis","endoplasmic reticulum synthesis"],"correct":1},
    {"text":"Ribosome is attached to?","options":["mitochondria","golgi complex","lysozome","Endoplasmic reticulum"],"correct":3},
    {"text":"The consistency of cytoplasm is?","options":["liquid","semisolid","solid","gaseous"],"correct":1},
    {"text":"Which of the following is not a function of cytoskeleton?","options":["cell movement","positions organelles","cell shape","Transport of ions"],"correct":3},
    {"text":"In eukaryotic cells DNA is?","options":["flat","irregular","linear","circular"],"correct":2},
    {"text":"The function of the nucleolus is to produce?","options":["proteins","energy","ribosomes","enzymes"],"correct":2},
    {"text":"Ribosome is found attached to ____________ and ______________?","options":["ER, mitochondria","nucleus, ER","nucleus, mitochondria","nucleolus, mitochondria"],"correct":1},
    {"text":"The function of ribosomes is?","options":["protein synthesis","DNA synthesis","energy synthesis","enzyme synthesis"],"correct":0},
    {"text":"The synthesis of cholesterol is done by?","options":["smooth ER","centromere","Golgi complex","Rough ER"],"correct":0},
    {"text":"The molecule that functions as energy for cells is?","options":["Adenosine Di Phosphate","Adenosine Mono Phosphate","Adenosine Tri Phosphate","Adenosine Phosphate"],"correct":2},
    {"text":"The matrix of the mitochondria in animal cells contains DNA and?","options":["ribosomes","centrioles","Endoplasmic Reticulum","vacuoles"],"correct":0},
    {"text":"The Golgi complex releases ____________ for package and transport of proteins?","options":["ribosomes","vacuoles","vesicles","centrioles"],"correct":2},
    {"text":"____________ are called as suicide bags of the cells?","options":["lysosomes","vacuoles","centrioles","centromeres"],"correct":0},
    {"text":"The cytoskeletal components are synthesized by ____________ in the animal cell?","options":["vesicles","ribosomes","centromere","vacuoles"],"correct":2},
    {"text":"The membrane around the vacuole is called as?","options":["chloroplast","tonoplast","centroplast","leucoplast"],"correct":1},
    {"text":"The shape of plant cells is?","options":["rectangular","circular","flat","irregular"],"correct":0},

    {"text":"Which of the following is not a biomolecule?","options":["Calcium sulphate","Lipids","Carbohydrates","Nucleic Acids"],"correct":0},
    {"text":"Lipid is comprised on fatty acids and?","options":["Glycerol","Hydrocarbon","Alcohol","Butanol"],"correct":0},
    {"text":"Palmitic acid is designated as?","options":["C20","C16","C14","C18"],"correct":1},
    {"text":"Fatty acids with no double bonds are?","options":["Unsaturated","Cisaturated","Saturated","Transaturated"],"correct":2},
    {"text":"Which of the following is not a type of lipids?","options":["Derived lipids","Saturated lipids","Simple lipids","Complex lipids"],"correct":1},
    {"text":"Which is a type of Derived lipids?","options":["Steroids","Glycolipids","Phospholipids","Waxes"],"correct":0},
    {"text":"Phospholipids contain fatty acids, glycerol and a?","options":["phosphoric acid","none of these","phosphate group","phosphorous atom"],"correct":2},
    {"text":"Glycolipids contain fatty acids, glycerol and?","options":["carbohydrates","fructose","sucrose","glucose"],"correct":0},
    {"text":"Terpenes are components of essential oils secreted by?","options":["insects","animal cells","fungi","plant cells"],"correct":3},
    {"text":"The component of cell membrane is?","options":["sphingolipid","lipoproteins","phospholipid","glycolipid"],"correct":2},
    {"text":"____________ is present in the myelin sheath of nerve fibres?","options":["sphingolipid","lipoproteins","glycolipid","phospholipid"],"correct":0},
    {"text":"The general formula for carbohydrates is?","options":["Cn+1(H2O)n","Cn(H2O)n","Cn(H2nO)n","Cn+1(H2nO)n2"],"correct":1},
    {"text":"Which of the following is not a type of complex carbohydrate?","options":["monosaccharide","polysaccharide","oligosaccharide","disaccharide"],"correct":0},
    {"text":"Based on ____________, carbohydrates are classified into aldoses and ketoses?","options":["number of saccharides","double bonds","functional group","no of carbon atoms"],"correct":2},
    {"text":"Ribose is an example for?","options":["pentose","hexose","triose","heptose"],"correct":0},
    {"text":"Starch is a?","options":["polysaccharide","monosaccharide","oligosaccharide","disaccharide"],"correct":0},
    {"text":"____________ sugar present in legumes etc causes flatulence?","options":["raffinose","starch","cellulose","glycogen"],"correct":0},
    {"text":"There are ____________ amino acids divided into ____________ groups?","options":["20, 7","20, 8","25, 7","25, 8"],"correct":0},
    {"text":"Amino acids are joined by ____________ bonds?","options":["peptide bond","hydroxyl bond","phosphodiester bond","amine bond"],"correct":0},
    {"text":"Which of the following is an acidic amino acid?","options":["glutamine","alanine","leucine","glycine"],"correct":0},
    {"text":"Pleated sheet and alpha helix are types of ____________ structures of proteins?","options":["secondary","quaternary","tertiary","primary"],"correct":0},
    {"text":"In an alpha helix there exists ____________ amino acids per turn?","options":["4","3","3.6","3.8"],"correct":2},
    {"text":"Beta pleated sheets are joined on their sides by ____________ bonds?","options":["hydroxyl","hydrogen","amine","peptide"],"correct":1},
    {"text":"____________ strengthens bones and skin?","options":["Collagen","myosin","actin","Raffinose"],"correct":0},
    {"text":"Actin and myosin are the proteins involved in?","options":["muscle contraction","bone strengthening","immune development","blood circulation"],"correct":0},
    {"text":"Antibodies are?","options":["proteins","carbohydrates","lipids","fats"],"correct":0},
    {"text":"The process of synthesis of proteins from RNA is?","options":["translation","replication","transfusion","transcription"],"correct":0},
    {"text":"In RNA, the nitrogenous base ____________ is replaced by uracil?","options":["thymine","adenine","cytosine","guanine"],"correct":0},
    {"text":"____________ attached to the phosphate group is called nucleotide in case of nucleic acids?","options":["Nucleoside","Phosphodiester bond","Base","Sugar"],"correct":0},
    {"text":"Adenine: Guanine:: Cytosine: ____________ in DNA?","options":["Purine","Uracil","Thymine","Pyrimidine"],"correct":2},
    {"text":"The strands of DNA run ____________ to each other?","options":["Anti-parallel","horizontal","parallel","obtuse"],"correct":0},
    {"text":"The nitrogenous bases in DNA pair by?","options":["phosphodiester bonds","hydrogen bonds","peptide bonds","phosphotriester bonds"],"correct":1},
    {"text":"____________ carries the genetic information of DNA to be used for protein synthesis?","options":["messenger RNA","ribosomal RNA","information RNA","transfer RNA"],"correct":0},

    {"text":"What is not produced during photosynthesis?","options":["Carbon dioxide","Glucose","Organic compounds","Oxygen"],"correct":0},
    {"text":"What is the source of energy for photosynthesis to take place?","options":["Light","Oxygen","Water","ATP"],"correct":0},
    {"text":"Calvin's cycle takes place in the?","options":["Stroma","Thylakoids","Grana","Chlorophyll"],"correct":0},
    {"text":"Photosynthesis doesn't depend on?","options":["Chlorophyll content","Light intensity","Temperature","Carbon dioxide"],"correct":0},
    {"text":"ATP is a ____________ derivative?","options":["Nucleotide","Protein","Nucleoside","Lipid"],"correct":0},
    {"text":"____________ of the ATP contains large amount of energy in the form of high energy electrons?","options":["Phosphate bonds","Nucleotide","Nitrogenous base","Sugar"],"correct":0},
    {"text":"The process by which cell breaks down glucose to give ATP is?","options":["Respiration","Meiosis","Mitosis","Photosynthesis"],"correct":0},
    {"text":"Electron transport occurs in ____________ of mitochondria?","options":["Cristae","Cytoplasm","Matrix","Grana"],"correct":0},
    {"text":"In aerobic respiration, one glucose molecule releases ____________ molecules of ATP?","options":["2","38","18","22"],"correct":1},
    {"text":"In anaerobic respiration, one glucose releases ____________ molecules of ATP?","options":["38","22","18","2"],"correct":3},
    {"text":"The function of DNA polymerase is?","options":["Break hydrogen bonds","Replicate DNA","Unwind DNA strand","To join nucleotides to form new DNA strand"],"correct":3},
    {"text":"Glucose breaks down to form two pyruvate molecules in?","options":["Krebs cycle","Electron transport chain","Photosynthesis","Glycolysis"],"correct":3},
    {"text":"In krebs cycle pyruvate is broken down to give hydrogen and?","options":["Energy","Oxygen","ATP","Carbon dioxide"],"correct":3},
    {"text":"DNA replication is forming multiple copies of?","options":["Heredity","Genetic material","RNA","Chromosomes"],"correct":3},
    {"text":"Which of the following is not a step in mitosis?","options":["Interphase","Metaphase","Anaphase","Prophase"],"correct":0},
    {"text":"Cell grows and prepares for mitosis in ____________ step?","options":["Interphase","Prophase","Anaphase","Metaphase"],"correct":0},
    {"text":"After cell division the divided cells are referred to as ____________ cells?","options":["Daughter","Product","Offspring","Son"],"correct":0},
    {"text":"Chromatids are joined by ____________ in prophase?","options":["Microtubules","Lysosomes","Cytoskeleton","Centromeres"],"correct":3},
    {"text":"In cytokinesis?","options":["Two daughter cells are formed","Spindle fibres are formed","Chromatids divide","Two chromosomes are formed"],"correct":0},
    {"text":"In photosynthesis raw materials are?","options":["Carbon dioxide and water","Hydrogen and water","Carbon dioxide and Oxygen","Oxygen and water"],"correct":0}
  ]
    },
    {
      id: "bio-u2", subject: "Biology", unit: 2, name: "Unit 2 - Composites & Heat Exchange",
      questions: [
        {
    "text": "Composites are?",
    "options": [
      "Materials with similar chemical properties",
      "Materials with similar physical properties",
      "Two or more constituent materials",
      "Only one material with different shapes, colours"
    ],
    "correct": 2
  },
  {
    "text": "This is not a beneficial aspect of composites?",
    "options": [
      "Corrosion resistance",
      "Heavy weight",
      "Design flexibility",
      "High durability"
    ],
    "correct": 1
  },
  {
    "text": "Composites are used?",
    "options": [
      "Only in transportation",
      "Only in constructions",
      "All the fields mentioned",
      "Only in medical applications"
    ],
    "correct": 2
  },
  {
    "text": "Composite materials are used in construction due to?",
    "options": [
      "Different shapes available",
      "Heavy weight",
      "Better than traditional building materials",
      "Different colours available"
    ],
    "correct": 2
  },
  {
    "text": "FRP composites are created using?",
    "options": [
      "Ceramic Polymer Resin",
      "Metal Polymer Resin",
      "Plastic Polymer Resin",
      "Glass Polymer Resin"
    ],
    "correct": 2
  },
  {
    "text": "FRP composites are created through the combination of a plastic polymer resin with strong?",
    "options": [
      "Fibers",
      "Metal",
      "Ceramic",
      "Glass"
    ],
    "correct": 0
  },
  {
    "text": "Bio-composites are fabricated by combining ____________ in a matrix material?",
    "options": [
      "Synthetic rubber",
      "Natural fibers",
      "Synthetic fibres",
      "Natural rubber"
    ],
    "correct": 1
  },
  {
    "text": "This is an example of a natural bio composite?",
    "options": [
      "Cotton",
      "Rubber",
      "Wood",
      "Jute"
    ],
    "correct": 2
  },
  {
    "text": "Naturals fibers are abundant and have?",
    "options": [
      "High harvesting costs",
      "High growth rate",
      "Low harvesting costs",
      "Low growth rate"
    ],
    "correct": 2
  },
  {
    "text": "Synthetic fibers have?",
    "options": [
      "Transport issues",
      "Recycling issues",
      "Production issues",
      "Raw material issues"
    ],
    "correct": 1
  },
  {
    "text": "Synthetic fibers generates?",
    "options": [
      "No byproducts",
      "Neutral byproducts",
      "Toxic byproducts",
      "Non toxic byproducts"
    ],
    "correct": 2
  },
  {
    "text": "Biocomposites are made using?",
    "options": [
      "Matrice and polymers",
      "Reinforcement and filler",
      "Matrice and thermosets",
      "Reinforcement and matrice"
    ],
    "correct": 3
  },
  {
    "text": "This is not a natural fiber?",
    "options": [
      "Flax",
      "Isocyanate",
      "Hemp",
      "Cotton"
    ],
    "correct": 1
  },
  {
    "text": "Hybrid biocomposites are derived by?",
    "options": [
      "Fibers and matrix blending",
      "Only fiber blending",
      "Only polymer blending",
      "Only matrix blending"
    ],
    "correct": 0
  },
  {
    "text": "This is not expected in case of biocomposites?",
    "options": [
      "Recyclability",
      "Local production",
      "Rottening",
      "Light weight"
    ],
    "correct": 2
  },
  {
    "text": "The termite mounds sometimes have a diameter of ____________ metres?",
    "options": [
      "30",
      "50",
      "40",
      "60"
    ],
    "correct": 0
  },
  {
    "text": "The termites will not use this for mound construction?",
    "options": [
      "Soil",
      "Saliva",
      "Dung",
      "Wood"
    ],
    "correct": 3
  },
  {
    "text": "Although the termite mound appears solid, the structure is incredibly?",
    "options": [
      "Non porous",
      "Wet",
      "Hot",
      "Porous"
    ],
    "correct": 3
  },
  {
    "text": "The termite mounds are often occupied by?",
    "options": [
      "Bats",
      "Rats",
      "Snakes",
      "Frogs"
    ],
    "correct": 2
  },
  {
    "text": "Termites mound chimneys use sunlight to heat and cool the structure and ventilate?",
    "options": [
      "Oxygen",
      "Nitrogen",
      "Hydrogen",
      "Carbon dioxide"
    ],
    "correct": 0
  },
  {
    "text": "Heat exchangers are devices designed to transfer heat between two or more?",
    "options": [
      "Gases",
      "Vapors",
      "liquids",
      "All of these"
    ],
    "correct": 3
  },
  {
    "text": "The heat transferring process in heat exchangers occurs through which separator?",
    "options": [
      "Solid",
      "vapour",
      "Gas",
      "Liquid"
    ],
    "correct": 0
  },
  {
    "text": "Which prevents the mixing of the fluids or direct fluid contact in heat exchangers?",
    "options": [
      "Liquid separator",
      "Solid separator",
      "Gas separator",
      "vapour separator"
    ],
    "correct": 1
  },
  {
    "text": "In a heat exchanger, two fluids (hot and cold) flow in opposite directions. The type of fluid flow is?",
    "options": [
      "Cross current",
      "Parallel current",
      "Counter current",
      "Co-current"
    ],
    "correct": 2
  },
  {
    "text": "Heat exchangers prevents vehicle engines?",
    "options": [
      "Overheat",
      "Overcool",
      "Overspeed",
      "Overcharge"
    ],
    "correct": 0
  },
  {
    "text": "In large fish and aquatic mammals core body temperature is maintained constant by?",
    "options": [
      "Net current exchange",
      "Concurrent heat exchange",
      "Counter current heat exchange",
      "Anti current Exchange"
    ],
    "correct": 2
  },
  {
    "text": "The tuna fish has core body temperature as like?",
    "options": [
      "Reptiles",
      "Worms",
      "Mammals",
      "Insects"
    ],
    "correct": 2
  },
  {
    "text": "The tuna fish was often called as?",
    "options": [
      "Slow moving fish",
      "Warm blooded fish",
      "Cold blooded fish",
      "Tiny fish"
    ],
    "correct": 1
  },
  {
    "text": "Tuna fish while swims, higher amount of heat is generated in the core of the body due to?",
    "options": [
      "Muscle action",
      "Nerve action",
      "blood vessel action",
      "Backbone action"
    ],
    "correct": 0
  },
  {
    "text": "The core body temperature of an animal may rise even up to ____________ degree celsius, while it is running?",
    "options": [
      "62",
      "82",
      "72",
      "42"
    ],
    "correct": 3
  },
  {
    "text": "Who drew the first aircraft design art?",
    "options": [
      "Raphael",
      "Donatello",
      "Leonardo da vinci",
      "Michelangelo"
    ],
    "correct": 2
  },
  {
    "text": "The aircraft design art drawn during 14th century was named as?",
    "options": [
      "Eliptical air screw",
      "Helical air screw",
      "Axial air screw",
      "Rounded air screw"
    ],
    "correct": 1
  },
  {
    "text": "The wright brothers' first flight name is?",
    "options": [
      "Flyer 1",
      "Trailer 1",
      "Helical 1",
      "Arial 1"
    ],
    "correct": 0
  },
  {
    "text": "By observing the birds flying mechanism, the wright brothers are able to control their airplane by?",
    "options": [
      "Wing warping method",
      "Wing wrapping method",
      "Wing stretching method",
      "Wing folding method"
    ],
    "correct": 0
  },
  {
    "text": "The contour of bird wing design shows?",
    "options": [
      "Maximum resistance for wind",
      "Minimum resistance for wind",
      "No resistance for wind",
      "Threshold resistance for wind"
    ],
    "correct": 1
  },
  {
    "text": "The aspect ratio in the wing design is?",
    "options": [
      "Width to thickness",
      "Width to length",
      "Length to thickness",
      "Length to width"
    ],
    "correct": 3
  },
  {
    "text": "In the birds wing the aspect ratio varies from?",
    "options": [
      "150-180",
      "1.5-1.8",
      "1.5-18",
      "15-18"
    ],
    "correct": 2
  },
  {
    "text": "As the aspect ratio increases in the wing design, the flight adaptability is?",
    "options": [
      "Worse",
      "No change",
      "Cannot be determined",
      "Better"
    ],
    "correct": 3
  },
  {
    "text": "When air moves over the wing, the air pressure above the wing?",
    "options": [
      "Remains same",
      "Decreases",
      "Increases",
      "Cannot be determined"
    ],
    "correct": 1
  },
  {
    "text": "When air moves over the wing, the air pressure below the wing?",
    "options": [
      "Cannot be determined",
      "Increases",
      "Remains same",
      "Decreases"
    ],
    "correct": 1
  },
  {
    "text": "The blades at the hind edge of the wings of an air plane are withdrawn while on?",
    "options": [
      "Landing",
      "On runway",
      "Take off",
      "Gliding"
    ],
    "correct": 3
  },
  {
    "text": "In the airplane, wing blades at the hind edge are extended and thrusted downward while?",
    "options": [
      "On runway",
      "Take off",
      "Gliding",
      "Landing"
    ],
    "correct": 3
  },
  {
    "text": "A bird can change its wing shape by the help of?",
    "options": [
      "Beaks",
      "Legs",
      "Knees",
      "Feathers"
    ],
    "correct": 3
  },
  {
    "text": "The inventor of modern helicopter?",
    "options": [
      "Jacques breguet",
      "Louis-charles",
      "Igor sikorsky",
      "Wright brothers"
    ],
    "correct": 2
  },
  {
    "text": "The helicopter analogy is with this living creature?",
    "options": [
      "Dragonfly",
      "birds",
      "Honey bee",
      "Butterfly"
    ],
    "correct": 0
  },
  {
    "text": "How many sets of wings the dragon fly consists?",
    "options": [
      "Three",
      "One",
      "Two",
      "Four"
    ],
    "correct": 2
  },
  {
    "text": "Which part serves to stabilize the helicopter during its flight?",
    "options": [
      "Tail boom",
      "Rotor mast",
      "Rotor blades",
      "Tail rotor"
    ],
    "correct": 3
  },
  {
    "text": "Helicopter changes course by altering angle of attack by the help of?",
    "options": [
      "Electrical cables",
      "Mechanical levers",
      "Landing skids",
      "Cockpits"
    ],
    "correct": 1
  },
  {
    "text": "During generation of bernoulli lift, the air moves ____________ over the top of the wing compared to the bottom?",
    "options": [
      "Faster",
      "In the opposite direction",
      "In the same speed",
      "slower"
    ],
    "correct": 0
  },
  {
    "text": "The high lift devices and control surfaces of airplane perform similar functions to which organ of birds?",
    "options": [
      "Bill",
      "Neck",
      "Legs",
      "Wings"
    ],
    "correct": 3
  },
  {
    "text": "When dragon flies moves forward, what provides them the propulsion?",
    "options": [
      "Front wings",
      "Rear wings",
      "Tail",
      "Legs"
    ],
    "correct": 1
  },
  {
    "text": "When the dragonfly moves forward, the front set of wings gives the dragonfly?",
    "options": [
      "Pressure",
      "Propulsion",
      "Rotation",
      "Lift"
    ],
    "correct": 3
  },
  {
    "text": "Absence of what causes the helicopter to rotate about it's own axis?",
    "options": [
      "Tail rotor",
      "Wing sections",
      "Rotor blades",
      "Mechanical levers"
    ],
    "correct": 0
  },
  {
    "text": "The dragonfly wings and the helicopter blades are designed in such a way that?",
    "options": [
      "Air flows slower through the upper region of the wings",
      "Air flows faster through the lower region of the wings",
      "Air flows faster through the upper region of the wings",
      "Air flows slower through the lower region of the wings"
    ],
    "correct": 2
  },
  {
    "text": "Dragonfly adjusts the angle of attack on it's wings by?",
    "options": [
      "By changing it's mass",
      "By rotating about its own axis",
      "Transitioning it's muscle to beats it's wings slightly different pattern",
      "Fluttering the wings whilst flight"
    ],
    "correct": 2
  },
  {
    "text": "Blades of helicopter are made up of composite materials to prevent?",
    "options": [
      "Altering of angle of attack",
      "Cracking of blades under stress",
      "Upward suction effect",
      "Lift and propulsion"
    ],
    "correct": 1
  },
  {
    "text": "The air flow below the rotor blades is slower resulting in high pressure so total effect is that the helicopter is?",
    "options": [
      "Pulled upwards",
      "Pushed upwards",
      "Pushed downwards",
      "Pulled downwards"
    ],
    "correct": 1
  },
  {
    "text": "The civilian submarines are used for marine and freshwater research projects which is called as?",
    "options": [
      "Marinography",
      "Oceanography",
      "Hydrography",
      "Windography"
    ],
    "correct": 1
  },
  {
    "text": "The whale body contour almost resembles to?",
    "options": [
      "Helicopter",
      "Submarine",
      "Cruise ship",
      "Airplane"
    ],
    "correct": 1
  },
  {
    "text": "The major similarity between whale body and submarine is?",
    "options": [
      "Colour",
      "Shape of body",
      "Capacity",
      "Speed"
    ],
    "correct": 1
  },
  {
    "text": "Who proposed the information theory in communication industry?",
    "options": [
      "Watson",
      "Adleman",
      "Feynman",
      "Shannon"
    ],
    "correct": 3
  },
  {
    "text": "DNA backbone, outside the double helix is made up of?",
    "options": [
      "Sugar and nitrogen",
      "Phosphate and nitrogen",
      "Phosphate and sugar",
      "Nitrogen and carbon"
    ],
    "correct": 2
  },
  {
    "text": "Which of the following statement is true related to DNA?",
    "options": [
      "The two DNA strands are anti-parallel and complementary",
      "The two DNA strands are parallel and non-complementary",
      "The two DNA strands are parallel and complementary",
      "The two DNA strands are anti parallel and non-complementary"
    ],
    "correct": 0
  },
  {
    "text": "This is the purine nitrogenous base of DNA?",
    "options": [
      "Uracil",
      "Guanine",
      "Cytosine",
      "Thymine"
    ],
    "correct": 1
  },
  {
    "text": "This is not the pyrimidine nitrogenous base?",
    "options": [
      "Uracil",
      "Cytosine",
      "Adenine",
      "Thymine"
    ],
    "correct": 2
  },
  {
    "text": "The idea of individual molecules could be used for computation was proposed by?",
    "options": [
      "Shannon",
      "Watson",
      "Adleman",
      "Feynman"
    ],
    "correct": 3
  },
  {
    "text": "The concept of DNA computing was introduced by?",
    "options": [
      "Shannon",
      "Feynman",
      "Watson",
      "Adleman"
    ],
    "correct": 3
  },
  {
    "text": "Dr. Adleman has written an article on solving HDP problem. Here HDP problem stands for?",
    "options": [
      "Hamiltonian directed path problem",
      "Highly directed path problem",
      "Halwart directional path problem",
      "Holts directional path problem"
    ],
    "correct": 0
  },
  {
    "text": "Adleman put his theory of DNA computing to the test on a problem called the?",
    "options": [
      "Traveling Salesman Problem (TSP)",
      "Ribo Computing Problem (RCP)",
      "Machine Executing Problem (MEP)",
      "Tool salesman Problem (TSP)"
    ],
    "correct": 0
  },
  {
    "text": "Which is the limitation of DNA computing?",
    "options": [
      "Extremely dense information storage",
      "Enormous parallel computing possibilities",
      "Extraordinary energy efficiency",
      "Time consuming laboratory procedures"
    ],
    "correct": 3
  },
  {
    "text": "The science of using computational tools and systems to answer problems of biology is?",
    "options": [
      "Synthetic Biology",
      "Evolutionary Biology",
      "Bioinformatics",
      "Computational Biology"
    ],
    "correct": 2
  },
  {
    "text": "Developing theories, algorithms and statistical models to analyze biological data is?",
    "options": [
      "Evolutionary Biology",
      "Synthetic Biology",
      "Bioinformatics",
      "Computational Biology"
    ],
    "correct": 3
  },
  {
    "text": "Disadvantage of DNA strands for computing is?",
    "options": [
      "The two strands are complementary. Hence is unique.",
      "DNA is organic and decays. Experimentation thus must not be time consuming.",
      "Complementary strands give low scope for error.",
      "The four base pairs AGCT with triplet codes store enormous information."
    ],
    "correct": 1
  },
  {
    "text": "This is not the hidden factors affecting complexity of DNA computers?",
    "options": [
      "Unrealistic assessment of how reactant concentrations scale with problem size",
      "DNA, in vitro (in the lab) decays",
      "Arbitrary number of test tubes to be used for experiments",
      "Complementarities of DNA makes it unique for error corrections"
    ],
    "correct": 3
  },
  {
    "text": "The powerful computing power of DNA computers can be used in future for?",
    "options": [
      "Genetic programming",
      "Data Encryption",
      "Language systems",
      "All of these"
    ],
    "correct": 3
  },
  {
    "text": "What is SONAR?",
    "options": [
      "Sound Navigation And Response",
      "Solar Navigation And Response",
      "Sound Navigation And Ranging",
      "Solar Navigation And Ranging"
    ],
    "correct": 2
  },
  {
    "text": "Which among the following is widely used submarine applications?",
    "options": [
      "Electromagnetic waves",
      "SONAR",
      "LIDAR",
      "RADAR"
    ],
    "correct": 1
  },
  {
    "text": "Which creatures use sound waves to locate objects?",
    "options": [
      "Dragonflies",
      "Bats",
      "Eagles",
      "Butterflies"
    ],
    "correct": 1
  },
  {
    "text": "Bats sense their direction through?",
    "options": [
      "Echolocation",
      "Nose",
      "Wings",
      "Sense of sight"
    ],
    "correct": 0
  },
  {
    "text": "Along with the position information, bats can also discriminate objects based on?",
    "options": [
      "Texture",
      "Size",
      "Shape",
      "All of these"
    ],
    "correct": 3
  },
  {
    "text": "A pacemaker system consists of?",
    "options": [
      "Ventricle blocker, leads",
      "Pulse generator, leads",
      "Atrium blocker, leads",
      "Expansion generator, leads"
    ],
    "correct": 1
  },
  {
    "text": "The name given to the condition in which the electrical impulses may be blocked along the pathway through the heart?",
    "options": [
      "Heart impulse",
      "Heart attack",
      "Heart block",
      "Heart Clog"
    ],
    "correct": 2
  },
  {
    "text": "A single-chamber pacemaker paces?",
    "options": [
      "Left atrium only",
      "Right ventricle only",
      "Right/left atrium or right/left ventricle",
      "Right atrium only"
    ],
    "correct": 2
  },
  {
    "text": "The weight/mass of the pacemaker is about?",
    "options": [
      "22-50 gms",
      "220-500 gms",
      "2.2-5 gms",
      "0.22-0.5 gms"
    ],
    "correct": 0
  },
  {
    "text": "The Dual-chamber pacemaker senses?",
    "options": [
      "Only right ventricle activity",
      "Only right atrial activity",
      "Both atrial and ventricular activity",
      "Only left ventricular activity"
    ],
    "correct": 2
  },
  {
    "text": "The Biventricular-chamber pacemaker paces?",
    "options": [
      "Right ventricle only",
      "Right/left atrium and both right/left ventricle",
      "Left ventricle only",
      "Left atrium only"
    ],
    "correct": 1
  },
  {
    "text": "In which type of pacemaker the patient body serves as the grounding source?",
    "options": [
      "Multipolar",
      "Bipolar",
      "Non-polar",
      "Unipolar"
    ],
    "correct": 3
  },
  {
    "text": "In which type of pacemaker there is less chance for electromagnetic interference?",
    "options": [
      "Bipolar",
      "Multipolar",
      "Unipolar",
      "Non-polar"
    ],
    "correct": 0
  },
  {
    "text": "The insulated wire that carries the stimulus from a pulse generator to the heart in an artificial pace-maker is called?",
    "options": [
      "Lead",
      "Generator",
      "Pulsar",
      "Pacer"
    ],
    "correct": 0
  },
  {
    "text": "Leads in an Artificial Pacemakers are wires threaded through ____________ and attached to the heart muscles carrying impulses?",
    "options": [
      "Aorta",
      "Veins",
      "Venacava",
      "Arteries"
    ],
    "correct": 1
  },
  {
    "text": "The Bionic eye provokes visual sensations in the brain by directly stimulating different parts of?",
    "options": [
      "Optic nerve",
      "Cornea",
      "Eye lid",
      "Eye lens"
    ],
    "correct": 0
  },
  {
    "text": "Age related loss of central vision and blurred peripheral vision is?",
    "options": [
      "Macular degeneration",
      "Glaucoma",
      "Cataract",
      "Retinopathy"
    ],
    "correct": 0
  },
  {
    "text": "The genetic eye disease, where loss of peripheral vision occurs?",
    "options": [
      "Retinopathy",
      "Glaucoma",
      "Retinitis Pigmentosa",
      "Macular degeneration"
    ],
    "correct": 2
  },
  {
    "text": "The two medical conditions of eye that bionic eye aims to address are?",
    "options": [
      "Retinitis Pigmentosa and Retinopathy",
      "Glaucoma and Cataract",
      "Macular degeneration and Retinopathy",
      "Macular degeneration and Retinitis Pigmentosa"
    ],
    "correct": 3
  },
  {
    "text": "Cochlear implant captures sound and turns it into digital code with the help of?",
    "options": [
      "Stimulator",
      "Transmitter",
      "Sound processor",
      "Microphone"
    ],
    "correct": 2
  },
  {
    "text": "The cochlear technology is to help people who?",
    "options": [
      "Who has 50% or less or sentence recognition test score",
      "All of these",
      "Who has little or no benefit from hearing aid",
      "Who have moderate hearing loss in both of ears"
    ],
    "correct": 1
  },
  {
    "text": "This is worn behind the ear or on the body, captures sound and turns it into digital code?",
    "options": [
      "Electrode array",
      "Sound processor",
      "Battery",
      "Transmitting coil"
    ],
    "correct": 1
  },
  {
    "text": "Choose the correct answer for which the benefits of a cochlear implant for hearing impaired person is not true?",
    "options": [
      "Feel safer",
      "Cannot focus better when in noisy environment",
      "Reconnect with missed sounds",
      "Hear well"
    ],
    "correct": 1
  },
  {
    "text": "Since 1972 more than ____________ different cochlear implants have been done?",
    "options": [
      "17",
      "16",
      "19",
      "18"
    ],
    "correct": 1
  },
  {
    "text": "The hearing aids in the ear?",
    "options": [
      "Makes sound silent",
      "Makes sound louder",
      "Makes sound smoother",
      "Makes sound noiseless"
    ],
    "correct": 1
  }
      ]
    },
    {
      id: "bio-u3", subject: "Biology", unit: 3, name: "Unit 3 - Environment & Medical",
      questions: [
        {
    "text": "Name of the first biodegradable leather is?",
    "options": ["Bionic", "Desserto", "Adriano Di Marti", "Exhale"],
    "correct": 1
  },
  {
    "text": "The first biodegradable leather was developed in?",
    "options": ["Mexico", "Canada", "Brazil", "USA"],
    "correct": 0
  },
  {
    "text": "The company which patented and manufacturing first biodegradable leather?",
    "options": ["Desserto", "Prickly pear", "Lakhaani - Arman", "Adriano Di Marti"],
    "correct": 3
  },
  {
    "text": "The cactus from which leather is manufactured is also known as?",
    "options": ["Breathing Leaf", "Prickly pear", "Arborea", "Indian Cactus"],
    "correct": 1
  },
  {
    "text": "What motivated the inventors to design the biodegradable leather?",
    "options": ["Environmental Pollution", "Surplus production of Cactus", "Lot of aerable land available", "Large land requirement for leather industry"],
    "correct": 0
  },
  {
    "text": "Whether biodegradable leather be used in fabric manufacturing?",
    "options": ["Yes, without any modification", "Only limited fabrics can be designed", "No, it cannot be used", "Yes, but chemical treatment is necessary"],
    "correct": 0
  },
  {
    "text": "Carbon sequestering capacity of cactus leather: absorbs 8000 tons CO2/year. It produces CO2 at the rate of?",
    "options": ["15 tons per year", "15300 tons per year", "8000 tons per year", "5000 tons per year"],
    "correct": 0
  },
  {
    "text": "To produce 1 linear metre of biodegradable leather, how many fully grown cactus leaves are required?",
    "options": ["3", "10", "30", "1"],
    "correct": 0
  },
  {
    "text": "To manufacture leather from Cactus, full Cactus plant needs to be harvested?",
    "options": ["No, only fully grown leaves are removed leaving the plant intact", "Yes, full plant is removed but small cutting cultivated again", "Yes, plant is completely harvested each year", "No, all leaves removed but plant left"],
    "correct": 0
  },
  {
    "text": "Which of these is TRUE for biodegradable leather?",
    "options": ["There is No Water pollution with Chromium salts", "Consumes lot of water for processing", "Consumes lot of energy for drying", "Emits more carbon to environment"],
    "correct": 0
  },
  {
    "text": "LCA of leathers indicates?",
    "options": ["Biodegradable leather is more sustainable", "PU leather is more sturdy", "Animal leather requires lesser energy", "Leather types cannot be compared"],
    "correct": 0
  },
  {
    "text": "GHG Carbon emission is lowest in?",
    "options": ["Desserto Leather", "Animal Leather", "PU Leather", "Artificial Leather"],
    "correct": 0
  },
  {
    "text": "Name of bionic chandelier designed by Julian Melchiorri?",
    "options": ["Exhale", "Breathing leaf", "Inhale", "Arborea"],
    "correct": 0
  },
  {
    "text": "What does the bionic chandelier do?",
    "options": ["Purifies indoor air by producing oxygen", "Decreases moisture content", "Produces natural glowing light", "Decreases intensity of light"],
    "correct": 0
  },
  {
    "text": "How many leaves are there in the bionic chandelier?",
    "options": ["70", "3", "24", "numerous"],
    "correct": 0
  },
  {
    "text": "What does the bionic chandelier contain?",
    "options": ["Photosynthetic algae", "Metallic structure only", "Light emitting flourospores", "Artificial air purifier"],
    "correct": 0
  },
  {
    "text": "Why is bionic chandelier connected to life support device?",
    "options": ["To provide nutrient to algae", "To replenish flourospores", "No such unit exists", "To remove odor"],
    "correct": 0
  },
  {
    "text": "Bionic chandelier establishes a symbiotic relationship between?",
    "options": ["Object and Human", "Human and Environment", "Algae and Light", "Object and Environment"],
    "correct": 0
  },
  {
    "text": "Which byproduct of oil refinery is used for roads?",
    "options": ["Bitumen", "Kerosene", "Coal", "Asphalt"],
    "correct": 0
  },
  {
    "text": "Bitumen in asphalt acts as?",
    "options": ["Binder material", "Coloring material", "Base material", "Not part of asphalt"],
    "correct": 0
  },
  {
    "text": "Correct order of waste plastic processing?",
    "options": ["Clean - Dry - Shred - Melt", "Clean - Melt - Dry - Shred", "Dry - Shred - Clean - Melt", "Melt - Dry - Clean - Shred"],
    "correct": 0
  },
  {
    "text": "Natural alternative to Bitumen?",
    "options": ["Lignin", "Cactus powder", "Binder enzymes", "PET / PP / HDPE"],
    "correct": 0
  },
  {
    "text": "Which process demonstrated lignin as binding agent?",
    "options": ["Pyrolysis", "Hydrolysis", "Metabolism", "Photosynthesis"],
    "correct": 0
  },
  {
    "text": "Is natural lignin a complete replacement for Bitumen?",
    "options": ["No, 50-50 mix demonstrated", "Yes, 100% replacement shown", "Only 10% can be replaced", "Not a suitable alternative"],
    "correct": 0
  },
  {
    "text": "Solar powered pest control system was developed at?",
    "options": ["IIT Kharagpur", "IIT Kanpur", "IIT Madras", "Thyagarajar College of Engg"],
    "correct": 0
  },
  {
    "text": "In solar pest system, what pressurizes liquid?",
    "options": ["DC Motor", "Solar Panel", "AC Motor", "Nozzles"],
    "correct": 0
  },
  {
    "text": "How larger spray width achieved?",
    "options": ["Use of multiple nozzles", "Large solar panel", "Low viscosity pesticides", "Multiple DC motors"],
    "correct": 0
  },
  {
    "text": "Administrator of solar pest unit is required to?",
    "options": ["Monitor spray module movement", "Carry pesticide backpack", "Spray manually", "Need not be present"],
    "correct": 0
  },
  {
    "text": "Solar pest control system aligns with?",
    "options": ["Atmanirbhar Bharat Abhiyan", "Skill India", "Jan Dhan Yojana", "Stand Up India"],
    "correct": 0
  },
  {
    "text": "BioDCM nanoparticle pesticide protects from?",
    "options": ["Both bacterial & fungal", "Fungal only", "None", "Bacterial only"],
    "correct": 0
  },
  {
    "text": "Leading institute developing BioDCM?",
    "options": ["IIT Kharagpur", "IIT Bombay", "IIT Madras", "IIT Kanpur"],
    "correct": 3
  },
  {
    "text": "Full form of BioDCM?",
    "options": ["Bio-Degradable-Carbonoid-Metabolite", "Commercial Metabolite", "Chemical Molecule", "Carbon-Metal Complex"],
    "correct": 0
  },
  {
    "text": "BioDCM extracted from?",
    "options": ["Trichoderma asperellum", "Arabidopsis thaliana", "Bacillus anthracis", "Xanthomonas oryzae"],
    "correct": 0
  },
  {
    "text": "BioDCM is extracted from?",
    "options": ["Fungal strain", "Bacterial strain", "Virus", "Chemically synthesized"],
    "correct": 0
  },
  {
    "text": "Trichoderma asperellum is a?",
    "options": ["Common soil fungus", "Crop variety", "Bacterium", "Virus"],
    "correct": 0
  },
  {
    "text": "To measure water potential via turgor pressure, which sensors?",
    "options": ["Mechanical sensors", "Optical sensors", "Acoustic sensors", "Chemical sensors"],
    "correct": 0
  },
  {
    "text": "To measure geometric structure of plant?",
    "options": ["Optical sensors", "Mechanical sensors", "Chemical sensors", "Acoustic sensors"],
    "correct": 3
  },
  {
    "text": "Sensors that use their own light?",
    "options": ["Active optical sensor", "Passive optical sensor", "Acoustic sensor", "Mechanical sensor"],
    "correct": 0
  },
  {
    "text": "Sensors useful to measure nitrogen content?",
    "options": ["Optical sensors", "Mechanical sensors", "Chemical sensors", "Acoustic sensors"],
    "correct": 0
  },
  {
    "text": "Device giving real-time glucose data?",
    "options": ["Continuous Glucose Monitor", "Glucometer", "Diabetescare", "Canadian Glucose Machine"],
    "correct": 0
  },
  {
    "text": "Why use CGM?",
    "options": ["To Monitor Blood Glucose level", "To inject insulin", "To check cholesterol", "To monitor genetic syndrome"],
    "correct": 0
  },
  {
    "text": "Sensor life of Freestyle Navigator?",
    "options": ["5 days", "10 days", "8 days", "6 days"],
    "correct": 0
  },
  {
    "text": "DexCom 7 Plus needs calibration?",
    "options": ["Every 12 hours", "Every 15 days", "Every 12 days", "Every 15 hours"],
    "correct": 0
  },
  {
    "text": "In 1985 PUMA 560 robot placed needle for ______ biopsy?",
    "options": ["Brain", "Lung", "Heart", "Skin"],
    "correct": 0
  },
  {
    "text": "Robots first introduced in ______ with laparoscopic surgery?",
    "options": ["1987", "2001", "1988", "1897"],
    "correct": 0
  },
  {
    "text": "Robotic surgery means?",
    "options": ["Microsurgery performed via robot-controlled hands", "Robot does surgery automatically", "Microsurgery remotely done", "Surgery for robots"],
    "correct": 0
  },
  {
    "text": "Retractor system present in which robot type?",
    "options": ["Passive", "Manual", "Active", "Both Passive and Active"],
    "correct": 0
  },
  {
    "text": "Name of a robot used in medical technology?",
    "options": ["PUMA 560", "ROMA 560", "DOLLY 650", "ROBO 110"],
    "correct": 0
  },
  {
    "text": "DexCom 7 Plus is a?",
    "options": ["CGM available in Market", "Robot for brain surgery", "Medical software", "Heart monitoring system"],
    "correct": 0
  }
      ]
    }
  ];
}

// Maths Quizzes (Unit 1)
function getMathQuizzes() {
  return [
    {
      id: "math-u1",
      subject: "Maths",
      unit: 1,
      name: "Unit 1 - Matrices",
      questions: [
        {"text":"1. If every minor of order 3 of matrix A is zero, then rank of A is","options":["3","0","less than 3","none of these"],"correct":2},
        {"text":"2. Rank of an identity matrix of order 4 is","options":["4","0","1","none of these"],"correct":0},
        {"text":"3. If the rank of a matrix A is 3 then the rank of transpose of A is","options":["less than 3","equal to 3","greater than 3","none"],"correct":1},
        {"text":"4. If A is 3x4 matrix the maximum possible value of the rank A is","options":["4","3","2","0"],"correct":1},
        {"text":"5. Let AX = B be a system of 3 linear equations in 3 unknowns and ρ(A) = ρ(A : B) = 3, then the system of equations is","options":["inconsistent with no solution","has two solutions","consistent and has infinite solutions","consistent and has a unique solution"],"correct":3},
        {"text":"6. If rank of a coefficient matrix and rank of the augmented matrix are equal then system is","options":["inconsistent","Consistent","equal","none"],"correct":1},
        {"text":"7. Rank of the matrix [[2,0,0,0],[0,2,0,0],[0,0,1,0],[0,0,10,10]] is","options":["1","2","4","3"],"correct":2},
        {"text":"8. If A = [4 3 2 1; 0 1 2 4; 0 0 (k/3 -6) 2] then the value of k for which AX = B is inconsistent is","options":["18","10","4","3"],"correct":0},
        {"text":"9. Find the rank of the matrix A = [[1,3,5],[4,6,7],[1,2,2]]","options":["3","2","1","0"],"correct":0},
        {"text":"10. Given A = [[2, -0.1],[0,3]] and A^{-1} = [[1/2, a],[0, b]] then find a + b","options":["6/20","7/20","8/20","5/20"],"correct":1},
        {"text":"11. The value of k for which the following equations have infinite solutions is","options":["2","3","-3","1"],"correct":2},
        {"text":"12. The system of equations x + 2y + z = 9, 2x + y + 3z = 7 can be expressed as","options":["[1 2 1; 2 1 3] = [9 7]^T[x y z]^T (format A)","[1 2 1; 2 1 3][9 7]^T  = [x y z]^T (format B)","[1 2 1; 2 1 3][x y z]^T = [9 7]^T (format C)","none"],"correct":2},
        {"text":"13. If 3x + 2y + z = 0, x + 4y + z = 0, 2x + y + 4z = 0, then the system of equations","options":["it is inconsistent","it has only the trivial solution x=0, y=0, z=0","it can be reduced to a single equation and so a solution does not exist","determinant of the matrix of coefficient is zero"],"correct":1},
        {"text":"14. If A is a square matrix such that A A' = I, then value of A' A is","options":["A^2","I","A^{-1}","0"],"correct":1},
        {"text":"15. If every minor of order r of a matrix A is zero, then rank of A is","options":["greater than r","equal to r","less than or equal to r","less than"],"correct":3},
        {"text":"16. The rank of matrix [[2, -1, 3, 1],[1, 4, -2, 1],[5, 2, 4, 2]] is","options":["1","2","3","4"],"correct":1},
        {"text":"17. If rank(A) = 2, rank(B) = 3 then rank(AB) is","options":["equal to 6","not equal to 6","0","one"],"correct":1},
        {"text":"18. If the rank of a matrix A is 3 then the rank of transpose of A is","options":["less than 3","equal to 3","greater than 3","equal to 0"],"correct":1},
        {"text":"19. If a matrix A is reduced to row echelon form then rank of the matrix is","options":["number of zero rows","number of non-zero rows","total number of rows","none"],"correct":1},
        {"text":"20. If A is 5 x 4 matrix the maximum possible value of the rank A is","options":["5","4","3","0"],"correct":1}
      ]
    }
  ];
}

// Maths Unit 2: Eigenvalues & Eigenvectors
function getMathUnit2() {
  return [
    {
      id: "math-u2",
      subject: "Maths",
      unit: 2,
      name: "Unit 2 - Eigenvalues & Eigenvectors",
      questions: [
        {"text":"1. The characteristic equation of the matrix A = [[4,1],[1,4]] is","options":["λ^2 + 8λ - 15 = 0","-λ^2 - 8λ + 15 = 0","λ^2 - 8λ + 15 = 0","-λ^2 + 8λ + 15 = 0"],"correct":2},
        {"text":"2. The eigenvalues of a real symmetric matrix are","options":["Always complex","Always imaginary","Always zero","Always real"],"correct":3},
        {"text":"3. If 5 is one of the eigenvalues of A, then 25 is an eigenvalue of which matrix?","options":["A + I","A^2","A^{-1}","2A"],"correct":1},
        {"text":"4. The sum and product of the eigenvalues of the matrix [[2,-3],[4,-2]] are","options":["0 and 8","-4 and -20","0 and -20","-4 and 8"],"correct":0},
        {"text":"5. The eigenvalues of the inverse of A = [[3,2],[2,3]] are","options":["1 and 5","3 and 3","1 and 1/5","2 and 4"],"correct":2},
        {"text":"6. If matrix A has eigenvalues 1, 3 and 5, then tr(A) =","options":["15","8","9","5"],"correct":2},
        {"text":"7. The power method estimates","options":["All eigenvalues","All eigenvectors","Determinant","Dominant eigenvalue"],"correct":3},
        {"text":"8. In each iteration of the Power Method, the next vector is obtained by","options":["Multiplying the matrix with the current vector","Multiplying the current vector by the inverse of the matrix","Taking the transpose of the matrix","Solving a linear system"],"correct":0},
        {"text":"9. Which matrix is likely to converge using the Power Method?","options":["[[2,0],[0,2]]","[[0,1],[1,0]]","[[-1,0],[0,1]]","[[5,2],[1,3]]"],"correct":3},
        {"text":"10. Consider A = [[2,1],[1,2]]. Then _____ is the dominant eigenvalue of A.","options":["1","2","3","0"],"correct":2},
        {"text":"11. Jacobi's method is used to find","options":["Solution of ODEs","Eigenvalues of symmetric matrices","Inverse of matrix","Determinant"],"correct":1},
        {"text":"12. In Jacobi's method, the matrix becomes","options":["Upper triangular","Tri-diagonal","Diagonal","Skew-symmetric"],"correct":2},
        {"text":"13. Given a symmetric matrix A = [[a11,a12],[a21,a22]], after the first Jacobi rotation, the goal is to","options":["Eliminate the entries a12 and a21","Eliminate the entry a11","Make the matrix singular","Find the determinant"],"correct":0},
        {"text":"14. In Jacobi's method the rotation angle θ is typically determined from","options":["Based on the determinant","From the trace of the matrix","From the off-diagonal elements using tan(2θ)","From the matrix norm"],"correct":2},
        {"text":"15. The Givens rotation targets _____ elements at a time.","options":["One element","One row and one column","One off-diagonal element","All elements in a row"],"correct":2},
        {"text":"16. The purpose of applying the Givens rotation to a matrix is to","options":["Increase its trace","Reduce it to tridiagonal form","Make all elements zero","Make it symmetric"],"correct":1},
        {"text":"17. In Givens' method, the rotation angle θ is typically determined using the formula","options":["tan(2θ) = 2a_{ij}/(a_{ii}-a_{jj})","tan(θ) = a_{12}/a_{13}","tan(2θ) = 2a_{ij}/(a_{ii}+a_{jj})","tan(θ) = a_{13}/a_{12}"],"correct":3},
        {"text":"18. For A= [[1,2,3],[2,1,2],[3,2,1]] when a Given's rotation is applied to eliminate A13 = 3 while maintaining symmetry, another element that becomes zero automatically is","options":["A31","A12","A23","A22"],"correct":0},
        {"text":"18. A diagonalized matrix has:","options":["Only zero eigenvalues","Zero determinant","Diagonal elements as eigenvalues","Only real eigenvectors"],"correct":2},
        {"text":"20. Diagonalization of a matrix can be applicable for:","options":["Solving ODEs","Computing powers of matrix","Matrix inversion","Rank calculation"],"correct":1}
      ]
    }
  ];
}



function getMathUnit3() {
  return [
    {
      id: "math-u3",
      subject: "Maths",
      unit: 3,
      name: "Unit 3 - Curvature & Radius of Curvature",
      questions: [
        {
    "text": "1. The derivative of arc S for the curve y = f(x) is dS/dx = ________",
    "options": ["1 + (dx/dy)²", "√(1 + (dy/dx)²)", "√(1 + d²y/dx²)", "1 + dx/dy"],
    "correct": 1
  },
  {
    "text": "2. The radius of curvature for the curve y = eˣ at the point where it crosses the y-axis is ________",
    "options": ["√2", "2√2", "√2 / 2", "2"],
    "correct": 1
  },
  {
    "text": "3. The derivative of arc S for the curve x = f(t), y = g(t) is dS/dt = ________",
    "options": ["(dx/dt) + (dy/dt)", "√((dx/dt)² + (dy/dt)²)", "(dx/dt)² + (dy/dt)²", "√((dx/dt)² − (dy/dt)²)"],
    "correct": 1
  },
  {
    "text": "4. The derivative of arc S for the curve r = f(θ) is dS/dθ = ________",
    "options": ["√(r² + (dr/dθ)²)", "r + (dr/dθ)²", "(r)² − (dr/dθ)²", "(r)² + (dr/dθ)²"],
    "correct": 0
  },
  {
    "text": "5. The derivative of arc S for the curve r = f(θ) is dS/dθ = ________",
    "options": ["√(1 + (r dθ/dr)²)", "(r)² + (dr/dθ)²", "√(r² + (dr/dθ)²)", "r + (dr/dθ)²"],
    "correct": 0
  },
  {
    "text": "6. The radius of curvature for the curve x = f(t), y = g(t) is ρ = ________",
    "options": [
      "{((x′)² + (y′)²)³/²} / (x′y″ − x″y′)",
      "{((x′)² − (y′)²)³/²} / (x′y″ − x″y′)",
      "{((x′) + (y′))³/²} / (x′y″ − x″y′)",
      "{((x′)² + (y′)²)³/²} / (2x′y″ − x″y′)"
    ],
   
    "correct": 0
  },
  {
    "text": "7. If φ is the angle between the tangent and radius vector at any point on the curve r = f(θ) then tanφ = ________",
    "options": ["dr/ds", "dθ/ds", "r dθ/dr", "r dθ/ds"],
    "correct": 2
  },
  {
    "text": "8. The radius of curvature for the curve r = f(θ) is ρ = ________",
    "options": [
      "{(r² + (r₁)²)³/²} / |r² + 2(r₁)² − r r₂|",
      "{(r² + (r₁)²)²/³} / |r² + 2(r₁)² − r r₂|",
      "{(r² + (r₁)³)³/²} / |r² + 2(r₁)² + r r₂|",
      "{(r² + (r₁)²)³/²} / |r² − 2(r₁)² − r r₂|"
    ],
    "correct": 0
  },
  {
    "text": "9. The derivative of arc S for the curve x = f(y) is dS/dy = ________",
    "options": ["√(1 + (dx/dy)²)", "√(1 + (dy/dx)²)", "√(1 + d²y/dx²)", "√(1 + dx/dy)"],
    "correct": 0
  },
  {
    "text": "10. Curvature of a straight line is ________",
    "options": ["3", "1", "2", "0"],
    "correct": 3
  },
  {
    "text": "11. The angle between the radius vector and the tangent for the curve r = 2 sin θ is ________",
    "options": ["π/4 + θ", "π − θ", "θ", "π/2 + θ"],
    "correct": 2
  },
  {
    "text": "12. The radius of curvature for the curve y = f(x) is ρ = ________",
    "options": ["(1 + y₁²)³/² / y₂", "(1 − y₁²)³/² / y₂", "(1 + y₂²)³/² / y₂", "(1 + y₁²)² / y₂"],
    "correct": 0
  },
  {
    "text": "13. The radius of curvature for the curve x = eᵗ, y = e⁻ᵗ at t = 0 is ________",
    "options": ["2", "√3", "1", "√2"],
    "correct": 3
  },
  {
    "text": "14. If f :|1 4| → R is a differentiable function and f(2) = f(3) then ________​",
    "options": [
      "f′(c) ≠ 0 for some c ∈ (2,3)",
      "f′(c) = 0 for some c ∈ (1,4)",
      "f′(c) = 0 for some c ∈ (1,2)",
      "f′(c) = 0 for some c ∈ (3,4)"
    ],
    "correct": 1
  },
  {
    "text": "15. Two polar curves intersect orthogonally if ________",
    "options": ["tanφ₁ · tanφ₂ = 1", "tanφ₁ · tanφ₂ = π/2", "tanφ₁ + tanφ₂ = 1", "tanφ₁ · tanφ₂ = −1"],
    "correct": 3
  },
  {
    "text": "16. The value of c got by applying Lagrange’s mean value theorem to the function f(x) = log(x) in [1,e] is ________",
    "options": ["e − 1", "1", "e + 1", "e"],
    "correct": 0
  },
  {
    "text": "17. The value of c got by applying Lagrange’s mean value theorem to the function f(x) = x² in [0,4] is ________",
    "options": ["3", "4", "2", "1"],
    "correct": 2
  },
  {
    "text": "18. The value of c got by applying Lagrange’s mean value theorem to the function f(x) = eˣ in [0,1] is ________​",
    "options": ["e", "1", "log(e − 1)", "e − 1"],
    "correct": 2
  },
  {
    "text": "19. The polar form of the cartesian equation x² + y² = 9 is ________",
    "options": ["r² = 81", "r = 3", "r sin θ = 3", "r = 9"],
    "correct": 1
  },
  {
    "text": "20. The radius of curvature of the curve y = x² when x = 0 is ________",
    "options": ["1/2", "5", "1/√2", "2"],
    "correct": 0
  }
      ]
    }
  ];
}

// Maths Unit 4: Partial Differentiation
function getMathUnit4() {
  return [
    {
      id: "math-u4",
      subject: "Maths",
      unit: 4,
      name: "Unit 4 - Partial Differentiation",
      questions: [
        {"text":"1. If u = y^x then ∂u/∂y =","options":["y^x","y^x logy","y^x log(x)","xy^(x-1)"],"correct":3},
        {"text":"2. If f(x,y,z) = e^(xyz) then f_x(2,2,2) =","options":["4e^8","2e^8","8e^2","4"],"correct":0},
        {"text":"3. Given u = x + y, v = xy then ∂(u,v)/∂(x,y)=","options":["x + y","0","x - y","1"],"correct":2},
        {"text":"4. If f(x,y) = x + y, where x = sint, y = cost then df/dt at t = π/2 is","options":["−1","−2","√2","0"],"correct":0},
        {"text":"5. If x = rcosθ, y = rsinθ then the value of ∂(x,y)/∂(r,θ) is","options":["r","1","0","-r"],"correct":0},
        {"text":"6. If r=fxx, s=fxy, t=fyy, then f(x,y) has minimum at (a,b) if,","options":["rt - s² > 0 & r < 0 at (a,b)","rt - s² < 0 & r > 0 at (a,b)","rt - s² > 0 & r > 0 at (a,b)","rt - s² < 0 & r > 0 at (a,b)"],"correct":2},
        {"text":"7. For the function f(x,y) = x³y²(1 - x - y)) one of the critical point is","options":["(1,1)","(3/5, 2/5)","(1/2, 1/3)","(1, 0)"],"correct":2},
        {"text":"8. If (0, 0) is the critical point of f(x,y) = x⁴ + y⁴ - x² - y² + 1 then which of the following is true?","options":["at (0,0) f is maximum","at (0,0) f is minimum","At (0,0) f is neither maximum nor minimum","Δt (0,0) f_xx f_yy - (f_xy)² = 0"],"correct":0},
        {"text":"9. If u = x³ + y³, then ∂²u/∂x∂y is","options":["3","0","3x + 3y","−3"],"correct":1},
        {"text":"10. If x(y^3) + x²y = 2 is the equation of the curve, then the slope of the tangent at (1,1) is","options":["−3","−3/4","4","−4/4"],"correct":1},
        {"text":"11. If r = f_xx, s = f_xy, t = f_yy, then f(x,y) has maximum at (a,b) if,","options":["rt - s² > 0 & r < 0 at (a,b)","rt - s² < 0 & r < 0 at (a,b)","rt - s² > 0 & r > 0 at (a,b)","rt - s² < 0 & r > 0 at (a,b)"],"correct":0},
        {"text":"12. If u = x + y and v = x - y the value of λ(u,v/x,y) is","options":["2","−2","−1","1"],"correct":1},
        {"text":"13. If u = y^x then ∂u/∂x =","options":["y^x logy","1/y^x logy","xy^(x−1)","y^x"],"correct":0},
        {"text":"14. If f(x,y) = sin(x) + cos(y) + xy², where x = cos(t), y = sin(t), then df/dt at t = π/2 is","options":["2","−2","−1","0"],"correct":1},
        {"text":"15. If r = f_xx, s = f_xy, t = f_yy, then f(x,y) has neither maximum nor minimum at (a,b) if,","options":["rt - s² > 0 & r < 0 at (a,b)","rt - s² < 0 & r < 0 at (a,b)","rt - s² > 0 & r > 0 at (a,b)","rt - s² < 0 at (a,b)"],"correct":3},
        {"text":"16. If p = x + y + z, q = y + z, r = z then the value of ∂(p,q,r)/∂(x,y,z) is","options":["−1","1","0","2"],"correct":1},
        {"text":"17. If u = 3x²yz + 4xz - 7, then the value of u_xx at (1,1,0) is","options":["4","0","3","5"],"correct":1},
        {"text":"18. If u = x² - y², x = 2r - 3s + 4, y = −r + 8s - 5 then ∂u/∂r =","options":["4x - 2y","0","x - y","4x + 2y"],"correct":3},
        {"text":"19. If u = 5(x^4)y - 7xyz + 9xy, then the value of f_xx at (1,0,1) is","options":["21","11","22","0"],"correct":2},
        {"text":"20. Given f_xx = 6x, f_xy = 0, f_yy = 6y then the stationary point (−1, 2) of f is","options":["A point of maximum","A point of minimum","a saddle point","Can't decide"],"correct":2}
      ]
    }
  ];
}

// Maths Unit 5: Multiple Integrals
function getMathUnit5() {
  return [
    {
      id: "math-u5",
      subject: "Maths",
      unit: 5,
      name: "Unit 5 - Multiple Integrals",
      questions: [
        {"text":"1. The value of ∫₀¹ ∫₀ˣ dy dx is","options":["1","2","0","1/2"],"correct":3},
        {"text":"2. The value of ∫₀¹ ∫₀^√x dydx =","options":["2/3","3/2","1/3","3"],"correct":0},
        {"text":"3. The value of ∫₀^(π/2) ∫₁² r dr dθ =","options":["π/4","π/2","3π/2","3π/4"],"correct":3},
        {"text":"4. Which of the following formula can be used to find area of a plane region in the cartesian form?","options":["A = ∬ x dx dy","A = ∬ y dx dy","A = ∬ f(x,y) dx dy","A = ∬ dx dy"],"correct":3},
        {"text":"5. The value of ∫₋₁¹ ∫₀¹ ∫₋₁⁰ dx dy dz =","options":["2","0","-1","1"],"correct":0},
        {"text":"6. ∫₀¹ ∫₀^(x^2) dy dx represents","options":["The area bounded by the parabola y = x², the line x = 1 and the x-axis","The area bounded by the parabolas y = x² and y² = x","The area bounded by the parabola y = x², the line y = 1 and the y = axis","The area bounded by the parabola y = x², the line y = 1 and the x = axis"],"correct":0},
        {"text":"7. ∫₀¹ ∫₀ˣ eʸ dy dx =","options":["e + 2","e","e - 2","2e"],"correct":2},
        {"text":"8. The value of ∫₀^c ∫₀^b ∫₀^a dz dy dx is","options":["ab","c","ab/2c","abc"],"correct":3},
        {"text":"9. Area of a region R in terms of polar co-ordinate is","options":["A = ∬_R r dr dθ","A = ∬_R dr dθ","A = ∬_R r² dr dθ","A = ∬_R (r + 1) dr dθ"],"correct":0},
        {"text":"10. The value of ∫₀¹ ∫₀² xy dx dy is","options":["2","4","0","1"],"correct":3},
        {"text":"11. After changing the order of integration, the integral value of ∫₀^∞ ∫ₓ^∞ e^(-y)/y dy dx is same as","options":["∫₀^∞ ∫₀^y (e^(-y))/y dx.dy","∫₀^∞ ∫₀^∞ e^(-y)/y dx.dy","∫₀^x ∫₀^y e^(-y)/y dx.dy","∫₀^1 ∫ₓ^∞ e^(-y)/y dx.dy"],"correct":0},
        {"text":"12. In polar form, the integral ∫₀^∞ ∫₀^∞ e^(-(x²+y²)) dxdy is equal to","options":["∫₀^(π/2) ∫₀^∞ e^(-r²) r dr dθ","∫₀^(2π) ∫₀^∞ e^(-r²) dr dθ","∫₀^(π/2) ∫₀^∞ e^(-(r² + θ²)) dr dθ","∫₀^π ∫₀^∞ e^(-r) r dr dθ"],"correct":0},
        {"text":"13. The value of Γ(1/2) =","options":["√π/2","√π","√π/3","π/2"],"correct":1},
        {"text":"14. Which of the following is true?","options":["Γ(n) = Γ(n+1)","Γ(n+1) = nΓ(n)","Γ(n+1) = n + 2Γ(n)","Γ(n+2) = nΓ(n)"],"correct":1},
        {"text":"15. The value of ∫₀^(π/2) sin³x cos^4 x dx is","options":["3π/280","2/35","π√π/35","35/27"],"correct":1},
        {"text":"16. The value of β(3, 2) is:","options":["1/12","1/2","1/10","1/24"],"correct":0},
        {"text":"17. For any m > 0, β(m, 1) =","options":["1","m","0","1/m"],"correct":3},
        {"text":"18. If m, n > 0 then β(m,n+1)/β(m+1,n) equals","options":["m/n","n/m","1","0"],"correct":1},
        {"text":"19. The value β(1/2, 1/2) is","options":["1","-1","π","√π"],"correct":2},
        {"text":"20. The value of ∫₀^∞ e^(-x²) dx is","options":["√π","(√π)/2","√π/2","π/2"],"correct":1}
      ]
    }
  ];
}

function getESSQuizzes() {
  return [
    {
      id: "ess-u1",
      subject: "ESS",
      unit: 1,
      name: "Unit 1",
      note: "The answer key has been crosschecked! ;))",
      questions: [
        {
        "text": "Which of the following is not an abiotic component of an ecosystem?",
        "options": [
            "Bacteria",
            "Soil",
            "Water",
            "Temperature"
        ],
        "correct": 0
    },
    {
        "text": "In the 10% law of energy flow, if plants capture 10,000 kcal of energy, how much will be available to herbivores?",
        "options": [
            "10 kcal",
            "5,000 kcal",
            "1000 kcal",
            "1,000 kcal"
        ],
        "correct": 2
    },
    {
        "text": "Which of the following is a biotic component of an ecosystem?",
        "options": [
            "Temperature",
            "Fungi",
            "Light",
            "Water"
        ],
        "correct": 1
    },
    {
        "text": "The primary source of energy driving ecological cycles is:",
        "options": [
            "Soil minerals",
            "Solar radiation",
            "Water cycle",
            "Wind"
        ],
        "correct": 1
    },
    {
        "text": "The second law of thermodynamics explains why:",
        "options": [
            "Energy transfer between trophic levels is inefficient",
            "Energy can be recycled in ecosystems",
            "Decomposers cannot recycle minerals",
            "Nutrients are lost in food chains"
        ],
        "correct": 0
    },
    {
        "text": "Which ecosystem has the highest net primary productivity per unit area?",
        "options": [
            "Open ocean",
            "Tropical rainforest",
            "Desert scrub",
            "Coral reefs"
        ],
        "correct": 1
    },
    {
        "text": "The pyramids of number in a grassland ecosystem is usually:",
        "options": [
            "Irregular",
            "Inverted",
            "Upright",
            "Spindle-shaped"
        ],
        "correct": 2
    },
    {
        "text": "Which one of the following statements is false?",
        "options": [
            "Herbivores are primary consumers",
            "Energy flow in an ecosystem is unidirectional",
            "Matter cycles within an ecosystem",
            "Decomposers are absent in aquatic ecosystems"
        ],
        "correct": 3
    },
    {
        "text": "A self-sustaining natural ecosystem is:",
        "options": [
            "Garden",
            "Agricultural field",
            "Pond",
            "Aquarium"
        ],
        "correct": 2
    },
    {
        "text": "Which process in the ecosystem directly connects biotic and abiotic components?",
        "options": [
            "Predation",
            "Competition",
            "Parasitism",
            "Photosynthesis"
        ],
        "correct": 3
    },
    {
        "text": "Which ecological pyramid can never be inverted?",
        "options": [
            "Pyramid of energy",
            "All pyramids",
            "Pyramid of biomass",
            "Pyramid of number"
        ],
        "correct": 0
    },
    {
        "text": "In a forest ecosystem, primary consumers are:",
        "options": [
            "Omnivores",
            "Decomposers",
            "Herbivores",
            "Carnivores"
        ],
        "correct": 2
    },
    {
        "text": "The most stable ecosystem is:",
        "options": [
            "Forest",
            "Ocean",
            "Grassland",
            "Desert"
        ],
        "correct": 1
    },
    {
        "text": "Which of the following represents the correct sequence of energy flow?",
        "options": [
            "Sun \u2192 Producer \u2192 Secondary consumer \u2192 Primary consumer \u2192 Decomposer",
            "Sun \u2192 Primary consumer \u2192 Producer \u2192 Decomposer \u2192 Secondary consumer",
            "Producer \u2192 Sun \u2192 Primary consumer \u2192 Secondary consumer \u2192 Decomposer",
            "Sun \u2192 Producer \u2192 Primary consumer \u2192 Secondary consumer \u2192 Decomposer"
        ],
        "correct": 3
    },
    {
        "text": "Which term refers to the maximum energy available to a consumer population after respiration losses of producers?",
        "options": [
            "Biomass productivity",
            "Gross primary productivity (GPP)",
            "Secondary productivity",
            "Net primary productivity (NPP)"
        ],
        "correct": 3
    },
    {
        "text": "In ecological succession, the first species to colonize a barren area are called:",
        "options": [
            "Pioneer species",
            "Climax community",
            "Secondary species",
            "Keystone species"
        ],
        "correct": 0
    },
    {
        "text": "The ecosystem where decomposers play the most significant role in recycling nutrients is:",
        "options": [
            "Tundra",
            "Desert",
            "Open ocean",
            "Forest floor"
        ],
        "correct": 3
    },
    {
        "text": "Which factor limits energy flow efficiency between trophic levels?",
        "options": [
            "Abundance of producers",
            "Herbivore population size",
            "Nutrient cycling",
            "Heat loss through respiration"
        ],
        "correct": 3
    },
    {
        "text": "The sequence of organisms through which energy flows in an ecosystem is called:",
        "options": [
            "Ecological succession",
            "Food web",
            "Food pyramid",
            "Food chain"
        ],
        "correct": 3
    },
    {
        "text": "Which of the following represents a grazing food chain?",
        "options": [
            "Grass \u2192 Grasshopper \u2192 Frog \u2192 Snake",
            "Dead plants \u2192 Fungi \u2192 Bacteria",
            "Algae \u2192 Zooplankton \u2192 Fish",
            "Lion \u2192 Hyena \u2192 Vulture"
        ],
        "correct": 0
    },
    {
        "text": "The interconnected network of food chains in an ecosystem is known as:",
        "options": [
            "Food web",
            "Food pyramid",
            "Trophic level",
            "Food chain"
        ],
        "correct": 0
    },
    {
        "text": "In a food chain, the green plants are always:",
        "options": [
            "Producers",
            "Secondary consumers",
            "Decomposers",
            "Primary consumers"
        ],
        "correct": 0
    },
    {
        "text": "The largest artificial ecosystem on Earth is:",
        "options": [
            "Urban cities",
            "Reservoirs",
            "Aquarium",
            "Agricultural fields"
        ],
        "correct": 3
    },
    {
        "text": "Which ecological pyramid is always upright?",
        "options": [
            "Pyramid of energy",
            "All pyramids",
            "Pyramid of biomass",
            "Pyramid of number"
        ],
        "correct": 0
    },
    {
        "text": "In a food pyramid, the largest number of organisms is found at the:",
        "options": [
            "Top carnivore level",
            "Producer level",
            "Tertiary consumer level",
            "Secondary consumer level"
        ],
        "correct": 1
    },
    {
        "text": "Which of the following organisms occupies the highest trophic level in a food chain?",
        "options": [
            "Top carnivores",
            "Decomposers",
            "Herbivores",
            "Producers"
        ],
        "correct": 0
    },
    {
        "text": "In a detritus food chain, the primary source of energy is:",
        "options": [
            "Herbivores",
            "Producers",
            "Sunlight",
            "Dead organic matter"
        ],
        "correct": 3
    },
    {
        "text": "Which food chain correctly shows the flow of energy in a pond ecosystem?",
        "options": [
            "Zooplankton \u2192 Phytoplankton \u2192 Small fish \u2192 Large fish",
            "Phytoplankton \u2192 Small fish \u2192 Zooplankton \u2192 Large fish",
            "Large fish \u2192 Small fish \u2192 Zooplankton \u2192 Phytoplankton",
            "Phytoplankton \u2192 Zooplankton \u2192 Small fish \u2192 Large fish"
        ],
        "correct": 3
    },
    {
        "text": "Why does the pyramid of energy never get inverted?",
        "options": [
            "Biomass is always constant",
            "Energy flows in cycles",
            "Energy decreases at each trophic level",
            "Number of organisms increases at higher levels"
        ],
        "correct": 2
    },
    {
        "text": "In a food web, organisms that feed on both plants and animals are called:",
        "options": [
            "Carnivores",
            "Producers",
            "Omnivores",
            "Herbivores"
        ],
        "correct": 2
    },
    {
        "text": "Which ecological pyramid may sometimes appear inverted?",
        "options": [
            "Pyramid of biomass",
            "All pyramids",
            "Pyramid of numbers",
            "Pyramid of energy"
        ],
        "correct": 0
    },
    {
        "text": "The amount of energy transferred from one trophic level to the next is approximately:",
        "options": [
            "10%",
            "50%",
            "25%",
            "1%"
        ],
        "correct": 0
    },
    {
        "text": "The lion in a grassland food chain is an example of:",
        "options": [
            "Tertiary consumer",
            "Primary consumer",
            "Secondary consumer",
            "Producer"
        ],
        "correct": 0
    },
    {
        "text": "The flow of energy in an ecosystem is always:",
        "options": [
            "Reversible",
            "Linear",
            "Multidirectional",
            "Cyclic"
        ],
        "correct": 1
    },
    {
        "text": "Food webs provide more stability to the ecosystem than food chains because:",
        "options": [
            "They have fewer trophic levels",
            "They depend only on producers",
            "They are shorter than food chains",
            "They offer alternative pathways for energy flow"
        ],
        "correct": 3
    },
    {
        "text": "The variety of life forms at all levels of biological organization is called:",
        "options": [
            "Biomass",
            "Ecosystem",
            "Ecology",
            "Biodiversity"
        ],
        "correct": 3
    },
    {
        "text": "Which type of biodiversity refers to variations within the same species?",
        "options": [
            "Habitat diversity",
            "Species diversity",
            "Genetic diversity",
            "Ecosystem diversity"
        ],
        "correct": 2
    },
    {
        "text": "Which type of biodiversity refers to the variety of species in a given area?",
        "options": [
            "Ecosystem diversity",
            "Genetic diversity",
            "Population diversity",
            "Species diversity"
        ],
        "correct": 3
    },
    {
        "text": "Which type of biodiversity refers to different habitats, biotic communities, and ecological processes?",
        "options": [
            "Habitat diversity",
            "Genetic diversity",
            "Ecosystem diversity",
            "Species diversity"
        ],
        "correct": 2
    },
    {
        "text": "India is recognized as a mega-diversity nation because:",
        "options": [
            "It has only endemic species",
            "It has maximum wetlands",
            "It has the largest forests",
            "It has a wide variety of species and ecosystems"
        ],
        "correct": 3
    },
    {
        "text": "The Himalaya and Indo-Burma regions are examples of:",
        "options": [
            "Ex-situ conservation sites",
            "Genetic reserves",
            "Biodiversity hotspots",
            "Wildlife sanctuaries"
        ],
        "correct": 2
    },
    {
        "text": "Which of the following is a consumptive use value of biodiversity?",
        "options": [
            "Recreational value",
            "Fuel wood",
            "Cultural value",
            "Aesthetic value"
        ],
        "correct": 1
    },
    {
        "text": "Which of the following is a non-consumptive use value of biodiversity?",
        "options": [
            "Medicine",
            "Timber",
            "Food",
            "Ecotourism"
        ],
        "correct": 3
    },
    {
        "text": "The greatest threat to biodiversity is:",
        "options": [
            "Habitat loss",
            "Medicinal plant use",
            "Ecotourism",
            "Ex-situ conservation"
        ],
        "correct": 0
    },
    {
        "text": "Which of the following ecosystems has the highest productivity?",
        "options": [
            "Grassland",
            "Tundra",
            "Estuary",
            "Desert"
        ],
        "correct": 2
    },
    {
        "text": "The species found only in a particular area and nowhere else are called:",
        "options": [
            "Endemic species",
            "Vulnerable species",
            "Exotic species",
            "Endangered species"
        ],
        "correct": 0
    },
    {
        "text": "Which of the following is NOT a threat to biodiversity?",
        "options": [
            "Poaching of wildlife",
            "Ex-situ conservation",
            "Man-wildlife conflict",
            "Habitat destruction"
        ],
        "correct": 1
    },
    {
        "text": "Which biodiversity hotspot in India is richest in endemism?",
        "options": [
            "Gangetic plains",
            "Sundarbans",
            "Indo-Burma region",
            "Himalaya"
        ],
        "correct": 2
    },
    {
        "text": "Which of the following represents the option value of biodiversity?",
        "options": [
            "Spiritual value of biodiversity",
            "Future potential use of biodiversity",
            "Cultural value of biodiversity",
            "Current use of biodiversity"
        ],
        "correct": 1
    },
    {
        "text": "The Western Ghats are a hotspot of biodiversity because they:",
        "options": [
            "Harbor a large number of endemic species",
            "Are rich in minerals",
            "Are densely populated",
            "Are used for agriculture"
        ],
        "correct": 0
    },
    {
        "text": "Which international agreement focuses on the conservation of biodiversity?",
        "options": [
            "Kyoto Protocol",
            "Paris Agreement",
            "Montreal Protocol",
            "Convention on Biological Diversity (CBD)"
        ],
        "correct": 3
    },
    {
        "text": "Which Indian state is part of both the Indo-Burma and Himalaya hotspots?",
        "options": [
            "Kerala",
            "Arunachal Pradesh",
            "Rajasthan",
            "Maharashtra"
        ],
        "correct": 1
    },
    {
        "text": "Which of the following is an example of in-situ conservation of biodiversity?",
        "options": [
            "Botanical garden",
            "Seed bank",
            "National park",
            "Zoo"
        ],
        "correct": 2
    },
    {
        "text": "The IUCN Red List provides information about:",
        "options": [
            "Types of ecosystems",
            "Levels of biodiversity",
            "Agricultural practices",
            "Conservation status of species"
        ],
        "correct": 3
    },
    {
        "text": "The ethical value of biodiversity refers to:",
        "options": [
            "Commercial use of species",
            "Food and medicine",
            "Recreation",
            "The right of all species to exist"
        ],
        "correct": 3
    },
    {
        "text": "Which level of consumers directly depends on green plants for energy?",
        "options": [
            "Tertiary consumers",
            "Quaternary consumers",
            "Primary consumers",
            "Secondary consumers"
        ],
        "correct": 2
    },
    {
        "text": "Overexploitation of resources primarily leads to:",
        "options": [
            "Formation of new species",
            "Loss of biodiversity",
            "Increase in biodiversity",
            "Stabilization of ecosystems"
        ],
        "correct": 1
    },
    {
        "text": "The term 'Ecosystem' was first coined by:",
        "options": [
            "A.G. Tansley",
            "Charles Darwin",
            "Odum",
            "Ernst Haeckel"
        ],
        "correct": 0
    },
    {
        "text": "The word 'Ecology' was first coined by:",
        "options": [
            "Ernst Haeckel",
            "A.G. Tansley",
            "Charles Elton",
            "Linnaeus"
        ],
        "correct": 0
    },
    {
        "text": "The root word 'Eco' in Ecology and Ecosystem is derived from Greek 'Oikos', meaning:",
        "options": [
            "Nature",
            "Organism",
            "Environment",
            "House or dwelling place"
        ],
        "correct": 3
    },
    {
        "text": "Ecology is mainly concerned with:",
        "options": [
            "Interactions between organisms and their environment",
            "Genetic variations",
            "Geological processes",
            "Evolution of organisms"
        ],
        "correct": 0
    },
    {
        "text": "The relationship between Ecology and Ecosystem can be defined as:",
        "options": [
            "They are unrelated concepts",
            "Ecology is smaller than an Ecosystem",
            "Ecology studies interactions, Ecosystem is the structural and functional unit",
            "Ecosystem creates species, Ecology destroys them"
        ],
        "correct": 2
    },
    {
        "text": "In an ecosystem, which organisms return nutrients back to the soil?",
        "options": [
            "Primary consumers",
            "Decomposers",
            "Secondary consumers",
            "Producers"
        ],
        "correct": 1
    },
    {
        "text": "Which one of the following is a man-made/artificial ecosystem?",
        "options": [
            "Aquarium",
            "Grassland",
            "Forest",
            "Pond"
        ],
        "correct": 0
    },
    {
        "text": "The source of all energy in an ecosystem is:",
        "options": [
            "Sunlight",
            "Water",
            "Soil nutrients",
            "Oxygen"
        ],
        "correct": 0
    },
    {
        "text": "Which organization monitors environmental issues globally?",
        "options": [
            "UNESCO",
            "UNICEF",
            "WHO",
            "UNEP"
        ],
        "correct": 3
    },
    {
        "text": "Which term refers to the variety of life on Earth?",
        "options": [
            "Biodiversity",
            "Conservation",
            "Habitat",
            "Ecology"
        ],
        "correct": 0
    },
    {
        "text": "What does the 3Rs principle stand for?",
        "options": [
            "Rebuild, Reuse, Reboot",
            "Reduce, Recycle, Recover",
            "Reduce, Reuse, Recycle",
            "Recycle, Reuse, Repeat"
        ],
        "correct": 2
    },
    {
        "text": "The Environment (Protection) Act was enacted in which year?",
        "options": [
            "1986",
            "2000",
            "1972",
            "1992"
        ],
        "correct": 0
    },
    {
        "text": "World Environment Day is celebrated on:",
        "options": [
            "March 21",
            "June 5",
            "April 22",
            "December 1"
        ],
        "correct": 1
    },
    {
        "text": "The Environment (Protection) Act was enacted after which global event?",
        "options": [
            "Stockholm Conference",
            "Kyoto Protocol",
            "Rio Earth Summit",
            "Bhopal Gas Tragedy"
        ],
        "correct": 3
    },
    {
        "text": "The most common indicator of water pollution is:",
        "options": [
            "pH",
            "Dissolved Oxygen",
            "Salinity",
            "Conductivity"
        ],
        "correct": 1
    },
    {
        "text": "Which parameter indicates the amount of oxygen required by microorganisms to decompose organic matter?",
        "options": [
            "COD",
            "TOC",
            "BOD",
            "DO"
        ],
        "correct": 2
    },
    {
        "text": "COD in water represents:",
        "options": [
            "Oxygen dissolved in water",
            "Oxygen required to oxidize organic & inorganic matter chemically",
            "Oxygen used by microorganisms",
            "Oxygen consumed by fish"
        ],
        "correct": 1
    },
    {
        "text": "Which type of waste increases BOD levels in water?",
        "options": [
            "Plastic waste",
            "Salts",
            "Heavy metals",
            "Organic waste"
        ],
        "correct": 3
    },
    {
        "text": "High BOD in a river indicates:",
        "options": [
            "Heavy organic pollution",
            "Low organic load",
            "Good water quality",
            "High dissolved oxygen"
        ],
        "correct": 0
    },
    {
        "text": "Dissolved Oxygen (DO) is essential for:",
        "options": [
            "Reducing hardness",
            "Maintaining pH",
            "Neutralizing toxins",
            "Aquatic life survival"
        ],
        "correct": 3
    },
    {
        "text": "Typical BOD of clean drinking water is:",
        "options": [
            "50 mg/L",
            "100 mg/L",
            "< 1 mg/L",
            "10 mg/L"
        ],
        "correct": 2
    },
    {
        "text": "When sewage is discharged into water, DO levels:",
        "options": [
            "Become zero immediately",
            "Remain constant",
            "Increase",
            "Decrease"
        ],
        "correct": 3
    },
    {
        "text": "The presence of high COD compared to BOD indicates:",
        "options": [
            "Presence of toxic pollutants",
            "No pollution",
            "Absence of chemicals",
            "Only biodegradable waste"
        ],
        "correct": 0
    },
    {
        "text": "Major source of organic pollution in rivers is:",
        "options": [
            "Industrial salts",
            "Domestic sewage",
            "Mining",
            "Thermal pollution"
        ],
        "correct": 1
    },
    {
        "text": "In a polluted river, DO levels are usually:",
        "options": [
            "> 20 mg/L",
            "8\u201310 mg/L",
            "< 4 mg/L",
            "12\u201315 mg/L"
        ],
        "correct": 2
    },
    {
        "text": "Eutrophication of lakes is mainly due to:",
        "options": [
            "Low COD",
            "High DO",
            "Neutral pH",
            "Excess nutrients (N, P)"
        ],
        "correct": 3
    },
    {
        "text": "Which unit is used to express BOD and COD?",
        "options": [
            "%",
            "mg/L",
            "g/L",
            "ppm"
        ],
        "correct": 1
    },
    {
        "text": "DO in water is replenished mainly by:",
        "options": [
            "Sedimentation",
            "Photosynthesis & Atmospheric diffusion",
            "Oxidation",
            "Decomposition"
        ],
        "correct": 1
    },
    {
        "text": "The self-purification of rivers is due to:",
        "options": [
            "Evaporation",
            "Acidification",
            "Re-aeration & microbial degradation",
            "COD increase"
        ],
        "correct": 2
    },
    {
        "text": "Which is more rapid as a test for pollution?",
        "options": [
            "COD test",
            "DO test",
            "pH test",
            "BOD test"
        ],
        "correct": 0
    },
    {
        "text": "If BOD = 300 mg/L in wastewater, the water quality is:",
        "options": [
            "Moderately polluted",
            "Potable",
            "Highly polluted",
            "Clean"
        ],
        "correct": 2
    },
    {
        "text": "The most important parameter for measuring organic pollution load is:",
        "options": [
            "Turbidity",
            "Hardness",
            "Alkalinity",
            "BOD"
        ],
        "correct": 3
    },
    {
        "text": "The major pollutant responsible for acid rain is:",
        "options": [
            "CO\u2082",
            "CH\u2084",
            "SO\u2082",
            "O\u2083"
        ],
        "correct": 2
    },
    {
        "text": "Photochemical smog is mainly caused by:",
        "options": [
            "O\u2082 and N\u2082",
            "CO\u2082 and SO\u2082",
            "NOx and hydrocarbons",
            "CO and CO\u2082"
        ],
        "correct": 2
    },
    {
        "text": "The Air Quality Index (AQI) indicates:",
        "options": [
            "Temperature variation",
            "Level of air pollution affecting health",
            "Wind speed",
            "Rainfall prediction"
        ],
        "correct": 1
    },
    {
        "text": "The most harmful type of particulate matter for human lungs is:",
        "options": [
            "Dust particles > 100 \u00b5m",
            "PM10",
            "PM2.5",
            "PM100"
        ],
        "correct": 2
    },
    {
        "text": "The disease 'Black lung disease' is associated with:",
        "options": [
            "Lead poisoning",
            "Tobacco smoke",
            "Coal miners (particulates)",
            "Asbestos"
        ],
        "correct": 2
    },
    {
        "text": "Ozone in the stratosphere is:",
        "options": [
            "Beneficial, absorbs UV rays",
            "Harmful, greenhouse gas",
            "Cause of smog",
            "A heavy metal"
        ],
        "correct": 0
    },
    {
        "text": "Ozone in the troposphere is:",
        "options": [
            "Harmful air pollutant",
            "Neutral gas",
            "Protective layer",
            "Not significant"
        ],
        "correct": 0
    },
    {
        "text": "Carbon monoxide pollution mainly affects:",
        "options": [
            "Oxygen transport in blood",
            "Nervous system",
            "Vision",
            "Bones"
        ],
        "correct": 0
    },
    {
        "text": "The main pollutant from automobiles is:",
        "options": [
            "Methane",
            "CFCs",
            "Carbon monoxide",
            "Sulphur dioxide"
        ],
        "correct": 2
    },
    {
        "text": "Which gas causes respiratory irritation and bronchitis?",
        "options": [
            "CO\u2082",
            "SO\u2082",
            "H\u2082",
            "CH\u2084"
        ],
        "correct": 1
    },
    {
        "text": "Which of the following is a greenhouse gas?",
        "options": [
            "Ar",
            "N\u2082",
            "O\u2082",
            "CO\u2082"
        ],
        "correct": 3
    },
    {
    "text": "The Bhopal gas tragedy (1984) was caused by leakage of:",
    "options": [
      "SO₂",
      "Ammonia",
      "Chlorine",
      "Methyl isocyanate (MIC)"
    ],
    "correct": 3
  },
  {
    "text": "Lead pollution in air mainly comes from:",
    "options": [
      "Soil erosion",
      "Forest fires",
      "Old vehicle exhaust (leaded petrol)",
      "Nuclear plants"
    ],
    "correct": 2
  },
  {
    "text": "The colorless, odorless, toxic gas that binds to hemoglobin is:",
    "options": [
      "Methane",
      "Nitrous oxide",
      "Sulphur dioxide",
      "Carbon monoxide"
    ],
    "correct": 3
  },
  {
    "text": "AQI value above 400 indicates:",
    "options": [
      "Good air quality",
      "Moderate air quality",
      "Severe pollution",
      "Satisfactory"
    ],
    "correct": 2
  },
  {
    "text": "Which pollutant damages the nervous system, especially in children?",
    "options": [
      "SO₂",
      "CO₂",
      "O₃",
      "Lead"
    ],
    "correct": 3
  },
  {
    "text": "The major cause of soil pollution is:",
    "options": [
      "Waterlogging",
      "Soil organisms",
      "Wind erosion",
      "Excessive use of chemicals (pesticides, fertilizers)"
    ],
    "correct": 3
  },
  {
    "text": "Soil pollution by heavy metals mainly comes from:",
    "options": [
      "Oxygen depletion",
      "Biomass burning",
      "Industrial effluents",
      "Acid rain"
    ],
    "correct": 2
  },
  {
    "text": "Excess nitrate in soil leads to:",
    "options": [
      "Ozone depletion",
      "Soil erosion",
      "Groundwater pollution",
      "Acid rain"
    ],
    "correct": 2
  },
  {
    "text": "Which of the following is not a biodegradable solid waste?",
    "options": [
      "Plastic",
      "Food waste",
      "Paper",
      "Wood"
    ],
    "correct": 0
  },
  {
    "text": "Municipal solid waste (MSW) in India is largely composed of:",
    "options": [
      "Metal",
      "Glass",
      "Organic matter",
      "Plastic"
    ],
    "correct": 2
  },
  {
    "text": "The process of controlled burning of solid waste at high temperatures is:",
    "options": [
      "Landfilling",
      "Composting",
      "Vermiculture",
      "Incineration"
    ],
    "correct": 3
  },
  {
    "text": "The process of converting organic waste into manure is:",
    "options": [
      "Gasification",
      "Recycling",
      "Incineration",
      "Composting"
    ],
    "correct": 3
  },
  {
    "text": "Sanitary landfills are used for:",
    "options": [
      "Soil erosion control",
      "Irrigation",
      "Safe disposal of solid waste",
      "Mining"
    ],
    "correct": 2
  },
  {
    "text": "Biomedical waste should be disposed of by:",
    "options": [
      "Open dumping",
      "Landfilling",
      "Composting",
      "Incineration"
    ],
    "correct": 3
  },
  {
    "text": "Which is considered hazardous waste?",
    "options": [
      "E-waste",
      "Food waste",
      "Yard waste",
      "Paper waste"
    ],
    "correct": 0
  },
  {
    "text": "E-waste mainly contains:",
    "options": [
      "Harmless salts",
      "Toxic heavy metals and plastics",
      "Pure biodegradable compounds",
      "Only organic matter"
    ],
    "correct": 1
  },
  {
    "text": "Which metal is most common in e-waste?",
    "options": [
      "Sodium",
      "Potassium",
      "Calcium",
      "Lead"
    ],
    "correct": 3
  },
  {
    "text": "Mercury pollution in soil is commonly associated with:",
    "options": [
      "Textile industry",
      "Forest fires",
      "Electronic waste",
      "Agriculture"
    ],
    "correct": 2
  },
  {
    "text": "The best method of managing biodegradable solid waste is:",
    "options": [
      "Deep burial",
      "Burning",
      "Open dumping",
      "Composting"
    ],
    "correct": 3
  },
  {
    "text": "Which electronic device contributes the maximum to e-waste in India?",
    "options": [
      "Mobile phones & computers",
      "Refrigerators",
      "Air conditioners",
      "Printers"
    ],
    "correct": 0
  },
  {
    "text": "Which method is most eco-friendly for solid waste management?",
    "options": [
      "Reduce, Reuse, Recycle (3Rs)",
      "Incineration",
      "Landfilling",
      "Open dumping"
    ],
    "correct": 0
  },
  {
    "text": "Which of the following pollutants is most commonly associated with agricultural runoff?",
    "options": [
      "Nitrates and phosphates",
      "Asbestos",
      "Lead",
      "Mercury"
    ],
    "correct": 0
  },
  {
    "text": "What is eutrophication?",
    "options": [
      "Removal of pollutants from water",
      "Depletion of nutrients in water",
      "Increase in oxygen levels in water",
      "Excessive growth of algae due to nutrient pollution"
    ],
    "correct": 3
  },
  {
    "text": "The presence of which of the following in drinking water indicates contamination by human or animal waste?",
    "options": [
      "Nitrates",
      "Iron",
      "Escherichia coli (E. coli)",
      "Chlorine"
    ],
    "correct": 2
  },
  {
    "text": "Acid rain is a type of water pollution caused mainly by:",
    "options": [
      "Methane and hydrogen",
      "Sulfur dioxide and nitrogen oxides",
      "Carbon monoxide and nitrogen",
      "Oxygen and helium"
    ],
    "correct": 1
  },
  {
    "text": "The process of removing salt from seawater is called:",
    "options": [
      "Chlorination",
      "Filtration",
      "Desalination",
      "Sedimentation"
    ],
    "correct": 2
  },
  {
    "text": "Which of these is not a water-borne disease?",
    "options": [
      "Dysentery",
      "Cholera",
      "Typhoid",
      "Malaria"
    ],
    "correct": 3
  },
  {
    "text": "Point source pollution refers to pollution that:",
    "options": [
      "Comes from rain",
      "Has no specific origin",
      "Can be traced to a specific location",
      "Comes from the atmosphere"
    ],
    "correct": 2
  },
  {
    "text": "Which of these is a biological method of water purification?",
    "options": [
      "Reverse osmosis",
      "Boiling",
      "Activated sludge process",
      "Chlorination"
    ],
    "correct": 2
  },
  {
    "text": "Pesticides and fertilizers are primarily responsible for:",
    "options": [
      "Soil pollution",
      "Increasing biodiversity",
      "Improving soil texture",
      "Erosion control"
    ],
    "correct": 0
  },
  {
    "text": "Which of the following is a biodegradable pollutant?",
    "options": [
      "Glass",
      "Paper",
      "DDT",
      "Plastic"
    ],
    "correct": 1
  },
  {
    "text": "What is bioremediation?",
    "options": [
      "Use of microorganisms to clean pollutants",
      "Soil erosion control",
      "Burning of waste",
      "Use of chemicals to remove pollution"
    ],
    "correct": 0
  },
  {
    "text": "Landfills are a source of:",
    "options": [
      "Soil contamination",
      "Soil improvement",
      "Groundwater recharge",
      "Pest control"
    ],
    "correct": 0
  },
  {
    "text": "What is leaching in soil?",
    "options": [
      "Fertilizer application",
      "Addition of humus",
      "Removal of nutrients by water",
      "Aeration of soil"
    ],
    "correct": 2
  },
  {
    "text": "What is smog primarily composed of?",
    "options": [
      "Water vapor and dust",
      "Ozone and carbon dioxide",
      "Smoke and fog",
      "Nitrogen and oxygen"
    ],
    "correct": 2
  },
  {
    "text": "Which of the following is a greenhouse gas contributing to global warming?",
    "options": [
      "Nitrogen",
      "Argon",
      "Neon",
      "Methane"
    ],
    "correct": 3
  },
  {
    "text": "What is the effect of ozone depletion?",
    "options": [
      "Increased greenhouse effect",
      "Increased ultraviolet radiation reaching Earth",
      "Decreased rainfall",
      "More acid rain"
    ],
    "correct": 1
  },
  {
    "text": "Which unit is commonly used to measure air pollution levels (such as particulate matter concentration)?",
    "options": [
      "Micrograms per cubic meter (µg/m³)",
      "Hertz (Hz)",
      "Decibel (dB)",
      "Watts (W)"
    ],
    "correct": 0
  },
  {
    "text": "Which of the following is a natural source of air pollution?",
    "options": [
      "Factory emissions",
      "Volcanic eruptions",
      "Burning fossil fuels",
      "Automobile exhaust"
    ],
    "correct": 1
  },
  {
    "text": "Which unit is used to measure noise levels?",
    "options": [
      "Newton",
      "Watt",
      "Hertz",
      "Decibel (dB)"
    ],
    "correct": 3
  },
  {
    "text": "What noise level is generally considered the threshold for harmful noise?",
    "options": [
      "60 dB",
      "30 dB",
      "85 dB",
      "120 dB"
    ],
    "correct": 2
  },
  {
    "text": "What does MSW stand for in waste management?",
    "options": [
      "Managed Solid Waste",
      "Mixed Solid Waste",
      "Municipal Solid Waste",
      "Medical Solid Waste"
    ],
    "correct": 2
  },
  {
    "text": "Which type of waste is classified as hazardous?",
    "options": [
      "Plastic bottles",
      "Food waste",
      "Paper waste",
      "Chemical solvents"
    ],
    "correct": 3
  },
  {
    "text": "The process of converting organic waste into nutrient-rich compost is called:",
    "options": [
      "Recycling",
      "Composting",
      "Landfilling",
      "Incineration"
    ],
    "correct": 1
  },
  {
    "text": "What is leachate?",
    "options": [
      "A type of hazardous waste",
      "Liquid formed when waste decomposes in a landfill",
      "Gas produced during incineration",
      "Solid waste material"
    ],
    "correct": 1
  },
  {
    "text": "Which international treaty deals with hazardous waste movement?",
    "options": [
      "Montreal Protocol",
      "Basel Convention",
      "Paris Agreement",
      "Kyoto Protocol"
    ],
    "correct": 1
  },
  {
    "text": "Incineration of hazardous waste primarily helps in:",
    "options": [
      "Increasing toxicity",
      "Producing compost",
      "Groundwater recharge",
      "Waste volume reduction"
    ],
    "correct": 3
  },
  {
    "text": "Which of the following is a solid waste segregation technique?",
    "options": [
      "Bulk dumping",
      "Open burning",
      "Source separation",
      "Leachate treatment"
    ],
    "correct": 2
  },
  {
    "text": "Which hazardous waste treatment process involves heating waste in the absence of oxygen?",
    "options": [
      "Landfilling",
      "Pyrolysis",
      "Incineration",
      "Composting"
    ],
    "correct": 1
  },
  {
    "text": "Which solid waste management method recovers energy from waste?",
    "options": [
      "Landfilling",
      "Composting",
      "Recycling",
      "Incineration"
    ],
    "correct": 3
  },
  {
    "text": "Burning e-waste can release:",
    "options": [
      "Chlorofluorocarbons",
      "Oxygen",
      "Carbon dioxide only",
      "Dioxins and furans"
    ],
    "correct": 3
  },
  {
    "text": "What is one of the most hazardous materials found in e-waste?",
    "options": [
      "Plastic",
      "Aluminium",
      "Glass",
      "Lead"
    ],
    "correct": 3
  },
  {
    "text": "Which international standard is commonly used for OHASMS?",
    "options": [
      "ISO 45001",
      "ISO 14001",
      "ISO 27001",
      "ISO 9001"
    ],
    "correct": 0
  },
  {
    "text": "The primary aim of OHASMS is to:",
    "options": [
      "Prevent workplace injuries and illnesses",
      "Manage environmental impact",
      "Increase production speed",
      "Improve product quality"
    ],
    "correct": 0
  },
  {
    "text": "Which international event led to the celebration of World Environment Day?",
    "options": [
      "Kyoto Protocol",
      "Stockholm Conference",
      "Paris Agreement",
      "Rio Earth Summit"
    ],
    "correct": 1
  },
  {
    "text": "Energy conservation refers to:",
    "options": [
      "Efficient and wise use of energy resources",
      "Avoiding renewable energy sources",
      "Using more energy",
      "Generating electricity using coal"
    ],
    "correct": 0
  },
  {
    "text": "Energy efficiency means:",
    "options": [
      "Using less energy to perform the same task",
      "Using energy wastefully",
      "Using more energy than required",
      "Replacing energy with fuel"
    ],
    "correct": 0
  },
  {
    "text": "Which device helps in energy conservation in homes?",
    "options": [
      "Incandescent bulb",
      "Diesel generator",
      "Ceiling fan",
      "LED light"
    ],
    "correct": 3
  },
  {
    "text": "Which energy management technique involves studying energy usage patterns?",
    "options": [
      "Fuel combustion",
      "Load shedding",
      "Billing system",
      "Energy audit"
    ],
    "correct": 3
  },
  {
    "text": "The energy conservation act in India was passed in:",
    "options": [
      "2005",
      "2001",
      "2010",
      "1995"
    ],
    "correct": 1
  },
  {
    "text": "Which body is responsible for energy efficiency in India?",
    "options": [
      "SEBI",
      "RBI",
      "ISRO",
      "BEE"
    ],
    "correct": 3
  },
  {
    "text": "Energy Star label on an appliance indicates:",
    "options": [
      "Low warranty",
      "Low price",
      "Energy efficiency",
      "Poor performance"
    ],
    "correct": 2
  },
  {
    "text": "One unit of electricity is equal to:",
    "options": [
      "1 kilowatt",
      "1 megawatt",
      "1 kilowatt-hour",
      "1 watt"
    ],
    "correct": 2
  },
  {
    "text": "Which of the following is a renewable energy source?",
    "options": [
      "Solar Energy",
      "Coal",
      "Nuclear Energy",
      "Natural Gas"
    ],
    "correct": 0
  },
  {
    "text": "Which device is used to convert sunlight directly into electricity?",
    "options": [
      "Biomass generator",
      "Photovoltaic cell",
      "Hydroelectric dam",
      "Wind turbine"
    ],
    "correct": 1
  },
  {
    "text": "Which gas is mainly responsible for the greenhouse effect?",
    "options": [
      "Nitrogen",
      "Oxygen",
      "Carbon Dioxide",
      "Helium"
    ],
    "correct": 2
  },
  {
    "text": "Which renewable energy source is generated from organic matter?",
    "options": [
      "Solar",
      "Wind",
      "Biomass",
      "Hydropower"
    ],
    "correct": 2
  },
  {
    "text": "Wind turbines convert:",
    "options": [
      "Mechanical energy into heat",
      "Solar energy into electricity",
      "Heat energy into electricity",
      "Kinetic energy into electricity"
    ],
    "correct": 3
  },
  {
    "text": "Which is the cleanest renewable energy source?",
    "options": [
      "Solar",
      "Oil",
      "Coal",
      "Natural Gas"
    ],
    "correct": 0
  },
  {
    "text": "What is biomass energy primarily derived from?",
    "options": [
      "Fossil fuels",
      "Organic matter",
      "Nuclear reactions",
      "Wind"
    ],
    "correct": 1
  },
  {
    "text": "Which gas is produced during anaerobic digestion of biomass?",
    "options": [
      "Carbon dioxide",
      "Oxygen",
      "Nitrogen",
      "Methane"
    ],
    "correct": 3
  },
  {
    "text": "Which process converts biomass into liquid biofuels?",
    "options": [
      "Photosynthesis",
      "Combustion",
      "Fermentation",
      "Gasification"
    ],
    "correct": 2
  },
  {
    "text": "Bioethanol is mainly produced from:",
    "options": [
      "Coal",
      "Solar energy",
      "Corn and sugarcane",
      "Wood"
    ],
    "correct": 2
  },
  {
    "text": "Which type of biomass energy technology produces heat and electricity directly by burning biomass?",
    "options": [
      "Gasification",
      "Combustion",
      "Fermentation",
      "Anaerobic digestion"
    ],
    "correct": 1
  },
  {
    "text": "Biodiesel is mainly produced from:",
    "options": [
      "Wood",
      "Vegetable oils and animal fats",
      "Coal",
      "Natural gas"
    ],
    "correct": 1
  },
  {
    "text": "Hydrogen fuel cells convert:",
    "options": [
      "Electrical energy into mechanical energy",
      "Mechanical energy into chemical energy",
      "Chemical energy directly into heat",
      "Chemical energy into electricity"
    ],
    "correct": 3
  },
  {
    "text": "Electrolysis of water produces hydrogen and:",
    "options": [
      "Nitrogen",
      "Methane",
      "Carbon dioxide",
      "Oxygen"
    ],
    "correct": 3
  },
  {
    "text": "What is a major challenge of using hydrogen as a fuel?",
    "options": [
      "High carbon emissions",
      "Low energy content",
      "Limited fuel availability",
      "Storage and transportation difficulties"
    ],
    "correct": 3
  },
  {
    "text": "Which of the following is NOT a common method of hydrogen production?",
    "options": [
      "Combustion",
      "Steam methane reforming",
      "Electrolysis",
      "Biomass gasification"
    ],
    "correct": 0
  },
  {
    "text": "Fuel cells require:",
    "options": [
      "Nuclear fuel",
      "Hydrogen and oxygen",
      "Coal",
      "Constant supply of fossil fuels"
    ],
    "correct": 1
  },
  {
    "text": "Tidal barrages work similarly to:",
    "options": [
      "Solar panels",
      "Hydroelectric dams",
      "Geothermal plants",
      "Wind turbines"
    ],
    "correct": 1
  },
  {
    "text": "Which country operates the largest tidal power station?",
    "options": [
      "South Korea",
      "Canada",
      "United States",
      "France"
    ],
    "correct": 0
  },
  {
    "text": "Ocean energy is considered:",
    "options": [
      "Renewable",
      "Polluting",
      "Non-renewable",
      "Fossil fuel-based"
    ],
    "correct": 0
  },
  {
    "text": "Which device is used to harness energy from ocean waves?",
    "options": [
      "Steam turbine",
      "Photovoltaic cells",
      "Oscillating water column",
      "Pelton wheel"
    ],
    "correct": 2
  },
  {
    "text": "The unit used to measure tidal range is:",
    "options": [
      "Pascals",
      "Joules",
      "Meters",
      "Kilowatts"
    ],
    "correct": 2
  },
  {
    "text": "Tidal energy is converted into electricity using:",
    "options": [
      "Solar panels",
      "Batteries",
      "Turbines",
      "Gas engines"
    ],
    "correct": 2
  },
  {
    "text": "The height difference between high tide and low tide is called:",
    "options": [
      "Wave height",
      "Tide range",
      "Tidal flow",
      "Tidal speed"
    ],
    "correct": 1
  },
  {
    "text": "What is the primary source of geothermal energy?",
    "options": [
      "Sunlight",
      "Wind movement",
      "Ocean currents",
      "Heat from Earth's interior"
    ],
    "correct": 3
  },
  {
    "text": "Which of the following best describes the source of geothermal energy?",
    "options": [
      "Burning of coal",
      "Ocean waves",
      "Radioactive decay of materials in Earth's core",
      "Photosynthesis"
    ],
    "correct": 2
  },
  {
    "text": "The first commercial geothermal power plant was established in:",
    "options": [
      "1950",
      "1904",
      "1975",
      "1864"
    ],
    "correct": 1
  },
  {
    "text": "Which layer of the Earth is the hottest and contributes most to geothermal heat?",
    "options": [
      "Outer core",
      "Inner core",
      "Mantle",
      "Crust"
    ],
    "correct": 1
  },
  {
    "text": "What type of rock is typically associated with geothermal activity?",
    "options": [
      "Limestone",
      "Metamorphic",
      "Sedimentary",
      "Igneous"
    ],
    "correct": 3
  },
  {
    "text": "Geothermal energy is found most abundantly in:",
    "options": [
      "High-altitude mountains",
      "Desert areas",
      "Volcanic regions and tectonic plate boundaries",
      "Coastal regions"
    ],
    "correct": 2
  },
  {
    "text": "The transfer of geothermal heat from the Earth's interior to the surface is primarily through:",
    "options": [
      "Convection",
      "Conduction",
      "Evaporation",
      "Radiation"
    ],
    "correct": 0
  },
  {
    "text": "Which radioactive elements are mainly responsible for geothermal heat?",
    "options": [
      "Uranium, thorium, and potassium",
      "Sodium, chlorine, and magnesium",
      "Nitrogen, oxygen, and argon",
      "Iron, carbon, and silicon"
    ],
    "correct": 0
  },
  {
    "text": "In which of the Earth's layers is geothermal energy stored?",
    "options": [
      "Hydrosphere",
      "Lithosphere",
      "Atmosphere",
      "Exosphere"
    ],
    "correct": 1
  }
      ]
    }
  ];
  // note: "The answer key has not been crosschecked, if there are any errors, pls lmk in discord"
}


function getESSUnit2Quizzes() {
  return [
    {
      id: "ess-u2",
      subject: "ESS",
      unit: 2,
      name: "Unit 2",
      note: "this quiz has been fixed and crosschecked!",
      questions: [
  {
    "text": "Q1. Sustainability focuses on:",
    "options": [
      "Profit maximization",
      "Meeting present needs without compromising future needs",
      "Future generations only",
      "Present generation only"
    ],
    "correct": 1
  },
  {
    "text": "Q2. The three main aspects of sustainability are:",
    "options": [
      "Environmental, social, economic",
      "Political, cultural, ecological",
      "Scientific, ecological, spiritual",
      "Financial, agricultural, cultural"
    ],
    "correct": 0
  },
  {
    "text": "Q3. How many Sustainable Development Goals (SDGs) are there?",
    "options": ["18", "15", "17", "16"],
    "correct": 2
  },
  {
    "text": "Q4. SDG 13 deals with:",
    "options": [
      "Gender equality",
      "Climate action",
      "Life on Land",
      "Clean water"
    ],
    "correct": 1
  },
  {
    "text": "Q5. The Montreal Protocol is related to:",
    "options": [
      "Carbon credits",
      "Ozone layer protection",
      "Solid waste management",
      "Climate change"
    ],
    "correct": 1
  },
  {
    "text": "Q6. Carbon credit is earned by:",
    "options": [
      "Reducing greenhouse gas emissions",
      "Increasing industrial waste",
      "Using more fossil fuels",
      "Importing resources"
    ],
    "correct": 0
  },
  {
    "text": "Q7. The Brundtland Commission Report (1987) is famous for:",
    "options": [
      "Definition of sustainable development",
      "Environmental accounting",
      "Carbon footprint analysis",
      "SDG targets"
    ],
    "correct": 0
  },
  {
    "text": "Q8. The Paris Agreement was signed in",
    "options": ["2016", "1992", "2015", "1987"],
    "correct": 2
  },
  {
    "text": "Q9. The water footprint measures:",
    "options": [
      "Total freshwater consumed directly and indirectly",
      "Only industrial water use",
      "Rainwater alone",
      "Ocean water level"
    ],
    "correct": 0
  },
  {
    "text": "Q10. Assertion (A): Renewable energy sources reduce greenhouse gas emissions. Reason (R): They do not emit CO₂ during operation.",
    "options": [
      "A and R true, but unrelated",
      "A and R true, R is correct explanation",
      "A false, R true",
      "A true, R false"
    ],
    "correct": 1
  },
  {
    "text": "Q11. Which is a social aspect of sustainability?",
    "options": [
      "Biodiversity",
      "Public health",
      "Recycling",
      "Energy efficiency"
    ],
    "correct": 1
  },
  {
    "text": "Q12. Kyoto Protocol is related to:",
    "options": [
      "Forest laws",
      "Greenhouse gas reduction",
      "Ozone protection",
      "Biodiversity"
    ],
    "correct": 1
  },
  {
    "text": "Q13. A carbon credit equals:",
    "options": [
      "1 kg CO₂",
      "1 tonne CO₂",
      "10 tonnes CO₂",
      "100 tonnes CO₂"
    ],
    "correct": 1
  },
  {
    "text": "Q14. Which SDG ensures “Affordable and Clean Energy”?",
    "options": ["SDG 5", "SDG 7", "SDG 6", "SDG 8"],
    "correct": 1
  },
  {
    "text": "Q15. Which is an example of climate change mitigation?",
    "options": [
      "Overfishing",
      "Afforestation",
      "Burning coal",
      "Urban sprawl"
    ],
    "correct": 1
  },
  {
    "text": "Q16. Assertion (A): SDG 14 relates to Life below Water. Reason (R): It addresses marine pollution.",
    "options": [
      "A false, R true",
      "A and R true, R is correct explanation",
      "A true, R false",
      "Both false"
    ],
    "correct": 1
  },
  {
    "text": "Q17. Which stage has highest carbon footprint in manufacturing?",
    "options": [
      "Packaging",
      "Raw material extraction",
      "Disposal",
      "Transport"
    ],
    "correct": 1
  },
  {
    "text": "Q18. The main GHG from agriculture is:",
    "options": [
      "CO₂",
      "Methane",
      "Nitrous oxide",
      "Ozone"
    ],
    "correct": 1
  },
  {
    "text": "Q19. Carbon neutrality means:",
    "options": [
      "Balancing emitted & absorbed CO₂",
      "Zero energy use",
      "Only solar energy",
      "Avoiding trees"
    ],
    "correct": 0
  },
  {
    "text": "Q20. Which SDG relates to Responsible Consumption & Production?",
    "options": ["SDG 11", "SDG 12", "SDG 13", "SDG 10"],
    "correct": 1
  },
  {
    "text": "Q21. Blue water in water footprint means:",
    "options": [
      "Surface & groundwater",
      "Rainwater",
      "Polluted water",
      "Desalinated water"
    ],
    "correct": 0
  },
  {
    "text": "Q22. Which industry is largest CO₂ emitter?",
    "options": [
      "Energy sector",
      "Transport",
      "Agriculture",
      "Tourism"
    ],
    "correct": 0
  },
  {
    "text": "Q23. ISO 14001 is related to:",
    "options": [
      "Environmental management",
      "Product safety",
      "Profit maximization",
      "Food quality"
    ],
    "correct": 0
  },
  {
    "text": "Q24. The Clean Development Mechanism (CDM) is linked to:",
    "options": [
      "Kyoto Protocol",
      "Paris Agreement",
      "Montreal Protocol",
      "Doha Amendment"
    ],
    "correct": 0
  },
  {
    "text": "Q25. Assertion (A): Paris Agreement is legally binding. Reason (R): Countries must follow strict international targets.",
    "options": [
      "A true, R false",
      "A and R true",
      "A false, R true",
      "Both false"
    ],
    "correct": 0
  },
  {
    "text": "Q26. If a factory emits 500 tonnes CO₂ and offsets 600 tonnes via afforestation, it is:",
    "options": ["Neutral", "Carbon negative", "Positive", "None"],
    "correct": 1
  },
  {
    "text": "Q27. Grey water in footprint means:",
    "options": ["Rainwater", "Household wastewater", "Water needed to dilute pollutants", "Irrigation water"],
    "correct": 2
  },
  {
    "text": "Q28. Assertion (A): EVs have zero carbon footprint. Reason (R): They produce no tailpipe emissions.",
    "options": ["A false, R true", "Both true", "A true, R false", "Both false"],
    "correct": 2
  },
  {
    "text": "Q29. Circular economy promotes:",
    "options": ["Export growth", "Reuse, recycling, repair", "Single-use plastics", "More mining"],
    "correct": 1
  },
  {
    "text": "Q30. Main challenge in SDG 6 for developing nations:",
    "options": ["Overpopulation", "High literacy", "Water scarcity", "Excess rainfall"],
    "correct": 2
  },
  {
    "text": "Q31. The precautionary principle means:",
    "options": ["Follow only rules", "Act without full certainty to prevent harm", "Wait for proof", "Reduce costs first"],
    "correct": 1
  },
  {
    "text": "Q32. Largest contributor to global warming is:",
    "options": ["Nitrous oxide", "Hydrogen", "Carbon dioxide", "Ozone"],
    "correct": 2
  },
  {
    "text": "Q33. Assertion (A): Poverty eradication is essential for sustainability. Reason (R): SDG 1 is No Poverty.",
    "options": ["A true, R false", "Both true, not explanation", "Both true, R correct explanation", "A false, R true"],
    "correct": 2
  },
  {
    "text": "Q34. Carbon trading may fail because:",
    "options": ["Encourages renewable energy", "Can be misused for greenwashing", "Encourages afforestation", "Promotes innovation"],
    "correct": 1
  },
  {
    "text": "Q35. Ecological footprint measures:",
    "options": ["Water use", "Air emissions", "Land required to sustain consumption", "Pollution"],
    "correct": 2
  },
  {
    "text": "Q36. Which SDG ensures “Life on Land”?",
    "options": ["14", "15", "16", "13"],
    "correct": 1
  },
  {
    "text": "Q37. Industrial case studies of sustainability highlight:",
    "options": ["Profit-only models", "Cleaner production, waste minimization", "More exports", "Energy-intensive growth"],
    "correct": 1
  },
  {
    "text": "Q38. One carbon credit equals reduction of:",
    "options": ["100 tonnes CO₂", "1 kg CO₂", "1 tonne CO₂", "100 g CO₂"],
    "correct": 2
  },
  {
    "text": "Q39. Which gas has highest Global Warming Potential?",
    "options": ["Methane", "N₂O", "SF₆ (Sulfur hexafluoride)", "CO₂"],
    "correct": 2
  },
  {
    "text": "Q40. Green buildings contribute to sustainability by:",
    "options": ["Reducing costs only", "Reducing energy and water consumption", "Using more steel", "Eliminating vegetation"],
    "correct": 1
  },
  {
    "text": "Q41. Environmental management systems in industries aim at:",
    "options": ["Export promotion", "Pollution prevention", "Worker reduction", "Profit maximization"],
    "correct": 1
  },
  {
    "text": "Q42. Assertion (A): Recycling reduces resource depletion. Reason (R): It increases landfill waste.",
    "options": ["Both false", "A false, R true", "Both true", "A true, R false"],
    "correct": 3
  },
  {
    "text": "Q43. Which SDG relates to “Zero Hunger”?",
    "options": ["3", "5", "2", "4"],
    "correct": 2
  },
  {
    "text": "Q44. Which is NOT a renewable energy source?",
    "options": ["Wind", "Natural gas", "Biomass", "Hydro"],
    "correct": 1
  },
  {
    "text": "Q45. The principle of “Polluter Pays” means:",
    "options": ["Victims bear costs", "Government funds cleanup", "Polluters bear cost of cleanup", "Subsidy for polluters"],
    "correct": 2
  },
  {
    "text": "Q46. Which SDG targets gender equality?",
    "options": ["6", "5", "4", "3"],
    "correct": 1
  },
  {
    "text": "Q47. Ozone depletion is mainly caused by:",
    "options": ["CO₂", "CFCs", "Dust", "Methane"],
    "correct": 1
  },
  {
    "text": "Q48. Assertion (A): Climate change is purely natural. Reason (R): Human activity does not impact climate.",
    "options": ["A false, R true", "Both true", "Both false", "A true, R false"],
    "correct": 2
  },
  {
    "text": "Q49. Assertion (A): Many Indian cities face difficulty in adopting sustainable solid waste management practices. Reason (R): This is mainly because decentralized waste segregation at source is poorly implemented due to lack of awareness and weak enforcement mechanisms.",
    "options": [
      "Both A and R are true, but R is not the correct explanation of A.",
      "A is true, but R is false.",
      "Both A and R are true, and R is the correct explanation of A.",
      "A is false, but R is true."
    ],
    "correct": 2
  },
  {
    "text": "Q50. Assertion (A): Transitioning to renewable energy in rural India is often slower despite abundant solar potential. Reason (R): Rural communities face high initial costs of solar panels, poor grid integration, and limited technical support, which reduce adoption rates.",
    "options": [
      "A is false, but R is true.",
      "Both A and R are true, but R is not the correct explanation of A.",
      "Both A and R are true, and R is the correct explanation of A.",
      "A is true, but R is false."
    ],
    "correct": 2
  },
  {
    "text": "Q51. Assertion (A): Sustainability requires balancing environmental, economic, and social dimensions. Reason (R): Focusing only on environmental protection without considering social equity or economic growth may create unsustainable trade-offs.",
    "options": [
      "A is false, but R is true.",
      "Both A and R are true, but R is not the correct explanation of A.",
      "Both A and R are true, and R is the correct explanation of A",
      "A is true, but R is false."
    ],
    "correct": 2
  },
  {
    "text": "Q52. Assertion (A): The UN Sustainable Development Goals (SDGs) provide a universal framework for achieving sustainability. Reason (R): The SDGs address only poverty eradication and ignore climate change, biodiversity, and responsible consumption.",
    "options": [
      "Both A and R are true, and R is the correct explanation of A.",
      "A is true, but R is false.",
      "Both A and R are true, but R is not the correct explanation of A.",
      "nan"
    ],
    "correct": 1
  },
  {
    "text": "Q53. Which of the following industries in India is most commonly linked to Carbon Credit generation through Clean Development Mechanism (CDM)?",
    "options": [
      "Automobile Industry",
      "Textile Sector",
      "Renewable Energy Projects",
      "IT Sector"
    ],
    "correct": 2
  },
  {
    "text": "Q54. Assertion (A): Carbon Footprint is measured in terms of equivalent CO₂ emissions. Reason (R): Different greenhouse gases (like CH₄, N₂O) are converted into CO₂ equivalents using their Global Warming Potential (GWP).",
    "options": [
      "A is false, but R is true",
      "Both A and R are true, and R is the correct explanation of A",
      "Both A and R are true, but R is not the correct explanation of A",
      "A is true, but R is false"
    ],
    "correct": 1
  },
  {
    "text": "Q55. The Water Footprint of a product considers: i) Blue water (surface/groundwater used) ii) Green water (rainwater used) iii) Grey water (polluted water requiring treatment)",
    "options": [
      "i and ii only",
      "i, ii and iii",
      "ii and iii only",
      "i and iii only"
    ],
    "correct": 1
  },
  {
    "text": "Q56. Assertion (A): Many industries adopt ISO 14001 certification for environmental management. Reason (R): ISO 14001 provides guidelines for energy efficiency but does not address waste and water management.",
    "options": [
      "Both A and R are true, and R is the correct explanation of A",
      "A is false, but R is true",
      "A is true, but R is false",
      "Both A and R are true, but R is not the correct explanation of A"
    ],
    "correct": 2
  },
  {
    "text": "Q57. Assertion (A): SDG 13 (Climate Action) is interconnected with SDG 7 (Affordable and Clean Energy). Reason (R): Transition to renewable energy directly reduces greenhouse gas emissions, thereby mitigating climate change.",
    "options": [
      "A is false, but R is true",
      "Both A and R are true, and R is the correct explanation of A",
      "A is true, but R is false",
      "Both A and R are true, but R is not the correct explanation of A"
    ],
    "correct": 1
  },
  {
    "text": "Q58. A coastal city in India experiences frequent urban flooding due to climate change–driven sea-level rise and unplanned development. Which set of interventions aligns with both SDG 11 (Sustainable Cities) and SDG 13 (Climate Action)?",
    "options": [
      "Increasing diesel pump stations for flood control",
      "Relocating industries without considering urban planning",
      "Promoting green infrastructure, rainwater harvesting, and mangrove restoration",
      "Expanding impervious roads and widening highways"
    ],
    "correct": 2
  },
  {
    "text": "Q59. Which of the following combinations correctly matches regional environmental issue – SDG intervention area – possible solution? i) Indo-Gangetic Plain – Air pollution – Adoption of clean cooking fuels ii) Sub-Saharan Africa – Water scarcity – Drip irrigation and desalination iii) Small Island Nations – Climate vulnerability – Climate-resilient infrastructure iv) Western Europe – Desertification – Afforestation of tropical forests",
    "options": [
      "i and ii only",
      "All four (i, ii, iii, iv)",
      "ii and iv only",
      "i, ii, and iii only"
    ],
    "correct": 3
  },
  {
    "text": "Q60. ISO 14000 standards are developed by:",
    "options": [
      "World Trade Organization",
      "International Organization for Standardization (ISO)",
      "World Bank",
      "United Nations"
    ],
    "correct": 1
  },
  {
    "text": "Q61. The Millennium Development Goals (MDGs) were adopted in which year?",
    "options": [
      "2015",
      "2000",
      "1992",
      "2010"
    ],
    "correct": 1
  },
  {
    "text": "Q62. How many goals were included in the Millennium Development Goals framework?",
    "options": [
      "12",
      "8",
      "10",
      "15"
    ],
    "correct": 1
  },
  {
    "text": "Q63. The primary objective of the MDGs was to reduce which of the following by 2015?",
    "options": [
      "Carbon emissions",
      "Global poverty",
      "Population growth",
      "Industrial pollution"
    ],
    "correct": 1
  },
  {
    "text": "Q64. The Millennium Development Goals were succeeded by which global agenda?",
    "options": [
      "Paris Climate Agreement",
      "Green Economy Initiative",
      "Kyoto Protocol",
      "Sustainable Development Goals (SDGs)"
    ],
    "correct": 3
  },
  {
    "text": "Q65. The main international standard for Environmental Management Systems is:",
    "options": [
      "ISO 9001",
      "ISO 50001",
      "ISO 45001",
      "ISO 14001"
    ],
    "correct": 3
  },
  {
    "text": "Q66. The primary purpose of an Environmental Management System is to:",
    "options": [
      "Reduce employee turnover",
      "Enhance marketing strategy",
      "Improve environmental performance",
      "Increase production speed"
    ],
    "correct": 2
  },
  {
    "text": "Q67. The “Plan-Do-Check-Act” (PDCA) cycle is associated with:",
    "options": [
      "Energy audits",
      "Hazard identification",
      "Wastewater treatment",
      "Continuous improvement in EMS"
    ],
    "correct": 3
  },
  {
    "text": "Q68. In an EMS, environmental policy is usually:",
    "options": [
      "A safety regulation",
      "A statement of the organization’s commitment to the environment",
      "A financial target",
      "A marketing plan"
    ],
    "correct": 1
  },
  {
    "text": "Q69. What does the term 'water footprint' primarily measure?",
    "options": [
      "Water pollution index",
      "Energy footprint",
      "Total volume of freshwater used directly and indirectly by an individual or organization",
      "Amount of wastewater generated"
    ],
    "correct": 2
  },
  {
    "text": "Q70. Which component of water footprint refers to rainwater consumed in the production process?",
    "options": [
      "Blue water footprint",
      "Grey water footprint",
      "Black water footprint",
      "Green water footprint"
    ],
    "correct": 3
  },
  {
    "text": "Q71. Which of the following sectors generally has the largest water footprint globally?",
    "options": [
      "Transport sector",
      "Industrial sector",
      "Agriculture sector",
      "Service sector"
    ],
    "correct": 2
  },
  {
    "text": "Q72. The 'blue water footprint' refers to the use of which type of water?",
    "options": [
      "Wastewater used for irrigation",
      "Surface and groundwater used for production",
      "Recycled water usage",
      "Rainwater used for crops"
    ],
    "correct": 1
  },
  {
    "text": "Q73. The 'grey water footprint' represents:",
    "options": [
      "The recycled water volume used in industry",
      "The volume of freshwater required to assimilate pollutants",
      "The water used for cooling systems",
      "The amount of rainwater used for crops"
    ],
    "correct": 1
  },
  {
    "text": "Q74. The total water footprint of a product includes:",
    "options": [
      "Only blue water",
      "Green, blue, and grey water components",
      "Only grey water",
      "Only groundwater"
    ],
    "correct": 1
  },
  {
    "text": "Q75. Virtual water refers to:",
    "options": [
      "Recycled wastewater",
      "Surface water stored in dams",
      "The hidden flow of water used in producing goods and services",
      "Water stored in virtual databases"
    ],
    "correct": 2
  },
  {
    "text": "Q76. Reducing water footprint in agriculture can be achieved by:",
    "options": [
      "Increasing fertilizer use",
      "Drip irrigation and crop selection",
      "Pumping more groundwater",
      "Expanding irrigation areas"
    ],
    "correct": 1
  },
  {
    "text": "Q77. Which organization publishes the global water footprint assessment reports?",
    "options": [
      "UNFCCC",
      "World Bank",
      "Water Footprint Network",
      "UNEP"
    ],
    "correct": 2
  },
  {
    "text": "Q78. Carbon footprint primarily measures:",
    "options": [
      "Only carbon dioxide in the atmosphere",
      "Water usage in production",
      "Total greenhouse gas emissions caused directly and indirectly by an individual, organization, or product",
      "Energy consumption of a household"
    ],
    "correct": 2
  },
  {
    "text": "Q79. Which of the following contributes the most to an individual’s carbon footprint?",
    "options": [
      "Using smartphones",
      "Transportation (cars, planes)",
      "Watching TV",
      "Wearing clothes"
    ],
    "correct": 1
  },
  {
    "text": "Q80. Which gases are included in the carbon footprint calculation?",
    "options": [
      "Only CO₂",
      "Hydrogen and helium",
      "Oxygen and nitrogen",
      "CO₂, CH₄, N₂O, and other greenhouse gases"
    ],
    "correct": 3
  },
  {
    "text": "Q81. Reducing carbon footprint can be achieved by:",
    "options": [
      "Burning fossil fuels",
      "Deforestation",
      "Using renewable energy and energy-efficient appliances",
      "Increasing meat consumption"
    ],
    "correct": 2
  },
  {
    "text": "Q82. What is a carbon credit?",
    "options": [
      "A permit for deforestation",
      "A certificate for water usage",
      "A tax on renewable energy",
      "A permit allowing a company to emit a certain amount of CO₂ or equivalent greenhouse gases"
    ],
    "correct": 3
  },
  {
    "text": "Q83. Carbon credits are mainly traded under which mechanism?",
    "options": [
      "Water conservation market",
      "Cap-and-trade system",
      "Biodiversity offset system",
      "Free market energy exchange"
    ],
    "correct": 1
  },
  {
    "text": "Q84. The purpose of carbon credits is to:",
    "options": [
      "Promote deforestation",
      "Increase industrial production",
      "Reduce water usage",
      "Encourage reduction of greenhouse gas emissions"
    ],
    "correct": 3
  },
  {
    "text": "Q85. Which is not an SDG?",
    "options": [
      "Gender equality",
      "Life on land",
      "Space exploration for all",
      "No poverty"
    ],
    "correct": 2
  },
  {
    "text": "Q86. The “Polluter Pays Principle” was first articulated in:",
    "options": [
      "Kyoto Protocol",
      "OECD guidelines",
      "Paris Agreement",
      "Rio Declaration"
    ],
    "correct": 1
  },
  {
    "text": "Q87. The main cause of climate change is:",
    "options": [
      "Plate tectonics",
      "Rotation of Earth",
      "Solar eclipses",
      "Increase in greenhouse gas emissions due to human activity"
    ],
    "correct": 3
  },
  {
    "text": "Q88. Example of a successful environmental management case study in India:",
    "options": [
      "Exxon Valdez oil spill",
      "Chernobyl recovery",
      "Patancheru effluent treatment initiative",
      "Dust Bowl management"
    ],
    "correct": 2
  },
  {
    "text": "Q89. Which SDG promotes “Decent Work and Economic Growth”?",
    "options": [
      "7",
      "9",
      "8",
      "10"
    ],
    "correct": 2
  },
  {
    "text": "Q90. The 2030 Agenda for Sustainable Development was adopted by:",
    "options": [
      "IMF",
      "World Bank",
      "United Nations",
      "WTO"
    ],
    "correct": 2
  },
  {
    "text": "Q91. Which is a major goal of industrial ecology?",
    "options": [
      "Promote landfills",
      "Maximize extraction",
      "Focus on energy exports",
      "Waste from one process becomes input for another"
    ],
    "correct": 3
  },
  {
    "text": "Q92. In environmental management, “EMS” stands for:",
    "options": [
      "Environmental Mapping Survey",
      "Energy Management Setup",
      "Environmental Monitoring Station",
      "Environmental Management System"
    ],
    "correct": 3
  },
  {
    "text": "Q93. A company calculating its “Scope 3 emissions” is focusing on:",
    "options": [
      "Vehicle emissions only",
      "Indirect emissions from supply chains",
      "Emissions from renewable sources",
      "Direct emissions from its own processes"
    ],
    "correct": 1
  },
  {
    "text": "Q94. Which SDG emphasizes partnerships to achieve the goals?",
    "options": [
      "13",
      "12",
      "17",
      "11"
    ],
    "correct": 2
  },
  {
    "text": "Q95. The Global Reporting Initiative (GRI) is associated with:",
    "options": [
      "Ozone monitoring",
      "Fossil fuel exploration",
      "Sustainability reporting standards",
      "Carbon credit trading"
    ],
    "correct": 2
  },
  {
    "text": "Q96. Which is an example of local-level sustainability initiative?",
    "options": [
      "Paris Agreement",
      "G7 Summit",
      "UNFCCC meetings",
      "Community-based rainwater harvesting"
    ],
    "correct": 3
  }
]
      
    }
  ];
  
  
}

function getESSUnit3Quizzes() {
  return [
    {
      id: "ess-u3",
      subject: "ESS",
      unit: 3,
      name: "Unit 3",
      note: "the answer key of this quiz has been crosschecked!",
      questions: [
        
  {
    "text": "Which of the following is NOT a principle of the 3R concept?",
    "options": ["Reduce", "Refuel", "Recycle", "Reuse"],
    "correct": 1
  },
  {
    "text": "Zero waste strategy aims at:",
    "options": ["Reducing cost of production", "Producing energy from waste", "Using only renewable resources", "Complete elimination of waste generation"],
    "correct": 3
  },
  {
    "text": "In circular economy, the main focus is on:",
    "options": ["Product reuse and resource efficiency", "Increasing fossil fuel use", "Linear consumption of resources", "Exporting waste to other countries"],
    "correct": 0
  },
  {
    "text": "The linear economy model follows which sequence?",
    "options": ["Extract–Produce–Dispose", "Reuse–Recycle–Remanufacture", "Reduce–Reuse–Recycle", "Make–Use–Recycle"],
    "correct": 0
  },
  {
    "text": "“Cradle-to-cradle” approach is linked with:",
    "options": ["Circular economy", "Fossil energy use", "Urban sprawl", "Linear economy"],
    "correct": 0
  },
  {
    "text": "Which international organization popularized the concept of circular economy?",
    "options": ["Ellen MacArthur Foundation", "UNEP", "World Bank", "UNDP"],
    "correct": 0
  },
  {
    "text": "Industrial symbiosis in circular economy refers to:",
    "options": ["Sharing of waste/resources among industries", "Offsetting carbon emissions", "Building energy-efficient homes", "Disposal of waste in landfills"],
    "correct": 0
  },
  {
    "text": "A “Zero-waste city” ensures:",
    "options": ["100% incineration of waste", "Disposal in controlled landfills", "More energy consumption", "100% recycling and recovery of materials"],
    "correct": 3
  },
  {
    "text": "LCA stands for:",
    "options": ["Life Cycle Assessment", "Long-term Climate Action", "Low Carbon Adaptation", "Life Carbon Analysis"],
    "correct": 0
  },
  {
    "text": "ISO 14040 standard deals with:",
    "options": ["Life Cycle Assessment framework", "Wastewater treatment", "Environmental auditing", "Energy labeling"],
    "correct": 0
  },
  {
    "text": "Which is NOT a phase of Life Cycle Assessment?",
    "options": ["Inventory analysis", "Revenue generation", "Impact assessment", "Goal and scope definition"],
    "correct": 1
  },
  {
    "text": "Functional unit in LCA represents:",
    "options": ["Standardized measure of service/product performance", "The emission per factory", "Total cost of product", "Recyclable component"],
    "correct": 0
  },
  {
    "text": "“Cradle-to-grave” assessment includes:",
    "options": ["Extraction to disposal", "Use phase only", "Transport emissions only", "Recycling only"],
    "correct": 0
  },
  {
    "text": "ISO 14001 primarily relates to:",
    "options": ["Product quality standards", "Energy audits", "Environmental management systems", "Occupational health and safety"],
    "correct": 2
  },
  {
    "text": "Carbon footprint assessment is an example of:",
    "options": ["Environmental audit", "Cost–benefit analysis", "Green building certification", "LCA impact assessment"],
    "correct": 3
  },
  {
    "text": "In LCA, midpoint indicators measure:",
    "options": ["Direct financial savings", "Biodiversity conservation", "Cause-effect chain at problem level", "Socio-economic effects"],
    "correct": 2
  },
  {
    "text": "Which of the following is a limitation of LCA?",
    "options": ["It requires assumptions and large data", "It ignores energy consumption", "It cannot compare materials", "It cannot be standardized"],
    "correct": 0
  },
  {
    "text": "EIA is mandated in India under which Act?",
    "options": ["Air Act 1981", "Water Act 1974", "Environment Protection Act 1986", "Factories Act 1948"],
    "correct": 2
  },
  {
    "text": "Scoping in EIA refers to:",
    "options": ["Monitoring post-project impacts", "Identifying potential impacts and issues", "Licensing industries", "Auditing industrial waste"],
    "correct": 1
  },
  {
    "text": "Which of the following is a limitation of EIA?",
    "options": ["Prevents pollution", "Encourages renewable use", "Protects biodiversity", "Cannot predict cumulative impacts accurately"],
    "correct": 3
  },
  {
    "text": "Rapid EIA refers to assessment within:",
    "options": ["1 week", "6 months", "1 year", "3 months"],
    "correct": 3
  },
  {
    "text": "Social impact assessment (SIA) is usually part of:",
    "options": ["LCA", "ISO 9001", "Green building certification", "EIA"],
    "correct": 3
  },
  {
    "text": "Which one is NOT an EIA methodology?",
    "options": ["Checklist method", "Pareto chart", "Network method", "Overlay mapping"],
    "correct": 1
  },
  {
    "text": "The public hearing stage in EIA is important for:",
    "options": ["Industrial profit", "Technical validation only", "Environmental clearance bypass", "Transparency and participation"],
    "correct": 3
  },
  {
    "text": "Which rating system is used in India for green buildings?",
    "options": ["BREEAM", "GRIHA", "WELL", "LEED"],
    "correct": 1
  },
  {
    "text": "Fly ash bricks are considered a:",
    "options": ["Hazardous material", "Non-renewable material", "Synthetic material", "Green building material"],
    "correct": 3
  },
  {
    "text": "Which of the following is NOT a feature of green buildings?",
    "options": ["Natural lighting", "Energy efficiency", "Rainwater harvesting", "High embodied energy materials"],
    "correct": 3
  },
  {
    "text": "Embodied energy of a material refers to:",
    "options": ["Energy used in lighting the building", "Operational energy", "Energy saved through recycling", "Total energy consumed during production, transport, and installation"],
    "correct": 3
  },
  {
    "text": "The concept of passive solar design in buildings aims to:",
    "options": ["Increase artificial heating", "Increase fossil fuel dependence", "Minimize use of air conditioning", "Reduce natural lighting"],
    "correct": 2
  },
  {
    "text": "Which material has the highest embodied energy?",
    "options": ["Glass", "Timber", "Brick", "Cement"],
    "correct": 0
  },
  {
    "text": "Net-zero energy buildings are those that:",
    "options": ["Produce as much energy as they consume", "Generate energy from fossil fuels", "Do not use any energy", "Are built with only recycled materials"],
    "correct": 0
  },
  {
    "text": "Which is the most sustainable transport mode among the following?",
    "options": ["Bicycle", "Bus", "Airplane", "Car"],
    "correct": 0
  },
  {
    "text": "The primary aim of sustainable transport is:",
    "options": ["Promoting private vehicle ownership", "Building more highways", "Encouraging air travel", "Reducing carbon emissions and congestion"],
    "correct": 3
  },
  {
    "text": "Electric vehicles are more sustainable mainly because:",
    "options": ["They have zero tailpipe emissions", "They require no energy input", "They are cheaper than petrol cars", "They increase fossil fuel demand"],
    "correct": 0
  },
  {
    "text": "Which of the following is NOT a non-conventional energy source?",
    "options": ["Solar", "Nuclear", "Biomass", "Wind"],
    "correct": 1
  },
  {
    "text": "Hydrogen fuel cells produce electricity with by-product:",
    "options": ["Methane", "Sulphur", "Water", "CO₂"],
    "correct": 2
  },
  {
    "text": "Energy cycle related to emission and sequestration mainly refers to:",
    "options": ["Nitrogen cycle", "Phosphorus cycle", "Carbon cycle", "Sulphur cycle"],
    "correct": 2
  },
  {
    "text": "Carbon sequestration can be enhanced by:",
    "options": ["Mining activities", "Burning fossil fuels", "Deforestation", "Afforestation"],
    "correct": 3
  },
  {
    "text": "Which renewable source is most location-specific?",
    "options": ["Solar", "Biomass", "Wind", "Tidal"],
    "correct": 3
  },
  {
    "text": "Which technology is most suitable for decentralized rural electrification?",
    "options": ["Coal-fired power", "Gas turbines", "Solar PV", "Nuclear"],
    "correct": 2
  },
  {
    "text": "Green engineering primarily aims at:",
    "options": ["Reducing labor cost", "Increasing fossil fuel efficiency", "Maximizing profit", "Designing products and processes with minimal environmental impact"],
    "correct": 3
  },
  {
    "text": "Eco-design principle in green engineering emphasizes:",
    "options": ["Design for waste", "Design for environment", "Design for rapid obsolescence", "Design for profit"],
    "correct": 1
  },
  {
    "text": "Sustainable urbanization is MOST closely linked with:",
    "options": ["Overpopulation", "Urban sprawl", "Industrialization", "Smart cities concept"],
    "correct": 3
  },
  {
    "text": "Which UN goal focuses on sustainable cities and communities?",
    "options": ["SDG 10", "SDG 11", "SDG 9", "SDG 13"],
    "correct": 1
  },
  {
    "text": "Mixed land use planning in cities helps in:",
    "options": ["Increasing pollution", "Decreasing walkability", "Encouraging automobile use", "Reducing commuting distances"],
    "correct": 3
  },
  {
    "text": "Socio-economic sustainability in cities includes:",
    "options": ["Housing for all", "Access to healthcare and education", "Employment opportunities", "All of the above"],
    "correct": 3
  },
  {
    "text": "Which urban transport strategy reduces emissions most effectively?",
    "options": ["Express highways", "Carpooling", "Fuel subsidies", "Free parking zones"],
    "correct": 1
  },
  {
    "text": "One key principle of sustainable urban development is:",
    "options": ["Increasing car ownership", "Compact city design", "Higher waste generation", "Relocation of industries only"],
    "correct": 1
  },
  {
    "text": "Which factor is NOT directly linked with sustainable urbanization?",
    "options": ["Urban greenery", "Higher consumerism", "Renewable energy adoption", "Energy-efficient buildings"],
    "correct": 1
  },
  {
    "text": "Which is an example of technological change for sustainable cities?",
    "options": ["Solar rooftops", "Smart grids", "Electric mobility", "All of the above"],
    "correct": 3
  },
  {
    "text": "A city that reuses treated wastewater for irrigation follows:",
    "options": ["Fossil economy", "Zero waste principle", "EIA", "ISO 9000"],
    "correct": 1
  },
  {
    "text": "Which combination best ensures low-carbon concrete?",
    "options": ["OPC + Fly Ash + GGBS", "OPC + Sand + Steel", "OPC + Limestone only", "OPC + Plastic"],
    "correct": 0
  },
  {
    "text": "“Waste-to-energy plants” fall under which sustainability practice?",
    "options": ["Circular economy", "ISO 14040", "Green transport", "Green engineering"],
    "correct": 0
  },
  {
    "text": "The major drawback of solar PV is:",
    "options": ["No emissions", "Intermittent power generation", "Scalability", "Easy installation"],
    "correct": 1
  },
  {
    "text": "In urban mobility, BRTS stands for:",
    "options": ["Bio Renewable Transport Strategy", "Bus Rapid Transit System", "Built Renewable Transport Scheme", "Battery Recycling Transport System"],
    "correct": 1
  },
  {
    "text": "Which is an example of sequestration technology?",
    "options": ["Direct air capture", "Steel production", "Coal mining", "Fossil fuel burning"],
    "correct": 0
  },
  {
    "text": "Life cycle cost analysis of a building would include:",
    "options": ["Operation, maintenance, and disposal cost", "Initial cost only", "Decoration cost only", "Land cost only"],
    "correct": 0
  },
  {
    "text": "Which one is a socio-economic benefit of green buildings?",
    "options": ["Increased productivity", "Reduced health costs", "Better indoor air quality", "All of the above"],
    "correct": 3
  },
  {
    "text": "Which practice directly aligns with “Green Engineering”?",
    "options": ["Burning fossil fuels efficiently", "Using asbestos in construction", "Designing biodegradable plastics", "Landfilling industrial waste"],
    "correct": 2
  },
  {
    "text": "Sustainable development is best described as:",
    "options": ["Unlimited growth at any cost", "Meeting present needs without compromising future generations", "Exclusive use of fossil fuels", "Maximum profit orientation"],
    "correct": 1
  }


      ]
    }
  ];
}

function getSCRUnit2Quiz() {
  return {
    id: "scr-u2",
    subject: "SCR",
    unit: 2,
    name: "SCR Unit:2 - Beti Bachao Beti Padhao + Welfare",
    questions: [
      { text: "Q1. Which of the following are the objectives of the Beti Bachao Beti Padhao scheme?", options: ["1,3,4", "2,3,4", "3 and 4", "All"], correct: 3 },
      { text: "Q2. Which festival was organized on the theme of Beti Bachao Beti Padhao?", options: ["Kala Mahotsava", "Mala Utsav", "Jana Utsav", "Kala Utsav"], correct: 3 },
      { text: "Q3. Which of the following is a nodal ministry for Beti Bachao Beti Padhao scheme?", options: ["Ministry of Home Affairs", "Ministry of Health and Family Welfare", "Ministry of Women and Child Development", "Niti Ayog"], correct: 2 },
      { text: "Q4. Who gave the slogan ‘Beti Bachao Beti Padhao’?", options: ["Women and Child Development Minister Smriti Irani", "Prime Minister Sri Narendra Modi", "Home Minister Amit Saha", "None of these"], correct: 1 },
      { text: "Q5. When did ‘Beti Bachao Beti Padhao abhiyan’ start?", options: ["22 January 2016", "22 January 2015", "22 January 2018", "22 January 2022"], correct: 1 },
      { text: "Q6. Which is the National Girl Child Day?", options: ["12 January", "24 January", "14 January", "10 January"], correct: 1 },
      { text: "Q7. ‘Beti Bachao Beti Padhao’ was launched in", options: ["Rajasthan", "Haryana", "Punjab", "Karnataka"], correct: 1 },
      { text: "Q8. Who designed the logo of ‘Beti Bachao Beti Padhao’ abhiyan?", options: ["Sri Narendra Modi", "Dr Manmohan Singh", "Shri A J Raghuvendra", "None of these"], correct: 2 },
      { text: "Q9. Customary Village Councils (CVCs) are", options: ["State sponsored organizations for local administration", "Privately managed administrative bodies with government financial support", "Traditional, non-state and unofficial local bodies participating in rural administration", "None of these"], correct: 2 },
      { text: "Q10. ‘Khap Panchayat’ is an example of", options: ["Traditional and non-official local institution participating in village administration", "Government sponsored traditional private establishments of village administration", "A form of government approved judicial institutions functioning in Indian village administration", "None of these"], correct: 0 },
      { text: "Q11. One of the following started promoting Self Help Groups (SHGs) since 1992 with primary focus on empowerment of women and marginalized sections of the society.", options: ["Reserve Bank of India (RBI)", "Regional Rural Banks", "National Bank for Agriculture and Rural Development (NABARD)", "Village Cooperative Societies"], correct: 2 },
      { text: "Q12. Which of the following problems is faced by Self Help Groups (SHGs)?", options: ["Inadequate financial assistance", "Poor financial management", "Lack of stability and unity", "All of these"], correct: 3 },
      { text: "Q13. Which of the following committees is connected with matters relating to Panchayat Raj system?", options: ["Balwant Rai Mehta Committee", "Ashok Mehta Committee", "G V K Rao Committee", "All of these"], correct: 3 },
      { text: "Q14. Which Constitutional Amendment Act provides for establishment of Panchayats and Grama Sabha as the foundation of Panchayat Raj System?", options: ["73rd Constitutional Amendment Act, 1990", "74th Constitutional Amendment Act, 1992", "73rd Constitutional Amendment Act, 1992", "74th Constitutional Amendment Act, 1994"], correct: 2 },
      { text: "Q15. Panchayat Raj is a", options: ["Three-tier system", "Two-tier system", "Single layer system", "None of these"], correct: 0 },
      { text: "Q16. Not less than .............. of the total number of seats to be reserved for women, further not less than ..................... of the total number of offices for chairperson at all levels of the panchayat to be reserved for women. ", options: ["One-third ; One-third", "One-third and two-third", "Two-third: One-third", "One-third; one-fourth"], correct: 0 },
      { text: "Q17. Which Article of Indian Constitution makes provisions for disqualifications from Panchayats membership?", options: ["Article 243B", "Article 243F", "Article 243J", "Article 243K"], correct: 1 },
      { text: "Q18. Minimum age prescribed to contest in Panchayat elections is", options: ["25 years", "30 years", "21 years", "18 years"], correct: 2 },
      { text: "Q19. Article ... enshrines the provisions with respect to elections of the Panchayats.", options: ["Article 243O", "Article 243F", "Article 243J", "Article 243K"], correct: 3 },
      { text: "Q20. Article ... bars the courts to interfere in Panchayat matters.", options: ["Article 243O", "Article 243F", "Article 243J", "Article 243K"], correct: 0 },
      { text: "Q21. PESA Act means", options: ["Panchayat Extension and Stipulated Activities Act","Panchayats Extension to Scheduled Area Act","People Empowerment and Skill Augmentation Act","None of these"], correct: 1 },
      { text: "Q22. Who is recognized as ‘Father of Rural Development’ in India?", options: ["S K Dey","Rabindranath Tagore","Raja Ram Mohan Roy","Sardar Vallabha Bai Patel"], correct: 0 },
      { text: "Q23. What is the Swachh Bharat Cess (SBC) rate shall be levied and collected in accordance with the provisions of Chapter VI of the Finance Act, 2015?", options: ["1.5% of the value of taxable service ","0.75% of the value of taxable service ","0.5% of the value of taxable service ","0.25% of the value of taxable service "], correct: 2 },
      { text: "Q24. Which committee is not connected with Panchayat Raj?", options: ["Drafting Committee","Balwant Rai Mehta Committee","Ashok Mehta Committee","GVK Rao Committee"], correct: 0 },
      { text: "Q25. Balwant Rai Mehta Committee was appointed in the year", options: ["1968","1947","1950","1957"], correct: 3 },
      { text: "Q26. Who is called the ‘Father of Panchayat Raj System’ in India?", options: ["L M Singhvi","Ashok Mehta","Balwant Rai Mehta","G V K Rao"], correct: 2 },
      { text: "Q27. Which is the primary and permanent body of Panchayat Raj system?", options: ["Standing Committee","Gram Sabha","Khap Panchayat","None of these"], correct: 1 },
      { text: "Q28. Who holds a record book of details like the map of the land, the crops that are grown there, the owner’s name, etc. ", options: ["District Collector","Patwari (Land Measurer)","Panchayat President","None of these"], correct: 1 },
      { text: "Q29. Sarva Shiksha Abhiyan (SSA) is a comprehensive and integrated flagship programme of Government of India to attain ................. ", options: ["Quality Higher Education","Proficiency in Technical Education","Skill and Expertise in Medical Education","Universal Elementary Education (UEE)"], correct: 3 },
      { text: "Q30. RTE came into force on", options: ["1 April 2010","22 April 2010","11 April 2010","1 April 2018"], correct: 0 },
      { text: "Q31. ‘Padhe Bharat Badhe Bharat’ is a nation-wide sub-programme of", options: ["Holistic Education","New Education Policy (NEP)","National Education Policy (NEP)","Sarva Siksha Abhiyan"], correct: 3 },
      { text: "Q32. NIPUN Bharat Mission was launched as part of", options: ["Sarva Shiksha Abhiyan in 2021","Samagra Shiksha Abhiyan in 2021","National Education Policy (NEP) in 2021","None of these"], correct: 1 },
      { text: "Q33. A government of India initiative launched by the then Prime Minister Dr. Manmohan Singh to create a literate society through a variety of teaching–learning programmes for the non-literate and neo-literate of 15 years and above is called as .................... ", options: ["Samagra Shiksha Abhiyan","Sarva Shiksha Abhiyan","Madhyamika Shiksha Abhiyan","Saakshar Bharat"], correct: 3 },
      { text: "Q34. Who was brand ambassador of Beti Bachao Beti Padhao?", options: ["Olympian Sakshi Mallik","Olympian Nirav Chopra","Olympian Vijendra Kuman","Olympian Abhinav Bindra"], correct: 0 },
      { text: "Q35. Who started ‘Selfie With Daughter’ initiative?", options: ["Narendra Modi","Dr Manmohan Singh","Sunil Jaglan","Smt Smriti Irani"], correct: 2 },
      { text: "Q36. Indian healthcare has evolved over the past three decades and is currently at a very critical juncture to achieve the 3As of healthcare; where 3As mean: ", options: ["Affordability, Accountability, Accuracy","Accessibility, Availability, Accountability","Affordability, Accessibility and Availability","Accessibility, Authenticity, Accountability"], correct: 2 },
      { text: "Q37. ‘Ayushman Bharat’ initiative aiming at achieving Universal Health Coverage was launched in the year ....................... ", options: ["2021","2015","2018","2022"], correct: 2 },
      { text: "Q38. National Health Protection Mission will have a defined benefit cover of ............... per family per year", options: ["Rs. 3 lakhs","Rs. 10 lakhs","Rs. 5 lakhs","Rs. 1.5 lakhs"], correct: 2 },
      { text: "Q39. India’s largest National Health Protection Scheme has been implemented under the name ............. ", options: ["Samman Bharat","Ayushman Bharat","Adarsh Bharat","Nirmaan Bharat"], correct: 1 },
      { text: "Q40. Who will head the Ayushman Bharat National Health Protection Mission Council (ABNHPMC) formed at national level to implement the scheme?", options: ["Prime Minister","Minister of Health and Family Welfare","Minister of Ayush","Chairman of NITI Ayog"], correct: 1 },
      { text: "Q41. The states and UTs are required to set up SHA for the implementation of the scheme. What does SHA stands for?", options: ["State Health Agency","Society Health Agency","Strategic Health Agency","Social Health Agency"], correct: 0 },
      { text: "Q42. The Ayushman Bharat aims to target about .................... beneficiaries under the scheme?", options: ["100 crore","10.74 crore","10.47 crore","10.65 crore"], correct: 1 },
      { text: "Q43. The government has partnered with which entity to make the process cashless?", options: ["Paytm","Reliance","NITI Ayog","None of these"], correct: 2 },
      { text: "Q44. Under the Ayushman Bharat programme, government has announced two major initiatives namely National Health Protection Scheme and Health and Wellness Centre as the two flagship programme with the aim to build New India by .......................... ", options: ["2022","2021","2030","2047"], correct: 0 },
      { text: "Q45. With reference to ‘Ayushman Bharat’ initiative, which of the following statement is correct? 1. Under the Ayushman Bharat programme, government has announced two major initiatives namely National Health Protection Scheme and Health and Wellness Centre as the two flagship programme with the aim to build New India 2. The expenses incurred in this scheme are shared between the Centre and the States in 60:40 ratio. ", options: ["1 only","2 only","Both 1 and 2","Neither 1 nor 2"], correct: 2 },
      { text: "Q46. Which of the following is linked with Ayushman Bharat yojana", options: ["ABHA","ASHA","USHA","None of these"], correct: 0 },
      { text: "Q47. ABHA stands for...... in Ayushman Bharat", options: ["All Body Health Assessment","Ayushman Bharat Health Account","Ayushman Bharat Health Assessment","Agreement of Body and Health Assessment"], correct: 1 },
      { text: "Q48. Who is eligible for ABHA ID card", options: ["All Indian Citizens","Citizens with annual income below Rs. 5 lakhs","Citizens with BPL Card facility","SC, ST and EWS of the society"], correct: 0 },
      { text: "Q49. NDHM means", options: ["National Direct Health Medication","Natinal Digital Health Monitoring","National Doctors and Health Mentors","National Digital Health Mission"], correct: 3 },
      { text: "Q50. With reference to Ayushman Bharat Pradhan Mantri Jana Arogya Yojana (AB-PMJAY) consider the following statements: 1. It has been launched to achieve Universal Health Coverage 2. It is the world’s largest health insurance scheme fully financed by the government and the cost of implementation is shared between the Centre and the State at 60:40 ratio 3. It is applicable to the people aged 60 and above only ", options: ["1 only","1 and 2 only","1 and 3 only","2 and 3 only"], correct: 1 },
      { text: "Q51. When was the ‘Swachh Bharat Abhiyan’ initiated?", options: ["2016","2015","2018","2014"], correct: 3 },
      { text: "Q52. ‘Swachh Bharat Mission’ aims at: 1. Eliminate open defecation 2. Solid Waste Management", options: ["1 only","2 only","Neither 1 nor 2","Both 1 and 2"], correct: 3 },
      { text: "Q53. ‘Swachh Bharat Abhiyan’ is a restructured version of", options: ["‘Nirmal Bharat Abhiyan’, 2009","Clean India Campaign, 2009","Clean City Campaign, 2009","None of these"], correct: 0 },
      { text: "Q54. Mahatma Gandhi’s 150 birth anniversary was celebrated on", options: ["2 October 2019","2 October 2020","2 October 2021","2 October 2018"], correct: 0 },
      { text: "Q55. The tagline ‘Ek Kadam Swachhata Ki Aur’ is given by", options: ["Shri Anant Khasbardar of Kolhapur, Maharashtra","Sri Narendra Modi","M S Swaminathan","Ms. Bhagyasri Sheth of Rajkot, Gujarat"], correct: 3 },
      { text: "Q56. Who designed the logo of ‘Swachh Bharat Abhiyan’?", options: ["Shri Anant Khasbardar of Kolhapur, Maharashtra","Sri Narendra Modi","M S Swaminathan","Ms. Bhagyasri Sheth of Rajkot, Gujarat"], correct: 0 },
      { text: "Q57. Budget fixed for Swachh Bharat Mission – Urban 2.0 (2021-2026) is", options: ["100 crores","10.4 thousand crores","75.1 thousand crores","1.41 lakh crores"], correct: 3 },
      { text: "Q58. Which civil servant led the ‘Swachh Bharat Mission’?", options: ["Hari Chandana Dasari","Parameswaran Iyer","Renu Raj","Kunwar Bai Yadav"], correct: 1 },
      { text: "Q59. At a rally in Champaran the Prime Minister called the campaign ‘satyagraha se swachhagrah’ in reference Gandhi Champaran Satyagrah launched on ............. ", options: ["13 April 1919","10 April 1916","12 March 1931","None of these"], correct: 1 },
      { text: "Q60. \"Clean India Mission\" (Swachh Bharat Mission) was officially launched at", options: ["Patna, Bihar","Rajghat, New Delhi","Lucknow, UP","Kurukshetra, Haryana"], correct: 1 },
      { text: "Q61. Number of sub missions in Swachh Bharat Abhiyan", options: ["Two","Four","Six","Three"], correct: 0 },
      { text: "Q62. Nirmal Bharat Abhiyan was launched in", options: ["2013","2009","2020","2012"], correct: 1 },
      { text: "Q63. Objective(s) of Swachh Bharat Abhiyan", options: ["To eliminate open defecation","Eradication of manual scavenging","Effective solid waste management","All of these"], correct: 3 },
      { text: "Q64. Twitter hashtag for Swachh Bharat Mission", options: ["#MyIncredibleIndia","#MyCleanIndia","#MyNeatIndia","#MYSmartIndia"], correct: 1 },
      { text: "Q65. World Toilet Day observed in India on", options: ["14 August","19 November","13 February","15 September"], correct: 1 },
      { text: "Q66. First city in India free of manual scavenging", options: ["Alwar","Bharuch","Trichy","Jaipur"], correct: 0 },
      { text: "Q67. Cleanest village of India", options: ["Mawlynnong","Punsari","Dharani","Ballia"], correct: 0 },
      { text: "Q68. Tagline of Swachh Bharat Abhiyan", options: ["One India, Clean India","Swachh Bharat Mera Bharat","Ek Kadam Swachhata Ki Ore","None of these"], correct: 2 },
      { text: "Q69. Committee recommended Panchayat Raj system", options: ["Drafting Committee","Balwant Rai Mehta Committee","Ashok Mehta Committee","None of these"], correct: 1 },
      { text: "Q70. System established on direct election", options: ["Panchayat Raj","Block Committee","Zilla Parishad","All of these"], correct: 0 },
      { text: "Q71. Article related to Panchayati Raj", options: ["Article 324","Article 326","Article 194","Article 243"], correct: 3 },
      { text: "Q72. Main purpose behind Panchayati Raj", options: ["Decentralization of political power","Prevent criminalization of politics","Development of villages","To reduce election expenses"], correct: 1 },
      { text: "Q73. Schedule added by 73rd Constitutional Amendment", options: ["8 Schedule","11 Schedule","12 Schedule","10 Schedule"], correct: 1 },
      { text: "Q74. Incorrect statement regarding Gram Sabha", options: ["It is a body consisting of persons registered in electoral rolls","It is a village assembly of all registered voters","Its power is determined by central government","Its powers/functions are like state legislature"], correct: 2 },
      { text: "Q75. True about Panchayati Raj", options: ["1 only","2 and 4 only","1 and 3 only","All of these"], correct: 3 },
      { text: "Q76. Reserved posts for women at all levels in Panchayati Raj", options: ["One–third","One-fourth","Two-third","No reservation"], correct: 0 },
      { text: "Q77. SBSV campaign run by ministry of", options: ["Environment and Forest","Human Resource Development","Agriculture","Urban Development"], correct: 1 },
      { text: "Q78. Primary goal/focus of Swachh Bharat Mission", options: ["Clean India","Digital India","Smart India","Skill India"], correct: 0 },
      { text: "Q79. Skill India mission launched on", options: ["15 July 2018","15 August 2016","15 July 2015","None of these"], correct: 2 },
      { text: "Q80. Country partnered in Skill India programme", options: ["Bhutan","Russia","USA","UK"], correct: 3 },
      { text: "Q81. SANKALP means", options: ["Skill Awareness and Knowledge Awareness for Loan Processing Programme","Skill Acquisition and Knowledge Awareness for Livelihood Promotion Programme","Social Acquisition and Knowledge Acquisition for Livelihood Promotion Programme","None of these"], correct: 1 },
      { text: "Q82. Skill India programmes are managed by", options: ["National Skills Development Corporation of India (NSDC)","Urban Development Corporation of India","Labour Unions","None of these"], correct: 0 },
      { text: "Q83. Skill India Mission associated with ministry", options: ["Labour and Family Welfare","Human Resource Development","Skill Development and Entrepreneurship","NITI Ayog"], correct: 2 },
      { text: "Q84. Initiative of Skill India Mission", options: ["Food for Life Programme","Pradhan Mantri Kaushal Vikas Yojana (PMKVY)","Right to Education","Grammen Sadak Yojana"], correct: 1 },
      { text: "Q85. NRLM statements -1 promotes self-employment.. 2 supported by World Bank", options: ["1 only","2 only","Both 1 and 2","None of these"], correct: 2 },
      { text: "Q86. NRLM – Ajeevika launched by ministry", options: ["Labour and Family Welfare","Rural Development","Urban Development","Human Resource Development"], correct: 1 },
      { text: "Q87. Platform for sharing experiences of SHGs", options: ["Cluster Level Forum","Community Level Forum","Common Leave Facility","None of these"], correct: 0 },
      { text: "Q88. NRLM follows", options: ["Supply Based Production Strategy","Demand Driven Strategy","Income Driven Strategy","None of these"], correct: 1 },
      { text: "Q89. World Bank termed which initiative as 'stellar example of rural development'", options: ["NRLM","Rural Livelihood Mission","NREGA, 2005","None of these"], correct: 2 },
      { text: "Q90. NREGA wage employment days", options: ["180","200","150","100"], correct: 3 },
      { text: "Q91. Key functionary in MNREGA village-level implementation", options: ["Village Secretary","Gram Rozgar Sahayak","Gramin Vikas Adhikari","None of these"], correct: 1 },
      { text: "Q92. First state to employ differently-abled in MNREGA", options: ["Kerala","Tamilnadu","Gujarat","Karnataka"], correct: 0 },
      { text: "Q93. Job card registration validity in MNREGA", options: ["Five","Four","Ten","For life time"], correct: 0 },
      { text: "Q94. Who selects Social Audit Committee under MNREGA?", options: ["Members of Zilla Panchayat","District Collector","Grama Sabha","Minister for Rural Development"], correct: 2 },
      { text: "Q95. Workdays increased from 100 to 150 under MGNREGA in", options: ["Karnataka","Tamil Nadu","Kerala","Bihar"], correct: 1 },
      { text: "Q96. Largest DBT head in cash benefits last year", options: ["MNREGA","LPG Subsidy","Fertilizer Subsidy","Compensation to farmers"], correct: 0 },
      { text: "Q97. Pradhan Mantri Awaas Yojana — Gramin statements", options: ["1 only","2 only","Both 1 and 2","Neither 1 nor 2"], correct: 1 },
      { text: "Q98. Workdays increased to ... in drought areas under MGNREGA", options: ["120","200","150","280"], correct: 2 },
      { text: "Q99. National Mission for a Green India merged with", options: ["National River Conservation Scheme","Swachh Bharat Abhiyan","National Afforestation Programme","MNREGA"], correct: 2 },
      { text: "Q100. MGNREGS statements correct", options: ["1 only","1 and 3 only","2 and 3 only","1 and 2 only"], correct: 3 },
      { text: "Q101. Development of human resource helped by", options: ["Skill development","Improving literacy and access to information","Training","All of these"], correct: 3 },
      { text: "Q102. Rural development aims at", options: ["1 only","2 only","1 and 3 only","1, 2, and 3"], correct: 3 }
    ]
  };
}

let allQuizzes = [];
// SCR Quiz (scr-u1) - All 114 questions verified and correct with Q numbers
function getSCRQuiz() {
  return {
    id: "scr-u1",
    subject: "SCR",
    unit: 1,
    name: "SCR Unit:1 - Rural & Social Topics",
    questions: [
      { text: "Q1. Which of the following is not a feature of a village?", options: ["Less population", "Less diversity", "Impersonal relationship", "Predominance of primary sector and allied activities"], correct: 2 },
      { text: "Q2. Which among the following is not a form of diversity in India?", options: ["Geographical diversity", "Linguistic diversity", "Religious diversity", "None of the above"], correct: 3 },
      { text: "Q3. Caste is not a/an ....................", options: ["Endogamous system", "Hereditary system", "Hierarchical system", "Exogamous system"], correct: 3 },
      { text: "Q4. Marriage of one man with several sisters is called .......................", options: ["Monogamous marriage", "Sororal polygyny", "Non-Sororal polygyny", "Levirate"], correct: 1 },
      { text: "Q5. The Hindu Marriage Act was enacted in the year .......................", options: ["1945", "1955", "1965", "1975"], correct: 1 },
      { text: "Q6. 'History of Human Marriage' is written by .....................", options: ["Malinowski", "Westermarck", "A.R. Desai", "S.C. Dube"], correct: 1 },
      { text: "Q7. More women and less men may lead to ....................", options: ["Polygamy", "Polygyny", "Polyandry", "None of the above"], correct: 1 },
      { text: "Q8. Which among the following is not an endogamous group?", options: ["Caste", "Varna", "Gotra", "Religion"], correct: 2 },
      { text: "Q9. Kinship relations established through blood is called ......................", options: ["Affinal", "Conjugal", "Consanguineous", "None of the above"], correct: 2 },
      { text: "Q10. Marriage of high caste man with a low caste woman is called.......................", options: ["Hypogamy", "Hypergamy", "Monogamy", "Endogamy"], correct: 0 },
      { text: "Q11. When a man marries the sister of his death wife is called......................", options: ["Exogamy", "Endogamy", "Sororate", "Levirate"], correct: 2 },
      { text: "Q12. Which of the following factors may bring changes in marriage system?", options: ["Traditional values", "Customs", "Folkways", "Modern education"], correct: 3 },
      { text: "Q13. Private property in land introduced in India during ....................", options: ["Ancient period", "Medieval period", "British period", "After Independence"], correct: 2 },
      { text: "Q14. Fragmentation of land may not lead to ..............................", options: ["Less yielding", "Poverty", "Higher production", "Growth of indebtedness"], correct: 2 },
      { text: "Q15. The example of non-cultivating owners of land is ..........................", options: ["Absentee landlord", "Farmers", "Peasants", "None of the above"], correct: 0 },
      { text: "Q16. The full form of OBC is........................", options: ["Other Backward Class", "Other Backward Caste", "Over Backward Class", "Over Backward Caste"], correct: 0 },
      { text: "Q17. Common territory is a feature of ............................", options: ["SC", "ST", "OBC", "All of the above"], correct: 1 },
      { text: "Q18. Geographical isolation is a problem for ......................................", options: ["Caste", "Class", "Tribe", "Religion"], correct: 2 },
      { text: "Q19. Which of the following statement is NOT correct about Pradhan Mantra Kaushal Vikas Yojna?", options: ["It was launched in March 2015.", "It will be implemented by the ministry of skill development and entrepreneurship.", "It will provide training to 300 million youths.", "It will focus on the class X and class XII students."], correct: 2 },
      { text: "Q20. Launching of Sansad Adarsh Gram Yojna is related to the................", options: ["Vallabh Bhai Patel", "Deen Dayal Upadhyay", "Mahatma Gandhi", "Jai Prakash Narayan"], correct: 3 },
      { text: "Q21. Jawahar Gram Samriddhi Yojna was launched in...................", options: ["1999", "2001", "1996", "1995"], correct: 1 },
      { text: "Q22. \"TRYSEM\" a Programme made for the", options: ["Employment to Rural youths", "Employment to Urban youths", "Development of nutrition intake in the food of poor of the country.", "Providing road connectivity to the villages"], correct: 0 },
      { text: "Q23. When National Horticulture Mission was launched?", options: ["2001", "2010", "2005", "2007"], correct: 2 },
      { text: "Q24. A scientific distinction between rural and urban community can be made on the basis of", options: ["density of population", "area covered", "occupation followed by people.", "None of these"], correct: 0 },
      { text: "Q25. Industrialization weakens the ......................", options: ["Role of religion in social life", "Father's authority in the family", "Caste system", "All of these"], correct: 3 },
      { text: "Q26. Unlike village community, urban society lacks in ..............................", options: ["Secondary social control", "Social tolerance", "Self - sufficiency", "None of these"], correct: 2 },
      { text: "Q27. ......................... is a self - contained unit where members share a sense of belonging and a common territorial base.", options: ["Society", "Community", "Association", "None of these"], correct: 1 },
      { text: "Q28. is the term used to refer the relationship between human beings and their physical environment", options: ["Human physiology", "Human ecology", "Human environment", "None of these"], correct: 1 },
      { text: "Q29. The change in village community may be seen in.........................", options: ["Caste system", "Jajmani system", "Family system", "All of these"], correct: 3 },
      { text: "Q30. Why did villages in India tend to have more autonomy than villages in surrounding countries?", options: ["Villages in India were recognized as independent social units, each with their own council of leaders", "Each village in India had its own army, which meant that villages had more political autonomy", "Villages in India had higher income which meant that villages had more economic autonomy", "None of these"], correct: 0 },
      { text: "Q31. Why are the villages in India witnessing a change in their overall economic activities?", options: ["Bigger families and less sources of income", "Small agricultural lands with less productivity", "After getting educated, the younger generation does not want to stay in the villages", "All of these"], correct: 3 },
      { text: "Q32. In India, which of the following year the Department of Ministry for Women and Child development was formed?", options: ["1983", "1985", "1987", "1991"], correct: 1 },
      { text: "Q33. Which of the following factors responsible for contributing in social change?", options: ["Cultural pluralism", "Outstanding leadership", "Technological development", "All of these"], correct: 3 },
      { text: "Q34. There were several evil social practices like sati, child marriage, ban on widow remarriage, practice of polygamy, etc. which wes a matter of debate during.................", options: ["17th Century", "18th Century", "19th Century", "20th Century"], correct: 2 },
      { text: "Q35. Schedule V and VI of the Indian constitution are related to...............", options: ["Decide state boundaries between the states", "Decide the powers and responsibilities of Panchayati Raj", "Protection of rights of tribals", "Protection of minorities in the country"], correct: 2 },
      { text: "Q36. Which one of the following is not the basis of community?", options: ["Common locality", "Community sentiment", "Common political ideology", "Common way of life"], correct: 2 },
      { text: "Q37. Which among the following is the distinctive characteristic of human society?", options: ["Capacity to propagate offspring's", "Aggressive behaviour", "Culture", "Self or We feeling"], correct: 2 },
      { text: "Q38. ............................. is a socially defined position in a group or society.", options: ["Role", "Interaction", "Status", "Deviance"], correct: 2 },
      { text: "Q39. Farming is the chief occupation of the people belonging to ......................", options: ["The pastoral classes", "The agricultural classes", "The commercial classes", "None of the above"], correct: 1 },
      { text: "Q40. In an agrarian society, who are living by tilling the lands of others on a crop sharing basis?", options: ["Cultivators", "Share croppers", "Overseers", "Seasonal peasants"], correct: 1 },
      { text: "Q41. Patriarchal society means ......................", options: ["a society dominated by men", "a society dominated by women", "a society where there is equality between men and women", "None of these"], correct: 0 },
      { text: "Q42. The Equal Remuneration Act, of _______ provides that equal wages should be paid to equal work.", options: ["1977", "1976", "1986", "2021"], correct: 1 },
      { text: "Q43. The National Average of child sex ratio (number of girl children per thousand boys) in the country as per Census 2011 was ....................................", options: ["961", "944", "914", "1020"], correct: 2 },
      { text: "Q44. ........................... are those laws that deal with family-related matters such as marriage, divorce, adoption, inheritance, etc.", options: ["Family Laws", "Law of Inheritance", "Religious Laws", "State Laws"], correct: 0 },
      { text: "Q45. Deforestation may reduce the chances of ..............................", options: ["Rainfall", "Soil Erosion", "Landslides", "All of these"], correct: 0 },
      { text: "Q46. What is the main significance of sustainable development?", options: ["to preserve the natural resources for the needs of the future generation", "to exploit the available resource for rapid improvement", "to increase the cost of available natural resources", "to increase the reservoirs of natural resources"], correct: 0 },
      { text: "Q47. Which of the following is not a natural resource?", options: ["Water", "Electricity", "Air", "Soil"], correct: 1 },
      { text: "Q48. Which sector is the backbone of Indian economy?", options: ["Agriculture sector", "Industrial sector", "Financial Sector", "Tourism Sector"], correct: 0 },
      { text: "Q49. Which among the following does not belong to welfare schemes for the farmers?", options: ["Kisan Credit Card Scheme", "SHG Bank Linkage Programme", "National Agricultural Insurance Scheme", "Employee Referral Scheme"], correct: 3 },
      { text: "Q50. When was On Farm Water Management Scheme launched?", options: ["July 2000", "March 2002", "March 2004", "January 2004"], correct: 1 },
      { text: "Q51. Which of the following is the major source of fresh water which is available in India?", options: ["Ocean Water", "River Water", "Pond Water", "Ground Water"], correct: 3 },
      { text: "Q52. The rank of India in terms of water availability per person pain the world is......................", options: ["130", "131", "132", "133"], correct: 3 },
      { text: "Q53. Ground water is accessed by", options: ["Drilling/Digging Wells", "Drip Irrigation", "Bamboo Irrigation", "None of these"], correct: 0 },
      { text: "Q54. Which Is Not a Source of Fresh Water?", options: ["Glaciers and ice sheets", "Oceans", "Rivers", "Surface run-off water"], correct: 1 },
      { text: "Q55. Which of the following is/are not causes of water scarcity?", options: ["Growing Population", "Growing water intensive crops", "Expansion of Irrigation facilities", "Water harvesting techniques"], correct: 3 },
      { text: "Q56. The Ministry of Water Resources estimates total water demand rising to in 2025 is .............", options: ["1093 BCM", "3003 BCM", "4053 BCM", "5083 BCM"], correct: 0 },
      { text: "Q57. Which Policy stipulates water allocation priorities?", options: ["Jal Kranti Abhiyan", "National mission for Ganga clean", "National water policy", "Jal Shakti mission"], correct: 2 },
      { text: "Q58. The Water (Prevention and Control of Pollution) Act was enacted in the year ..................", options: ["1979", "1974", "2004", "1994"], correct: 1 },
      { text: "Q59. The rapid reduction in groundwater table in several regions in India is primarily the result is....", options: ["Climate change", "Over exploitation of the ground water for irrigation", "Ground water use for domestic purposes", "Lack of artificial recharge of ground water"], correct: 1 },
      { text: "Q60. What is 'virtual water'?", options: ["Wastewater generated from domestic activities", "The volume of water used in the production of goods and services", "Water used for irrigation", "None of these"], correct: 1 },
      { text: "Q61. A major portion of the rural population consists of ........................  income groups.", options: ["Low", "Medium", "High", "None of these"], correct: 0 },
      { text: "Q62. Many companies are now turning their attention to .................  markets", options: ["Urban", "Rural", "Global", "None of these"], correct: 1 },
      { text: "Q63. For rural marketing ..............................  pricing is more suitable.", options: ["Penetration", "Skimming", "Going", "None of these"], correct: 0 },
      { text: "Q64. Marketing research is a part of .............................  stage of rural marketing strategy.", options: ["Execution", "Planning", "Feedback", "Implementation"], correct: 1 },
      { text: "Q65. White revolution relates  to .....................", options: ["Agriculture", "Dairy (Milk) farming", "Aquaculture", "Mineral resources"], correct: 1 },
      { text: "Q66. Green Revolution relates to .................", options: ["Agriculture", "Dairy (Milk) farming", "Aquaculture", "Mineral resources"], correct: 0 },
      { text: "Q67. Blue revolution relates to ...................", options: ["Aquaculture", "Agriculture", "Milk production", "Bee Keeping"], correct: 0 },
      { text: "Q68. Consider the following statements: 1) The Accelerated Irrigation Benefits Programme was launched during 1996-97 to provide loan assistance to poor farmers. 2) The Command Area Development Programme was launched in 1974-75 for the development of water-use efficiency. Which of these statements is/are correct?", options: ["1 only", "Both 1 and 2", "2 only", "None of these"], correct: 2 },
      { text: "Q69. Unnat Bharat Ahiyaan is the flagship programme of the .........................", options: ["Ministry of Women and Child Welfare", "Ministry of Human Resource Development (MHRD)", "Ministry of Agriculture", "Ministry of Rural Development"], correct: 1 },
      { text: "Q70. How many higher educational institutions have been identified for the implementation of Unnat Bharat Abhiyaan?", options: ["720", "750", "710", "950"], correct: 1 },
      { text: "Q71. Which of the following is the 'National Coordinating Institute' for the implementation of Unnat Bharat Abhiyaan?", options: ["IIT Chenai", "IIT Bombay", "IISc Bangalore", "IIT Delhi"], correct: 3 },
      { text: "Q72. The Unnat Bharat Abhiyaan is focused to promote development of rural areas based on .........", options: ["Ghandhian vision of 'rural republics' using local resources and decentralized eco-friendly technologies", "Ghandian vision of religious tolerance and grama swaraj", "Ghandian principle separation of politics from the influence of religion", "All of these"], correct: 0 },
      { text: "Q73. Unnat Bharat Abhyaan has an intention to ...............", options: ["To build strong base of rural education in higher educational institutions", "To leverage knowledge and resources of premier educational and research institute in rural development", "To inform the students about government schemes and programmes for rural development", "None of these"], correct: 1 },
      { text: "Q74. Unnat Bharat Abhiyaan focus on intervention in the following areas of rural development: 1. Human Resource Development 2. Material/Economic Development", options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"], correct: 2 },
      { text: "Q75. One of the following is not a characteristic of rural lifestyle.", options: ["Lower population density", "Better job opportunity in MNCs and higher level of income", "A smaller choice when it comes to shopping, medical services, etc.", "All of these"], correct: 1 },
      { text: "Q76. 'Pongal' and 'Baisakhi' are the harvest festival of the following states respectively.", options: ["Panjab and Karnataka", "Tamil Nadu and Karnataka", "Tamil Nadu and Punjab", "Punjab and Tamil Nadu"], correct: 2 },
      { text: "Q77. 'Geographical isolation' is one of the", options: ["Chronic health issues observed in rural areas of India", "One of the disparities faced by the rural people in India", "Method of punishment to the social offenders during traditional village life", "None of these"], correct: 1 },
      { text: "Q78. One of the following is the basic unit of society.", options: ["Family", "Non Governmental Organizations", "Religious units", "Social clubs"], correct: 0 },
      { text: "Q79. 'Coresidentiality' means", options: ["that the residences are located in the same locality in the rural area", "that they have joint ownership of property", "that members of a family live under the same roof", "that they eat together using a common kitchen"], correct: 2 },
      { text: "Q80. 'Commensality' implies", options: ["that the residences are located in the same locality in the rural area", "that they have joint ownership of property", "that members of a family live under the same roof", "that they eat together using a common kitchen"], correct: 3 },
      { text: "Q81. 'Co-parcenary' means", options: ["that the residences are located in the same locality in the rural area", "that they have joint ownership of property", "that members of a family live under the same roof", "that they eat together using a common kitchen"], correct: 1 },
      { text: "Q82. 'Linear Settlement' means ....................", options: ["the houses are strung out, each surrounded by its own compound. However, there is little to physically demarcate where one village ends and another begins.", "a tight cluster of houses is surrounded by the fields of the villagers.", "simply a scattering of homesteads or clusters of two or three houses. In this case also physical demarcation of villages is not clear.", "None of these"], correct: 0 },
      { text: "Q83. The biological and psychological function of a family include: 1. Reproduction 2. Division of Labour 3. Love and Affection 4. Selection of Life mate", options: ["1 only", "Both 1 and 2", "Both 1 and 3", "All of these"], correct: 2 },
      { text: "Q84. Which of the following is not a social and economic function of a family? 1. Status establishment 2. Division of Labour 3. Love and Affection 4. Selection of Life mate", options: ["1 only", "Both 1 and 2", "4 only", "3 only"], correct: 3 },
      { text: "Q85. Which of the following are the characteristics of caste system?", options: ["Restricted Food habits", "Reinforcement by Religious Beliefs", "Caste Associations", "All of these"], correct: 3 },
      { text: "Q86. Caste and Gender are..............", options: ["Not related", "Highly correlated", "Caste has no influence on gender behaviour", "None of these"], correct: 1 },
      { text: "Q87. Chastity of Women strongly related to ...............", options: ["Caste status", "Social behaviour of women", "Religious practices", "None of these"], correct: 0 },
      { text: "Q88. Rural Value System is primarily ....................................", options: ["Individualistic", "Communitarian and relational", "Self oriented", "All of these"], correct: 1 },
      { text: "Q89. One of the following is the reward of Rural Value System.", options: ["Economic dominance", "Political Status in the society", "Emotional Support", "None of these"], correct: 2 },
      { text: "Q90. Which of the following underpins the existence of human society and civilization?", options: ["Regular source of income", "Socio-economic status", "Muscle and Money power", "Nature"], correct: 3 },
      { text: "Q91. Which one of the following is a type of resource based on the sources of its origin?", options: ["Potential Resources", "Biotic and Abiotic resources", "Community Resources", "All of these"], correct: 1 },
      { text: "Q92. Who stated 'Soul of India lives in her villages'.", options: ["Bala Gangadhara Tilak", "Mahatma Gandhiji", "Sardar Vallabha Bhai Patel", "None of these"], correct: 1 },
      { text: "Q93. Gandhiji emphasised that all social property should be held in trust. This related to .............", options: ["Trusteeship", "Panchayat Raj System", "Democratic Decentralization", "All of these"], correct: 0 },
      { text: "Q94. Which of the following related with development of Rural Road infrastructure?", options: ["Pradhan Mantri Kisan Samman Yojana (PMKSY)", "Pradhan Mantri Awaas Yojana - Gramin (PMAY – G)", "Pradhan Mantri Gram Sadak Yojana (PMGSY)", "All of these"], correct: 2 },
      { text: "Q95. The Deendayal Upadhyaya Gram Jyoti Yojana (DDUGJY) was launched in ...........", options: ["2021", "2015", "2020", "2019"], correct: 1 },
      { text: "Q96. The Pradhan Mantri Ujjwala Yojana (PMUY) aims to provide .....................", options: ["clean cooking fuel to rural poor", "Electricity connection to rural households", "Supply of pure and clear drinking water rural households", "All of these"], correct: 0 },
      { text: "Q97. Which one of the following is instrumental Indian Green Revolution?", options: ["Former Prime Minister Smt. Indira Gandhi", "Shri M S Swaminathan", "Shri Varghese Kurian", "None of these"], correct: 1 },
      { text: "Q98. Paramparagat Krishi Vikas Yojana (PKVY) was launched in 2015 by the Prime Minister Sri Narendra Modi regime to promote ..........................", options: ["Cultivation of commercial crops", "Dairy farming", "Organic farming", "None of these"], correct: 2 },
      { text: "Q99. Which of the following is/are determinants of Rural Livelihood? 1. Gender 2. Caste 3. Inherited livelihood 4. Education and migration", options: ["1 and 2 only", "1, 2, and 4 only", "2, 3, and 4 only", "All of these"], correct: 3 },
      { text: "Q100. Which of the following is/are not a factor determining the Rural Livelihood Diversification? 1. Age 2. Consumption habits and preferences 3. Access to the Credit facility and ability to borrow 4. Dependency Ratio", options: ["2 only", "1 and 3 only", "1, 2, and 4 only", "1, 3, and 4 only"], correct: 3 },
      { text: "Q101. 'De Jure Possession' with respect to the ownership of land means ..............", options: ["Possession in the eyes of law with legal title to the land ownership", "Mere occupation and use of land and property", "Ownership of the land for being in possession for relatively longer period", "All of these"], correct: 0 },
      { text: "Q102. The formal ownership rights/presumptive titling is based on legal documents such as ..............", options: ["Sale Deed", "Tax Receipts", "Record of Rights", "All of these"], correct: 3 },
      { text: "Q103. Which of the following Act aims at 'digitization' of land records?", options: ["'Draft Model of Land Title Act, 2019' by NITI Aayog.", "National Sample Survey Report, 2019", "Land Redistribution and Reforms Policy, 2007", "Forest Rights Act, 2006"], correct: 0 },
      { text: "Q104. Which of the following grants equal rights to the women of Hindu community to the ancestral property?", options: ["Hindu Marriage and Succession Act, 2005", "Hindu Succession (Amendment) Act, 2005", "Draft Model of Land Titles Act, 2019", "Land Redistribution and Reforms Policy, 2007"], correct: 1 },
      { text: "Q105. The percentage amount of water locked up in glaciers is ............... of the water on earth.", options: ["5%", "3%", "2%", "97%"], correct: 2 },
      { text: "Q106. Which of the following is not a water management method?", options: ["Desiltation", "Artificial rains and feeding", "Afforestation", "All of these"], correct: 1 },
      { text: "Q107. The Water (Prevention and Control of Pollution) Act was enacted in ............... to provide for the prevention and control of water pollution, and for the maintaining or restoring of wholesomeness of water in the country.", options: ["1974", "1997", "2003", "2021"], correct: 0 },
      { text: "Q108. Animal husbandry refers ..........................", options: ["to livestock raising and selective breeding", "to aquaculture", "Commercial exploitation of animals", "None of these"], correct: 0 },
      { text: "Q109. Apiculture and Pisciculture related to the following respectively.", options: ["Fish Farming and Bee Farming", "Bee Farming and Fish Farming", "Bee Farming and Dairy Farming", "Poultry Farming and Fish Farming"], correct: 1 },
      { text: "Q110. JAM Trinity for rural non-farm livelihood promotion means.....................", options: ["Job, Achievement and Money", "Jan Dhan, Aadhar and Mobile", "Jan Dhan, Account and Money", "None of these"], correct: 1 },
      { text: "Q111. 'Skill India' campaign was launched in ...................", options: ["2020", "2015", "2018", "2022"], correct: 1 },
      { text: "Q112. NRLM stands for:", options: ["National Rural Labour Mission", "National Rural Livelihood Mission", "National Rural Legislative Mission", "None of these"], correct: 1 },
      { text: "Q113. Rural marketing is nowadays understood through the axes of 4A's which are", options: ["Availability, Affordability, Acceptability, and Awareness", "Availability, Affordability, Acceptability, and Ability", "Availability, Affordability, Ability, and Awareness", "Availability, Ability, Acceptability, and Awareness"], correct: 0 },
      { text: "Q114. Which of the following is/are the challenges of Rural Marketing?", options: ["Dispersed markets", "Lack of communication and transport facilities", "Prevalence of spurious brands and seasonal demand", "All of these"], correct: 3 }
    ],
    note: "the answers have been crosschecked and verified! enjoy ;))"
  };
}

// COI Quiz (coi-u1) - Constitution of India - 100 Questions
function getCOIQuiz() {
  return {
    id: "coi-u1",
    subject: "COI",
    unit: 1,
    name: "Unit 1",
    questions: [
      { text: "Q1. The Constitution of India was enacted by a Constituent Assembly set up", options: ["under a resolution of the Provisional Government", "under the Cabinet Mission Plan, 1946", "by the Indian National Congress", "under the Indian Independence Act, 1947"], correct: 1 },
      { text: "Q2. The members of the Constituent Assembly were", options: ["directly elected by the people", "nominated by various political parties", "nominated by the rulers of the Indian state", "elected by the provincial assemblies"], correct: 3 },
      { text: "Q3. The Constituent Assembly set up under the Cabinet Mission Plan had a strength of", options: ["389 members", "487 members", "298 members", "411 members"], correct: 0 },
      { text: "Q4. The first meeting of the Constituent Assembly of India was held on", options: ["16th August 1947", "09th December 1946", "26th November 1947", "26th January 1948"], correct: 1 },
      { text: "Q5. Which one of the following acted as the Provisional President of the Constituent Assembly?", options: ["C. Rajagopalachari", "Dr. Sachhidanand Sinha", "Dr. Rajendra Prasad", "Jawaharlal Nehru"], correct: 1 },
      { text: "Q6. On December 11, 1946 the Constituent Assembly elected ------ as its permanent Chairman / President.", options: ["Jawaharlal Nehru", "Dr. Rajendra Prasad", "K.M. Munshi", "Dr. B.R. Ambedkar"], correct: 1 },
      { text: "Q7. Who acted as the Chairman of the Drafting Committee of the Constituent Assembly?", options: ["C. Rajagopalachari", "Rajendra Prasad", "Jawaharlal Nehru", "B.R. Ambedkar"], correct: 3 },
      { text: "Q8. The strength of the Constituent Assembly, after the withdrawal of the Muslim League, was reduced to", options: ["329 members", "359 members", "299 members", "331 members"], correct: 2 },
      { text: "Q9. The Objective Resolution, which outlined the philosophy of the Indian Constitution, was moved in the Constituent Assembly by", options: ["B.R. Ambedkar", "Dr. Rajendra Prasad", "Jawaharlal Nehru", "Dr. S. Radhakrishnan"], correct: 2 },
      { text: "Q10. The Drafting Committee of the Constitution, including the chairman, comprised of", options: ["seven members", "nine members", "eight members", "five members"], correct: 2 },
      { text: "Q11. The Constitution of India was adopted on", options: ["26th November 1949", "26th January 1949", "31st December 1949", "26 January 1950"], correct: 0 },
      { text: "Q12. Who of the following is regarded as the architect of the Indian Constitution?", options: ["B.R. Ambedkar", "B. N. Rau", "Rajendra Prasad", "Jawaharlal Nehru"], correct: 0 },
      { text: "Q13. Who of the following acted as the Constitutional Advisor to the Constituent Assembly?", options: ["Dr. Sachhidanand Sinha", "Dr. Rajendra Prasad", "B.R. Amebdkar", "B.N. Rau"], correct: 3 },
      { text: "Q14. The Constitution of India came into force on", options: ["26th January 1950", "26th January 1952", "26th November 1949", "16 August, 1948"], correct: 0 },
      { text: "Q15. The Constituent Assembly of India took all decisions by", options: ["two-thirds majority", "all the above methods", "consensus", "simple majority"], correct: 1 },
      { text: "Q16. The Constitution of India, at present, contains", options: ["over 440 Articles", "295 Articles", "259 Articles", "395 Articles"], correct: 3 },
      { text: "Q17. How many schedules the Constitution of India contains?", options: ["10", "12", "9", "11"], correct: 1 },
      { text: "Q18. Into how many parts or chapters has Indian Constitution been divided?", options: ["22", "1", "11", "21"], correct: 0 },
      { text: "Q19. The Constitution describes the Indian Union as", options: ["None of these", "India, i.e., Bharat", "India, i.e., Hindustan", "India, i.e., Bharatvarsha"], correct: 1 },
      { text: "Q20. The idea of the Constitution of India was flashed for the first time by", options: ["Dr. Rajendra Prasad", "B R Ambedkar", "M K Gandhi", "None of these"], correct: 2 },
      { text: "Q21. The Constitution of India", options: ["provides single citizenship", "provides double citizenship", "provides multiple citizenship", "contains no provision regarding citizenship"], correct: 0 },
      { text: "Q22. Right to freedom can be restricted", options: ["on all the above noted grounds", "in the interest of friendly relations foreign states", "in the interest of public order", "in the interest of security of the states"], correct: 0 },
      { text: "Q23. Which one of the following freedom, enshrined in Article 19 of the Constitution, has been abolished?", options: ["freedom to assemble peacefully with arms", "freedom to reside and settle in any part of the country", "freedom to acquire, hold, use and dispose of property", "freedom to carry on any profession, occupation, trade or business"], correct: 2 },
      { text: "Q24. Which one of the following exercised the most profound influence on the Indian Constitution?", options: ["The Government of India Act, 1935", "The U.S. Constitution", "The UN Charter", "British Constitution"], correct: 0 },
      { text: "Q25. The theory of 'basic structure of the Constitution' implies", options: ["that certain features of the Constitution can be changed only after seeking prior approval of the majority of the judges of the Supreme Court", "that certain features of the Constitution are so basic to the Constitution that they cannot be abrogated", "none of the above", "that certain features of the Constitution can be changed by the Parliament with the prior approval of the majority of the state legislatures"], correct: 1 },
      { text: "Q26. Mountbatten plan refers to", options: ["Giving total independence to India by transferring power", "Partition of India", "Elect the members to form a Constituent Assembly", "None of these"], correct: 1 },
      { text: "Q27. One of the following was not a member of the Cabinet Mission visited India in the year 1946", options: ["None of these", "Lord Pethick Lawrance", "Sir Stafford Cripps", "A. V. Alexander"], correct: 0 },
      { text: "Q28. The voting age in general elections was reduced from 21 years to 18 years by the", options: ["44th Constitutional Amendment", "42nd Constitutional Amendment", "72nd Constitutional Amendment", "61st Constitutional Amendment"], correct: 3 },
      { text: "Q29. The National Flag of India adopted in the name of", options: ["Women of India", "Freedom fighters", "M K Gandhi", "Queen Elizabeth"], correct: 0 },
      { text: "Q30. What is the chief source of political power in India?", options: ["the Constitution", "the people", "the Parliament", "the Parliament and State Legislature"], correct: 1 },
      { text: "Q31. The Fundamental Rights of Indian citizens are contained in", options: ["none of these", "Part III of the Constitution", "Part IV of the Constitution", "the Seventh Schedule of the Constitution"], correct: 1 },
      { text: "Q32. Which one of the following ceased to be a Fundamental Right?", options: ["right to freedom of speech", "all these", "right to property", "right to constitutional remedies"], correct: 2 },
      { text: "Q33. The Fundamental Rights of Indian citizens", options: ["can be suspended by the President during national emergency", "cannot be suspended under any condition", "can be suspended by the President with the prior approval of the Supreme Court at any time", "can be suspended by the President during all types of emergencies"], correct: 0 },
      { text: "Q34. Who has been vested with the power to decide whether the restrictions imposed on the Fundamental Rights of Indian citizen are reasonable or not?", options: ["none of these", "the Judiciary", "the President", "the Parliament"], correct: 1 },
      { text: "Q35. The Government of India introduced Bharat Ratna and Padma awards under", options: ["Article 18 of the Constitution", "Article 25 of the Constitution", "Article 14 of the Constitution", "none of the above Articles"], correct: 0 },
      { text: "Q36. Under the provisions of which Article of the Constitution the government abolished the practice of untouchability?", options: ["Article 16", "Article 20", "Article 17", "Article 18"], correct: 2 },
      { text: "Q37. The Fundamental Rights of a citizen can be suspended", options: ["by the Supreme Court", "by the Parliament through a law enacted by two-thirds majority", "by the President during a national emergency", "none of these"], correct: 2 },
      { text: "Q38. For the enforcement of Fundamental Rights, the courts can issue", options: ["a writ", "an ordinance", "a notification", "a decree"], correct: 0 },
      { text: "Q39. The Constitution guarantees right against exploitation of 1. Children, 2. Women, 3. Tribal, 4. Dalits. Select the correct answer using the following codes:", options: ["1,2 and 3", "2,3 and 4", "1 and 2", "1 and 3"], correct: 2 },
      { text: "Q40. Which one of the following is a bulwark of personal freedom?", options: ["Habeas Corpus", "Mandamus", "Quo Warranto", "Certiorari"], correct: 0 },
      { text: "Q41. Under the Indian Constitution, a citizen", options: ["cannot be deprived of his life and liberty under any condition", "can be deprived of life and liberty only in accordance with the procedure established by law", "None of these", "can be deprived of life and liberty by the President during emergency"], correct: 0 },
      { text: "Q42. The writ of Habeas Corpus is issued", options: ["in the former of an order to stop proceedings in a certain case", "in the form of an order calling upon a person who has detained another person to bring that person before court and show authority for such detention", "by a superior court to the lower court directing it to transfer the record of proceedings in a case for its review", "by a superior court to do something in the nature of his allotted duty"], correct: 1 },
      { text: "Q43. The writ of Quo Warranto is an order from a superior court", options: ["the produce a person detained by an official before the nearest court within 24 hours", "to an inferior court to stop proceedings in a particular case", "to the lower court to transfer a case pending before it to the superior court for trial.", "whereby it can call upon a person to show under what authority he is holding the office"], correct: 3 },
      { text: "Q44. The writ of Mandamus is issued by a superior court", options: ["to produce an illegally detained person before a court within 24 hours", "to command a person or public authority to do something in the nature of public duty", "in all these cases", "to command a person or public authority to stop proceedings in a case in national interest"], correct: 1 },
      { text: "Q45. The writ of Certiorari is issued by a superior court", options: ["to an inferior court to transfer the record of proceedings in a case for its review", "to an officer to show his right to hold a particular office", "to a public authority to produce a person detained by it before the court within 24 hours", "to an inferior court to stop further proceedings in a particular case"], correct: 3 },
      { text: "Q46. Which of the following writs literally means 'you may have the body'?", options: ["Certiorari", "Quo Warranto", "Mandamus", "Habeas Corpus"], correct: 3 },
      { text: "Q47. A writ of Prohibition is issued by a superior court", options: ["to prevent an inferior court or tribunal from exceeding its jurisdiction or acting contrary to the rules of natural justice", "to an inferior court of body exercising judicial or quasi-judicial functions to transfer the record of proceedings in a case for its review", "whereby it can call upon a person to show under what authority he is holding the office", "to an authority to produce an illegally detained person before the court"], correct: 1 },
      { text: "Q48. Which one of the following writs literally means 'what is your authority'?", options: ["Prohibition", "Habeas Corpus", "Quo Warranto", "Certiorari"], correct: 2 },
      { text: "Q49. Jobs are reserved for SC and ST category", options: ["on the basis of annual income", "at the time of appointment", "on all these conditions", "at the time of pay review"], correct: 1 },
      { text: "Q50. Right to Privacy includes", options: ["right to reside in any part of", "right to personal liberty", "right to practice any profession and carry on any occupation", "right to move freely throughout the"], correct: 1 },
      { text: "Q51. Minority may be", options: ["Linguistic or religious", "Gender and racial", "Regional or national", "Racial or regional"], correct: 0 },
      { text: "Q52. Freedom of Press is included in", options: ["right to equality before law", "right to carry on any occupation or profession", "right to freedom of speech and expression", "right to personal liberty"], correct: 2 },
      { text: "Q53. A person arrested under punitive detention enjoys the right to", options: ["to be produced before the magistrate", "to be informed of the reason for the arrest and detention", "all these", "consult a lawyer of his choice"], correct: 2 },
      { text: "Q54. Which of the following comes under the jurisdiction of both the High Courts and the Supreme Court?", options: ["disputes between the Centre and the States", "disputes between the states inter state", "protection of the Fundamental Rights", "protection against violation of the Constitution."], correct: 2 },
      { text: "Q55. A Member of Parliament enjoys immunity from prosecution for having said anything", options: ["at a Press Conference", "in the Parliament and its committees", "at any of these places", "during the session of the Parliament"], correct: 3 },
      { text: "Q56. Which of the following is the guardian of the Fundamental Rights of the people enshrined in the Constitution?", options: ["The Supreme Court of India", "The President of India", "The Legislature", "The Parliament"], correct: 0 },
      { text: "Q57. The following Article is available even to aliens", options: ["Article 20", "Article 30", "Article 19", "Article 29"], correct: 0 },
      { text: "Q58. Which of the following confers upon the citizen, the right to approach a court of law for the protection and restoration of fundamental rights?", options: ["Right to life and liberty", "Right against Exploitation", "Right to Equality", "Right to Constitutional Remedy"], correct: 3 },
      { text: "Q59. The Fundamental Rights imply the rights", options: ["which are indispensable for the growth of human personality", "which a man inherits from the nature at the time of his birth", "which are enforced by the State", "which impose no obligation on a State"], correct: 0 },
      { text: "Q60. Which of the following immunities is available to the Governor of a State?", options: ["He cannot be arrested", "No criminal suit can be filed against the Governor", "No civil suit can be filed against the Governor", "All of the above"], correct: 3 },
      { text: "Q61. As per Article 21A the State shall provide free and compulsory education for all children until they complete the age of", options: ["20 years", "18 years", "10 years", "14 years"], correct: 3 },
      { text: "Q62. In which Articles the Right to Freedom of Religion is guaranteed under the Constitution of India?", options: ["19 – 21", "36 – 51", "14 – 18", "25 – 28"], correct: 3 },
      { text: "Q63. Which one of the following Fundamental Rights was described by Dr. B.R. Ambedkar as 'the heart and soul of Constitution'?", options: ["right to constitutional remedies", "right to religion", "all the above", "right to equality"], correct: 0 },
      { text: "Q64. A person cannot be detained under Preventive Detention law beyond a period of", options: ["six months", "two months", "three months", "six weeks"], correct: 2 },
      { text: "Q65. Article 33 of Indian Constitution prohibits", options: ["the right of the armed forces personnel to form association and unions", "discrimination on matters of public appointment", "all the above", "the practice of 'Untouchability' in any form"], correct: 0 },
      { text: "Q66. Constitution empowers the state governments to make special law and provisions for", options: ["Women and Children", "Workers in the Mines", "All of these", "Farmers"], correct: 0 },
      { text: "Q67. Who are not entitled to form association", options: ["Farmers", "Police Constables", "Merchants", "Teachers"], correct: 1 },
      { text: "Q68. Fundamental Duties of the Indian citizens were", options: ["added to the Constitution by the 441 Amendment", "added to the Constitution by the 42 amendment", "enshrined in the original Constitution", "added to the Constitution in the wake the Supreme Court judgment Keshavananda Bharati case, with consent of all the political parties"], correct: 1 },
      { text: "Q69. The Fundamental Duties of citizens", options: ["lie scattered throughout the Constitution", "are contained in the Presidential Order issued in 1979", "are contained in Schedule IX of Constitution", "are contained in Part IV-A of Constitution"], correct: 3 },
      { text: "Q70. Which one of the following has wrongly listed as a duty of Indian citizens", options: ["to promote harmony and the spirit common brotherhood among the people of India", "To uphold and protect the sovereign unity and integrity of the country", "to protect and preserve the natural environment", "to practice family planning and control population"], correct: 3 },
      { text: "Q71. Fundamental duty demands", options: ["To avoid corruption and delay in work", "To abide by the Constitution", "To work sincerely", "To abide by moral rules"], correct: 1 },
      { text: "Q72. Fundamental duties were incorporated in the constitution by the", options: ["42nd Amendment Act, 1978", "44th Amendment Act, 1978", "42nd Amendment Act, 1976", "25th Amendment Act, 1976"], correct: 2 },
      { text: "Q73. An integral part of the Parliament is", options: ["the Prime Minister of India", "the Chief Justice of India", "the Election Commissioner", "the President of India"], correct: 3 },
      { text: "Q74. The function of the Pro-Temp Speaker is to", options: ["Check if the election certificates of the members are in order", "swear-in members and hold charge till a regular Speaker is elected", "conduct the proceedings of the house in the absence of the Speaker", "officiate as Speaker when the Speaker is unlikely to be elected"], correct: 1 },
      { text: "Q75. The differences between the two houses of Parliament are resolved through", options: ["the mediation of Minister for Parliamentary Affair", "a joint committee of the two houses, specially constituted for this purpose", "a joint session of the two houses", "mediatory efforts of the officers of the two houses"], correct: 2 },
      { text: "Q76. The quorum or minimum number of members required to hold the meeting of either house of Parliament is", options: ["one-tenth", "one-fifth", "one-third", "one-fourth"], correct: 0 },
      { text: "Q77. Which of the following bills can be introduced in the Parliament only with the prior approval of the President?", options: ["Money Bills", "all these", "bill pertaining to impeachment of President", "bill pertaining to powers of the Supreme Court"], correct: 0 },
      { text: "Q78. The Speaker of the Lok Sabha has to address his letter of resignation to", options: ["the Prime Minister", "the Deputy Speaker of the Lok Sabha", "the President", "the Vice-President"], correct: 1 },
      { text: "Q79. Who of the following is considered the custodian of Lok Sabha?", options: ["the leader of the Opposition", "the Chief Whip of the ruling party", "the Prime Minister", "the Speaker"], correct: 0 },
      { text: "Q80. Who among the following may belong to the Rajya Sabha but can speak in both the Lok Sabha and the Rajya Sabha", options: ["ministers who are members of the Rajya Sabha", "the leader of the house in the Rajya Sabha", "the Deputy Chairman of the Rajya Sabha", "nominated members of the Rajya Sabha who are experts of a particular field"], correct: 0 },
      { text: "Q81. A member, after being elected as Speaker of Lok Sabha, generally", options: ["becomes the Chief Spokesman of his party", "continues to be a member of the party and seeks to promote its interests", "cuts off his connections with his party", "joins the ruling party"], correct: 2 },
      { text: "Q82. The Constitution has vested the executive power of the Union Government in", options: ["all the above three", "the Council of Ministers", "the President", "the Prime Minister"], correct: 2 },
      { text: "Q83. To be eligible for election as President a candidate must be", options: ["over 35 years of age", "over 55 years of age", "over 60 years of age", "there is no age limit prescribed by the Constitution"], correct: 0 },
      { text: "Q84. Who decides the disputes regarding election of the President?", options: ["the Parliament", "the Election Commission", "the Supreme Court", "both Supreme Court and High Courts"], correct: 2 },
      { text: "Q85. If the President wishes to tender his resignation before the expiry of his normal term, he has to address the same to", options: ["the Chief Justice of India", "the Vice-President of India", "the Speaker of Lok Sabha", "the Election Commission"], correct: 1 },
      { text: "Q86. The Vice-President is the ex-officio Chairman of", options: ["the National Development Council", "the Rajya Sabha", "None of the above", "the Planning Commission"], correct: 1 },
      { text: "Q87. What is the maximum strength of the Lok Sabha at any time in future?", options: ["545", "550", "525", "543"], correct: 1 },
      { text: "Q88. The members of Lok Sabha are", options: ["partly nominated and partly elected indirectly", "directly elected by the people", "indirectly elected through state legislatures", "partly elected directly and partly elected indirectly"], correct: 1 },
      { text: "Q89. The Speaker of the Lok Sabha is", options: ["elected by the members of the two houses at a joint sitting", "elected by the members of the Lok Sabha", "appointed by the President on the recommendations of the Prime Minister", "appointed by the President"], correct: 1 },
      { text: "Q90. The Parliament or a state legislature can declare a seat vacant if a member is absent without permission from the sessions for", options: ["120 days", "30 days", "90 days", "60 days"], correct: 3 },
      { text: "Q91. No person can contest elections for the membership of the Lok Sabha at the union legislature and Vidhan Sabha of the state legislature unless he is a citizen of India and has completed the age of", options: ["25 years", "18 years and 21 years respectively", "30 years", "28 years and 30 years respectively"], correct: 0 },
      { text: "Q92. Who of the following is the executive head of a State?", options: ["the President", "the Chief Minister", "None of these", "the Governor"], correct: 3 },
      { text: "Q93. The Indian Judiciary is a", options: ["dependent system on legislature and executive", "single and integrated judicial system", "Highest law making body", "Act on the orders by the Indian Parliament"], correct: 1 },
      { text: "Q94. The administrators of Union Territories are designated as", options: ["Commissioner", "Governor", "Lieutenant Governor", "Chief Secretary"], correct: 2 },
      { text: "Q95. The Supreme Court of India enjoys the power of judicial review which implies that it can declare the laws passed by the legislature and orders issued by the executive as unconstitutional, if", options: ["initiate cases at its own discretion", "review its own judgements", "they contravene any provision of the Constitution", "review the working of the subordinate courts"], correct: 2 },
      { text: "Q96. While imparting justice, the Supreme Court relies on the principle of", options: ["Due process of law", "Procedure established by law", "Rule of Law", "All of these"], correct: 3 },
      { text: "Q97. A judge of the Supreme Court can relinquish office before the completion of his tenure addressing his resignation to", options: ["the Union Law Minister", "the Chief Justice of India", "the President", "the Prime Minister of India"], correct: 2 },
      { text: "Q98. The members of the State Legislative Council are", options: ["wholly nominated", "wholly elected indirectly", "wholly elected directly by the people", "partly elected and partly nominated"], correct: 3 },
      { text: "Q99. The maximum gap between two sessions of Parliament can be", options: ["four months", "one year", "six months", "nine months"], correct: 2 },
      { text: "Q100. The Chief Justice and other judges of the High Court are appointed by", options: ["the Governor", "the Prime Minister", "the President of India", "the Chief Justice of India"], correct: 2 }
    ],
    note: "the answers have been crosschecked and verified! enjoy ;))"
  };
}

function getCOIQuiz_Unit2() {
  return {
    id: "coi-u2",
    subject: "COI",
    unit: 2,
    name: "Unit 2",
    questions: [
      { text: "Q1. The power to form new states or change the boundaries of existing states rests with", options: ["the Election Commission", "the President", "the Parliament", "none of these"], correct: 3 },
      { text: "Q2. The states were reorganized on linguistic basis in", options: ["1956", "1951", "1947", "1966"], correct: 2 },
      { text: "Q3. Which state enjoys the distinction of be the first linguistic state of India?", options: ["Tamil Nadu", "Andhra Pradesh", "Punjab", "West Bengal"], correct: 3 },
      { text: "Q4. The structure of administration in various union territories", options: ["is determined by the President", "has been prescribed in the Constitution", "is determined by the Union Home Minister", "is determined by the Parliament"], correct: 2 },
      { text: "Q5. The administrators of Union Territories are designated as", options: ["Chief Commissioners", "Administrators", "Lieutenant Governor", "all these"], correct: 3 },
      { text: "Q6. What is the maximum percentage of jobs that can be reserved by a state for backward class people in the government jobs?", options: ["75%", "50%", "22.50%", "27%"], correct: 3 },
      { text: "Q7. The President can dismiss a member of the Council of Ministers", options: ["with the consent of the Speaker", "at his discretion", "none of these", "on the recommendation of the Prime Minister"], correct: 2 },
      { text: "Q8. The President of India is bound to follow the advice given by the", options: ["Chief Justice of India", "Union Council of Ministers", "Attorney General of India", "Prime Minister of India"], correct: 2 },
      { text: "Q9. The ministers hold office during the pleasure of the President which in fact means during the pleasure of", options: ["None of these", "the parliament", "the Lok Sabha", "the Prime Minister"], correct: 0 },
      { text: "Q10. A member of a Parliament or a state legislature can be elected as President but", options: ["he has to relinquish his seat as soon as he is elected", "he has to resign his seat before contesting the election", "a member of Parliament can contest but a member of state legislature cannot contest", "he has to relinquish his seat within six months of his election"], correct: 2 },
      { text: "Q11. The Presidential address is prepared by", options: ["the Special Secretary of the President", "the Minister for Parliamentary Affairs", "the Prime Minister and his Cabinet", "a Cabinet Minister of the President's choice"], correct: 3 },
      { text: "Q12. To which of the following bills must the President accord his sanction without sending it back for reconsideration?", options: ["Money Bills", "Ordinary Bills", "bills seeking amendment to the Constitution", "bills passed by both the houses of Parliament"], correct: 3 },
      { text: "Q13. After a bill is passed by the Parliament it is sent to the President for his assent, who can return it for reconsideration to the Lok Sabha. But if the bill is re-passed by the Parliament and sent to the President for his assent he", options: ["has to sign it", "can submit the same to the people for referendum", "can get it nullified through the Supreme Court", "can send the bill to the Parliament for reconsideration for the second time"], correct: 2 },
      { text: "Q14. The defeat of government in Rajya Sabha leads to", options: ["its dismissal by the President", "None of these", "resignation of the Prime Minister", "advice by the President to the Prime Minister to relinquish office"], correct: 3 },
      { text: "Q15. The minimum age at which a person can be appointed Prime Minister of India is", options: ["35 years", "30 years", "25 years", "21 years"], correct: 0 },
      { text: "Q16. In the event of the resignation or death of the Prime Minister", options: ["the Council of Ministers stands automatically dissolved", "the President can take any of the above actions wrong", "the senior most member of the Council of Ministers automatically becomes the Prime Minister", "The Lok Sabha stands automatically dissolved and fresh elections must be held within six months"], correct: 1 },
      { text: "Q17. Who can dissolve the Lok Sabha before the expiry of its normal term of five years?", options: ["the President", "the President on the recommendation of the Prime Minister", "the Prime Minister", "the President on the recommendation of the Speaker"], correct: 3 },
      { text: "Q18. The President can call a joint session of the two houses of Parliament", options: ["if the amendment proposed to the bill by one house is not acceptable to the other house", "under all these conditions", "if the house does not take any action for six months on a bill remitted by other house", "if a bill passed by one house is rejected by the other"], correct: 2 },
      { text: "Q19. Who presides over the joint sessions of the Parliament?", options: ["the Speaker", "the Vice-President", "the President", "the Speaker and Vice-President by rotation"], correct: 3 },
      { text: "Q20. The Speaker of the Lok Sabha makes use of his casting vote only", options: ["in case of emergency", "in case of constitutional amendments", "to save the existing government", "in case of a tie"], correct: 0 },
      { text: "Q21. Lok Sabha passes vote on account to", options: ["assert its supremacy over finances", "to meet expenditure on secret services", "meet the expenditure during the period between the introduction of Budget and its passage", "to enable the government to spend on unexpected demands"], correct: 0 },
      { text: "Q22. The maximum gap between the two sessions of Parliament", options: ["nine months", "six months", "three months", "four months"], correct: 0 },
      { text: "Q23. Who convenes the joint sessions of the Lok Sabha and Rajya Sabha?", options: ["the Chairman of the Rajya Sabha", "the President", "the Speaker", "the Minister for Parliamentary Affairs"], correct: 3 },
      { text: "Q24. A Money Bill passed by the Lok Sabha can be delayed by the Rajya Sabha for a maximum period of", options: ["one month", "14 days", "three months", "two months"], correct: 2 },
      { text: "Q25. What happens if a Money Bill passed by the Lok Sabha is partially amended by the Rajya Sabha?", options: ["a joint sitting of the two houses is called to resolve the differences", "The Lok Sabha has to send back the bill for the reconsideration of the Rajya Sabha", "the bill lapses", "the Lok Sabha can proceed with the Bill without the amendments proposed by the Rajya Sabha"], correct: 1 },
      { text: "Q26. A Money Bill can originate", options: ["only in the Rajya Sabha", "only in the Lok Sabha", "only in a joint sitting of the two houses", "in either house of Parliament"], correct: 2 },
      { text: "Q27. Which one of the following sets of Bills is presented to the Parliament along with the Budget?", options: ["Finance Bill and Appropriation Bill", "Contingency Bill and Appropriation Bill", "Finance Bill and Contingency Bill", "Direct Taxes and Indirect Taxes Bill"], correct: 3 },
      { text: "Q28. The Council of Ministers has to tender its resignation if a vote of no-confidence is passed against it", options: ["by the two houses at a joint sitting", "by the Lok Sabha", "by the two houses of Parliament by two thirds majority", "by the Rajya Sabha"], correct: 2 },
      { text: "Q29. Who decides whether a bill is a Money Bill or not?", options: ["Speaker of Lok Sabha", "President", "select Parliamentary Committee", "Prime Minister"], correct: 2 },
      { text: "Q30. The Parliament of India cannot be considered a sovereign body because", options: ["of all these factors", "of the presence of certain Fundamental Rights of citizens in the constitution", "its authority is confined to jurisdiction earmarked by the Constitution", "laws passed by the Parliament can be declared unconstitutional by the Supreme Court"], correct: 0 },
      { text: "Q31. In case of differences between the two houses of Parliament over a bill, a joint session of the two houses is held where decision is taken by majority vote. In case there is a tie (votes in favour and against a bill are equal) how is the same resolved?", options: ["the bill is again submitted to vote of the two houses at a joint sitting after a gap of four weeks", "The bill is shelved for the session and taken up for consideration at the next session afresh", "the Speaker can make use of his casting vote", "the Chairman of the Rajya Sabha can make use of his casting vote"], correct: 1 },
      { text: "Q32. The Prime Minister is the link between", options: ["All these", "the President of India and Union Council of Ministers", "the President of India and both the Houses of Parliament", "the Legislature and the Executive"], correct: 0 },
      { text: "Q33. The size of the Council of Ministers at the centre decided by the strength of the", options: ["No such restriction", "Rajya Sabha", "parliament", "Lok Sabha"], correct: 0 },
      { text: "Q34. The size of the Ministry in a state is decided by the", options: ["Governor", "Members of the Legislative Assembly", "None of these", "Chief Minister"], correct: 2 },
      { text: "Q35. The seat of a member of the house declared vacant if he or she is", options: ["if accused of an offence for which the life or death punishment may be awarded", "if indulges in anti-party activity", "None of these", "absent to the session continuously for sixty days without prior notice and permission"], correct: 2 },
      { text: "Q36. Which of the following is not explicitly stated in the Constitution of India but followed as a convention?", options: ["All the parts of India are to be represented in the Council of Ministers", "The Finance Minister is to be a member of the Lower House", "The Prime Minister has to resign if he loses majority in the Lower House", "The Speaker of the Lok Sabha officiate as President of India in the absence of both the President and Vice – Presidents of India"], correct: 3 },
      { text: "Q37. If the Prime Minister of India belonged to the Uppers House of Parliament", options: ["he can make statements only in the Upper House", "he has to become a member of the Lower House within six months after being sworn in as the Prime Minister", "he will not be able to speak on the budget in the Lower House", "he will not be able to vote in his favour in the event of no confidence motion"], correct: 1 },
      { text: "Q38. What is the duration of Zero Hour in the Lok Sabha", options: ["none of these", "30 minutes", "15 minutes", "One hour"], correct: 0 },
      { text: "Q39. According to the Preamble, our Constitution envisages", options: ["Social justice", "Political Justice", "All these", "Economic justice"], correct: 1 },
      { text: "Q40. The Union Budget is presented to the Parliament normally on", options: ["the last day of February", "15th March", "the last day of March", "1st April"], correct: 3 },
      { text: "Q41. The maximum permissible interval between two sessions of Parliament as prescribed in our Constitution is", options: ["06 months", "One year", "09 months", "03 months"], correct: 2 },
      { text: "Q42. The Constitution of India does not mention the post of", options: ["Deputy Speaker of Lok Sabha", "Deputy Chairperson of Rajya Sabha", "All these", "Deputy Prime Minister of India"], correct: 2 },
      { text: "Q43. India is a Republic, because", options: ["the head of the State is elected for a fixed tenure", "it has an elected parliament", "it is a member of commonwealth", "it has a written Constitution"], correct: 3 },
      { text: "Q44. Indian Constitution provides for a", options: ["Bicameral system", "Unitary System", "Presidential System", "Unicameral system"], correct: 1 },
      { text: "Q45. An interpretation of the Indian Constitution is based on the spirit of the", options: ["Fundamental Rights", "Fundamental Duties", "Preamble", "Directive Principles of State Policies"], correct: 1 },
      { text: "Q46. The size of the Council of Ministers is decided by", options: ["Parliament", "President of India", "Strength of Lok Sabha", "Election Commission"], correct: 1 },
      { text: "Q47. The words 'socialist secular' and 'and integrity' were added to the Preamble of Indian Constitution by the ______ Amendment", options: ["42nd", "25th", "44th", "none of these"], correct: 3 },
      { text: "Q48. Indian Constitution has emphasized on securing social, economic and political justice to the citizens of the country. These objectives aim at establishing India as a", options: ["Sovereign State", "Secular State", "Developed State", "Welfare State"], correct: 2 },
      { text: "Q49. Who describes the Prime Minister of India as 'Primus Inter Pares' (first among equals)?", options: ["Lord Morley", "K. M. Munshi", "Harold Laski", "Sir William Vernon"], correct: 1 },
      { text: "Q50. The President will decide the question as to disqualification of the Members of Parliament in consultation with the", options: ["Speaker", "Prime Minister", "Election Commission", "Chief Justice of Inida"], correct: 3 },
      { text: "Q51. Which article provides that there shall be the Prime Minister of India?", options: ["Art. 74", "Art. 124", "Art. 52", "Art. 153"], correct: 3 },
      { text: "Q52. Who announces the Government policies on the floor of the House?", options: ["President", "Prime Minister", "Speaker of the Lok Sabha", "Finance Minister"], correct: 3 },
      { text: "Q53. Who presides over the meetings of the Union Council of Ministers?", options: ["Vice President", "Prime Minister", "President", "Speaker of Lok Sabha"], correct: 0 },
      { text: "Q54. Council of Ministers shall hold the office during the pleasure of", options: ["Prime Minister", "Members of the House", "President", "Speaker"], correct: 0 },
      { text: "Q55. Budget in India Constitution is classified into", options: ["Two types", "No such classification", "Three types", "Four types"], correct: 1 },
      { text: "Q56. Who among the following is referred as one of the officers of the parliament", options: ["None of these", "Deputy Speaker", "Council of Minister", "Prime Minister"], correct: 0 },
      { text: "Q57. Joint session is called in case of dead lock between the two Houses of the Parliament with regard to", options: ["Ordinary Bill", "Financial Bill", "Money Bill", "Both Ordinary and Financial Bill"], correct: 0 },
      { text: "Q58. According to the 91st Constitutional Amendment of 2003, the total strength of the Council of Ministers should not exceed ------------ of the total strength of the Lok Sabha.", options: ["25%", "10%", "15%", "22.50%"], correct: 3 },
      { text: "Q59. The President of India can nominate to the Rajya Sabha", options: ["20 members", "12 members", "08 members", "None"], correct: 3 },
      { text: "Q60. The number of Ministers in the Central Government is fixed by the", options: ["Prime Minister", "Speaker", "President", "Parliament"], correct: 1 },
      { text: "Q61. The salaries and allowances of the members of the Council of Ministers", options: ["are determined by the President in consultation with the Prime Minister", "have been stipulated in the Constitution", "are determined by the Parliament from time to time", "are fixed by the President in consultation with the Speaker"], correct: 3 },
      { text: "Q62. The power to control the expenditure of the Government of India rests exclusively with", options: ["the Comptroller and Auditor General", "the Parliament", "the Union Finance Minister", "the President"], correct: 2 },
      { text: "Q63. Who will appoint the Chief Minister of a State?", options: ["President of India", "Governor of that State", "Chief Justice of High Court of that State", "Prime Minister of India"], correct: 2 },
      { text: "Q64. The Chief Minister, who is the head of the government in a state, is", options: ["appointed by the governor on the advice of Chief Justice of the High Court", "appointed by the President", "appointed by the governor of that state", "elected by the state legislature"], correct: 0 },
      { text: "Q65. Who of the following is regarded the head of the state council of ministers?", options: ["the Chief Minister", "none of these", "the Governor", "the Speaker"], correct: 1 },
      { text: "Q66. A member of the council of ministers can hold office without being a member of the state legislature for a maximum period of", options: ["three months", "one year", "two years", "six months"], correct: 2 },
      { text: "Q67. Who among the following enjoys the distinction of being the first woman Dalit Chief Minister of a state?", options: ["PadmajaNaidu", "Nandani Satpati", "Sarojani Naidu", "Mayawati"], correct: 2 },
      { text: "Q68. What is the main function of the Lok Sabha?", options: ["All of these", "to function as a court", "to levy taxes", "to legislate"], correct: 3 },
      { text: "Q69. Which part of the constitution deals with citizenship?", options: ["Part I", "Part IV", "Part II", "Part III"], correct: 0 },
      { text: "Q70. The Constitution of India was adopted on", options: ["15 August 1948", "26 January 1950", "26 November 1949", "1 January 1949"], correct: 1 },
      { text: "Q71. How many schedules are there in the Indian Constitution?", options: ["12", "10", "14", "8"], correct: 3 },
      { text: "Q72. The title of the President of India is?", options: ["The President of India", "All the above", "The President of the Indian Union", "The Head of State"], correct: 2 },
      { text: "Q73. The President of India can take decisions on?", options: ["all matters related to external affairs", "All of these", "matters relating to national security", "matters relating to defense"], correct: 2 },
      { text: "Q74. The Vice-President of India is elected by?", options: ["Members of state legislatures", "people of India", "None of the above", "Members of both houses of Parliament"], correct: 1 },
      { text: "Q75. The Chief Justice of India is appointed by?", options: ["None of the above", "President of India", "Prime Minister", "members of Parliament"], correct: 1 },
      { text: "Q76. The Constitution of India is?", options: ["Written constitution of equal length to others", "Unwritten constitution", "The longest written constitution", "The shor test written constitution"], correct: 3 },
      { text: "Q77. Which is the supreme law of the land in India?", options: ["The Parliament laws", "The Judiciary decisions", "The Executive Orders", "The Constitution"], correct: 3 },
      { text: "Q78. The fundamental duties are enshrined in?", options: ["Part IV-A", "Part V-A", "Part III", "Part III-A"], correct: 3 },
      { text: "Q79. The Directive Principles of State Policy are?", options: ["justiciable", "partially justiciable", "not justiciable", "None of the above"], correct: 0 },
      { text: "Q80. The President of India can declare a national emergency under?", options: ["Article 360", "Article 352", "All of the above", "Article 356"], correct: 1 },
      { text: "Q81. Which article of the Constitution deals with the abolition of untouchability?", options: ["Article 25", "Article 17", "Article 29", "Article 15"], correct: 1 },
      { text: "Q82. The right to property is?", options: ["A Fundamental Right", "A Legal Right", "A Constitutional Right", "None of the above"], correct: 0 },
      { text: "Q83. The Indian Constitution provides for?", options: ["Universal Adult Suffrage", "All of the above", "Reserved seats for women", "Reserved seats for minorities"], correct: 0 },
      { text: "Q84. The power to amend the Constitution is vested in?", options: ["The President", "The Supreme Court", "The people of India", "The Parliament"], correct: 2 },
      { text: "Q85. The constitution can be amended by?", options: ["Unanimity in Parliament", "Three-fourths majority in Parliament", "Simple majority in Parliament", "Two-thirds majority in Parliament"], correct: 2 },
      { text: "Q86. Which amendment granted voting rights to women in India?", options: ["20th Amendment", "14th Amendment", "19th Amendment", "Constitution itself"], correct: 2 },
      { text: "Q87. The Lok Sabha has a maximum strength of?", options: ["545", "500", "552", "600"], correct: 1 },
      { text: "Q88. The Rajya Sabha has a maximum strength of?", options: ["250", "350", "300", "200"], correct: 3 },
      { text: "Q89. The tenure of Lok Sabha members is?", options: ["3 years", "6 years", "4 years", "5 years"], correct: 2 },
      { text: "Q90. The tenure of Rajya Sabha members is?", options: ["6 years", "4 years", "3 years", "5 years"], correct: 1 },
      { text: "Q91. The state government is headed by?", options: ["Chief Judge", "Chief Minister", "Chief Commissioner", "Chief Secretary"], correct: 1 },
      { text: "Q92. The state legislature can have?", options: ["Three houses", "Both (a) and (b)", "Two houses", "Only one house"], correct: 3 },
      { text: "Q93. The power to declare war and peace rests with?", options: ["Union Cabinet", "Prime Minister", "President", "Parliament"], correct: 2 },
      { text: "Q94. The Supreme Court has how many judges including the Chief Justice?", options: ["25", "31", "35", "30"], correct: 0 },
      { text: "Q95. The constitutional amendment which gave constitutional status to village panchayats is the?", options: ["71st Amendment", "74th Amendment", "73rd Amendment", "72nd Amendment"], correct: 0 },
      { text: "Q96. Choosing eco-friendly transportation supports?", options: ["Cultural heritage", "Global inequality", "Political reforms", "Sustainability"], correct: 1 },
      { text: "Q97. The constitution grants citizenship based on?", options: ["Both descent and place of birth", "Government discretion", "Place of birth only", "Descent only"], correct: 3 },
      { text: "Q98. How many languages are listed in the 8th Schedule of the Constitution?", options: ["18", "25", "22", "15"], correct: 3 },
      { text: "Q99. The constitutional position of the Prime Minister is the?", options: ["Judicial officer", "Legislative head", "Executive head", "Both (a) and (b)"], correct: 2 },
      { text: "Q100. Which article abolishes the practice of untouchability?", options: ["Article 16", "Article 17", "Article 18", "Article 15"], correct: 3 }
    ],
    note: "the answers are not cross-checked. proceed with caution!"
  };
}

let currentQuiz = null;
let currentQuestion = 0;
let userAnswers = {};
let answerRevealed = {};
let quizAttempts = {};
let currentTab = 'quiz';
let activeFilters = { subjects: new Set(), units: new Set() };
let randomizeQuestions = localStorage.getItem('randomizeQuestions') === 'true';
let randomizeOptions = localStorage.getItem('randomizeOptions') === 'true';
let quizStartTime = null;
let currentQuizStartTime = null;
let timerInterval = null;
let quizTimers = {}; // map quizId -> start timestamp (ms)
let currentQuizCompleted = false;

function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function updateTimer() {
  if (!quizStartTime) return;
  const elapsed = Math.floor((Date.now() - quizStartTime) / 1000);
  const timerEl = document.getElementById('timerDisplay');
  if (timerEl) {
    timerEl.textContent = formatTime(elapsed);
  }
}

function startTimer() {
  // Start fresh timer (reset any previous state)
  try { if (timerInterval) clearInterval(timerInterval); } catch (e) {}
  quizStartTime = Date.now();
  currentQuizStartTime = quizStartTime;
  try { if (currentQuiz && currentQuiz.id) quizTimers[currentQuiz.id] = quizStartTime; } catch (e) {}
  try { console.debug && console.debug('startTimer', { quizId: currentQuiz && currentQuiz.id, quizStartTime }); } catch (e) {}
  timerInterval = setInterval(updateTimer, 1000);
  updateTimer();
}

function stopTimer() {
  let elapsed = 0;
  try {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    // Prefer per-quiz start time if available
    let ref = null;
    try { if (currentQuiz && currentQuiz.id && quizTimers[currentQuiz.id]) ref = quizTimers[currentQuiz.id]; } catch (e) {}
    if (!ref) ref = quizStartTime || currentQuizStartTime;
    if (ref) elapsed = Math.floor((Date.now() - ref) / 1000);
    // clear per-quiz timer entry
    try { if (currentQuiz && currentQuiz.id && quizTimers[currentQuiz.id]) delete quizTimers[currentQuiz.id]; } catch (e) {}
    try { console.debug && console.debug('stopTimer', { quizId: currentQuiz && currentQuiz.id, ref, elapsed }); } catch (e) {}
  } catch (e) {
    console.warn('stopTimer error', e);
  }
  // reset start times so timer is considered stopped
  quizStartTime = null;
  currentQuizStartTime = null;
  return elapsed;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeQuizInstance(baseQuiz) {
  if (!baseQuiz) return null;
  const copy = {
    id: baseQuiz.id,
    subject: baseQuiz.subject,
    unit: baseQuiz.unit,
    name: baseQuiz.name,
    questions: baseQuiz.questions.map(q => {
      let options = q.options.slice();
      let correct = q.correct;
      if (randomizeOptions) {
        // Create array of [option, originalIndex] pairs
        const indexedOptions = options.map((opt, i) => [opt, i]);
        // Shuffle the indexed options
        for (let i = indexedOptions.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
        }
        // Extract shuffled options and find new correct index
        options = indexedOptions.map(pair => pair[0]);
        correct = indexedOptions.findIndex(pair => pair[1] === q.correct);
      }
      return {
        text: q.text,
        options: options,
        correct: correct
      };
    })
  };
  if (randomizeQuestions) {
    copy.questions = shuffle(copy.questions);
  }
  return copy;
}

function toggleRandomize() {
  try {
    const el = document.getElementById('randomizeToggle');
    randomizeQuestions = !!(el && el.checked);
    localStorage.setItem('randomizeQuestions', randomizeQuestions ? 'true' : 'false');
    if (currentQuiz && currentQuiz.id) {
      selectQuiz(currentQuiz.id);
    }
  } catch (err) {
    console.warn('Unable to toggle randomize', err);
  }
}

function toggleRandomizeOptions() {
  try {
    const el = document.getElementById('randomizeOptionsToggle');
    randomizeOptions = !!(el && el.checked);
    localStorage.setItem('randomizeOptions', randomizeOptions ? 'true' : 'false');
    if (currentQuiz && currentQuiz.id) {
      selectQuiz(currentQuiz.id);
    }
  } catch (err) {
    console.warn('Unable to toggle randomize options', err);
  }
}

function getKannadaQuizzes() {
  const rawQuestions = `1	Avana hesaru enu ?' in English is __________ .	What is his name ?	His name is 	your name is 	What is her name ?
2	Who is she ? ' in Kannada is _________	Avalu yaaru ? 	naanu yaaru	avanu yaru	ivaru yaaru
3	________  yaava uuru ?	idu	nanna	ninna	avara
4	_______ yaaru ? 	niivu	nimma	hege	summane
5	_______ huDugi .	avaLu  	avanu	ivanu	iva 
6	adu namma _______ .	kaaleeju	adyapaka	upanyasaka	pranshupaala
7	ivanu namma _________	aNNa	tangi	akka	amma
8	nimma hesru _____ 	eenu 	yaru	yake	yaavaga
9	If 'niivu' becomes 'nimma' what would be 'naanu'  ?	nanna	avana	avala	adara
10	What is  English translation of the word 'naanu' ?	I 	you	he	she
11	What is English translation of the word 'naavu' ?	We	I	you 	She
12	What is English translation of the word 'namma' ?	our	their	your  	her
13	What is  English translation of the word 'avaLu' ?	she	her	him	his
14	What is English translation of the word 'namage' ?	us	our	your 	their
15	What is English translation of the word 'nanna' ?	my	I	we	us
16	What is Kannada translation of the word 'this' ?	idu	adu	yaaru	eenu
17	What is Kannada translation of the word 'they' ?	avaru 	avanu	naavu	nanna
18	What is Kannada translation of the word 'who' ?	yaaru 	yaake	yaavaga	yaaraddu
19	What is Kannada translation of the word 'your'?	ninna	naavu	namage	nimage
20	What is Kannada translation of the word 'her' ?	avaLa	avana	avanu  	avaru
21	What is Kannada translation of the word 'it' ?	idu	eenu	heege	enthadu
22	Naanu NITTE vidyaarthi ' in English is _______ .	I am NITTE student	NITTE student I am	I NITTE student	I student of NITTE
23	Ivaru namma taayi' in English is _________.	She is my mother	She my mother	My mother is She	She my mother is
24	AvaLu nanna tangi' in English is _______ 	She is my sister	She is my mother	He is my brother	She is my aunt
25	Avru VTU vidyaarthi ' in English is_______ 	They are VTU student	He is VTU student	She is VTU student	I am VTU student
26	 'idu Udupi ' in Engliish is ________	This is Udupi	That is Udupi	There is Udupi	Here is Udupi
27	The Kannada question “Avalu hege mathanaaduthale” is “How does she speak?” . English equivalent word for the interrogative 'Hege'is ______.	how	why	where	when
28	Interrogative or Questioning words are called ______ in Kannada language.	Prashnaarthaka Padagalu	kriya padagalu	naama padagalu	none
29	The pronoun 'It' in Kannada is  _________________.	idu	avanu	naanu	namma
30	“Avaru Mumbaige hodaru" The English equivalent of the sentence is “They went to Mumbai”: In this sentence ______ is a Pronoun.	avaru 	mumbai	hodaru	none of these
31	In the Kannada sentence “Nimma hesaru enu”? which means “What is your name”?____ is the interrogative word.	enu	hesaru	nimma	none of these
32	In the Kannada sentence “Aa huDuga yaaru”? which means “Who is that boy”?____ is the interrogative word.	yaaru 	huDuga	Aa	none of these
33	In the Kannada sentence “Nimma uuru yaavudu”? which means “ Which is your native place”?____ is the interrogative word.	yaavudu	nimma	uuru	none of these
34	“Avanu nanna maga" The English equivalent of the sentence is “He is my son”.In this sentence ______ is a Pronoun.	avanu	nanna	maga	none of these
35	“Avaru nanna tande" The English equivalent of the sentence is “He is my fother”. In this sentence ______ is a Pronoun.	avaru 	nanna	tande	all the above 
36	Idu computer' it means _______ .	this is computer	that is computer	there is computer	none of these 
37	"ivaLu nanna magaLu'. The English equivalent of the sentence is "She is my daughter". In the sentence ______ is a pronoun.	ivaLu	nanna	magaLu	none of these
38	idu yaara ruumu ?' in English is _______ .	Whose room is this ?	What room is this ?	Which room is this ?	none of these
39	Aa gaaDi nimmadaa ?' in  English is ____.	Is that vehicle yours ?	Is this your vehicle ?	Whose vehicle is that	none of these
40	dhanyavaada saar' in English is _____ .	Thank you sir	sorry sir	 Welcome sir	bye sir
41	“Avaru Delhige hodaru” The English equivalent of the sentence is “They went to Delhi”  In this sentence ____ is a Noun.	Delhi	avaru	hodaru	none of these
42	“Sachin elli” The English equivalent of the sentence is “Where is Sachin?”  In this sentence ____ is a Noun.	Sachin	elli	Sachin ellli	none of these
43	The equivalent Kannada sentence for “Do you want coffee?" in Kannada is______.	Nimage Kaafi beke?	Nanage Kaafi beke?	Avarigee Kaafi beke?	ivarigee Kaafi beke?
44	The equivalent Kannada sentence for “Is that your house ?" in Kannada is______.	adu nimma manenaa ?	yavudu nimma mane ?	nimma mane elli ?	none of these
45	The equivalent Kannada sentence for "Which book is that?"  in Kannada is______.	Yaava pustakaa adu ? 	yaara pustaka ?	nsnns pustakavee ?	nimma pustakavee ?
46	__________ is the meaning of the word 'hello' in Kannada language.	namaskaara	tiraskaara	upakaara	sahakaara
47	_________ is the meaning of the word 'sorry' in Kannada language.	kshamisi	Shikshisi	smadaana	sariyaagi
48	_________ is the meaning of the word 'house' in Kannada language.	mane	guDi	devasthana	shaale
49	_________ is the meaning of the word 'name' in Kannada language.	hesaru	usiru	bisilu	hasiru
50	_________ is the meaning of the word 'promise' in Kannada language.	pramaaNa	samaadaana	udaari	vihaari
51	_________ is the meaning of the word 'marriage' in Kannada language.	maduve	upanayana	siimantha	huttu habba
52	_________ is the meaning of the word 'drama' in Kannada language.	naataka	paata	uuta	maata
53	_________ is the meaning of the word 'lesson' in Kannada language.	paTa	uuta	haTa	chaTa
54	Shubharaatri in English is_______________	Good night	Good morning	Good evening	Good afternoon
55	Shubha dina in English is____________	Good day	Bad day	Monday	Friday
56	All the best in Kannada __________	Shubhavaagali	Shubharaatri	Arambavagali	Koneaagali
57	Happy new year in Kannada is_____________	Hosa varShada shubhaashayagaLu	huTTu habbadha shubhaashayagaLu	madveya shubhaashayagaLu	None of these
58	Udupi is beautiful in Kannada is __________	Udupi sundaravaagidhe	Udupi sundara	Udupi jananibiDavaagide 	None of these
59	DhanyavaadagaLu in English is ____________.	Thank you	Welcome	Sorry	Hello
60	Welcome in Kannada is __________.	susvaagata	abhyagata	atithi	Banni
61	"you are beautiful' in Kannada is _______	neevu sundaravagidhiri	nivu  sundaravaagilla	 neevu chikka maguvinante	neevu chelvuve alla
62	"may God bless you" in Kannada is.________ .	devaru oLLeyadu maaDali	devaru nimmondigirali	devaru pratyakshvaaagali	devaru vara koDli
63	gaNita' in English is.______ 	mathematics	physics	biology	commerce
64	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ Aa bike ______'  (mine)	nannadu	avaladu	avanadu	avaradu
65	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ ivaru ______ tande’  (my)	nanna	ninna	avanadu	avala
66	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ adu namma ______’ (home)	mane	gudi	devastana	mandira
67	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ avanu ninna  ______’ (brother)	aNNa	tangi	akka	chikamma
68	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ naanu belige _____ bande ’  (early)	bega	tadavaagi	oDoDi	nidanavagi
69	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ naanu sanje ______bande’  (late)	tadavaagi	nidaanavaagi	bega bega	nadedu nadedu
70	Fill in the blank with the suitable Kannada form of the word given in the bracket .‘ adu maavina ______’ (tree)	mara	gida	sasi	bija
71	‘Nimage huttu habbada ______’(wishes).	Shubhashayagalu	vandanegalu	namaskara	none of these
72	‘Navu ottige Delhige  ______’(go).	hogoNa	baroNa	NaDeyoNa	kurooNa
73	Latha avana  ________(Mother).	amma	akka	tangi	chikamma
74	Namaskara’ in Kannada language is equivalent to _______	All of these	good afternoon	hey	good morning
75	________is used during closure of a conversation in Kannada .	Dhanyavadagalu	kshamisi	dayamaadi	none of these
76	 'Dayamadi’ is a polite request in Kannada language which is equivalent to______	please	sorry sir	thank you	all the above 
77	The translation of the question “Who is he?” is “Avanu yaaru?”. The Kannada equivalent word for 'Who' is ______.	yaaru 	hege	yelli 	enu
78	alli nivu enu kelasa maDuttiraa?' The English equivalent word for 'kelasa' is _____.	work	clerk	shop	timepass
79	avana mane elli ide?' The English equivalent word for 'elli' is _________.	where	how	when	why
80	avara maguvina hesaru enu?' The English equivalent word for 'magu' is ________.	child	son	daughter	name
81	Kannada term 'Yeradu' in English number system stands for ______.	2	5	9	7
82	Kannada term 'mooru' in English number system stands for _______.	3	5	4	8
83	Kannada term 'entu' in English number system stands for _____.	8	6	1	3
84	The appropriate equivalent Kannada word for 'Lakh' is ______.	laksha	koti	noor	hattu
85	The appropriate equivalent Kannada word for 'Crore' is ______.	koti	noor	entu	noora hattu
86	Kannada term 'hannereDu' in English number system stands for _______.	12	15	17	16
87	Kannada term 'sonne' in English number system stands for _______.	0	10	100	1
88	Kannada term 'eeLu' in English number system stands for _______.	7	17	27	37
89	adu hasiru mara' The English equivalent word for 'hasiru' is _____.	green	yellow	black	white
90	aa emmeya banna kappu' The English equivalent word for 'kappu' is _____.	black	red	white	purple
91	avaru namma maneya hiriya sadasya' The English equivalent word for 'hiriya' is _____.	old	young	new	useless
92	avalu tumba olleya hudugi' The English equivalent word for 'olleya' is _____.	good	Bad day	smart	clever
93	namma maneya baNNa biLi' The English equivalent word for 'biLi' is _____.	White	brown	pink	yellow
94	adu kempu gulabi' The English equivalent word for 'kempu' is _____.	red	pink	orange	white
95	adu tumba doDDa mara' The English equivalent word for 'doDDa' is _____.	big	small	short	height
96	keTTa kelasa madbeda' The English equivalent word for 'keTTa' is _____.	bad	good	useless	none of these
97	nanna mane tumba chikkadu' The English equivalent word for 'chikkadu' is _____.	small	big	large	all of these
98	lekka maaDuvudu tumba sulabha' The English equivalent word for 'sulabha' is _____.	easy	hard	tough	painful
99	nanna kai khaali aagide' The English equivalent word for 'khaali' is ___________.	empty	full	half	zero
100	idu nanna hosa batte' The English equivalent word for 'hosa' is _____.	new	old	gold	none of these
101	ii laaDu tumba gaTTi ide' The English equivalent word for 'gaTTi' is _____.	hard	soft	smooth	all of these
102	avana chila bhaara ide' The English equivalent word for 'bhaara' is _____.	weight	height	length	none of these
103	idu agalavaada raste' The English equivalent word for 'agala' is _____.	wide	big	small	none of these
104	Kannada word for 'Time' is ______ .	samaya	ratri	belige	sanje
105	Kannada word for 'Clean' is ______ .	shubra	gobbara	tabara	kabara
106	Kannada word for 'Dry 'is ______ .	oNa	hasi	kasi	bisi
107	Kannada word for 'Dirty' is ______ .	galiiju	suchi	ruchi	none of these
108	Kannada word for 'Fresh' is ______ .	taaja	haLasu	haLatu	hosatu
109	Kannada word for 'Expensive' is ______ .	dubaari	aabari	udaari	tarahevaari
110	Kannada word for 'Light' is ______ .	hagura	bhaara	dappa	teLLage
111	illi yaavudaadaru ruumu _______ ideyaa?  (for rent)	baaDigege	maaratakke	boogyakke	durastige
112	________ tiLidiruvante, yaavude ruumu illi illa (for me)	nanage	ninage	avanige	avaLige
113	_________ tumba hasivaguttide (for him)	avanige	adakke	avarige 	avugLige
114	aa ruumu _______ athava doDDadoo. (small)	chikkadoo	olLLeyadoo	hattira	duura
115	adu _____ mane. (whose )	yaara 	yaavudara	elliya	none of this
116	aa mane tumbaa _______ (big)	doDDadu	haLeyadu	hosatu	chikkadu
117	nimma maneyalli _____ iddare ?(who)	yaaru 	yaake	yavudkke	eenakke
118	idu pustaka yaarddu ______ athava avaraddoo ?(yours)	nimmadoo	nannadoo	nammmadoo	none of this
119	ii kaaleju _______ (yours)	nimmadaa	nammada	avaradaa	ellaradde 
120	namma shaale tumba ______ (old)	haLeyadu	hosadu	ittiichinadu	naaLeyaddu
121	Transform the following word of KannaDa as per the given example.saNNa -saNNadu ::  doDDa -______ 	doDDadu	chikkadu	hiriya	kiriya
122	Transform the following word of KannaDa as per the given example. saNNa- saNNadu:: chikka -_______	chikkadu	chikkadaadaddu	chikkavarddu	chikkavaLaddu
123	Transform the following word of KannaDa as per the given example.saNNa -saNNadu ::  haLeya -______ 	haLeyaddu	hoasatu	haLate	hoaste
124	Transform the following word of KannaDa as per the given example. saNNa- saNNadu:: avara-_______	avaraddu	avaLaddu	avanddu	houdu
125	Transform the following word of KannaDa as per the given example. saNNa - saNNaddu :: ivara ____	ivarddu	ivaLaddu	avanadu	avaraddu
126	Transform the following word of KannaDa as per the given example. Raaja - Raajanadu :: ravi - ____-	raviyadu	ravienda	rajaninda	none of thies
127	Transform the following word of KannaDa as per the given example. Raaja - Raajanadu :: amma _ ____	ammanadu	ammanige	ammanigaagi	ammanalli
128	Transform the following word of KannaDa as per the given example.Raaja -raajanadu :: akka - ___	akkanadu	akkanigaagi	akkaninda	akkanigoskara
129	Transform the following word of KannaDa as per the given example. Raaja - Raajandu :: nanna -___	nannadu	nanninda 	nanagaagi	nangoskara
130	Transform the following word of KannaDa as per the given example. Raaja - Raajanadu :: snehita - ____ 	snehitanadu	snehitanige	snehitanaddu	sneha
131	Transform the following word of KannaDa as per the given example. Mane - maneyalli :: hotel - ?	hotelinalli	hoteininda	hoteligaagi	hoteligoskara
132	Transform the following word of KannaDa as per the given example. Mane - maneyalli :: ruumu - ____	ruuminalli	ruumige	ruuminda	yaavudu alla
133	Transform the following word of KannaDa as per the given example. Mane - maneyalli :: uuru - ____	uurinalli 	uurige	uurinavaru	uurinda
134	Transform the following word of KannaDa as per the given example. Mane - maneyalli :: angaDi - _______	angaDiyalli	angaDige	angaDine	 yaavudu alla
135	Transform the following word of KannaDa as per the given example. Mane - maneyalli :: chandra -____ 	chandranalli	chandranige	chandranante	chandranee
136	Transform the following word of KannaDa as per the given example. saNNa - saNNavaLu :: udda - ___	uddadavLu	kuLLa	giDDa	yaavudu alla
137	Transform the following word of KannaDa as per the given example. saNNa - saNNavaLu  :: doDDa - ____	doDDavaLu	chikkavaLu	saNNavaLu	paapadavaLu
138	Transform the following word of KannaDa as per the given example. saNNa - saNNavaLu :: ettara -  ___	ettaradavaLu	 kuLLa	udda	saNNa
139	Transform the following word of KannaDa as per the given example. Shrinagara - shrinagaradalli :: raamanagara -   ?	raamangaradalli 	raanagarada	raamangardava	raamanagarakke
140	Transform the following word of KannaDa as per the given example. Shrinagara - shrinagaradalli :: kaarkaLa-   ?	kaarkaLadalli	kaarakaLakke	kaarkaLadinda	yaavudu alla
141	doDDadu  : doDDadakke :: chikkadu : ?	chikkadakke	chikka	chikkadaadaddu	chokkavadaddu
142	doDDadu  : doDDadakke ::  haLeyadu : ?	haLeyadakke	haLatu	haLeya	naaLeya
143	doDDadu  : doDDadakke ::  hosadu : ?	hosadakke	hasaadarinda	hosataagi	hosatu
144	doDDadu  : doDDadakke :: nammadu : ?	nammadakke	namminda	nammadu	nammadee
145	doDDadu  : doDDadakke :: ivaradu : ?	ivaradakke	ivarinda	ivarigaagi	ivarigoskara
146	Raaju : Raajuvige :: ravi : ______  	ravige	raviya 	raviyannu	yaavudu alla
147	Raaju : Raajuvige :: nanna: ____	nanage	nanninda 	nammadu	namgaagi
148	Raaju : Raajuvige :: tamma : _____ 	tammanige	tammaninda	tammanigaagi	yaavudu alla
149	Raaju : Raajuvige :: appa :______ 	appanige	appaninda	appane	yaavudu alla
150	Kannada word for 'more' is ______ .	tumba	kadime	hecchu	none of these
151	Kannada word for 'story' is ______ .	kate	purana	kadambari	kavya
152	Kannada word for 'brother' is ______ .	aNNa	appa 	mama	akka
153	Kannada word for 'sister' is ______ .	akka	chikkamma	amma	Doddamma
154	Kannada word for 'good' is ______ .	oLLeya	ketta	uttama	none of these
155	Kannada word for 'right side' is ______ .	bala badi	hinde	nadu	munde
156	Kannada word for 'left side' is ______ .	eDa badi	nadu	munde	none of these
157	Kannada word for 'far away' is ______ .	duura	hattira	samipa	saniha
158	Kannada word for 'near' is ______ .	hattira	duura	kelage	mele
159	The equivalent English word for 'tangi' is 	sister	mother	aunty	daughter
160	The equivalent English word for 'uttama' is 	excellent	poor	lazy	useless
161	The equivalent English word for 'kaaryakrama' is 	programme	office	meeting	none of these
162	The equivalent English word for 'tinnu' is 	eat	sleep	play	dance
163	The equivalent English word for 'avaru' is 	they	that	this	none of these
164	The equivalent English word for 'santosha' is 	all the above	pleasure	satisfaction 	happiness
165	_____ is the word used in Kannada language for the ' chair'.	kurchi	meju	tipai	none of these
166	_____ is the word used in Kannada language for the ' money'.	all the above	haNa	kanchaNa	dhana
167	_____ is the word used in Kannada language for the 'Information'.	mahiti	gondala	vishaya	kashaya
168	_____ is the word used in Kannada language for the ' Cloth'.	baTTe	mannu	mara	gida
169	_____ is the word used in Kannada language for the ' Bird'.	hakki	praani	maushya	none of these
170	_____ is the word used in Kannada language for the ' Sad'.	besara	khushi	santosha	harusha
171	Plural form of 'Nimma' in English is ______.	Your	Mine	Their	That
172	Plural form of the English word 'They' in Kannada language is______.	Avaru 	Nammadu	Naavu	Neevu
173	Kannada equivalent word for plural form 'We' is  ______.	Naavu	Neevu	Avaru	Avalu
174	“Avana bali mooru nayigalive” is “He has three dogs”. Here the number word is_______.	Moor	bali	avana	Nayigalive
175	"naanu eraDaneya maga" is " I am second child". Here the number word is _______.	eraDaneya	naanu	maga	none of these
176	"ii tingaLa naalkaaneyaa tharikinandu baruttene" is " I will come on 4th of this month". Here the number word is ________.	naalkaaneyaa	tingala	baruttene	tharikinandu
177	"naavu ottu aaru jana makkalu" is " Total we are six children". Here the number word is ____.	aaru	jana	makkalu	naavu
178	"nanage ereDu kaNNugaLive " is " I have two eyes ". Here the number word is ________ .	ereDu	Nanage	kaNNugaLu	yaavudu alla
179	"avanu ombattane taragatiyalli kaliyuttiddaane" is "He is studying in ninth standard" . Here the number word is _____ .	ombattane	avanu	taragati	kali
180	" nann baLi hadinaidu buTTigaLive" is " I have fifteen baskets". Here the number word is ______ .	hadinaidu	nanna	bali	buTTi
181	If  ondu - ondaneya :: ereDu - _____	eraDaneya	dvitiiya	dvaita	dvigu
182	If  ondu - ondaneya :: muuru - _____	muuraneya	triimuurti	trikaraNa	trividha
183	If  ondu - ondaneya :: aidu - _____	aidaneya	pancham	panchami	panche
184	If  ondu - ondaneya :: enTu - _____	enTaneya	ashTa	eDuma	none of these
185	If  ondu - ondaneya :: aaru - _____	aaraeya	aravattu	aaramba	aramane
186	"enu ________(work) maaDuttare?"  Fill in the blank with the equivalent word for 'work'.	kelasa	uta	aata	paata
187	"GaNeshanu esTu haNNugaLannu _____(ate)?"  Fill in the blank with the equivalent word for 'ate'.	tindanu	tinnutane	tinnuvanu	none of these
188	"avara ________(colour) yavadu?"  Fill in the blank with the equivalent word for 'colour'.	baNNa	mane	uuru	none of these
189	"ii tarakaariya bele ________(how much)?"  Fill in the blank with the equivalent word for 'how much'.	estu	hattu	aidu	muuru
190	"nanage nimma maney  ________(address) koDi"  Fill in the blank with the equivalent word for 'address'.	viLaasa	vilaasa	vihara	nihara
191	" avanu nimma ________ (son)" Fill in the blank with the equivalent word for 'son'.	maga	magalu	amma	atte
192	"What is the date today?" Fill in the blank with the equivalentkannada word for 'today'	evattu	naale	naDidu	ninne
193	"Udupi is a beautiful city" Fill in the blank with the equivalent word for ' beautiful'	sundara	kuurupa	ketta	none of these
194	"Which rank he got in the examination?" Fill in the blank with the equivalent word for 'examination'	parikshe	aata	uta	none of these
195	"This is my native place" Fill in the blank with the equivalent word for 'native'	swantha	heasru	uuru	gurugaLU
196	"He is my younger brother" Fill in the blank with the equivalent word for 'younger brother'	tamma	appa	mama	chikappa
197	" My elder sister is working in TCS" Fill in the blank with the equivalent word for 'elder sister'	akka	amma	attige	ajji
198	"My grandmother is 83 years old" Fill in the blank with the equivalent word for 'grandmother'	ajji	amma	akka	sose
199	" My grandfather is retired teacher" Fill in the blank with the equivalent word for 'grandfather'	Ajja	Appa	Mama	Anna
200	" I have ten new book" Fill in the blank with the equivalent word for 'ten'	hattu	ombattu	naaku	ondu
201	Fill in the blank with suitable Colour Adjectives.  idu avana_____ baNNada byagu. (white)	biLi	kempu	kappu	hasiru
202	Fill in the blank with suitable Colour Adjectives.  kurchiya baNNa _____ . (green)	hasiru	biLi	haLadii	kapppu
203	Fill in the blank with suitable Colour Adjectives. ______ baNNada pennu nimmada. ? (blue)	niili	biLi	kempu	gulaabi
204	Fill in the blank with suitable Colour Adjectives. Aa _______ baNNada bussu nimmada ? (black)	kappu	kempu	haLadii	hasiru
205	Fill in the blank with suitable Colour Adjectives. Avana maneya goDege ______ baNNa baLididdaare. (yellow)	haLadi 	hasiru	kittaLe	gulaabi
206	The equivalent English word for 'saaku' is	enough	big	small	none of these
207	The equivalent English word for 'taLme' is	Patience	Happy	Sad	Worry
208	The equivalent English word for 'beeku' is	Want	Give	Take	Spend
209	The equivalent English word for 'biDu' is	Leave	Take	Give	Ask
210	The equivalent English word for 'bare' is	Write	Read	Speak	Talk
211	The appropriate equivalent Kannada word for 'start' is ______.	horaDU	nillu	malagu	none of these
212	The appropriate equivalent Kannada word for 'walk' is ______.	naDe	kuLituko	ooDu	malagi
213	The appropriate equivalent Kannada word for 'know' is ______.	gottu	gottilla	mare	tiLi
214	The appropriate equivalent Kannada word for 'sky' is ______.	aakaasha	niiru	bhuumi	none of these
215	The appropriate equivalent Kannada word for 'land' is ______.	bhuumi	bhaanu	niiru	maNNNu
216	The appropriate equivalent Kannada word for 'officer' is ______.	adhikaari	gumaasta	kaarkuuna	mestri
217	The appropriate equivalent Kannada word for 'stop' is ______.	nillu	nadDe	kuLituko	ooDu
218	The appropriate equivalent Kannada word for 'drink' is ______.	kuDi	tinnu 	nungu	jagiyuvudu
219	The appropriate equivalent Kannada word for 'more' is ______.	bahaLa	kaDime	chuuru	none of these
220	The appropriate equivalent Kannada word for 'shop' is ______.	angaDi 	nildaana	mane	koTTige
221	" You drink the coffee" Correct translation of this sentence is 	niinu coffee kuDi.	coffee kuDibeDa	coffee kuDi	niinu kuDibeeDa
222	" What is colour of my bag?" Correct translation of this sentence is 	nanna byagina baNNa yaavudu ?	nanna byaagu banna heegide	nanna banna byaagu yaavudu	nanna byaagu yaavudu
223	" This is orange colour book" Correct translation of this sentence is 	idu kittaLe bannada pustaka	idu pustaka kittale	pustaka kiTTaLe 	kiTTaLe baNNa pustaka
224	" Is it white colour car?" Correct translation of this sentence is 	idu biLi baNNada kaara ?	kaaru baNNa biLiye	biLi banna kaara	kaaru banna yaavudu
225	" Mysore is small city" Correct translation of this sentence is 	Mysore tumba chikka paTTaNa	chikka paTTana uru	mysore paTTaNa chikka	paTTaNa mysore doDDadu
226	" Udupi is far away from Karkala" Correct translation of this sentence is 	uDupi kaarkaLadinda duura ide	uDupi kaarkaLa dUUra	duura kaarkaLa uDupi	tumba kaarkaLa uDupi dUUra 
227	" My college is situated in Nitte village" Correct translation of this sentence is 	nanna kaaleeju Nitte uurinallide.	nanna  Nitte uurinallide.	 Nitte uurinallide nanna kaaleeju	nanna uurinallide kaaleju
228	" My name is Krishna" Correct translation of this sentence is 	nanna hesaru Krishna	nanna hesaru 	hesaru Krishna	nanna Krishna hesaru
229	" Why are you angry?" Correct translation of this sentence is 	niinu yaake kopa maaDi konDiruve ?	kopa yaake	niinu yaake siTTu maaDiruve	koopa yake ninage
230	" Today is my birthday" Correct translation of this sentence is 	ivattu nanna huTTu habba	ivattu  huTTu habba	 nanna huTTu habba	huTTu habba nandu ivattu`;

  const questions = rawQuestions.trim().split(/\r?\n/).map((line) => {
    const [number, text, ...options] = line.split('\t');
    return {
      text: text.trim(),
      options: options.map((option) => option.trim()),
      correct: 0
    };
  });

  return [
    {
      id: "kannada-quiz-u1",
      subject: "Kannada",
      unit: 1,
      name: "Unit 1 - Balake Kannada",
      questions
    }
  ];
}

function getKannadaQuiz2() {
  const rawQuestions = `231	Fill in the blank using the correct form of Kannada word given in the bracket. NaaLe ______ uurige hogoNvaa ? (WE)	naavu	niivu	taavu	avaru
232	Fill in the blank using the correct form of Kannada word given in the bracket. ninna ______ enu  ? (name)	hesaru	uuru	tamma	haLLi
233	Fill in the blank using the correct form of Kannada word given in the bracket. nimage kaafii ______ ?.(don't)	bEDave	bEke	kuDiyiri	sEvisi
234	Fill in the blank using the correct form of Kannada word given in the bracket. naanu _____ benglurige hoguve .(tomorrow)	nALe	ninne	ivattu	monne
235	Fill in the blank using the correct form of Kannada word given in the bracket. namma kaalejina raste ________ ? (which)	yAvudu	yaaru	elli	hEge
236	Fill in the blank using the correct form of Kannada word given in the bracket. avanige ii viShayavannu niivu kuddagi ______ (inform)	tiLisi	heLisi	talupisi	nenpisi
237	Fill in the blank using the correct form of Kannada word given in the bracket. ________ Raamuge heLuttiraa ? (you)	niivu	avaru	ivaru	tamma
238	Kannada translation of 'stand up' is	nillu	kuLituko	ODu	baa
239	Kannada translation of 'come fast' is	bega baa	nidaanavaagi baa	mella baa	tirugi baa
240	Kannada translation of 'please you go to bangalore.' is	niinu dayavittu bengaLurige hOgu.	niinu bengaLurige baa	bengLUrinind baa dayamaadi	none of these
241	Kannada translation of 'Will you come to college today ?' is	ivttu niinu kaalejige bruttiya ?	ninna kaalejige barutti ?	baruttiya niinu ninna kaaleju ?	kaaleju niiinu baruttade
242	Kannada translation of 'get out' is	eddu  hOgu	olge baa	edddu kuLituko	nadDedu baa
243	Kannada translation of 'when you come ?' is	yavaaga bandiri	elli bandiri	hege bandiri	ellinda bandiri
244	Kannada translation of 'shall I go ?' is	naanu hogala	avanu hogala	avalu hoguvaLu	none of these
245	Fill in the blank using the correct form of Kannada word given in the bracket. Niinu ________ (come)	baa	hogu	malagu	none of these
246	If kuDi : kuDiyiri :: tinni : _________	tinniri	tinnoNa	tinnu	uNNu
247	If kuDi : kuDiyiri :: hogu : _________	hogiri	hoguv	hoogisu	hoogli
248	If kuDi : kuDiyiri :: baa : _________	banniri	banni	barali	none of these
249	If kuDi : kuDiyiri :: ese : _________	eseyiri	bisaaku	bisaaDu	biisu
250	If kuDi : kuDiyiri :: haaku : _________	haakiri	haakikoLLi	haakisi	haakuva
251	If kuDi : kuDiyiri :: nuDi : _________	nuDiyiri	nudisi	heLisi	haaDisi
252	If kuDi : kuDiyiri :: koLLu : _________	koLLiri	konDukoLLi	koDisi	koDu
253	If kuDi : kuDiyiri :: noDu : _________	noDiri	noDONa	noDikoLLi	none of these
254	If hogu : hogoNaa :: tinnu : _________	tinnoNaa	tinnisi	tinnisu	tinnali
255	If hogu : hogoNaa :: maDu : _________	madoNaa	maaDuva	maaDisu	maaDikoLLU
256	If hogu : hogoNaa :: koDu : ____________	koDoNaa	koDabeDa	koDadiru	koDabeeDa
257	If hogu : hogoNaa :: baa : ____________	baroNaa	banni	barali	baruvantaagli
258	If hogu : hogoNaa :: odu : _________	odoNaa	oodali	oodisi	oodikoLLi
259	If hogu : hogoNaa :: bare : _________	bareyoNaa	baredukoLLooNa	bareyali	baresiri
260	Fill in the blank using the correct form of Kannada word given in the bracket. niinu_______ ( may come)	barabahudu	baa	banniri	hoogiri
261	Fill in the blank using the correct form of Kannada word given in the bracket. naaLe ______ uurige hogoNavaa ? (I and you)	naanu niinu	avanu ivanu	avaru ivaru	adu idu
262	Fill in the blank using the correct form of Kannada word given in the bracket. nimma kaalejinaa ______ enu ? (name)	hesaru	daari	uuru	haLLi
263	Fill in the blank using the correct form of Kannada word given in the bracket. nanage tea _____ (don't)	beDa	beku	bekittu	bekaagittfu
264	Fill in the blank using the correct form of Kannada word given in the bracket. naanu ____ Hasanake hoguve. (tommorrow)	naaLe	ninne	monne	andu
265	Fill in the blank using the correct form of Kannada word given in the bracket. namma kaalejina raste _______ (Which)	yaavudu	elli	ellinda	illiye
266	Fill in the blank using the correct form of Kannada word given in the bracket. avanige ii viSayavannu nivu ________ ( inform)	tiLisi	heLiri	kaLisiri	none of these
267	Fill in the blank using the correct form of Kannada word given in the bracket. GaNesha mattu Raamuge ______ heLuttiraa ? (you)	nivu	naanu	avanu	avaLu
268	Fill in the blank using the correct form of Kannada word given in the bracket. angaDige niinu bega hogi _______ (come)	baa	banniri	kuLituko	hogu
269	Fill in the blank using the correct form of Kannada word given in the bracket. naanu _____ kaayuttiruttene ( for you)	ninagaagi	ninninda	ninnalli	nanagaagi
270	Fill in the blank using the correct form of Kannada word given in the bracket. beDa amele _____ (go)	hogu	baaa	nillu	oDu
271	Fill in the blank using the correct form of Kannada word given in the bracket. saar niivu _______ maaDi (lesson)	paaTa	aata	uuTa	noTa
272	Fill in the blank using the correct form of Kannada word given in the bracket. saar nanage gaNit pustaka ______ (want)	beku	beDa	tanni	koDi
273	Fill in the blank using the correct form of Kannada word given in the bracket. iiga _____ maaDali (what)	eenu	yaake	elli	hege
274	Fill in the blank using the correct form of Kannada word given in the bracket. indu niinu vijnaan pustakvannu _______ . (read)	odu	odisu	bareyali	tiLiyali
275	Fill in the blank using the correct form of Kannada word given in the bracket. naaLe _____ .( don't come )	barabeDa	baa	hogu	nilli
276	Fill in the blank using the correct form of Kannada word given in the bracket. naaLe uurige ____ . (don't go)	hogabeDa	hogu	banniri	baa
277	Fill in the blank using the correct form of Kannada word given in the bracket. niinu nanna hesarannu ______ . (write)	bare	odu	noDu	tiLi
278	Fill in the blank using the correct form of Kannada word given in the bracket. avanige pustaka ________ .( don't give )	koDabeDa	koDu	koDisu	koDamaaDu
279	Fill in the blank using the correct form of Kannada word given in the bracket. niinu sihi tinDi ________ (don't eat)	tinnabeDa	tinnu	tinnisu	tinduko
280	Fill in the blank using the correct form of Kannada word given in the bracket. naaLe manege ______ . (May come)	barabahuda	banni	banniri	baaradiri
281	Fill in the blank using the correct form of Kannada word given in the bracket. eSTu _____ ninna hattira ide .? (money)	haNa	cillare	batte	none of these
282	Fill in the blank using the correct form of Kannada word given in the bracket. nanage ninna pustakavannu ______ (give)	koDu	keLu	taa	torisu
283	Fill in the blank using the correct form of Kannada word given in the bracket. naanu _____ hoguttene ( library)	granthaalaya	mange	shaalege	uurige
284	Fill in the blank using the correct form of Kannada word given in the bracket. nanage iigale _____ aagide .( hungry)	hasivu	baayarike	daaha	aasaru
285	English sentence "tomorrow is holiday." in Kannada is	naLe raje	ninne raje	monne raje	none of these
286	English sentence "I am in college ." in Kannada is	naanu kaalejinalli iddene	naanu kalejige baruve	iddene naanu kaleju	kaalejinalli niinu iddene
287	English sentence "where are you." in Kannada is	niinu elli iddiya ?	yaaru niinu ?	niinu yaake bande ?	ninna uurelli. ?
288	English sentence "when you'r father will come ?" in Kannada is	nimma appa yaavaaga baruttare ?	ninna appa yaaru	niinu yaaru	appa elliddare
289	English sentence "will you come to our home ?" in Kannada is	niinu namma manege bruttiya ?	ninnu manege namma hogutti ?	niinu manege iruttiya	niinu maneyinda hoguttiya ?
290	English sentence "be in home." in Kannada is	maneyalliye iru.	maneyalli irabeDa	manege hogu	manege banniri
291	English sentence "holiday is given to  college .'' in Kannada is	kaalejige raje koTTiddare.	kaalejige rajeye	raje kaaleju	kaalejige barabeke ?
292	English sentence "where is vegetable shop ?" in Kannada is	tarakari angaDi ellide ?	tarakari ellide ?	tarakari yavudu ?	yava tarakari beku ?
293	English sentence "where is he  ?" in Kannada is	avanu elliddane /	avanu yaaru ?	avanu bandane ?	avanige bar heLi
294	English sentence "I will go to movie theatre with my brother" in Kannada is	naanu nanna aNNan jote sinimaakke hoguttene.	naanu obbane sinimakke hoguttene.	nani sinema nodide	naanu sinemaa noDuvudilla
295	Fill in the blank using the correct form of Kannada word given in the bracket. nammurige niinu _____ (new)	hosaba	haLaba	aprarupada	none of these
296	Fill in the blank using the correct form of Kannada word given in the bracket. indu naaanu kaalejige ______(go)	hoguttene	hogalla	hogiru	hogabeDa
297	Fill in the blank using the correct form of Kannada word given in the bracket. nanage iiga ____ beDa .( meals)	uuTa	tinDi	tinisu	chaa
298	Fill in the blank using the correct form of Kannada word given in the bracket. nannannu _____ (leave)	biDu	hiDi	kare	kaLisu
299	If kaaleju + inda = kaalejininda then mane + inda = _______	maneyinda	manege	maneyalli	maneya
300	If kaaleju + inda = kaalejininda then canTeen + inda = _______	canTeeninda	canteenina	canTeenige	canTeenigagi
301	If kaaleju + inda = kaalejininda then haasana+ inda = _______	haasanadinda	hasanakke	hasaanad	hasanakke
302	If kaaleju + inda = kaalejininda then pustaka + inda = _______	pustakadinda	pustakakke	pustakada	pustakadalli
303	If kaaleju + inda = kaalejininda then pensil + inda = _______	pensillininda	pensilligaagi	pensillu	pennupensil
304	If kaaleju + inda = kaalejininda then kannaDa + inda = _______	kannaDadinda	kannaDakke	kannaDada	kannaDadalli
305	If kaaleju + inda = kaalejininda then mobile + inda = _______	mobilininda	mobilige	mobilu	mobilinalli
306	If kaaleju + inda = kaalejininda then bassu + inda = _______	bassininda	bassinalli	bassigaagi	bassanneri
307	If kaaleju + inda = kaalejininda then kaar + inda = _______	kaarininda	kaarinalli	kaarige	kaarigaagi
308	If kaaleju + inda = kaalejininda then avana + inda = _______	avaninda	avaLige	avarige	avaralli
309	Fill in the blank using the correct form of Kannada word given in the bracket. nanage sakkare ______saaku. (less)	kaDime	heccu	jaasti	none of these
310	Use of local language______.	All of these	Makes life easier	Ensures security	Enables mingling with locals
311	______ improves with the use of language.	Vocabulary	Alphabet	listening skills	None
312	______ is the official language of Karnataka state.	Kannada	Hindi	Tulu	Marathi
313	______ compiled the first Kannada- English dictionary .	Ferdinand Kittel	Ferdinand Magellan	Kuvempu	S. Nijalingappa
314	Name of Karnataka state before 1973 was______	Mysore	Calcutta	Madras	Bangalore
315	Letters in Kannada Language are called _________.	Aksharagalu	Padagalu	Vaakyagalu	Sankhyegalu
316	Number of Letters (Akshara) in Kannada Language is _________.	49.0	32.0	44.0	21.0
317	Vowels are called _________in Kannada Language.	Swaragalu	Vyanjanagalu	Yogavahagalu	Aksharagalu
318	Consonants are called_________ in Kannada Language.	Vyanjanagalu	Yogavahagalu	Aksharagalu	None of these
319	Semi-Consonants or Part Vowel, Part Consonants are called_________.	Yogavahagalu	Vyanjanagalu	Swaragalu	None of these
320	Yogavaha means _________.	moving along with	Spinning	Twirling	None of these
321	Kannada word for 'Time' is ______	samaya	ninne	ivattu	naale
322	Kannada word for 'Medicine' is ______	auShada	cikitse	vaidya	daadi
323	Kannada word for 'ginger' is ______	beLLuLLi	iruLLi	geDDe	geNasu
324	Kannada word for 'onion' is ______	niiruLLi	beLLuLLi	suvarna geDDe	muLLu soute
325	Kannada word for 'green chilly' is ______	meNasinakaayi	kempu meNasu	jeerige meNasu	none of these
326	Kannada word for 'health is ______	aarogya	anarogya	vaidya	daadi
327	Kannada word for 'fruits' is ______	haNNu	tarakari	biija	ciguru
328	Kannada word for 'train' is ______	railu	bassu	skutar	banDi
329	Kannada word for 'holiday' is ______	raje	kelas	uddime	basavaLike
330	Kannada word for 'station' is ______	nildaaNa	devastana	mane	goDE
331	Kannada word for 'fee' is ______	Sulka	Sifarassu	ucita	ThevaNe
332	Kannada word for 'song' is ______	haaDu	haaDisu	haaDina	haadiga
333	Fill in the blank by using the appropriate verb form given in the bracket. avanu kaalejige naale ______ ganTege barutthane (samaya bareyiri)	enTu	eStu	yavaaga	elli
334	Fill in the blank by using the appropriate verb form given in the bracket. indu niivellaru oTTagi asignmenTTannu ______ (sallisu)	sallisi	koDi	tanni	niiDi
335	Fill in the blank by using the appropriate verb form given in the bracket. prinsipalaru kaaryakramakke ______ (baru)	baruttare	baruvaru	bandiddare	banni
336	Fill in the blank by using the appropriate verb form given in the bracket. avanige tumba cennagi haaDunnu _____ baruttade. (haaDu)	haaDalu	haaDisalu	keLalu	heLalu
337	Fill in the blank by using the appropriate verb form given in the bracket. suuryanu paschima dikkinalli ____ (muLu)	muLugida	nintha	aDagida	muuDida
338	Fill in the blank by using the appropriate verb form given in the bracket. avanu crickeTannu _______ (aaDu)	aaDuttane	noDuttane	aaDida	aaDuttidda
339	Fill in the blank by using the appropriate verb form given in the bracket. nanage iijalu _______ (baru)	baruttade	bandide	bande	baradu
340	Fill in the blank by using the appropriate verb form given in the bracket. iiga namage taragati _____ ( praramba)	praarambavaguttade	prarambavagide	prarambavagli	none of these
341	Fill in the blank by using the appropriate verb form given in the bracket. namma tande holadalli kelas _______ (maaDu)	maaDuttiddare	maaDiddaare	maaDu	maaDikoLLU
342	Fill in the blank by using the appropriate verb form given in the bracket. naanu naaLe mangalurige ________ (hogu)	hoguttene	hoguvenu	hogali	baarali
343	Select the correct negative form of the word 'hoguttane'	hoguvudilla	hogalaara	hoguvanu	hogalaagadu
344	Select the correct negative form of the word 'bandide'	bandilla	baruvudu	barabahudu	baralagadu
345	Select the correct negative form of the word 'ide'	illa	iru	iralara	iradu
346	Select the correct negative form of the word 'ittu'	iralilla	iradu	iralaaradu	irabeku
347	Select the correct negative form of the word ' kuDidanu'	kuDiyalilla	kuDisida	keLida	none of these
348	Select the correct negative form of the word 'aayitu'	aagalilla	aagide	aaguvudu	aagadagadu
349	Select the correct negative form of the word 'noDutthane'	noDuvudilla	nodida	noDalaagalilla	noDalaagdu
350	Kannada word for 'assignment' is ______	niyoojane	ayoojane	anukaraNe	none of these
351	Kannada word for 'submit'  is ______	sallisu	sallisida	sallisadiru	sallisabeDa
352	Kannada word for 'chemistry' is ______	rasayaanaShastra	rasavidye	rasa jnana	vignaana
353	Kannada word for 'banana' is ______	baLehaNNu	kadaLi	nendra	gaaLi
354	Kannada word for 'film' is ______	sinimaa	dharavaahi	kirucitra	none of these
355	Kannada word for 'strike' is ______	band	hiDi	nillu	hogu
356	Kannada word for 'mango' is ______	maavu	halasu	alasanDe	hagalakayee
357	Kannada word for 'physics' is ______	bhouthaShastra	bhugooLa	jiivaShastra	jivagnana
358	Kannada word for 'history' is ______	itihaasa	samaaja Shastra	bhugooLa	rajakiya Sastra
359	Kannada word for 'economics' is ______	artha Shstra	samaaja Shastra	bhugooLa	rajakiya Sastra
360	Verb is known as___________ in Kannada language.	Kriya Pada	Naamapada	Pada Vishesha	Upasarga
361	The sentence “Avalu oduttale”, means “She is reading” . The word 'Oduttale' is _________.	Verb	Pronoun	Adjective	None of these
362	The sentence “neenu yenu maaDiruve?”, means “what did you do?” . The word 'maaDiruve' is _________	Verb	Pronoun	Adjective	None of these
363	If 'bare' is 'barede' , 'tinnu' is _______	tinde	tiinisi	tinnu	tinnanu
364	If 'bare' is 'barede' , 'baa' is _____	bande	banni	baa	hogu
365	If 'bare' is 'barede' , 'taa' is ___________	tande	taru	tago	tegeduko
366	If 'bare' is 'barede' , 'kare' is ___________	karede	kareyiri	kaaNiri	kanasu
367	If 'bare' is 'barede' , 'gellu' is ________	gedde	gellisu	giddiri	gedduko
368	If 'bare' is 'barede' , 'beeLu' is ___________	bidde	biiLisu	biiLadiru	bidduko
369	If 'bare' is 'barede' , 'beLe' is _______	beLede	beLeyabeDa	beLeduko	bEeLesiri
370	If 'kali' is 'kalite' , 'mare' is _______	marete	maretu	marevu	mareya
371	If 'kali' is 'kalite' , 'kiiLu' is ____	kitte	kiilalagade	kiiLalare	kiiLisu
372	If 'kali' is 'kalite' , 'soolu' is __________	soote	soolisu	solisa beDa	sootu hoogu
373	if ' sundara + aagi = sundaravaagi, ' doDDadu + aagi ='	doDDadaagi	doDDadu	doDDadaad	none of these
374	if ' sundara + aagi = sundaravaagi,  'cikkadu + aagi ='	chikkadaagi	chokkavagi	Shuddavagi	svachavaagi
375	if ' sundara + aagi = sundaravaagi, 'keTTadu + aagi ='	keTTadaagi	kiiLaagi	chikkadaagi	saNNadaagi
376	if ' sundara + aagi = sundaravaagi, 'kempu + aagi ='	kempaagi	kempaadaddu	kempagina	kempu taavare
377	What is the capital of Karnataka ?	BengaLuru	mangaluru	mandya	mysore
378	How many districts in Karnataka?	31.0	22.0	44.0	25.0
379	In which district, the Jog Falls is located.	Shivamogga	Udupi	Bijapur	Mangalore
380	Which is the famous Wildlife Sanctuaries of Karnataka?	Nagarahole	Sultan Batteri	Karwara	Dandeli
381	Shravanabelagola is famous for _______.	Statue of Baahubali	Statue of Liberty	Statue of Unity	Statue of Shiva
382	Belur and Halebidu is located in _______ district.	Hassan	Udupi	Mangalore	Bidar
383	_____ is the famous tourist spot of Bijapur.	Golgumbaz	Taj Mahal	Rock Chariot	Sun Temple
384	Who is Mayurvarma?	Founder of Kadamba Dynasty	Singer	Politician	Poet
385	The most famous dynasty that ruled Karnataka is __________	Vijayanagara	Mughals	Tughlaq	Persians
386	The capital of Vijayanagara kingdom was ______.	Hampi	Udupi	Karkala	Mysore
387	Vijayanagara kingdom was situated on the bank of _____ river.	Tunga	Kaveri	Godavari	Netravati
388	Another name for Kannambadi Dam is ___________.	Krishnaraja Sagara	Bheema Sagara	Chinmay Sagara	Basava Sagara
389	What is the state song of Karnataka?	Jaya Bharata Jananiya Tanujate	Vande Mataram	Janagana mana	None of these
390	Name the only major port in Karnataka?	New Mangalore Port	Malpe	Padubidri	Suratkal
391	When was Karnataka formed?	1st November 1956	2nd March 1990	1st March 1968	1st December 1956
392	Who is the first poet of Kannada Literature?	Pampa	Ranna	Kuvempu	Chinmay
393	Freedom fighters who belong to Karnataka state are __________	Sangolli rayanna and kitturu chennamma	Shivaji	Tanaaji	Ranajith singh
394	How many river basin are there in Karnataka ?	7.0	9.0	11.0	13.0
395	Architect behind KSR dam , mysore was ______ .	Sir.M.vishveshvarayya	c.rangaacharlu	sheshadri ayyar	Odeyar
396	Yakshagana is the popular dance form of _____ state	Karnataka	Mandya	T.naadu	Kerala
397	Another name for Kodagu is _____.	Madikeri	budaalu	Mandya	mysore
398	Myosre palace is located in ______ district	Mysore	Mandya	Bengaluru	Mangalore
399	Where is Tunga Bhadra dam  located ?	Hosapete	Bagalakote	KRS	Kabini
400	For Sharavati river dam is built at _______ place.	Linganamakki	kabini	Bidar	Kolara
401	Kannada word for 'culture' is ______	samskriti	asamskriti	puratana	hosatu
402	Kannada word for 'language' is ______	bhaaShe	pada	maatu	nuDi
403	Kannada word for 'encourage' is ______	protsaahisu	munnaDesu	munduvaresu	none of these
404	Kannada word for 'award' is ______	praSasti	sambrama	sanmana	seve
405	Kannada word for 'tradition' is ______	parampare	pfrachiina	pragatipara	none of these
406	Kannada word for 'available' is ______	doraku	odagisu	odagu	doarakisida
407	English word for 'hemme' is ______	proud	pride	jamba	soul
408	English word for 'sahanasheelavyakti' is ______	tolerant	model	level	profuct
409	English word for 'giridhama' is ______	Hill station	river bank	sea bank	field
410	English word for 'maTTa' is ______	Level	hight	down	none of these
411	English word for 'kaigarike' is ______	Factory	factore	force	feare
412	English word for 'maadari' is ______	model	nodel	avileble	iron
413	English word for 'saamrajya' is ______	Kingdom	random	protect	worthy
414	English word for 'naisargika' is ______	Natural	tradition	award	wealth
415	How old is History of Kannada language ?	2500yrs	2000yrs	3000yrs	1700yrs
416	The Halmidi inscription was found in which district of Karnataka ?	Hassan	Beluru	Shravanabelgola	Hampi
417	Who of the following is the author of the state anthem of Karnataka?	Kuvempu	Shivaram Karanth	Bendre	Byrappa
418	On which of the follwing river is Jog Falls situated?	Sharavati	Kaveri	Hemavati	Gataprabha
419	Who was the first person to be awarded the Jnanapitha award for Kannada?	Kuvempu	Shivram Karanth	Gokak	Bendre
420	Chennapatna a place in Ramnagara district is famous for _______.	Toys	Silk	Agarbatti	Sandalwood
421	Which of the follwing place is famous for metal handcraft known as 'Bidriware'?	Bidar	Udupi	Hassan	Mysore
422	At which place is the Suvarna Vidhan Souda located?	Belagavi	Bidar	Chikmangalur	Bijapur
423	Where is the Nuclear power plant situated in Karnataka?	Kiga	Karkala	Karwara	Badami
424	In which year was Kannda granted the status of a classical language by the central government?	2008.0	2011.0	2005.0	2020.0
425	_________ is the famous poet of 'Hale Kannada' literature.	Ponna	Karant	Bendre	Kuvempu
426	Modern Kannada literature is influenced by ________ language.	English	Marathi	Tulu	Konkani
427	Tamil, Kannada, Telugu and Tulu are ___________ languages.	Dravidian	Arya	Brahuhi	Brahmi
428	Rich vocabulary in Kannada language facilitates ______.	Meaningful communication	Ineffective conversation	Ambiguous communication	Incoherent dialogue
429	__________ is the meaning of the word 'source' in Kannada language.	aadhara	niradhara	aasare	niraase
430	__________ is the meaning of the word 'beginning' in Kannada language.	aaramba	kone	mugi	haleya
431	__________ is the meaning of the word 'dialect' in Kannada language.	upabaaSe	hosabaSe	nudi	hosakannaD
432	__________ is the meaning of the word 'lifesytle' in Kannada language.	jiivanakrama	jiivan vikrama	jivana akram	jana jivana
433	__________ is the meaning of the word 'period' in Kannada language.	avadhi	adhikara	hosa kaala	haLekaala
434	__________ is the meaning of the word 'technical education' in Kannada language.	taantrika SikshaNa	kala SikshaNa	vaaNijya Sikshana	sangeetha SikshaNa
435	__________ is the meaning of the word 'medievel kannada' in Kannada language.	madyakaaliina kannaDa	hosa gannaDa	haLe kannaDa	none of these
436	__________ is the meaning of the word 'variety' in Kannada language.	prabhedha	upabhedha	sahabedha	saha prakara
437	__________ is the meaning of the word 'scholar' in Kannada language.	panDitha	kalivava	kalisuvava	kaliyuttiruvava
438	__________ is the meaning of the word 'scientific' in Kannada language.	vaijnanika	ajnana	apaarajnaan	avajnaana
439	__________ is the meaning of the word 'peculiar' in Kannada language.	vicitra	khachita	aparicita	none of these
440	__________ is the meaning of the word 'niyama' in English language.	Rule	Rare	Roar	Random
441	__________ is the meaning of the word 'abhipraya' in English language.	Opinion	Lesson	Education	Ability
442	__________ is the meaning of the word 'manya' in English language.	Acceptable	Sure	Waste	None of these
443	__________ is the meaning of the word 'HaLe Kannada' in English language.	Old Kannada	Modern Kannada	Medieval Kannada	None of these
444	__________ is the meaning of the word 'shasana' in English language.	Inscription	Letter	Word	Painting
445	__________ is the meaning of the word 'samanya jana' in English language.	Ordinary People	Strange people	Crazy people	Mad People
446	Who is the 'Tripadi poet' of Kannada?	Sarvajnya	Chinmay	Bharat	Rama
447	________ was the first person to get the title of 'Rashtrakavi' from Karnataka.	Govinda Pai	Panaje Mangeshraya	Ugrana Mangeshraya	C. Kambara
448	The famous work of Kuvempu is __________.	Shri Ramayana Darshanam	Daatu	Alidamele	Gere
449	_________ was the first dynasty of Karnataka.	Kadamba	Mughals	Maratha	Vijayanagara
450	The first Kannada inscription is _________.	Halmidi	Badami	Udupi	Mangaladevi
451	Kannada word for 'dignity' is ______ .	Ghanate	gourava	gamana	hirime
452	Kannada word for 'discuss' is ______ .	carce	maatu	nuDi	keLu
453	Kannada word for 'mistake' is ______ .	tappu	sari	naDe	ooDu
454	Kannada word for 'daily' is ______ .	dinanitya	anitya	naaLe	ninne
455	Kannada word for 'continuous' is ______ .	nirantara	sthagita	avasar	yaavudu alla
456	Kannada word for 'methodologies' is ______ .	maargopaayagaLu	daarigaLu	haaDi	biidi
457	Kannada word for 'environment' is ______ .	parisara	parampare	praciina	puratana
458	Kannada word for 'discourage' is ______ .	nirutsaaha	utsaaha	cetana	jigupse
459	Kannada word for 'concentration' is ______ .	eekaagrate	vikeendra	ondu	halavu
460	Kannada word for 'memory' is ______ .	nenepu	marevu	hasivu	aLivu
461	To write a language on must know about the ______ of the language.	Script	History	Words	None of these
462	Advantage of learning a local/regional language is	All of these	Purpose of communication	Purpose of education	New Business
463	Kannada is the language widely spoken in _________ state.	Karnataka	Goa	Kerala	Gujrat
464	In the first step of learning a new language we should start with _________ activies.	Listening and Hearing	Reading	Talking	None of these
465	_________is the Stressed letter in the word  ಅಪ್ಪ Father (Appa)	Ppa	PaP	pa	p a
466	________is the Stressed letter in the word ಅಮ್ಮ Mother (Amma)	Mma	MaM	Ma	M a
467	Unlike in English, there are ______ types of Genders in Kannada language.	4.0	6.0	2.0	1.0
468	_____________ is the similar term in Kannada for Feminine Gender.	Stree Linga	Pullinga	Napumsaka Linga	Saamanya Linga
469	If the word King / Raaja is masculine in gender,the feminine gender form in Kannada language is ___.	Raani	Hudugi	Hengasu	None of these
470	Gender of the Kannada word 'Jaana Huduga' is ______	Masculine	Feminine	Neutar	None of these
471	Naanya, a Kannada word means 'Coin' is an example for ______ Gender.	Neutar	Masculine	Feminine	None of these
472	Opposite words/ Antonyms are called ______ in Kannada language.	Viruddha Padagalu	Prashnaarthaka Padagalu	Naama Padagalu	None
473	Antonym of Kannada word 'Baa' (come) is______.	Hogu	Sari	Hosadu	Illa
474	Antonym of  'Thappu' (wrong) is	Sari	Beku	Beda	Illa
475	Antonym of 'Beku' (Want) is ______.	Beda	Hawdu	Illa	None
476	Noun is called ____________ in Kannada language.	Naamapada	Kriya Pada	Sarvanaamapada	Kriya Visheshana
477	Kannada word for 'put' is ______ .	haaku	haakikoLLi	tegeyiri	etti
478	Kannada word for 'ask' is ______ .	keeLu	heeLu	oodu	mare
479	Kannada word for 'tell' is ______ .	heeLu	keeLu	oodu	bare
480	Kannada word for 'chest' is ______ .	ede	kaalu	kai	muugu
481	Kannada word for 'finger' is ______ .	beraLu	kai	kaalu	kivi
482	Kannada word for 'shoulder' is ______ .	bhuja	ede	hradaya	kai
483	Kannada word for 'wife' is ______ .	henDati	tangi	taayi	akka
484	Kannada word for 'grandson' is ______ .	mommaga	mommagaLu	tangi	tamma
485	Kannada word for 'grandfather' is ______ .	ajja	ajji	amma	akka
486	Kannada word for 'blind' is ______ .	kuruDu	kivuDu	mooka	naraka
487	Kannada word for 'lady' is ______ .	hengasu	gandasu	magu	huDugi
488	Kannada word for 'soil' is ______ .	maNNu	nela	nearaLu	niiru
489	Kannada word for 'floor' is ______ .	nela	maraLu	maNNu	giDa
490	Kannada word for 'shadow' is ______ .	neraLu	bisilu	maLe	gaaLi
491	The appropriate equivalent Kannada word for 'mosquito' is ______.	soLLe	iruve	mola	haavu
492	The appropriate equivalent Kannada word for 'ant' is ______.	iruve	ili	aLilu	mola
493	The appropriate equivalent Kannada word for 'sparrow' is ______.	gubbacci	kogile	kaage	onTe
494	The appropriate equivalent Kannada word for 'wolf' is ______.	nari	sihma	naayi	kudure
495	The appropriate equivalent Kannada word for 'goat' is ______.	kuri	nari	aaDu	meke
496	The appropriate equivalent Kannada word for 'south' is ______.	dakShiNa	puurva	uttara	yaavudu alla
497	The appropriate equivalent Kannada word for 'west' is ______.	pascima	puurva	dakSiNa	aagneya
498	The appropriate equivalent Kannada word for 'ghee' is ______.	tuppa	beNNe	haalu	mosaru
499	The appropriate equivalent Kannada word for 'butter' is ______.	beNNe	mosaru	kene	majjige
500	The appropriate equivalent Kannada word for 'buttermilk' is ______.	majjige	mosaru	tea	kafee
501	The appropriate equivalent Kannada word for 'curd' is ______.	mosaru	majjige	haalu	niiru
502	The appropriate equivalent Kannada word for 'pickle' is ______.	uppinakaayi	jaamuunu	tinDi	uuTa
503	The appropriate equivalent Kannada word for 'meal' is ______.	uuTa	tinDi	sihi	tea
504	The appropriate equivalent Kannada word for 'bitter' is ______.	kahi	sihi	huLI	cappe
505	The appropriate equivalent Kannada word for 'sprouts' is ______.	molake	iDi kaalu	hasi kaaLu	yaavudu alla
506	The appropriate equivalent Kannada word for 'horsegram' is ______.	huruLi	hesaru	uddu	goodi
507	The appropriate equivalent English word for 'akki' is ______.	Rice	Fruit	Wheat	Vegetable
508	The appropriate equivalent English word for 'kaaLu' is ______.	Leg	Hand	Eyes	Body
509	The appropriate equivalent English word for 'nagu' is ______.	Laugh	Cry	Shout	Silent
510	The appropriate equivalent English word for 'santosha' is ______.	Happy	Sad	Unhappy	Sick
511	The appropriate equivalent English word for 'arogya' is ______.	Health	Wealth	Money	timepass
512	The appropriate equivalent English word for 'noovu' is ______.	Pain	Happy	Sad	None
513	The appropriate equivalent English word for 'gaaya' is ______.	Wound	Park	Jack	Night
514	The appropriate equivalent English word for 'suuji' is ______.	Needle	Sweedle	pensillu	None
515	The appropriate equivalent English word for 'haasige' is ______.	Bed	Chair	Table	None
516	The appropriate equivalent English word for 'souTu' is ______.	Spoon	Plate	Glass	None
517	The appropriate equivalent English word for 'looTa' is ______.	Glass	Plate	Spoon	None
518	The appropriate equivalent English word for 'taTTe' is ______.	Plate	Glass	Spoon	None
519	The appropriate equivalent English word for 'paaTre' is ______.	Vessels	Pen	Book	Bucket
520	The appropriate equivalent English word for 'biidi' is ______.	Street	Light	Dark	Morning`;
  const questions = rawQuestions.trim().split(/\r?\n/).map((line) => {
    const [number, text, ...options] = line.split('\t');
    return {
      text: text.trim(),
      options: options.map((option) => option.trim()),
      correct: 0
    };
  });
  return {
    id: "kannada-quiz-u2",
    subject: "Kannada",
    unit: 2,
    name: "Unit 2 - Balake Kannada",
    questions
  };
}

function getIKSQuiz2() {
  return {"id": "iks-u2", "subject": "IKS", "unit": 2, "name": "Unit 2 - Indian Knowledge System", "questions": [{"text": "Sustainability in Indian Knowledge Systems mainly emphasizes:", "options": ["Harmony between humans and nature", "Exploitation of natural resources", "Industrial expansion", "Urban development"], "correct": 0}, {"text": "Vedic texts view nature as:", "options": ["Sacred and life-sustaining", "A resource to be consumed", "Separate from human life", "Economically insignificant"], "correct": 0}, {"text": "Which of the following reflects environmental awareness in Vedic thought?", "options": ["Panchamahabhutas", "Industrialization", "Urban planning", "Capitalism"], "correct": 0}, {"text": "Traditional Indian architecture is considered sustainable because it:", "options": ["Adapts to climate and environment", "Uses imported materials", "Depends on air-conditioning", "Avoids natural light"], "correct": 0}, {"text": "Vastu Shastra mainly deals with:", "options": ["Spatial harmony and energy balance", "Decoration of buildings", "Structural engineering", "Urban commercialization"], "correct": 0}, {"text": "Stepwells (Baolis/Vavs) were primarily built for:", "options": ["Water conservation and access", "Storage of grains", "Religious ceremonies only", "Military use"], "correct": 0}, {"text": "Johads are traditional structures used for:", "options": ["Rainwater harvesting", "Irrigation through canals", "Flood control dams", "Temple construction"], "correct": 0}, {"text": "Water harvesting systems in ancient India helped in:", "options": ["Ensuring water availability during dry seasons", "Increasing water wastage", "Promoting urban flooding", "Reducing agricultural activity"], "correct": 0}, {"text": "Ancient Indian agricultural practices focused on:", "options": ["Long-term soil fertility", "Chemical fertilizers", "Monoculture farming", "Mechanized farming"], "correct": 0}, {"text": "Crop rotation was practiced mainly to:", "options": ["Improve soil nutrients", "Increase soil erosion", "Reduce crop yield", "Increase pests"], "correct": 0}, {"text": "Organic manure in traditional farming was obtained from:", "options": ["Animal and plant waste", "B) Factories", "C) Chemical industries", "D) Imported materials"], "correct": 0}, {"text": "Sacred groves in India were protected to:", "options": ["Promote biodiversity conservation", "B) Increase urban land", "C) Expand agriculture", "D) Support industries"], "correct": 0}, {"text": "Terrace farming helped in:", "options": ["Preventing soil erosion", "B) Flooding agricultural land", "C) Reducing productivity", "D) Eliminating irrigation"], "correct": 0}, {"text": "Post-Vedic sustainability practices emphasized:", "options": ["Resource regeneration", "B) Resource exhaustion", "C) Industrial dependence", "D) Urban expansion"], "correct": 0}, {"text": "Traditional Indian houses were eco-friendly because they used:", "options": ["Local materials and designs", "B) Glass and steel", "C) Imported construction methods", "D) Artificial insulation only"], "correct": 0}, {"text": "Environmental ethics in IKS encourage:", "options": ["Responsible use of natural resources", "Human dominance over nature", "Rapid industrial growth", "Commercial exploitation"], "correct": 0}, {"text": "Community-based resource management was important because:", "options": ["Resources were shared and protected collectively", "It discouraged cooperation", "It reduced environmental awareness", "It promoted inequality"], "correct": 0}, {"text": "Rainwater harvesting was essential in ancient India due to:", "options": ["Seasonal rainfall patterns", "Absence of rivers", "Lack of technology", "Excess water availability"], "correct": 0}, {"text": "Environmental sustainability in IKS aims at:", "options": ["Long-term ecological balance", "Short-term benefits", "Immediate economic gain", "Rapid modernization"], "correct": 0}, {"text": "Which modern concept aligns closely with traditional sustainability practices?", "options": ["Regenerative and circular practices", "Linear economy", "Over-industrialization", "Resource monopolization"], "correct": 0}, {"text": "Indian Knowledge Systems contributed to the pharmaceutical industry mainly through:", "options": ["Ayurveda and herbal medicine", "Synthetic drug production", "Imported medical systems", "Chemical-based treatments"], "correct": 0}, {"text": "Traditional Indian agriculture promoted economic sustainability by:", "options": ["Use of indigenous seeds and practices", "Excessive use of chemicals", "Dependence on imports", "Industrial monoculture"], "correct": 0}, {"text": "Handicrafts in traditional India were important because they:", "options": ["Supported local economies and skills", "Reduced employment", "Encouraged mass industrialization", "Replaced agriculture"], "correct": 0}, {"text": "The Indian textile tradition is best known for:", "options": ["Handloom and natural dyes", "Synthetic fabrics", "Machine-only production", "Imported raw materials"], "correct": 0}, {"text": "Khadi and handloom industries reflect IKS values of:", "options": ["Eco-friendly and self-reliant production", "Fast fashion", "Luxury consumption", "Industrial dominance"], "correct": 0}, {"text": "Traditional cosmetics in India were mainly prepared using:", "options": ["Natural herbs and plant extracts", "Chemical compounds", "Petroleum products", "Artificial fragrances"], "correct": 0}, {"text": "Which sector benefited from IKS knowledge of plant-based formulations?", "options": ["Pharmaceuticals", "Mining", "Heavy engineering", "Aviation"], "correct": 0}, {"text": "Eco-friendly innovations in IKS emphasize:", "options": ["Sustainable use of natural resources", "Maximum waste generation", "Short-term profit", "Industrial pollution"], "correct": 0}, {"text": "Traditional industries in India were largely based on:", "options": ["Community-based production systems", "Centralized factories", "Foreign investment", "Automated machinery"], "correct": 0}, {"text": "Economic practices in Indian Knowledge Systems aimed at:", "options": ["Balanced livelihood and sustainability", "Profit maximization alone", "Rapid urbanization", "Resource exploitation"], "correct": 0}, {"text": "Ayurveda originated in:", "options": ["Ancient India", "Medieval India", "Modern India", "Colonial India"], "correct": 0}, {"text": "The word ‘Ayurveda’ literally means:", "options": ["Science of life", "Science of medicine", "Art of healing", "Path of spirituality"], "correct": 0}, {"text": "Which of the following is NOT one of the Tridoshas?", "options": ["Agni", "Vata", "Pitta", "Kapha"], "correct": 0}, {"text": "Vata dosha is primarily associated with:", "options": ["Movement and communication", "Digestion and metabolism", "Structure and stability", "Immunity"], "correct": 0}, {"text": "Pitta dosha mainly governs:", "options": ["Digestion and metabolism", "Circulation and movement", "Growth and lubrication", "Stability and strength"], "correct": 0}, {"text": "Kapha dosha is related to:", "options": ["Structure and immunity", "Heat and transformation", "Movement and respiration", "Digestion only"], "correct": 0}, {"text": "Yoga in Ayurveda primarily aims at:", "options": ["Mental and spiritual well-being", "Physical fitness alone", "Competitive performance", "Muscle building"], "correct": 0}, {"text": "Panchakarma in Ayurveda refers to:", "options": ["Five cleansing and detoxification therapies", "Five yoga postures", "Five dietary rules", "Five herbal medicines"], "correct": 0}, {"text": "Rejuvenation practices in Ayurveda are known as:", "options": ["Rasayana", "Shodhana", "Abhyanga", "Pranayama"], "correct": 0}, {"text": "Ayurvedic healing is considered holistic because it:", "options": ["Addresses body, mind, and lifestyle", "Treats symptoms only", "Focuses only on medicines", "Depends on surgery"], "correct": 0}, {"text": "Traditional Knowledge (TK) refers to:", "options": ["Knowledge passed through generations within communities", "Modern industrial techniques", "Imported scientific methods", "Digitally generated data"], "correct": 0}, {"text": "TK plays an important role in environmental conservation by:", "options": ["Encouraging sustainable use of natural resources", "Promoting resource exploitation", "Supporting industrial pollution", "Ignoring ecological balance"], "correct": 0}, {"text": "Traditional Knowledge contributes to green technologies mainly through:", "options": ["Nature-based and low-impact solutions", "High-energy consumption methods", "Chemical-intensive processes", "Large-scale industrial systems"], "correct": 0}, {"text": "Which of the following is an example of TK-based environmental practice?", "options": ["Sacred grove protection", "Nuclear power generation", "Space technology", "Heavy industrial manufacturing"], "correct": 0}, {"text": "Traditional water management practices are considered innovative because they:", "options": ["Use locally available materials and knowledge", "Require advanced machinery", "Depend on external energy sources", "Are highly expensive"], "correct": 0}, {"text": "Green technologies inspired by TK mainly aim to:", "options": ["Reduce environmental impact", "Maximize profits", "Increase resource extraction", "Promote urbanization"], "correct": 0}, {"text": "Community participation is central to TK-based sustainability because:", "options": ["Environmental management is collectively practiced", "Knowledge is individually owned", "It reduces cooperation", "It encourages competition"], "correct": 0}, {"text": "Traditional agricultural knowledge supports sustainability by:", "options": ["Maintaining soil fertility and biodiversity", "Encouraging monoculture", "Increasing chemical use", "Reducing crop diversity"], "correct": 0}, {"text": "TK-based innovations are often described as eco-friendly because they:", "options": ["Work in harmony with nature", "Depend on fossil fuels", "Focus on rapid industrial growth", "Ignore ecological limits"], "correct": 0}, {"text": "The main objective of using TK in environmental conservation is to:", "options": ["Ensure long-term ecological balance", "Achieve short-term benefits", "Increase industrial output", "Promote urban expansion"], "correct": 0}, {"text": "The main aim of government initiatives related to Traditional Knowledge is to:", "options": ["Preserve and protect indigenous knowledge", "Replace traditional systems", "Promote industrial exploitation", "Encourage foreign technologies"], "correct": 0}, {"text": "The Traditional Knowledge Digital Library (TKDL) was established to:", "options": ["Prevent misuse and misappropriation of traditional knowledge", "Promote modern patents only", "Replace classical Indian texts", "Support industrial monopolies"], "correct": 0}, {"text": "TKDL mainly contains information related to:", "options": ["Traditional medicinal knowledge of India", "Modern engineering techniques", "Computer science databases", "Space research data"], "correct": 0}, {"text": "The Ministry of AYUSH is responsible for promoting:", "options": ["Ayurveda, Yoga, Unani, Siddha, and Homeopathy", "Only allopathic medicine", "Foreign medical systems", "Industrial pharmaceuticals"], "correct": 0}, {"text": "The full form of AYUSH is:", "options": ["Ayurveda, Yoga, Unani, Siddha, and Homeopathy", "Agriculture, Yoga, Unani, Science, and Health", "Ayurveda, Yoga, Science, and Health", "Agriculture, Unani, Siddha, and Health"], "correct": 0}, {"text": "The National Innovation Foundation (NIF) supports:", "options": ["Grassroots and traditional innovations", "Corporate industrial projects", "Imported technologies", "Large multinational companies"], "correct": 0}, {"text": "Community empowerment through NIF is achieved by:", "options": ["Recognizing and encouraging local innovators", "Ignoring traditional practices", "Promoting industrial dominance", "Discouraging indigenous knowledge"], "correct": 0}, {"text": "Geographical Indications (GI) are used to:", "options": ["Protect products linked to a specific region", "Promote mass production", "Encourage duplication of goods", "Remove regional identity"], "correct": 0}, {"text": "GI tagging benefits traditional communities by:", "options": ["Providing legal protection and economic recognition", "Reducing product value", "Discouraging local production", "Promoting foreign brands"], "correct": 0}, {"text": "Initiatives like TKDL, AYUSH, and NIF collectively help in:", "options": ["Preserving and promoting Indian Knowledge Systems", "Eliminating traditional practices", "Complete industrialization", "Loss of indigenous knowledge"], "correct": 0}, {"text": "Aryabhata is best known for his contributions to:", "options": ["Mathematics and astronomy", "Modern physics", "Chemistry", "Political science"], "correct": 0}, {"text": "The concept of zero as a number was systematically developed by:", "options": ["Brahmagupta", "Euclid", "Archimedes", "Pythagoras"], "correct": 0}, {"text": "The decimal place value system originated in:", "options": ["Ancient India", "Ancient Greece", "Ancient Rome", "Medieval Europe"], "correct": 0}, {"text": "Brahmagupta made significant contributions to:", "options": ["Algebra and arithmetic", "Biology", "Medicine", "Architecture"], "correct": 0}, {"text": "Trigonometric concepts such as sine (jy were developed in:", "options": ["Ancient Indian mathematics", "Modern Europe", "Chinese mathematics", "Egyptian mathematics"], "correct": 0}, {"text": "Bhaskara I is known for his work mainly on:", "options": ["Trigonometry and astronomical calculations", "Mechanical engineering", "Metallurgy", "Medical science"], "correct": 0}, {"text": "Bhaskara II made early contributions related to:", "options": ["Calculus-like concepts and algebra", "Quantum mechanics", "Nuclear physics", "Genetics"], "correct": 0}, {"text": "Vedic Mathematics is mainly concerned with:", "options": ["Mental calculation techniques", "Industrial mathematics", "Statistical software", "Computer algorithms"], "correct": 0}, {"text": "Ancient Indian mathematics influenced the world through:", "options": ["Transmission of numerical and algebraic concepts", "Military expansion", "Industrial revolution", "Colonial administration"], "correct": 0}, {"text": "The overall aim of mathematical innovations in IKS was to:", "options": ["Solve practical and astronomical problems", "Promote industrialization", "Encourage commercial trade only", "Support warfare"], "correct": 0}, {"text": "The Iron Pillar of Delhi is famous for its:", "options": ["Resistance to corrosion", "Decorative carvings", "Modern construction", "Use of cement"], "correct": 0}, {"text": "The Iron Pillar reflects ancient Indian knowledge of:", "options": ["Metallurgy", "Painting", "Architecture only", "Sculpture"], "correct": 0}, {"text": "Wootz steel was well known for its:", "options": ["High quality and strength", "Low durability", "Industrial mass production", "Synthetic composition"], "correct": 0}, {"text": "Wootz steel from India was mainly used to make:", "options": ["Swords and tools", "Pottery", "Jewellery", "Coins"], "correct": 0}, {"text": "Ancient Indian zinc extraction was significant because it:", "options": ["Used distillation techniques", "Relied on imports", "Was accidental", "Was chemically unknown"], "correct": 0}, {"text": "Zinc was first produced on a large scale in:", "options": ["Ancient India", "Medieval Europe", "Modern America", "Ancient China"], "correct": 0}, {"text": "Laboratory practices in ancient India were related to:", "options": ["Metallurgy and alchemy", "Space science", "Nuclear energy", "Robotics"], "correct": 0}, {"text": "Ancient metallurgical knowledge was transmitted through:", "options": ["Texts and practical traditions", "Digital media", "Industrial manuals", "Online platforms"], "correct": 0}, {"text": "The durability of ancient Indian metals shows:", "options": ["Advanced scientific understanding", "Lack of experimentation", "Random success", "Foreign influence only"], "correct": 0}, {"text": "Indian metallurgical practices mainly focused on:", "options": ["Practical applications", "Decorative use only", "Artistic expression", "Luxury trade"], "correct": 0}, {"text": "Ancient Indian science viewed the universe as:", "options": ["Interconnected and holistic", "Random and chaotic", "Mechanically isolated", "Completely materialistic"], "correct": 0}, {"text": "Panchabhutas refer to:", "options": ["Five fundamental elements", "Five planets", "Five senses", "Five scriptures"], "correct": 0}, {"text": "The five elements include earth, water, fire, air, and:", "options": ["Space", "Metal", "Light", "Energy"], "correct": 0}, {"text": "Panchabhutas represent ancient understanding of:", "options": ["Matter and life", "Industry", "Warfare", "Commerce"], "correct": 0}, {"text": "Ancient Indian thinkers recognized gravity as:", "options": ["A natural force", "A supernatural event", "An illusion", "A modern concept"], "correct": 0}, {"text": "Celestial mechanics in ancient India dealt with:", "options": ["Motion of heavenly bodies", "Chemical reactions", "Human anatomy", "Ocean currents"], "correct": 0}, {"text": "Sage Agastya is associated with early ideas of:", "options": ["Electrical energy", "Nuclear power", "Solar panels", "Magnetism"], "correct": 0}, {"text": "Agastya’s model of the battery shows:", "options": ["Experimental scientific thinking", "Mythical imagination only", "Industrial technology", "Fictional concepts"], "correct": 0}, {"text": "Vedic cosmology explains the universe in terms of:", "options": ["Cyclic time", "Linear time", "Random events", "Industrial growth"], "correct": 0}, {"text": "Ancient Indian timekeeping was based on:", "options": ["Astronomical observations", "Mechanical clocks", "Digital systems", "Atomic devices"], "correct": 0}, {"text": "Planetary models in ancient India described:", "options": ["Motion of planets", "Chemical reactions", "Earth’s interior", "Weather patterns"], "correct": 0}, {"text": "Solar and lunar phenomena were studied mainly to:", "options": ["Understand eclipses and calendars", "Promote astrology only", "Support agriculture alone", "Encourage rituals only"], "correct": 0}, {"text": "Ancient texts mention the velocity of light as:", "options": ["A measurable quantity", "An imaginary idea", "A modern discovery only", "A myth"], "correct": 0}, {"text": "Vimaana Shastra is associated with:", "options": ["Ancient Indian aeronautics", "Naval engineering", "Civil construction", "Mechanical tools"], "correct": 0}, {"text": "Vimaanas described in ancient texts are:", "options": ["Flying machines", "Water vehicles", "Agricultural tools", "Musical instruments"], "correct": 0}, {"text": "Ancient Indian theories of flight indicate:", "options": ["Technological imagination and innovation", "Industrial mass production", "Modern aviation only", "Space travel"], "correct": 0}, {"text": "Vimaana concepts emphasize:", "options": ["Propulsion and movement", "Decoration and art", "Trade and commerce", "Metallurgy only"], "correct": 0}, {"text": "Ancient propulsion concepts were based on:", "options": ["Natural forces and materials", "Fossil fuels", "Electricity grids", "Nuclear energy"], "correct": 0}, {"text": "The study of Vimaanas shows:", "options": ["Curiosity about science and technology", "Lack of scientific thought", "Dependence on magic", "Pure mythology only"], "correct": 0}, {"text": "The significance of Vimaana Shastra lies in its:", "options": ["Contribution to early technological thought", "Practical aviation use today", "Military dominance", "Industrial production"], "correct": 0}]};
}

function getIKSQuiz() {
  const rawQuestions = `1	Indian Traditional Knowledge is also referred to as:	Indian Knowledge System 	Indigenous Knowledge System 	Independent Knowledge System 	Intellectual Knowledge System 
2	The term “Indian” in IKS refers to:	The broader cultural-geographical region of the Indian subcontinent	Only post-1947 India	A political party	Only North India
3	Knowledge in the Indian tradition emerges through:	Observation and experimentation	Blind faith	Guesswork	Superstition
4	The 14 Vidyasthanas were developed to:	Organize and classify knowledge	Promote foreign education	Abolish traditional learning	Establish trade routes
5	Indian Traditional Knowledge exists in:	Both oral and written forms	Only written form	Only oral form	Only digital form
6	Which of the following is part of the Literary Tradition?	Vedic literature	Folk storytelling	Guru–Shishya Parampara	Food habits
7	Guru–Shishya Parampara belongs to:	Non-Literary Tradition	Modern Education System	Literary Tradition	Colonial Administration
8	Ayurveda and Yoga are related to the domain of:	Health and Medicine	Governance	Trade	Defense
9	Indian Traditional Knowledge promotes:	Sustainable development	Industrialisation 	Cultural erosion	Nationalism 
10	IKS integrates Jnana, Vijnana, and:	Jeevan Darshan	Artha	Kama	Moksha
11	One major importance of IKS is:	Strengthening civilizational continuity	Promoting superstition 	Promoting Westernisation of Indian Knowledge 	Strengthening Colonial Values 
12	Knowledge becomes a “system” when it is:	Structured and logically arranged	Randomly collected	Politically controlled	Ignored
13	The Indian Knowledge System aligns with:	Scientific inquiry with ethical foundations	Skepticism 	Superstition only	Colonial dominance
14	Non-literary traditions are preserved through:	Lived practices and performance	Manuscripts only	Foreign documentation	Online platforms only
15	The study of IKS aims to:	Address contemporary challenges using traditional wisdom	Promote nostalgia only	Replace modern education completely	Limit knowledge to religious texts
16	Indian Knowledge System (IKS) is described as:	A civilizational and multidisciplinary framework	A purely religious framework	A colonial academic model	A modern technological invention
17	IKS integrates which three core dimensions?	Jnana, Vijnana, Jeevana Darshana	Dharma, Artha, Kama	Religion, Politics, Economy	Theory, Practice, Trade
18	The term “Darshana” means:	Ritual practice	Meditation technique	A way of seeing	Temple worship
19	The six classical philosophical systems are collectively known as:	Shad-Darshanas	Vedangas 	Saptaprakriti	Upavedas
20	The Samkhya system proposes dualism between:	Purusha and Prakriti	Dharma and Karma	Atman and Brahman	Matter and Energy
21	The Yoga system was systematized by:	Patanjali	Kapila	Kanada	Jaimini
22	The Nyaya system is primarily associated with:	Logic and reasoning 	Devotion	Poetry	Astronomy
23	The Sulba Sutras are associated with:	Geometry and altar construction	Political science	Ayurveda	Music theory
24	The medical tradition associated with surgical techniques is linked to:	Sushruta	Aryabhata	Charaka	Gautama
25	The Iron Pillar of Delhi is an example of advanced:	Metallurgy	Temple art	Literature	Agriculture
26	The Arthashastra discusses principles of:	Administration and statecraft	Surgery	Commerce and Economics 	Ritual chanting
27	Temple architecture in IKS required knowledge of:	Geometry and engineering	Only art	Only sculpture	Only religion
28	Takshashila was established around:	6th century BCE	12th century CE	5th century CE	2nd century CE
29	Takshashila was located in the present-day:	Pakistan	Nepal	India	Sri Lanka
30	Takshashila functioned primarily as:	A cluster of independent teachers	A centralized university with fixed syllabus	A monastery only	A military academy only
31	Which of the following scholars is associated with Takshashila?	Panini	Kumaragupta I	Xuanzang	Bakhtiyar Khilji
32	Nalanda University was established in the:	5th century CE	6th century BCE	8 th century CE	10th century CE
33	Nalanda was founded by:	Kumaragupta I	Harsha	Ashoka	Chandragupta Maurya
34	Approximately how many students studied at Nalanda according to Chinese travelers?	10,000	1,000	5,bs	20,000
35	Nalanda’s famous library was known as:	Dharmaganja	Ratnavali	Arthashala	Granthagriha
36	Nalanda was destroyed in 1193 CE by:	Bakhtiyar Khilji	Mahmud of Ghazni	Timur	Aurangzeb
37	The Gurukula system was characterized by:	Residential learning with the teacher	Distance learning	Written examinations only	Digital instruction
38	In the Gurukula system, education emphasized:	Moral, spiritual, and intellectual development	Only vocational skills	Only academic knowledge	Military training alone
39	Intellectual debates in traditional education promoted:	Analytical thinking	Blind acceptance	Political propaganda	Memorization only
40	Ancient Indian education was described as:	Dynamic, dialogical, and holistic	Limited to religious teaching	Static and dogmatic	Restricted to elite groups only
41	Indian culture is described as:	An evolving system of beliefs, practices, and institutions	A static set of rituals	A modern political construct	A foreign cultural import
42	Culture includes which of the following elements?	Both tangible and intangible aspects	Only art and architecture	Only religion	Only social customs
43	Which of the following is a tangible aspect of culture?	Monuments	Beliefs	Ethical norms	Social attitudes
44	Which of the following is an intangible aspect of culture?	Religious philosophies	Coins	Architecture	Clothing
45	The concept of “unity in diversity” reflects Indian culture’s:	Pluralism	Isolation	Uniformity	Rigidity
46	The Indo-Greeks influenced Indian culture mainly through:	Gandhara art	Agriculture	Printing technology	Commerce and Economics 
47	The Taj Mahal represents a synthesis of:	Persian and Indian styles	Chinese and Indian styles	British and Mughal styles	Greek and Roman styles
48	Maritime trade on India’s western coast connected it with:	Mesopotamia and West Asia	Europe only	Japan	South America
49	The Chola expeditions facilitated cultural exchange with:	Southeast Asia	Africa 	China 	Europe
50	British colonization introduced:	Western education and modern institutions	Only religious reforms	Temple-based administration	Vedic education
51	Cultural nationalism emerged primarily as a response to:	Colonial domination	Mughal rule	Natural disasters	Trade expansion
52	The Himalayas influenced Indian culture by:	Shaping climate and providing protection	Preventing all contact with other regions	Promoting desert culture	Eliminating trade routes
53	The Indo-Gangetic plains supported:	Agricultural prosperity and urbanization	Mining economy	Desert trade caravans	Nomadic culture only
54	The Vindhya-Satpura ranges contributed to:	Development of Dravidian languages	Isolation from trade	Elimination of regional diversity	Complete cultural uniformity
55	Indian culture is best described as:	Pluralistic, adaptive, and evolving	Static and unchanging	Limited to religious texts	Homogeneous and rigid
56	Historical sources used to reconstruct Indian culture are broadly classified into:	Literary and Archaeological	Religious and Secular	Ancient and Modern	Political and Economic
57	Archaeology is particularly important for studying:	Prehistory and protohistory	Medieval trade only	Colonial administration	Modern India
58	Prehistory refers to the period:	Before the advent of writing	During British rule	During Gupta period	After independence
59	Protohistory refers to a period where:	Writing existed but remains undeciphered	No material remains exist	Modern languages developed	Foreign invasions began
60	Which of the following is an example of archaeological evidence?	Stone tools and microliths	Tripitaka	Arthashastra	Upanishads
61	The Indus Valley Civilization is dated approximately to:	3000–1500 BCE	1500–500 BCE	600–300 BCE	500–100 CE
62	Which of the following Indus sites revealed advanced urban planning?	Harappa	Taxila	Nalanda	Pataliputra
63	Rock paintings at Bhimbetka primarily depict:	Hunting scenes and animals	Royal ceremonies	Temple rituals	Foreign invasions
64	Carbon-14 dating is used in archaeology to:	Establish chronology	Translate manuscripts	Identify languages	Interpret myths
65	The four Vedas include all EXCEPT:	Ayurveda	Rigveda	Samaveda	Yajurveda
66	The Tripitaka is associated with:	Jainism	Buddhism	Hinduism	Sikhism
67	Rajatarangini provides historical information about:	Kashmir	Magadha	Tamil Nadu	Gujarat
68	Foreign travellers who described India include:	Xuanzang	Ashoka	Aryabhata	Panini
69	Agricultural festivals such as Pongal and Baisakhi reflect:	Ecological awareness and community bonding	Military victories	Colonial reforms	Industrialization
70	A holistic understanding of Indian culture requires:	Integration of archaeological, literary, and traditional sources	Only an archaeological study	Only literary analysis	Only foreign accounts
71	The Mature Harappan phase is generally dated to:	2600–1900 BCE	3300–2600 BCE	7000–5000 BCE	1500–1000 BCE
72	The Harappan Civilization is also known as the:	Indus–Saraswati Civilization	Ganga Civilization	Mauryan Civilization	Vedic Civilization
73	The Saraswati River is identified with the paleo-channel of the:	Yamuna	Ghaggar-Hakra	Narmada	Yamuna
74	Harappan cities were divided into:	Citadel and Lower Town	Temple and Market	Palace and Slums	Port and Village
75	A notable feature of Harappan houses was	Private bathrooms with drainage outlets	Lack of drainage	Shared public bathrooms only	Wooden construction only
76	The Great Bath is located at:	Mohenjo-daro	Dholavira	Lothal	Harappa
77	Dholavira is particularly famous for its:	Water harvesting system	Military fortifications	Palace complex	Pyramid structures
78	Lothal is known as:	One of the earliest dockyards	A mining centre	A religious capital	A Vedic school
79	In Mesopotamian texts, the Harappan region was referred to as:	Meluha	Aryavarta	Indika	Ikshvaku 
80	Harappan exports included all EXCEPT:	Iron weapons	Cotton textiles	Beads	Shell bangles
81	The famous bronze “Dancing Girl” statue reflects Harappan skill in:	Metallurgy	Stone carving	Textile weaving	Painting
82	The Indus script remains:	Undeciphered	Partially translated	Fully deciphered	Written in Sanskrit
83	One major factor suggested for the decline of the Harappan Civilization is:	Climate change and river shifts	Nuclear warfare	Immediate invasion	Epidemic disease only
84	The greatest contribution of the Harappan Civilization was:	Scientific urban planning and sanitation	Monumental pyramids	Massive statues	Military conquest
85	The Harappan drainage system indicates awareness of:	Public health and sanitation	Military strategy	Religious hierarchy	Royal luxury
86	The term “Purushartha” refers to:	Goals of human life	Social classes	Political institutions	Religious rituals only
87	The four Purusharthas include all EXCEPT:	Karma	Artha	Dharma	Moksha
88	Dharma primarily represents:	Righteousness and duty	Emotional desire	Wealth accumulation	Political conquest
89	Artha in the Purushartha framework signifies:	Material prosperity	Liberation	Ritual sacrifice	Renunciation
90	Moksha refers to:	Liberation from worldly bonds	Economic success	Social mobility	Political authority
91	The Ashrama system divides life into:	Four stages	Three stages	Five stages	Two stages
92	The first stage of life in Chaturashrama Dharma is:	Brahmacharya	Vanaprastha	Sannyasa	Grihastha
93	Brahmacharya primarily focused on:	Vedic study and discipline	Warfare	Trade	Political administration
94	The Grihastha stage was considered important because it:	Supported other Ashramas economically	Promoted renunciation	Rejected social duties	Avoided ritual practices
95	Vanaprastha and Sannyasa stages encouraged:	Spiritual reflection and detachment	Material wealth	Political expansion	Military training
96	The four Varnas include all EXCEPT:	Nishada	Kshatriya	Vaishya	Brahmana
97	In early Vedic society, the Varna system was initially:	Fluid and profession-based	Completely rigid and hereditary	Based only on wealth	Determined by kings
98	The Mahajanapadas emerged mainly during:	Sixth to fourth centuries BCE	Gupta period	Harappan period	Mughal period
99	The Guru–Shishya tradition is closely linked to:	Brahmacharya	Sannyasa	Vanaprastha	Grihastha
100	The combined effect of Purusharthas and Varnashrama Dharma ensured:	Cultural discontinuity	Ethical integration and knowledge preservation	Political chaos	Abolition of ritual traditions`;

  const questions = rawQuestions.trim().split(/\r?\n/).map((line) => {
    const [number, text, ...options] = line.split('\t');
    return {
      text: text.trim(),
      options: options.map((option) => option.trim()),
      correct: 0
    };
  });

  return {
    id: "iks-u1",
    subject: "IKS",
    unit: 1,
    name: "Unit 1 - Indian Knowledge System",
    questions
  };
}

function init() {
  loadSavedTheme();
  loadSidebarState();
  allQuizzes = [...getChemistryQuizzes(), ...getUHVQuizzes(), ...getBiologyQuizzes(), ...getEMEQuizzes(), ...getMathQuizzes(), ...getKannadaQuizzes(), getKannadaQuiz2()];
  // include unit 2, unit 4 and unit 5 math quizzes as well
  allQuizzes = allQuizzes.concat(getMathUnit2()).concat(getMathUnit3()).concat(getMathUnit4()).concat(getMathUnit5());
  allQuizzes =allQuizzes.concat(getESSQuizzes()).concat(getESSUnit2Quizzes()).concat(getESSUnit3Quizzes());
  try {
    const el = document.getElementById('randomizeToggle');
    if (el) el.checked = randomizeQuestions;
    const elOpt = document.getElementById('randomizeOptionsToggle');
    if (elOpt) elOpt.checked = randomizeOptions;
  } catch (e) {}
  try { const tEl = document.getElementById('timerDisplay'); if (tEl) tEl.textContent = '0s'; } catch(e) {}
  renderFilters();
  updateFilterUI();
  renderQuizzes();
  updateHeader();
  // Add swipe to close sidebar on mobile
  const sidebar = document.getElementById('sidebar');
  let startX = 0;
  sidebar.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  sidebar.addEventListener('touchend', (e) => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50 && !sidebarCollapsed) {
      toggleSidebar();
    }
  }, { passive: true });
}

function renderFilters() {
  // Build subject list from all quizzes
  const subjects = [...new Set(allQuizzes.map(q => q.subject))];
  const units = [...new Set(allQuizzes.flatMap(q => Array.isArray(q.unit) ? q.unit : [q.unit]))].sort((a, b) => a - b);
  
  document.getElementById('subjectFilters').innerHTML = subjects.map(s => 
    `<button class="filter-tag" onclick="toggleFilter('subject', '${s}')" data-subject="${s}">${s}</button>`
  ).join('');
  
  document.getElementById('unitFilters').innerHTML = units.map(u => 
    `<button class="filter-tag" onclick="toggleFilter('unit', ${u})" data-unit="${u}">Unit ${u}</button>`
  ).join('');
  
  updateFilterUI();
}

function toggleFilter(type, value) {
  if (type === 'subject') {
    activeFilters.subjects.has(value) ? activeFilters.subjects.delete(value) : activeFilters.subjects.add(value);
  } else {
    value = parseInt(value);
    activeFilters.units.has(value) ? activeFilters.units.delete(value) : activeFilters.units.add(value);
  }
  updateFilterUI();
  renderQuizzes();
}

function updateFilterUI() {
  document.querySelectorAll('.filter-tag[data-subject]').forEach(btn => {
    if (activeFilters.subjects.has(btn.dataset.subject)) {
      btn.classList.add('active');
      btn.style.backgroundColor = getSubjectColor(btn.dataset.subject);
      btn.style.color = 'white';
    } else {
      btn.classList.remove('active');
      btn.style.backgroundColor = '';
      btn.style.color = '';
    }
  });
  
  document.querySelectorAll('.filter-tag[data-unit]').forEach(btn => {
    const unitVal = parseInt(btn.dataset.unit);
    if (activeFilters.units.has(unitVal)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  const hasFilters = activeFilters.subjects.size > 0 || activeFilters.units.size > 0;
  document.getElementById('clearBtn').style.display = hasFilters ? 'block' : 'none';
}

function clearFilters() {
  activeFilters.subjects.clear();
  activeFilters.units.clear();
  updateFilterUI();
  renderQuizzes();
}

function renderQuizzes() {
  const list = document.getElementById('quizzesList');
  const noResults = document.getElementById('noResults');
  
  let filtered = allQuizzes;
  if (activeFilters.subjects.size > 0 || activeFilters.units.size > 0) {
    filtered = allQuizzes.filter(q => {
      const sMatch = activeFilters.subjects.size === 0 || activeFilters.subjects.has(q.subject);
      const uMatch = activeFilters.units.size === 0 || (Array.isArray(q.unit) ? q.unit.some(u => activeFilters.units.has(u)) : activeFilters.units.has(q.unit));
      return sMatch && uMatch;
    });
  }

  if (filtered.length === 0) {
    list.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  
  noResults.style.display = 'none';
  list.innerHTML = filtered.map(q => `
    <div class="quiz-item ${currentQuiz?.id === q.id ? 'active' : ''}" onclick="selectQuiz('${q.id}')">
      <div class="quiz-name">${q.name}</div>
      <div class="quiz-tags">
        ${`<span class="quiz-tag" style="background-color: ${getSubjectColor(q.subject)}; color: white;">${q.subject}</span>`}
        <span class="quiz-tag">${Array.isArray(q.unit) ? 'Units ' + q.unit.join(', ') : 'Unit ' + q.unit}</span>
        <span class="quiz-tag">${q.questions.length} Qs</span>
      </div>
      ${q.note ? `<div class="quiz-note">${q.note}</div>` : ''}
      <div class="quiz-meta">Tap to start</div>
    </div>
  `).join('');
}

function selectQuiz(id) {
  const base = allQuizzes.find(q => q.id === id);
  currentQuiz = makeQuizInstance(base);
  currentQuestion = 0;
  userAnswers = {};
  answerRevealed = {};
  currentTab = 'quiz';
  currentQuizCompleted = false;
  try { startTimer(); } catch (e) {}
  // Auto-collapse sidebar whenever a quiz is selected
  if (!sidebarCollapsed) {
    toggleSidebar();
  }
  renderQuizzes();
  renderQuestion();
  updateHeader();
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  try { if (event && event.target) event.target.classList.add('active'); } catch(e) {}

  // If leaving the quiz tab, stop and reset timer display
  if (tab !== 'quiz') {
    try { stopTimer(); } catch (e) {}
    const tEl = document.getElementById('timerDisplay');
    if (tEl) tEl.textContent = '0s';
  }

  if (tab === 'quiz') {
    currentQuiz ? renderQuestion() : showWelcome();
  } else if (tab === 'performance') {
    showPerformance();
  } else if (tab === 'review') {
    // show review whenever there is at least one attempt saved; otherwise prompt.
    Object.keys(quizAttempts).length > 0 ? showReview() : showNoData('No quiz attempts yet. Take a quiz first!');
  }
}

function updateHeader() {
  const header = document.getElementById('headerSection');
  if (!currentQuiz || currentTab !== 'quiz') {
    header.classList.remove('active');
    try { const db = document.getElementById('discordBubble'); if (db) db.style.display = 'flex'; } catch(e) {}
    return;
  }
  header.classList.add('active');
  document.getElementById('headerTitle').textContent = currentQuiz.name;
  const pct = Math.round(((currentQuestion + 1) / currentQuiz.questions.length) * 100);
  document.getElementById('headerPercent').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${currentQuestion + 1}/${currentQuiz.questions.length}`;
  const tipEl = document.getElementById('shortcutTip');
  if (tipEl) {
    tipEl.textContent = "Tip: Use ←/→ to move between questions and ↑/↓ to change options. Press Enter to confirm/advance.";
  }
  try { const db = document.getElementById('discordBubble'); if (db) db.style.display = 'flex'; } catch(e) {}
}

function discordLogoFallback() {
  try {
    const img = document.getElementById('discordLogoImg');
    if (img) img.style.display = 'none';
    const bubble = document.getElementById('discordBubble');
    if (!bubble) return;
    // if SVG not already present, insert it
    if (!bubble.querySelector('svg')) {
      bubble.insertAdjacentHTML('afterbegin', `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path fill="#FFFFFF" d="M20.317 4.369A19.791 19.791 0 0016.27 3c-.262.448-.556 1.03-.762 1.492-2.28-.34-4.555-.34-6.813 0-.206-.462-.5-1.044-.763-1.492A19.736 19.736 0 003.683 4.37C.903 9.07.266 13.57.81 18.002a20.59 20.59 0 006.089 3.09c.475-.65.9-1.338 1.27-2.055-1.898-.574-3.686-1.444-5.22-2.56 0 0 .438-.26 1.262-.722 2.294 1.34 4.68 2.19 7.111 2.49 2.423-.31 4.8-1.14 7.096-2.48.824.462 1.26.722 1.26.722-1.536 1.116-3.324 1.986-5.22 2.56.37.717.796 1.405 1.27 2.055a20.59 20.59 0 006.09-3.09c.548-4.436-.553-8.946-3.334-13.633zM9.545 15.568c-1.184 0-2.15-1.085-2.15-2.42 0-1.335.955-2.42 2.15-2.42 1.206 0 2.173 1.095 2.15 2.42 0 1.335-.944 2.42-2.15 2.42zm5.91 0c-1.184 0-2.15-1.085-2.15-2.42 0-1.335.955-2.42 2.15-2.42 1.206 0 2.173 1.095 2.15 2.42 0 1.335-.944 2.42-2.15 2.42z"/>
        </svg>
      `);
    }
  } catch (e) {
    console.warn('discordLogoFallback error', e);
  }
}

function renderQuestion() {
  if (!currentQuiz) { showWelcome(); return; }
  // Ensure timer starts when the first question is displayed (handles keyboard-start flows)
  try {
    if (currentQuiz && currentQuiz.id && !quizTimers[currentQuiz.id]) startTimer();
  } catch (e) {}
  const q = currentQuiz.questions[currentQuestion];
  if (!q) { saveQuizAttempt(); showCompletion(); return; }

  const ua = userAnswers[currentQuestion];
  const revealed = answerRevealed[currentQuestion];
  document.getElementById('contentArea').innerHTML = `
    <div class="question-panel">
      <div class="question-header">
        <div class="question-number">Q${currentQuestion + 1} of ${currentQuiz.questions.length}</div>
        <div class="question-text">${q.text}</div>
      </div>
      <div class="options-container">
        ${q.options.map((opt, i) => {
          let classes = 'option';
          if (ua === i) classes += ' selected';
          if (revealed) {
            if (i === q.correct) classes += ' correct';
            else if (ua === i && ua !== q.correct) classes += ' incorrect';
          }
          return `<div class="${classes}" onclick="selectAnswer(${i})">${opt}</div>`;
        }).join('')}
      </div>
      ${revealed && q.explanation ? `<div class="explanation">${q.explanation}</div>` : ''}
      <div class="action-buttons">
        <div class="nav-buttons">
          <button class="btn btn-secondary" ${currentQuestion === 0 ? 'disabled' : ''} onclick="prevQuestion()">Previous</button>
          <button class="btn btn-primary" ${ua !== undefined || revealed ? '' : 'disabled'} onclick="nextQuestion()">
            ${currentQuestion === currentQuiz.questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
          </button>
        </div>
        <button class="btn btn-primary reveal-btn" ${revealed ? 'disabled' : ''} onclick="revealAnswer()">Reveal Answer</button>
      </div>
    </div>
  `;
  updateHeader();
}

function selectAnswer(idx) { 
  userAnswers[currentQuestion] = idx; 
  answerRevealed[currentQuestion] = false; // Reset reveal state
  renderQuestion(); 
}

function revealAnswer() {
  answerRevealed[currentQuestion] = true;
  renderQuestion();
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (!currentQuiz) return;
  // If on last question and Next is clicked -> submit
  if (currentQuestion >= currentQuiz.questions.length - 1) {
    saveQuizAttempt();
    showCompletion();
    return;
  }
  currentQuestion++;
  renderQuestion();
}

function saveQuizAttempt() {
  if (!currentQuiz) return;
  if (currentQuizCompleted) return; // prevent double-save during rapid key events
  if (!quizAttempts[currentQuiz.id]) quizAttempts[currentQuiz.id] = [];
  // Normalize answers to an array of numbers to avoid type mismatches later
  const answersArr = currentQuiz.questions.map((_, i) => {
    const val = userAnswers[i];
    return val === undefined ? -1 : Number(val);
  });
  const correct = currentQuiz.questions.filter((q, i) => answersArr[i] === q.correct).length;
  // stop the timer and record elapsed seconds
  const timeTaken = stopTimer();
  try { console.debug && console.debug('saveQuizAttempt', { quizId: currentQuiz.id, timeTaken }); } catch (e) {}
  quizAttempts[currentQuiz.id].push({
    timestamp: new Date(), correct, total: currentQuiz.questions.length,
    score: Math.round((correct / currentQuiz.questions.length) * 100), answers: answersArr,
    timeTaken
  });
  currentQuizCompleted = true;
}

function showCompletion() {
  const correct = currentQuiz.questions.filter((q, i) => userAnswers[i] === q.correct).length;
  const total = currentQuiz.questions.length;
  const score = Math.round((correct / total) * 100);
  // read the last attempt to get recorded time (if present)
  const last = quizAttempts[currentQuiz.id]?.slice(-1)[0] || {};
  const timeTaken = last.timeTaken || 0;
  document.getElementById('contentArea').innerHTML = `
    <div class="question-panel" style="text-align: center;">
      <div class="completion-title">Quiz Completed!</div>
      <div class="score-display ${getScoreColorClass(score)}">${score}%</div>
      <div class="score-text">You got ${correct} out of ${total} questions correct</div>
      <div class="score-text" style="font-size:14px;margin-top:8px;">Time taken: ${formatTime(timeTaken)}</div>
      <div class="action-buttons">
        <button class="btn btn-primary" onclick="document.querySelectorAll('.tab-btn')[2].click()">Review Answers</button>
        <button class="btn btn-secondary" onclick="backToQuizzes()">Back to Quizzes</button>
      </div>
    </div>
  `;
}

// showReview can optionally accept a quizId and an attemptIndex. If nothing is
// passed we default to the currently selected quiz (if any) and the last attempt.
function showReview(quizId, attemptIndex) {
  const keys = Object.keys(quizAttempts);
  if (keys.length === 0) {
    showNoData('No attempts yet');
    return;
  }

  // determine which quiz we are reviewing
  let selectedId = quizId || (currentQuiz && currentQuiz.id) || keys[0];
  if (!quizAttempts[selectedId] || quizAttempts[selectedId].length === 0) {
    // fallback to first available quiz with attempts
    selectedId = keys.find(k => quizAttempts[k]?.length) || keys[0];
  }
  const attempts = quizAttempts[selectedId];
  const idx = typeof attemptIndex !== 'undefined' ? Number(attemptIndex) : attempts.length - 1;
  const att = attempts[idx];
  const quizObj = allQuizzes.find(q => q.id === selectedId) || { name: selectedId, questions: [] };

  // build bubble tags if there are multiple quizzes/attempts
  const quizSelector = keys.length > 1 ?
    `<div class="filter-tags review-quiz-tags">
        ${keys.map(k => {
          const name = (allQuizzes.find(q=>q.id===k)||{name:k}).name;
          return `<button class="filter-tag${k===selectedId?' active':''}" onclick="showReview('${k}',0)">${name}</button>`;
        }).join('')}
      </div>`
    : '';

  const attemptSelector = attempts.length > 1 ?
    `<div class="filter-tags review-quiz-tags">
        ${attempts.map((a,i) => {
          const ts = a.timestamp ? new Date(a.timestamp).toLocaleString() : `#${i+1}`;
          return `<button class="filter-tag${i===idx?' active':''}" onclick="showReview('${selectedId}',${i})">${i+1} (${ts})</button>`;
        }).join('')}
      </div>`
    : '';

  document.getElementById('contentArea').innerHTML = `
    <div class="review-section">
      <div class="review-header">
        <h2>Review: ${quizObj.name}</h2>
        <div class="review-controls">
          ${quizSelector}${attemptSelector}
        </div>
        <div class="review-stats">
          <div class="stat-box"><div class="stat-label">Correct</div><div class="stat-value" style="color:#10b981">${att.correct}</div></div>
          <div class="stat-box"><div class="stat-label">Incorrect</div><div class="stat-value" style="color:#ff6b6b">${att.total - att.correct}</div></div>
          <div class="stat-box"><div class="stat-label">Score</div><div class="stat-value">${att.score}%</div></div>
        </div>
      </div>
      <div class="review-items">
        ${quizObj.questions.map((q, i) => {
          // Support both array-form and object-form answers for backwards compatibility
          const rawAnswers = att.answers;
          let ua = -1;
          if (Array.isArray(rawAnswers)) {
            ua = Number(rawAnswers[i]);
          } else if (rawAnswers && typeof rawAnswers === 'object') {
            ua = rawAnswers[i] !== undefined ? Number(rawAnswers[i]) : (rawAnswers[String(i)] !== undefined ? Number(rawAnswers[String(i)]) : -1);
          } else {
            ua = Number(rawAnswers);
          }
          const isIncorrect = ua !== -1 && ua !== q.correct;
          return `<div class="review-item ${isIncorrect ? 'incorrect' : 'correct'}">
            <div class="review-q-text">Q${i+1}: ${q.text}</div>
            <div class="review-options">
              ${q.options.map((opt, j) => {
                let cls = '';
                if (j === q.correct) cls = 'correct';
                else if (j === ua && !isC) cls = 'incorrect';
                return `<div class="review-option ${cls}">${opt}</div>`;
              }).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>
      <div class="action-buttons" style="margin-top:24px"><button class="btn btn-secondary" onclick="backToQuizzes()">Back to Quizzes</button></div>
    </div>
  `;
  // make sure the dropdown references exist in DOM for attempt selector
  updateHeader();
}

function showPerformance() {
  // Show performance across all quizzes
  const subjects = [...new Set(allQuizzes.map(q => q.subject))];
  if (Object.keys(quizAttempts).length === 0) {
    document.getElementById('contentArea').innerHTML = '<div class="no-attempts">No quiz attempts yet.</div>';
    updateHeader();
    return;
  }
  
  document.getElementById('contentArea').innerHTML = `
    <div class="performance-section">
      <div class="performance-header"><h2>Performance Dashboard</h2><p>Your performance across all subjects</p></div>
      <div class="performance-grid">
        ${subjects.map(subj => {
          const sQuizzes = allQuizzes.filter(q => q.subject === subj);
          let tAtt = 0, tCorr = 0, tQ = 0, totalTime = 0;
          sQuizzes.forEach(qz => {
            if (quizAttempts[qz.id]?.length) {
              const last = quizAttempts[qz.id].slice(-1)[0];
              tAtt++; tCorr += last.correct; tQ += last.total;
              totalTime += (last.timeTaken || 0);
            }
          });
          const avg = tAtt > 0 ? Math.round((tCorr / tQ) * 100) : 0;
          return `<div class="performance-card">
            <div class="performance-card-title">${subj}</div>
            <div class="performance-card-stat"><span class="performance-card-label">Quizzes Attempted</span><span class="performance-card-value">${tAtt}/${sQuizzes.length}</span></div>
            <div class="performance-card-stat"><span class="performance-card-label">Total Correct</span><span class="performance-card-value">${tCorr}/${tQ}</span></div>
            <div class="performance-card-stat"><span class="performance-card-label">Total Time</span><span class="performance-card-value">${formatTime(totalTime)}</span></div>
            <div class="performance-score ${getScoreColorClass(avg)}">${avg}%</div>
          </div>`;
        }).join('')}
      </div>
    </div>
  `;
  updateHeader();
}

function showWelcome() {
  document.getElementById('contentArea').innerHTML = `<div class="welcome-section"><h2>Welcome to Quiz Hub ;)</h2>
    <p>Select a quiz from the sidebar to start</p>
    <p class="welcome-footnote">If you come across any errors or need a quiz to be added, please let us know through our discord server!</p></div>`;
}

function showNoData(msg) {
  document.getElementById('contentArea').innerHTML = `<div class="no-attempts">${msg}</div>`;
}

function backToQuizzes() {
  try { stopTimer(); } catch (e) {}
  const tEl = document.getElementById('timerDisplay'); if (tEl) tEl.textContent = '0s';
  currentQuiz = null; currentQuestion = 0; userAnswers = {}; answerRevealed = {}; currentTab = 'quiz';
  document.querySelectorAll('.tab-btn')[0].click();
  renderQuizzes(); showWelcome(); updateHeader();
}

// Keyboard navigation: Left = previous, Right/Enter = next (only when in quiz and not typing)
document.addEventListener('keydown', (e) => {
  try {
    if (currentTab !== 'quiz' || !currentQuiz) return;
    const activeTag = document.activeElement && document.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

    if (e.key === 'ArrowLeft') {
      prevQuestion();
      e.preventDefault();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      // Toggle through options for current question
      const q = currentQuiz.questions[currentQuestion];
      if (!q || !Array.isArray(q.options) || q.options.length === 0) return;
      const len = q.options.length;
      let idx = typeof userAnswers[currentQuestion] === 'number' ? userAnswers[currentQuestion] : undefined;
      if (e.key === 'ArrowDown') {
        if (idx === undefined) idx = 0;
        else if (idx < len - 1) idx++;
      } else { // ArrowUp
        if (idx === undefined) idx = len - 1;
        else if (idx > 0) idx--;
      }
      userAnswers[currentQuestion] = idx;
      renderQuestion();
      e.preventDefault();
    } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      const ua = userAnswers[currentQuestion];
      if (ua !== undefined) {
        nextQuestion();
        e.preventDefault();
      }
    }
  } catch (err) {
    // ignore
  }
});

init();
// Register SCR quiz after init completes
const scr_quiz = getSCRQuiz();
if (!allQuizzes.find(q => q.id === scr_quiz.id)) {
  allQuizzes.push(scr_quiz);
  renderFilters();
  renderQuizzes();
}
// Register IKS quiz after init completes
const iks_quiz = getIKSQuiz();
if (!allQuizzes.find(q => q.id === iks_quiz.id)) {
  allQuizzes.push(iks_quiz);
  renderFilters();
  renderQuizzes();
}
// Register IKS Unit 2 quiz after init completes
const iks_u2_quiz = getIKSQuiz2();
if (!allQuizzes.find(q => q.id === iks_u2_quiz.id)) {
  allQuizzes.push(iks_u2_quiz);
  renderFilters();
  renderQuizzes();
}
// Register SCR Unit 2 quiz after init completes
const scr_u2_quiz = getSCRUnit2Quiz();
if (!allQuizzes.find(q => q.id === scr_u2_quiz.id)) {
  allQuizzes.push(scr_u2_quiz);
  renderFilters();
  renderQuizzes();
}
// Register COI quiz after init completes
const coi_quiz = getCOIQuiz();
if (!allQuizzes.find(q => q.id === coi_quiz.id)) {
  allQuizzes.push(coi_quiz);
  renderFilters();
  renderQuizzes();
}
// Register COI Unit 2 quiz after init completes
const coi_u2_quiz = getCOIQuiz_Unit2();
if (!allQuizzes.find(q => q.id === coi_u2_quiz.id)) {
  allQuizzes.push(coi_u2_quiz);
  renderFilters();
  renderQuizzes();
}
  </script>
<!-- Code injected by live-server -->
<script>
	// <![CDATA[  <-- For SVG support
	if ('WebSocket' in window) {
		(function () {
			function refreshCSS() {
				var sheets = [].slice.call(document.getElementsByTagName("link"));
				var head = document.getElementsByTagName("head")[0];
				for (var i = 0; i < sheets.length; ++i) {
					var elem = sheets[i];
					var parent = elem.parentElement || head;
					parent.removeChild(elem);
					var rel = elem.rel;
					if (elem.href && typeof rel != "string" || rel.length == 0 || rel.toLowerCase() == "stylesheet") {
						var url = elem.href.replace(/(&|\?)_cacheOverride=\d+/, '');
						elem.href = url + (url.indexOf('?') >= 0 ? '&' : '?') + '_cacheOverride=' + (new Date().valueOf());
					}
					parent.appendChild(elem);
				}
			}
			var protocol = window.location.protocol === 'http:' ? 'ws://' : 'wss://';
			var address = protocol + window.location.host + window.location.pathname + '/ws';
			var socket = new WebSocket(address);
			socket.onmessage = function (msg) {
				if (msg.data == 'reload') window.location.reload();
				else if (msg.data == 'refreshcss') refreshCSS();
			};
			if (sessionStorage && !sessionStorage.getItem('IsThisFirstTime_Log_From_LiveServer')) {
				console.log('Live reload enabled.');
				sessionStorage.setItem('IsThisFirstTime_Log_From_LiveServer', true);
			}
		})();
	}
	else {
		console.error('Upgrade your browser. This Browser is NOT supported WebSocket for Live-Reloading.');
	}
  // ]]>
  </script>
  
  <script>
    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
  </script>
  <script defer src="/_vercel/speed-insights/script.js">