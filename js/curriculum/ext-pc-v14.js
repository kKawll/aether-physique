// AetherPhysique v1.4 — 17 Newly Separated Standalone Chapters (Zero Duplicates, Zero Coupled Topics)
window.CurriculumPCExt_V14 = [
  // 1. Seconde — Capteurs électriques et pont diviseur (séparé de Spectres lumineux)
  {
    yearId: "seconde",
    themeId: "2nde-pc-ondes-elec",
    chapter: {
      id: "2nde-pc-capteurs",
      title: { fr: "Capteurs électriques et pont diviseur", en: "Electrical Sensors & Voltage Divider" },
      subtitle: { fr: "Thermistance CTN, photorésistance LDR, courbe d'étalonnage $R(T)$ et pont diviseur de tension", en: "NTC thermistor, LDR photoresistor, calibration curve & voltage divider" },
      diagram: "circuit-ohm",
      sections: [
        {
          title: { fr: "1. Capteurs résistifs (CTN, LDR) et pont diviseur de tension", en: "1. Resistive Sensors (NTC, LDR) & Voltage Divider" },
          content: {
            fr: "**Principe d'un capteur électrique :**\nUn capteur convertit une grandeur physique (température $T$, éclairement $E$, pression $P$) en une grandeur électrique mesurable (résistance $R$ ou tension $U$) via sa **courbe d'étalonnage** :\n- **Thermistance CTN** (Coefficient de Température Négatif) : sa résistance $R$ **diminue** quand la température $T$ augmente.\n- **Photorésistance (LDR)** : sa résistance diminue quand l'éclairement lumineux augmente.\n\n**Montage en pont diviseur de tension :**\nPour mesurer les variations de résistance $R_2$ d'un capteur, on le place en série avec une résistance fixe $R_1$ sous une tension d'alimentation $U_0$ :\n$$U_2 = U_0 \\frac{R_2}{R_1 + R_2}.$$",
            en: "**Electrical sensors:** Convert physical quantities (temperature, light) into resistance $R$ or voltage $U$. In an NTC thermistor, $R$ decreases as $T$ rises. **Voltage divider:** $U_2 = U_0 \\frac{R_2}{R_1 + R_2}$."
          },
          tip: { fr: "Si $R_1 = R_2$, le pont diviseur divise exactement la tension d'alimentation par $2$ ($U_2 = U_0 / 2$) !", en: "When $R_1 = R_2$, the voltage divider outputs exactly $U_2 = U_0 / 2$!" },
          formula: "$$U_2 = U_0 \\frac{R_2}{R_1 + R_2} \\quad ; \\quad I = \\frac{U_0}{R_1 + R_2}$$",
          example: {
            problem: { fr: "Un pont diviseur alimenté sous $U_0 = 5{,}0\\text{ V}$ associe $R_1 = 2{,}0\\text{ k}\\Omega$ et une CTN de résistance $R_2 = 3{,}0\\text{ k}\\Omega$. Calculer la tension de sortie $U_2$.", en: "A $5.0\\text{ V}$ divider connects $R_1 = 2.0\\text{ k}\\Omega$ and an NTC $R_2 = 3.0\\text{ k}\\Omega$. Find $U_2$." },
            steps: [
              { title: { fr: "Appliquer la formule du pont diviseur", en: "Apply the voltage divider formula" }, detail: { fr: "$U_2 = 5{,}0 \\times \\frac{3{,}0}{2{,}0 + 3{,}0} = 5{,}0 \\times 0{,}6 = 3{,}0\\text{ V}$.", en: "$U_2 = 5.0 \\times 3/5 = 3.0\\text{ V}$." } }
            ],
            conclusion: { fr: "La tension aux bornes de la CTN vaut $U_2 = 3{,}0\\text{ V}$.", en: "$U_2 = 3.0\\text{ V}$." }
          },
          exercises: [
            { question: { fr: "Pont diviseur : $U_0 = 10\\text{ V}$, $R_1 = 4\\text{ k}\\Omega$, $R_2 = 6\\text{ k}\\Omega$. Calculer $U_2$ (en $\\text{V}$).", en: "Voltage divider: $U_0=10\\text{ V}, R_1=4\\text{ k}\\Omega, R_2=6\\text{ k}\\Omega$. Find $U_2$ (V)." }, answers: ["6"], hint: { fr: "$10 \\times 6 / 10$.", en: "$6\\text{ V}$." }, solution: { fr: "$6\\text{ V}$.", en: "$6\\text{ V}$." } },
            { question: { fr: "Pont diviseur : $U_0 = 12\\text{ V}$, $R_1 = 1\\text{ k}\\Omega$, $R_2 = 3\\text{ k}\\Omega$. Calculer $U_2$ (en $\\text{V}$).", en: "Find $U_2$ (V) for $U_0=12\\text{ V}, R_1=1\\text{ k}\\Omega, R_2=3\\text{ k}\\Omega$." }, answers: ["9"], hint: { fr: "$12 \\times 3 / 4$.", en: "$9\\text{ V}$." }, solution: { fr: "$9\\text{ V}$.", en: "$9\\text{ V}$." } },
            { question: { fr: "Pont diviseur : $U_0 = 9\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, $R_2 = 1\\text{ k}\\Omega$. Calculer $U_2$ (en $\\text{V}$).", en: "Find $U_2$ (V) for $U_0=9\\text{ V}, R_1=2\\text{ k}\\Omega, R_2=1\\text{ k}\\Omega$." }, answers: ["3"], hint: { fr: "$9 \\times 1 / 3$.", en: "$3\\text{ V}$." }, solution: { fr: "$3\\text{ V}$.", en: "$3\\text{ V}$." } },
            { question: { fr: "Intensité $I = U_0 / (R_1 + R_2)$ (en $\\text{mA}$) pour $U_0 = 5\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, $R_2 = 3\\text{ k}\\Omega$ ?", en: "Current $I$ (mA) for $U_0=5\\text{ V}, R_1=2\\text{ k}\\Omega, R_2=3\\text{ k}\\Omega$?" }, answers: ["1", "1.0"], hint: { fr: "$5\\text{ V} / 5\\text{ k}\\Omega = 1\\text{ mA}$.", en: "$1\\text{ mA}$." }, solution: { fr: "$1\\text{ mA}$.", en: "$1\\text{ mA}$." } },
            { question: { fr: "Dans une thermistance CTN, si $T$ augmente, la résistance $R$ diminue (1) ou augmente (0) ?", en: "In an NTC thermistor, as $T$ rises, does $R$ decrease (1) or increase (0)?" }, answers: ["1"], hint: { fr: "Négatif $\\implies R$ diminue.", en: "Decreases (1)." }, solution: { fr: "$1$ (diminue).", en: "$1$." } },
            { question: { fr: "Dans une photorésistance LDR, si l'éclairement augmente, sa résistance diminue (1) ou augmente (0) ?", en: "In an LDR, as light increases, does $R$ decrease (1) or increase (0)?" }, answers: ["1"], hint: { fr: "Plus de lumière $\\implies$ plus conductrice $\\implies R$ diminue.", en: "Decreases (1)." }, solution: { fr: "$1$ (diminue).", en: "$1$." } },
            { question: { fr: "Si $U_0 = 8\\text{ V}$ et $U_2 = 3\\text{ V}$, que vaut la tension $U_1$ aux bornes de $R_1$ (loi des mailles, en $\\text{V}$) ?", en: "If $U_0 = 8\\text{ V}$ and $U_2 = 3\\text{ V}$, find $U_1$ (V)." }, answers: ["5"], hint: { fr: "$U_1 = U_0 - U_2$.", en: "$5\\text{ V}$." }, solution: { fr: "$5\\text{ V}$.", en: "$5\\text{ V}$." } },
            { question: { fr: "Si $U_0 = 5\\text{ V}$, $R_1 = 10\\text{ k}\\Omega$ et $U_2 = 2{,}5\\text{ V}$, que vaut $R_2$ (en $\\text{k}\\Omega$) ?", en: "If $U_0=5\\text{ V}, R_1=10\\text{ k}\\Omega, U_2=2.5\\text{ V}$, find $R_2$ ($\\text{k}\\Omega$)." }, answers: ["10"], hint: { fr: "$U_2 = U_0 / 2 \\implies R_2 = R_1$.", en: "$10\\text{ k}\\Omega$." }, solution: { fr: "$10\\text{ k}\\Omega$.", en: "$10\\text{ k}\\Omega$." } },
            { question: { fr: "Tension $U_2$ (en $\\text{V}$) si $U_0 = 6\\text{ V}$, $R_1 = 5\\text{ k}\\Omega$, $R_2 = 1\\text{ k}\\Omega$ ?", en: "Find $U_2$ (V) for $U_0=6\\text{ V}, R_1=5\\text{ k}\\Omega, R_2=1\\text{ k}\\Omega$." }, answers: ["1"], hint: { fr: "$6 \\times 1 / 6$.", en: "$1\\text{ V}$." }, solution: { fr: "$1\\text{ V}$.", en: "$1\\text{ V}$." } },
            { question: { fr: "Un capteur résistif se caractérise expérimentalement par sa courbe d'étalonnage $R(T)$ : vrai (1) ou faux (0) ?", en: "Is a resistive sensor characterized by its calibration curve $R(T)$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Tension $U_2$ (en $\\text{V}$) pour $U_0 = 15\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, $R_2 = 3\\text{ k}\\Omega$ ?", en: "Find $U_2$ (V) for $U_0=15\\text{ V}, R_1=2\\text{ k}\\Omega, R_2=3\\text{ k}\\Omega$." }, answers: ["9"], hint: { fr: "$15 \\times 3 / 5$.", en: "$9\\text{ V}$." }, solution: { fr: "$9\\text{ V}$.", en: "$9\\text{ V}$." } },
        { question: { fr: "Si $U_0 = 10\\text{ V}$ et $R_1 = R_2 = 4\\text{ k}\\Omega$, que vaut $U_2$ (en $\\text{V}$) ?", en: "Find $U_2$ (V) for $U_0=10\\text{ V}, R_1=R_2$." }, answers: ["5"], hint: { fr: "Moitié de $10\\text{ V}$.", en: "$5\\text{ V}$." }, solution: { fr: "$5\\text{ V}$.", en: "$5\\text{ V}$." } },
        { question: { fr: "Intensité $I$ (en $\\text{mA}$) pour $U_0 = 12\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, $R_2 = 4\\text{ k}\\Omega$ ?", en: "Current $I$ (mA) for $U_0=12\\text{ V}, R_1=2\\text{ k}\\Omega, R_2=4\\text{ k}\\Omega$?" }, answers: ["2"], hint: { fr: "$12 / 6 = 2\\text{ mA}$.", en: "$2\\text{ mA}$." }, solution: { fr: "$2\\text{ mA}$.", en: "$2\\text{ mA}$." } },
        { question: { fr: "Une thermistance CTP (Positive) voit sa résistance augmenter quand $T$ augmente : vrai (1) ou faux (0) ?", en: "Does a PTC thermistor's resistance increase with $T$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Positif $\\implies R$ augmente avec $T$.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Si $U_0 = 5\\text{ V}$, $R_1 = 1\\text{ k}\\Omega$ et $U_2 = 4\\text{ V}$, calculer $R_2$ (en $\\text{k}\\Omega$).", en: "If $U_0=5\\text{ V}, R_1=1\\text{ k}\\Omega, U_2=4\\text{ V}$, find $R_2$ ($\\text{k}\\Omega$)." }, answers: ["4"], hint: { fr: "$U_1 = 1\\text{ V}$, $R_2 / R_1 = U_2 / U_1 = 4$.", en: "$4\\text{ k}\\Omega$." }, solution: { fr: "$4\\text{ k}\\Omega$.", en: "$4\\text{ k}\\Omega$." } }
      ]
    }
  },

  // 2. 1ère Spé — Statique des fluides (séparé de Champs gravitationnel & électrostatique)
  {
    yearId: "premiere",
    themeId: "1ere-pc-meca-ondes",
    chapter: {
      id: "1ere-pc-fluides-stat",
      title: { fr: "Statique des fluides : pression, Mariotte et hydrostatique", en: "Fluid Statics: Pressure, Boyle-Mariotte & Hydrostatics" },
      subtitle: { fr: "Force pressante $F = PS$, loi de Boyle-Mariotte ($PV = \\text{cte}$) et loi fondamentale $P(h) = P_0 + \\rho g h$", en: "Pressure force $F = PS$, Boyle-Mariotte law & hydrostatic law $P(h) = P_0 + \\rho gh$" },
      diagram: "archimede",
      sections: [
        {
          title: { fr: "1. Pression, loi de Boyle-Mariotte et loi fondamentale de la statique des fluides", en: "1. Pressure, Boyle-Mariotte Law & Hydrostatic Equilibrium" },
          content: {
            fr: "**Force pressante et pression :**\nUn fluide exerce sur une paroi plane de surface $S$ une force pressante perpendiculaire à la paroi de norme $F = P \\cdot S$ ($P$ en pascals $\\text{Pa}$, $1\\text{ bar} = 10^5\\text{ Pa} = 1000\\text{ hPa}$).\n\n**Loi de Boyle-Mariotte (gaz à température $T$ constante) :**\n$$P_1 V_1 = P_2 V_2 = \\text{cte}.$$\n\n**Loi fondamentale de la statique des fluides (fluide incompressible de masse volumique $\\rho$ au repos) :**\n$$P_B - P_A = \\rho \\cdot g \\cdot (z_A - z_B) \\quad \\Longleftrightarrow \\quad P(h) = P_0 + \\rho g h$$\noù $h$ est la profondeur sous la surface libre (dans l'eau, $\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$, la pression augmente d'environ **$1\\text{ bar}$ tous les $10\\text{ m}$** de profondeur).",
            en: "**Fluid statics:** Force $F = PS$ ($1\\text{ bar} = 10^5\\text{ Pa}$); Boyle-Mariotte at constant $T$: $P_1 V_1 = P_2 V_2$; hydrostatic pressure $P(h) = P_0 + \\rho g h$."
          },
          tip: { fr: "En plongée sous-marine, n'oublie JAMAIS la pression atmosphérique $P_0 = 1\\text{ bar}$ en surface : à $20\\text{ m}$ de profondeur, la pression totale vaut $1 + 2 = 3\\text{ bar}$ (et non $2\\text{ bar}$) !", en: "Never forget atmospheric pressure $P_0 = 1\\text{ bar}$ at the surface: at $20\\text{ m}$ depth, total pressure is $3\\text{ bar}$!" },
          formula: "$$F = P \\cdot S \\quad ; \\quad P_1 V_1 = P_2 V_2 \\quad ; \\quad P(h) = P_0 + \\rho g h$$",
          example: {
            problem: { fr: "Un plongeur descend à $h = 30\\text{ m}$ dans l'eau ($\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$, $g = 10\\text{ m}\\cdot\\text{s}^{-2}$, $P_0 = 1{,}0\\text{ bar}$). Calculer la pression totale $P$ en bars.", en: "A diver reaches $h = 30\\text{ m}$ in water ($\\rho = 1000, g = 10, P_0 = 1.0\\text{ bar}$). Find total pressure in bars." },
            steps: [
              { title: { fr: "Appliquer la loi de l'hydrostatique", en: "Apply the hydrostatic law" }, detail: { fr: "$\\Delta P = \\rho g h = 1000 \\times 10 \\times 30 = 3{,}0 \\times 10^5\\text{ Pa} = 3{,}0\\text{ bar}$, donc $P = 1{,}0 + 3{,}0 = 4{,}0\\text{ bar}$.", en: "$P = 1.0 + 3.0 = 4.0\\text{ bar}$." } }
            ],
            conclusion: { fr: "La pression à $30\\text{ m}$ vaut $4{,}0\\text{ bar}$.", en: "$P = 4.0\\text{ bar}$." }
          },
          exercises: [
            { question: { fr: "Force pressante $F = P S$ (en $\\text{N}$) exercée par $P = 10^5\\text{ Pa}$ sur $S = 0{,}02\\text{ m}^2$ ?", en: "Pressure force $F = PS$ (N) for $P = 10^5\\text{ Pa}, S = 0.02\\text{ m}^2$?" }, answers: ["2000"], hint: { fr: "$10^5 \\times 0{,}02$.", en: "$2000\\text{ N}$." }, solution: { fr: "$2000\\text{ N}$.", en: "$2000\\text{ N}$." } },
            { question: { fr: "Boyle-Mariotte : un gaz passe de $V_1 = 4\\text{ L}$ à $P_1 = 1{,}5\\text{ bar}$ vers $V_2 = 2\\text{ L}$ (à $T$ cte). Calculer $P_2$ (en bars).", en: "Boyle-Mariotte: $V_1=4\\text{ L}, P_1=1.5\\text{ bar} \\to V_2=2\\text{ L}$. Find $P_2$ (bar)." }, answers: ["3", "3.0"], hint: { fr: "$1{,}5 \\times 4 / 2$.", en: "$3\\text{ bar}$." }, solution: { fr: "$3\\text{ bar}$.", en: "$3\\text{ bar}$." } },
            { question: { fr: "Pression totale $P$ (en bars) à $h = 20\\text{ m}$ sous l'eau ($\\rho = 1000, g = 10, P_0 = 1\\text{ bar}$) ?", en: "Total pressure (bar) at $20\\text{ m}$ depth ($\\rho=1000, g=10, P_0=1\\text{ bar}$)?" }, answers: ["3"], hint: { fr: "$1 + 2 = 3\\text{ bar}$.", en: "$3\\text{ bar}$." }, solution: { fr: "$3\\text{ bar}$.", en: "$3\\text{ bar}$." } },
            { question: { fr: "Surpression hydrostatique $\\Delta P = \\rho g h$ (en $\\text{Pa}$) sous $h = 0{,}5\\text{ m}$ d'eau ($\\rho = 1000, g = 10$) ?", en: "Hydrostatic gauge pressure (Pa) at $h = 0.5\\text{ m}$ in water ($\\rho=1000, g=10$)?" }, answers: ["5000"], hint: { fr: "$1000 \\times 10 \\times 0{,}5$.", en: "$5000\\text{ Pa}$." }, solution: { fr: "$5000\\text{ Pa}$.", en: "$5000\\text{ Pa}$." } },
            { question: { fr: "Convertir $2{,}5\\text{ bar}$ en $\\text{hPa}$ ($1\\text{ bar} = 1000\\text{ hPa}$).", en: "Convert $2.5\\text{ bar}$ to $\\text{hPa}$." }, answers: ["2500"], hint: { fr: "$2{,}5 \\times 1000$.", en: "$2500\\text{ hPa}$." }, solution: { fr: "$2500\\text{ hPa}$.", en: "$2500\\text{ hPa}$." } },
            { question: { fr: "Une bulle de $V_1 = 2\\text{ cm}^3$ à $30\\text{ m}$ ($P_1 = 4\\text{ bar}$) remonte en surface ($P_2 = 1\\text{ bar}$, $T$ cte). Volume final $V_2$ (en $\\text{cm}^3$) ?", en: "A $2\\text{ cm}^3$ bubble at $4\\text{ bar}$ rises to $1\\text{ bar}$ (constant $T$). Final volume ($\\text{cm}^3$)?" }, answers: ["8"], hint: { fr: "$4 \\times 2 / 1$.", en: "$8\\text{ cm}^3$." }, solution: { fr: "$8\\text{ cm}^3$.", en: "$8\\text{ cm}^3$." } },
            { question: { fr: "Pression $P = F/S$ (en $\\text{Pa}$) pour $F = 500\\text{ N}$ sur $S = 0{,}25\\text{ m}^2$ ?", en: "Pressure $F/S$ (Pa) for $F=500\\text{ N}, S=0.25\\text{ m}^2$?" }, answers: ["2000"], hint: { fr: "$500 / 0{,}25$.", en: "$2000\\text{ Pa}$." }, solution: { fr: "$2000\\text{ Pa}$.", en: "$2000\\text{ Pa}$." } },
            { question: { fr: "À quelle profondeur $h$ (en $\\text{m}$) dans l'eau ($\\rho = 1000, g = 10, P_0 = 1\\text{ bar}$) atteint-on $P = 6\\text{ bar}$ ?", en: "At what depth $h$ (m) in water is total pressure $6\\text{ bar}$?" }, answers: ["50"], hint: { fr: "$\\Delta P = 5\\text{ bar} \\implies 50\\text{ m}$.", en: "$50\\text{ m}$." }, solution: { fr: "$50\\text{ m}$.", en: "$50\\text{ m}$." } },
            { question: { fr: "Dans un fluide au repos, deux points situés à la même altitude $z$ ont la même pression : vrai (1) ou faux (0) ?", en: "In a static fluid, two points at equal depth have equal pressure: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Isobares horizontales.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
            { question: { fr: "Surpression $\\rho g h$ (en $\\text{Pa}$) dans de l'huile ($\\rho = 800, g = 10$) à $h = 2\\text{ m}$ ?", en: "Gauge pressure (Pa) in oil ($\\rho=800, g=10$) at $h=2\\text{ m}$?" }, answers: ["16000"], hint: { fr: "$800 \\times 10 \\times 2$.", en: "$16\\,000\\text{ Pa}$." }, solution: { fr: "$16\\,000\\text{ Pa}$.", en: "$16\\,000\\text{ Pa}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pression totale (en bars) à $h = 40\\text{ m}$ sous l'eau ($\\rho=1000, g=10, P_0=1\\text{ bar}$) ?", en: "Total pressure (bar) at $40\\text{ m}$ depth?" }, answers: ["5"], hint: { fr: "$1 + 4 = 5\\text{ bar}$.", en: "$5\\text{ bar}$." }, solution: { fr: "$5\\text{ bar}$.", en: "$5\\text{ bar}$." } },
        { question: { fr: "Boyle-Mariotte : $P_1 = 2\\text{ bar}, V_1 = 6\\text{ L}, P_2 = 3\\text{ bar}$. Trouver $V_2$ (en $\\text{L}$).", en: "Boyle-Mariotte: $P_1=2, V_1=6, P_2=3$. Find $V_2$ (L)." }, answers: ["4"], hint: { fr: "$12 / 3$.", en: "$4\\text{ L}$." }, solution: { fr: "$4\\text{ L}$.", en: "$4\\text{ L}$." } },
        { question: { fr: "Force pressante (en $\\text{N}$) de $P = 2 \\times 10^5\\text{ Pa}$ sur $S = 0{,}05\\text{ m}^2$ ?", en: "Force (N) of $2\\times 10^5\\text{ Pa}$ on $0.05\\text{ m}^2$?" }, answers: ["10000"], hint: { fr: "$10\\,000\\text{ N}$.", en: "$10\\,000\\text{ N}$." }, solution: { fr: "$10\\,000\\text{ N}$.", en: "$10\\,000\\text{ N}$." } },
        { question: { fr: "Si la profondeur $h$ double dans l'eau, la surpression $\\rho g h$ est multipliée par combien ?", en: "Doubling depth multiplies gauge pressure by what factor?" }, answers: ["2"], hint: { fr: "Proportionnel à $h$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "La loi de Boyle-Mariotte $PV = \\text{cte}$ suppose la température constante : vrai (1) ou faux (0) ?", en: "Does Boyle-Mariotte assume constant temperature: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Transformation isotherme.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 3. 1ère Spé — Modèle du photon et spectres atomiques (séparé de Puissance électrique)
  {
    yearId: "premiere",
    themeId: "1ere-pc-meca-ondes",
    chapter: {
      id: "1ere-pc-photon",
      title: { fr: "Modèle du photon ($E = h\\nu$) et spectres atomiques", en: "Photon Model ($E = h\\nu$) & Atomic Line Spectra" },
      subtitle: { fr: "Quantification de l'énergie atomique, relation $E = h\\nu = hc/\\lambda$, absorption et émission de raies", en: "Quantized atomic levels, photon energy $E = h\\nu = hc/\\lambda$, absorption & emission lines" },
      diagram: "photoelectrique",
      sections: [
        {
          title: { fr: "1. Dualité onde-particule, photon et transitions entre niveaux d'énergie", en: "1. Photon Energy & Quantized Atomic Transitions" },
          content: {
            fr: "**Modèle particulaire de la lumière (photon) :**\nLa lumière transporte son énergie par quanta sans masse appelés **photons**, chacun portant l'énergie :\n$$E = h\\nu = \\frac{h c}{\\lambda} \\qquad (h = 6{,}63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}, \\quad 1\\text{ eV} = 1{,}60 \\times 10^{-19}\\text{ J}).$$\n\n**Quantification des niveaux d'énergie de l'atome :**\nUn atome ne peut posséder que certaines énergies discrètes $E_1 < E_2 < \\dots < 0$ (état fondamental $E_1$, états excités, état ionisé $E = 0$). Lors d'une transition entre deux niveaux $E_p > E_n$ :\n$$|\\Delta E| = E_p - E_n = h\\nu = \\frac{hc}{\\lambda}.$$\n- Transition **vers le haut** ($E_n \\to E_p$) : **absorption** d'un photon (raie noire).\n- Transition **vers le bas** ($E_p \\to E_n$) : **émission** d'un photon (raie colorée).",
            en: "**Photon model:** $E = h\\nu = hc/\\lambda$. **Atomic transitions:** $|\\Delta E| = E_p - E_n = h\\nu$ (upward = absorption, downward = emission)."
          },
          tip: { fr: "Retiens $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ : tu obtiens immédiatement $\\lambda(\\text{nm}) = \\frac{1240}{\\Delta E(\\text{eV})}$ sans aucune erreur de puissance de $10$ !", en: "Use $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ so $\\lambda(\\text{nm}) = 1240 / \\Delta E(\\text{eV})$ instantly!" },
          formula: "$$E = h\\nu = \\frac{hc}{\\lambda} \\quad ; \\quad |\\Delta E| = E_p - E_n = h\\nu \\quad ; \\quad hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$$",
          example: {
            problem: { fr: "Un atome d'hydrogène passe de $E_3 = -1{,}51\\text{ eV}$ à $E_2 = -3{,}40\\text{ eV}$. Calculer l'énergie du photon émis (en $\\text{eV}$) et sa longueur d'onde (avec $hc = 1240\\text{ eV}\\cdot\\text{nm}$, arrondie à l'entier).", en: "Hydrogen transitions from $-1.51\\text{ eV}$ to $-3.40\\text{ eV}$. Find emitted photon energy (eV) and wavelength (nm)." },
            steps: [
              { title: { fr: "Calculer $\\Delta E$ et $\\lambda$", en: "Compute $\\Delta E$ and $\\lambda$" }, detail: { fr: "$\\Delta E = -1{,}51 - (-3{,}40) = 1{,}89\\text{ eV}$, d'où $\\lambda = \\frac{1240}{1{,}89} \\approx 656\\text{ nm}$ (raie rouge $\\text{H}_\\alpha$).", en: "$\\Delta E = 1.89\\text{ eV} \\implies \\lambda \\approx 656\\text{ nm}$." } }
            ],
            conclusion: { fr: "Un photon rouge de $1{,}89\\text{ eV}$ ($\\lambda \\approx 656\\text{ nm}$) est émis.", en: "A $1.89\\text{ eV}$ red photon ($656\\text{ nm}$) is emitted." }
          },
          exercises: [
            { question: { fr: "Avec $hc = 1240\\text{ eV}\\cdot\\text{nm}$, énergie (en $\\text{eV}$) d'un photon de $\\lambda = 620\\text{ nm}$ ?", en: "Energy (eV) of a $620\\text{ nm}$ photon ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)?" }, answers: ["2", "2.0"], hint: { fr: "$1240 / 620$.", en: "$2\\text{ eV}$." }, solution: { fr: "$2{,}0\\text{ eV}$.", en: "$2.0\\text{ eV}$." } },
            { question: { fr: "Avec $hc = 1240\\text{ eV}\\cdot\\text{nm}$, longueur d'onde (en $\\text{nm}$) d'un photon de $E = 2{,}5\\text{ eV}$ ?", en: "Wavelength (nm) of a $2.5\\text{ eV}$ photon?" }, answers: ["496"], hint: { fr: "$1240 / 2{,}5$.", en: "$496\\text{ nm}$." }, solution: { fr: "$496\\text{ nm}$.", en: "$496\\text{ nm}$." } },
            { question: { fr: "Transition de $E_2 = -3{,}40\\text{ eV}$ à $E_1 = -13{,}60\\text{ eV}$ : énergie du photon émis (en $\\text{eV}$) ?", en: "Transition from $-3.40\\text{ eV}$ to $-13.60\\text{ eV}$: photon energy (eV)?" }, answers: ["10.2", "10,2"], hint: { fr: "$13{,}60 - 3{,}40$.", en: "$10.2\\text{ eV}$." }, solution: { fr: "$10{,}2\\text{ eV}$.", en: "$10.2\\text{ eV}$." } },
            { question: { fr: "Énergie d'ionisation de l'atome d'hydrogène dans son état fondamental $E_1 = -13{,}6\\text{ eV}$ (en $\\text{eV}$) ?", en: "Ionization energy (eV) of ground-state hydrogen ($E_1 = -13.6\\text{ eV}$)?" }, answers: ["13.6", "13,6"], hint: { fr: "$0 - (-13{,}6)$.", en: "$13.6\\text{ eV}$." }, solution: { fr: "$13{,}6\\text{ eV}$.", en: "$13.6\\text{ eV}$." } },
            { question: { fr: "Un photon de $\\lambda = 400\\text{ nm}$ (violet) est-il plus énergétique (1) ou moins énergétique (0) qu'un photon rouge ($\\lambda = 700\\text{ nm}$) ?", en: "Is a $400\\text{ nm}$ violet photon more energetic (1) or less energetic (0) than a $700\\text{ nm}$ red photon?" }, answers: ["1"], hint: { fr: "$E = hc / \\lambda$ décroît avec $\\lambda$.", en: "More energetic (1)." }, solution: { fr: "$1$ (plus énergétique).", en: "$1$." } },
            { question: { fr: "Transition d'un niveau bas vers un niveau plus élevé : absorption (1) ou émission (0) ?", en: "Upward energy transition: absorption (1) or emission (0)?" }, answers: ["1"], hint: { fr: "Absorption.", en: "Absorption (1)." }, solution: { fr: "$1$ (absorption).", en: "$1$." } },
            { question: { fr: "Énergie (en $\\text{eV}$) d'un photon de $\\lambda = 310\\text{ nm}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$) ?", en: "Energy (eV) of a $310\\text{ nm}$ photon?" }, answers: ["4", "4.0"], hint: { fr: "$1240 / 310$.", en: "$4\\text{ eV}$." }, solution: { fr: "$4\\text{ eV}$.", en: "$4\\text{ eV}$." } },
            { question: { fr: "Convertir $5\\text{ eV}$ en $10^{-19}\\text{ J}$ ($1\\text{ eV} = 1{,}6 \\times 10^{-19}\\text{ J}$).", en: "Convert $5\\text{ eV}$ into units of $10^{-19}\\text{ J}$." }, answers: ["8", "8.0"], hint: { fr: "$5 \\times 1{,}6$.", en: "$8$." }, solution: { fr: "$8{,}0 \\times 10^{-19}\\text{ J}$.", en: "$8.0 \\times 10^{-19}\\text{ J}$." } },
            { question: { fr: "Si la fréquence $\\nu$ d'une radiation est multipliée par $3$, par quel facteur l'énergie d'un photon est-elle multipliée ?", en: "Tripling frequency multiplies photon energy by what factor?" }, answers: ["3"], hint: { fr: "$E = h\\nu$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Un atome possédant $3$ niveaux d'énergie distincts ($E_1, E_2, E_3$) peut produire au maximum combien de raies spectrales différentes ?", en: "An atom with 3 distinct energy levels can emit at most how many distinct spectral lines?" }, answers: ["3"], hint: { fr: "$\\binom{3}{2} = 3$ transitions ($3\\to 2, 3\\to 1, 2\\to 1$).", en: "$3$." }, solution: { fr: "$3$ raies.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Énergie (en $\\text{eV}$) d'un photon de $\\lambda = 248\\text{ nm}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$) ?", en: "Energy (eV) of a $248\\text{ nm}$ photon?" }, answers: ["5"], hint: { fr: "$1240 / 248$.", en: "$5\\text{ eV}$." }, solution: { fr: "$5\\text{ eV}$.", en: "$5\\text{ eV}$." } },
        { question: { fr: "Longueur d'onde (en $\\text{nm}$) pour $\\Delta E = 2{,}0\\text{ eV}$ ?", en: "Wavelength (nm) for $\\Delta E = 2.0\\text{ eV}$?" }, answers: ["620"], hint: { fr: "$1240 / 2$.", en: "$620\\text{ nm}$." }, solution: { fr: "$620\\text{ nm}$.", en: "$620\\text{ nm}$." } },
        { question: { fr: "Transition de $-1{,}5\\text{ eV}$ vers $-3{,}5\\text{ eV}$ : énergie émise (en $\\text{eV}$) ?", en: "Transition from $-1.5\\text{ eV}$ to $-3.5\\text{ eV}$: emitted energy (eV)?" }, answers: ["2", "2.0"], hint: { fr: "$3{,}5 - 1{,}5$.", en: "$2\\text{ eV}$." }, solution: { fr: "$2\\text{ eV}$.", en: "$2\\text{ eV}$." } },
        { question: { fr: "Nombre maximal de raies pour un atome à $4$ niveaux d'énergie ?", en: "Max spectral lines for a 4-level atom?" }, answers: ["6"], hint: { fr: "$\\binom{4}{2} = 6$.", en: "$6$." }, solution: { fr: "$6$ raies.", en: "$6$." } },
        { question: { fr: "Un photon a-t-il une masse nulle (1) ou non nulle (0) ?", en: "Does a photon have zero mass (1) or nonzero mass (0)?" }, answers: ["1"], hint: { fr: "Masse nulle.", en: "Zero mass (1)." }, solution: { fr: "$1$ (masse nulle).", en: "$1$." } }
      ]
    }
  },

  // 4. Terminale Spé — Électrolyse et loi de Faraday (séparé de Piles & Titrages)
  {
    yearId: "terminale",
    themeId: "term-pc-chimie",
    chapter: {
      id: "term-pc-electrolyse",
      title: { fr: "Transformations forcées : électrolyse et loi de Faraday", en: "Forced Reactions: Electrolysis & Faraday's Law" },
      subtitle: { fr: "Sens forcé opposé au sens spontané, anode ($+$)/cathode ($-$), accumulateurs et bilan $Q = I\\Delta t = n(e^-)F$", en: "Forced redox reactions, anode ($+$)/cathode ($-$), rechargeable batteries & Faraday's law" },
      diagram: "pile-daniell",
      sections: [
        {
          title: { fr: "1. Électrolyse, polarité des électrodes et bilan quantitatif de Faraday", en: "1. Electrolysis, Electrode Polarities & Faraday's Law" },
          content: {
            fr: "**Transformation forcée (électrolyse) :**\nUn générateur de tension continue impose un courant dans le sens opposé à l'évolution spontanée du système chimique ($Q_r$ s'éloigne de la constante d'équilibre $K$).\n- **Anode** (reliée au pôle **$+$** du générateur) : siège de l'**oxydation**.\n- **Cathode** (reliée au pôle **$-$** du générateur) : siège de la **réduction**.\n\n**Bilan de matière (loi de Faraday) :**\nSous un courant constant $I$ pendant une durée $\\Delta t$, la charge électrique transférée vaut :\n$$Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\qquad \\text{avec } F = \\mathcal{N}_A \\cdot e \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}.$$\n*Applications :* recharge d'un accumulateur (batterie Li-ion), production de $\\text{H}_2$ vert, purification des métaux ($\\text{Cu}, \\text{Al}$).",
            en: "**Electrolysis:** External power supply drives a non-spontaneous redox reaction ($Q_r$ moves away from $K$). Oxidation at the $+$ anode, reduction at the $-$ cathode. **Faraday's law:** $Q = I\\Delta t = n(e^-) F$ ($F \\approx 96\\,500\\text{ C/mol}$)."
          },
          tip: { fr: "Dans une pile comme dans un électrolyseur : **Anode = Oxydation** et **Cathode = Réduction** ! Seules les bornes $+$ et $-$ s'inversent lors du passage en mode recharge (électrolyse).", en: "**Anode = Oxidation** and **Cathode = Reduction** ALWAYS; only the $+$ and $-$ labels flip between discharge and recharge!" },
          formula: "$$Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\quad ; \\quad F \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$$",
          example: {
            problem: { fr: "On électrolyse $\\text{Cu}^{2+}$ pendant $\\Delta t = 1930\\text{ s}$ sous $I = 2{,}0\\text{ A}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$). Calculer $n(\\text{Cu})$ déposé à la cathode ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$).", en: "Electrolysis of $\\text{Cu}^{2+}$ for $1930\\text{ s}$ at $2.0\\text{ A}$: find $n(\\text{Cu})$ deposited." },
            steps: [
              { title: { fr: "Calculer $n(e^-)$ puis $n(\\text{Cu})$", en: "Compute $n(e^-)$ then $n(\\text{Cu})$" }, detail: { fr: "$n(e^-) = \\frac{2{,}0 \\times 1930}{96\\,500} = 0{,}040\\text{ mol}$, donc $n(\\text{Cu}) = \\frac{0{,}040}{2} = 0{,}020\\text{ mol}$.", en: "$n(e^-) = 0.040\\text{ mol} \\implies n(\\text{Cu}) = 0.020\\text{ mol}$." } }
            ],
            conclusion: { fr: "Il se dépose $0{,}020\\text{ mol}$ de cuivre à la cathode.", en: "$0.020\\text{ mol}$ of copper deposits." }
          },
          exercises: [
            { question: { fr: "Charge $Q = I\\Delta t$ (en $\\text{C}$) pour $I = 4\\text{ A}$ pendant $\\Delta t = 250\\text{ s}$ ?", en: "Charge $Q$ (C) for $I=4\\text{ A}, \\Delta t=250\\text{ s}$?" }, answers: ["1000"], hint: { fr: "$4 \\times 250$.", en: "$1000\\text{ C}$." }, solution: { fr: "$1000\\text{ C}$.", en: "$1000\\text{ C}$." } },
            { question: { fr: "Quantité d'électrons $n(e^-) = Q/F$ (en $\\text{mol}$) pour $Q = 9650\\text{ C}$ ($F = 96\\,500$) ?", en: "Moles of electrons for $Q = 9650\\text{ C}$ ($F=96500$)?" }, answers: ["0.1", "0,1"], hint: { fr: "$9650 / 96500$.", en: "$0.1\\text{ mol}$." }, solution: { fr: "$0{,}1\\text{ mol}$.", en: "$0.1\\text{ mol}$." } },
            { question: { fr: "Pour $\\text{Ag}^+ + e^- \\to \\text{Ag}$, si $n(e^-) = 0{,}08\\text{ mol}$, calculer $n(\\text{Ag})$ (en $\\text{mol}$).", en: "For $\\text{Ag}^+ + e^- \\to \\text{Ag}$ with $n(e^-) = 0.08\\text{ mol}$, find $n(\\text{Ag})$." }, answers: ["0.08", "0,08"], hint: { fr: "Stoechiométrie 1:1.", en: "$0.08\\text{ mol}$." }, solution: { fr: "$0{,}08\\text{ mol}$.", en: "$0.08\\text{ mol}$." } },
            { question: { fr: "Pour $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$, si $n(e^-) = 0{,}9\\text{ mol}$, calculer $n(\\text{Al})$ (en $\\text{mol}$).", en: "For $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$ with $n(e^-)=0.9\\text{ mol}$, find $n(\\text{Al})$." }, answers: ["0.3", "0,3"], hint: { fr: "$0{,}9 / 3$.", en: "$0.3\\text{ mol}$." }, solution: { fr: "$0{,}3\\text{ mol}$.", en: "$0.3\\text{ mol}$." } },
            { question: { fr: "Pour $2\\text{H}^+ + 2e^- \\to \\text{H}_2$, si $n(e^-) = 0{,}5\\text{ mol}$, calculer $n(\\text{H}_2)$ (en $\\text{mol}$).", en: "For $2\\text{H}^+ + 2e^- \\to \\text{H}_2$ with $n(e^-)=0.5\\text{ mol}$, find $n(\\text{H}_2)$." }, answers: ["0.25", "0,25", "1/4"], hint: { fr: "$0{,}5 / 2$.", en: "$0.25\\text{ mol}$." }, solution: { fr: "$0{,}25\\text{ mol}$.", en: "$0.25\\text{ mol}$." } },
            { question: { fr: "Durée $\\Delta t$ (en $\\text{s}$) pour transférer $n(e^-) = 0{,}1\\text{ mol}$ sous $I = 5\\text{ A}$ ($F = 96\\,500$) ?", en: "Time (s) for $0.1\\text{ mol}$ electrons at $5\\text{ A}$?" }, answers: ["1930"], hint: { fr: "$9650 / 5$.", en: "$1930\\text{ s}$." }, solution: { fr: "$1930\\text{ s}$.", en: "$1930\\text{ s}$." } },
            { question: { fr: "Dans un électrolyseur, l'anode est reliée au pôle positif $+$ (1) ou négatif $-$ (0) du générateur ?", en: "In an electrolyzer, is the anode connected to $+$ (1) or $-$ (0)?" }, answers: ["1"], hint: { fr: "Pôle $+$.", en: "$+$ (1)." }, solution: { fr: "$1$ (pôle $+$).", en: "$1$." } },
            { question: { fr: "Dans un électrolyseur, la réduction a lieu à la cathode (1) ou à l'anode (0) ?", en: "Does reduction happen at the cathode (1) or anode (0)?" }, answers: ["1"], hint: { fr: "Cathode = Réduction.", en: "Cathode (1)." }, solution: { fr: "$1$ (cathode).", en: "$1$." } },
            { question: { fr: "Lors de la recharge d'une batterie, le système fonctionne en électrolyseur (1) ou en pile (0) ?", en: "When recharging a battery, does it act as an electrolyzer (1) or galvanic cell (0)?" }, answers: ["1"], hint: { fr: "Transformation forcée = électrolyseur.", en: "Electrolyzer (1)." }, solution: { fr: "$1$ (électrolyseur).", en: "$1$." } },
            { question: { fr: "Pour $2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$, si $n(e^-) = 0{,}8\\text{ mol}$, calculer $n(\\text{O}_2)$ (en $\\text{mol}$).", en: "For $2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$ with $n(e^-)=0.8$, find $n(\\text{O}_2)$." }, answers: ["0.2", "0,2"], hint: { fr: "$0{,}8 / 4$.", en: "$0.2\\text{ mol}$." }, solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2\\text{ mol}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Quantité $n(e^-)$ (en $\\text{mol}$) pour $I = 10\\text{ A}$ pendant $\\Delta t = 965\\text{ s}$ ($F = 96\\,500$) ?", en: "Moles of electrons for $10\\text{ A}$ over $965\\text{ s}$?" }, answers: ["0.1", "0,1"], hint: { fr: "$9650 / 96500$.", en: "$0.1\\text{ mol}$." }, solution: { fr: "$0{,}1\\text{ mol}$.", en: "$0.1\\text{ mol}$." } },
        { question: { fr: "Quantité $n(\\text{Cu})$ (en $\\text{mol}$) formée par $n(e^-) = 0{,}1\\text{ mol}$ ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$) ?", en: "Moles of $\\text{Cu}$ formed from $0.1\\text{ mol}$ electrons?" }, answers: ["0.05", "0,05"], hint: { fr: "$0{,}1 / 2$.", en: "$0.05\\text{ mol}$." }, solution: { fr: "$0{,}05\\text{ mol}$.", en: "$0.05\\text{ mol}$." } },
        { question: { fr: "En électrolyse de l'eau, le volume de $\\text{H}_2$ produit vaut combien de fois celui de $\\text{O}_2$ ?", en: "In water electrolysis, the volume of $\\text{H}_2$ is how many times that of $\\text{O}_2$?" }, answers: ["2"], hint: { fr: "$2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$.", en: "$2$." }, solution: { fr: "$2$ fois.", en: "$2$." } },
        { question: { fr: "En électrolyse, le quotient de réaction $Q_r$ s'éloigne de $K$ : vrai (1) ou faux (0) ?", en: "In electrolysis, does $Q_r$ move away from $K$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Sens inverse du sens spontané.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Intensité $I$ (en $\\text{A}$) pour transférer $Q = 1800\\text{ C}$ en $\\Delta t = 600\\text{ s}$ ?", en: "Current (A) for $Q = 1800\\text{ C}$ in $600\\text{ s}$?" }, answers: ["3"], hint: { fr: "$1800 / 600$.", en: "$3\\text{ A}$." }, solution: { fr: "$3\\text{ A}$.", en: "$3\\text{ A}$." } }
      ]
    }
  },

  // 5. Terminale Spé — Stratégies en synthèse organique (séparé d'Effet photoélectrique)
  {
    yearId: "terminale",
    themeId: "term-pc-chimie",
    chapter: {
      id: "term-pc-synthese-orga",
      title: { fr: "Stratégies en synthèse organique", en: "Strategies in Organic Synthesis" },
      subtitle: { fr: "Optimisation de vitesse et rendement, montage à reflux, Dean-Stark, polymères, protection de fonction et chimie verte", en: "Rate & yield optimization, reflux, Dean-Stark, polymers, protecting groups & green chemistry" },
      diagram: "vsepr",
      sections: [
        {
          title: { fr: "1. Optimisation d'une synthèse multi-étapes, protection de groupe et polymères", en: "1. Multi-Step Synthesis Optimization, Protecting Groups & Polymers" },
          content: {
            fr: "**Optimiser une synthèse organique :**\n- **Accélérer la réaction** : chauffage à reflux (évite les pertes par évaporation), ajout d'un **catalyseur** (abaisse l'énergie d'activation sans modifier le rendement final d'équilibre).\n- **Augmenter le rendement $\\eta = \\frac{n_{\\text{exp}}}{n_{\\max}}$** : introduire un réactif peu coûteux en **excès**, ou **éliminer un produit au fur et à mesure** (montage Dean-Stark pour éliminer l'eau d'une estérification).\n\n**Synthèse multi-étapes et sélectivité :**\n- Le rendement global d'une synthèse en $k$ étapes est le **produit des rendements** : $\\eta_{\\text{global}} = \\eta_1 \\times \\eta_2 \\times \\dots \\times \\eta_k$.\n- **Protection / déprotection** : sur une molécule polyfonctionnelle (ex : synthèse peptidique d'acides aminés), on bloque temporairement une fonction réactive pour garantir la **chimiosélectivité**.\n- **Polymérisation** : formation de macromolécules par polyaddition (alcènes) ou polycondensation (polyesters, polyamides avec élimination d'eau).",
            en: "**Organic synthesis optimization:** Reflux & catalyst speed up reactions; excess reactant or product removal (Dean-Stark) shifts equilibrium to raise yield. Multi-step yield multiplies: $\\eta_{\\text{tot}} = \\prod \\eta_i$. Protecting groups ensure chemoselectivity."
          },
          tip: { fr: "Retiens la différence clé au Bac : un **catalyseur** accélère la réaction (cinétique) mais ne change JAMAIS le rendement maximal d'un équilibre chimique !", en: "A **catalyst** increases reaction rate but NEVER changes the equilibrium yield!" },
          formula: "$$\\eta = \\frac{n_{\\text{exp}}}{n_{\\max}} \\quad ; \\quad \\eta_{\\text{global}} = \\eta_1 \\times \\eta_2 \\times \\dots \\times \\eta_k$$",
          example: {
            problem: { fr: "Une synthèse comporte $2$ étapes de rendements respectifs $\\eta_1 = 80\\%$ et $\\eta_2 = 75\\%$. Calculer le rendement global $\\eta_{\\text{global}}$ en pourcentage.", en: "A 2-step synthesis has yields $80\\%$ and $75\\%$. Find the overall yield (%)." },
            steps: [
              { title: { fr: "Multiplier les rendements", en: "Multiply step yields" }, detail: { fr: "$\\eta_{\\text{global}} = 0{,}80 \\times 0{,}75 = 0{,}60 = 60\\%$.", en: "$0.80 \\times 0.75 = 0.60 = 60\\%$." } }
            ],
            conclusion: { fr: "Le rendement global vaut $60\\%$.", en: "Overall yield is $60\\%$." }
          },
          exercises: [
            { question: { fr: "Rendement global (en $\\%$) d'une synthèse en $2$ étapes de rendements $90\\%$ et $50\\%$ ?", en: "Overall yield (%) of 2 steps with $90\\%$ and $50\\%$ yields?" }, answers: ["45"], hint: { fr: "$0{,}9 \\times 0{,}5 = 0{,}45$.", en: "$45\\%$." }, solution: { fr: "$45\\%$.", en: "$45\\%$." } },
            { question: { fr: "Rendement global (en $\\%$) de $3$ étapes de rendements $80\\%$, $50\\%$ et $50\\%$ ?", en: "Overall yield (%) of 3 steps: $80\\%, 50\\%, 50\\%$?" }, answers: ["20"], hint: { fr: "$0{,}8 \\times 0{,}5 \\times 0{,}5 = 0{,}20$.", en: "$20\\%$." }, solution: { fr: "$20\\%$.", en: "$20\\%$." } },
            { question: { fr: "Si on attend au maximum $n_{\\max} = 0{,}40\\text{ mol}$ et qu'on obtient $n_{\\text{exp}} = 0{,}30\\text{ mol}$, quel est le rendement (en $\\%$) ?", en: "Yield (%) if $n_{\\max} = 0.40\\text{ mol}$ and $n_{\\text{exp}} = 0.30\\text{ mol}$?" }, answers: ["75"], hint: { fr: "$0{,}30 / 0{,}40 = 0{,}75$.", en: "$75\\%$." }, solution: { fr: "$75\\%$.", en: "$75\\%$." } },
            { question: { fr: "Pour une synthèse en $2$ étapes de rendement global $56\\%$ avec $\\eta_1 = 80\\%$, que vaut $\\eta_2$ (en $\\%$) ?", en: "If overall yield is $56\\%$ and $\\eta_1 = 80\\%$, find $\\eta_2$ (%)?" }, answers: ["70"], hint: { fr: "$0{,}56 / 0{,}80 = 0{,}70$.", en: "$70\\%$." }, solution: { fr: "$70\\%$.", en: "$70\\%$." } },
            { question: { fr: "L'ajout d'un catalyseur augmente-t-il le rendement final d'une réaction équilibrée : oui (1) ou non (0) ?", en: "Does adding a catalyst increase equilibrium yield: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Il modifie uniquement la vitesse.", en: "No (0)." }, solution: { fr: "$0$ (non).", en: "$0$." } },
            { question: { fr: "L'élimination de l'eau par un montage Dean-Stark déplace-t-elle l'équilibre d'estérification vers le sens direct : oui (1) ou non (0) ?", en: "Does removing water via Dean-Stark shift esterification forward: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Oui (augmente le rendement).", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
            { question: { fr: "Une réaction de polycondensation (polyester, polyamide) libère-t-elle une petite molécule comme $\\text{H}_2\\text{O}$ : oui (1) ou non (0) ?", en: "Does polycondensation release a small molecule like $\\text{H}_2\\text{O}$: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Oui, contrairement à la polyaddition.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
            { question: { fr: "Un montage à reflux permet de chauffer sans perte de matière par vaporisation : vrai (1) ou faux (0) ?", en: "Does a reflux setup allow heating without solvent loss: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Le réfrigérant condense les vapeurs.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
            { question: { fr: "Combien de dipeptides différents peut-on former à partir de $2$ acides aminés distincts A et B sans protection (AA, BB, AB, BA) ?", en: "How many dipeptides can form from 2 distinct amino acids A and B without protection?" }, answers: ["4"], hint: { fr: "AA, AB, BA, BB.", en: "$4$." }, solution: { fr: "$4$ dipeptides.", en: "$4$." } },
            { question: { fr: "Rendement (en $\\%$) si la masse obtenue est $m_{\\text{exp}} = 18\\text{ g}$ pour une masse théorique maximale $m_{\\max} = 20\\text{ g}$ ?", en: "Yield (%) if $18\\text{ g}$ is obtained out of $20\\text{ g}$ theoretical?" }, answers: ["90"], hint: { fr: "$18 / 20 = 0{,}90$.", en: "$90\\%$." }, solution: { fr: "$90\\%$.", en: "$90\\%$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Rendement global (en $\\%$) de $2$ étapes à $80\\%$ et $80\\%$ ?", en: "Overall yield (%) of two $80\\%$ steps?" }, answers: ["64"], hint: { fr: "$0{,}8 \\times 0{,}8$.", en: "$64\\%$." }, solution: { fr: "$64\\%$.", en: "$64\\%$." } },
        { question: { fr: "Rendement (en $\\%$) pour $n_{\\text{exp}} = 0{,}12\\text{ mol}$ et $n_{\\max} = 0{,}15\\text{ mol}$ ?", en: "Yield (%) for $0.12\\text{ mol}$ out of $0.15\\text{ mol}$?" }, answers: ["80"], hint: { fr: "$12 / 15 = 0{,}80$.", en: "$80\\%$." }, solution: { fr: "$80\\%$.", en: "$80\\%$." } },
        { question: { fr: "Protéger une fonction amine lors d'une synthèse peptidique vise la chimiosélectivité : vrai (1) ou faux (0) ?", en: "Does amine protection in peptide synthesis ensure chemoselectivity: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Introduire un réactif en large excès permet d'augmenter le rendement d'une estérification : vrai (1) ou faux (0) ?", en: "Does using excess reactant raise esterification yield: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Un polymère formé par ouverture de double liaison $\\text{C=C}$ sans perte d'atome résulte d'une polyaddition (1) ou polycondensation (0) ?", en: "Is polymerization of $\\text{C=C}$ with no byproduct polyaddition (1) or polycondensation (0)?" }, answers: ["1"], hint: { fr: "Polyaddition (économie d'atomes $= 100\\%$).", en: "Polyaddition (1)." }, solution: { fr: "$1$ (polyaddition).", en: "$1$." } }
      ]
    }
  },

  // 6. Terminale Spé — Mouvement dans un champ de gravitation et lois de Kepler
  {
    yearId: "terminale",
    themeId: "term-pc-physique",
    chapter: {
      id: "term-pc-kepler",
      title: { fr: "Mouvement dans un champ de gravitation et lois de Kepler", en: "Gravitational Orbits & Kepler's Laws" },
      subtitle: { fr: "Repère de Frenet, mouvement circulaire uniforme d'un satellite, vitesse orbitale $v = \\sqrt{GM/r}$ et les 3 lois de Kepler", en: "Frenet frame, uniform circular satellite orbit, orbital speed $v = \\sqrt{GM/r}$ & Kepler's 3 laws" },
      diagram: "kepler",
      sections: [
        {
          title: { fr: "1. Mouvement circulaire d'un satellite (Frenet) et les trois lois de Kepler", en: "1. Circular Satellite Motion & Kepler's Three Laws" },
          content: {
            fr: "**Satellite en orbite circulaire de rayon $r$ autour d'un astre de masse $M$ :**\nDans le **repère de Frenet** $(\\vec{u}_t, \\vec{u}_n)$, la deuxième loi de Newton appliquée à la force de gravitation $\\vec{F} = G\\frac{Mm}{r^2}\\vec{u}_n$ donne :\n$$a_t = \\frac{dv}{dt} = 0 \\implies v = \\text{cte} \\qquad \\text{et} \\qquad a_n = \\frac{v^2}{r} = \\frac{GM}{r^2} \\implies v = \\sqrt{\\frac{GM}{r}}.$$\nLa période de révolution vaut $T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^3}{GM}}$, ce qui démontre la **3e loi de Kepler** :\n$$\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM} = \\text{cte}.$$\n\n**Les trois lois de Kepler (planètes autour du Soleil) :**\n1. **Loi des orbites** : les trajectoires sont des ellipses dont le Soleil occupe un foyer.\n2. **Loi des aires** : le segment Soleil-planète balaie des aires égales en des durées égales (la planète va plus vite au périhélie qu'à l'aphélie).\n3. **Loi des périodes** : $\\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}$ ($a$ : demi-grand axe).",
            en: "**Circular satellite orbit:** In Frenet frame, $v = \\sqrt{GM/r}$ (uniform circular motion) and $T = 2\\pi\\sqrt{r^3/(GM)}$. **Kepler's 3 laws:** elliptical orbits, equal areas in equal times, and $T^2/a^3 = 4\\pi^2/(GM)$."
          },
          tip: { fr: "La vitesse orbitale $v = \\sqrt{\\frac{GM}{r}}$ et la période $T$ d'un satellite **ne dépendent pas de sa masse $m$** ! Et un satellite **géostationnaire** tourne dans le plan équatorial avec $T = 24\\text{ h}$ ($r \\approx 42\\,200\\text{ km}$).", en: "Orbital speed $v = \\sqrt{GM/r}$ and period $T$ are **independent of the satellite's mass $m$**!" },
          formula: "$$v = \\sqrt{\\frac{GM}{r}} \\quad ; \\quad T = \\frac{2\\pi r}{v} \\quad ; \\quad \\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}$$",
          example: {
            problem: { fr: "Un satellite $S_1$ tourne à rayon $r_1$ avec une période $T_1 = 2\\text{ h}$. Un satellite $S_2$ autour du même astre tourne à rayon $r_2 = 4 r_1$. Quelle est sa période $T_2$ ?", en: "Satellite $S_1$ orbits at $r_1$ with period $T_1 = 2\\text{ h}$. Find period $T_2$ at $r_2 = 4 r_1$." },
            steps: [
              { title: { fr: "Appliquer la 3e loi de Kepler", en: "Apply Kepler's 3rd law" }, detail: { fr: "$\\left(\\frac{T_2}{T_1}\\right)^2 = \\left(\\frac{r_2}{r_1}\\right)^3 = 4^3 = 64 \\implies \\frac{T_2}{T_1} = \\sqrt{64} = 8$, soit $T_2 = 16\\text{ h}$.", en: "$T_2 / T_1 = 4^{3/2} = 8 \\implies T_2 = 16\\text{ h}$." } }
            ],
            conclusion: { fr: "La période de $S_2$ vaut $T_2 = 16\\text{ h}$.", en: "$T_2 = 16\\text{ h}$." }
          },
          exercises: [
            { question: { fr: "Si le rayon orbital $r$ est multiplié par $4$, par quel facteur la période $T$ est-elle multipliée (3e loi de Kepler) ?", en: "Quadrupling orbital radius $r$ multiplies period $T$ by what factor?" }, answers: ["8"], hint: { fr: "$4^{3/2} = 8$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Si le rayon orbital $r$ est multiplié par $4$, par quel facteur la vitesse $v = \\sqrt{GM/r}$ est-elle divisée ?", en: "Quadrupling $r$ divides orbital speed $v$ by what factor?" }, answers: ["2"], hint: { fr: "$\\sqrt{4} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Une planète tourne à $a = 9\\text{ UA}$ autour du Soleil ($T_{\\text{Terre}} = 1\\text{ an}$ à $1\\text{ UA}$). Quelle est sa période $T$ (en années) ?", en: "A planet orbits the Sun at $a = 9\\text{ AU}$. Find its period $T$ (years)." }, answers: ["27"], hint: { fr: "$9^{3/2} = 27\\text{ ans}$.", en: "$27\\text{ years}$." }, solution: { fr: "$27\\text{ ans}$.", en: "$27\\text{ years}$." } },
            { question: { fr: "Accélération normale $a_n = v^2 / r$ (en $\\text{m}\\cdot\\text{s}^{-2}$) pour $v = 8000\\text{ m}\\cdot\\text{s}^{-1}$ et $r = 8 \\times 10^6\\text{ m}$ ?", en: "Centripetal acceleration $v^2/r$ ($\\text{m/s}^2$) for $v=8000\\text{ m/s}, r=8\\times 10^6\\text{ m}$?" }, answers: ["8"], hint: { fr: "$64 \\times 10^6 / (8 \\times 10^6)$.", en: "$8\\text{ m/s}^2$." }, solution: { fr: "$8\\text{ m}\\cdot\\text{s}^{-2}$.", en: "$8\\text{ m/s}^2$." } },
            { question: { fr: "Période approximative (en heures) d'un satellite géostationnaire autour de la Terre ?", en: "Approximate period (hours) of a geostationary satellite?" }, answers: ["24"], hint: { fr: "Rotation de la Terre ($\\approx 24\\text{ h}$).", en: "$24\\text{ h}$." }, solution: { fr: "$24\\text{ h}$.", en: "$24\\text{ h}$." } },
            { question: { fr: "Dans le repère de Frenet, que vaut l'accélération tangentielle $a_t$ d'un satellite en orbite circulaire ?", en: "What is the tangential acceleration $a_t$ of a circular satellite?" }, answers: ["0"], hint: { fr: "Force purement radiale $\\implies a_t = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Si on double la masse $m$ d'un satellite sur la même orbite, par quel facteur sa vitesse $v$ est-elle multipliée ?", en: "Doubling a satellite's mass $m$ at the same radius multiplies $v$ by what factor?" }, answers: ["1"], hint: { fr: "$v$ ne dépend pas de $m$.", en: "$1$ (unchanged)." }, solution: { fr: "$1$ (inchangée).", en: "$1$." } },
            { question: { fr: "D'après la 2e loi de Kepler, une planète va plus vite au périhélie (1) ou à l'aphélie (0) ?", en: "By Kepler's 2nd law, does a planet move faster at perihelion (1) or aphelion (0)?" }, answers: ["1"], hint: { fr: "Plus proche du Soleil = plus rapide.", en: "Perihelion (1)." }, solution: { fr: "$1$ (périhélie).", en: "$1$." } },
            { question: { fr: "Si une planète a pour période $T = 8\\text{ ans}$ autour du Soleil, quel est son demi-grand axe $a$ (en UA) ?", en: "If a planet's period around the Sun is $8\\text{ years}$, find $a$ (AU)." }, answers: ["4"], hint: { fr: "$a^3 = 8^2 = 64 \\implies a = 4\\text{ UA}$.", en: "$4\\text{ AU}$." }, solution: { fr: "$4\\text{ UA}$.", en: "$4\\text{ AU}$." } },
            { question: { fr: "Si $GM = 4 \\times 10^{14}\\text{ SI}$ et $r = 10^7\\text{ m}$, calculer la vitesse circulaire $v = \\sqrt{GM/r}$ (en $\\text{m}\\cdot\\text{s}^{-1}$, valeur arrondie à la centaine) ? Astuce : $\\sqrt{4 \\times 10^7}$... essayons $r = 4 \\times 10^7\\text{ m}$ : que vaut $v = \\sqrt{GM/r}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "If $GM = 4\\times 10^{14}\\text{ SI}$ and $r = 4\\times 10^7\\text{ m}$, compute $v = \\sqrt{GM/r}$ (m/s)." }, answers: ["3162", "3160"], hint: { fr: "$\\sqrt{10^7} \\approx 3162\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$3162\\text{ m/s}$." }, solution: { fr: "$\\approx 3162\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$3162\\text{ m/s}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Une planète tourne à $a = 4\\text{ UA}$ autour du Soleil. Période $T$ (en années) ?", en: "Planet at $4\\text{ AU}$ from the Sun: period (years)?" }, answers: ["8"], hint: { fr: "$4^{3/2} = 8$.", en: "$8\\text{ years}$." }, solution: { fr: "$8\\text{ ans}$.", en: "$8\\text{ years}$." } },
        { question: { fr: "Si $r$ est multiplié par $9$, par quel facteur $v = \\sqrt{GM/r}$ est-elle divisée ?", en: "Multiplying $r$ by $9$ divides orbital speed by what factor?" }, answers: ["3"], hint: { fr: "$\\sqrt{9} = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Si $r$ est multiplié par $9$, par quel facteur $T$ est-elle multipliée ?", en: "Multiplying $r$ by $9$ multiplies period by what factor?" }, answers: ["27"], hint: { fr: "$9^{3/2} = 27$.", en: "$27$." }, solution: { fr: "$27$.", en: "$27$." } },
        { question: { fr: "Un satellite géostationnaire doit se trouver dans le plan équatorial : vrai (1) ou faux (0) ?", en: "Must a geostationary satellite lie in the equatorial plane: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Dans le repère de Frenet, le vecteur accélération d'un satellite en orbite circulaire est centripète (dirigé vers le centre de l'astre) : vrai (1) ou faux (0) ?", en: "Is a circular satellite's acceleration purely centripetal: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 7. Terminale Spé — Lunette astronomique afocale (séparé de Mécanique des fluides & Photon)
  {
    yearId: "terminale",
    themeId: "term-pc-physique",
    chapter: {
      id: "term-pc-lunette",
      title: { fr: "Lunette astronomique afocale", en: "Afocal Astronomical Telescope" },
      subtitle: { fr: "Objectif $L_1$, oculaire $L_2$, condition afocale $F'_1 = F_2$, encombrement $O_1O_2 = f'_1 + f'_2$ et grossissement $G = f'_1/f'_2$", en: "Objective $L_1$, eyepiece $L_2$, afocal condition $F'_1 = F_2$, tube length & angular magnification $G$" },
      diagram: "lunette",
      sections: [
        {
          title: { fr: "1. Modélisation d'une lunette astronomique afocale et grossissement", en: "1. Afocal Telescope Optical Model & Angular Magnification" },
          content: {
            fr: "**Constitution et réglage afocal :**\nUne lunette astronomique est modélisée par deux lentilles minces convergentes de même axe optique : l'**objectif** $L_1$ (grande distance focale $f'_1$) et l'**oculaire** $L_2$ (courte distance focale $f'_2$). Elle est **afocale** lorsque le foyer image $F'_1$ de l'objectif coïncide avec le foyer objet $F_2$ de l'oculaire :\n$$O_1 O_2 = f'_1 + f'_2.$$\nUn objet $AB$ à l'infini (vu sous l'angle $\\theta$) forme une image intermédiaire $A_1 B_1$ dans le plan focal commun, puis une **image définitive à l'infini** (observation sans accommodation de l'œil), vue sous l'angle $\\theta'$.\n\n**Grossissement (dans l'approximation des petits angles) :**\n$$G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2} > 1.$$",
            en: "**Afocal telescope:** Converging objective ($f'_1$) and eyepiece ($f'_2$) with $F'_1 = F_2$ (length $O_1 O_2 = f'_1 + f'_2$). Maps an object at infinity to a final image at infinity with angular magnification $G = \\theta'/\\theta = f'_1/f'_2$."
          },
          tip: { fr: "Pour un grand grossissement $G = f'_1 / f'_2$, il faut une **grande focale d'objectif** $f'_1$ et une **petite focale d'oculaire** $f'_2$ — et l'image finale est toujours **renversée** !", en: "High magnification needs large $f'_1$ and small $f'_2$ — and the final image is always inverted!" },
          formula: "$$O_1 O_2 = f'_1 + f'_2 \\quad ; \\quad G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2}$$",
          example: {
            problem: { fr: "Une lunette afocale a $f'_1 = 100\\text{ cm}$ et $f'_2 = 2{,}5\\text{ cm}$. Calculer son encombrement $O_1 O_2$ et son grossissement $G$.", en: "An afocal telescope has $f'_1 = 100\\text{ cm}, f'_2 = 2.5\\text{ cm}$. Find tube length and magnification $G$." },
            steps: [
              { title: { fr: "Appliquer les deux formules", en: "Apply both formulas" }, detail: { fr: "$O_1 O_2 = 100 + 2{,}5 = 102{,}5\\text{ cm}$ et $G = \\frac{100}{2{,}5} = 40$.", en: "$O_1 O_2 = 102.5\\text{ cm}$ and $G = 40$." } }
            ],
            conclusion: { fr: "$O_1 O_2 = 102{,}5\\text{ cm}$ et $G = 40$.", en: "$O_1 O_2 = 102.5\\text{ cm}$, $G = 40$." }
          },
          exercises: [
            { question: { fr: "Grossissement $G = f'_1/f'_2$ pour $f'_1 = 90\\text{ cm}$ et $f'_2 = 3\\text{ cm}$ ?", en: "Magnification $G$ for $f'_1=90\\text{ cm}, f'_2=3\\text{ cm}$?" }, answers: ["30"], hint: { fr: "$90 / 3$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
            { question: { fr: "Encombrement $O_1 O_2$ (en $\\text{cm}$) pour $f'_1 = 90\\text{ cm}$ et $f'_2 = 3\\text{ cm}$ ?", en: "Length $O_1 O_2$ (cm) for $f'_1=90\\text{ cm}, f'_2=3\\text{ cm}$?" }, answers: ["93"], hint: { fr: "$90 + 3$.", en: "$93\\text{ cm}$." }, solution: { fr: "$93\\text{ cm}$.", en: "$93\\text{ cm}$." } },
            { question: { fr: "Si la Lune a un diamètre apparent $\\theta = 0{,}5^\\circ$ et $G = 40$, quel est l'angle $\\theta'$ (en degrés) ?", en: "Moon $\\theta = 0.5^\\circ$ viewed with $G = 40$: find $\\theta'$ (degrees)." }, answers: ["20"], hint: { fr: "$40 \\times 0{,}5$.", en: "$20^\\circ$." }, solution: { fr: "$20^\\circ$.", en: "$20^\\circ$." } },
            { question: { fr: "Si $G = 25$ et $f'_2 = 4\\text{ cm}$, que vaut $f'_1$ (en $\\text{cm}$) ?", en: "If $G=25$ and $f'_2=4\\text{ cm}$, find $f'_1$ (cm)." }, answers: ["100"], hint: { fr: "$25 \\times 4$.", en: "$100\\text{ cm}$." }, solution: { fr: "$100\\text{ cm}$.", en: "$100\\text{ cm}$." } },
            { question: { fr: "Si $O_1 O_2 = 84\\text{ cm}$ et $f'_1 = 80\\text{ cm}$, que vaut $f'_2$ (en $\\text{cm}$) ?", en: "If $O_1 O_2 = 84\\text{ cm}$ and $f'_1 = 80\\text{ cm}$, find $f'_2$ (cm)." }, answers: ["4"], hint: { fr: "$84 - 80$.", en: "$4\\text{ cm}$." }, solution: { fr: "$4\\text{ cm}$.", en: "$4\\text{ cm}$." } },
            { question: { fr: "Pour la lunette précédente ($f'_1 = 80\\text{ cm}, f'_2 = 4\\text{ cm}$), calculer le grossissement $G$.", en: "Find $G$ for $f'_1=80\\text{ cm}, f'_2=4\\text{ cm}$." }, answers: ["20"], hint: { fr: "$80 / 4$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
            { question: { fr: "Taille $A_1 B_1 = f'_1 \\theta$ (en $\\text{mm}$) de l'image intermédiaire pour $f'_1 = 1000\\text{ mm}$ et $\\theta = 0{,}01\\text{ rad}$ ?", en: "Intermediate image height $f'_1 \\theta$ (mm) for $f'_1=1000\\text{ mm}, \\theta=0.01\\text{ rad}$?" }, answers: ["10"], hint: { fr: "$1000 \\times 0{,}01$.", en: "$10\\text{ mm}$." }, solution: { fr: "$10\\text{ mm}$.", en: "$10\\text{ mm}$." } },
            { question: { fr: "Dans une lunette afocale, le diamètre du cercle oculaire vaut $d = D / G$. Si l'objectif a un diamètre $D = 80\\text{ mm}$ et $G = 20$, calculer $d$ (en $\\text{mm}$).", en: "Exit pupil diameter $d = D/G$ (mm) for $D=80\\text{ mm}, G=20$?" }, answers: ["4"], hint: { fr: "$80 / 20$.", en: "$4\\text{ mm}$." }, solution: { fr: "$4\\text{ mm}$.", en: "$4\\text{ mm}$." } },
            { question: { fr: "Une lunette afocale permet à un œil normal d'observer sans accommoder : vrai (1) ou faux (0) ?", en: "Does an afocal telescope allow viewing with a relaxed eye: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Image finale à l'infini.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
            { question: { fr: "Si on remplace l'oculaire par un oculaire de focale $f'_2$ deux fois plus petite, le grossissement $G$ est multiplié par combien ?", en: "Halving eyepiece focal length $f'_2$ multiplies $G$ by what factor?" }, answers: ["2"], hint: { fr: "$G \\propto 1/f'_2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Grossissement $G$ pour $f'_1 = 120\\text{ cm}$ et $f'_2 = 2\\text{ cm}$ ?", en: "Magnification $G$ for $f'_1=120\\text{ cm}, f'_2=2\\text{ cm}$?" }, answers: ["60"], hint: { fr: "$120 / 2$.", en: "$60$." }, solution: { fr: "$60$.", en: "$60$." } },
        { question: { fr: "Encombrement $O_1 O_2$ (en $\\text{cm}$) pour $f'_1 = 120\\text{ cm}, f'_2 = 2\\text{ cm}$ ?", en: "Tube length (cm) for $f'_1=120\\text{ cm}, f'_2=2\\text{ cm}$?" }, answers: ["122"], hint: { fr: "$120 + 2$.", en: "$122\\text{ cm}$." }, solution: { fr: "$122\\text{ cm}$.", en: "$122\\text{ cm}$." } },
        { question: { fr: "Cercle oculaire $d = D/G$ (en $\\text{mm}$) pour $D = 100\\text{ mm}$ et $G = 50$ ?", en: "Exit pupil $d = D/G$ (mm) for $D=100\\text{ mm}, G=50$?" }, answers: ["2"], hint: { fr: "$100 / 50$.", en: "$2\\text{ mm}$." }, solution: { fr: "$2\\text{ mm}$.", en: "$2\\text{ mm}$." } },
        { question: { fr: "Si $f'_1 = 60\\text{ cm}$ et $G = 15$, calculer $f'_2$ (en $\\text{cm}$).", en: "If $f'_1=60\\text{ cm}, G=15$, find $f'_2$ (cm)." }, answers: ["4"], hint: { fr: "$60 / 15$.", en: "$4\\text{ cm}$." }, solution: { fr: "$4\\text{ cm}$.", en: "$4\\text{ cm}$." } },
        { question: { fr: "Dans une lunette astronomique à 2 lentilles convergentes, l'image finale est renversée (1) ou droite (0) ?", en: "In a 2-lens astronomical telescope, is the image inverted (1) or upright (0)?" }, answers: ["1"], hint: { fr: "Renversée.", en: "Inverted (1)." }, solution: { fr: "$1$ (renversée).", en: "$1$." } }
      ]
    }
  },

  // 8. MPSI — Particule chargée dans E, B et force de Lorentz (séparé de Cinématique/Dynamique)
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-lorentz",
      title: { fr: "Particule chargée dans $\\vec{E}, \\vec{B}$ et force de Lorentz", en: "Charged Particle in $\\vec{E}, \\vec{B}$ & Lorentz Force" },
      subtitle: { fr: "Force de Lorentz $\\vec{F} = q(\\vec{E} + \\vec{v}\\wedge\\vec{B})$, puissance nulle de $\\vec{F}_m$, mouvement cyclotron et filtre de Wien", en: "Lorentz force, zero magnetic power, cyclotron motion & Wien velocity selector" },
      diagram: "lorentz",
      sections: [
        {
          title: { fr: "1. Force de Lorentz, trajectoire cyclotron et sélecteur de vitesses", en: "1. Lorentz Force, Cyclotron Orbit & Velocity Selector" },
          content: {
            fr: "**Force de Lorentz :**\nUne particule de charge $q$ et de masse $m$ animée d'une vitesse $\\vec{v}$ subit :\n$$\\vec{F} = q\\vec{E} + q\\vec{v} \\wedge \\vec{B}.$$\n- **Puissance magnétique identiquement nulle** : $\\mathcal{P}(\\vec{F}_m) = (q\\vec{v}\\wedge\\vec{B})\\cdot\\vec{v} = 0$. Un champ $\\vec{B}$ statique ne modifie jamais l'énergie cinétique !\n- **Champ $\\vec{B}$ uniforme seul ($\\vec{v}_0 \\perp \\vec{B}$)** : mouvement **circulaire uniforme** de **rayon cyclotron** et **pulsation cyclotron** :\n$$R = \\frac{m v_0}{|q| B}, \\qquad \\omega_c = \\frac{|q| B}{m}, \\qquad T_c = \\frac{2\\pi m}{|q| B}.$$\n- **Filtre de Wien ($\\vec{E} \\perp \\vec{B}$)** : trajectoire rectiligne uniforme pour $v = E / B$.",
            en: "**Lorentz force:** $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$. Magnetic power vanishes identically. In uniform $\\vec{B}$ ($\\vec{v}_0 \\perp \\vec{B}$): circular motion with $R = mv_0/(|q|B)$ and $\\omega_c = |q|B/m$. Wien velocity filter: $v = E/B$."
          },
          tip: { fr: "La période cyclotron $T_c = \\frac{2\\pi m}{|q| B}$ est **indépendante de la vitesse $v_0$** : c'est le principe même de l'accélérateur cyclotron !", en: "Cyclotron period $T_c = 2\\pi m / (|q|B)$ is **independent of speed $v_0$**!" },
          formula: "$$\\vec{F} = q(\\vec{E} + \\vec{v}\\wedge\\vec{B}) \\quad ; \\quad R = \\frac{m v}{|q| B} \\quad ; \\quad \\omega_c = \\frac{|q| B}{m} \\quad ; \\quad v_{\\text{Wien}} = \\frac{E}{B}$$",
          example: {
            problem: { fr: "Un filtre de Wien a $E = 2000\\text{ V}\\cdot\\text{m}^{-1}$ et $B = 0{,}05\\text{ T}$. Quelle vitesse $v$ traverse le filtre sans déviation ?", en: "A Wien filter has $E = 2000\\text{ V/m}, B = 0.05\\text{ T}$. Find the undeflected speed $v$." },
            steps: [
              { title: { fr: "Équilibrer force électrique et magnétique", en: "Balance electric and magnetic forces" }, detail: { fr: "$qE = qvB \\implies v = \\frac{E}{B} = \\frac{2000}{0{,}05} = 40\\,000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$v = 2000 / 0.05 = 40\\,000\\text{ m/s}$." } }
            ],
            conclusion: { fr: "$v = 40\\,000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$v = 40\\,000\\text{ m/s}$." }
          },
          exercises: [
            { question: { fr: "Puissance mécanique développée par la force magnétique $q\\vec{v}\\wedge\\vec{B}$ (en $\\text{W}$) ?", en: "Mechanical power of the magnetic Lorentz force (W)?" }, answers: ["0"], hint: { fr: "$\\vec{F}_m \\perp \\vec{v}$.", en: "$0$." }, solution: { fr: "$0\\text{ W}$.", en: "$0\\text{ W}$." } },
            { question: { fr: "Vitesse sélectionnée $v = E/B$ (en $\\text{m}\\cdot\\text{s}^{-1}$) dans un filtre de Wien avec $E = 600\\text{ V}\\cdot\\text{m}^{-1}$ et $B = 0{,}2\\text{ T}$ ?", en: "Wien filter speed $E/B$ (m/s) for $E=600\\text{ V/m}, B=0.2\\text{ T}$?" }, answers: ["3000"], hint: { fr: "$600 / 0{,}2$.", en: "$3000\\text{ m/s}$." }, solution: { fr: "$3000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$3000\\text{ m/s}$." } },
            { question: { fr: "Si on double la vitesse $v$ d'entrée dans $\\vec{B}$ uniforme, par quel facteur le rayon cyclotron $R = mv/(|q|B)$ est-il multiplié ?", en: "Doubling speed $v$ multiplies cyclotron radius $R$ by what factor?" }, answers: ["2"], hint: { fr: "$R \\propto v$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si on double la vitesse $v$ d'entrée dans $\\vec{B}$, par quel facteur la période cyclotron $T_c$ est-elle multipliée ?", en: "Doubling speed $v$ multiplies cyclotron period $T_c$ by what factor?" }, answers: ["1"], hint: { fr: "$T_c$ ne dépend pas de $v$.", en: "$1$." }, solution: { fr: "$1$ (inchangée).", en: "$1$." } },
            { question: { fr: "Si on double le champ magnétique $B$, par quel facteur la pulsation cyclotron $\\omega_c = |q|B/m$ est-elle multipliée ?", en: "Doubling $B$ multiplies $\\omega_c$ by what factor?" }, answers: ["2"], hint: { fr: "$\\omega_c \\propto B$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Norme de la force magnétique $F = |q|vB$ (en $\\text{N}$, $\\vec{v}\\perp\\vec{B}$) pour $q = 0{,}01\\text{ C}, v = 500\\text{ m}\\cdot\\text{s}^{-1}, B = 0{,}4\\text{ T}$ ?", en: "Magnetic force $|q|vB$ (N) for $q=0.01\\text{ C}, v=500\\text{ m/s}, B=0.4\\text{ T}$?" }, answers: ["2", "2.0"], hint: { fr: "$0{,}01 \\times 500 \\times 0{,}4$.", en: "$2\\text{ N}$." }, solution: { fr: "$2\\text{ N}$.", en: "$2\\text{ N}$." } },
            { question: { fr: "Rayon cyclotron $R = mv/(|q|B)$ (en $\\text{m}$) pour $m = 2$, $v = 10$, $q = 4$, $B = 5$ (unités SI) ?", en: "Cyclotron radius $mv/(|q|B)$ for $m=2, v=10, q=4, B=5$?" }, answers: ["1", "1.0"], hint: { fr: "$20 / 20$.", en: "$1\\text{ m}$." }, solution: { fr: "$1\\text{ m}$.", en: "$1\\text{ m}$." } },
            { question: { fr: "Énergie cinétique (en $\\text{eV}$) acquise par un électron accéléré depuis le repos sous $U = 500\\text{ V}$ ?", en: "Kinetic energy (eV) gained by an electron accelerated through $U = 500\\text{ V}$?" }, answers: ["500"], hint: { fr: "$\\Delta E_c = e U = 500\\text{ eV}$.", en: "$500\\text{ eV}$." }, solution: { fr: "$500\\text{ eV}$.", en: "$500\\text{ eV}$." } },
            { question: { fr: "Dans un spectromètre de masse, deux ions de même charge $q$ et même vitesse $v$ ont des masses $m_2 = 2 m_1$. Le rapport $R_2 / R_1$ vaut combien ?", en: "In a mass spectrometer at equal $q, v$, if $m_2 = 2m_1$, find $R_2/R_1$." }, answers: ["2"], hint: { fr: "$R \\propto m$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si $\\vec{v}_0$ est colinéaire à $\\vec{B}$ uniforme, la force magnétique vaut combien ?", en: "If $\\vec{v}_0$ is parallel to $\\vec{B}$, what is the magnetic force?" }, answers: ["0"], hint: { fr: "$\\vec{v}_0 \\wedge \\vec{B} = \\vec{0}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Vitesse du filtre de Wien (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $E = 1500\\text{ V}\\cdot\\text{m}^{-1}$ et $B = 0{,}3\\text{ T}$ ?", en: "Wien speed (m/s) for $E=1500, B=0.3$?" }, answers: ["5000"], hint: { fr: "$1500 / 0{,}3$.", en: "$5000\\text{ m/s}$." }, solution: { fr: "$5000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$5000\\text{ m/s}$." } },
        { question: { fr: "Pulsation cyclotron $\\omega_c = |q|B/m$ pour $q = 2, B = 6, m = 3$ (SI) ?", en: "Cyclotron frequency $|q|B/m$ for $q=2, B=6, m=3$?" }, answers: ["4"], hint: { fr: "$12 / 3$.", en: "$4\\text{ rad/s}$." }, solution: { fr: "$4\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$4\\text{ rad/s}$." } },
        { question: { fr: "Énergie cinétique (en $\\text{eV}$) d'un ion $\\text{He}^{2+}$ (charge $2e$) accéléré depuis le repos sous $U = 100\\text{ V}$ ?", en: "Kinetic energy (eV) of $\\text{He}^{2+}$ accelerated through $100\\text{ V}$?" }, answers: ["200"], hint: { fr: "$2e \\times 100\\text{ V} = 200\\text{ eV}$.", en: "$200\\text{ eV}$." }, solution: { fr: "$200\\text{ eV}$.", en: "$200\\text{ eV}$." } },
        { question: { fr: "Si $\\vec{v}_0$ fait un angle $\\alpha \\in ]0, \\pi/2[$ avec $\\vec{B}$ uniforme, la trajectoire est une hélice circulaire : vrai (1) ou faux (0) ?", en: "If $\\vec{v}_0$ makes an acute angle with uniform $\\vec{B}$, is the path a helix: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui (cercle dans le plan $\\perp$ + translation uniforme selon $\\vec{B}$).", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Un champ magnétique statique seul peut-il accélérer la norme de la vitesse d'une particule chargée : oui (1) ou non (0) ?", en: "Can a static magnetic field alone increase particle speed: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Puissance nulle.", en: "No (0)." }, solution: { fr: "$0$ (non).", en: "$0$." } }
      ]
    }
  },

  // 9. PCSI — Moment cinétique, solide en rotation et forces centrales
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-solide-central",
      title: { fr: "Moment cinétique, solide en rotation et forces centrales", en: "Angular Momentum, Fixed-Axis Rotation & Central Forces" },
      subtitle: { fr: "TMC scalaire $J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$, énergie $E_c = \\frac{1}{2}J_\\Delta\\omega^2$, loi des aires et lois de Kepler", en: "Angular momentum theorem $J_\\Delta\\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$, rotational kinetic energy, area law & Kepler" },
      diagram: "solide-rotation",
      sections: [
        {
          title: { fr: "1. Solide en rotation autour d'un axe fixe et mouvements à force centrale", en: "1. Fixed-Axis Rigid Body Rotation & Central Force Motion" },
          content: {
            fr: "**Solide en rotation autour d'un axe fixe $\\Delta$ :**\nMoment cinétique scalaire $L_\\Delta = J_\\Delta \\omega$ ($J_\\Delta = \\frac{1}{2}mR^2$ pour un disque plein, $mR^2$ pour un cerceau) :\n$$J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}}), \\qquad E_c = \\frac{1}{2} J_\\Delta \\omega^2, \\qquad \\mathcal{P} = \\mathcal{M}_\\Delta \\cdot \\omega.$$\n\n**Mouvement à force centrale conservative (gravitation) :**\n$\\vec{L}_O = \\overrightarrow{\\text{cte}} \\implies$ trajectoire plane et **loi des aires** $r^2\\dot{\\theta} = C$. Pour une orbite circulaire : $v = \\sqrt{\\frac{GM}{r}}$, $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM}$, énergie mécanique $E_m = -\\frac{GMm}{2r} < 0$ et vitesse de libération $v_{\\text{lib}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_{\\text{circ}}$.",
            en: "**Fixed-axis rotation:** $J_\\Delta\\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$, $E_c = \\frac{1}{2}J_\\Delta\\omega^2$. **Central force:** $\\vec{L}_O = \\text{const}$, area law $r^2\\dot{\\theta} = C$, circular orbit $v = \\sqrt{GM/r}$, escape velocity $v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{circ}}$."
          },
          tip: { fr: "Pour une orbite circulaire gravitationnelle, le théorème du viriel donne immédiatement $E_m = -E_c = \\frac{1}{2}E_p = -\\frac{GMm}{2r}$ !", en: "For circular orbits, $E_m = -E_c = \\frac{1}{2}E_p = -GMm/(2r)$!" },
          formula: "$$J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta \\; ; \\; E_c = \\frac{1}{2}J_\\Delta \\omega^2 \\; ; \\; r^2\\dot{\\theta} = C \\; ; \\; v_{\\text{lib}} = \\sqrt{\\frac{2GM}{R}}$$",
          example: {
            problem: { fr: "Un disque plein ($m = 4\\text{ kg}, R = 0{,}5\\text{ m}$) tourne à $\\omega = 6\\text{ rad}\\cdot\\text{s}^{-1}$. Calculer $J_\\Delta = \\frac{1}{2}mR^2$ et $E_c$.", en: "A solid disk ($m=4\\text{ kg}, R=0.5\\text{ m}$) spins at $6\\text{ rad/s}$. Find $J_\\Delta$ and $E_c$." },
            steps: [
              { title: { fr: "Calculer $J_\\Delta$ et $E_c$", en: "Compute $J_\\Delta$ and $E_c$" }, detail: { fr: "$J_\\Delta = 0{,}5 \\times 4 \\times 0{,}25 = 0{,}5\\text{ kg}\\cdot\\text{m}^2$ et $E_c = 0{,}5 \\times 0{,}5 \\times 36 = 9\\text{ J}$.", en: "$J_\\Delta = 0.5\\text{ kg}\\cdot\\text{m}^2$, $E_c = 9\\text{ J}$." } }
            ],
            conclusion: { fr: "$J_\\Delta = 0{,}5\\text{ kg}\\cdot\\text{m}^2$ et $E_c = 9\\text{ J}$.", en: "$J_\\Delta = 0.5\\text{ kg}\\cdot\\text{m}^2$, $E_c = 9\\text{ J}$." }
          },
          exercises: [
            { question: { fr: "Moment d'inertie $J_\\Delta = \\frac{1}{2}mR^2$ (en $\\text{kg}\\cdot\\text{m}^2$) pour $m = 6\\text{ kg}, R = 1\\text{ m}$ ?", en: "Solid disk $J_\\Delta$ for $m=6\\text{ kg}, R=1\\text{ m}$?" }, answers: ["3"], hint: { fr: "$0{,}5 \\times 6 \\times 1$.", en: "$3$." }, solution: { fr: "$3\\text{ kg}\\cdot\\text{m}^2$.", en: "$3$." } },
            { question: { fr: "Énergie cinétique $E_c = \\frac{1}{2}J_\\Delta \\omega^2$ (en $\\text{J}$) pour $J_\\Delta = 4$ et $\\omega = 3\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Kinetic energy (J) for $J_\\Delta=4, \\omega=3$?" }, answers: ["18"], hint: { fr: "$2 \\times 9$.", en: "$18\\text{ J}$." }, solution: { fr: "$18\\text{ J}$.", en: "$18\\text{ J}$." } },
            { question: { fr: "Accélération angulaire $\\ddot{\\theta}$ (en $\\text{rad}\\cdot\\text{s}^{-2}$) pour $\\mathcal{M}_\\Delta = 15\\text{ N}\\cdot\\text{m}$ et $J_\\Delta = 3$ ?", en: "Angular acceleration for $\\mathcal{M}=15, J_\\Delta=3$?" }, answers: ["5"], hint: { fr: "$15 / 3$.", en: "$5$." }, solution: { fr: "$5\\text{ rad}\\cdot\\text{s}^{-2}$.", en: "$5$." } },
            { question: { fr: "Puissance $\\mathcal{P} = \\mathcal{M}_\\Delta \\omega$ (en $\\text{W}$) pour $\\mathcal{M}_\\Delta = 10\\text{ N}\\cdot\\text{m}$ et $\\omega = 12\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Power (W) for $\\mathcal{M}=10, \\omega=12$?" }, answers: ["120"], hint: { fr: "$10 \\times 12$.", en: "$120\\text{ W}$." }, solution: { fr: "$120\\text{ W}$.", en: "$120\\text{ W}$." } },
            { question: { fr: "Pour un mouvement à force centrale, que vaut le moment de la force centrale par rapport au centre $O$ ?", en: "Torque of a central force about center $O$?" }, answers: ["0"], hint: { fr: "$\\overrightarrow{OM} \\wedge \\vec{F} = \\vec{0}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Pour une orbite circulaire d'énergie cinétique $E_c = 50\\text{ MJ}$, que vaut l'énergie mécanique $E_m$ (en $\\text{MJ}$, avec son signe) ?", en: "For a circular orbit with $E_c = 50\\text{ MJ}$, find $E_m$ (MJ, with sign)." }, answers: ["-50"], hint: { fr: "$E_m = -E_c$.", en: "$-50\\text{ MJ}$." }, solution: { fr: "$-50\\text{ MJ}$.", en: "$-50\\text{ MJ}$." } },
            { question: { fr: "Si la vitesse circulaire en orbite basse vaut $v_{\\text{circ}} = 7{,}9\\text{ km}\\cdot\\text{s}^{-1}$, calculer $(v_{\\text{lib}}/v_{\\text{circ}})^2$.", en: "What is $(v_{\\text{esc}} / v_{\\text{circ}})^2$?" }, answers: ["2"], hint: { fr: "$v_{\\text{lib}} = \\sqrt{2}\\,v_{\\text{circ}}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Un patineur divise $J_\\Delta$ par $3$ à moment cinétique $L_\\Delta$ constant : par quel facteur $\\omega$ est-elle multipliée ?", en: "Dividing $J_\\Delta$ by $3$ at constant $L_\\Delta$ multiplies $\\omega$ by what factor?" }, answers: ["3"], hint: { fr: "$J\\omega = \\text{cte}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $r$ est multiplié par $4$, par quel facteur la période de Kepler $T$ est-elle multipliée ?", en: "Quadrupling $r$ multiplies Kepler period $T$ by what factor?" }, answers: ["8"], hint: { fr: "$4^{3/2} = 8$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Pour une orbite hyperbolique (non liée), l'énergie mécanique $E_m$ est positive (1) ou négative (0) ?", en: "For an unbound hyperbolic orbit, is $E_m$ positive (1) or negative (0)?" }, answers: ["1"], hint: { fr: "$E_m > 0$.", en: "Positive (1)." }, solution: { fr: "$1$ (positive).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Moment d'inertie d'un cerceau $mR^2$ pour $m = 2\\text{ kg}, R = 1{,}5\\text{ m}$ ?", en: "Hoop moment of inertia $mR^2$ for $m=2, R=1.5$?" }, answers: ["4.5", "4,5"], hint: { fr: "$2 \\times 2{,}25$.", en: "$4.5$." }, solution: { fr: "$4{,}5\\text{ kg}\\cdot\\text{m}^2$.", en: "$4.5$." } },
        { question: { fr: "Couple (en $\\text{N}\\cdot\\text{m}$) pour $J_\\Delta = 2$ et $\\ddot{\\theta} = 7\\text{ rad}\\cdot\\text{s}^{-2}$ ?", en: "Torque for $J_\\Delta=2, \\ddot{\\theta}=7$?" }, answers: ["14"], hint: { fr: "$2 \\times 7$.", en: "$14$." }, solution: { fr: "$14\\text{ N}\\cdot\\text{m}$.", en: "$14$." } },
        { question: { fr: "Pour une orbite circulaire, si $E_m = -20\\text{ MJ}$, que vaut $E_p$ (en $\\text{MJ}$, avec signe) ?", en: "For a circular orbit with $E_m = -20\\text{ MJ}$, find $E_p$ (MJ)." }, answers: ["-40"], hint: { fr: "$E_p = 2 E_m$.", en: "$-40\\text{ MJ}$." }, solution: { fr: "$-40\\text{ MJ}$.", en: "$-40\\text{ MJ}$." } },
        { question: { fr: "Constante des aires $C = r v$ pour un point au périhélie avec $r = 2$ et $v = 5$ ?", en: "Areal constant $C = rv$ at perihelion for $r=2, v=5$?" }, answers: ["10"], hint: { fr: "$2 \\times 5$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
        { question: { fr: "Toute trajectoire à force centrale est plane : vrai (1) ou faux (0) ?", en: "Is every central-force trajectory planar: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$\\vec{L}_O = \\overrightarrow{\\text{cte}}$.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 10. PCSI — Force de Lorentz et induction électromagnétique
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-lorentz",
      title: { fr: "Force de Lorentz et induction électromagnétique", en: "Lorentz Force & Electromagnetic Induction" },
      subtitle: { fr: "Particule chargée dans $\\vec{E}, \\vec{B}$ (cyclotron), loi de Faraday ($e = -d\\Phi/dt$), Lenz et forces de Laplace", en: "Charged particle in $\\vec{E}, \\vec{B}$, Faraday's law ($e = -d\\Phi/dt$), Lenz & Laplace forces" },
      diagram: "lorentz",
      sections: [
        {
          title: { fr: "1. Force de Lorentz, loi de Faraday et rails de Laplace", en: "1. Lorentz Force, Faraday's Law & Laplace Rails" },
          content: {
            fr: "**Force de Lorentz :**\n$\\vec{F} = q(\\vec{E} + \\vec{v}\\wedge\\vec{B})$. Dans un champ $\\vec{B}$ uniforme avec $\\vec{v}_0 \\perp \\vec{B}$, le mouvement est circulaire uniforme de rayon $R = \\frac{mv}{|q|B}$ et de période $T_c = \\frac{2\\pi m}{|q|B}$.\n\n**Induction électromagnétique (Faraday-Lenz) et force de Laplace :**\n- **Loi de Faraday** : la f.é.m. induite dans un circuit fermé traversé par le flux $\\Phi = \\iint \\vec{B}\\cdot d\\vec{S}$ vaut $e = -\\frac{d\\Phi}{dt}$ (le signe $-$ traduit la **loi de Lenz** : les effets de l'induction s'opposent aux causes qui leur donnent naissance).\n- **Force de Laplace** sur un conducteur rectiligne de longueur $\\vec{\\ell}$ parcouru par $I$ : $\\vec{F}_L = I\\vec{\\ell} \\wedge \\vec{B}$. Pour des rails de Laplace (écartement $a$, vitesse $v$), $e = -B a v$ et $F_L = -I a B$.",
            en: "**Lorentz:** $R = mv/(|q|B)$, $T_c = 2\\pi m/(|q|B)$. **Induction:** Faraday $e = -d\\Phi/dt$ (Lenz opposes flux change); Laplace force $\\vec{F}_L = I\\vec{\\ell}\\times\\vec{B}$."
          },
          tip: { fr: "Sur les rails de Laplace, le couplage électromécanique vérifie toujours l'identité de conservation de la puissance : $e \\cdot i + \\vec{F}_L \\cdot \\vec{v} = 0$ !", en: "On Laplace rails, electromechanical power conversion satisfies $e \\cdot i + \\vec{F}_L \\cdot \\vec{v} = 0$!" },
          formula: "$$R = \\frac{mv}{|q|B} \\quad ; \\quad e = -\\frac{d\\Phi}{dt} \\quad ; \\quad \\vec{F}_L = I\\vec{\\ell} \\wedge \\vec{B}$$",
          example: {
            problem: { fr: "Une barre de longueur $a = 0{,}20\\text{ m}$ glisse à $v = 5{,}0\\text{ m}\\cdot\\text{s}^{-1}$ sur des rails de Laplace dans $B = 0{,}40\\text{ T}$ ($R_{\\text{circuit}} = 2{,}0\\,\\Omega$). Calculer $|e|$ et $I$.", en: "A $0.20\\text{ m}$ bar slides at $5.0\\text{ m/s}$ in $B = 0.40\\text{ T}$ ($R = 2.0\\,\\Omega$). Find $|e|$ and $I$." },
            steps: [
              { title: { fr: "Calculer $|e| = B a v$ puis $I = |e|/R$", en: "Compute $|e| = Bav$ and $I = |e|/R$" }, detail: { fr: "$|e| = 0{,}40 \\times 0{,}20 \\times 5{,}0 = 0{,}40\\text{ V}$ et $I = \\frac{0{,}40}{2{,}0} = 0{,}20\\text{ A}$.", en: "$|e| = 0.40\\text{ V}, I = 0.20\\text{ A}$." } }
            ],
            conclusion: { fr: "$|e| = 0{,}40\\text{ V}$ et $I = 0{,}20\\text{ A}$.", en: "$|e| = 0.40\\text{ V}, I = 0.20\\text{ A}$." }
          },
          exercises: [
            { question: { fr: "F.é.m. induite $|e| = B a v$ (en $\\text{V}$) pour $B = 0{,}5\\text{ T}, a = 0{,}4\\text{ m}, v = 10\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Induced emf $|e| = Bav$ (V) for $B=0.5, a=0.4, v=10$?" }, answers: ["2", "2.0"], hint: { fr: "$0{,}5 \\times 0{,}4 \\times 10$.", en: "$2\\text{ V}$." }, solution: { fr: "$2\\text{ V}$.", en: "$2\\text{ V}$." } },
            { question: { fr: "Force de Laplace $F_L = I a B$ (en $\\text{N}$) pour $I = 4\\text{ A}, a = 0{,}5\\text{ m}, B = 0{,}25\\text{ T}$ ?", en: "Laplace force $IaB$ (N) for $I=4, a=0.5, B=0.25$?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$4 \\times 0{,}5 \\times 0{,}25$.", en: "$0.5\\text{ N}$." }, solution: { fr: "$0{,}5\\text{ N}$.", en: "$0.5\\text{ N}$." } },
            { question: { fr: "Flux magnétique $\\Phi = N B S$ (en $\\text{Wb}$) à travers $N = 100$ spires de surface $S = 0{,}01\\text{ m}^2$ dans $B = 0{,}5\\text{ T}$ ?", en: "Magnetic flux $NBS$ (Wb) for $N=100, S=0.01, B=0.5$?" }, answers: ["0.5", "0,5"], hint: { fr: "$100 \\times 0{,}01 \\times 0{,}5$.", en: "$0.5\\text{ Wb}$." }, solution: { fr: "$0{,}5\\text{ Wb}$.", en: "$0.5\\text{ Wb}$." } },
            { question: { fr: "Si le flux varie linéairement de $0{,}6\\text{ Wb}$ à $0{,}1\\text{ Wb}$ en $\\Delta t = 0{,}25\\text{ s}$, calculer $|e| = |\\Delta\\Phi / \\Delta t|$ (en $\\text{V}$).", en: "If flux drops from $0.6$ to $0.1\\text{ Wb}$ in $0.25\\text{ s}$, find $|e|$ (V)." }, answers: ["2", "2.0"], hint: { fr: "$0{,}5 / 0{,}25$.", en: "$2\\text{ V}$." }, solution: { fr: "$2\\text{ V}$.", en: "$2\\text{ V}$." } },
            { question: { fr: "Énergie magnétique $E_m = \\frac{1}{2} L I^2$ (en $\\text{J}$) d'une bobine $L = 0{,}2\\text{ H}$ traversée par $I = 5\\text{ A}$ ?", en: "Magnetic energy $\\frac{1}{2}LI^2$ (J) for $L=0.2\\text{ H}, I=5\\text{ A}$?" }, answers: ["2.5", "2,5"], hint: { fr: "$0{,}1 \\times 25$.", en: "$2.5\\text{ J}$." }, solution: { fr: "$2{,}5\\text{ J}$.", en: "$2.5\\text{ J}$." } },
            { question: { fr: "Vitesse du filtre de Wien $E/B$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $E = 800\\text{ V}\\cdot\\text{m}^{-1}$ et $B = 0{,}4\\text{ T}$ ?", en: "Wien filter speed $E/B$ (m/s) for $E=800, B=0.4$?" }, answers: ["2000"], hint: { fr: "$800 / 0{,}4$.", en: "$2000\\text{ m/s}$." }, solution: { fr: "$2000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$2000\\text{ m/s}$." } },
            { question: { fr: "Si on double $B$, par quel facteur le rayon cyclotron $R = mv/(|q|B)$ est-il divisé ?", en: "Doubling $B$ divides cyclotron radius by what factor?" }, answers: ["2"], hint: { fr: "$R \\propto 1/B$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Sur des rails de Laplace fermés sur $R$, la force de Laplace freine-t-elle (1) ou accélère-t-elle (0) une barre lancée à $v_0$ ?", en: "Does Laplace force brake (1) or accelerate (0) a bar coasting on shorted rails?" }, answers: ["1"], hint: { fr: "Loi de Lenz : freinage magnétique.", en: "Brakes (1)." }, solution: { fr: "$1$ (freine).", en: "$1$." } },
            { question: { fr: "Pour une bobine d'inductance propre $L = 0{,}5\\text{ H}$ avec $di/dt = 6\\text{ A}\\cdot\\text{s}^{-1}$, tension induite $|e| = L |di/dt|$ (en $\\text{V}$) ?", en: "Self-induced voltage $L|di/dt|$ (V) for $L=0.5\\text{ H}, di/dt=6\\text{ A/s}$?" }, answers: ["3"], hint: { fr: "$0{,}5 \\times 6$.", en: "$3\\text{ V}$." }, solution: { fr: "$3\\text{ V}$.", en: "$3\\text{ V}$." } },
            { question: { fr: "Si deux circuits ont une inductance mutuelle $M = 0{,}1\\text{ H}$ et $di_1/dt = 20\\text{ A}\\cdot\\text{s}^{-1}$, calculer $|e_2| = M |di_1/dt|$ (en $\\text{V}$).", en: "Mutual induced emf $M|di_1/dt|$ (V) for $M=0.1\\text{ H}, di_1/dt=20\\text{ A/s}$?" }, answers: ["2"], hint: { fr: "$0{,}1 \\times 20$.", en: "$2\\text{ V}$." }, solution: { fr: "$2\\text{ V}$.", en: "$2\\text{ V}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "F.é.m. $|e| = Bav$ (en $\\text{V}$) pour $B = 0{,}2\\text{ T}, a = 0{,}5\\text{ m}, v = 8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Induced emf (V) for $B=0.2, a=0.5, v=8$?" }, answers: ["0.8", "0,8"], hint: { fr: "$0{,}1 \\times 8$.", en: "$0.8\\text{ V}$." }, solution: { fr: "$0{,}8\\text{ V}$.", en: "$0.8\\text{ V}$." } },
        { question: { fr: "Force de Laplace $IaB$ (en $\\text{N}$) pour $I = 5\\text{ A}, a = 0{,}2\\text{ m}, B = 0{,}6\\text{ T}$ ?", en: "Laplace force (N) for $I=5, a=0.2, B=0.6$?" }, answers: ["0.6", "0,6"], hint: { fr: "$1 \\times 0{,}6$.", en: "$0.6\\text{ N}$." }, solution: { fr: "$0{,}6\\text{ N}$.", en: "$0.6\\text{ N}$." } },
        { question: { fr: "Énergie $\\frac{1}{2}LI^2$ (en $\\text{J}$) pour $L = 0{,}4\\text{ H}, I = 5\\text{ A}$ ?", en: "Magnetic energy (J) for $L=0.4\\text{ H}, I=5\\text{ A}$?" }, answers: ["5"], hint: { fr: "$0{,}2 \\times 25$.", en: "$5\\text{ J}$." }, solution: { fr: "$5\\text{ J}$.", en: "$5\\text{ J}$." } },
        { question: { fr: "Rayon cyclotron $mv/(|q|B)$ pour $m=1, v=12, q=2, B=3$ ?", en: "Cyclotron radius for $m=1, v=12, q=2, B=3$?" }, answers: ["2"], hint: { fr: "$12 / 6$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "La loi de Lenz traduit la conservation de l'énergie en s'opposant à la cause de l'induction : vrai (1) ou faux (0) ?", en: "Does Lenz's law reflect energy conservation by opposing the cause: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 11. PCSI — Transitions de phases du corps pur et diagramme de Clapeyron
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-changements-etat",
      title: { fr: "Transitions de phases du corps pur et diagramme de Clapeyron", en: "Pure Substance Phase Transitions & Clapeyron Diagram" },
      subtitle: { fr: "Courbe de saturation, point triple et point critique, théorème des moments $x_V = (v-v_L)/(v_V-v_L)$ et enthalpie de changement d'état", en: "Saturation dome, triple/critical points, lever rule $x_V$ & latent heat" },
      diagram: "clapeyron",
      sections: [
        {
          title: { fr: "1. Équilibre liquide-vapeur, théorème des moments et bilans de changement d'état", en: "1. Liquid-Vapor Equilibrium, Lever Rule & Latent Heat" },
          content: {
            fr: "**Diagramme $(P, v)$ et règle du levier :**\nSous la courbe de saturation (cloche $L+V$ culminant au point critique $C$), une isotherme est un palier horizontal $P = P_{\\text{sat}}(T)$ et le titre massique en vapeur vaut :\n$$x_V = \\frac{v - v_L}{v_V - v_L}, \\qquad h = h_L + x_V \\Delta_{\\text{vap}} h.$$\nLors d'un changement d'état isobare-isotherme à $T$ : $Q = \\Delta H = m\\,\\Delta_{\\text{vap}} h$ et $\\Delta S = \\frac{m\\,\\Delta_{\\text{vap}} h}{T}$.",
            en: "**Clapeyron $(P,v)$ diagram:** Inside the saturation dome, $P = P_{\\text{sat}}(T)$, lever rule $x_V = (v - v_L)/(v_V - v_L)$, latent heat $Q = \\Delta H = m\\Delta_{\\text{vap}} h$, and $\\Delta S = \\Delta H / T$."
          },
          tip: { fr: "À pression constante, $\\Delta H = Q_P$ : décompose toujours le chauffage + fusion + vaporisation en étapes successives !", en: "At constant pressure, $\\Delta H = Q_P$: break multi-phase heating into sequential sensible and latent steps!" },
          formula: "$$x_V = \\frac{v - v_L}{v_V - v_L} \\quad ; \\quad \\Delta H = m\\,\\Delta_{\\text{vap}} h \\quad ; \\quad \\Delta S = \\frac{\\Delta H}{T}$$",
          example: {
            problem: { fr: "Pour $v_L = 0$, $v_V = 1{,}6\\text{ m}^3\\cdot\\text{kg}^{-1}$ et $v = 0{,}4\\text{ m}^3\\cdot\\text{kg}^{-1}$, calculer $x_V$.", en: "Find vapor quality $x_V$ for $v_L = 0, v_V = 1.6, v = 0.4$." },
            steps: [
              { title: { fr: "Appliquer le théorème des moments", en: "Apply the lever rule" }, detail: { fr: "$x_V = \\frac{0{,}4 - 0}{1{,}6 - 0} = 0{,}25$ ($25\\%$ de vapeur).", en: "$x_V = 0.4 / 1.6 = 0.25$." } }
            ],
            conclusion: { fr: "$x_V = 0{,}25$.", en: "$x_V = 0.25$." }
          },
          exercises: [
            { question: { fr: "Théorème des moments : $v_L = 0, v_V = 2{,}0, v = 1{,}2$. Calculer $x_V$.", en: "Lever rule: $v_L=0, v_V=2.0, v=1.2$. Find $x_V$." }, answers: ["0.6", "0,6"], hint: { fr: "$1{,}2 / 2$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
            { question: { fr: "Si $x_V = 0{,}42$, quel est le titre en liquide $x_L$ ?", en: "If $x_V = 0.42$, find $x_L$." }, answers: ["0.58", "0,58"], hint: { fr: "$1 - 0{,}42$.", en: "$0.58$." }, solution: { fr: "$0{,}58$.", en: "$0.58$." } },
            { question: { fr: "Chaleur (en $\\text{kJ}$) pour vaporiser $m = 2\\text{ kg}$ d'eau ($\\Delta_{\\text{vap}} h = 2250\\text{ kJ}\\cdot\\text{kg}^{-1}$) ?", en: "Heat (kJ) to vaporize $2\\text{ kg}$ of water ($2250\\text{ kJ/kg}$)?" }, answers: ["4500"], hint: { fr: "$2 \\times 2250$.", en: "$4500\\text{ kJ}$." }, solution: { fr: "$4500\\text{ kJ}$.", en: "$4500\\text{ kJ}$." } },
            { question: { fr: "Variation d'entropie $\\Delta S = Q/T$ (en $\\text{J}\\cdot\\text{K}^{-1}$) pour $Q = 3000\\text{ J}$ à $T = 300\\text{ K}$ ?", en: "Entropy change (J/K) for $Q=3000\\text{ J}$ at $300\\text{ K}$?" }, answers: ["10"], hint: { fr: "$3000 / 300$.", en: "$10\\text{ J/K}$." }, solution: { fr: "$10\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$10\\text{ J/K}$." } },
            { question: { fr: "Enthalpie massique $h = h_L + x_V \\Delta_{\\text{vap}} h$ (en $\\text{kJ}\\cdot\\text{kg}^{-1}$) pour $h_L = 500, \\Delta_{\\text{vap}} h = 2000, x_V = 0{,}3$ ?", en: "Find $h$ (kJ/kg) for $h_L=500, \\Delta_{\\text{vap}} h=2000, x_V=0.3$." }, answers: ["1100"], hint: { fr: "$500 + 600$.", en: "$1100$." }, solution: { fr: "$1100\\text{ kJ}\\cdot\\text{kg}^{-1}$.", en: "$1100$." } },
            { question: { fr: "Nombre de phases en équilibre au point triple ?", en: "Number of phases at the triple point?" }, answers: ["3"], hint: { fr: "Solide, liquide, gaz.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Variance d'un corps pur en équilibre diphasé $L+V$ ?", en: "Variance of a two-phase pure substance?" }, answers: ["1"], hint: { fr: "$P = P_{\\text{sat}}(T)$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Chaleur (en $\\text{kJ}$) pour fondre $m = 3\\text{ kg}$ de glace ($\\ell_{\\text{fus}} = 330\\text{ kJ}\\cdot\\text{kg}^{-1}$) ?", en: "Heat (kJ) to melt $3\\text{ kg}$ ice ($330\\text{ kJ/kg}$)?" }, answers: ["990"], hint: { fr: "$3 \\times 330$.", en: "$990\\text{ kJ}$." }, solution: { fr: "$990\\text{ kJ}$.", en: "$990\\text{ kJ}$." } },
            { question: { fr: "Au point critique $C$, que vaut $\\Delta_{\\text{vap}} h(T_c)$ ?", en: "Value of $\\Delta_{\\text{vap}} h$ at the critical point?" }, answers: ["0"], hint: { fr: "Liquide et vapeur indiscernables.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "La liquéfaction est-elle exothermique (1) ou endothermique (0) ?", en: "Is condensation exothermic (1) or endothermic (0)?" }, answers: ["1"], hint: { fr: "Cède de la chaleur ($\\Delta H < 0$).", en: "Exothermic (1)." }, solution: { fr: "$1$ (exothermique).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Théorème des moments : $v_L=0, v_V=4, v=1$. Calculer $x_V$.", en: "Lever rule: $v_L=0, v_V=4, v=1$. Find $x_V$." }, answers: ["0.25", "0,25", "1/4"], hint: { fr: "$1/4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Entropie $\\Delta S$ (en $\\text{J}\\cdot\\text{K}^{-1}$) pour $Q = 8000\\text{ J}$ à $T = 400\\text{ K}$ ?", en: "Entropy change (J/K) for $8000\\text{ J}$ at $400\\text{ K}$?" }, answers: ["20"], hint: { fr: "$8000 / 400$.", en: "$20$." }, solution: { fr: "$20\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$20$." } },
        { question: { fr: "Chaleur (en $\\text{kJ}$) pour vaporiser $0{,}5\\text{ kg}$ ($\\Delta_{\\text{vap}} h = 2200\\text{ kJ}\\cdot\\text{kg}^{-1}$) ?", en: "Heat (kJ) to vaporize $0.5\\text{ kg}$ ($2200\\text{ kJ/kg}$)?" }, answers: ["1100"], hint: { fr: "$0{,}5 \\times 2200$.", en: "$1100$." }, solution: { fr: "$1100\\text{ kJ}$.", en: "$1100$." } },
        { question: { fr: "Pour $T > T_c$, parle-t-on de fluide supercritique : oui (1) ou non (0) ?", en: "Above $T_c$, is it a supercritical fluid: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
        { question: { fr: "Sur le diagramme $(P, v)$, un palier $L+V$ est isobare et isotherme : vrai (1) ou faux (0) ?", en: "Is a two-phase plateau both isobaric and isothermal: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 12. PCSI — Cinétique chimique (ordres 0, 1, 2, Arrhenius et AEQS)
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-cinetique-pcsi",
      title: { fr: "Cinétique chimique : ordres 0, 1, 2, Arrhenius et AEQS", en: "Chemical Kinetics: Orders 0, 1, 2, Arrhenius & QSSA" },
      subtitle: { fr: "Lois intégrées, temps de demi-réaction $t_{1/2}$, dégénérescence de l'ordre, loi d'Arrhenius et mécanismes (AEQS)", en: "Integrated rate laws, half-life $t_{1/2}$, pseudo-order, Arrhenius law & QSSA mechanisms" },
      diagram: "cinetique",
      sections: [
        {
          title: { fr: "1. Cinétique formelle (ordres 0, 1, 2), loi d'Arrhenius et AEQS", en: "1. Formal Kinetics (Orders 0, 1, 2), Arrhenius Law & QSSA" },
          content: {
            fr: "**Lois intégrées pour un réactif $\\text{A}$ ($v = k[\\text{A}]^\\alpha$) :**\n- **Ordre 0** : $[\\text{A}](t) = [\\text{A}]_0 - kt$, $t_{1/2} = \\frac{[\\text{A}]_0}{2k}$.\n- **Ordre 1** : $[\\text{A}](t) = [\\text{A}]_0 e^{-kt}$, $t_{1/2} = \\frac{\\ln 2}{k}$ (**indépendant de $[\\text{A}]_0$** !).\n- **Ordre 2** : $\\frac{1}{[\\text{A}](t)} - \\frac{1}{[\\text{A}]_0} = kt$, $t_{1/2} = \\frac{1}{k[\\text{A}]_0}$.\n\n**Loi d'Arrhenius et mécanismes :**\n$k(T) = A\\exp\\left(-\\frac{E_a}{RT}\\right)$. Pour un intermédiaire réactionnel très réactif $I^*$, l'**AEQS** impose $\\frac{d[I^*]}{dt} \\approx 0$.",
            en: "**Integrated rate laws:** Order 0: $t_{1/2} = [\\text{A}]_0/(2k)$; Order 1: $t_{1/2} = \\ln 2/k$ (concentration-independent); Order 2: $t_{1/2} = 1/(k[\\text{A}]_0)$. **Arrhenius:** $k = A e^{-E_a/(RT)}$. **QSSA:** $d[I^*]/dt \\approx 0$."
          },
          tip: { fr: "Seul l'**ordre 1** a un temps de demi-réaction $t_{1/2}$ indépendant de la concentration initiale $[\\text{A}]_0$ !", en: "Only **1st-order** kinetics has a concentration-independent half-life $t_{1/2}$!" },
          formula: "$$t_{1/2}^{(0)} = \\frac{[\\text{A}]_0}{2k} \\; ; \\; t_{1/2}^{(1)} = \\frac{\\ln 2}{k} \\; ; \\; t_{1/2}^{(2)} = \\frac{1}{k[\\text{A}]_0} \\; ; \\; k(T) = A\\,e^{-E_a/(RT)}$$",
          example: {
            problem: { fr: "Une réaction d'ordre $2$ a $[\\text{A}]_0 = 0{,}20\\text{ mol}\\cdot\\text{L}^{-1}$ et $k = 0{,}50\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$. Calculer $t_{1/2}$.", en: "A 2nd-order reaction has $[\\text{A}]_0 = 0.20\\text{ mol/L}, k = 0.50\\text{ L/(mol·s)}$. Find $t_{1/2}$." },
            steps: [
              { title: { fr: "Appliquer la formule de l'ordre 2", en: "Use the 2nd-order half-life formula" }, detail: { fr: "$t_{1/2} = \\frac{1}{k[\\text{A}]_0} = \\frac{1}{0{,}50 \\times 0{,}20} = 10\\text{ s}$.", en: "$t_{1/2} = 1 / 0.10 = 10\\text{ s}$." } }
            ],
            conclusion: { fr: "$t_{1/2} = 10\\text{ s}$.", en: "$t_{1/2} = 10\\text{ s}$." }
          },
          exercises: [
            { question: { fr: "Ordre 0 : $[\\text{A}]_0 = 0{,}4\\text{ mol}\\cdot\\text{L}^{-1}$, $k = 0{,}02\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. Calculer $t_{1/2}$ (en $\\text{s}$).", en: "0th-order $t_{1/2}$ (s) for $[\\text{A}]_0 = 0.4, k = 0.02$?" }, answers: ["10"], hint: { fr: "$0{,}4 / (2 \\times 0{,}02)$.", en: "$10\\text{ s}$." }, solution: { fr: "$10\\text{ s}$.", en: "$10\\text{ s}$." } },
            { question: { fr: "Ordre 1 : si $t_{1/2} = 5\\text{ min}$, quelle fraction (en $\\%$) de réactif reste-t-il après $15\\text{ min}$ ?", en: "1st-order ($t_{1/2}=5\\text{ min}$): percentage left after $15\\text{ min}$?" }, answers: ["12.5", "12,5"], hint: { fr: "$3$ demi-vies : $100 / 8 = 12{,}5\\%$.", en: "$12.5\\%$." }, solution: { fr: "$12{,}5\\%$.", en: "$12.5\\%$." } },
            { question: { fr: "Ordre 2 : $[\\text{A}]_0 = 0{,}5\\text{ mol}\\cdot\\text{L}^{-1}$, $k = 0{,}1\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$. Calculer $t_{1/2}$ (en $\\text{s}$).", en: "2nd-order $t_{1/2}$ (s) for $[\\text{A}]_0=0.5, k=0.1$?" }, answers: ["20"], hint: { fr: "$1 / (0{,}1 \\times 0{,}5)$.", en: "$20\\text{ s}$." }, solution: { fr: "$20\\text{ s}$.", en: "$20\\text{ s}$." } },
            { question: { fr: "Pour un ordre 2, si on double $[\\text{A}]_0$, par quel facteur $t_{1/2}$ est-il divisé ?", en: "For 2nd order, doubling $[\\text{A}]_0$ divides $t_{1/2}$ by what factor?" }, answers: ["2"], hint: { fr: "$t_{1/2} \\propto 1/[\\text{A}]_0$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour un ordre 1, si on double $[\\text{A}]_0$, par quel facteur $t_{1/2}$ est-il multiplié ?", en: "For 1st order, doubling $[\\text{A}]_0$ multiplies $t_{1/2}$ by what factor?" }, answers: ["1"], hint: { fr: "Indépendant de $[\\text{A}]_0$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Ordre global de $v = k[\\text{A}]^2[\\text{B}]$ ?", en: "Overall order of $v = k[\\text{A}]^2[\\text{B}]$?" }, answers: ["3"], hint: { fr: "$2 + 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si $\\text{B}$ est en très large excès dans $v = k[\\text{A}][\\text{B}]$, quel est l'ordre apparent (dégénérescence de l'ordre) ?", en: "Apparent order of $v = k[\\text{A}][\\text{B}]$ when $\\text{B}$ is in huge excess?" }, answers: ["1"], hint: { fr: "$k_{\\text{app}} = k[\\text{B}]_0$, ordre $1$ en A.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Dans l'ordre 0, après $2 t_{1/2}$, quelle fraction de $[\\text{A}]_0$ reste-t-il ?", en: "In 0th-order kinetics, how much of $[\\text{A}]_0$ remains at $t = 2 t_{1/2}$?" }, answers: ["0"], hint: { fr: "Réaction totalement terminée à $t = [\\text{A}]_0 / k = 2t_{1/2}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "D'après Arrhenius, quand $T$ augmente, $k(T)$ augmente (1) ou diminue (0) ?", en: "By Arrhenius, as $T$ increases, does $k(T)$ increase (1) or decrease (0)?" }, answers: ["1"], hint: { fr: "Augmente.", en: "Increases (1)." }, solution: { fr: "$1$ (augmente).", en: "$1$." } },
            { question: { fr: "Dans l'AEQS, la dérivée temporelle de la concentration de l'intermédiaire réactionnel est posée nulle : vrai (1) ou faux (0) ?", en: "In QSSA, is $d[I^*]/dt \\approx 0$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Ordre 2 : $[\\text{A}]_0 = 0{,}25, k = 0{,}2$. Calculer $t_{1/2}$ (en $\\text{s}$).", en: "2nd-order $t_{1/2}$ (s) for $[\\text{A}]_0=0.25, k=0.2$?" }, answers: ["20"], hint: { fr: "$1 / 0{,}05$.", en: "$20\\text{ s}$." }, solution: { fr: "$20\\text{ s}$.", en: "$20\\text{ s}$." } },
        { question: { fr: "Ordre 0 : $[\\text{A}]_0 = 1{,}0, k = 0{,}05$. Calculer $t_{1/2}$ (en $\\text{s}$).", en: "0th-order $t_{1/2}$ (s) for $[\\text{A}]_0=1.0, k=0.05$?" }, answers: ["10"], hint: { fr: "$1 / 0{,}1$.", en: "$10\\text{ s}$." }, solution: { fr: "$10\\text{ s}$.", en: "$10\\text{ s}$." } },
        { question: { fr: "Pour une réaction d'ordre 1, $\\ln([\\text{A}](t))$ en fonction de $t$ est une droite de pente $-k$ : vrai (1) ou faux (0) ?", en: "In 1st-order kinetics, is $\\ln[\\text{A}]$ vs $t$ linear with slope $-k$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Pour une réaction d'ordre 2, quelle grandeur varie linéairement avec $t$ : $1/[\\text{A}]$ (1) ou $\\ln[\\text{A}]$ (0) ?", en: "For 2nd order, is $1/[\\text{A}]$ (1) or $\\ln[\\text{A}]$ (0) linear in $t$?" }, answers: ["1"], hint: { fr: "$1/[\\text{A}] = 1/[\\text{A}]_0 + kt$.", en: "$1/[\\text{A}]$ (1)." }, solution: { fr: "$1$ ($1/[\\text{A}]$).", en: "$1$." } },
        { question: { fr: "Pour un ordre 0, si on double $[\\text{A}]_0$, $t_{1/2}$ est multiplié par combien ?", en: "For 0th order, doubling $[\\text{A}]_0$ multiplies $t_{1/2}$ by what factor?" }, answers: ["2"], hint: { fr: "$t_{1/2} = [\\text{A}]_0/(2k)$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },

  // 13. PCSI — Solutions aqueuses : acides-bases, précipitation (Ks) et Nernst
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-solutions-aq",
      title: { fr: "Solutions aqueuses : acides-bases, précipitation ($K_s$) et Nernst", en: "Aqueous Solutions: Acid-Base, Precipitation ($K_s$) & Nernst" },
      subtitle: { fr: "Diagrammes de prédominance, méthode de la réaction prépondérante (RP), solubilité $s$, $K_s$ et formule de Nernst", en: "Predominance diagrams, dominant-reaction method, solubility product $K_s$ & Nernst equation" },
      diagram: "predominance",
      sections: [
        {
          title: { fr: "1. Acides-bases (RP), équilibres de précipitation ($K_s$) et loi de Nernst", en: "1. Acid-Base Equilibria, Solubility Product ($K_s$) & Nernst Law" },
          content: {
            fr: "**1. Acides-bases et méthode de la réaction prépondérante (RP) :**\n$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]}$. On repère la réaction de plus grande constante $K^\\circ = 10^{\\text{p}K_{a,\\text{base}} - \\text{p}K_{a,\\text{acide}}}$ (règle du $\\gamma$) et on vérifie les hypothèses sur les espèces minoritaires.\n\n**2. Équilibres de précipitation ($K_s$) :**\nPour $\\text{AgCl}_{(s)} \\rightleftharpoons \\text{Ag}^+ + \\text{Cl}^-$, le produit de solubilité vaut $K_s = [\\text{Ag}^+][\\text{Cl}^-] = s^2$ (il y a précipitation dès que $Q_r > K_s$ ; effet d'ion commun diminue $s$).\n\n**3. Oxydoréduction et formule de Nernst (à $298\\text{ K}$) :**\n$$E = E^\\circ + \\frac{0{,}06}{n}\\log_{10}\\left(\\frac{a(\\text{Ox})}{a(\\text{Red})}\\right).$$",
            en: "**1. Acid-Base:** Henderson-Hasselbalch $\\text{pH} = \\text{p}K_a + \\log([\\text{A}^-]/[\\text{AH}])$, dominant reaction rule. **2. Precipitation:** $K_s = [\\text{Ag}^+][\\text{Cl}^-] = s^2$, precipitation if $Q_r > K_s$. **3. Nernst ($298\\text{ K}$):** $E = E^\\circ + (0.06/n)\\log(a(\\text{Ox})/a(\\text{Red}))$."
          },
          tip: { fr: "Pour un sel de type $\\text{AB}_2$ (comme $\\text{PbI}_2 \\rightleftharpoons \\text{Pb}^{2+} + 2\\text{I}^-$), n'oublie pas le facteur $4$ : $K_s = s \\cdot (2s)^2 = 4s^3$ !", en: "For an $\\text{AB}_2$ salt ($\\text{PbI}_2$), don't forget the factor $4$: $K_s = s(2s)^2 = 4s^3$!" },
          formula: "$$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]} \\; ; \\; K_s = s^2 \\; (\\text{AB}) \\; ; \\; E = E^\\circ + \\frac{0{,}06}{n}\\log\\frac{a(\\text{Ox})}{a(\\text{Red})}$$",
          example: {
            problem: { fr: "Le chlorure d'argent a $K_s = 10^{-10}$. Calculer sa solubilité $s$ dans l'eau pure (en $\\text{mol}\\cdot\\text{L}^{-1}$, sous forme $10^{-k}$ : donner $k$).", en: "Silver chloride has $K_s = 10^{-10}$. Find $k$ where solubility in pure water is $s = 10^{-k}\\text{ mol/L}$." },
            steps: [
              { title: { fr: "Résoudre $s^2 = K_s$", en: "Solve $s^2 = K_s$" }, detail: { fr: "$s = \\sqrt{K_s} = \\sqrt{10^{-10}} = 10^{-5}\\text{ mol}\\cdot\\text{L}^{-1}$, donc $k = 5$.", en: "$s = 10^{-5}\\text{ mol/L} \\implies k = 5$." } }
            ],
            conclusion: { fr: "$s = 10^{-5}\\text{ mol}\\cdot\\text{L}^{-1}$ ($k = 5$).", en: "$s = 10^{-5}\\text{ mol/L}$." }
          },
          exercises: [
            { question: { fr: "Pour $\\text{p}K_a = 4{,}8$ et $[\\text{A}^-] = 10[\\text{AH}]$, calculer le $\\text{pH}$.", en: "Find $\\text{pH}$ if $\\text{p}K_a = 4.8$ and $[\\text{A}^-] = 10[\\text{AH}]$." }, answers: ["5.8", "5,8"], hint: { fr: "$4{,}8 + \\log(10) = 5{,}8$.", en: "$5.8$." }, solution: { fr: "$5{,}8$.", en: "$5.8$." } },
            { question: { fr: "Pour $\\text{AB}$ de $K_s = 10^{-8}$, solubilité $s = 10^{-k}$ : que vaut $k$ ?", en: "For $\\text{AB}$ with $K_s = 10^{-8}$, find $k$ in $s = 10^{-k}$." }, answers: ["4"], hint: { fr: "$\\sqrt{10^{-8}} = 10^{-4}$.", en: "$4$." }, solution: { fr: "$k = 4$.", en: "$4$." } },
            { question: { fr: "Si $\\text{p}K_s = 12$ pour un sel $\\text{AB}$, que vaut $-\\log(s)$ ?", en: "If $\\text{p}K_s = 12$ for $\\text{AB}$, find $-\\log(s)$." }, answers: ["6"], hint: { fr: "$\\text{p}K_s / 2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Pour $\\text{AB}_2$ ($K_s = 4s^3$), si $s = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$, calculer $K_s / 10^{-6}$.", en: "For $\\text{AB}_2$ ($K_s = 4s^3$) with $s = 10^{-2}$, find $K_s / 10^{-6}$." }, answers: ["4"], hint: { fr: "$4 \\times 10^{-6}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Loi de Nernst ($n = 2$, $E^\\circ = 0{,}34\\text{ V}$, $[\\text{Cu}^{2+}] = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$). Calculer $E$ (en $\\text{V}$).", en: "Nernst ($n=2, E^\\circ=0.34\\text{ V}, [\\text{Cu}^{2+}]=10^{-2}$). Find $E$ (V)." }, answers: ["0.28", "0,28"], hint: { fr: "$0{,}34 + 0{,}03 \\times (-2) = 0{,}28\\text{ V}$.", en: "$0.28\\text{ V}$." }, solution: { fr: "$0{,}28\\text{ V}$.", en: "$0.28\\text{ V}$." } },
            { question: { fr: "Loi de Nernst ($n = 1$, $E^\\circ = 0{,}77\\text{ V}$, $[\\text{Fe}^{3+}]/[\\text{Fe}^{2+}] = 10$). Calculer $E$ (en $\\text{V}$).", en: "Nernst ($n=1, E^\\circ=0.77\\text{ V}$, ratio $= 10$). Find $E$ (V)." }, answers: ["0.83", "0,83"], hint: { fr: "$0{,}77 + 0{,}06$.", en: "$0.83\\text{ V}$." }, solution: { fr: "$0{,}83\\text{ V}$.", en: "$0.83\\text{ V}$." } },
            { question: { fr: "Constante $K^\\circ = 10^{\\Delta\\text{p}K_a}$ : si $\\text{p}K_{a1} = 4$ et $\\text{p}K_{a2} = 9$, exposant de $10$ pour la réaction spontanée ?", en: "For $\\text{p}K_{a1}=4$ and $\\text{p}K_{a2}=9$, find the exponent in $K^\\circ = 10^k$." }, answers: ["5"], hint: { fr: "$9 - 4 = 5$.", en: "$5$." }, solution: { fr: "$5$ ($K^\\circ = 10^5$).", en: "$5$." } },
            { question: { fr: "L'ajout d'un ion commun (ex : $\\text{NaCl}$ dans $\\text{AgCl}$) diminue-t-il la solubilité $s$ : oui (1) ou non (0) ?", en: "Does the common-ion effect decrease solubility $s$: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Oui (déplacement vers le précipité).", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
            { question: { fr: "À $298\\text{ K}$, le produit ionique de l'eau $K_e = 10^{-14}$ donne un pH neutre égal à combien ?", en: "Neutral pH of pure water at $298\\text{ K}$?" }, answers: ["7"], hint: { fr: "$14 / 2 = 7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
            { question: { fr: "Si $Q_r > K_s$, le précipité se forme-t-il : oui (1) ou non (0) ?", en: "If $Q_r > K_s$, does precipitation occur: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Solution sursaturée $\\implies$ précipitation.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour $\\text{p}K_a = 9{,}2$ et $[\\text{A}^-] = 0{,}1[\\text{AH}]$, calculer le $\\text{pH}$.", en: "Find $\\text{pH}$ if $\\text{p}K_a=9.2$ and $[\\text{A}^-]=0.1[\\text{AH}]$." }, answers: ["8.2", "8,2"], hint: { fr: "$9{,}2 - 1$.", en: "$8.2$." }, solution: { fr: "$8{,}2$.", en: "$8.2$." } },
        { question: { fr: "Pour $\\text{AgCl}$ ($K_s = 10^{-10}$) en présence de $[\\text{Cl}^-] = 10^{-2}$, que vaut $k$ dans $s = 10^{-k}$ ?", en: "Solubility $10^{-k}$ of $\\text{AgCl}$ ($K_s=10^{-10}$) in $10^{-2}\\text{ mol/L}$ $\\text{Cl}^-$?" }, answers: ["8"], hint: { fr: "$s = 10^{-10}/10^{-2} = 10^{-8}$.", en: "$8$." }, solution: { fr: "$k = 8$.", en: "$8$." } },
        { question: { fr: "Nernst ($n=2, E^\\circ = -0{,}76\\text{ V}, [\\text{Zn}^{2+}] = 10^{-2}$). Calculer $E$ (en $\\text{V}$).", en: "Nernst ($n=2, E^\\circ=-0.76\\text{ V}, [\\text{Zn}^{2+}]=10^{-2}$). Find $E$ (V)." }, answers: ["-0.82", "-0,82"], hint: { fr: "$-0{,}76 - 0{,}06$.", en: "$-0.82\\text{ V}$." }, solution: { fr: "$-0{,}82\\text{ V}$.", en: "$-0.82\\text{ V}$." } },
        { question: { fr: "Une réaction de constante $K^\\circ = 10^6 > 10^4$ est-elle considérée comme quasi-totale : oui (1) ou non (0) ?", en: "Is $K^\\circ = 10^6 > 10^4$ considered essentially complete: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
        { question: { fr: "Dans une solution tampon ($[\\text{A}^-] = [\\text{AH}]$), $\\text{pH} = \\text{p}K_a$ : vrai (1) ou faux (0) ?", en: "In an equimolar buffer, is $\\text{pH} = \\text{p}K_a$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 14. MP — Magnétostatique et théorème d'Ampère (séparé d'Électrostatique / Gauss)
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-magnetostatique",
      title: { fr: "Magnétostatique et théorème d'Ampère", en: "Magnetostatics & Ampère's Law" },
      subtitle: { fr: "Symétries des courants (pseudovecteur $\\vec{B}$), théorème d'Ampère (fil, solénoïde, câble coaxial), inductance $L$ et énergie $u_m$", en: "Current symmetries, Ampère's law (wire, solenoid, coaxial cable), inductance $L$ & magnetic energy" },
      diagram: "laplace",
      sections: [
        {
          title: { fr: "1. Symétries de $\\vec{B}$, théorème d'Ampère et énergie magnétique", en: "1. Symmetries of $\\vec{B}$, Ampère's Law & Magnetic Energy" },
          content: {
            fr: "**Symétries du champ magnétique (vecteur axial) :**\n$\\vec{B}$ est **perpendiculaire** à tout plan de symétrie $\\Pi_s$ des courants et **contenu** dans tout plan d'antisymétrie $\\Pi_a$.\n\n**Théorème d'Ampère :**\n$$\\oint_{\\mathcal{C}} \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enlacé}} \\qquad (\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H}\\cdot\\text{m}^{-1}).$$\n- **Fil rectiligne infini** : $B(r) = \\frac{\\mu_0 I}{2\\pi r}$ (orthoradial).\n- **Solénoïde infini** ($n$ spires/m) : $B = \\mu_0 n I$ à l'intérieur, $0$ à l'extérieur ; inductance propre $L = \\mu_0 n^2 \\mathcal{V}$ et densité d'énergie $u_m = \\frac{B^2}{2\\mu_0}$.",
            en: "**Symmetries of $\\vec{B}$:** Perpendicular to current symmetry planes, inside antisymmetry planes. **Ampère's law:** $\\oint \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enc}}$ (wire $B = \\mu_0 I/(2\\pi r)$, solenoid $B = \\mu_0 n I$, $L = \\mu_0 n^2 \\mathcal{V}$, $u_m = B^2/(2\\mu_0)$)."
          },
          tip: { fr: "Ne confonds jamais $\\vec{E}$ et $\\vec{B}$ sur les symétries : $\\vec{E}$ est **dans** $\\Pi_s$, tandis que $\\vec{B}$ est **perpendiculaire** à $\\Pi_s$ !", en: "$\\vec{E}$ lies **in** a symmetry plane $\\Pi_s$, whereas $\\vec{B}$ is **perpendicular** to $\\Pi_s$!" },
          formula: "$$\\oint_{\\mathcal{C}} \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enl}} \\quad ; \\quad B_{\\text{fil}} = \\frac{\\mu_0 I}{2\\pi r} \\quad ; \\quad B_{\\text{sol}} = \\mu_0 n I \\quad ; \\quad u_m = \\frac{B^2}{2\\mu_0}$$",
          example: {
            problem: { fr: "Calculer le champ $B$ (en $\\mu\\text{T}$) à $r = 0{,}04\\text{ m}$ d'un fil infini parcouru par $I = 8\\text{ A}$ ($\\mu_0 / (2\\pi) = 2\\times 10^{-7}$).", en: "Compute $B$ ($\\mu\\text{T}$) at $r = 0.04\\text{ m}$ from an infinite wire carrying $8\\text{ A}$." },
            steps: [
              { title: { fr: "Appliquer $B = \\frac{\\mu_0 I}{2\\pi r}$", en: "Apply the infinite-wire formula" }, detail: { fr: "$B = \\frac{2 \\times 10^{-7} \\times 8}{0{,}04} = 4 \\times 10^{-5}\\text{ T} = 40\\,\\mu\\text{T}$.", en: "$B = 40\\,\\mu\\text{T}$." } }
            ],
            conclusion: { fr: "$B = 40\\,\\mu\\text{T}$.", en: "$B = 40\\,\\mu\\text{T}$." }
          },
          exercises: [
            { question: { fr: "Champ $B$ (en $\\mu\\text{T}$) à $r = 0{,}1\\text{ m}$ d'un fil infini parcouru par $I = 5\\text{ A}$ ?", en: "Field $B$ ($\\mu\\text{T}$) at $r=0.1\\text{ m}$ from a $5\\text{ A}$ wire?" }, answers: ["10"], hint: { fr: "$2 \\times 10^{-7} \\times 5 / 0{,}1$.", en: "$10\\,\\mu\\text{T}$." }, solution: { fr: "$10\\,\\mu\\text{T}$.", en: "$10\\,\\mu\\text{T}$." } },
            { question: { fr: "Champ $B$ à l'extérieur d'un solénoïde infini (en $\\text{T}$) ?", en: "Field $B$ outside an infinite solenoid (T)?" }, answers: ["0"], hint: { fr: "Nul à l'extérieur.", en: "$0$." }, solution: { fr: "$0\\text{ T}$.", en: "$0$." } },
            { question: { fr: "Champ $B$ à l'extérieur d'un câble coaxial parcouru par $+I$ et $-I$ (en $\\text{T}$) ?", en: "Field $B$ outside a coaxial cable carrying $+I$ and $-I$?" }, answers: ["0"], hint: { fr: "$I_{\\text{enl}} = 0$.", en: "$0$." }, solution: { fr: "$0\\text{ T}$.", en: "$0$." } },
            { question: { fr: "Si on double $n$ (spires/m) d'un solénoïde à volume constant, par quel facteur $L = \\mu_0 n^2 \\mathcal{V}$ est-elle multipliée ?", en: "Doubling $n$ at fixed volume multiplies solenoid inductance $L$ by what factor?" }, answers: ["4"], hint: { fr: "$2^2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Si $B$ est multiplié par $3$, par quel facteur la densité d'énergie $u_m = B^2/(2\\mu_0)$ est-elle multipliée ?", en: "Tripling $B$ multiplies $u_m = B^2/(2\\mu_0)$ by what factor?" }, answers: ["9"], hint: { fr: "$3^2 = 9$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Que vaut toujours le flux magnétique $\\oiint_\\Sigma \\vec{B}\\cdot d\\vec{S}$ à travers une surface fermée ($\\operatorname{div}\\vec{B} = 0$) ?", en: "Total magnetic flux through any closed surface?" }, answers: ["0"], hint: { fr: "Flux conservatif.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Dans un fil cylindrique de rayon $R$ parcouru par un courant volumique uniforme, $B(r)$ à l'intérieur ($r < R$) est proportionnel à $r$ (1) ou à $1/r$ (0) ?", en: "Inside a uniform cylindrical wire ($r < R$), is $B(r)$ proportional to $r$ (1) or $1/r$ (0)?" }, answers: ["1"], hint: { fr: "$I_{\\text{enl}} \\propto r^2 \\implies B \\propto r$.", en: "Proportional to $r$ (1)." }, solution: { fr: "$1$ ($\\propto r$).", en: "$1$." } },
            { question: { fr: "Par symétrie, $\\vec{B}$ est-il perpendiculaire (1) ou parallèle (0) à un plan de symétrie $\\Pi_s$ des courants ?", en: "Is $\\vec{B}$ perpendicular (1) or parallel (0) to a current symmetry plane?" }, answers: ["1"], hint: { fr: "Pseudovecteur.", en: "Perpendicular (1)." }, solution: { fr: "$1$ (perpendiculaire).", en: "$1$." } },
            { question: { fr: "Champ $B$ (en $\\mu\\text{T}$) à $r = 0{,}02\\text{ m}$ d'un fil infini parcouru par $I = 3\\text{ A}$ ?", en: "Field $B$ ($\\mu\\text{T}$) at $r=0.02\\text{ m}$ from a $3\\text{ A}$ wire?" }, answers: ["30"], hint: { fr: "$2 \\times 10^{-7} \\times 3 / 0{,}02$.", en: "$30\\,\\mu\\text{T}$." }, solution: { fr: "$30\\,\\mu\\text{T}$.", en: "$30\\,\\mu\\text{T}$." } },
            { question: { fr: "Dans un tore de rayon moyen $R$ comportant $N$ spires ($I$), Ampère donne $B = \\frac{\\mu_0 N I}{2\\pi R}$. Si $N$ et $R$ doublent tous les deux, $B$ est multiplié par combien ?", en: "In a toroid ($B = \\mu_0 NI / (2\\pi R)$), if both $N$ and $R$ double, $B$ multiplies by what factor?" }, answers: ["1"], hint: { fr: "$2 / 2 = 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Champ $B$ (en $\\mu\\text{T}$) à $r = 0{,}05\\text{ m}$ d'un fil infini ($I = 10\\text{ A}$) ?", en: "Field $B$ ($\\mu\\text{T}$) at $r=0.05\\text{ m}$ from a $10\\text{ A}$ wire?" }, answers: ["40"], hint: { fr: "$2\\times 10^{-7}\\times 10/0{,}05$.", en: "$40\\,\\mu\\text{T}$." }, solution: { fr: "$40\\,\\mu\\text{T}$.", en: "$40\\,\\mu\\text{T}$." } },
        { question: { fr: "Si $n$ triple dans un solénoïde à volume fixe, $L$ est multipliée par combien ?", en: "Tripling $n$ multiplies solenoid inductance by what factor?" }, answers: ["9"], hint: { fr: "$3^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Flux de $\\vec{B}$ à travers une sphère fermée entourant un aimant ?", en: "Magnetic flux through a closed sphere around a magnet?" }, answers: ["0"], hint: { fr: "$\\operatorname{div}\\vec{B} = 0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Deux fils parallèles parcourus par des courants de même sens s'attirent (1) ou se repoussent (0) ?", en: "Do parallel wires with currents in the same direction attract (1) or repel (0)?" }, answers: ["1"], hint: { fr: "S'attirent par Laplace.", en: "Attract (1)." }, solution: { fr: "$1$ (s'attirent).", en: "$1$." } },
        { question: { fr: "Dans un plan d'antisymétrie $\\Pi_a$ des courants, $\\vec{B}$ est contenu dans $\\Pi_a$ : vrai (1) ou faux (0) ?", en: "Does $\\vec{B}$ lie inside an antisymmetry plane of currents: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 15. PC — Cinétique chimique complexe (Arrhenius et AEQS) (séparé de Chimie quantique CLOA)
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-cinetique-pc",
      title: { fr: "Cinétique chimique complexe : loi d'Arrhenius et AEQS", en: "Complex Chemical Kinetics: Arrhenius Law & QSSA" },
      subtitle: { fr: "Actes élémentaires (van 't Hoff), énergie d'activation $E_a$, intermédiaires réactionnels, AEQS et catalyse", en: "Elementary steps, activation energy $E_a$, reactive intermediates, QSSA & catalysis" },
      diagram: "cinetique",
      sections: [
        {
          title: { fr: "1. Mécanismes réactionnels, loi d'Arrhenius et AEQS", en: "1. Reaction Mechanisms, Arrhenius Law & QSSA" },
          content: {
            fr: "**Loi d'Arrhenius et catalyse :**\nLa constante de vitesse dépend de la température selon $k(T) = A\\exp\\left(-\\frac{E_a}{RT}\\right)$, soit $\\ln k = \\ln A - \\frac{E_a}{RT}$. Un catalyseur offre un nouveau chemin réactionnel d'énergie d'activation $E_a$ plus faible.\n\n**Approximation de l'État Quasi-Stationnaire (AEQS) :**\nPour tout **intermédiaire réactionnel** très réactif $I$ (radical, carbocation, complexe activé), sa concentration reste très faible et quasi-constante :\n$$\\frac{d[I]}{dt} \\approx 0.$$\nCombinée à la loi de van 't Hoff (pour un acte élémentaire, les ordres partiels égalent la molécularité), l'AEQS permet d'établir la loi de vitesse macroscopique (ex : mécanisme de Lindemann, réactions en chaîne).",
            en: "**Arrhenius law:** $k(T) = A e^{-E_a/(RT)}$; catalysts lower $E_a$. **QSSA:** For reactive intermediates $I$, $d[I]/dt \\approx 0$ yields the macroscopic rate law from elementary steps."
          },
          tip: { fr: "Pour vérifier une loi de vitesse issue de l'AEQS, teste toujours ses **régimes limites** (ex : $[B] \\to 0$ et $[B] \\to +\\infty$) et vérifie son homogénéité !", en: "Always check the limiting regimes and dimensional consistency of any rate law derived via QSSA!" },
          formula: "$$k(T) = A\\exp\\left(-\\frac{E_a}{RT}\\right) \\quad ; \\quad \\text{AEQS : } \\frac{d[I]}{dt} \\approx 0$$",
          example: {
            problem: { fr: "Dans $A \\rightleftharpoons I$ ($k_1, k_{-1}$) puis $I + B \\xrightarrow{k_2} P$, exprimer $[I]$ par l'AEQS puis $v = k_2[I][B]$.", en: "For $A \\rightleftharpoons I$ ($k_1, k_{-1}$) and $I+B \\xrightarrow{k_2} P$, find $[I]$ and $v$ via QSSA." },
            steps: [
              { title: { fr: "Appliquer $d[I]/dt = 0$", en: "Set $d[I]/dt = 0$" }, detail: { fr: "$k_1[A] - k_{-1}[I] - k_2[I][B] = 0 \\implies [I] = \\frac{k_1[A]}{k_{-1} + k_2[B]}$, d'où $v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$.", en: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$." } }
            ],
            conclusion: { fr: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$.", en: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$." }
          },
          exercises: [
            { question: { fr: "Ordre global de la loi de vitesse $v = k[A]^{3/2}[B]^{1/2}$ ?", en: "Overall order of $v = k[A]^{3/2}[B]^{1/2}$?" }, answers: ["2"], hint: { fr: "$3/2 + 1/2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si la pente de $\\ln k$ en fonction de $1/T$ vaut $-5000\\text{ K}$ ($R = 8{,}3\\text{ J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$), calculer $E_a$ (en $\\text{kJ}\\cdot\\text{mol}^{-1}$).", en: "If slope of $\\ln k$ vs $1/T$ is $-5000\\text{ K}$ ($R=8.3$), find $E_a$ (kJ/mol)." }, answers: ["41.5", "41,5"], hint: { fr: "$5000 \\times 8{,}3 / 1000$.", en: "$41.5\\text{ kJ/mol}$." }, solution: { fr: "$41{,}5\\text{ kJ}\\cdot\\text{mol}^{-1}$.", en: "$41.5\\text{ kJ/mol}$." } },
            { question: { fr: "Pour $A \\xrightarrow{k_1} I \\xrightarrow{k_2} P$, l'AEQS donne $[I] = (k_1/k_2)[A]$. Si $k_1 = 3, k_2 = 150, [A] = 0{,}5$, calculer $[I]$.", en: "For $A \\to I \\to P$ with $[I]=(k_1/k_2)[A]$, find $[I]$ if $k_1=3, k_2=150, [A]=0.5$." }, answers: ["0.01", "0,01"], hint: { fr: "$(3/150) \\times 0{,}5$.", en: "$0.01$." }, solution: { fr: "$0{,}01$.", en: "$0.01$." } },
            { question: { fr: "Dans $v = \\frac{k_1 k_2[A][B]}{k_{-1} + k_2[B]}$, quel est l'ordre en $B$ lorsque $k_2[B] \\gg k_{-1}$ ?", en: "Order in $B$ of $v = \\frac{k_1 k_2[A][B]}{k_{-1} + k_2[B]}$ when $k_2[B] \\gg k_{-1}$?" }, answers: ["0"], hint: { fr: "$v \\approx k_1[A]$ (indépendant de $[B]$).", en: "$0$." }, solution: { fr: "Ordre $0$.", en: "$0$." } },
            { question: { fr: "Dans la même loi $v = \\frac{k_1 k_2[A][B]}{k_{-1} + k_2[B]}$, quel est l'ordre global lorsque $k_2[B] \\ll k_{-1}$ ?", en: "Overall order when $k_2[B] \\ll k_{-1}$?" }, answers: ["2"], hint: { fr: "$v \\approx (k_1 k_2/k_{-1})[A][B]$ : ordre $1+1=2$.", en: "$2$." }, solution: { fr: "Ordre $2$.", en: "$2$." } },
            { question: { fr: "Pour un acte élémentaire $A + B \\to C$, quel est l'ordre partiel par rapport à $A$ (loi de van 't Hoff) ?", en: "Partial order in $A$ for elementary step $A + B \\to C$?" }, answers: ["1"], hint: { fr: "Coefficient stœchiométrique $= 1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Pour un acte élémentaire $2A \\to B$, quel est l'ordre partiel par rapport à $A$ ?", en: "Partial order in $A$ for elementary step $2A \\to B$?" }, answers: ["2"], hint: { fr: "Molécularité $= 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Un catalyseur abaisse-t-il l'énergie d'activation $E_a$ : oui (1) ou non (0) ?", en: "Does a catalyst lower activation energy $E_a$: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$." } },
            { question: { fr: "L'AEQS s'applique-t-elle aux réactifs initiaux (0) ou aux intermédiaires réactionnels très réactifs (1) ?", en: "Does QSSA apply to initial reactants (0) or reactive intermediates (1)?" }, answers: ["1"], hint: { fr: "Aux intermédiaires réactionnels.", en: "Intermediates (1)." }, solution: { fr: "$1$ (intermédiaires).", en: "$1$." } },
            { question: { fr: "Dans une réaction en chaîne radicalaire, la consommation nette d'un radical n'a lieu qu'à l'étape de rupture (1) ou de propagation (0) ?", en: "In a chain reaction, are radicals destroyed in termination (1) or propagation (0)?" }, answers: ["1"], hint: { fr: "Étape de rupture (terminaison).", en: "Termination (1)." }, solution: { fr: "$1$ (rupture).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Ordre global de $v = k[A][B]^{1/2}$ ?", en: "Overall order of $v = k[A][B]^{1/2}$?" }, answers: ["1.5", "1,5", "3/2"], hint: { fr: "$1 + 0{,}5$.", en: "$1.5$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
        { question: { fr: "Si la pente de $\\ln k$ vs $1/T$ vaut $-10\\,000\\text{ K}$ ($R = 8{,}3$), calculer $E_a$ (en $\\text{kJ}\\cdot\\text{mol}^{-1}$).", en: "Find $E_a$ (kJ/mol) if slope is $-10\\,000\\text{ K}$ ($R=8.3$)." }, answers: ["83"], hint: { fr: "$10 \\times 8{,}3$.", en: "$83\\text{ kJ/mol}$." }, solution: { fr: "$83\\text{ kJ}\\cdot\\text{mol}^{-1}$.", en: "$83\\text{ kJ/mol}$." } },
        { question: { fr: "Un catalyseur modifie-t-il l'enthalpie libre standard de réaction $\\Delta_r G^\\circ$ : oui (1) ou non (0) ?", en: "Does a catalyst change $\\Delta_r G^\\circ$: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Jamais (grandeur thermodynamique).", en: "No (0)." }, solution: { fr: "$0$ (non).", en: "$0$." } },
        { question: { fr: "Dans une cinétique de Michaelis-Menten $v = \\frac{v_{\\max}[S]}{K_M + [S]}$, que vaut $v / v_{\\max}$ lorsque $[S] = K_M$ ?", en: "In Michaelis-Menten kinetics, what is $v/v_{\\max}$ when $[S] = K_M$?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$K_M / (2K_M) = 0{,}5$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Dans une étape de propagation en chaîne, le nombre total de radicaux est conservé : vrai (1) ou faux (0) ?", en: "In a propagation step, is the total radical count conserved: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Un radical consommé, un radical régénéré.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 16. PC — Rayonnement thermique et corps noir (séparé d'Acoustique et de Fourier)
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-corps-noir",
      title: { fr: "Rayonnement thermique et corps noir (Stefan-Boltzmann et Wien)", en: "Thermal Radiation & Blackbody (Stefan-Boltzmann & Wien)" },
      subtitle: { fr: "Loi de Planck, émittance $M = \\sigma T^4$, loi du déplacement de Wien $\\lambda_{\\max} T = \\text{cte}$ et bilans radiatifs", en: "Planck's law, Stefan-Boltzmann $M = \\sigma T^4$, Wien's law & radiative equilibrium" },
      diagram: "photoelectrique",
      sections: [
        {
          title: { fr: "1. Corps noir, loi de Stefan-Boltzmann, loi de Wien et bilan radiatif", en: "1. Blackbody Radiation, Stefan-Boltzmann & Wien's Laws" },
          content: {
            fr: "**Rayonnement du corps noir à la température $T$ :**\nUn **corps noir** est un absorbeur parfait ($\\alpha = 1$) dont le rayonnement thermique à l'équilibre ne dépend que de $T$ :\n- **Loi de Stefan-Boltzmann** : émittance (puissance rayonnée par unité de surface) :\n$$M = \\sigma T^4 \\qquad (\\sigma = 5{,}67 \\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}), \\qquad u_{\\text{em}} = \\frac{4\\sigma}{c} T^4.$$\n- **Loi du déplacement de Wien** :\n$$\\lambda_{\\max} \\cdot T = 2{,}898 \\times 10^{-3}\\text{ m}\\cdot\\text{K} \\approx 2900\\,\\mu\\text{m}\\cdot\\text{K}.$$\n- **Bilan radiatif planétaire (albédo $A$)** : $\\pi R^2 (1 - A)\\Phi_{\\text{sol}} = 4\\pi R^2 \\sigma T_{\\text{éq}}^4$.",
            en: "**Blackbody radiation:** Stefan-Boltzmann $M = \\sigma T^4$ ($\\sigma = 5.67\\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$), Wien $\\lambda_{\\max} T \\approx 2900\\,\\mu\\text{m}\\cdot\\text{K}$, planetary radiative balance $(1-A)\\Phi_{\\text{sol}}/4 = \\sigma T_{\\text{eq}}^4$."
          },
          tip: { fr: "À cause de la puissance $T^4$, doubler la température absolue d'un corps noir multiplie la puissance rayonnée par **$2^4 = 16$** !", en: "Doubling a blackbody's absolute temperature multiplies its radiated power by **$2^4 = 16$**!" },
          formula: "$$M = \\sigma T^4 \\quad ; \\quad \\lambda_{\\max} T \\approx 2900\\,\\mu\\text{m}\\cdot\\text{K} \\quad ; \\quad \\frac{(1 - A)\\Phi_{\\text{sol}}}{4} = \\sigma T_{\\text{éq}}^4$$",
          example: {
            problem: { fr: "Estimer la longueur d'onde d'émission maximale $\\lambda_{\\max}$ (en $\\text{nm}$) du Soleil ($T = 5800\\text{ K}$) avec $\\lambda_{\\max} T = 2900\\,\\mu\\text{m}\\cdot\\text{K}$.", en: "Estimate the Sun's peak wavelength (nm) at $T = 5800\\text{ K}$." },
            steps: [
              { title: { fr: "Appliquer la loi de Wien", en: "Apply Wien's law" }, detail: { fr: "$\\lambda_{\\max} = \\frac{2900}{5800} = 0{,}50\\,\\mu\\text{m} = 500\\text{ nm}$.", en: "$\\lambda_{\\max} = 0.50\\,\\mu\\text{m} = 500\\text{ nm}$." } }
            ],
            conclusion: { fr: "$\\lambda_{\\max} \\approx 500\\text{ nm}$ (milieu du spectre visible).", en: "$\\lambda_{\\max} \\approx 500\\text{ nm}$." }
          },
          exercises: [
            { question: { fr: "Si $T$ double, par quel facteur la puissance rayonnée $M = \\sigma T^4$ est-elle multipliée ?", en: "Doubling $T$ multiplies blackbody power by what factor?" }, answers: ["16"], hint: { fr: "$2^4 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Si $T$ triple, par quel facteur $M = \\sigma T^4$ est-elle multipliée ?", en: "Tripling $T$ multiplies $M$ by what factor?" }, answers: ["81"], hint: { fr: "$3^4 = 81$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
            { question: { fr: "Avec $\\lambda_{\\max} T = 2900\\,\\mu\\text{m}\\cdot\\text{K}$, calculer $\\lambda_{\\max}$ (en $\\mu\\text{m}$) de la Terre à $290\\text{ K}$.", en: "Earth's peak wavelength ($\\mu\\text{m}$) at $290\\text{ K}$?" }, answers: ["10"], hint: { fr: "$2900 / 290$.", en: "$10\\,\\mu\\text{m}$." }, solution: { fr: "$10\\,\\mu\\text{m}$.", en: "$10\\,\\mu\\text{m}$." } },
            { question: { fr: "Température $T$ (en $\\text{K}$) d'une étoile dont le pic est à $\\lambda_{\\max} = 0{,}29\\,\\mu\\text{m}$ ?", en: "Star temperature (K) peaking at $0.29\\,\\mu\\text{m}$?" }, answers: ["10000"], hint: { fr: "$2900 / 0{,}29$.", en: "$10\\,000\\text{ K}$." }, solution: { fr: "$10\\,000\\text{ K}$.", en: "$10\\,000\\text{ K}$." } },
            { question: { fr: "Émittance $M = \\sigma T^4$ (en $\\text{W}\\cdot\\text{m}^{-2}$) à $T = 1000\\text{ K}$ ($\\sigma = 5{,}67\\times 10^{-8}$) ?", en: "Emittance $M$ ($\\text{W/m}^2$) at $1000\\text{ K}$?" }, answers: ["56700"], hint: { fr: "$5{,}67 \\times 10^4$.", en: "$56\\,700$." }, solution: { fr: "$56\\,700\\text{ W}\\cdot\\text{m}^{-2}$.", en: "$56\\,700$." } },
            { question: { fr: "Si $\\lambda_{\\max} = 1{,}0\\,\\mu\\text{m}$, calculer la température $T$ (en $\\text{K}$).", en: "Temperature (K) for $\\lambda_{\\max} = 1.0\\,\\mu\\text{m}$?" }, answers: ["2900"], hint: { fr: "$2900 / 1$.", en: "$2900\\text{ K}$." }, solution: { fr: "$2900\\text{ K}$.", en: "$2900\\text{ K}$." } },
            { question: { fr: "Dans le bilan radiatif planétaire, le rapport surface d'une sphère ($4\\pi R^2$) sur section interceptée ($\\pi R^2$) vaut combien ?", en: "Ratio of sphere surface area $4\\pi R^2$ to cross-section $\\pi R^2$?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Pour le fond diffus cosmologique ($T \\approx 2{,}9\\text{ K}$), calculer $\\lambda_{\\max}$ (en $\\text{mm}$, avec $2{,}9\\text{ mm}\\cdot\\text{K}$).", en: "CMB peak wavelength (mm) at $2.9\\text{ K}$?" }, answers: ["1", "1.0"], hint: { fr: "$2{,}9 / 2{,}9$.", en: "$1\\text{ mm}$." }, solution: { fr: "$1\\text{ mm}$.", en: "$1\\text{ mm}$." } },
            { question: { fr: "Un corps noir absorbe-t-il $100\\%$ du rayonnement incident ($\\alpha = 1$) : vrai (1) ou faux (0) ?", en: "Does a blackbody absorb $100\\%$ of incident radiation: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Par définition.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
            { question: { fr: "L'effet de serre atmosphérique augmente (1) ou diminue (0) la température de surface d'une planète ?", en: "Does the greenhouse effect raise (1) or lower (0) surface temperature?" }, answers: ["1"], hint: { fr: "Piège une partie de l'IR thermique réémis.", en: "Raises (1)." }, solution: { fr: "$1$ (augmente).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Si $T$ est divisée par $2$, par quel facteur $M = \\sigma T^4$ est-elle divisée ?", en: "Halving $T$ divides $M$ by what factor?" }, answers: ["16"], hint: { fr: "$2^4 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
        { question: { fr: "Longueur d'onde $\\lambda_{\\max}$ (en $\\mu\\text{m}$) à $T = 580\\text{ K}$ ?", en: "Peak wavelength ($\\mu\\text{m}$) at $580\\text{ K}$?" }, answers: ["5"], hint: { fr: "$2900 / 580$.", en: "$5\\,\\mu\\text{m}$." }, solution: { fr: "$5\\,\\mu\\text{m}$.", en: "$5\\,\\mu\\text{m}$." } },
        { question: { fr: "Une planète d'albédo $A = 0{,}3$ absorbe quelle fraction (en $\\%$) du flux solaire incident ?", en: "What percentage of solar flux is absorbed if albedo $A = 0.3$?" }, answers: ["70"], hint: { fr: "$1 - 0{,}3 = 70\\%$.", en: "$70\\%$." }, solution: { fr: "$70\\%$.", en: "$70\\%$." } },
        { question: { fr: "Si $T$ augmente, $\\lambda_{\\max}$ se déplace vers les petites longueurs d'onde (bleu) : vrai (1) ou faux (0) ?", en: "As $T$ rises, does $\\lambda_{\\max}$ shift to shorter wavelengths: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$\\lambda_{\\max} \\propto 1/T$.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "La loi de Planck a introduit les quanta d'énergie $E = nh\\nu$ pour expliquer le spectre du corps noir : vrai (1) ou faux (0) ?", en: "Did Planck introduce energy quanta $E = nh\\nu$ for blackbody radiation: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // 17. PSI — Milieux ferromagnétiques, circuits magnétiques (Hopkinson) et transformateur (séparé de Fourier)
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-ferromagnetisme",
      title: { fr: "Milieux ferromagnétiques, circuits magnétiques (Hopkinson) et transformateur", en: "Ferromagnetism, Magnetic Circuits (Hopkinson) & Transformers" },
      subtitle: { fr: "Cycle d'hystérésis (fer doux/dur), réluctance $\\mathcal{R}$, entrefer, loi d'Hopkinson $\\mathcal{R}\\Phi = NI$ et transformateur idéal", en: "Hysteresis loop, reluctance $\\mathcal{R}$, air gap, Hopkinson's law $\\mathcal{R}\\Phi = NI$ & ideal transformer" },
      diagram: "laplace",
      sections: [
        {
          title: { fr: "1. Ferromagnétisme, loi d'Hopkinson et transformateur monophasé", en: "1. Ferromagnetism, Hopkinson's Law & Single-Phase Transformer" },
          content: {
            fr: "**Matériaux ferromagnétiques et hystérésis :**\nUn matériau ferromagnétique possède une très grande perméabilité relative ($\\mu_r \\sim 10^3$) et canalise le flux magnétique. Les matériaux **doux** (cycle d'hystérésis étroit, faibles pertes fer) servent aux transformateurs et moteurs ; les **durs** (champ coercitif élevé) aux aimants permanents. Le feuilletage du noyau réduit les pertes par **courants de Foucault**.\n\n**Circuits magnétiques (loi d'Hopkinson) :**\nPour un tronçon de longueur $\\ell$, section $S$ et perméabilité $\\mu_0 \\mu_r$, la **réluctance** vaut $\\mathcal{R} = \\frac{\\ell}{\\mu_0 \\mu_r S}$ (entrefer d'air : $\\mathcal{R}_e = \\frac{e}{\\mu_0 S}$). Les réluctances en série s'additionnent :\n$$\\mathcal{R}_{\\text{tot}} \\Phi = N I \\qquad \\text{et} \\qquad L = \\frac{N^2}{\\mathcal{R}_{\\text{tot}}}.$$\n\n**Transformateur idéal ($N_1$ spires au primaire, $N_2$ au secondaire) :**\n$$m = \\frac{u_2}{u_1} = \\frac{N_2}{N_1}, \\qquad \\frac{i_2}{i_1} = -\\frac{N_1}{N_2}, \\qquad Z_1 = \\frac{Z_2}{m^2}.$$",
            en: "**Ferromagnetism:** Soft iron has narrow hysteresis loops; laminations suppress eddy currents. **Hopkinson's law:** $\\mathcal{R} = \\ell/(\\mu_0 \\mu_r S)$, $\\mathcal{R}_{\\text{tot}} \\Phi = NI$, $L = N^2/\\mathcal{R}_{\\text{tot}}$. **Ideal transformer:** $m = u_2/u_1 = N_2/N_1$, $Z_1 = Z_2/m^2$."
          },
          tip: { fr: "Analogie électrique exacte : $NI \\leftrightarrow E$ (f.m.m.), $\\Phi \\leftrightarrow I$ (flux) et $\\mathcal{R} \\leftrightarrow R$ (réluctance) ! Un mince entrefer domine souvent $\\mathcal{R}_{\\text{tot}}$ car $\\mu_r = 1$ dans l'air.", en: "Exact circuit analogy: $NI \\leftrightarrow E$, $\\Phi \\leftrightarrow I$, $\\mathcal{R} \\leftrightarrow R$! Even a tiny air gap often dominates total reluctance." },
          formula: "$$\\mathcal{R} = \\frac{\\ell}{\\mu_0 \\mu_r S} \\; ; \\; \\mathcal{R}_{\\text{tot}}\\Phi = NI \\; ; \\; L = \\frac{N^2}{\\mathcal{R}_{\\text{tot}}} \\; ; \\; \\frac{u_2}{u_1} = \\frac{N_2}{N_1}$$",
          example: {
            problem: { fr: "Un transformateur idéal ($N_1 = 400$, $N_2 = 100$) est alimenté sous $U_1 = 240\\text{ V}$ et alimente une charge consommant $I_2 = 8\\text{ A}$. Calculer $U_2$ et $I_1$.", en: "An ideal transformer ($N_1=400, N_2=100, U_1=240\\text{ V}$) supplies $I_2=8\\text{ A}$. Find $U_2$ and $I_1$." },
            steps: [
              { title: { fr: "Utiliser le rapport de transformation $m = N_2 / N_1$", en: "Apply turns ratio $m = N_2/N_1$" }, detail: { fr: "$m = 100 / 400 = 0{,}25$, donc $U_2 = m U_1 = 60\\text{ V}$ et $I_1 = m I_2 = 2\\text{ A}$ (puissance apparente conservée : $240\\times 2 = 60\\times 8 = 480\\text{ VA}$).", en: "$m = 0.25 \\implies U_2 = 60\\text{ V}$ and $I_1 = 2\\text{ A}$." } }
            ],
            conclusion: { fr: "$U_2 = 60\\text{ V}$ et $I_1 = 2\\text{ A}$.", en: "$U_2 = 60\\text{ V}$, $I_1 = 2\\text{ A}$." }
          },
          exercises: [
            { question: { fr: "Transformateur idéal : $N_1 = 500, N_2 = 100, U_1 = 230\\text{ V}$. Tension secondaire $U_2$ (en $\\text{V}$) ?", en: "Ideal transformer ($N_1=500, N_2=100, U_1=230\\text{ V}$): find $U_2$ (V)." }, answers: ["46"], hint: { fr: "$230 / 5$.", en: "$46\\text{ V}$." }, solution: { fr: "$46\\text{ V}$.", en: "$46\\text{ V}$." } },
            { question: { fr: "Dans le transformateur précédent ($m = 0{,}2$), si $I_2 = 10\\text{ A}$, calculer $I_1$ (en $\\text{A}$).", en: "For $m=0.2$ and $I_2=10\\text{ A}$, find $I_1$ (A)." }, answers: ["2"], hint: { fr: "$0{,}2 \\times 10$.", en: "$2\\text{ A}$." }, solution: { fr: "$2\\text{ A}$.", en: "$2\\text{ A}$." } },
            { question: { fr: "Impédance ramenée au primaire $Z_1 = Z_2 / m^2$ (en $\\Omega$) pour $Z_2 = 8\\,\\Omega$ et $m = 0{,}5$ ?", en: "Reflected impedance $Z_1 = Z_2/m^2$ ($\\Omega$) for $Z_2=8\\,\\Omega, m=0.5$?" }, answers: ["32"], hint: { fr: "$8 / 0{,}25$.", en: "$32\\,\\Omega$." }, solution: { fr: "$32\\,\\Omega$.", en: "$32\\,\\Omega$." } },
            { question: { fr: "Loi d'Hopkinson : $\\mathcal{R} = 2\\times 10^5\\text{ H}^{-1}$, $N = 100$ spires, $I = 4\\text{ A}$. Flux $\\Phi = NI/\\mathcal{R}$ (en $\\text{mWb}$) ?", en: "Hopkinson: $\\mathcal{R}=2\\times 10^5, N=100, I=4\\text{ A}$. Find $\\Phi$ (mWb)." }, answers: ["2"], hint: { fr: "$400 / (2\\times 10^5) = 2\\text{ mWb}$.", en: "$2\\text{ mWb}$." }, solution: { fr: "$2\\text{ mWb}$.", en: "$2\\text{ mWb}$." } },
            { question: { fr: "Inductance $L = N^2 / \\mathcal{R}$ (en $\\text{H}$) pour $N = 1000$ et $\\mathcal{R} = 2\\times 10^6\\text{ H}^{-1}$ ?", en: "Inductance $L = N^2/\\mathcal{R}$ (H) for $N=1000, \\mathcal{R}=2\\times 10^6$?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$10^6 / (2\\times 10^6)$.", en: "$0.5\\text{ H}$." }, solution: { fr: "$0{,}5\\text{ H}$.", en: "$0.5\\text{ H}$." } },
            { question: { fr: "Si on double le nombre de spires $N$ sur un circuit magnétique fixe, par quel facteur l'inductance $L$ est-elle multipliée ?", en: "Doubling turns $N$ multiplies inductance $L = N^2/\\mathcal{R}$ by what factor?" }, answers: ["4"], hint: { fr: "$2^2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Deux réluctances en série valent $\\mathcal{R}_1 = 3\\times 10^5$ et $\\mathcal{R}_2 = 7\\times 10^5\\text{ H}^{-1}$. Réluctance totale (en $10^5\\text{ H}^{-1}$) ?", en: "Total series reluctance (in $10^5\\text{ H}^{-1}$) of $3\\times 10^5$ and $7\\times 10^5$?" }, answers: ["10"], hint: { fr: "$3 + 7$.", en: "$10$." }, solution: { fr: "$10 \\times 10^5\\text{ H}^{-1}$.", en: "$10 \\times 10^5\\text{ H}^{-1}$." } },
            { question: { fr: "Un transformateur fonctionne-t-il en régime continu pur (0) ou uniquement en régime variable/alternatif (1) ?", en: "Does a transformer work with pure DC (0) or only AC/time-varying currents (1)?" }, answers: ["1"], hint: { fr: "Induction exige $d\\Phi/dt \\neq 0$.", en: "AC only (1)." }, solution: { fr: "$1$ (alternatif/variable).", en: "$1$." } },
            { question: { fr: "Pour limiter les courants de Foucault dans un noyau, on le feuillette en tôles isolées : vrai (1) ou faux (0) ?", en: "Are transformer cores laminated to reduce eddy currents: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
            { question: { fr: "Pour un aimant permanent, choisit-on un matériau ferromagnétique dur (1) ou doux (0) ?", en: "For a permanent magnet, choose a hard (1) or soft (0) ferromagnetic material?" }, answers: ["1"], hint: { fr: "Dur (forte aimantation rémanente et champ coercitif élevé).", en: "Hard (1)." }, solution: { fr: "$1$ (dur).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Transformateur idéal ($N_1=200, N_2=600, U_1=30\\text{ V}$). Tension $U_2$ (en $\\text{V}$) ?", en: "Ideal transformer ($N_1=200, N_2=600, U_1=30\\text{ V}$): find $U_2$ (V)." }, answers: ["90"], hint: { fr: "$30 \\times 3$.", en: "$90\\text{ V}$." }, solution: { fr: "$90\\text{ V}$.", en: "$90\\text{ V}$." } },
        { question: { fr: "Inductance $L = N^2/\\mathcal{R}$ (en $\\text{mH}$) pour $N = 200$ et $\\mathcal{R} = 4\\times 10^5\\text{ H}^{-1}$ ?", en: "Inductance (mH) for $N=200, \\mathcal{R}=4\\times 10^5$?" }, answers: ["100"], hint: { fr: "$40\\,000 / 400\\,000 = 0{,}1\\text{ H}$.", en: "$100\\text{ mH}$." }, solution: { fr: "$100\\text{ mH}$.", en: "$100\\text{ mH}$." } },
        { question: { fr: "Impédance ramenée $Z_1 = Z_2/m^2$ (en $\\Omega$) pour $Z_2 = 100\\,\\Omega$ et $m = 2$ ?", en: "Reflected impedance $Z_1$ ($\\Omega$) for $Z_2=100\\,\\Omega, m=2$?" }, answers: ["25"], hint: { fr: "$100 / 4$.", en: "$25\\,\\Omega$." }, solution: { fr: "$25\\,\\Omega$.", en: "$25\\,\\Omega$." } },
        { question: { fr: "L'aire du cycle d'hystérésis représente les pertes magnétiques volumiques par cycle : vrai (1) ou faux (0) ?", en: "Does hysteresis loop area equal energy loss per unit volume per cycle: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } },
        { question: { fr: "Dans un transformateur idéal, la puissance instantanée absorbée égale la puissance fournie ($u_1 i_1 + u_2 i_2 = 0$) : vrai (1) ou faux (0) ?", en: "In an ideal transformer, is instantaneous power conserved: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Vrai (rendement $100\\%$).", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  }
];
