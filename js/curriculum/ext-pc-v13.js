// Physique-Chimie v1.3 Final Curriculum Completion: 16 chapters (+6 Lycée -> 30, +10 Prépa -> 10/track = 80 total)
// Aligned with Hatier 2nde/1ère/Term, Dunod Physique Tout-en-Un PCSI/MP/PC/PSI, and H-Prépa Chimie PCSI
window.CurriculumPCExt_V13 = [
  // =========================================================================
  // LYCÉE — SECONDE (+2 -> 9 chapitres)
  // =========================================================================
  {
    yearId: "seconde",
    themeId: "2nde-pc-chimie",
    chapter: {
      id: "2nde-pc-identification",
      title: {
        fr: "Identification d'espèces chimiques, masse volumique et chromatographie",
        en: "Identifying Chemical Species, Density & Chromatography"
      },
      subtitle: {
        fr: "Corps purs vs mélanges, masse volumique $\\rho = m/V$, températures de changement d'état, tests chimiques et CCM ($R_f$)",
        en: "Pure substances vs mixtures, density $\\rho = m/V$, phase-change temperatures, chemical tests & TLC ($R_f$)"
      },
      diagram: "dilution",
      sections: [
        {
          title: {
            fr: "1. Corps pur, mélange, masse volumique et chromatographie sur couche mince (CCM)",
            en: "1. Pure Substance, Mixture, Density & Thin-Layer Chromatography (TLC)"
          },
          content: {
            fr: "**Corps pur vs mélange :**\nUn **corps pur** est constitué d'une seule espèce chimique ; ses températures de changement d'état ($T_{\\text{fus}}, T_{\\text{éb}}$) sont constantes (palier). Un **mélange** (homogène ou hétérogène) contient plusieurs espèces ; l'air sec est composé d'environ $78\\%$ de $\\text{N}_2$ et $21\\%$ de $\\text{O}_2$ en volume.\n\n**Masse volumique $\\rho$ et densité $d$ :**\n$$\\rho = \\frac{m}{V} \\quad (\\text{en kg}\\cdot\\text{m}^{-3} \\text{ ou g}\\cdot\\text{cm}^{-3}) \\qquad \\text{et} \\qquad d = \\frac{\\rho}{\\rho_{\\text{eau}}} \\quad (\\rho_{\\text{eau}} = 1{,}00\\text{ g}\\cdot\\text{cm}^{-3} = 1000\\text{ kg}\\cdot\\text{m}^{-3}).$$\n\n**Chromatographie sur couche mince (CCM) :**\nElle permet de séparer et d'identifier les constituants d'un mélange par migration dans un éluant. Chaque espèce est caractérisée par son **rapport frontal** (indépendant de la durée d'élution) :\n$$R_f = \\frac{h}{H} \\in [0, 1]$$\noù $h$ est la distance parcourue par la tache et $H$ la hauteur du front de l'éluant depuis la ligne de dépôt.\n\n**Tests caractéristiques classiques :**\n- **Eau ($\\text{H}_2\\text{O}$)** : le sulfate de cuivre anhydre blanc bleuit.\n- **Dioxyde de carbone ($\\text{CO}_2$)** : trouble l'eau de chaux.\n- **Dihydrogène ($\\text{H}_2$)** : petite détonation à l'approche d'une flamme.\n- **Dioxygène ($\\text{O}_2$)** : ravive une bûchette incandescente.",
            en: "**Pure substance vs mixture:**\nA **pure substance** contains a single chemical species with sharp melting/boiling temperatures ($T_{\\text{fus}}, T_{\\text{éb}}$). Dry air is roughly $78\\%$ $\\text{N}_2$ and $21\\%$ $\\text{O}_2$ by volume.\n\n**Density $\\rho$ and relative density $d$:**\n$$\\rho = \\frac{m}{V}, \\qquad d = \\frac{\\rho}{\\rho_{\\text{water}}} \\quad (\\rho_{\\text{water}} = 1.00\\text{ g}\\cdot\\text{cm}^{-3}).$$\n\n**Thin-Layer Chromatography (TLC):**\nSeparates and identifies species using their **retention factor**:\n$$R_f = \\frac{h}{H} \\in [0, 1]$$\nwhere $h$ is the spot travel distance and $H$ is the solvent-front distance from the baseline."
          },
          tip: {
            fr: "Sur un chromatogramme, un corps pur donne **une seule tache**, tandis qu'un mélange donne **plusieurs taches** sur la même verticale. Deux taches à la même hauteur ($R_f$ identique) correspondent à la même espèce chimique !",
            en: "On a TLC plate, a pure substance yields **one spot**, whereas a mixture yields **multiple vertical spots**. Identical heights ($R_f$) identify the same species!"
          },
          formula: "$$\\rho = \\frac{m}{V} \\quad ; \\quad d = \\frac{\\rho}{\\rho_{\\text{eau}}} \\quad ; \\quad R_f = \\frac{h}{H}$$",
          example: {
            problem: {
              fr: "Un cylindre métallique de volume $V = 20\\text{ cm}^3$ a une masse $m = 54\\text{ g}$. Calculer sa masse volumique $\\rho$ (en $\\text{g}\\cdot\\text{cm}^{-3}$) et l'identifier sachant que $\\rho_{\\text{Al}} = 2{,}7\\text{ g}\\cdot\\text{cm}^{-3}$ et $\\rho_{\\text{Fe}} = 7{,}9\\text{ g}\\cdot\\text{cm}^{-3}$.",
              en: "A metal cylinder of volume $V = 20\\text{ cm}^3$ has mass $m = 54\\text{ g}$. Compute its density $\\rho$ in $\\text{g}\\cdot\\text{cm}^{-3}$ and identify it ($\\rho_{\\text{Al}} = 2.7$, $\\rho_{\\text{Fe}} = 7.9\\text{ g}\\cdot\\text{cm}^{-3}$)."
            },
            steps: [
              {
                title: { fr: "Appliquer la formule de la masse volumique", en: "Apply the density formula" },
                detail: { fr: "$\\rho = \\frac{m}{V} = \\frac{54}{20} = 2{,}7\\text{ g}\\cdot\\text{cm}^{-3}$.", en: "$\\rho = \\frac{54}{20} = 2.7\\text{ g}\\cdot\\text{cm}^{-3}$." }
              },
              {
                title: { fr: "Comparer avec les valeurs tabulées", en: "Compare with reference values" },
                detail: { fr: "$\\rho = \\rho_{\\text{Al}} = 2{,}7\\text{ g}\\cdot\\text{cm}^{-3}$ : le métal est de l'aluminium.", en: "$\\rho = \\rho_{\\text{Al}}$: the metal is aluminum." }
              }
            ],
            conclusion: {
              fr: "La masse volumique vaut $\\rho = 2{,}7\\text{ g}\\cdot\\text{cm}^{-3}$ : il s'agit d'aluminium.",
              en: "The density is $\\rho = 2.7\\text{ g}\\cdot\\text{cm}^{-3}$ (aluminum)."
            }
          },
          exercises: [
            { question: { fr: "Masse volumique $\\rho = m/V$ (en $\\text{g}\\cdot\\text{cm}^{-3}$) d'un bloc de masse $m = 158\\text{ g}$ et de volume $V = 20\\text{ cm}^3$ ?", en: "Density $\\rho = m/V$ ($\\text{g/cm}^3$) for $m = 158\\text{ g}$ and $V = 20\\text{ cm}^3$?" }, answers: ["7.9", "7,9"], hint: { fr: "$158 / 20$.", en: "$158 / 20$." }, solution: { fr: "$7{,}9\\text{ g}\\cdot\\text{cm}^{-3}$.", en: "$7.9\\text{ g/cm}^3$." } },
            { question: { fr: "Masse $m = \\rho V$ (en $\\text{g}$) de $V = 250\\text{ mL}$ d'éthanol de masse volumique $\\rho = 0{,}8\\text{ g}\\cdot\\text{mL}^{-1}$ ?", en: "Mass $m = \\rho V$ (g) of $250\\text{ mL}$ of ethanol ($\\rho = 0.8\\text{ g/mL}$)?" }, answers: ["200"], hint: { fr: "$0{,}8 \\times 250$.", en: "$0.8 \\times 250$." }, solution: { fr: "$200\\text{ g}$.", en: "$200\\text{ g}$." } },
            { question: { fr: "Volume $V = m / \\rho$ (en $\\text{cm}^3$) occupé par $m = 54\\text{ g}$ d'aluminium ($\\rho = 2{,}7\\text{ g}\\cdot\\text{cm}^{-3}$) ?", en: "Volume $V = m/\\rho$ ($\\text{cm}^3$) of $54\\text{ g}$ of aluminum ($\\rho = 2.7\\text{ g/cm}^3$)?" }, answers: ["20"], hint: { fr: "$54 / 2{,}7$.", en: "$54 / 2.7$." }, solution: { fr: "$20\\text{ cm}^3$.", en: "$20\\text{ cm}^3$." } },
            { question: { fr: "Sur une CCM, une tache migre de $h = 3{,}6\\text{ cm}$ et le front de l'éluant de $H = 6{,}0\\text{ cm}$. Calculer le rapport frontal $R_f$.", en: "In TLC, a spot travels $h = 3.6\\text{ cm}$ and the solvent front $H = 6.0\\text{ cm}$. Compute $R_f$." }, answers: ["0.6", "0,6", "3/5"], hint: { fr: "$R_f = 3{,}6 / 6{,}0$.", en: "$3.6 / 6.0$." }, solution: { fr: "$R_f = 0{,}6$.", en: "$0.6$." } },
            { question: { fr: "Convertir $\\rho = 1{,}2\\text{ g}\\cdot\\text{cm}^{-3}$ en $\\text{kg}\\cdot\\text{m}^{-3}$.", en: "Convert $\\rho = 1.2\\text{ g/cm}^3$ to $\\text{kg/m}^3$." }, answers: ["1200"], hint: { fr: "$1\\text{ g}\\cdot\\text{cm}^{-3} = 1000\\text{ kg}\\cdot\\text{m}^{-3}$.", en: "Multiply by $1000$." }, solution: { fr: "$1200\\text{ kg}\\cdot\\text{m}^{-3}$.", en: "$1200\\text{ kg/m}^3$." } },
            { question: { fr: "Densité $d = \\rho / \\rho_{\\text{eau}}$ de l'huile de masse volumique $\\rho = 920\\text{ kg}\\cdot\\text{m}^{-3}$ ($\\rho_{\\text{eau}} = 1000\\text{ kg}\\cdot\\text{m}^{-3}$) ?", en: "Relative density $d$ of oil with $\\rho = 920\\text{ kg/m}^3$?" }, answers: ["0.92", "0,92"], hint: { fr: "$920 / 1000$.", en: "$920 / 1000$." }, solution: { fr: "$d = 0{,}92$ (flotte sur l'eau).", en: "$0.92$." } },
            { question: { fr: "Pourcentage volumique approximatif de diazote ($\\text{N}_2$) dans l'air sec (en $\\%$, valeur entière usuelle) ?", en: "Approximate volume percentage of $\\text{N}_2$ in dry air (%)?" }, answers: ["78"], hint: { fr: "Environ $78\\%$ de $\\text{N}_2$ et $21\\%$ de $\\text{O}_2$.", en: "About $78\\%$." }, solution: { fr: "$78\\%$.", en: "$78\\%$." } },
            { question: { fr: "Sur une CCM ($H = 8\\text{ cm}$), une espèce a un rapport frontal $R_f = 0{,}75$. Quelle hauteur $h$ (en $\\text{cm}$) atteint sa tache ?", en: "On a TLC plate ($H = 8\\text{ cm}$), a species has $R_f = 0.75$. Find spot height $h$ (cm)." }, answers: ["6"], hint: { fr: "$h = R_f \\times H = 0{,}75 \\times 8$.", en: "$0.75 \\times 8$." }, solution: { fr: "$6\\text{ cm}$.", en: "$6\\text{ cm}$." } },
            { question: { fr: "Volume d'eau (en $\\text{mL}$) pesant $m = 350\\text{ g}$ ($\\rho_{\\text{eau}} = 1{,}0\\text{ g}\\cdot\\text{mL}^{-1}$) ?", en: "Volume of water (mL) weighing $350\\text{ g}$?" }, answers: ["350"], hint: { fr: "$V = m / \\rho$.", en: "$V = m/\\rho$." }, solution: { fr: "$350\\text{ mL}$.", en: "$350\\text{ mL}$." } },
            { question: { fr: "Une chromatographie d'un dépôt X révèle 3 taches distinctes. X est-il un corps pur (0) ou un mélange (1) ?", en: "A TLC lane for sample X shows 3 spots. Is X a pure substance (0) or a mixture (1)?" }, answers: ["1"], hint: { fr: "Plusieurs taches = plusieurs espèces chimiques.", en: "Multiple spots mean a mixture." }, solution: { fr: "$1$ (mélange).", en: "$1$ (mixture)." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Masse volumique $\\rho$ (en $\\text{g}\\cdot\\text{cm}^{-3}$) pour $m = 90\\text{ g}$ et $V = 75\\text{ cm}^3$ ?", en: "Density ($\\text{g/cm}^3$) for $m=90\\text{ g}, V=75\\text{ cm}^3$?" }, answers: ["1.2", "1,2"], hint: { fr: "$90 / 75$.", en: "$90 / 75$." }, solution: { fr: "$1{,}2\\text{ g}\\cdot\\text{cm}^{-3}$.", en: "$1.2\\text{ g/cm}^3$." } },
        { question: { fr: "Rapport frontal $R_f$ si $h = 4{,}5\\text{ cm}$ et $H = 9{,}0\\text{ cm}$ ?", en: "TLC $R_f$ for $h=4.5\\text{ cm}, H=9.0\\text{ cm}$?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$4{,}5 / 9$.", en: "$4.5 / 9$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Masse (en $\\text{g}$) de $50\\text{ cm}^3$ de cuivre ($\\rho = 8{,}9\\text{ g}\\cdot\\text{cm}^{-3}$) ?", en: "Mass (g) of $50\\text{ cm}^3$ of copper ($\\rho = 8.9\\text{ g/cm}^3$)?" }, answers: ["445"], hint: { fr: "$8{,}9 \\times 50$.", en: "$8.9 \\times 50$." }, solution: { fr: "$445\\text{ g}$.", en: "$445\\text{ g}$." } },
        { question: { fr: "Un liquide de densité $d = 0{,}85$ est non miscible à l'eau. Se place-t-il au-dessus (1) ou en dessous (0) de l'eau ?", en: "An immiscible liquid with $d=0.85$ floats above water (1) or sinks below (0)?" }, answers: ["1"], hint: { fr: "$d < 1$ : moins dense que l'eau.", en: "$d < 1$ floats." }, solution: { fr: "$1$ (au-dessus).", en: "$1$ (above)." } },
        { question: { fr: "Pourcentage volumique approximatif de dioxygène ($\\text{O}_2$) dans l'air sec (en $\\%$) ?", en: "Approximate volume percentage of $\\text{O}_2$ in dry air (%)?" }, answers: ["21"], hint: { fr: "Environ un cinquième ($21\\%$).", en: "About $21\\%$." }, solution: { fr: "$21\\%$.", en: "$21\\%$." } }
      ]
    }
  },
  {
    yearId: "seconde",
    themeId: "2nde-pc-ondes-elec",
    chapter: {
      id: "2nde-pc-spectres-capteurs",
      title: {
        fr: "Spectres lumineux, dispersion et capteurs électriques",
        en: "Light Spectra, Dispersion & Electrical Sensors"
      },
      subtitle: {
        fr: "Domaine visible ($400\\text{–}800\\text{ nm}$), spectres continus et de raies, loi de Wien qualitative et caractéristiques de capteurs ($R(T)$)",
        en: "Visible range ($400\\text{–}800\\text{ nm}$), continuous & line spectra, thermal emission and resistive sensors ($R(T)$)"
      },
      diagram: "snell",
      sections: [
        {
          title: {
            fr: "1. Spectres d'émission, dispersion de la lumière et capteurs électriques",
            en: "1. Emission Spectra, Light Dispersion & Electrical Sensors"
          },
          content: {
            fr: "**Lumière monochromatique et polychromatique :**\nUne lumière **monochromatique** (laser) est caractérisée par une unique longueur d'onde dans le vide $\\lambda$. Le **domaine visible** s'étend de $\\lambda = 400\\text{ nm}$ (violet) à $\\lambda = 800\\text{ nm}$ (rouge). La célérité de la lumière dans le vide vaut $c = 3{,}00 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$, avec :\n$$\\lambda = \\frac{c}{f} \\quad \\text{et} \\quad \\text{indice de réfraction } n = \\frac{c}{v} \\ge 1.$$\nUn prisme est un milieu **dispersif** : son indice $n(\\lambda)$ dépend de $\\lambda$, ce qui décompose la lumière blanche.\n\n**Spectres d'émission :**\n- **Spectre continu d'origine thermique** (corps chaud) : plus la température $T$ est élevée, plus le spectre s'enrichit vers le violet/bleu.\n- **Spectre de raies d'émission** (gaz excité à basse pression) : ensemble discret de raies colorées formant la **signature unique** d'un élément chimique.\n\n**Capteurs électriques (CTN, photorésistance LDR) :**\nUn capteur convertit une grandeur physique (température $T$, éclairement $E$) en une grandeur électrique (résistance $R$, tension $U$). On utilise sa **courbe d'étalonnage** $U = f(T)$ ou $R = f(T)$ dans un pont diviseur :\n$$U_2 = U_0 \\frac{R_2}{R_1 + R_2}.$$",
            en: "**Monochromatic vs polychromatic light:**\nThe **visible spectrum** spans $\\lambda = 400\\text{ nm}$ (violet) to $800\\text{ nm}$ (red), with $c = 3.00 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$ and $\\lambda = c/f$. A prism is **dispersive**: $n(\\lambda)$ varies with wavelength.\n\n**Emission spectra:**\n- **Continuous thermal spectrum:** hotter bodies emit more blue/violet light.\n- **Line emission spectrum:** discrete lines uniquely identify an atomic element.\n\n**Electrical sensors (NTC thermistor, LDR):**\nA sensor converts temperature or illumination into resistance $R$ or voltage $U$, read via a voltage divider $U_2 = U_0 \\frac{R_2}{R_1 + R_2}$."
          },
          tip: {
            fr: "Retiens l'ordre des longueurs d'onde : **UV $< 400\\text{ nm} <$ Violet → Bleu → Vert → Jaune → Orange → Rouge $< 800\\text{ nm} <$ Infrarouge**.",
            en: "Remember the wavelength order: **UV $< 400\\text{ nm} <$ Violet → Red $< 800\\text{ nm} <$ IR**."
          },
          formula: "$$400\\text{ nm} \\le \\lambda_{\\text{visible}} \\le 800\\text{ nm} \\quad ; \\quad \\lambda = \\frac{c}{f} \\quad ; \\quad U_2 = U_0 \\frac{R_2}{R_1 + R_2}$$",
          example: {
            problem: {
              fr: "Un pont diviseur alimenté sous $U_0 = 5{,}0\\text{ V}$ associe en série une résistance fixe $R_1 = 1{,}0\\text{ k}\\Omega$ et une thermistance CTN dont la résistance vaut $R_2 = 1{,}5\\text{ k}\\Omega$ à $20^\\circ\\text{C}$. Calculer la tension $U_2$ aux bornes de la CTN.",
              en: "A voltage divider powered by $U_0 = 5.0\\text{ V}$ connects $R_1 = 1.0\\text{ k}\\Omega$ in series with an NTC thermistor of resistance $R_2 = 1.5\\text{ k}\\Omega$ at $20^\\circ\\text{C}$. Find $U_2$."
            },
            steps: [
              {
                title: { fr: "Utiliser la relation du pont diviseur de tension", en: "Use the voltage divider relation" },
                detail: { fr: "$U_2 = U_0 \\frac{R_2}{R_1 + R_2} = 5{,}0 \\times \\frac{1{,}5}{1{,}0 + 1{,}5} = 5{,}0 \\times \\frac{1{,}5}{2{,}5} = 3{,}0\\text{ V}$.", en: "$U_2 = 5.0 \\times \\frac{1.5}{2.5} = 3.0\\text{ V}$." }
              }
            ],
            conclusion: {
              fr: "La tension de sortie du capteur vaut $U_2 = 3{,}0\\text{ V}$.",
              en: "The sensor output voltage is $U_2 = 3.0\\text{ V}$."
            }
          },
          exercises: [
            { question: { fr: "Longueur d'onde minimale du domaine visible (en $\\text{nm}$, violet) ?", en: "Minimum wavelength of the visible spectrum (nm, violet)?" }, answers: ["400"], hint: { fr: "Domaine visible : $400$ à $800\\text{ nm}$.", en: "$400\\text{ nm}$." }, solution: { fr: "$400\\text{ nm}$.", en: "$400\\text{ nm}$." } },
            { question: { fr: "Longueur d'onde maximale du domaine visible (en $\\text{nm}$, rouge) ?", en: "Maximum wavelength of the visible spectrum (nm, red)?" }, answers: ["800"], hint: { fr: "Domaine visible : $400$ à $800\\text{ nm}$.", en: "$800\\text{ nm}$." }, solution: { fr: "$800\\text{ nm}$.", en: "$800\\text{ nm}$." } },
            { question: { fr: "Une onde lumineuse a pour fréquence $f = 5{,}0 \\times 10^{14}\\text{ Hz}$ ($c = 3{,}0 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$). Calculer sa longueur d'onde $\\lambda = c/f$ (en $\\text{nm}$).", en: "Light has frequency $f = 5.0 \\times 10^{14}\\text{ Hz}$. Compute wavelength $\\lambda = c/f$ (nm)." }, answers: ["600"], hint: { fr: "$\\frac{3 \\times 10^8}{5 \\times 10^{14}} = 6 \\times 10^{-7}\\text{ m} = 600\\text{ nm}$.", en: "$600\\text{ nm}$." }, solution: { fr: "$600\\text{ nm}$ (orange).", en: "$600\\text{ nm}$." } },
            { question: { fr: "Dans un verre d'indice $n = 1{,}5$, quelle est la vitesse de la lumière $v = c / n$ (en $10^8\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "Speed of light $v = c/n$ (in $10^8\\text{ m/s}$) in glass with $n = 1.5$?" }, answers: ["2", "2.0"], hint: { fr: "$3{,}0 / 1{,}5$.", en: "$3.0 / 1.5$." }, solution: { fr: "$2{,}0 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$2.0 \\times 10^8\\text{ m/s}$." } },
            { question: { fr: "Pont diviseur : $U_0 = 6\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, $R_2 = 4\\text{ k}\\Omega$. Calculer $U_2$ (en $\\text{V}$).", en: "Voltage divider: $U_0 = 6\\text{ V}, R_1 = 2\\text{ k}\\Omega, R_2 = 4\\text{ k}\\Omega$. Find $U_2$ (V)." }, answers: ["4"], hint: { fr: "$6 \\times 4 / (2 + 4)$.", en: "$6 \\times 4/6$." }, solution: { fr: "$4\\text{ V}$.", en: "$4\\text{ V}$." } },
            { question: { fr: "Pont diviseur : $U_0 = 12\\text{ V}$, $R_1 = R_2 = 10\\text{ k}\\Omega$. Que vaut $U_2$ (en $\\text{V}$) ?", en: "Voltage divider: $U_0 = 12\\text{ V}, R_1 = R_2$. Find $U_2$ (V)." }, answers: ["6"], hint: { fr: "Diviseur par $2$.", en: "Half of $U_0$." }, solution: { fr: "$6\\text{ V}$.", en: "$6\\text{ V}$." } },
            { question: { fr: "Dans une thermistance CTN (Coefficient de Température Négatif), quand $T$ augmente, la résistance $R$ diminue (1) ou augmente (0) ?", en: "In an NTC thermistor, as temperature rises, does resistance $R$ decrease (1) or increase (0)?" }, answers: ["1"], hint: { fr: "Négatif signifie que $R$ diminue quand $T$ augmente.", en: "Negative means $R$ decreases." }, solution: { fr: "$1$ (diminue).", en: "$1$ (decreases)." } },
            { question: { fr: "Une radiation de longueur d'onde $\\lambda = 950\\text{ nm}$ appartient-elle aux infrarouges (1) ou aux ultraviolets (0) ?", en: "Is $\\lambda = 950\\text{ nm}$ infrared (1) or ultraviolet (0)?" }, answers: ["1"], hint: { fr: "$950\\text{ nm} > 800\\text{ nm}$ (au-delà du rouge).", en: "Above $800\\text{ nm}$ is infrared." }, solution: { fr: "$1$ (infrarouge).", en: "$1$ (infrared)." } },
            { question: { fr: "Une lampe à vapeur de mercure produit un spectre de raies d'émission (1) ou un spectre continu thermique (0) ?", en: "Does a mercury-vapor lamp emit a line spectrum (1) or continuous thermal spectrum (0)?" }, answers: ["1"], hint: { fr: "Gaz excité à basse pression : spectre de raies.", en: "Excited gas produces a line spectrum." }, solution: { fr: "$1$ (spectre de raies).", en: "$1$ (line spectrum)." } },
            { question: { fr: "Une étoile bleue est-elle plus chaude (1) ou plus froide (0) en surface qu'une étoile rouge ?", en: "Is a blue star hotter (1) or cooler (0) on its surface than a red star?" }, answers: ["1"], hint: { fr: "Plus $T$ est grande, plus le spectre s'enrichit vers le bleu/violet.", en: "Hotter bodies peak toward shorter (blue) wavelengths." }, solution: { fr: "$1$ (plus chaude).", en: "$1$ (hotter)." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Longueur d'onde $\\lambda = c/f$ (en $\\text{nm}$) pour $f = 6{,}0 \\times 10^{14}\\text{ Hz}$ ?", en: "Wavelength (nm) for $f = 6.0 \\times 10^{14}\\text{ Hz}$?" }, answers: ["500"], hint: { fr: "$3 \\times 10^8 / (6 \\times 10^{14}) = 5 \\times 10^{-7}\\text{ m}$.", en: "$500\\text{ nm}$." }, solution: { fr: "$500\\text{ nm}$.", en: "$500\\text{ nm}$." } },
        { question: { fr: "Tension $U_2$ (en $\\text{V}$) d'un pont diviseur avec $U_0 = 10\\text{ V}$, $R_1 = 3\\text{ k}\\Omega$, $R_2 = 2\\text{ k}\\Omega$ ?", en: "Voltage divider $U_2$ (V) for $U_0=10\\text{ V}, R_1=3\\text{ k}\\Omega, R_2=2\\text{ k}\\Omega$?" }, answers: ["4"], hint: { fr: "$10 \\times 2 / 5$.", en: "$4\\text{ V}$." }, solution: { fr: "$4\\text{ V}$.", en: "$4\\text{ V}$." } },
        { question: { fr: "Une radiation de $\\lambda = 320\\text{ nm}$ est-elle UV (1) ou IR (0) ?", en: "Is $\\lambda = 320\\text{ nm}$ UV (1) or IR (0)?" }, answers: ["1"], hint: { fr: "$320 < 400\\text{ nm}$.", en: "Below $400\\text{ nm}$ is UV." }, solution: { fr: "$1$ (UV).", en: "$1$ (UV)." } },
        { question: { fr: "Indice de réfraction $n = c/v$ d'un milieu où $v = 2{,}4 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Refractive index $n = c/v$ if $v = 2.4 \\times 10^8\\text{ m/s}$?" }, answers: ["1.25", "1,25", "5/4"], hint: { fr: "$3{,}0 / 2{,}4$.", en: "$3.0 / 2.4$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
        { question: { fr: "Un prisme sépare la lumière blanche car son indice $n$ dépend de $\\lambda$ (milieu dispersif) : vrai (1) ou faux (0) ?", en: "A prism separates white light because $n$ depends on $\\lambda$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Définition d'un milieu dispersif.", en: "Definition of dispersion." }, solution: { fr: "$1$ (vrai).", en: "$1$ (true)." } }
      ]
    }
  },

  // =========================================================================
  // LYCÉE — PREMIÈRE SPÉ (+2 -> 10 chapitres)
  // =========================================================================
  {
    yearId: "premiere",
    themeId: "1ere-pc-chimie",
    chapter: {
      id: "1ere-pc-spectro",
      title: {
        fr: "Spectroscopie UV-visible (Beer-Lambert) et infrarouge (IR)",
        en: "UV-Visible (Beer-Lambert) & Infrared (IR) Spectroscopy"
      },
      subtitle: {
        fr: "Couleur d'une solution (cercle chromatique), loi de Beer-Lambert $A = \\varepsilon \\ell C$ et bandes caractéristiques IR",
        en: "Solution color (color wheel), Beer-Lambert law $A = \\varepsilon \\ell C$ & IR characteristic bands"
      },
      diagram: "beer-lambert",
      sections: [
        {
          title: {
            fr: "1. Loi de Beer-Lambert, couleur perçue et spectres infrarouges",
            en: "1. Beer-Lambert Law, Perceived Color & IR Spectra"
          },
          content: {
            fr: "**Couleur d'une solution et absorbance $A$ :**\nUne solution colorée qui absorbe une radiation de longueur d'onde $\\lambda_{\\max}$ apparaît de la **couleur complémentaire** sur le cercle chromatique (ex : absorption dans l'orange $\\implies$ solution bleue).\n\n**Loi de Beer-Lambert :**\nPour une solution diluée ($C \\lesssim 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$) contenant une espèce absorbante unique à une longueur d'onde $\\lambda$ fixée :\n$$A(\\lambda) = \\varepsilon(\\lambda) \\cdot \\ell \\cdot C = k \\cdot C$$\noù $A$ est l'absorbance (sans unité), $\\varepsilon$ le coefficient d'extinction molaire ($\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{cm}^{-1}$), $\\ell$ l'épaisseur de la cuve ($\\text{cm}$) et $C$ la concentration molaire ($\\text{mol}\\cdot\\text{L}^{-1}$).\n*Additivité :* si plusieurs espèces absorbent, $A = \\sum_i \\varepsilon_i \\ell C_i$.\n\n**Spectroscopie infrarouge (IR) :**\nUn spectre IR représente la transmittance $T(\\%)$ en fonction du nombre d'onde $\\sigma = 1/\\lambda$ (en $\\text{cm}^{-1}$, axe décroissant de $4000$ à $400\\text{ cm}^{-1}$). Les bandes caractéristiques identifient les groupes fonctionnels :\n- **$\\text{O–H}$ (alcool lié)** : bande large et forte vers $3200\\text{–}3400\\text{ cm}^{-1}$.\n- **$\\text{C=O}$ (aldéhyde, cétone, acide, ester)** : bande fine et très intense vers $1680\\text{–}1750\\text{ cm}^{-1}$.\n- **$\\text{C–H}$** : vers $2850\\text{–}3000\\text{ cm}^{-1}$.",
            en: "**Beer-Lambert law:**\nFor a dilute absorbing solution at fixed wavelength $\\lambda$:\n$$A(\\lambda) = \\varepsilon(\\lambda) \\cdot \\ell \\cdot C = k C.$$\nA solution appears in the **complementary color** to its absorbed wavelength $\\lambda_{\\max}$.\n\n**Infrared (IR) spectroscopy:**\nPlots transmittance $T(\\%)$ vs wavenumber $\\sigma = 1/\\lambda$ (in $\\text{cm}^{-1}$):\n- Broad strong **$\\text{O–H}$** band at $3200\\text{–}3400\\text{ cm}^{-1}$ (hydrogen-bonded alcohol).\n- Sharp intense **$\\text{C=O}$** band at $1680\\text{–}1750\\text{ cm}^{-1}$."
          },
          tip: {
            fr: "En dosage spectrophotométrique par étalonnage, on règle toujours le spectrophotomètre sur $\\lambda_{\\max}$ (maximum d'absorption) afin de maximiser la sensibilité et la précision de la droite $A = kC$.",
            en: "Always set the spectrophotometer to $\\lambda_{\\max}$ to maximize slope $k$ and measurement precision!"
          },
          formula: "$$A = \\varepsilon \\cdot \\ell \\cdot C \\quad ; \\quad \\sigma = \\frac{1}{\\lambda} \\; (\\text{cm}^{-1})$$",
          example: {
            problem: {
              fr: "Une solution de permanganate de potassium ($\\ell = 1{,}0\\text{ cm}$, $\\varepsilon = 2000\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{cm}^{-1}$) présente une absorbance $A = 0{,}60$. Déterminer sa concentration $C$.",
              en: "A potassium permanganate solution ($\\ell = 1.0\\text{ cm}$, $\\varepsilon = 2000\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{cm}^{-1}$) has absorbance $A = 0.60$. Find its concentration $C$."
            },
            steps: [
              {
                title: { fr: "Isoler $C$ dans la loi de Beer-Lambert", en: "Solve for $C$ in Beer-Lambert's law" },
                detail: { fr: "$C = \\frac{A}{\\varepsilon \\ell} = \\frac{0{,}60}{2000 \\times 1{,}0} = 3{,}0 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1} = 0{,}30\\text{ mmol}\\cdot\\text{L}^{-1}$.", en: "$C = \\frac{0.60}{2000 \\times 1.0} = 3.0 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$." }
              }
            ],
            conclusion: {
              fr: "La concentration vaut $C = 3{,}0 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$ ($0{,}30\\text{ mmol}\\cdot\\text{L}^{-1}$).",
              en: "The concentration is $C = 3.0 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$."
            }
          },
          exercises: [
            { question: { fr: "Calculer l'absorbance $A = \\varepsilon \\ell C$ pour $\\varepsilon = 500\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{cm}^{-1}$, $\\ell = 1\\text{ cm}$ et $C = 0{,}002\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "Compute $A = \\varepsilon \\ell C$ for $\\varepsilon = 500$, $\\ell = 1\\text{ cm}$, $C = 0.002\\text{ mol/L}$." }, answers: ["1", "1.0"], hint: { fr: "$500 \\times 1 \\times 0{,}002$.", en: "$500 \\times 0.002$." }, solution: { fr: "$A = 1{,}0$.", en: "$A = 1.0$." } },
            { question: { fr: "Une droite d'étalonnage a pour équation $A = 200 \\cdot C$ (avec $C$ en $\\text{mol}\\cdot\\text{L}^{-1}$). Si $A = 0{,}80$, que vaut $C$ (en $\\text{mmol}\\cdot\\text{L}^{-1}$) ?", en: "Calibration line $A = 200 C$. If $A = 0.80$, find $C$ in $\\text{mmol/L}$." }, answers: ["4"], hint: { fr: "$C = 0{,}80 / 200 = 0{,}004\\text{ mol}\\cdot\\text{L}^{-1} = 4\\text{ mmol}\\cdot\\text{L}^{-1}$.", en: "$4\\text{ mmol/L}$." }, solution: { fr: "$4\\text{ mmol}\\cdot\\text{L}^{-1}$.", en: "$4\\text{ mmol/L}$." } },
            { question: { fr: "Si l'on dilue par $4$ une solution colorée d'absorbance $A_0 = 1{,}2$, quelle est la nouvelle absorbance $A_1$ ?", en: "A solution with $A_0 = 1.2$ is diluted 4-fold. Find the new absorbance $A_1$." }, answers: ["0.3", "0,3"], hint: { fr: "$A$ est proportionnelle à $C$.", en: "$A$ scales linearly with $C$." }, solution: { fr: "$A_1 = 1{,}2 / 4 = 0{,}3$.", en: "$0.3$." } },
            { question: { fr: "Si on double l'épaisseur $\\ell$ de la cuve sans changer $C$, par quel facteur l'absorbance $A$ est-elle multipliée ?", en: "If cell path length $\\ell$ doubles at constant $C$, by what factor does $A$ multiply?" }, answers: ["2"], hint: { fr: "$A = \\varepsilon \\ell C$.", en: "$A \\propto \\ell$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Pour une cuve de $\\ell = 2\\text{ cm}$, $A = 0{,}50$ et $C = 5 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$, calculer $\\varepsilon$ (en $\\text{L}\\cdot\\text{mol}^{-1}\\cdot\\text{cm}^{-1}$).", en: "For $\\ell = 2\\text{ cm}, A = 0.50, C = 5 \\times 10^{-4}\\text{ mol/L}$, find $\\varepsilon$." }, answers: ["500"], hint: { fr: "$\\varepsilon = A / (\\ell C) = 0{,}5 / (2 \\times 5 \\times 10^{-4})$.", en: "$0.5 / 0.001$." }, solution: { fr: "$500\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{cm}^{-1}$.", en: "$500$." } },
            { question: { fr: "Additivité : deux espèces absorbent séparément $A_1 = 0{,}35$ et $A_2 = 0{,}45$ à la même longueur d'onde. Quelle est l'absorbance totale $A$ ?", en: "Two species independently give $A_1 = 0.35$ and $A_2 = 0.45$ at the same $\\lambda$. Find total $A$." }, answers: ["0.8", "0.80", "0,8"], hint: { fr: "$A = A_1 + A_2$.", en: "$0.35 + 0.45$." }, solution: { fr: "$0{,}80$.", en: "$0.80$." } },
            { question: { fr: "Une bande fine et très intense vers $1715\\text{ cm}^{-1}$ sur un spectre IR révèle une liaison $\\text{C=O}$ (1) ou $\\text{O–H}$ (0) ?", en: "A sharp strong IR band near $1715\\text{ cm}^{-1}$ indicates $\\text{C=O}$ (1) or $\\text{O–H}$ (0)?" }, answers: ["1"], hint: { fr: "$1680\\text{–}1750\\text{ cm}^{-1}$ : carbonyle $\\text{C=O}$.", en: "Carbonyl $\\text{C=O}$." }, solution: { fr: "$1$ ($\\text{C=O}$).", en: "$1$ ($\\text{C=O}$)." } },
            { question: { fr: "Une bande large et forte vers $3300\\text{ cm}^{-1}$ sur un spectre IR caractérise une liaison $\\text{O–H}$ liée (1) ou $\\text{C=C}$ (0) ?", en: "A broad strong IR band near $3300\\text{ cm}^{-1}$ indicates hydrogen-bonded $\\text{O–H}$ (1) or $\\text{C=C}$ (0)?" }, answers: ["1"], hint: { fr: "Bande large $3200\\text{–}3400\\text{ cm}^{-1}$ : $\\text{O–H}$ lié.", en: "Bonded $\\text{O–H}$." }, solution: { fr: "$1$ ($\\text{O–H}$ lié).", en: "$1$ (bonded $\\text{O–H}$)." } },
            { question: { fr: "Convertir un nombre d'onde $\\sigma = 2000\\text{ cm}^{-1}$ en longueur d'onde $\\lambda = 1/\\sigma$ (en $\\mu\\text{m}$, $1\\text{ cm} = 10^4\\,\\mu\\text{m}$).", en: "Convert $\\sigma = 2000\\text{ cm}^{-1}$ to wavelength $\\lambda = 1/\\sigma$ in $\\mu\\text{m}$." }, answers: ["5"], hint: { fr: "$10^4 / 2000$.", en: "$10^4 / 2000$." }, solution: { fr: "$5\\,\\mu\\text{m}$.", en: "$5\\,\\mu\\text{m}$." } },
            { question: { fr: "La loi de Beer-Lambert $A = \\varepsilon \\ell C$ est-elle valable pour des solutions très concentrées (0) ou diluées (1) ?", en: "Does Beer-Lambert law hold for very concentrated (0) or dilute (1) solutions?" }, answers: ["1"], hint: { fr: "Solutions diluées uniquement.", en: "Dilute solutions only." }, solution: { fr: "$1$ (diluées).", en: "$1$ (dilute)." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Absorbance $A$ pour $\\varepsilon = 1200$, $\\ell = 1\\text{ cm}$ et $C = 5 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "Absorbance $A$ for $\\varepsilon=1200, \\ell=1\\text{ cm}, C=5\\times 10^{-4}\\text{ mol/L}$?" }, answers: ["0.6", "0,6"], hint: { fr: "$1200 \\times 5 \\times 10^{-4}$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
        { question: { fr: "Si $A = 150 \\cdot C$ et $A = 0{,}45$, calculer $C$ (en $\\text{mmol}\\cdot\\text{L}^{-1}$).", en: "If $A = 150 C$ and $A = 0.45$, find $C$ in $\\text{mmol/L}$." }, answers: ["3"], hint: { fr: "$0{,}45 / 150 = 0{,}003\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$3\\text{ mmol/L}$." }, solution: { fr: "$3\\text{ mmol}\\cdot\\text{L}^{-1}$.", en: "$3\\text{ mmol/L}$." } },
        { question: { fr: "Longueur d'onde $\\lambda$ (en $\\mu\\text{m}$) associée au nombre d'onde $\\sigma = 2500\\text{ cm}^{-1}$ ?", en: "Wavelength ($\\mu\\text{m}$) for $\\sigma = 2500\\text{ cm}^{-1}$?" }, answers: ["4"], hint: { fr: "$10^4 / 2500$.", en: "$4\\,\\mu\\text{m}$." }, solution: { fr: "$4\\,\\mu\\text{m}$.", en: "$4\\,\\mu\\text{m}$." } },
        { question: { fr: "Une solution qui absorbe uniquement dans le bleu-vert (cyan) apparaît de couleur complémentaire rouge (1) ou bleue (0) ?", en: "A solution absorbing only cyan appears complementary red (1) or blue (0)?" }, answers: ["1"], hint: { fr: "Couleur complémentaire du cyan : rouge.", en: "Complementary of cyan is red." }, solution: { fr: "$1$ (rouge).", en: "$1$ (red)." } },
        { question: { fr: "L'absorbance $A$ possède-t-elle une unité SI (1) ou est-elle sans dimension (0) ?", en: "Does absorbance $A$ have an SI unit (1) or is it dimensionless (0)?" }, answers: ["0"], hint: { fr: "$A = \\log(I_0 / I)$ est sans unité.", en: "Dimensionless." }, solution: { fr: "$0$ (sans dimension).", en: "$0$ (dimensionless)." } }
      ]
    }
  },
  {
    yearId: "premiere",
    themeId: "1ere-pc-meca-ondes",
    chapter: {
      id: "1ere-pc-elec-photon",
      title: {
        fr: "Champ électrostatique, puissance électrique et photon ($E = h\\nu$)",
        en: "Electrostatic Field, Electrical Power & Photon Energy ($E = h\\nu$)"
      },
      subtitle: {
        fr: "Loi de Coulomb, champ $\\vec{E} = \\vec{F}/q$, bilan de puissance ($P = UI$, effet Joule $rI^2$), photon et niveaux d'énergie",
        en: "Coulomb's law, electric field $\\vec{E} = \\vec{F}/q$, power balance (Joule losses), photons & quantized atomic levels"
      },
      diagram: "photoelectrique",
      sections: [
        {
          title: {
            fr: "1. Interaction électrostatique, bilan de puissance électrique et modèle du photon",
            en: "1. Electrostatic Field, Electrical Power Balance & Photon Model"
          },
          content: {
            fr: "**Loi de Coulomb et champ électrostatique :**\nDeux charges ponctuelles $q_1, q_2$ distantes de $d$ exercent une force de norme $F = k\\frac{|q_1 q_2|}{d^2}$ ($k = 8{,}99 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\cdot\\text{C}^{-2}$). Une charge $q$ placée dans un champ $\\vec{E}$ subit la force :\n$$\\vec{F} = q\\vec{E} \\qquad (E \\text{ en V}\\cdot\\text{m}^{-1} = \\text{N}\\cdot\\text{C}^{-1}).$$\nDans un condensateur plan (distance $d$, tension $U$), le champ est uniforme et $E = U / d$.\n\n**Puissance, énergie et rendement d'un générateur réel $(E_{\\text{fém}}, r)$ :**\n- Puissance électrique reçue ou fournie : $\\mathcal{P} = U \\cdot I$ (en $\\text{W}$), énergie $E = \\mathcal{P} \\cdot \\Delta t$ (en $\\text{J}$).\n- Pour un générateur réel ($U = E_{\\text{fém}} - r I$) : $\\mathcal{P}_{\\text{tot}} = E_{\\text{fém}} I = U I + r I^2$ (pertes par effet Joule $\\mathcal{P}_J = r I^2$), rendement $\\eta = \\frac{U}{E_{\\text{fém}}}$.\n\n**Modèle particulaire de la lumière (photon) :**\nLa lumière transporte son énergie par quanta appelés **photons** d'énergie :\n$$E_{\\text{photon}} = h\\nu = \\frac{hc}{\\lambda} \\qquad (h = 6{,}63 \\times 10^{-34}\\text{ J}\\cdot\\text{s}, \\quad 1\\text{ eV} = 1{,}60 \\times 10^{-19}\\text{ J}).$$\nLors d'une transition entre deux niveaux quantifiés d'un atome ($E_p > E_n$), l'atome émet ou absorbe un photon tel que $|\\Delta E| = E_p - E_n = h\\nu$.",
            en: "**Electrostatic field:**\nA charge $q$ in an electric field $\\vec{E}$ experiences $\\vec{F} = q\\vec{E}$; between parallel plates, $E = U/d$.\n\n**Electrical power & efficiency:**\nFor a real voltage source ($U = E_{\\text{emf}} - rI$), delivered power is $UI = E_{\\text{emf}} I - rI^2$ (Joule dissipation $\\mathcal{P}_J = rI^2$) and efficiency is $\\eta = U / E_{\\text{emf}}$.\n\n**Photon energy & atomic transitions:**\n$$E = h\\nu = \\frac{hc}{\\lambda}, \\qquad |\\Delta E| = E_p - E_n = h\\nu.$$"
          },
          tip: {
            fr: "Retiens l'astuce ultra-rapide pour les transitions atomiques : $h c \\approx 1240\\text{ eV}\\cdot\\text{nm}$, donc $\\lambda(\\text{nm}) \\approx \\frac{1240}{\\Delta E(\\text{eV})}$ !",
            en: "Quick atomic-transition shortcut: $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, so $\\lambda(\\text{nm}) \\approx 1240 / \\Delta E(\\text{eV})$!"
          },
          formula: "$$\\vec{F} = q\\vec{E} \\quad ; \\quad \\mathcal{P}_J = r I^2 \\quad ; \\quad \\eta = \\frac{U}{E_{\\text{fém}}} \\quad ; \\quad \\Delta E = h\\nu = \\frac{hc}{\\lambda}$$",
          example: {
            problem: {
              fr: "Une pile de f.é.m. $E_{\\text{fém}} = 9{,}0\\text{ V}$ et de résistance interne $r = 1{,}5\\,\\Omega$ débite un courant $I = 1{,}0\\text{ A}$. Calculer la tension $U$, la puissance dissipée par effet Joule $\\mathcal{P}_J$ et le rendement $\\eta$ (en $\\%$).",
              en: "A battery with emf $9.0\\text{ V}$ and internal resistance $r = 1.5\\,\\Omega$ supplies $I = 1.0\\text{ A}$. Find terminal voltage $U$, Joule loss $\\mathcal{P}_J$, and efficiency $\\eta$ (%)."
            },
            steps: [
              {
                title: { fr: "Calculer la tension aux bornes et l'effet Joule", en: "Compute terminal voltage and Joule power" },
                detail: { fr: "$U = E_{\\text{fém}} - rI = 9{,}0 - 1{,}5 = 7{,}5\\text{ V}$ et $\\mathcal{P}_J = rI^2 = 1{,}5\\text{ W}$.", en: "$U = 9.0 - 1.5 = 7.5\\text{ V}$, $\\mathcal{P}_J = 1.5\\text{ W}$." }
              },
              {
                title: { fr: "Déduire le rendement", en: "Compute efficiency" },
                detail: { fr: "$\\eta = \\frac{U}{E_{\\text{fém}}} = \\frac{7{,}5}{9{,}0} = \\frac{5}{6} \\approx 83{,}3\\%$.", en: "$\\eta = 7.5 / 9.0 \\approx 83.3\\%$." }
              }
            ],
            conclusion: {
              fr: "$U = 7{,}5\\text{ V}$, $\\mathcal{P}_J = 1{,}5\\text{ W}$ et $\\eta \\approx 83{,}3\\%$.",
              en: "$U = 7.5\\text{ V}$, $\\mathcal{P}_J = 1.5\\text{ W}$, $\\eta \\approx 83.3\\%$."
            }
          },
          exercises: [
            { question: { fr: "Champ électrostatique uniforme $E = U/d$ (en $\\text{V}\\cdot\\text{m}^{-1}$) entre deux plaques séparées de $d = 0{,}05\\text{ m}$ sous $U = 100\\text{ V}$ ?", en: "Uniform electric field $E = U/d$ (V/m) for $U = 100\\text{ V}$ and $d = 0.05\\text{ m}$?" }, answers: ["2000"], hint: { fr: "$100 / 0{,}05$.", en: "$100 / 0.05$." }, solution: { fr: "$2000\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$2000\\text{ V/m}$." } },
            { question: { fr: "Norme de la force $F = |q|E$ (en $\\text{N}$) sur une charge $q = 3 \\times 10^{-3}\\text{ C}$ dans $E = 400\\text{ V}\\cdot\\text{m}^{-1}$ ?", en: "Force $F = |q|E$ (N) on $q = 3 \\times 10^{-3}\\text{ C}$ in $E = 400\\text{ V/m}$?" }, answers: ["1.2", "1,2"], hint: { fr: "$0{,}003 \\times 400$.", en: "$0.003 \\times 400$." }, solution: { fr: "$1{,}2\\text{ N}$.", en: "$1.2\\text{ N}$." } },
            { question: { fr: "Puissance dissipée par effet Joule $\\mathcal{P}_J = R I^2$ (en $\\text{W}$) dans une résistance $R = 5\\,\\Omega$ traversée par $I = 3\\text{ A}$ ?", en: "Joule power $R I^2$ (W) in $R = 5\\,\\Omega$ carrying $I = 3\\text{ A}$?" }, answers: ["45"], hint: { fr: "$5 \\times 3^2$.", en: "$5 \\times 9$." }, solution: { fr: "$45\\text{ W}$.", en: "$45\\text{ W}$." } },
            { question: { fr: "Générateur réel : $E_{\\text{fém}} = 12\\text{ V}$, $r = 2\\,\\Omega$, $I = 1{,}5\\text{ A}$. Tension $U = E_{\\text{fém}} - rI$ (en $\\text{V}$) ?", en: "Real battery: $E = 12\\text{ V}, r = 2\\,\\Omega, I = 1.5\\text{ A}$. Terminal voltage $U$ (V)?" }, answers: ["9"], hint: { fr: "$12 - 2 \\times 1{,}5$.", en: "$12 - 3$." }, solution: { fr: "$9\\text{ V}$.", en: "$9\\text{ V}$." } },
            { question: { fr: "Rendement $\\eta = U / E_{\\text{fém}}$ (en $\\%$) pour le générateur précédent ($U = 9\\text{ V}$, $E_{\\text{fém}} = 12\\text{ V}$) ?", en: "Efficiency $\\eta = U/E$ (%) for $U = 9\\text{ V}, E = 12\\text{ V}$?" }, answers: ["75"], hint: { fr: "$9 / 12 = 0{,}75 = 75\\%$.", en: "$75\\%$." }, solution: { fr: "$75\\%$.", en: "$75\\%$." } },
            { question: { fr: "Énergie $E = \\mathcal{P} \\Delta t$ (en $\\text{J}$) consommée par une lampe de $\\mathcal{P} = 20\\text{ W}$ pendant $\\Delta t = 60\\text{ s}$ ?", en: "Energy (J) used by a $20\\text{ W}$ lamp in $60\\text{ s}$?" }, answers: ["1200"], hint: { fr: "$20 \\times 60$.", en: "$1200\\text{ J}$." }, solution: { fr: "$1200\\text{ J}$.", en: "$1200\\text{ J}$." } },
            { question: { fr: "Transition d'un atome d'hydrogène du niveau $E_2 = -3{,}40\\text{ eV}$ vers $E_1 = -13{,}60\\text{ eV}$. Énergie du photon émis $\\Delta E$ (en $\\text{eV}$) ?", en: "Hydrogen transition from $-3.40\\text{ eV}$ to $-13.60\\text{ eV}$. Emitted photon energy (eV)?" }, answers: ["10.2", "10,2"], hint: { fr: "$-3{,}40 - (-13{,}60)$.", en: "$10.2\\text{ eV}$." }, solution: { fr: "$10{,}2\\text{ eV}$.", en: "$10.2\\text{ eV}$." } },
            { question: { fr: "Avec $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, quelle est l'énergie (en $\\text{eV}$) d'un photon de longueur d'onde $\\lambda = 620\\text{ nm}$ ?", en: "Using $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, find the energy (eV) of a $620\\text{ nm}$ photon." }, answers: ["2", "2.0"], hint: { fr: "$1240 / 620$.", en: "$1240 / 620$." }, solution: { fr: "$2{,}0\\text{ eV}$.", en: "$2.0\\text{ eV}$." } },
            { question: { fr: "Si la distance $d$ entre deux charges ponctuelles est doublée, par quel facteur la norme de la force de Coulomb est-elle divisée ?", en: "If the distance $d$ between two point charges doubles, by what factor is Coulomb force divided?" }, answers: ["4"], hint: { fr: "$F \\propto 1/d^2$.", en: "$2^2 = 4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Un atome passe d'un niveau bas $E_1$ à un niveau plus élevé $E_2 > E_1$ : y a-t-il absorption (1) ou émission (0) d'un photon ?", en: "An atom transitions from lower $E_1$ to higher $E_2$: absorption (1) or emission (0)?" }, answers: ["1"], hint: { fr: "Il gagne de l'énergie en absorbant un photon.", en: "Absorption (1)." }, solution: { fr: "$1$ (absorption).", en: "$1$ (absorption)." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Champ $E = U/d$ (en $\\text{V}\\cdot\\text{m}^{-1}$) pour $U = 240\\text{ V}$ et $d = 0{,}08\\text{ m}$ ?", en: "Electric field (V/m) for $U=240\\text{ V}, d=0.08\\text{ m}$?" }, answers: ["3000"], hint: { fr: "$240 / 0{,}08$.", en: "$3000$." }, solution: { fr: "$3000\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$3000\\text{ V/m}$." } },
        { question: { fr: "Effet Joule $\\mathcal{P}_J = r I^2$ (en $\\text{W}$) pour $r = 0{,}5\\,\\Omega$ et $I = 4\\text{ A}$ ?", en: "Joule power (W) for $r=0.5\\,\\Omega, I=4\\text{ A}$?" }, answers: ["8"], hint: { fr: "$0{,}5 \\times 16$.", en: "$8\\text{ W}$." }, solution: { fr: "$8\\text{ W}$.", en: "$8\\text{ W}$." } },
        { question: { fr: "Rendement $\\eta$ (en $\\%$) d'un générateur $E_{\\text{fém}} = 10\\text{ V}$ fournissant $U = 8\\text{ V}$ ?", en: "Efficiency (%) for $E=10\\text{ V}, U=8\\text{ V}$?" }, answers: ["80"], hint: { fr: "$8/10$.", en: "$80\\%$." }, solution: { fr: "$80\\%$.", en: "$80\\%$." } },
        { question: { fr: "Longueur d'onde $\\lambda = hc / \\Delta E$ (en $\\text{nm}$, avec $hc = 1240\\text{ eV}\\cdot\\text{nm}$) d'un photon de $\\Delta E = 2{,}5\\text{ eV}$ ?", en: "Wavelength (nm) of a $2.5\\text{ eV}$ photon ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)?" }, answers: ["496"], hint: { fr: "$1240 / 2{,}5$.", en: "$496\\text{ nm}$." }, solution: { fr: "$496\\text{ nm}$.", en: "$496\\text{ nm}$." } },
        { question: { fr: "Dans un conducteur ohmique, l'énergie électrique reçue est intégralement convertie en énergie thermique (effet Joule) : vrai (1) ou faux (0) ?", en: "In an ohmic resistor, all electrical energy converts into heat: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Oui, $\\mathcal{P} = R I^2$.", en: "True." }, solution: { fr: "$1$ (vrai).", en: "$1$ (true)." } }
      ]
    }
  },

  // =========================================================================
  // LYCÉE — TERMINALE SPÉ (+2 -> 11 chapitres -> Total Lycée = 30 chapitres!)
  // =========================================================================
  {
    yearId: "terminale",
    themeId: "term-pc-chimie",
    chapter: {
      id: "term-pc-titrages-electrolyse",
      title: {
        fr: "Titrages pH-métriques, conductimétriques et électrolyse",
        en: "pH-Metric & Conductimetric Titrations & Electrolysis"
      },
      subtitle: {
        fr: "Méthode des tangentes, dérivée $d\\text{pH}/dV$, rupture de pente de $\\sigma(V)$, transformations forcées et loi de Faraday ($Q = I\\Delta t = n(e^-)F$)",
        en: "Tangent method, $d\\text{pH}/dV$ peak, conductivity slope break, forced redox reactions & Faraday's law"
      },
      diagram: "titrage-ph",
      sections: [
        {
          title: {
            fr: "1. Suivis de titrages (pH-métrie, conductimétrie) et électrolyse",
            en: "1. pH/Conductimetric Titrations & Electrolysis"
          },
          content: {
            fr: "**Titrage pH-métrique et conductimétrique :**\nUne réaction support de titrage doit être **rapide et totale**. À l'équivalence ($V = V_E$), les réactifs titré et titrant ont été introduits dans les proportions stœchiométriques ($\\frac{n_A}{a} = \\frac{n_B}{b}$).\n- **En pH-métrie** : $V_E$ correspond au point d'inflexion du saut de pH, repéré par la **méthode des tangentes** ou le pic de la dérivée $\\frac{d\\text{pH}}{dV}$. Pour un acide faible titré par une base forte, à la demi-équivalence ($V = V_E/2$), $\\text{pH} = \\text{p}K_a$.\n- **En conductimétrie** : $\\sigma = \\sum_i \\lambda_i [X_i]$ (loi de Kohlrausch). Le tracé $\\sigma(V)$ présente deux portions de droites dont l'intersection donne $V_E$ (car $\\lambda_{\\text{H}_3\\text{O}^+}$ et $\\lambda_{\\text{HO}^-}$ sont très grandes).\n\n**Transformations forcées : électrolyse :**\nUn générateur impose le sens du courant, forçant une réaction d'oxydoréduction en sens inverse de son évolution spontanée ($Q_r$ s'éloigne de $K$).\n- **Anode** (reliée au pôle $+$ du générateur) : **oxydation**.\n- **Cathode** (reliée au pôle $-$ du générateur) : **réduction**.\n- **Bilan quantitatif (Faraday)** : la charge électrique transférée pendant $\\Delta t$ sous un courant constant $I$ vaut :\n$$Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\qquad \\text{avec } F = \\mathcal{N}_A \\cdot e \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}.$$",
            en: "**pH-metric & conductimetric titrations:**\nThe titration reaction must be **fast and complete**. At equivalence ($V_E$), reactants are in stoichiometric ratio. In pH-metry, $V_E$ is found via the tangent method or maximum of $d\\text{pH}/dV$ (at $V_E/2$, $\\text{pH} = \\text{p}K_a$ for a weak acid). In conductimetry, $\\sigma = \\sum \\lambda_i [X_i]$ exhibits two intersecting linear branches.\n\n**Electrolysis (forced reaction):**\nAn external power supply drives redox opposite to spontaneous evolution: **oxidation at the anode ($+$)** and **reduction at the cathode ($-$)**.\n$$Q = I \\Delta t = n(e^-) F \\qquad (F \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}).$$"
          },
          tip: {
            fr: "Dans une **pile** comme dans un **électrolyseur**, l'**A**node est toujours le siège de l'**O**xydation (deux voyelles) et la **C**athode toujours le siège de la **R**éduction (deux consonnes) ! Seules les polarités ($+ / -$) s'inversent.",
            en: "In both galvanic cells and electrolyzers, **Anode = Oxidation** and **Cathode = Reduction**! Only the $+ / -$ polarities flip."
          },
          formula: "$$\\frac{C_A V_A}{a} = \\frac{C_B V_E}{b} \\quad ; \\quad \\sigma = \\sum_i \\lambda_i [X_i] \\quad ; \\quad Q = I\\Delta t = n(e^-) F$$",
          example: {
            problem: {
              fr: "On réalise l'électrolyse d'une solution de $\\text{Cu}^{2+}$ pendant $\\Delta t = 1930\\text{ s}$ avec un courant constant $I = 2{,}0\\text{ A}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$). Quelle quantité de matière $n(\\text{Cu})$ se dépose à la cathode ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$) ?",
              en: "Electrolysis of $\\text{Cu}^{2+}$ runs for $\\Delta t = 1930\\text{ s}$ at $I = 2.0\\text{ A}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$). How many moles of $\\text{Cu}$ deposit at the cathode ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$)?"
            },
            steps: [
              {
                title: { fr: "Calculer la quantité d'électrons échangés", en: "Compute moles of electrons transferred" },
                detail: { fr: "$n(e^-) = \\frac{I \\Delta t}{F} = \\frac{2{,}0 \\times 1930}{96\\,500} = \\frac{3860}{96\\,500} = 0{,}040\\text{ mol}$.", en: "$n(e^-) = 3860 / 96500 = 0.040\\text{ mol}$." }
              },
              {
                title: { fr: "Relier à la quantité de cuivre déposé", en: "Relate to deposited copper" },
                detail: { fr: "D'après $\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$, $n(\\text{Cu}) = \\frac{n(e^-)}{2} = 0{,}020\\text{ mol}$.", en: "$n(\\text{Cu}) = n(e^-)/2 = 0.020\\text{ mol}$." }
              }
            ],
            conclusion: {
              fr: "Il se dépose $n(\\text{Cu}) = 0{,}020\\text{ mol}$ ($20\\text{ mmol}$) de cuivre à la cathode.",
              en: "$n(\\text{Cu}) = 0.020\\text{ mol}$ ($20\\text{ mmol}$) of copper deposits at the cathode."
            }
          },
          exercises: [
            { question: { fr: "On titre $V_A = 20\\text{ mL}$ d'un monoacide par une monobase $C_B = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$. L'équivalence a lieu à $V_E = 15\\text{ mL}$. Calculer $C_A$ (en $\\text{mol}\\cdot\\text{L}^{-1}$).", en: "Titrating $20\\text{ mL}$ of monoprotic acid with $0.10\\text{ mol/L}$ base reaches equivalence at $V_E = 15\\text{ mL}$. Find $C_A$ (mol/L)." }, answers: ["0.075", "0,075"], hint: { fr: "$C_A = C_B V_E / V_A = 0{,}10 \\times 15 / 20$.", en: "$0.10 \\times 15 / 20$." }, solution: { fr: "$0{,}075\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.075\\text{ mol/L}$." } },
            { question: { fr: "Lors du titrage pH-métrique d'un acide faible ($V_E = 16\\text{ mL}$), à quel volume versé (en $\\text{mL}$) a-t-on $\\text{pH} = \\text{p}K_a$ ?", en: "In a weak-acid titration ($V_E = 16\\text{ mL}$), at what added volume (mL) is $\\text{pH} = \\text{p}K_a$?" }, answers: ["8"], hint: { fr: "À la demi-équivalence $V_E / 2$.", en: "$V_E / 2$." }, solution: { fr: "$8\\text{ mL}$.", en: "$8\\text{ mL}$." } },
            { question: { fr: "Charge électrique $Q = I\\Delta t$ (en $\\text{C}$) transférée par un courant $I = 2{,}5\\text{ A}$ pendant $\\Delta t = 400\\text{ s}$ ?", en: "Electric charge $Q = I\\Delta t$ (C) for $I = 2.5\\text{ A}$ over $400\\text{ s}$?" }, answers: ["1000"], hint: { fr: "$2{,}5 \\times 400$.", en: "$2.5 \\times 400$." }, solution: { fr: "$1000\\text{ C}$.", en: "$1000\\text{ C}$." } },
            { question: { fr: "Quantité d'électrons $n(e^-) = Q / F$ (en $\\text{mol}$) correspondant à $Q = 19\\,300\\text{ C}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$) ?", en: "Moles of electrons $n(e^-) = Q/F$ for $Q = 19\\,300\\text{ C}$ ($F = 96\\,500$)?" }, answers: ["0.2", "0,2", "1/5"], hint: { fr: "$19300 / 96500$.", en: "$19300 / 96500$." }, solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2\\text{ mol}$." } },
            { question: { fr: "Pour la réduction $\\text{Ag}^+ + e^- \\to \\text{Ag}$, si $n(e^-) = 0{,}05\\text{ mol}$, quelle quantité $n(\\text{Ag})$ (en $\\text{mol}$) se forme ?", en: "For $\\text{Ag}^+ + e^- \\to \\text{Ag}$, if $n(e^-) = 0.05\\text{ mol}$, how many moles of $\\text{Ag}$ form?" }, answers: ["0.05", "0,05"], hint: { fr: "$1\\text{ mol}$ de $e^-$ par mol d'Ag.", en: "$1:1$ stoichiometry." }, solution: { fr: "$0{,}05\\text{ mol}$.", en: "$0.05\\text{ mol}$." } },
            { question: { fr: "Pour $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$, si $n(e^-) = 0{,}6\\text{ mol}$, quelle quantité $n(\\text{Al})$ (en $\\text{mol}$) est produite ?", en: "For $\\text{Al}^{3+} + 3e^- \\to \\text{Al}$, if $n(e^-) = 0.6\\text{ mol}$, find $n(\\text{Al})$ (mol)." }, answers: ["0.2", "0,2"], hint: { fr: "$n(\\text{Al}) = n(e^-) / 3$.", en: "$0.6 / 3$." }, solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2\\text{ mol}$." } },
            { question: { fr: "Conductivité $\\sigma = (\\lambda_{\\text{Na}^+} + \\lambda_{\\text{Cl}^-}) c$ (en $\\text{mS}\\cdot\\text{m}^{-1}$) d'une solution de $\\text{NaCl}$ à $c = 10\\text{ mol}\\cdot\\text{m}^{-3}$ avec $\\lambda_{\\text{Na}^+} = 5$ et $\\lambda_{\\text{Cl}^-} = 7{,}6\\text{ mS}\\cdot\\text{m}^2\\cdot\\text{mol}^{-1}$ ?", en: "Conductivity $\\sigma$ ($\\text{mS/m}$) of $c = 10\\text{ mol/m}^3$ $\\text{NaCl}$ with $\\lambda_+ = 5, \\lambda_- = 7.6\\text{ mS}\\cdot\\text{m}^2/\\text{mol}$?" }, answers: ["126"], hint: { fr: "$(5 + 7{,}6) \\times 10$.", en: "$12.6 \\times 10$." }, solution: { fr: "$126\\text{ mS}\\cdot\\text{m}^{-1}$.", en: "$126\\text{ mS/m}$." } },
            { question: { fr: "Dans un électrolyseur, la réduction a-t-elle lieu à la cathode (1) ou à l'anode (0) ?", en: "In an electrolyzer, does reduction occur at the cathode (1) or anode (0)?" }, answers: ["1"], hint: { fr: "Cathode = Réduction toujours.", en: "Cathode = Reduction." }, solution: { fr: "$1$ (cathode).", en: "$1$ (cathode)." } },
            { question: { fr: "Dans un électrolyseur, l'anode est reliée au pôle positif $+$ (1) ou négatif $-$ (0) du générateur ?", en: "In an electrolyzer, is the anode connected to the positive $+$ (1) or negative $-$ (0) terminal?" }, answers: ["1"], hint: { fr: "Les électrons quittent l'anode vers le pôle $+$ du générateur.", en: "Positive terminal (1)." }, solution: { fr: "$1$ (pôle $+$).", en: "$1$ ($+$ terminal)." } },
            { question: { fr: "Un diacide $\\text{H}_2\\text{A}$ ($V_A = 10\\text{ mL}$) est titré par $\\text{HO}^-$ ($C_B = 0{,}20\\text{ mol}\\cdot\\text{L}^{-1}$, $V_E = 15\\text{ mL}$, soit $2 C_A V_A = C_B V_E$). Calculer $C_A$ (en $\\text{mol}\\cdot\\text{L}^{-1}$).", en: "A diprotic acid ($10\\text{ mL}$) is titrated with $0.20\\text{ mol/L}$ $\\text{OH}^-$ ($V_E = 15\\text{ mL}$, $2C_A V_A = C_B V_E$). Find $C_A$." }, answers: ["0.15", "0,15"], hint: { fr: "$C_A = 0{,}20 \\times 15 / 20$.", en: "$0.20 \\times 15 / 20$." }, solution: { fr: "$0{,}15\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.15\\text{ mol/L}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Titrage 1:1 : $V_A = 25\\text{ mL}$, $C_B = 0{,}08\\text{ mol}\\cdot\\text{L}^{-1}$, $V_E = 10\\text{ mL}$. Calculer $C_A$ (en $\\text{mol}\\cdot\\text{L}^{-1}$).", en: "1:1 titration: $V_A=25\\text{ mL}, C_B=0.08\\text{ mol/L}, V_E=10\\text{ mL}$. Find $C_A$." }, answers: ["0.032", "0,032"], hint: { fr: "$0{,}08 \\times 10 / 25$.", en: "$0.032$." }, solution: { fr: "$0{,}032\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.032\\text{ mol/L}$." } },
        { question: { fr: "Durée $\\Delta t$ (en $\\text{s}$) pour transférer $n(e^-) = 0{,}10\\text{ mol}$ sous $I = 5{,}0\\text{ A}$ ($F = 96\\,500$) ?", en: "Time $\\Delta t$ (s) to transfer $0.10\\text{ mol}$ of electrons at $I = 5.0\\text{ A}$ ($F=96500$)?" }, answers: ["1930"], hint: { fr: "$0{,}10 \\times 96500 / 5$.", en: "$9650 / 5$." }, solution: { fr: "$1930\\text{ s}$.", en: "$1930\\text{ s}$." } },
        { question: { fr: "Lors du titrage de $\\text{H}_3\\text{O}^+$ par $\\text{HO}^-$, la conductivité $\\sigma(V)$ diminue d'abord puis augmente après $V_E$ : vrai (1) ou faux (0) ?", en: "Titrating $\\text{H}_3\\text{O}^+$ with $\\text{OH}^-$, does $\\sigma(V)$ decrease then increase after $V_E$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$\\text{H}_3\\text{O}^+$ (très conducteur) est remplacé par $\\text{Na}^+$, puis $\\text{HO}^-$ s'accumule.", en: "True (V-shaped curve)." }, solution: { fr: "$1$ (courbe en V).", en: "$1$ (true)." } },
        { question: { fr: "Si $n(e^-) = 0{,}4\\text{ mol}$ dans $2\\text{H}^+ + 2e^- \\to \\text{H}_2$, quelle quantité $n(\\text{H}_2)$ (en $\\text{mol}$) se forme ?", en: "If $n(e^-) = 0.4\\text{ mol}$ in $2\\text{H}^+ + 2e^- \\to \\text{H}_2$, find $n(\\text{H}_2)$ (mol)." }, answers: ["0.2", "0,2"], hint: { fr: "$0{,}4 / 2$.", en: "$0.2$." }, solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2\\text{ mol}$." } },
        { question: { fr: "Au cours d'une électrolyse, la transformation chimique est forcée (1) ou spontanée (0) ?", en: "Is electrolysis a forced (1) or spontaneous (0) chemical transformation?" }, answers: ["1"], hint: { fr: "Forcée par le générateur.", en: "Forced." }, solution: { fr: "$1$ (forcée).", en: "$1$ (forced)." } }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-pc-physique",
    chapter: {
      id: "term-pc-fluides-lunette",
      title: {
        fr: "Mécanique des fluides (Bernoulli) et lunette astronomique",
        en: "Fluid Mechanics (Bernoulli) & Astronomical Telescope"
      },
      subtitle: {
        fr: "Conservation du débit volumique $D_v = S v$, relation de Bernoulli (effet Venturi) et lunette afocale ($G = f'_1 / f'_2$)",
        en: "Volume flow continuity $D_v = Sv$, Bernoulli's relation (Venturi effect) & afocal telescope ($G = f'_1 / f'_2$)"
      },
      diagram: "lunette",
      sections: [
        {
          title: {
            fr: "1. Écoulement d'un fluide incompressible et lunette astronomique afocale",
            en: "1. Incompressible Fluid Flow & Afocal Astronomical Telescope"
          },
          content: {
            fr: "**Écoulement stationnaire d'un fluide parfait incompressible :**\n- **Conservation du débit volumique** : le long d'une canalisation de section $S$ où le fluide circule à la vitesse $v$ :\n$$D_v = S_1 v_1 = S_2 v_2 \\quad (\\text{en m}^3\\cdot\\text{s}^{-1}).$$\n- **Relation de Bernoulli** : entre deux points $A$ et $B$ d'une même ligne de courant :\n$$P_A + \\frac{1}{2}\\rho v_A^2 + \\rho g z_A = P_B + \\frac{1}{2}\\rho v_B^2 + \\rho g z_B.$$\n*Conséquence (effet Venturi) :* dans un rétrécissement horizontal ($z_A = z_B$, $S_2 < S_1$), la vitesse augmente ($v_2 > v_1$) donc la pression diminue ($P_2 < P_1$).\n\n**Lunette astronomique afocale :**\nElle associe deux lentilles minces convergentes : l'**objectif** $L_1$ (grande focale $f'_1$) et l'**oculaire** $L_2$ (petite focale $f'_2$), réglées en position **afocale** ($F'_1 = F_2$) pour que l'image finale d'un objet à l'infini soit à l'infini (observation sans fatigue).\n- **Encombrement** : $O_1 O_2 = f'_1 + f'_2$.\n- **Grossissement** (aux petits angles) :\n$$G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2} > 1.$$",
            en: "**Steady incompressible ideal fluid flow:**\n- **Continuity:** $D_v = S_1 v_1 = S_2 v_2$.\n- **Bernoulli's relation:** $P_A + \\frac{1}{2}\\rho v_A^2 + \\rho g z_A = P_B + \\frac{1}{2}\\rho v_B^2 + \\rho g z_B$. In a horizontal constriction ($S_2 < S_1$), velocity increases and pressure drops (**Venturi effect**).\n\n**Afocal astronomical telescope:**\nObjective $L_1$ ($f'_1$) and eyepiece $L_2$ ($f'_2$) satisfy $F'_1 = F_2$ (length $O_1 O_2 = f'_1 + f'_2$) with angular magnification:\n$$G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2}.$$"
          },
          tip: {
            fr: "Pour la formule de Torricelli (vidange d'un réservoir percé à la profondeur $h$ sous la surface libre), Bernoulli donne immédiatement $v = \\sqrt{2gh}$ !",
            en: "For a tank draining through a small hole at depth $h$, Bernoulli directly yields Torricelli's speed $v = \\sqrt{2gh}$!"
          },
          formula: "$$S_1 v_1 = S_2 v_2 \\quad ; \\quad P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{cte} \\quad ; \\quad G = \\frac{f'_1}{f'_2}$$",
          example: {
            problem: {
              fr: "Une lunette astronomique afocale possède un objectif de focale $f'_1 = 90\\text{ cm}$ et un oculaire de focale $f'_2 = 3{,}0\\text{ cm}$. Calculer son encombrement $O_1 O_2$ et son grossissement $G$.",
              en: "An afocal telescope has objective $f'_1 = 90\\text{ cm}$ and eyepiece $f'_2 = 3.0\\text{ cm}$. Find its length $O_1 O_2$ and magnification $G$."
            },
            steps: [
              {
                title: { fr: "Calculer l'encombrement et le grossissement", en: "Compute length and angular magnification" },
                detail: { fr: "$O_1 O_2 = f'_1 + f'_2 = 90 + 3{,}0 = 93\\text{ cm}$ et $G = \\frac{f'_1}{f'_2} = \\frac{90}{3{,}0} = 30$.", en: "$O_1 O_2 = 93\\text{ cm}$ and $G = 90 / 3.0 = 30$." }
              }
            ],
            conclusion: {
              fr: "La lunette mesure $93\\text{ cm}$ de long et possède un grossissement $G = 30$.",
              en: "The telescope is $93\\text{ cm}$ long with magnification $G = 30$."
            }
          },
          exercises: [
            { question: { fr: "Dans un tuyau, $S_1 = 6\\text{ cm}^2$, $v_1 = 2\\text{ m}\\cdot\\text{s}^{-1}$, puis la section se rétrécit à $S_2 = 2\\text{ cm}^2$. Calculer $v_2$ (en $\\text{m}\\cdot\\text{s}^{-1}$).", en: "Pipe narrows from $S_1 = 6\\text{ cm}^2$ ($v_1 = 2\\text{ m/s}$) to $S_2 = 2\\text{ cm}^2$. Find $v_2$ (m/s)." }, answers: ["6"], hint: { fr: "$v_2 = v_1 S_1 / S_2 = 2 \\times 6 / 2$.", en: "$2 \\times 6 / 2$." }, solution: { fr: "$6\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$6\\text{ m/s}$." } },
            { question: { fr: "Vitesse de vidange de Torricelli $v = \\sqrt{2gh}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $h = 5\\text{ m}$ et $g = 10\\text{ m}\\cdot\\text{s}^{-2}$ ?", en: "Torricelli exit speed $v = \\sqrt{2gh}$ (m/s) for $h = 5\\text{ m}, g = 10\\text{ m/s}^2$?" }, answers: ["10"], hint: { fr: "$\\sqrt{2 \\times 10 \\times 5} = \\sqrt{100}$.", en: "$\\sqrt{100}$." }, solution: { fr: "$10\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$10\\text{ m/s}$." } },
            { question: { fr: "Débit volumique $D_v = S v$ (en $\\text{L}\\cdot\\text{s}^{-1}$) dans une section $S = 0{,}004\\text{ m}^2$ à $v = 2{,}5\\text{ m}\\cdot\\text{s}^{-1}$ ($1\\text{ m}^3 = 1000\\text{ L}$) ?", en: "Volume flow rate $D_v = Sv$ (L/s) for $S = 0.004\\text{ m}^2, v = 2.5\\text{ m/s}$?" }, answers: ["10"], hint: { fr: "$0{,}004 \\times 2{,}5 = 0{,}01\\text{ m}^3\\cdot\\text{s}^{-1} = 10\\text{ L}\\cdot\\text{s}^{-1}$.", en: "$10\\text{ L/s}$." }, solution: { fr: "$10\\text{ L}\\cdot\\text{s}^{-1}$.", en: "$10\\text{ L/s}$." } },
            { question: { fr: "Eau ($\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$) en écoulement horizontal : $v_1 = 2\\text{ m}\\cdot\\text{s}^{-1}$ et $v_2 = 4\\text{ m}\\cdot\\text{s}^{-1}$. Calculer la chute de pression $P_1 - P_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$ (en $\\text{Pa}$).", en: "Horizontal water flow ($\\rho=1000$): $v_1=2, v_2=4\\text{ m/s}$. Find pressure drop $P_1 - P_2$ (Pa)." }, answers: ["6000"], hint: { fr: "$500 \\times (16 - 4)$.", en: "$500 \\times 12$." }, solution: { fr: "$6000\\text{ Pa}$.", en: "$6000\\text{ Pa}$." } },
            { question: { fr: "Grossissement $G = f'_1 / f'_2$ d'une lunette afocale avec $f'_1 = 120\\text{ cm}$ et $f'_2 = 2{,}5\\text{ cm}$ ?", en: "Magnification $G = f'_1 / f'_2$ for $f'_1 = 120\\text{ cm}, f'_2 = 2.5\\text{ cm}$?" }, answers: ["48"], hint: { fr: "$120 / 2{,}5$.", en: "$120 / 2.5$." }, solution: { fr: "$G = 48$.", en: "$48$." } },
            { question: { fr: "Encombrement $O_1 O_2 = f'_1 + f'_2$ (en $\\text{cm}$) d'une lunette afocale avec $f'_1 = 80\\text{ cm}$ et $f'_2 = 4\\text{ cm}$ ?", en: "Length $O_1 O_2 = f'_1 + f'_2$ (cm) for $f'_1 = 80\\text{ cm}, f'_2 = 4\\text{ cm}$?" }, answers: ["84"], hint: { fr: "$80 + 4$.", en: "$84\\text{ cm}$." }, solution: { fr: "$84\\text{ cm}$.", en: "$84\\text{ cm}$." } },
            { question: { fr: "Si la Lune a un diamètre apparent $\\theta = 0{,}5^\\circ$ et qu'on l'observe à travers une lunette de grossissement $G = 24$, quel est l'angle $\\theta'$ (en degrés) ?", en: "Moon angular diameter $\\theta = 0.5^\\circ$ viewed through $G = 24$. Find $\\theta'$ (degrees)." }, answers: ["12"], hint: { fr: "$\\theta' = G \\theta = 24 \\times 0{,}5$.", en: "$24 \\times 0.5$." }, solution: { fr: "$12^\\circ$.", en: "$12^\\circ$." } },
            { question: { fr: "Un tuyau circulaire voit son rayon $R$ divisé par $2$ (donc $S = \\pi R^2$ est divisée par $4$). Par quel facteur la vitesse $v$ est-elle multipliée ?", en: "A circular pipe's radius halves. By what factor does flow speed $v$ multiply?" }, answers: ["4"], hint: { fr: "$S \\propto R^2$, donc $v \\propto 1/R^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dans une lunette afocale, le foyer image $F'_1$ de l'objectif coïncide avec le foyer objet $F_2$ de l'oculaire : vrai (1) ou faux (0) ?", en: "In an afocal telescope, $F'_1$ coincides with $F_2$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Définition du réglage afocal.", en: "True." }, solution: { fr: "$1$ (vrai).", en: "$1$ (true)." } },
            { question: { fr: "Une lunette afocale de grossissement $G = 20$ et d'oculaire $f'_2 = 5\\text{ cm}$ a un objectif de focale $f'_1$ égale à combien (en $\\text{cm}$) ?", en: "An afocal telescope with $G = 20$ and $f'_2 = 5\\text{ cm}$ has objective focal length $f'_1$ (cm)?" }, answers: ["100"], hint: { fr: "$f'_1 = G f'_2 = 20 \\times 5$.", en: "$100\\text{ cm}$." }, solution: { fr: "$100\\text{ cm}$.", en: "$100\\text{ cm}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Débit conservé : $S_1 = 9\\text{ cm}^2, v_1 = 1{,}5\\text{ m}\\cdot\\text{s}^{-1}, S_2 = 3\\text{ cm}^2$. Trouver $v_2$ (en $\\text{m}\\cdot\\text{s}^{-1}$).", en: "Continuity: $S_1=9, v_1=1.5, S_2=3$. Find $v_2$ (m/s)." }, answers: ["4.5", "4,5"], hint: { fr: "$1{,}5 \\times 3$.", en: "$4.5$." }, solution: { fr: "$4{,}5\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$4.5\\text{ m/s}$." } },
        { question: { fr: "Vitesse de Torricelli $v = \\sqrt{2gh}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $h = 0{,}8\\text{ m}$ et $g = 10$ ?", en: "Torricelli speed (m/s) for $h=0.8\\text{ m}, g=10$?" }, answers: ["4"], hint: { fr: "$\\sqrt{16} = 4$.", en: "$4$." }, solution: { fr: "$4\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$4\\text{ m/s}$." } },
        { question: { fr: "Grossissement $G$ d'une lunette afocale ($f'_1 = 100\\text{ cm}, f'_2 = 2\\text{ cm}$) ?", en: "Magnification $G$ for $f'_1=100\\text{ cm}, f'_2=2\\text{ cm}$?" }, answers: ["50"], hint: { fr: "$100 / 2$.", en: "$50$." }, solution: { fr: "$50$.", en: "$50$." } },
        { question: { fr: "Encombrement $O_1 O_2$ (en $\\text{cm}$) pour la lunette précédente ($f'_1 = 100\\text{ cm}, f'_2 = 2\\text{ cm}$) ?", en: "Length $O_1 O_2$ (cm) for $f'_1=100\\text{ cm}, f'_2=2\\text{ cm}$?" }, answers: ["102"], hint: { fr: "$100 + 2$.", en: "$102\\text{ cm}$." }, solution: { fr: "$102\\text{ cm}$.", en: "$102\\text{ cm}$." } },
        { question: { fr: "Par effet Venturi dans un étranglement horizontal, la pression augmente (0) ou diminue (1) ?", en: "By the Venturi effect in a horizontal constriction, does pressure rise (0) or drop (1)?" }, answers: ["1"], hint: { fr: "$v$ augmente donc $P$ diminue.", en: "Drops (1)." }, solution: { fr: "$1$ (diminue).", en: "$1$ (drops)." } }
      ]
    }
  },

  // =========================================================================
  // PRÉPA SUP — MPSI (+2 -> 10 chapitres)
  // =========================================================================
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-transitions-phases",
      title: {
        fr: "Transitions de phases du corps pur et diagramme de Clapeyron",
        en: "Pure Substance Phase Transitions & Clapeyron Diagram"
      },
      subtitle: {
        fr: "Diagrammes $(P, T)$ et $(P, v)$, point triple et point critique, théorème des moments, enthalpie $\\Delta_{\\text{vap}} h$ et entropie de changement d'état",
        en: "$(P,T)$ & $(P,v)$ diagrams, triple/critical points, lever rule, latent heat $\\Delta_{\\text{vap}} h$ & entropy"
      },
      diagram: "clapeyron",
      sections: [
        {
          title: {
            fr: "1. Équilibre diphasé liquide-vapeur, théorème des moments et bilans enthalpiques",
            en: "1. Liquid-Vapor Equilibrium, Lever Rule & Latent Heat Balances"
          },
          content: {
            fr: "**Diagramme de Clapeyron $(P, v)$ d'un corps pur :**\nSous la **courbe de saturation** (cloche liquide + vapeur culminant au **point critique $C$**), le système est diphasé et sa variance vaut $v_{\\text{ar}} = 1$ : à une température $T < T_c$ fixée, la pression d'équilibre $P_{\\text{sat}}(T)$ est unique (palier horizontal).\n\n**Théorème des moments (règle du levier) :**\nPour un système diphasé de volume massique $v$ (avec $v_L \\le v \\le v_V$), le **titre massique en vapeur** $x_V = m_V / m_{\\text{tot}}$ vérifie :\n$$x_V = \\frac{v - v_L}{v_V - v_L} = \\frac{LM}{LV} \\qquad \\text{et} \\qquad x_L = 1 - x_V = \\frac{v_V - v}{v_V - v_L}.$$\nToute grandeur massique extensive ($h, s, u$) s'interpole linéairement : $h = (1 - x_V) h_L + x_V h_V = h_L + x_V \\Delta_{\\text{vap}} h$.\n\n**Changement d'état isobare-isotherme ($T, P = P_{\\text{sat}}(T)$) :**\n- Chaleur échangée : $Q = \\Delta H = m \\cdot \\Delta_{\\text{vap}} h(T)$ (avec $\\Delta_{\\text{vap}} h > 0$).\n- Variation d'entropie : $\\Delta S = \\frac{\\Delta H}{T} = \\frac{m \\cdot \\Delta_{\\text{vap}} h(T)}{T}$ (car la transition est réversible à $T$ constant).",
            en: "**Clapeyron $(P,v)$ diagram of a pure substance:**\nInside the two-phase dome (below the **critical point $C$**), equilibrium occurs at a unique saturation pressure $P_{\\text{sat}}(T)$.\n\n**Lever rule:**\nThe vapor mass fraction $x_V = m_V / m_{\\text{tot}}$ satisfies:\n$$x_V = \\frac{v - v_L}{v_V - v_L}, \\qquad h = h_L + x_V \\Delta_{\\text{vap}} h.$$\n\n**Isobaric-isothermal phase change:**\n$$Q = \\Delta H = m \\Delta_{\\text{vap}} h(T), \\qquad \\Delta S = \\frac{m \\Delta_{\\text{vap}} h(T)}{T}.$$"
          },
          tip: {
            fr: "À pression constante, le premier principe s'écrit toujours $\\Delta H = Q_P$ : pour chauffer de la glace puis la fondre, additionne simplement les $\\Delta H$ de chaque étape ($m c \\Delta T + m \\ell_{\\text{fus}}$) !",
            en: "At constant pressure, $\\Delta H = Q_P$: simply sum sensible heats $m c \\Delta T$ and latent heats $m \\ell$ step by step!"
          },
          formula: "$$x_V = \\frac{v - v_L}{v_V - v_L} \\quad ; \\quad \\Delta H = m\\,\\Delta_{\\text{vap}} h \\quad ; \\quad \\Delta S = \\frac{m\\,\\Delta_{\\text{vap}} h}{T}$$",
          example: {
            problem: {
              fr: "À $100^\\circ\\text{C}$ ($T = 373\\text{ K}$), l'eau saturée a pour volumes massiques $v_L \\approx 0{,}001\\text{ m}^3\\cdot\\text{kg}^{-1}$ et $v_V = 1{,}671\\text{ m}^3\\cdot\\text{kg}^{-1}$. Un mélange $L+V$ a pour volume massique $v = 0{,}669\\text{ m}^3\\cdot\\text{kg}^{-1}$. Déterminer son titre en vapeur $x_V$.",
              en: "At $100^\\circ\\text{C}$, saturated water has $v_L = 0.001$ and $v_V = 1.671\\text{ m}^3\\cdot\\text{kg}^{-1}$. Find vapor quality $x_V$ for $v = 0.669\\text{ m}^3\\cdot\\text{kg}^{-1}$."
            },
            steps: [
              {
                title: { fr: "Appliquer le théorème des moments", en: "Apply the lever rule" },
                detail: { fr: "$x_V = \\frac{v - v_L}{v_V - v_L} = \\frac{0{,}669 - 0{,}001}{1{,}671 - 0{,}001} = \\frac{0{,}668}{1{,}670} = 0{,}40$.", en: "$x_V = 0.668 / 1.670 = 0.40$." }
              }
            ],
            conclusion: {
              fr: "Le mélange contient $40\\%$ de vapeur en masse ($x_V = 0{,}40$) et $60\\%$ de liquide.",
              en: "The mixture is $40\\%$ vapor by mass ($x_V = 0.40$)."
            }
          },
          exercises: [
            { question: { fr: "Théorème des moments : $v_L = 0$, $v_V = 2{,}0\\text{ m}^3\\cdot\\text{kg}^{-1}$, $v = 0{,}5\\text{ m}^3\\cdot\\text{kg}^{-1}$. Calculer $x_V$.", en: "Lever rule: $v_L = 0, v_V = 2.0, v = 0.5$. Find $x_V$." }, answers: ["0.25", "0,25", "1/4"], hint: { fr: "$0{,}5 / 2{,}0$.", en: "$0.5 / 2.0$." }, solution: { fr: "$x_V = 0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Si le titre en vapeur vaut $x_V = 0{,}35$, quel est le titre massique en liquide $x_L$ ?", en: "If vapor quality is $x_V = 0.35$, what is liquid fraction $x_L$?" }, answers: ["0.65", "0,65"], hint: { fr: "$x_L = 1 - x_V$.", en: "$1 - 0.35$." }, solution: { fr: "$0{,}65$.", en: "$0.65$." } },
            { question: { fr: "Chaleur $Q = m \\ell_{\\text{fus}}$ (en $\\text{kJ}$) nécessaire pour fondre $m = 2\\text{ kg}$ de glace à $0^\\circ\\text{C}$ ($\\ell_{\\text{fus}} = 334\\text{ kJ}\\cdot\\text{kg}^{-1}$) ?", en: "Heat (kJ) to melt $2\\text{ kg}$ of ice at $0^\\circ\\text{C}$ ($\\ell_{\\text{fus}} = 334\\text{ kJ/kg}$)?" }, answers: ["668"], hint: { fr: "$2 \\times 334$.", en: "$668\\text{ kJ}$." }, solution: { fr: "$668\\text{ kJ}$.", en: "$668\\text{ kJ}$." } },
            { question: { fr: "Variation d'entropie $\\Delta S = Q / T$ (en $\\text{J}\\cdot\\text{K}^{-1}$) lors de la vaporisation réversible de $Q = 4000\\text{ J}$ à $T = 400\\text{ K}$ ?", en: "Entropy change $\\Delta S = Q/T$ (J/K) for reversible vaporization with $Q = 4000\\text{ J}$ at $T = 400\\text{ K}$?" }, answers: ["10"], hint: { fr: "$4000 / 400$.", en: "$4000 / 400$." }, solution: { fr: "$10\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$10\\text{ J/K}$." } },
            { question: { fr: "Enthalpie massique $h = h_L + x_V \\Delta_{\\text{vap}} h$ (en $\\text{kJ}\\cdot\\text{kg}^{-1}$) pour $h_L = 400$, $\\Delta_{\\text{vap}} h = 2200$ et $x_V = 0{,}5$ ?", en: "Specific enthalpy $h = h_L + x_V \\Delta_{\\text{vap}} h$ (kJ/kg) for $h_L = 400, \\Delta_{\\text{vap}} h = 2200, x_V = 0.5$?" }, answers: ["1500"], hint: { fr: "$400 + 0{,}5 \\times 2200$.", en: "$400 + 1100$." }, solution: { fr: "$1500\\text{ kJ}\\cdot\\text{kg}^{-1}$.", en: "$1500\\text{ kJ/kg}$." } },
            { question: { fr: "Combien de phases coexistent au point triple d'un corps pur ?", en: "How many phases coexist at the triple point of a pure substance?" }, answers: ["3"], hint: { fr: "Solide, liquide et vapeur.", en: "Solid, liquid, gas." }, solution: { fr: "$3$ phases.", en: "$3$ phases." } },
            { question: { fr: "Pour l'eau liquide ($c = 4{,}2\\text{ kJ}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$), chaleur (en $\\text{kJ}$) pour chauffer $m = 1\\text{ kg}$ de $20^\\circ\\text{C}$ à $70^\\circ\\text{C}$ ?", en: "Heat (kJ) to warm $1\\text{ kg}$ of water ($c = 4.2\\text{ kJ/(kg·K)}$) from $20^\\circ\\text{C}$ to $70^\\circ\\text{C}$?" }, answers: ["210"], hint: { fr: "$1 \\times 4{,}2 \\times 50$.", en: "$4.2 \\times 50$." }, solution: { fr: "$210\\text{ kJ}$.", en: "$210\\text{ kJ}$." } },
            { question: { fr: "Au-delà du point critique ($T > T_c$), peut-on encore observer une transition discontinue liquide-vapeur : oui (1) ou non (0) ?", en: "Above the critical point ($T > T_c$), is there a discontinuous liquid-vapor transition: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Fluide supercritique continu.", en: "No (supercritical fluid)." }, solution: { fr: "$0$ (non).", en: "$0$ (no)." } },
            { question: { fr: "Si on condense $m = 0{,}5\\text{ kg}$ de vapeur ($\\Delta_{\\text{vap}} h = 2260\\text{ kJ}\\cdot\\text{kg}^{-1}$), que vaut $\\Delta H$ du fluide (en $\\text{kJ}$, avec son signe) ?", en: "Condensing $0.5\\text{ kg}$ of steam ($\\Delta_{\\text{vap}} h = 2260\\text{ kJ/kg}$): find $\\Delta H$ (kJ, with sign)." }, answers: ["-1130"], hint: { fr: "La liquéfaction est exothermique : $\\Delta H = -m \\Delta_{\\text{vap}} h$.", en: "$-0.5 \\times 2260$." }, solution: { fr: "$-1130\\text{ kJ}$.", en: "$-1130\\text{ kJ}$." } },
            { question: { fr: "En régime diphasé $L+V$ d'un corps pur, la variance thermodynamique vaut combien ?", en: "What is the thermodynamic variance of a two-phase pure substance?" }, answers: ["1"], hint: { fr: "$P = P_{\\text{sat}}(T)$ : un seul paramètre intensif libre.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Théorème des moments : $v_L = 0{,}001$, $v_V = 1{,}001$, $v = 0{,}701$. Calculer $x_V$.", en: "Lever rule: $v_L=0.001, v_V=1.001, v=0.701$. Find $x_V$." }, answers: ["0.7", "0,7"], hint: { fr: "$0{,}700 / 1{,}000$.", en: "$0.7$." }, solution: { fr: "$0{,}7$.", en: "$0.7$." } },
        { question: { fr: "Variation d'entropie $\\Delta S$ (en $\\text{J}\\cdot\\text{K}^{-1}$) pour vaporiser $Q = 6000\\text{ J}$ à $T = 300\\text{ K}$ ?", en: "Entropy change (J/K) to vaporize $Q=6000\\text{ J}$ at $300\\text{ K}$?" }, answers: ["20"], hint: { fr: "$6000 / 300$.", en: "$20$." }, solution: { fr: "$20\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$20\\text{ J/K}$." } },
        { question: { fr: "Enthalpie de vaporisation de $m = 3\\text{ kg}$ d'eau ($\\Delta_{\\text{vap}} h = 2250\\text{ kJ}\\cdot\\text{kg}^{-1}$, en $\\text{kJ}$) ?", en: "Vaporization enthalpy (kJ) of $3\\text{ kg}$ water ($2250\\text{ kJ/kg}$)?" }, answers: ["6750"], hint: { fr: "$3 \\times 2250$.", en: "$6750$." }, solution: { fr: "$6750\\text{ kJ}$.", en: "$6750\\text{ kJ}$." } },
        { question: { fr: "Au point critique $C$, l'enthalpie de vaporisation $\\Delta_{\\text{vap}} h(T_c)$ vaut combien ?", en: "At the critical point $C$, what is $\\Delta_{\\text{vap}} h(T_c)$?" }, answers: ["0"], hint: { fr: "Les phases liquide et vapeur se confondent.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Sur le diagramme $(P,v)$, une isotherme dans le domaine $L+V$ est un segment horizontal (1) ou vertical (0) ?", en: "On a $(P,v)$ plot, an isotherm inside the $L+V$ dome is horizontal (1) or vertical (0)?" }, answers: ["1"], hint: { fr: "$P = P_{\\text{sat}}(T) = \\text{cte}$.", en: "Horizontal (1)." }, solution: { fr: "$1$ (horizontal).", en: "$1$ (horizontal)." } }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-solide-rotation",
      title: {
        fr: "Mécanique du solide en rotation autour d'un axe fixe",
        en: "Rigid Body Rotation About a Fixed Axis"
      },
      subtitle: {
        fr: "Moment d'inertie $J_\\Delta$, théorème du moment cinétique $J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$, pendule pesant et énergie cinétique $E_c = \\frac{1}{2} J_\\Delta \\omega^2$",
        en: "Moment of inertia $J_\\Delta$, angular momentum theorem $J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$, physical pendulum & kinetic energy"
      },
      diagram: "solide-rotation",
      sections: [
        {
          title: {
            fr: "1. Cinématique de rotation, moment d'inertie et théorème du moment cinétique scalaire",
            en: "1. Rotational Kinematics, Moment of Inertia & Angular Momentum Theorem"
          },
          content: {
            fr: "**Solide indéformable en rotation autour d'un axe fixe $\\Delta$ :**\nChaque point $M_i$ à la distance $r_i$ de l'axe $\\Delta$ décrit un cercle de vitesse $v_i = r_i |\\dot{\\theta}|$ (avec $\\omega = \\dot{\\theta}$). Le **moment d'inertie** par rapport à $\\Delta$ vaut :\n$$J_\\Delta = \\sum_i m_i r_i^2 = \\iiint r^2\\,dm \\quad (\\text{en kg}\\cdot\\text{m}^2).$$\n*Valeurs usuelles :* cerceau $mR^2$, disque/cylindre plein $\\frac{1}{2}mR^2$, tige de longueur $L$ par rapport à son centre $\\frac{1}{12}mL^2$ (par rapport à une extrémité $\\frac{1}{3}mL^2$), sphère pleine $\\frac{2}{5}mR^2$.\n\n**Théorème du moment cinétique scalaire (TMC) :**\nEn notant $L_\\Delta = J_\\Delta \\dot{\\theta}$ le moment cinétique selon $\\Delta$ et $\\mathcal{M}_\\Delta(\\vec{F}) = \\pm F \\cdot d$ le moment d'une force (bras de levier $d$) :\n$$J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}}).$$\n\n**Énergie cinétique et puissance :**\n$$E_c = \\frac{1}{2} J_\\Delta \\dot{\\theta}^2, \\qquad \\mathcal{P}(\\vec{F}_{\\text{ext}}) = \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}}) \\cdot \\dot{\\theta}, \\qquad \\frac{dE_c}{dt} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}}) \\cdot \\dot{\\theta}.$$\n*Application (pendule pesant, centre d'inertie $G$ à distance $a$ de $\\Delta$) :* $J_\\Delta \\ddot{\\theta} + m g a \\sin\\theta = 0$, soit aux petits angles $\\omega_0 = \\sqrt{\\frac{mga}{J_\\Delta}}$.",
            en: "**Rigid body rotating about a fixed axis $\\Delta$:**\nThe **moment of inertia** is $J_\\Delta = \\iiint r^2\\,dm$ (hoop $mR^2$, solid disk $\\frac{1}{2}mR^2$, rod about center $\\frac{1}{12}mL^2$, solid sphere $\\frac{2}{5}mR^2$).\n\n**Angular momentum theorem:**\n$$J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}}), \\qquad L_\\Delta = J_\\Delta \\omega.$$\n\n**Kinetic energy & power:**\n$$E_c = \\frac{1}{2}J_\\Delta \\omega^2, \\qquad \\mathcal{P} = \\mathcal{M}_\\Delta \\cdot \\omega.$$"
          },
          tip: {
            fr: "Les forces intérieures au solide ont une somme des moments **toujours nulle** (par action-réaction), et une liaison pivot parfaite n'exerce aucun couple résistant selon $\\Delta$ ($\\mathcal{M}_\\Delta = 0$) !",
            en: "Internal forces have zero net torque by Newton's 3rd law, and an ideal hinge exerts zero torque along axis $\\Delta$!"
          },
          formula: "$$J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}}) \\quad ; \\quad E_c = \\frac{1}{2}J_\\Delta \\omega^2 \\quad ; \\quad \\omega_0 = \\sqrt{\\frac{mga}{J_\\Delta}}$$",
          example: {
            problem: {
              fr: "Un disque plein homogène de masse $m = 4{,}0\\text{ kg}$ et de rayon $R = 0{,}50\\text{ m}$ ($J_\\Delta = \\frac{1}{2}mR^2$) est soumis à un couple moteur constant $\\mathcal{M} = 3{,}0\\text{ N}\\cdot\\text{m}$. Calculer son accélération angulaire $\\ddot{\\theta}$ et son énergie cinétique après $\\Delta t = 2{,}0\\text{ s}$ (départ au repos).",
              en: "A uniform solid disk ($m = 4.0\\text{ kg}, R = 0.50\\text{ m}, J_\\Delta = \\frac{1}{2}mR^2$) receives a constant torque $\\mathcal{M} = 3.0\\text{ N}\\cdot\\text{m}$ from rest. Find angular acceleration $\\ddot{\\theta}$ and kinetic energy at $t = 2.0\\text{ s}$."
            },
            steps: [
              {
                title: { fr: "Calculer le moment d'inertie $J_\\Delta$ et $\\ddot{\\theta}$", en: "Compute $J_\\Delta$ and $\\ddot{\\theta}$" },
                detail: { fr: "$J_\\Delta = \\frac{1}{2} \\times 4{,}0 \\times 0{,}50^2 = 0{,}50\\text{ kg}\\cdot\\text{m}^2$, d'où $\\ddot{\\theta} = \\frac{\\mathcal{M}}{J_\\Delta} = \\frac{3{,}0}{0{,}50} = 6{,}0\\text{ rad}\\cdot\\text{s}^{-2}$.", en: "$J_\\Delta = 0.50\\text{ kg}\\cdot\\text{m}^2 \\implies \\ddot{\\theta} = 6.0\\text{ rad}\\cdot\\text{s}^{-2}$." }
              },
              {
                title: { fr: "En déduire $\\omega(2)$ et $E_c$", en: "Deduce $\\omega(2)$ and $E_c$" },
                detail: { fr: "$\\omega = \\ddot{\\theta} t = 12\\text{ rad}\\cdot\\text{s}^{-1}$, donc $E_c = \\frac{1}{2} J_\\Delta \\omega^2 = 0{,}5 \\times 0{,}50 \\times 144 = 36\\text{ J}$.", en: "$\\omega = 12\\text{ rad/s} \\implies E_c = 36\\text{ J}$." }
              }
            ],
            conclusion: {
              fr: "$\\ddot{\\theta} = 6{,}0\\text{ rad}\\cdot\\text{s}^{-2}$ et $E_c = 36\\text{ J}$ à $t = 2{,}0\\text{ s}$.",
              en: "$\\ddot{\\theta} = 6.0\\text{ rad}\\cdot\\text{s}^{-2}$ and $E_c = 36\\text{ J}$."
            }
          },
          exercises: [
            { question: { fr: "Moment d'inertie $J_\\Delta = \\frac{1}{2} m R^2$ (en $\\text{kg}\\cdot\\text{m}^2$) d'un disque plein de masse $m = 8\\text{ kg}$ et rayon $R = 0{,}5\\text{ m}$ ?", en: "Moment of inertia $\\frac{1}{2}mR^2$ ($\\text{kg}\\cdot\\text{m}^2$) of a solid disk ($m=8\\text{ kg}, R=0.5\\text{ m}$)?" }, answers: ["1", "1.0"], hint: { fr: "$0{,}5 \\times 8 \\times 0{,}25$.", en: "$1\\text{ kg}\\cdot\\text{m}^2$." }, solution: { fr: "$1\\text{ kg}\\cdot\\text{m}^2$.", en: "$1\\text{ kg}\\cdot\\text{m}^2$." } },
            { question: { fr: "Énergie cinétique $E_c = \\frac{1}{2} J_\\Delta \\omega^2$ (en $\\text{J}$) pour $J_\\Delta = 2\\text{ kg}\\cdot\\text{m}^2$ et $\\omega = 5\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Rotational kinetic energy $\\frac{1}{2}J_\\Delta \\omega^2$ (J) for $J_\\Delta = 2, \\omega = 5$?" }, answers: ["25"], hint: { fr: "$0{,}5 \\times 2 \\times 25$.", en: "$25\\text{ J}$." }, solution: { fr: "$25\\text{ J}$.", en: "$25\\text{ J}$." } },
            { question: { fr: "Accélération angulaire $\\ddot{\\theta} = \\mathcal{M}_\\Delta / J_\\Delta$ (en $\\text{rad}\\cdot\\text{s}^{-2}$) pour $\\mathcal{M}_\\Delta = 12\\text{ N}\\cdot\\text{m}$ et $J_\\Delta = 3\\text{ kg}\\cdot\\text{m}^2$ ?", en: "Angular acceleration (rad/s²) for torque $12\\text{ N}\\cdot\\text{m}$ and $J_\\Delta = 3$?" }, answers: ["4"], hint: { fr: "$12 / 3$.", en: "$4$." }, solution: { fr: "$4\\text{ rad}\\cdot\\text{s}^{-2}$.", en: "$4\\text{ rad/s}^2$." } },
            { question: { fr: "Puissance mécanique $\\mathcal{P} = \\mathcal{M}_\\Delta \\cdot \\omega$ (en $\\text{W}$) d'un moteur délivrant $\\mathcal{M}_\\Delta = 15\\text{ N}\\cdot\\text{m}$ à $\\omega = 20\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Mechanical power $\\mathcal{M}\\omega$ (W) for $\\mathcal{M}=15\\text{ N}\\cdot\\text{m}$ at $\\omega=20\\text{ rad/s}$?" }, answers: ["300"], hint: { fr: "$15 \\times 20$.", en: "$300\\text{ W}$." }, solution: { fr: "$300\\text{ W}$.", en: "$300\\text{ W}$." } },
            { question: { fr: "Moment d'inertie d'un cerceau $J_\\Delta = m R^2$ (en $\\text{kg}\\cdot\\text{m}^2$) pour $m = 3\\text{ kg}$ et $R = 2\\text{ m}$ ?", en: "Moment of inertia of a hoop $mR^2$ for $m=3\\text{ kg}, R=2\\text{ m}$?" }, answers: ["12"], hint: { fr: "$3 \\times 4$.", en: "$12$." }, solution: { fr: "$12\\text{ kg}\\cdot\\text{m}^2$.", en: "$12\\text{ kg}\\cdot\\text{m}^2$." } },
            { question: { fr: "Pulsation propre $\\omega_0 = \\sqrt{mga / J_\\Delta}$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un pendule pesant avec $m = 2\\text{ kg}, g = 10, a = 0{,}5\\text{ m}, J_\\Delta = 0{,}4\\text{ kg}\\cdot\\text{m}^2$ ?", en: "Natural angular frequency $\\sqrt{mga/J_\\Delta}$ (rad/s) for $m=2, g=10, a=0.5, J_\\Delta=0.4$?" }, answers: ["5"], hint: { fr: "$\\sqrt{10 / 0{,}4} = \\sqrt{25}$.", en: "$\\sqrt{25} = 5$." }, solution: { fr: "$5\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$5\\text{ rad/s}$." } },
            { question: { fr: "Moment cinétique $L_\\Delta = J_\\Delta \\omega$ (en $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$) d'un volant d'inertie ($J_\\Delta = 0{,}5$, $\\omega = 16$) ?", en: "Angular momentum $L_\\Delta = J_\\Delta \\omega$ for $J_\\Delta = 0.5, \\omega = 16$?" }, answers: ["8"], hint: { fr: "$0{,}5 \\times 16$.", en: "$8$." }, solution: { fr: "$8\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$.", en: "$8$." } },
            { question: { fr: "Un patineur en rotation isolé divise son moment d'inertie $J_\\Delta$ par $2$ en ramenant les bras ($L_\\Delta = \\text{cte}$). Par quel facteur sa vitesse $\\omega$ est-elle multipliée ?", en: "An isolated skater halves $J_\\Delta$ ($L_\\Delta = \\text{const}$). By what factor does $\\omega$ multiply?" }, answers: ["2"], hint: { fr: "$J_1 \\omega_1 = J_2 \\omega_2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dans l'exercice précédent (patineur qui divise $J_\\Delta$ par $2$ à $L_\\Delta$ constant), par quel facteur son énergie cinétique $E_c = L_\\Delta^2 / (2J_\\Delta)$ est-elle multipliée ?", en: "When the skater halves $J_\\Delta$ at constant $L_\\Delta$, by what factor does $E_c = L_\\Delta^2/(2J_\\Delta)$ multiply?" }, answers: ["2"], hint: { fr: "Les muscles fournissent un travail positif !", en: "$2$." }, solution: { fr: "$2$ (travail musculaire).", en: "$2$." } },
            { question: { fr: "Moment d'une force tangentielle $F = 20\\text{ N}$ appliquée au bord d'une poulie de rayon $R = 0{,}3\\text{ m}$ (en $\\text{N}\\cdot\\text{m}$) ?", en: "Torque (N·m) of a tangential $20\\text{ N}$ force on a pulley of radius $0.3\\text{ m}$?" }, answers: ["6"], hint: { fr: "$\\mathcal{M} = F \\cdot R$.", en: "$20 \\times 0.3$." }, solution: { fr: "$6\\text{ N}\\cdot\\text{m}$.", en: "$6\\text{ N}\\cdot\\text{m}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Moment d'inertie d'une tige ($J_\\Delta = \\frac{1}{3}mL^2$, axe à une extrémité) pour $m = 3\\text{ kg}, L = 2\\text{ m}$ ?", en: "Rod moment of inertia $\\frac{1}{3}mL^2$ for $m=3\\text{ kg}, L=2\\text{ m}$?" }, answers: ["4"], hint: { fr: "$\\frac{1}{3} \\times 3 \\times 4$.", en: "$4$." }, solution: { fr: "$4\\text{ kg}\\cdot\\text{m}^2$.", en: "$4\\text{ kg}\\cdot\\text{m}^2$." } },
        { question: { fr: "Énergie cinétique (en $\\text{J}$) pour $J_\\Delta = 4$ et $\\omega = 3\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Kinetic energy (J) for $J_\\Delta=4, \\omega=3$?" }, answers: ["18"], hint: { fr: "$0{,}5 \\times 4 \\times 9$.", en: "$18$." }, solution: { fr: "$18\\text{ J}$.", en: "$18\\text{ J}$." } },
        { question: { fr: "Couple (en $\\text{N}\\cdot\\text{m}$) nécessaire pour accélérer $J_\\Delta = 2{,}5\\text{ kg}\\cdot\\text{m}^2$ à $\\ddot{\\theta} = 4\\text{ rad}\\cdot\\text{s}^{-2}$ ?", en: "Torque (N·m) for $J_\\Delta=2.5, \\ddot{\\theta}=4$?" }, answers: ["10"], hint: { fr: "$2{,}5 \\times 4$.", en: "$10$." }, solution: { fr: "$10\\text{ N}\\cdot\\text{m}$.", en: "$10\\text{ N}\\cdot\\text{m}$." } },
        { question: { fr: "Puissance (en $\\text{W}$) d'un couple de $8\\text{ N}\\cdot\\text{m}$ à $\\omega = 25\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Power (W) of $8\\text{ N}\\cdot\\text{m}$ torque at $25\\text{ rad/s}$?" }, answers: ["200"], hint: { fr: "$8 \\times 25$.", en: "$200$." }, solution: { fr: "$200\\text{ W}$.", en: "$200\\text{ W}$." } },
        { question: { fr: "Le moment cinétique $L_\\Delta$ se conserve si la somme des moments extérieurs selon $\\Delta$ est nulle : vrai (1) ou faux (0) ?", en: "Is $L_\\Delta$ conserved when net external torque along $\\Delta$ vanishes: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$dL_\\Delta / dt = 0$.", en: "True." }, solution: { fr: "$1$ (vrai).", en: "$1$ (true)." } }
      ]
    }
  },

  // =========================================================================
  // PRÉPA SUP — PCSI (+2 -> 10 chapitres)
  // =========================================================================
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-cristallo",
      title: {
        fr: "Cristallographie : mailles cubiques (CS, CC, CFC) et compacité",
        en: "Crystallography: Cubic Unit Cells (SC, BCC, FCC) & Packing"
      },
      subtitle: {
        fr: "Multiplicité $Z$, coordinence, condition de tangence ($a\\sqrt{2} = 4R$), compacité $C$, sites interstitiels ($O, T$) et masse volumique",
        en: "Multiplicity $Z$, coordination number, tangency ($a\\sqrt{2} = 4R$), packing fraction $C$, interstitial sites & density"
      },
      diagram: "cristallographie",
      sections: [
        {
          title: {
            fr: "1. Modèle du cristal parfait, mailles cubiques et calcul de compacité",
            en: "1. Perfect Crystal Model, Cubic Cells & Packing Density"
          },
          content: {
            fr: "**Paramètres d'une maille cubique d'arête $a$ :**\nDans le modèle des sphères dures de rayon $R$, chaque atome situé sur un élément géométrique compte pour : **sommet $\\frac{1}{8}$**, **arête $\\frac{1}{4}$**, **face $\\frac{1}{2}$**, **centre de la maille $1$**.\n\n- **Cubique simple (CS)** : $Z = 1$, contact sur l'arête $a = 2R$, coordinence $6$, compacité $C = \\frac{\\pi}{6} \\approx 0{,}52$.\n- **Cubique centré (CC)** : $Z = 8\\times\\frac{1}{8} + 1 = 2$, contact sur la grande diagonale $a\\sqrt{3} = 4R$, coordinence $8$, compacité $C = \\frac{\\pi\\sqrt{3}}{8} \\approx 0{,}68$.\n- **Cubique faces centrées (CFC, empilement compact ABCABC)** : $Z = 8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$, contact sur la diagonale d'une face $a\\sqrt{2} = 4R$, coordinence $12$, compacité maximale :\n$$C = \\frac{Z \\cdot \\frac{4}{3}\\pi R^3}{a^3} = \\frac{\\pi\\sqrt{2}}{6} \\approx 0{,}74.$$\n\n**Sites interstitiels dans une maille CFC ($Z = 4$) :**\n- **$4$ sites octaédriques [O]** (centre du cube + milieux des 12 arêtes : $1 + 12\\times\\frac{1}{4} = 4$), rayon maximal $r_O = (\\sqrt{2} - 1)R \\approx 0{,}414\\,R$.\n- **$8$ sites tétraédriques [T]** (centres des 8 petits cubes d'arête $a/2$), rayon maximal $r_T = (\\sqrt{3/2} - 1)R \\approx 0{,}225\\,R$.\n\n**Masse volumique du cristal :**\n$$\\rho = \\frac{Z \\cdot M}{\\mathcal{N}_A \\cdot a^3}.$$",
            en: "**Cubic unit cell of edge $a$ (hard spheres of radius $R$):**\nAtom shares: corner $\\frac{1}{8}$, edge $\\frac{1}{4}$, face $\\frac{1}{2}$, interior $1$.\n- **SC:** $Z = 1$, $a = 2R$, coordination $6$, $C = \\pi/6 \\approx 0.52$.\n- **BCC:** $Z = 2$, $a\\sqrt{3} = 4R$, coordination $8$, $C = \\pi\\sqrt{3}/8 \\approx 0.68$.\n- **FCC:** $Z = 4$, $a\\sqrt{2} = 4R$, coordination $12$, $C = \\pi\\sqrt{2}/6 \\approx 0.74$.\n\n**FCC interstitial sites:** $4$ octahedral ($r_O = (\\sqrt{2}-1)R$) and $8$ tetrahedral ($r_T = (\\sqrt{3/2}-1)R$). Crystal density: $\\rho = \\frac{ZM}{\\mathcal{N}_A a^3}$."
          },
          tip: {
            fr: "Pour ne jamais te tromper sur le nombre de sites interstitiels dans une maille CFC ($Z = 4$) : il y a exactement **$1$ site [O] par atome** ($4$) et **$2$ sites [T] par atome** ($8$) !",
            en: "Easy FCC rule ($Z = 4$): there is **$1$ octahedral site per atom** ($4$) and **$2$ tetrahedral sites per atom** ($8$)!"
          },
          formula: "$$Z_{\\text{CFC}} = 4 \\; ; \\; a\\sqrt{2} = 4R \\; ; \\; C_{\\text{CFC}} = \\frac{\\pi\\sqrt{2}}{6} \\approx 0{,}74 \\; ; \\; \\rho = \\frac{Z M}{\\mathcal{N}_A a^3}$$",
          example: {
            problem: {
              fr: "Le cuivre cristallise en structure CFC avec $a = 360\\text{ pm}$. Calculer la multiplicité $Z$, le rayon atomique $R$ (en $\\text{pm}$, arrondi à l'entier avec $\\sqrt{2} \\approx 1{,}414$) et le nombre de sites tétraédriques par maille.",
              en: "Copper has an FCC lattice with $a = 360\\text{ pm}$. Find multiplicity $Z$, atomic radius $R$ (pm, $\\sqrt{2} \\approx 1.414$), and the number of tetrahedral sites per cell."
            },
            steps: [
              {
                title: { fr: "Calculer $Z$ et le rayon atomique $R$", en: "Compute $Z$ and atomic radius $R$" },
                detail: { fr: "$Z = 8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$. Tangence sur la diagonale d'une face : $R = \\frac{a\\sqrt{2}}{4} = \\frac{360 \\times 1{,}414}{4} = 90 \\times 1{,}414 \\approx 127\\text{ pm}$.", en: "$Z = 4$ and $R = a\\sqrt{2}/4 \\approx 127\\text{ pm}$." }
              },
              {
                title: { fr: "Compter les sites tétraédriques", en: "Count tetrahedral sites" },
                detail: { fr: "Il y a $8$ petits cubes de côté $a/2$ dans la maille CFC, chacun contenant $1$ site [T] au centre, soit $8$ sites [T].", en: "There are $8$ tetrahedral sites per FCC cell." }
              }
            ],
            conclusion: {
              fr: "$Z = 4$, $R \\approx 127\\text{ pm}$ et $8$ sites tétraédriques par maille.",
              en: "$Z = 4$, $R \\approx 127\\text{ pm}$, and $8$ tetrahedral sites per cell."
            }
          },
          exercises: [
            { question: { fr: "Multiplicité $Z$ (nombre d'atomes par maille) d'une structure cubique faces centrées (CFC) ?", en: "Multiplicity $Z$ of an FCC unit cell?" }, answers: ["4"], hint: { fr: "$8 \\times 1/8 + 6 \\times 1/2$.", en: "$4$." }, solution: { fr: "$Z = 4$.", en: "$4$." } },
            { question: { fr: "Multiplicité $Z$ d'une structure cubique centrée (CC) ?", en: "Multiplicity $Z$ of a BCC unit cell?" }, answers: ["2"], hint: { fr: "$8 \\times 1/8 + 1$.", en: "$2$." }, solution: { fr: "$Z = 2$.", en: "$2$." } },
            { question: { fr: "Coordinence (nombre de plus proches voisins) d'un atome dans une maille CFC ?", en: "Coordination number in an FCC lattice?" }, answers: ["12"], hint: { fr: "Empilement compact : $12$ voisins.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
            { question: { fr: "Coordinence d'un atome dans une maille cubique centrée (CC) ?", en: "Coordination number in a BCC lattice?" }, answers: ["8"], hint: { fr: "L'atome central touche les $8$ sommets.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Nombre total de sites octaédriques [O] appartenant en propre à une maille CFC ?", en: "Number of octahedral sites per FCC unit cell?" }, answers: ["4"], hint: { fr: "$1$ au centre + $12 \\times 1/4$ sur les arêtes.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Nombre total de sites tétraédriques [T] dans une maille CFC ?", en: "Number of tetrahedral sites per FCC unit cell?" }, answers: ["8"], hint: { fr: "$2$ par atome ($2Z$).", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
            { question: { fr: "Compacité maximale (arrondie à 2 décimales) d'une maille CFC ?", en: "Packing fraction of an FCC lattice (2 decimal places)?" }, answers: ["0.74", "0,74"], hint: { fr: "$\\pi\\sqrt{2} / 6 \\approx 0{,}74$.", en: "$0.74$." }, solution: { fr: "$0{,}74$ ($74\\%$).", en: "$0.74$." } },
            { question: { fr: "Dans une maille cubique simple (CS) de rayon atomique $R = 150\\text{ pm}$, quel est le paramètre de maille $a$ (en $\\text{pm}$) ?", en: "In a simple cubic cell with $R = 150\\text{ pm}$, what is edge length $a$ (pm)?" }, answers: ["300"], hint: { fr: "$a = 2R$.", en: "$300\\text{ pm}$." }, solution: { fr: "$300\\text{ pm}$.", en: "$300\\text{ pm}$." } },
            { question: { fr: "Dans $\\text{NaCl}$ (réseau CFC de $\\text{Cl}^-$ dont tous les sites [O] sont occupés par $\\text{Na}^+$), combien de motifs $\\text{NaCl}$ contient une maille ?", en: "How many $\\text{NaCl}$ formula units are in one FCC rock-salt unit cell?" }, answers: ["4"], hint: { fr: "$4$ ions $\\text{Cl}^-$ et $4$ ions $\\text{Na}^+$.", en: "$4$." }, solution: { fr: "$4$ motifs $\\text{NaCl}$.", en: "$4$." } },
            { question: { fr: "Dans le diamant (maille CFC de carbone avec la moitié des sites [T] occupés), quelle est la multiplicité $Z$ en atomes de carbone ?", en: "Diamond has an FCC lattice with half of its tetrahedral sites occupied. Find $Z$." }, answers: ["8"], hint: { fr: "$4 + 8/2 = 8$.", en: "$8$." }, solution: { fr: "$Z = 8$.", en: "$8$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Dans une maille CFC, la tangence $a\\sqrt{2} = 4R$ donne $a$ (en $\\text{pm}$) si $R\\sqrt{2} = 200\\text{ pm}$ ?", en: "In FCC, $a\\sqrt{2} = 4R$: find $a$ (pm) if $R\\sqrt{2} = 200\\text{ pm}$." }, answers: ["400"], hint: { fr: "$a = 2 R\\sqrt{2}$.", en: "$400\\text{ pm}$." }, solution: { fr: "$400\\text{ pm}$.", en: "$400\\text{ pm}$." } },
        { question: { fr: "Compacité (arrondie à 2 décimales) d'une maille cubique centrée CC ($\\pi\\sqrt{3}/8$) ?", en: "BCC packing fraction (2 decimal places)?" }, answers: ["0.68", "0,68"], hint: { fr: "$0{,}68$.", en: "$0.68$." }, solution: { fr: "$0{,}68$.", en: "$0.68$." } },
        { question: { fr: "Un atome placé au milieu d'une arête d'un cube compte pour $1/k$ dans la maille. Que vaut $k$ ?", en: "An atom on a cube edge counts for $1/k$ of the cell. Find $k$." }, answers: ["4"], hint: { fr: "Partagé entre $4$ mailles adjacentes.", en: "$4$." }, solution: { fr: "$k = 4$.", en: "$4$." } },
        { question: { fr: "Nombre de sites [T] par atome dans un empilement CFC ?", en: "Number of tetrahedral sites per atom in FCC?" }, answers: ["2"], hint: { fr: "$8 / 4 = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
        { question: { fr: "La compacité d'un empilement hexagonal compact (HC) est-elle égale à celle du CFC ($0{,}74$) : oui (1) ou non (0) ?", en: "Does HCP have the same packing fraction ($0.74$) as FCC: yes (1) or no (0)?" }, answers: ["1"], hint: { fr: "Les deux empilements compacts atteignent la compacité maximale $\\pi\\sqrt{2}/6$.", en: "Yes (1)." }, solution: { fr: "$1$ (oui).", en: "$1$ (yes)." } }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-chimie-orga-pcsi",
      title: {
        fr: "Chimie organique PCSI : stéréochimie, SN1/SN2, E1/E2 et organomagnésiens",
        en: "PCSI Organic Chemistry: Stereochemistry, SN1/SN2, E1/E2 & Grignard"
      },
      subtitle: {
        fr: "Chiralité ($R/S$, $Z/E$), substitutions nucléophiles (inversion de Walden), éliminations (Zaïtsev) et réactifs de Grignard $\\text{R–MgX}$",
        en: "Chirality ($R/S, Z/E$), nucleophilic substitution (Walden inversion), elimination (Zaitsev) & Grignard reagents"
      },
      diagram: "vsepr",
      sections: [
        {
          title: {
            fr: "1. Stéréochimie, mécanismes SN1/SN2, E1/E2 et réactivité des organomagnésiens",
            en: "1. Stereochemistry, SN1/SN2, E1/E2 & Organomagnesium Reagents"
          },
          content: {
            fr: "**Stéréochimie et chiralité :**\nUne molécule est **chirale** si elle n'est pas superposable à son image dans un miroir (souvent grâce à un carbone asymétrique $C^*$ lié à $4$ groupes différents). Deux **énantiomères** ont des propriétés physiques identiques sauf leur pouvoir rotatoire opposé ; un mélange équimolaire ($50/50$) est un **mélange racémique** (optiquement inactif). Avec $n$ carbones asymétriques sans symétrie interne, il existe au plus $2^n$ stéréoisomères.\n\n**Substitutions nucléophiles ($\\text{SN}_1$ vs $\\text{SN}_2$) :**\n- **$\\text{SN}_2$** (concertée, 1 étape, substrat primaire/peu encombré) : cinétique d'ordre $2$ ($v = k[\\text{RX}][\\text{Nu}^-]$), **stéréospécifique avec inversion de Walden**.\n- **$\\text{SN}_1$** (2 étapes via un **carbocation plan** $R^+$, substrat tertiaire/stabilisé) : cinétique d'ordre $1$ ($v = k[\\text{RX}]$), conduit à une **racémisation**.\n\n**Éliminations ($\\text{E}_1, \\text{E}_2$) :**\nElles forment un alcène (règle de **Zaïtsev** : l'alcène le plus substitué est majoritaire). La $\\text{E}_2$ est concertée (ordre $2$) et exige une géométrie **anti-périplanaire**.\n\n**Organomagnésiens mixtes $\\text{R–MgX}$ (Grignard) :**\nLa liaison $\\text{C}^{\\delta-}—\\text{Mg}^{\\delta+}$ rend le carbone fortement **nucléophile** et **basique** (milieu rigoureusement **anhydre** obligatoire !). Addition sur carbonyle puis hydrolyse acide :\n- Formaldéhyde $\\to$ alcool $I$ ; Aldéhyde $\\to$ alcool $II$ ; Cétone ou ester ($2\\text{ éq.}$) $\\to$ alcool $III$.",
            en: "**Stereochemistry:**\nWith $n$ asymmetric carbons (no internal symmetry), there are up to $2^n$ stereoisomers. A $50/50$ enantiomer mix is **racemic** (zero optical rotation).\n\n**Nucleophilic substitution ($\\text{SN}_1$ vs $\\text{SN}_2$):**\n- **$\\text{SN}_2$:** concerted, 2nd order ($v = k[\\text{RX}][\\text{Nu}^-]$), stereospecific **Walden inversion** (favored on primary substrates).\n- **$\\text{SN}_1$:** 2-step via planar carbocation, 1st order ($v = k[\\text{RX}]$), leads to **racemization** (favored on tertiary substrates).\n\n**Grignard reagents ($\\text{R–MgX}$):**\nStrongly nucleophilic and basic (strictly anhydrous solvent required). Addition to carbonyl + acidic workup yields primary (from $\\text{HCHO}$), secondary (from aldehyde), or tertiary (from ketone/ester) alcohols."
          },
          tip: {
            fr: "Ne confonds jamais la cinétique : dans le nom **$\\text{SN}_1$**, le « 1 » signifie **ordre global 1** (et 2 étapes) ; dans **$\\text{SN}_2$**, le « 2 » signifie **ordre global 2** (et 1 seule étape concertée) !",
            en: "The number in $\\text{SN}_1$ / $\\text{SN}_2$ is the **kinetic order** (unimolecular vs bimolecular), NOT the number of steps!"
          },
          formula: "$$v_{\\text{SN}_2} = k[\\text{RX}][\\text{Nu}^-] \\quad ; \\quad v_{\\text{SN}_1} = k[\\text{RX}] \\quad ; \\quad N_{\\max} = 2^n$$",
          example: {
            problem: {
              fr: "On fait réagir du bromure d'éthylmagnésium ($\\text{CH}_3\\text{CH}_2\\text{MgBr}$) sur la propanone ($\\text{CH}_3\\text{COCH}_3$) en milieu éther anhydre, suivi d'une hydrolyse acide. Quelle est la classe de l'alcool obtenu et combien d'atomes de carbone possède-t-il ?",
              en: "Ethylmagnesium bromide ($\\text{C}_2\\text{H}_5\\text{MgBr}$) reacts with propanone ($\\text{CH}_3\\text{COCH}_3$) in dry ether followed by acidic hydrolysis. Find the alcohol class and total carbon count."
            },
            steps: [
              {
                title: { fr: "Identifier la réaction d'addition nucléophile", en: "Identify nucleophilic addition" },
                detail: { fr: "La propanone ($3$ carbones) est une cétone ; le groupe éthyle ($2$ carbones) s'additionne sur le carbone carbonylé, donnant le 2-méthylbutan-2-ol.", en: "Addition of the ethyl group ($2$ C) to propanone ($3$ C) gives 2-methylbutan-2-ol." }
              },
              {
                title: { fr: "Conclure sur la classe et le nombre de carbones", en: "Determine class and carbon count" },
                detail: { fr: "Une cétone + $\\text{RMgX}$ donne toujours un **alcool tertiaire (classe 3)** comportant $3 + 2 = 5$ carbones.", en: "Ketone + Grignard always gives a **tertiary (class 3)** alcohol with $3 + 2 = 5$ carbons." }
              }
            ],
            conclusion: {
              fr: "On obtient un alcool **tertiaire** (classe 3) à **$5$ atomes de carbone** (2-méthylbutan-2-ol).",
              en: "A **tertiary** (class 3) alcohol with **$5$ carbon atoms** is formed."
            }
          },
          exercises: [
            { question: { fr: "Nombre maximal $2^n$ de stéréoisomères de configuration pour une molécule possédant $n = 3$ carbones asymétriques (sans plan de symétrie) ?", en: "Maximum number $2^n$ of stereoisomers for $n = 3$ chiral centers?" }, answers: ["8"], hint: { fr: "$2^3 = 8$.", en: "$8$." }, solution: { fr: "$8$ stéréoisomères.", en: "$8$." } },
            { question: { fr: "Ordre cinétique global d'une réaction de substitution nucléophile $\\text{SN}_2$ ?", en: "Overall kinetic order of an $\\text{SN}_2$ reaction?" }, answers: ["2"], hint: { fr: "$v = k[\\text{RX}][\\text{Nu}^-]$ : ordre $1 + 1 = 2$.", en: "$2$." }, solution: { fr: "Ordre $2$.", en: "$2$." } },
            { question: { fr: "Ordre cinétique global d'une réaction $\\text{SN}_1$ ?", en: "Overall kinetic order of an $\\text{SN}_1$ reaction?" }, answers: ["1"], hint: { fr: "$v = k[\\text{RX}]$ : ordre $1$.", en: "$1$." }, solution: { fr: "Ordre $1$.", en: "$1$." } },
            { question: { fr: "Nombre d'étapes élémentaires dans un mécanisme $\\text{SN}_1$ (formation du carbocation puis attaque) ?", en: "Number of elementary steps in an $\\text{SN}_1$ mechanism?" }, answers: ["2"], hint: { fr: "2 étapes (via carbocation plan).", en: "$2$." }, solution: { fr: "$2$ étapes.", en: "$2$." } },
            { question: { fr: "Si on double $[\\text{Nu}^-]$ dans une $\\text{SN}_2$, par quel facteur la vitesse $v$ est-elle multipliée ?", en: "Doubling $[\\text{Nu}^-]$ in an $\\text{SN}_2$ reaction multiplies the rate by what factor?" }, answers: ["2"], hint: { fr: "$v \\propto [\\text{Nu}^-]$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si on double $[\\text{Nu}^-]$ dans une $\\text{SN}_1$, par quel facteur la vitesse $v$ est-elle multipliée ?", en: "Doubling $[\\text{Nu}^-]$ in an $\\text{SN}_1$ reaction multiplies the rate by what factor?" }, answers: ["1"], hint: { fr: "La vitesse ne dépend pas de $[\\text{Nu}^-]$.", en: "$1$ (unchanged)." }, solution: { fr: "$1$ (inchangée).", en: "$1$." } },
            { question: { fr: "Classe (1, 2 ou 3) de l'alcool obtenu par action d'un organomagnésien $\\text{RMgX}$ sur un aldéhyde $\\text{R'CHO}$ ($\\text{R'} \\neq \\text{H}$) suivie d'hydrolyse ?", en: "Class (1, 2, or 3) of the alcohol formed from $\\text{RMgX}$ + aldehyde ($\\text{R'CHO}$)?" }, answers: ["2"], hint: { fr: "Aldéhyde $\\to$ alcool secondaire (classe 2).", en: "Secondary (2)." }, solution: { fr: "Classe $2$ (alcool secondaire).", en: "Class $2$." } },
            { question: { fr: "Nombre d'équivalents de $\\text{RMgX}$ qui réagissent sur un ester $\\text{R'COOR''}$ pour former un alcool tertiaire ?", en: "How many equivalents of $\\text{RMgX}$ react with an ester to give a tertiary alcohol?" }, answers: ["2"], hint: { fr: "Substitution puis addition : $2$ équivalents.", en: "$2$." }, solution: { fr: "$2$ équivalents.", en: "$2$." } },
            { question: { fr: "Une $\\text{SN}_2$ sur un carbone asymétrique pur s'accompagne d'une inversion de Walden (1) ou d'une racémisation (0) ?", en: "Does $\\text{SN}_2$ at a chiral center give Walden inversion (1) or racemization (0)?" }, answers: ["1"], hint: { fr: "Attaque dorsale concertée $\\implies$ inversion de Walden.", en: "Walden inversion (1)." }, solution: { fr: "$1$ (inversion de Walden).", en: "$1$." } },
            { question: { fr: "Pouvoir rotatoire $\\alpha$ (en degrés) d'un mélange racémique ($50\\%\\,R + 50\\%\\,S$) ?", en: "Optical rotation $\\alpha$ (degrees) of a racemic mixture?" }, answers: ["0"], hint: { fr: "Les rotations des deux énantiomères se compensent exactement.", en: "$0$." }, solution: { fr: "$0^\\circ$.", en: "$0^\\circ$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Nombre maximal de stéréoisomères pour $n = 4$ carbones asymétriques indépendants ?", en: "Max stereoisomers for $n=4$ chiral centers?" }, answers: ["16"], hint: { fr: "$2^4 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
        { question: { fr: "Nombre d'étapes d'un mécanisme concerté $\\text{SN}_2$ ou $\\text{E}_2$ ?", en: "Number of steps in concerted $\\text{SN}_2$ or $\\text{E}_2$?" }, answers: ["1"], hint: { fr: "Concerté = 1 seule étape.", en: "$1$." }, solution: { fr: "$1$ étape.", en: "$1$." } },
        { question: { fr: "Classe (1, 2 ou 3) de l'alcool obtenu par $\\text{RMgX}$ + méthanal ($\\text{HCHO}$) puis hydrolyse ?", en: "Class (1, 2, or 3) of alcohol from $\\text{RMgX}$ + formaldehyde ($\\text{HCHO}$)?" }, answers: ["1"], hint: { fr: "Alcool primaire (classe 1).", en: "Primary (1)." }, solution: { fr: "Classe $1$.", en: "Class $1$." } },
        { question: { fr: "Un organomagnésien $\\text{RMgX}$ est détruit par l'eau (protolyse $\\to \\text{RH}$) : vrai (1) ou faux (0) ?", en: "Is a Grignard reagent destroyed by water ($\\to \\text{RH}$): true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Base très forte : milieu anhydre indispensable.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$ (true)." } },
        { question: { fr: "Selon la règle de Zaïtsev, l'élimination forme majoritairement l'alcène le plus substitué (1) ou le moins substitué (0) ?", en: "Zaitsev's rule favors the most substituted (1) or least substituted (0) alkene?" }, answers: ["1"], hint: { fr: "Le plus substitué (le plus stable).", en: "Most substituted (1)." }, solution: { fr: "$1$ (le plus substitué).", en: "$1$." } }
      ]
    }
  },

  // =========================================================================
  // PRÉPA SPÉ — MP (+2 -> 10 chapitres)
  // =========================================================================
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-thermo-ouverts",
      title: {
        fr: "Thermodynamique des systèmes ouverts (1er principe industriel)",
        en: "Open-System Thermodynamics (Steady-Flow First Law)"
      },
      subtitle: {
        fr: "Écoulement permanent ($D_m = \\text{cte}$), bilan enthalpique $\\Delta h + \\Delta e_c + \\Delta e_p = w_u + q$, détentes de Joule-Thomson et machines frigorifiques",
        en: "Steady flow ($D_m = \\text{const}$), enthalpy balance $\\Delta h + \\Delta e_c + \\Delta e_p = w_u + q$, Joule-Thomson throttling & turbines"
      },
      diagram: "carnot",
      sections: [
        {
          title: {
            fr: "1. Premier et deuxième principes industriels en régime stationnaire",
            en: "1. First & Second Laws for Steady-Flow Open Systems"
          },
          content: {
            fr: "**Premier principe industriel (système ouvert en régime permanent, débit massique $D_m = \\text{cte}$) :**\nEntre la section d'entrée (1) et la section de sortie (2) d'une machine (turbine, compresseur, tuyère, échangeur), le travail des forces de pression aux frontières s'absorbe dans l'enthalpie massique $h = u + Pv$ :\n$$\\left(h_2 - h_1\\right) + \\frac{1}{2}\\left(v_2^2 - v_1^2\\right) + g\\left(z_2 - z_1\\right) = w_u + q$$\noù $w_u = \\mathcal{P}_u / D_m$ est le **travail utile massique** (reçu par le fluide via un arbre moteur/turbine) et $q = \\mathcal{P}_{\\text{th}} / D_m$ la chaleur massique reçue.\n\n**Cas classiques exigibles aux concours :**\n- **Compresseur / Turbine adiabatique** (variations cinétique et potentielle négligeables) : $w_u = h_2 - h_1$ et $\\mathcal{P}_u = D_m (h_2 - h_1)$.\n- **Détente de Joule-Thomson** (vanne / étranglement adiabatique sans partie mobile, $\\Delta e_c \\approx 0$) : **$h_2 = h_1$** (transformation **isenthalpique**).\n- **Tuyère adiabatique** ($w_u = 0, q = 0$) : $h_2 + \\frac{1}{2}v_2^2 = h_1 + \\frac{1}{2}v_1^2$.\n\n**Deuxième principe en régime permanent :**\n$$s_2 - s_1 = s_{\\text{éch}} + s_{\\text{créée}} \\ge \\frac{q}{T_{\\text{ext}}}.$$\nPour une turbine ou un compresseur **adiabatique réversible**, l'écoulement est **isentropique** ($s_2 = s_1$).",
            en: "**Steady-flow First Law (constant mass flow rate $D_m$):**\n$$(h_2 - h_1) + \\frac{1}{2}(v_2^2 - v_1^2) + g(z_2 - z_1) = w_u + q$$\nwhere $w_u = \\mathcal{P}_u / D_m$ is specific shaft work and $q = \\mathcal{P}_{\\text{th}} / D_m$ is specific heat.\n- **Adiabatic turbine/compressor:** $w_u = h_2 - h_1$, $\\mathcal{P}_u = D_m (h_2 - h_1)$.\n- **Joule-Thomson throttling valve:** **isenthalpic** ($h_2 = h_1$).\n- **Adiabatic nozzle:** $h + \\frac{1}{2}v^2 = \\text{const}$.\n- **Second law:** $s_2 - s_1 = s_{\\text{exch}} + s_{\\text{gen}}$ ($s_2 = s_1$ if adiabatic & reversible)."
          },
          tip: {
            fr: "Retiens le signe de $w_u = h_2 - h_1$ : dans une **turbine**, le fluide fournit du travail donc $w_u < 0$ ($h_2 < h_1$) ; dans un **compresseur**, le fluide reçoit du travail donc $w_u > 0$ ($h_2 > h_1$).",
            en: "Sign check for $w_u = h_2 - h_1$: in a **turbine**, $w_u < 0$ ($h_2 < h_1$); in a **compressor**, $w_u > 0$ ($h_2 > h_1$)."
          },
          formula: "$$\\Delta h + \\Delta e_c + \\Delta e_p = w_u + q \\quad ; \\quad \\mathcal{P}_u = D_m \\cdot w_u \\quad ; \\quad \\text{Joule-Thomson : } \\Delta h = 0$$",
          example: {
            problem: {
              fr: "De la vapeur traverse une turbine adiabatique à débit massique $D_m = 5{,}0\\text{ kg}\\cdot\\text{s}^{-1}$ (énergies cinétique et potentielle négligées). On mesure $h_1 = 3200\\text{ kJ}\\cdot\\text{kg}^{-1}$ à l'entrée et $h_2 = 2600\\text{ kJ}\\cdot\\text{kg}^{-1}$ à la sortie. Calculer la puissance mécanique fournie par la turbine.",
              en: "Steam flows through an adiabatic turbine at $D_m = 5.0\\text{ kg}\\cdot\\text{s}^{-1}$ with $h_1 = 3200$ and $h_2 = 2600\\text{ kJ}\\cdot\\text{kg}^{-1}$. Find the mechanical power delivered by the turbine."
            },
            steps: [
              {
                title: { fr: "Appliquer le 1er principe industriel", en: "Apply the steady-flow First Law" },
                detail: { fr: "$w_u = h_2 - h_1 = 2600 - 3200 = -600\\text{ kJ}\\cdot\\text{kg}^{-1}$.", en: "$w_u = -600\\text{ kJ}\\cdot\\text{kg}^{-1}$." }
              },
              {
                title: { fr: "Calculer la puissance fournie", en: "Compute delivered power" },
                detail: { fr: "$\\mathcal{P}_{\\text{fournie}} = -\\mathcal{P}_u = -D_m w_u = 5{,}0 \\times 600 = 3000\\text{ kW} = 3{,}0\\text{ MW}$.", en: "$\\mathcal{P}_{\\text{out}} = 5.0 \\times 600 = 3000\\text{ kW} = 3.0\\text{ MW}$." }
              }
            ],
            conclusion: {
              fr: "La turbine fournit une puissance mécanique de $3{,}0\\text{ MW}$ ($3000\\text{ kW}$).",
              en: "The turbine delivers $3.0\\text{ MW}$ ($3000\\text{ kW}$)."
            }
          },
          exercises: [
            { question: { fr: "Un compresseur adiabatique ($D_m = 2\\text{ kg}\\cdot\\text{s}^{-1}$) fait passer l'enthalpie de $h_1 = 300$ à $h_2 = 450\\text{ kJ}\\cdot\\text{kg}^{-1}$. Puissance reçue $\\mathcal{P}_u$ (en $\\text{kW}$) ?", en: "Adiabatic compressor ($D_m = 2\\text{ kg/s}$): $h_1 = 300, h_2 = 450\\text{ kJ/kg}$. Power input $\\mathcal{P}_u$ (kW)?" }, answers: ["300"], hint: { fr: "$2 \\times (450 - 300)$.", en: "$300\\text{ kW}$." }, solution: { fr: "$300\\text{ kW}$.", en: "$300\\text{ kW}$." } },
            { question: { fr: "Dans une détente de Joule-Thomson (vanne adiabatique), que vaut la variation d'enthalpie $\\Delta h = h_2 - h_1$ ?", en: "In a Joule-Thomson throttling valve, what is $\\Delta h = h_2 - h_1$?" }, answers: ["0"], hint: { fr: "Détente isenthalpique.", en: "$0$." }, solution: { fr: "$\\Delta h = 0$.", en: "$0$." } },
            { question: { fr: "Pour un gaz parfait subissant une détente de Joule-Thomson ($h(T) = c_p T$), que vaut la variation de température $\\Delta T$ ?", en: "For an ideal gas in Joule-Thomson throttling, what is $\\Delta T$?" }, answers: ["0"], hint: { fr: "2e loi de Joule : $h$ ne dépend que de $T$, donc $\\Delta T = 0$.", en: "$0$." }, solution: { fr: "$\\Delta T = 0$.", en: "$0$." } },
            { question: { fr: "Gaz parfait ($c_p = 1000\\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) dans une turbine adiabatique : $T_1 = 900\\text{ K}, T_2 = 600\\text{ K}$. Travail utile massique $w_u = c_p(T_2 - T_1)$ (en $\\text{kJ}\\cdot\\text{kg}^{-1}$, avec son signe) ?", en: "Ideal gas ($c_p = 1000\\text{ J/(kg·K)}$) in an adiabatic turbine: $T_1=900\\text{ K}, T_2=600\\text{ K}$. Find $w_u$ (kJ/kg, with sign)." }, answers: ["-300"], hint: { fr: "$1{,}0 \\times (600 - 900)$.", en: "$-300\\text{ kJ/kg}$." }, solution: { fr: "$-300\\text{ kJ}\\cdot\\text{kg}^{-1}$.", en: "$-300\\text{ kJ/kg}$." } },
            { question: { fr: "Dans une tuyère adiabatique ($w_u = 0, q = 0, v_1 \\approx 0$), l'enthalpie chute de $h_1 - h_2 = 50\\text{ kJ}\\cdot\\text{kg}^{-1}$ ($50\\,000\\text{ J}\\cdot\\text{kg}^{-1}$). Vitesse de sortie $v_2 = \\sqrt{2(h_1 - h_2)}$ (en $\\text{m}\\cdot\\text{s}^{-1}$, arrondie à l'entier) ?", en: "Adiabatic nozzle ($v_1 \\approx 0$): $h_1 - h_2 = 50\\,000\\text{ J/kg}$. Find exit speed $v_2 = \\sqrt{2\\Delta h}$ (m/s, nearest integer)." }, answers: ["316"], hint: { fr: "$\\sqrt{100\\,000} \\approx 316$.", en: "$316\\text{ m/s}$." }, solution: { fr: "$316\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$316\\text{ m/s}$." } },
            { question: { fr: "Échangeur thermique ($w_u = 0$, $D_m = 4\\text{ kg}\\cdot\\text{s}^{-1}$, eau $c = 4{,}2\\text{ kJ}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) chauffant l'eau de $\\Delta T = 25\\text{ K}$. Puissance thermique $\\mathcal{P}_{\\text{th}} = D_m c \\Delta T$ (en $\\text{kW}$) ?", en: "Heat exchanger ($D_m=4\\text{ kg/s}, c=4.2\\text{ kJ/(kg·K)}, \\Delta T=25\\text{ K}$). Thermal power (kW)?" }, answers: ["420"], hint: { fr: "$4 \\times 4{,}2 \\times 25$.", en: "$420\\text{ kW}$." }, solution: { fr: "$420\\text{ kW}$.", en: "$420\\text{ kW}$." } },
            { question: { fr: "Dans un compresseur réel adiabatique, la détente/compression isentropique donne $h_{2s} - h_1 = 80\\text{ kJ}\\cdot\\text{kg}^{-1}$ et la réelle $h_2 - h_1 = 100\\text{ kJ}\\cdot\\text{kg}^{-1}$. Rendement isentropique $\\eta_s = (h_{2s} - h_1)/(h_2 - h_1)$ (en $\\%$) ?", en: "Compressor isentropic efficiency $\\eta_s = \\Delta h_s / \\Delta h$ (%) for $\\Delta h_s = 80, \\Delta h = 100$?" }, answers: ["80"], hint: { fr: "$80 / 100 = 80\\%$.", en: "$80\\%$." }, solution: { fr: "$80\\%$.", en: "$80\\%$." } },
            { question: { fr: "Dans une pompe hydraulique idéale ($\\Delta h = (P_2 - P_1)/\\rho$ pour un liquide incompressible), calculer $w_u$ (en $\\text{J}\\cdot\\text{kg}^{-1}$) pour $\\Delta P = 5 \\times 10^5\\text{ Pa}$ et $\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$.", en: "Ideal hydraulic pump: $w_u = \\Delta P / \\rho$ (J/kg) for $\\Delta P = 5 \\times 10^5\\text{ Pa}, \\rho = 1000$?" }, answers: ["500"], hint: { fr: "$500\\,000 / 1000$.", en: "$500\\text{ J/kg}$." }, solution: { fr: "$500\\text{ J}\\cdot\\text{kg}^{-1}$.", en: "$500\\text{ J/kg}$." } },
            { question: { fr: "Dans une turbine adiabatique réversible, quelle grandeur massique reste constante ($s$ : 1 ou $h$ : 0) ?", en: "In a reversible adiabatic turbine, is specific entropy $s$ (1) or enthalpy $h$ (0) constant?" }, answers: ["1"], hint: { fr: "Adiabatique réversible = isentropique ($s_2 = s_1$).", en: "Entropy $s$ (1)." }, solution: { fr: "$1$ (entropie $s$).", en: "$1$ (entropy $s$)." } },
            { question: { fr: "Un cycle frigorifique a $q_F = 180\\text{ kJ}\\cdot\\text{kg}^{-1}$ à l'évaporateur et $w_u = 60\\text{ kJ}\\cdot\\text{kg}^{-1}$ au compresseur. Efficacité frigorifique $e_f = q_F / w_u$ ?", en: "Refrigeration cycle COP $e_f = q_F / w_u$ for $q_F = 180, w_u = 60$?" }, answers: ["3"], hint: { fr: "$180 / 60$.", en: "$3$." }, solution: { fr: "$e_f = 3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Turbine adiabatique : $D_m = 3\\text{ kg}\\cdot\\text{s}^{-1}$, $h_1 = 3000$, $h_2 = 2500\\text{ kJ}\\cdot\\text{kg}^{-1}$. Puissance fournie (en $\\text{kW}$) ?", en: "Adiabatic turbine ($D_m=3, h_1=3000, h_2=2500\\text{ kJ/kg}$). Delivered power (kW)?" }, answers: ["1500"], hint: { fr: "$3 \\times 500$.", en: "$1500\\text{ kW}$." }, solution: { fr: "$1500\\text{ kW}$.", en: "$1500\\text{ kW}$." } },
        { question: { fr: "Tuyère adiabatique ($v_1 = 0$) : $h_1 - h_2 = 12{,}5\\text{ kJ}\\cdot\\text{kg}^{-1}$ ($12\\,500\\text{ J}\\cdot\\text{kg}^{-1}$). Vitesse de sortie $v_2$ (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "Adiabatic nozzle ($v_1=0, \\Delta h = 12\\,500\\text{ J/kg}$). Exit speed $v_2$ (m/s)?" }, answers: ["158"], hint: { fr: "$\\sqrt{25\\,000} \\approx 158$.", en: "$158\\text{ m/s}$." }, solution: { fr: "$158\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$158\\text{ m/s}$." } },
        { question: { fr: "Dans un détendeur (vanne de Joule-Thomson), l'entropie créée $s_{\\text{créée}}$ est-elle nulle (0) ou strictement positive (1) ?", en: "In a Joule-Thomson throttling valve, is generated entropy zero (0) or strictly positive (1)?" }, answers: ["1"], hint: { fr: "Détente irréversible ($s_2 > s_1$).", en: "Strictly positive (1)." }, solution: { fr: "$1$ ($s_{\\text{créée}} > 0$).", en: "$1$." } },
        { question: { fr: "COP d'une pompe à chaleur $e_{\\text{PAC}} = |q_C| / w_u$ pour $|q_C| = 240$ et $w_u = 60$ ?", en: "Heat pump COP $|q_C|/w_u$ for $|q_C|=240, w_u=60$?" }, answers: ["4"], hint: { fr: "$240 / 60$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Dans le 1er principe industriel, le travail utile $w_u$ inclut-il le travail des forces de pression aux sections d'entrée/sortie : oui (1) ou non (0) ?", en: "Does shaft work $w_u$ include flow-pressure work at inlet/outlet: yes (1) or no (0)?" }, answers: ["0"], hint: { fr: "Il est déjà inclus dans $\\Delta h = \\Delta(u + Pv)$.", en: "No (already in $\\Delta h$)." }, solution: { fr: "$0$ (déjà inclus dans $\\Delta h$).", en: "$0$." } }
      ]
    }
  },
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-acoustique",
      title: {
        fr: "Ondes acoustiques, impédance et tuyaux sonores",
        en: "Acoustic Waves, Impedance & Organ Pipes"
      },
      subtitle: {
        fr: "Équation de d'Alembert acoustique, célérité $c_s = \\sqrt{\\gamma RT/M}$, impédance $Z = \\rho_0 c_s$, coefficient de réflexion et intensité $L_{\\text{dB}}$",
        en: "Acoustic wave equation, speed of sound $c_s = \\sqrt{\\gamma RT/M}$, impedance $Z = \\rho_0 c_s$, reflection & decibel level"
      },
      diagram: "corde-stationnaire",
      sections: [
        {
          title: {
            fr: "1. Propagation des ondes sonores dans un fluide, impédance et intensité acoustique",
            en: "1. Sound Propagation in Fluids, Acoustic Impedance & Intensity"
          },
          content: {
            fr: "**Approximation acoustique (petites perturbations autour de $P_0, \\rho_0, \\vec{v}_0 = \\vec{0}$) :**\nEn linéarisant les équations d'Euler, de conservation de la masse et la transformation adiabatique réversible ($\\chi_S = \\frac{1}{\\gamma P_0}$ pour un gaz parfait), la surpression $p_1$ et la vitesse $v_1$ vérifient l'équation de d'Alembert 1D :\n$$\\frac{\\partial^2 p_1}{\\partial x^2} - \\frac{1}{c_s^2}\\frac{\\partial^2 p_1}{\\partial t^2} = 0, \\qquad c_s = \\frac{1}{\\sqrt{\\rho_0 \\chi_S}} = \\sqrt{\\frac{\\gamma R T}{M}}.$$\nDans l'air à $20^\\circ\\text{C}$, $c_s \\approx 340\\text{ m}\\cdot\\text{s}^{-1}$. Une onde acoustique dans un fluide est **longitudinale**.\n\n**Impédance acoustique et réflexion à une interface :**\nPour une OPPM se propageant selon $+\\vec{u}_x$, la surpression et la vitesse sont proportionnelles :\n$$Z = \\frac{p_1}{v_1} = \\rho_0 c_s \\quad (\\text{en kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}).$$\nÀ incidence normale entre deux milieux d'impédances $Z_1$ et $Z_2$, le coefficient de réflexion en puissance vaut :\n$$R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2, \\qquad T = 1 - R = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}.$$\n\n**Intensité acoustique et niveau sonore :**\nLe vecteur densité de courant énergétique vaut $\\vec{\\Pi} = p_1 \\vec{v}_1$, d'où l'intensité $I = \\langle \\Pi \\rangle = \\frac{p_{\\text{eff}}^2}{Z} = \\frac{p_0^2}{2 Z}$ et le niveau en décibels :\n$$L_{\\text{dB}} = 10\\log_{10}\\left(\\frac{I}{I_0}\\right) \\quad (I_0 = 10^{-12}\\text{ W}\\cdot\\text{m}^{-2}).$$",
            en: "**Linearized acoustic wave equation:**\nSmall pressure perturbations $p_1$ satisfy d'Alembert's equation with sound speed $c_s = \\frac{1}{\\sqrt{\\rho_0 \\chi_S}} = \\sqrt{\\frac{\\gamma RT}{M}}$ (longitudinal wave).\n\n**Acoustic impedance & reflection:**\nFor a $+x$ traveling wave, $Z = p_1 / v_1 = \\rho_0 c_s$. At normal incidence between $Z_1$ and $Z_2$:\n$$R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2, \\qquad T = 1 - R.$$\n\n**Intensity & decibels:**\n$I = \\frac{p_0^2}{2Z}$ and $L_{\\text{dB}} = 10\\log_{10}(I/I_0)$ with $I_0 = 10^{-12}\\text{ W}\\cdot\\text{m}^{-2}$."
          },
          tip: {
            fr: "En échographie médicale, le gel échographique élimine la fine couche d'air ($Z_{\\text{air}} \\approx 400$ vs $Z_{\\text{tissus}} \\approx 1{,}5\\times 10^6$), sans quoi $R \\approx 99{,}9\\%$ de l'onde serait réfléchie !",
            en: "Ultrasound gel removes the air gap ($Z_{\\text{air}} \\ll Z_{\\text{tissue}}$), which would otherwise reflect $99.9\\%$ of the acoustic power!"
          },
          formula: "$$c_s = \\sqrt{\\frac{\\gamma R T}{M}} \\quad ; \\quad Z = \\rho_0 c_s \\quad ; \\quad R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2 \\quad ; \\quad L = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$$",
          example: {
            problem: {
              fr: "Une onde sonore passe d'un milieu d'impédance $Z_1 = 1$ à un milieu d'impédance $Z_2 = 3$ (en unités arbitraires). Calculer les coefficients de réflexion $R$ et de transmission $T$ en puissance (en $\\%$).",
              en: "A sound wave crosses from impedance $Z_1 = 1$ to $Z_2 = 3$. Compute power reflectance $R$ and transmittance $T$ (%)."
            },
            steps: [
              {
                title: { fr: "Calculer $R$ et $T = 1 - R$", en: "Compute $R$ and $T = 1 - R$" },
                detail: { fr: "$R = \\left(\\frac{3 - 1}{3 + 1}\\right)^2 = \\left(\\frac{1}{2}\\right)^2 = 0{,}25 = 25\\%$ et $T = 1 - R = 75\\%$.", en: "$R = (2/4)^2 = 0.25 = 25\\%$ and $T = 75\\%$." }
              }
            ],
            conclusion: {
              fr: "$25\\%$ de la puissance est réfléchie et $75\\%$ est transmise.",
              en: "$25\\%$ is reflected and $75\\%$ is transmitted."
            }
          },
          exercises: [
            { question: { fr: "Impédance acoustique de l'air $Z = \\rho_0 c_s$ (en $\\text{kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}$) pour $\\rho_0 = 1{,}2\\text{ kg}\\cdot\\text{m}^{-3}$ et $c_s = 340\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Acoustic impedance of air $Z = \\rho_0 c_s$ for $\\rho_0 = 1.2, c_s = 340$?" }, answers: ["408"], hint: { fr: "$1{,}2 \\times 340$.", en: "$408$." }, solution: { fr: "$408\\text{ kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}$.", en: "$408$." } },
            { question: { fr: "Si la température absolue $T$ d'un gaz parfait est multipliée par $4$, par quel facteur la célérité $c_s = \\sqrt{\\gamma R T / M}$ est-elle multipliée ?", en: "If absolute temperature $T$ quadruples, by what factor does sound speed $c_s$ multiply?" }, answers: ["2"], hint: { fr: "$\\sqrt{4} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Niveau sonore $L = 10\\log_{10}(I/I_0)$ (en $\\text{dB}$) pour $I = 10^{-6}\\text{ W}\\cdot\\text{m}^{-2}$ ($I_0 = 10^{-12}$) ?", en: "Sound level (dB) for $I = 10^{-6}\\text{ W/m}^2$ ($I_0 = 10^{-12}$)?" }, answers: ["60"], hint: { fr: "$10 \\log_{10}(10^6) = 60$.", en: "$60\\text{ dB}$." }, solution: { fr: "$60\\text{ dB}$.", en: "$60\\text{ dB}$." } },
            { question: { fr: "Si l'intensité $I$ est multipliée par $2$ (deux sources incohérentes identiques), de combien de $\\text{dB}$ le niveau sonore augmente-t-il (arrondi à l'entier) ?", en: "Doubling intensity $I$ increases sound level by how many dB (nearest integer)?" }, answers: ["3"], hint: { fr: "$10 \\log_{10}(2) \\approx 3\\text{ dB}$.", en: "$3\\text{ dB}$." }, solution: { fr: "$+3\\text{ dB}$.", en: "$+3\\text{ dB}$." } },
            { question: { fr: "Coefficient de réflexion en puissance $R$ (en $\\%$) pour $Z_1 = 2$ et $Z_2 = 6$ ?", en: "Power reflectance $R$ (%) for $Z_1 = 2$ and $Z_2 = 6$?" }, answers: ["25"], hint: { fr: "$(4/8)^2 = 1/4 = 25\\%$.", en: "$25\\%$." }, solution: { fr: "$25\\%$.", en: "$25\\%$." } },
            { question: { fr: "Coefficient de transmission $T = 1 - R$ (en $\\%$) si $Z_1 = Z_2$ (adaptation d'impédance) ?", en: "Power transmittance $T$ (%) when $Z_1 = Z_2$?" }, answers: ["100"], hint: { fr: "$R = 0 \\implies T = 100\\%$.", en: "$100\\%$." }, solution: { fr: "$100\\%$.", en: "$100\\%$." } },
            { question: { fr: "Fréquence fondamentale $f_1 = c_s / (2L)$ (en $\\text{Hz}$) d'un tuyau ouvert-ouvert de longueur $L = 0{,}85\\text{ m}$ ($c_s = 340\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "Fundamental frequency $f_1 = c_s/(2L)$ (Hz) of an open-open pipe ($L = 0.85\\text{ m}, c_s = 340\\text{ m/s}$)?" }, answers: ["200"], hint: { fr: "$340 / 1{,}7$.", en: "$200\\text{ Hz}$." }, solution: { fr: "$200\\text{ Hz}$.", en: "$200\\text{ Hz}$." } },
            { question: { fr: "Fréquence fondamentale $f_1 = c_s / (4L)$ (en $\\text{Hz}$) d'un tuyau fermé-ouvert de longueur $L = 0{,}85\\text{ m}$ ($c_s = 340$) ?", en: "Fundamental frequency $f_1 = c_s/(4L)$ (Hz) of a closed-open pipe ($L = 0.85\\text{ m}, c_s = 340$)?" }, answers: ["100"], hint: { fr: "$340 / 3{,}4$.", en: "$100\\text{ Hz}$." }, solution: { fr: "$100\\text{ Hz}$.", en: "$100\\text{ Hz}$." } },
            { question: { fr: "Intensité $I = p_0^2 / (2Z)$ (en $\\text{W}\\cdot\\text{m}^{-2}$) pour $p_0 = 20\\text{ Pa}$ et $Z = 400\\text{ kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}$ ?", en: "Intensity $p_0^2/(2Z)$ ($\\text{W/m}^2$) for $p_0 = 20\\text{ Pa}, Z = 400$?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$400 / 800$.", en: "$0.5$." }, solution: { fr: "$0{,}5\\text{ W}\\cdot\\text{m}^{-2}$.", en: "$0.5\\text{ W/m}^2$." } },
            { question: { fr: "Une onde sonore dans un fluide est-elle longitudinale (1) ou transversale (0) ?", en: "Is a sound wave in a fluid longitudinal (1) or transverse (0)?" }, answers: ["1"], hint: { fr: "$\\vec{v}_1 \\parallel \\vec{k}$.", en: "Longitudinal (1)." }, solution: { fr: "$1$ (longitudinale).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Niveau sonore $L$ (en $\\text{dB}$) pour $I = 10^{-4}\\text{ W}\\cdot\\text{m}^{-2}$ ($I_0 = 10^{-12}$) ?", en: "Sound level (dB) for $I=10^{-4}\\text{ W/m}^2$?" }, answers: ["80"], hint: { fr: "$10 \\times 8$.", en: "$80\\text{ dB}$." }, solution: { fr: "$80\\text{ dB}$.", en: "$80\\text{ dB}$." } },
        { question: { fr: "Coefficient de réflexion $R$ (en $\\%$) pour $Z_1 = 1$ et $Z_2 = 9$ ?", en: "Power reflectance $R$ (%) for $Z_1=1, Z_2=9$?" }, answers: ["64"], hint: { fr: "$(8/10)^2 = 0{,}64 = 64\\%$.", en: "$64\\%$." }, solution: { fr: "$64\\%$.", en: "$64\\%$." } },
        { question: { fr: "Impédance acoustique de l'eau ($\\rho_0 = 1000$, $c_s = 1500\\text{ m}\\cdot\\text{s}^{-1}$, en $10^6\\text{ kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}$) ?", en: "Water acoustic impedance (in $10^6\\text{ kg}/(\\text{m}^2\\cdot\\text{s})$) for $\\rho_0=1000, c_s=1500$?" }, answers: ["1.5", "1,5"], hint: { fr: "$1000 \\times 1500 = 1{,}5 \\times 10^6$.", en: "$1.5$." }, solution: { fr: "$1{,}5 \\times 10^6\\text{ kg}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{-1}$.", en: "$1.5 \\times 10^6$." } },
        { question: { fr: "Longueur d'onde $\\lambda = c_s / f$ (en $\\text{m}$) d'un son de $f = 680\\text{ Hz}$ dans l'air ($c_s = 340\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "Wavelength (m) of a $680\\text{ Hz}$ sound wave in air ($c_s = 340\\text{ m/s}$)?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$340 / 680$.", en: "$0.5\\text{ m}$." }, solution: { fr: "$0{,}5\\text{ m}$.", en: "$0.5\\text{ m}$." } },
        { question: { fr: "Un tuyau fermé à une extrémité et ouvert à l'autre n'admet que les harmoniques impairs ($f_1, 3f_1, 5f_1\\dots$) : vrai (1) ou faux (0) ?", en: "A closed-open pipe supports only odd harmonics ($f_1, 3f_1, 5f_1\\dots$): true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Nœud de vitesse au fond fermé, ventre à l'ouverture.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$ (true)." } }
      ]
    }
  },

  // =========================================================================
  // PRÉPA SPÉ — PC (+2 -> 10 chapitres)
  // =========================================================================
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-chimie-quant-cin",
      title: {
        fr: "Chimie quantique (CLOA), orbitales moléculaires et cinétique (AEQS)",
        en: "Quantum Chemistry (LCAO-MO) & Chemical Kinetics (SSA)"
      },
      subtitle: {
        fr: "Combinaison linéaire d'orbitales atomiques, indice de liaison $I_L$, orbitales frontières (HO/BV), loi d'Arrhenius et AEQS",
        en: "LCAO molecular orbitals, bond order $I_L$, frontier orbitals (HOMO/LUMO), Arrhenius law & Steady-State Approximation"
      },
      diagram: "cinetique",
      sections: [
        {
          title: {
            fr: "1. Orbitales moléculaires (CLOA), indice de liaison et cinétique complexe (AEQS)",
            en: "1. Molecular Orbitals (LCAO), Bond Order & Complex Kinetics (SSA)"
          },
          content: {
            fr: "**Méthode CLOA (Orbitales Moléculaires) :**\nL'interaction de $2$ orbitales atomiques (OA) de même symétrie et d'énergies voisines donne $1$ orbitale moléculaire (OM) **liante** ($\\sigma$ ou $\\pi$, d'énergie plus basse) et $1$ OM **antiliante** ($\\sigma^*$ ou $\\pi^*$, d'énergie plus haute).\n- **Indice de liaison** :\n$$I_L = \\frac{n_{\\text{liants}} - n_{\\text{antiliants}}}{2}.$$\nExemples : $\\text{H}_2$ ($I_L = 1$), $\\text{He}_2$ ($I_L = 0$, instable), $\\text{O}_2$ ($I_L = 2$, **paramagnétique** avec 2 électrons célibataires dans $\\pi^*$), $\\text{N}_2$ ($I_L = 3$).\n- **Orbitales frontières** : la **HO** (Haute Occupée / HOMO, nucléophile) d'une molécule interagit préférentiellement avec la **BV** (Basse Vacante / LUMO, électrophile) de l'autre.\n\n**Cinétique en mécanisme complexe :**\n- **Loi d'Arrhenius** : $k(T) = A\\exp\\left(-\\frac{E_a}{RT}\\right)$.\n- **Approximation de l'État Quasi-Stationnaire (AEQS)** : pour tout **intermédiaire réactionnel** très réactif $I$ (radical, carbocation), sa concentration reste très faible et quasi-constante :\n$$\\frac{d[I]}{dt} \\approx 0.$$\nElle permet d'exprimer $[I]$ en fonction des réactifs et d'établir la loi de vitesse globale (ex : mécanisme de Lindemann ou réactions en chaîne).",
            en: "**LCAO Molecular Orbitals:**\nCombining 2 atomic orbitals of matching symmetry gives 1 bonding ($\\sigma/\\pi$) and 1 antibonding ($\\sigma^*/\\pi^*$) MO.\n- **Bond order:** $I_L = \\frac{n_b - n_a}{2}$ ($\\text{H}_2: 1$, $\\text{O}_2: 2$ paramagnetic, $\\text{N}_2: 3$).\n- **Frontier MOs:** HOMO (nucleophile) interacts with LUMO (electrophile).\n\n**Complex kinetics:**\n- **Arrhenius law:** $k(T) = A e^{-E_a/(RT)}$.\n- **Steady-State Approximation (SSA):** for a reactive intermediate $I$, $\\frac{d[I]}{dt} \\approx 0$, yielding the overall rate law."
          },
          tip: {
            fr: "Pour le dioxygène $\\text{O}_2$ ($12$ électrons de valence), la théorie de Lewis prévoit à tort une molécule diamagnétique, alors que le diagramme OM explique brillamment son **paramagnétisme** (2 électrons non appariés dans $\\pi_x^*, \\pi_y^*$ par règle de Hund) !",
            en: "MO theory famously explains why $\\text{O}_2$ is **paramagnetic** (2 unpaired electrons in $\\pi^*$ via Hund's rule), unlike simple Lewis structures!"
          },
          formula: "$$I_L = \\frac{n_{\\text{liants}} - n_{\\text{antiliants}}}{2} \\quad ; \\quad k(T) = A\\,e^{-E_a/(RT)} \\quad ; \\quad \\text{AEQS : } \\frac{d[I]}{dt} \\approx 0$$",
          example: {
            problem: {
              fr: "On considère le mécanisme à 2 étapes : $A \\xrightarrow{k_1} I$ (et $I \\xrightarrow{k_{-1}} A$), puis $I + B \\xrightarrow{k_2} P$. Exprimer $[I]$ par l'AEQS puis la vitesse de formation de $P$, $v = \\frac{d[P]}{dt}$.",
              en: "Consider $A \\rightleftharpoons I$ ($k_1, k_{-1}$) followed by $I + B \\xrightarrow{k_2} P$. Apply the SSA to find $[I]$ and $v = d[P]/dt$."
            },
            steps: [
              {
                title: { fr: "Appliquer l'AEQS à l'intermédiaire $I$", en: "Apply SSA to intermediate $I$" },
                detail: { fr: "$\\frac{d[I]}{dt} = k_1[A] - k_{-1}[I] - k_2[I][B] = 0 \\implies [I] = \\frac{k_1[A]}{k_{-1} + k_2[B]}$.", en: "$[I] = \\frac{k_1[A]}{k_{-1} + k_2[B]}$." }
              },
              {
                title: { fr: "Déduire la vitesse $v = k_2[I][B]$", en: "Deduce the rate $v = k_2[I][B]$" },
                detail: { fr: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$ (ordre $1$ en $A$ si $k_2[B] \\gg k_{-1}$, ordre $2$ si $k_2[B] \\ll k_{-1}$).", en: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$." }
              }
            ],
            conclusion: {
              fr: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$.",
              en: "$v = \\frac{k_1 k_2 [A][B]}{k_{-1} + k_2[B]}$."
            }
          },
          exercises: [
            { question: { fr: "Indice de liaison $I_L$ du diazote $\\text{N}_2$ ($8$ électrons liants et $2$ antiliants de valence) ?", en: "Bond order $I_L$ of $\\text{N}_2$ (8 bonding, 2 antibonding valence electrons)?" }, answers: ["3"], hint: { fr: "$(8 - 2) / 2 = 3$.", en: "$3$." }, solution: { fr: "$I_L = 3$ (triple liaison).", en: "$3$." } },
            { question: { fr: "Indice de liaison $I_L$ du dioxygène $\\text{O}_2$ ($8$ liants, $4$ antiliants) ?", en: "Bond order $I_L$ of $\\text{O}_2$ (8 bonding, 4 antibonding)?" }, answers: ["2"], hint: { fr: "$(8 - 4) / 2 = 2$.", en: "$2$." }, solution: { fr: "$I_L = 2$.", en: "$2$." } },
            { question: { fr: "Indice de liaison $I_L$ de l'ion moléculaire $\\text{H}_2^+$ ($1$ électron dans $\\sigma_{1s}$) ?", en: "Bond order of $\\text{H}_2^+$ (1 electron in $\\sigma_{1s}$)?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$(1 - 0)/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Indice de liaison $I_L$ de $\\text{He}_2$ ($2$ électrons dans $\\sigma$, $2$ dans $\\sigma^*$) ?", en: "Bond order of $\\text{He}_2$ (2 bonding, 2 antibonding)?" }, answers: ["0"], hint: { fr: "$(2 - 2)/2 = 0$.", en: "$0$." }, solution: { fr: "$0$ (molécule non liée).", en: "$0$." } },
            { question: { fr: "Combien d'électrons célibataires possède $\\text{O}_2$ dans son état fondamental (explicant son paramagnétisme) ?", en: "How many unpaired electrons does ground-state $\\text{O}_2$ have?" }, answers: ["2"], hint: { fr: "2 électrons dans les deux OM dégénérées $\\pi^*$.", en: "$2$." }, solution: { fr: "$2$ électrons célibataires.", en: "$2$." } },
            { question: { fr: "Indice de liaison $I_L$ de l'ion superoxyde $\\text{O}_2^-$ ($8$ liants, $5$ antiliants) ?", en: "Bond order of superoxide $\\text{O}_2^-$ (8 bonding, 5 antibonding)?" }, answers: ["1.5", "1,5", "3/2"], hint: { fr: "$(8 - 5)/2$.", en: "$1.5$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
            { question: { fr: "Si une réaction a pour loi de vitesse $v = k [A]^{3/2} [B]^{1/2}$, quel est son ordre global ?", en: "What is the overall order of $v = k[A]^{3/2}[B]^{1/2}$?" }, answers: ["2"], hint: { fr: "$3/2 + 1/2 = 2$.", en: "$2$." }, solution: { fr: "Ordre global $2$.", en: "$2$." } },
            { question: { fr: "Dans le diagramme énergétique de la loi d'Arrhenius, la pente de $\\ln k$ en fonction de $1/T$ vaut $-E_a / R$. Si cette pente vaut $-5000\\text{ K}$ ($R = 8{,}3\\text{ J}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$), calculer $E_a$ (en $\\text{kJ}\\cdot\\text{mol}^{-1}$).", en: "Slope of $\\ln k$ vs $1/T$ is $-5000\\text{ K}$ ($R = 8.3$). Find activation energy $E_a$ (kJ/mol)." }, answers: ["41.5", "41,5"], hint: { fr: "$5000 \\times 8{,}3 = 41\\,500\\text{ J}\\cdot\\text{mol}^{-1}$.", en: "$41.5\\text{ kJ/mol}$." }, solution: { fr: "$41{,}5\\text{ kJ}\\cdot\\text{mol}^{-1}$.", en: "$41.5\\text{ kJ/mol}$." } },
            { question: { fr: "Dans un mécanisme $A \\xrightarrow{k_1} I \\xrightarrow{k_2} P$, l'AEQS donne $[I] = (k_1/k_2)[A]$. Si $k_1 = 2$ et $k_2 = 100$ et $[A] = 0{,}5$, que vaut $[I]$ ?", en: "For $A \\to I \\to P$ with SSA, $[I] = (k_1/k_2)[A]$. Find $[I]$ for $k_1=2, k_2=100, [A]=0.5$." }, answers: ["0.01", "0,01"], hint: { fr: "$(2/100) \\times 0{,}5$.", en: "$0.01$." }, solution: { fr: "$0{,}01$.", en: "$0.01$." } },
            { question: { fr: "Lors d'une réaction sous contrôle frontalier, un nucléophile réagit préférentiellement via sa HO (1) ou sa BV (0) ?", en: "In frontier orbital theory, does a nucleophile react primarily via its HOMO (1) or LUMO (0)?" }, answers: ["1"], hint: { fr: "Le nucléophile donne des électrons depuis sa Haute Occupée (HO).", en: "HOMO (1)." }, solution: { fr: "$1$ (HO).", en: "$1$ (HOMO)." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Indice de liaison de $\\text{O}_2^{2-}$ ($8$ liants, $6$ antiliants) ?", en: "Bond order of peroxide $\\text{O}_2^{2-}$ (8 bonding, 6 antibonding)?" }, answers: ["1"], hint: { fr: "$(8 - 6)/2$.", en: "$1$." }, solution: { fr: "$I_L = 1$.", en: "$1$." } },
        { question: { fr: "Indice de liaison de $\\text{CO}$ (isoélectronique à $\\text{N}_2$ : $8$ liants, $2$ antiliants) ?", en: "Bond order of $\\text{CO}$ (isoelectronic with $\\text{N}_2$)?" }, answers: ["3"], hint: { fr: "$3$.", en: "$3$." }, solution: { fr: "$I_L = 3$.", en: "$3$." } },
        { question: { fr: "Dans l'AEQS, quelle dérivée temporelle pose-t-on égale à zéro : $d[I]/dt$ (1) ou $d[P]/dt$ (0) ?", en: "In SSA, which time derivative is set to zero: $d[I]/dt$ (1) or $d[P]/dt$ (0)?" }, answers: ["1"], hint: { fr: "Celle de l'intermédiaire réactionnel $I$.", en: "$d[I]/dt$ (1)." }, solution: { fr: "$1$ ($d[I]/dt \\approx 0$).", en: "$1$." } },
        { question: { fr: "Quand $E_a$ diminue (ajout d'un catalyseur), la constante de vitesse $k(T)$ augmente (1) ou diminue (0) ?", en: "When a catalyst lowers $E_a$, does $k(T)$ increase (1) or decrease (0)?" }, answers: ["1"], hint: { fr: "$\\exp(-E_a / RT)$ augmente.", en: "Increases (1)." }, solution: { fr: "$1$ (augmente).", en: "$1$." } },
        { question: { fr: "Nombre d'OM formées par combinaison CLOA de $6$ orbitales atomiques ?", en: "Number of MOs formed by LCAO of $6$ atomic orbitals?" }, answers: ["6"], hint: { fr: "Conservation du nombre d'orbitales.", en: "$6$." }, solution: { fr: "$6$ OM.", en: "$6$." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-acoustique-corps-noir",
      title: {
        fr: "Ondes mécaniques, acoustique et rayonnement du corps noir",
        en: "Mechanical Waves, Acoustics & Blackbody Radiation"
      },
      subtitle: {
        fr: "Ondes sur corde/fluide, impédance $Z = \\rho_0 c_s$, loi de Stefan-Boltzmann ($M = \\sigma T^4$) et loi de Wien ($\\lambda_{\\max} T = \\text{cte}$)",
        en: "String/fluid waves, acoustic impedance $Z = \\rho_0 c_s$, Stefan-Boltzmann law ($M = \\sigma T^4$) & Wien's law"
      },
      diagram: "photoelectrique",
      sections: [
        {
          title: {
            fr: "1. Ondes acoustiques et rayonnement thermique d'équilibre (corps noir)",
            en: "1. Acoustic Waves & Thermal Equilibrium Radiation (Blackbody)"
          },
          content: {
            fr: "**Ondes mécaniques et acoustiques :**\n- Sur une corde tendue ($T_0$, masse linéique $\\mu$) : célérité $c = \\sqrt{T_0 / \\mu}$ et impédance $Z_c = \\sqrt{\\mu T_0}$.\n- Dans un fluide : onde longitudinale de célérité $c_s = \\frac{1}{\\sqrt{\\rho_0 \\chi_S}}$, d'impédance $Z = \\rho_0 c_s$, avec $R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2$.\n\n**Rayonnement du corps noir (loi de Planck, Stefan et Wien) :**\nUn **corps noir** est un absorbeur parfait ($\\alpha = 1$) dont le rayonnement à l'équilibre thermique à la température $T$ ne dépend que de $T$ :\n- **Loi de Stefan-Boltzmann** : la puissance rayonnée par unité de surface (émittance $M$) vaut :\n$$M = \\sigma T^4 \\qquad \\text{avec } \\sigma = 5{,}67 \\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}.$$\nLa densité volumique d'énergie électromagnétique dans une cavité vaut $u_{\\text{em}} = \\frac{4\\sigma}{c} T^4$.\n- **Loi du déplacement de Wien** : la longueur d'onde du maximum d'émission vérifie :\n$$\\lambda_{\\max} \\cdot T = 2{,}898 \\times 10^{-3}\\text{ m}\\cdot\\text{K} \\approx 2900\\,\\mu\\text{m}\\cdot\\text{K}.$$\n*Application (bilan radiatif planétaire) :* $\\pi R^2 (1 - A) \\Phi_{\\text{sol}} = 4\\pi R^2 \\sigma T_{\\text{éq}}^4$.",
            en: "**Mechanical & acoustic waves:**\nString speed $c = \\sqrt{T_0 / \\mu}$, fluid sound speed $c_s = 1/\\sqrt{\\rho_0 \\chi_S}$, impedance $Z = \\rho_0 c_s$.\n\n**Blackbody radiation:**\n- **Stefan-Boltzmann law:** emitted power per unit area $M = \\sigma T^4$ ($\\sigma = 5.67 \\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$).\n- **Wien's displacement law:** $\\lambda_{\\max} T \\approx 2.90 \\times 10^{-3}\\text{ m}\\cdot\\text{K} = 2900\\,\\mu\\text{m}\\cdot\\text{K}$."
          },
          tip: {
            fr: "La dépendance en **$T^4$** de la loi de Stefan est spectaculaire : si la température absolue d'un corps noir double ($\\times 2$), sa puissance rayonnée est multipliée par **$2^4 = 16$** !",
            en: "Because of the **$T^4$** scaling in Stefan's law, doubling $T$ multiplies radiated power by **$2^4 = 16$**!"
          },
          formula: "$$c = \\sqrt{\\frac{T_0}{\\mu}} \\quad ; \\quad M = \\sigma T^4 \\quad ; \\quad \\lambda_{\\max} T \\approx 2{,}90 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$$",
          example: {
            problem: {
              fr: "La surface du Soleil est assimilée à un corps noir à $T = 5800\\text{ K}$. Estimer sa longueur d'onde d'émission maximale $\\lambda_{\\max}$ (en $\\text{nm}$) à l'aide de la loi de Wien ($\\lambda_{\\max} T \\approx 2{,}90 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$).",
              en: "The Sun's surface is modeled as a $5800\\text{ K}$ blackbody. Estimate its peak emission wavelength $\\lambda_{\\max}$ (nm) via Wien's law ($2.90 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$)."
            },
            steps: [
              {
                title: { fr: "Appliquer la loi de Wien", en: "Apply Wien's law" },
                detail: { fr: "$\\lambda_{\\max} = \\frac{2{,}90 \\times 10^{-3}}{5800} = 5{,}0 \\times 10^{-7}\\text{ m} = 500\\text{ nm}$ (vert-jaune, au milieu du spectre visible !).", en: "$\\lambda_{\\max} = 2.90 \\times 10^{-3} / 5800 = 500\\text{ nm}$." }
              }
            ],
            conclusion: {
              fr: "$\\lambda_{\\max} \\approx 500\\text{ nm}$ (plein cœur du domaine visible).",
              en: "$\\lambda_{\\max} \\approx 500\\text{ nm}$ (middle of the visible spectrum)."
            }
          },
          exercises: [
            { question: { fr: "Si la température absolue $T$ d'un corps noir est multipliée par $2$, par quel facteur sa puissance rayonnée $M = \\sigma T^4$ est-elle multipliée ?", en: "Doubling a blackbody's absolute temperature multiplies radiated power $M = \\sigma T^4$ by what factor?" }, answers: ["16"], hint: { fr: "$2^4 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Avec $\\lambda_{\\max} T = 2900\\,\\mu\\text{m}\\cdot\\text{K}$, calculer $\\lambda_{\\max}$ (en $\\mu\\text{m}$) de la Terre à $T = 290\\text{ K}$.", en: "With $\\lambda_{\\max} T = 2900\\,\\mu\\text{m}\\cdot\\text{K}$, find Earth's peak wavelength ($\\mu\\text{m}$) at $290\\text{ K}$." }, answers: ["10"], hint: { fr: "$2900 / 290$.", en: "$10\\,\\mu\\text{m}$." }, solution: { fr: "$10\\,\\mu\\text{m}$ (infrarouge thermique).", en: "$10\\,\\mu\\text{m}$." } },
            { question: { fr: "Une étoile a un pic d'émission à $\\lambda_{\\max} = 290\\text{ nm} = 0{,}29\\,\\mu\\text{m}$. Quelle est sa température $T$ (en $\\text{K}$) ?", en: "A star peaks at $\\lambda_{\\max} = 0.29\\,\\mu\\text{m}$. Find its temperature $T$ (K)." }, answers: ["10000"], hint: { fr: "$2900 / 0{,}29$.", en: "$10\\,000\\text{ K}$." }, solution: { fr: "$10\\,000\\text{ K}$.", en: "$10\\,000\\text{ K}$." } },
            { question: { fr: "Émittance $M = \\sigma T^4$ (en $\\text{W}\\cdot\\text{m}^{-2}$) d'un corps noir à $T = 1000\\text{ K}$ ($\\sigma = 5{,}67 \\times 10^{-8}$) ?", en: "Emittance $M = \\sigma T^4$ ($\\text{W/m}^2$) at $T = 1000\\text{ K}$ ($\\sigma = 5.67 \\times 10^{-8}$)?" }, answers: ["56700"], hint: { fr: "$5{,}67 \\times 10^{-8} \\times 10^{12}$.", en: "$56\\,700$." }, solution: { fr: "$56\\,700\\text{ W}\\cdot\\text{m}^{-2}$.", en: "$56\\,700\\text{ W/m}^2$." } },
            { question: { fr: "Célérité $c = \\sqrt{T_0 / \\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) sur une corde tendue à $T_0 = 80\\text{ N}$ de masse linéique $\\mu = 0{,}005\\text{ kg}\\cdot\\text{m}^{-1}$ ?", en: "Wave speed $\\sqrt{T_0/\\mu}$ (m/s) on a string ($T_0 = 80\\text{ N}, \\mu = 0.005\\text{ kg/m}$)?" }, answers: ["126", "126.5"], hint: { fr: "$\\sqrt{16\\,000} \\approx 126{,}5$.", en: "$126.5\\text{ m/s}$." }, solution: { fr: "$126{,}5\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$126.5\\text{ m/s}$." } },
            { question: { fr: "Célérité $c = \\sqrt{T_0 / \\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $T_0 = 100\\text{ N}$ et $\\mu = 0{,}01\\text{ kg}\\cdot\\text{m}^{-1}$ ?", en: "Wave speed (m/s) for $T_0 = 100\\text{ N}$ and $\\mu = 0.01\\text{ kg/m}$?" }, answers: ["100"], hint: { fr: "$\\sqrt{10\\,000} = 100$.", en: "$100\\text{ m/s}$." }, solution: { fr: "$100\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$100\\text{ m/s}$." } },
            { question: { fr: "Coefficient de réflexion en puissance $R$ (en $\\%$) entre deux cordes d'impédances $Z_1 = 1$ et $Z_2 = 4$ ?", en: "Power reflectance $R$ (%) between strings with $Z_1 = 1, Z_2 = 4$?" }, answers: ["36"], hint: { fr: "$(3/5)^2 = 0{,}36 = 36\\%$.", en: "$36\\%$." }, solution: { fr: "$36\\%$.", en: "$36\\%$." } },
            { question: { fr: "Si la température d'un corps noir est multipliée par $3$, par quel facteur la puissance rayonnée est-elle multipliée ?", en: "Tripling $T$ multiplies blackbody power by what factor?" }, answers: ["81"], hint: { fr: "$3^4 = 81$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
            { question: { fr: "Pour le fond diffus cosmologique ($T \\approx 2{,}9\\text{ K}$), calculer $\\lambda_{\\max}$ (en $\\text{mm}$) avec $\\lambda_{\\max} T = 2{,}9\\text{ mm}\\cdot\\text{K}$.", en: "For the CMB ($T \\approx 2.9\\text{ K}$), find $\\lambda_{\\max}$ (mm) using $2.9\\text{ mm}\\cdot\\text{K}$." }, answers: ["1", "1.0"], hint: { fr: "$2{,}9 / 2{,}9 = 1\\text{ mm}$ (micro-ondes).", en: "$1\\text{ mm}$." }, solution: { fr: "$1\\text{ mm}$ (micro-ondes).", en: "$1\\text{ mm}$." } },
            { question: { fr: "Un corps noir est-il un absorbeur parfait ($\\alpha = 1$) : vrai (1) ou faux (0) ?", en: "Is a blackbody a perfect absorber ($\\alpha = 1$): true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Par définition.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Loi de Wien : $\\lambda_{\\max}$ (en $\\mu\\text{m}$) d'un filament à $T = 2900\\text{ K}$ ?", en: "Wien peak ($\\mu\\text{m}$) of a $2900\\text{ K}$ filament?" }, answers: ["1", "1.0"], hint: { fr: "$2900 / 2900$.", en: "$1\\,\\mu\\text{m}$." }, solution: { fr: "$1{,}0\\,\\mu\\text{m}$.", en: "$1.0\\,\\mu\\text{m}$." } },
        { question: { fr: "Si on divise $T$ par $2$, par quel facteur la puissance rayonnée $M = \\sigma T^4$ est-elle divisée ?", en: "Halving $T$ divides radiated power by what factor?" }, answers: ["16"], hint: { fr: "$2^4 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
        { question: { fr: "Célérité $c = \\sqrt{T_0/\\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $T_0 = 36\\text{ N}$ et $\\mu = 0{,}01\\text{ kg}\\cdot\\text{m}^{-1}$ ?", en: "String wave speed (m/s) for $T_0=36\\text{ N}, \\mu=0.01\\text{ kg/m}$?" }, answers: ["60"], hint: { fr: "$\\sqrt{3600} = 60$.", en: "$60\\text{ m/s}$." }, solution: { fr: "$60\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$60\\text{ m/s}$." } },
        { question: { fr: "Coefficient de transmission en puissance $T = 1 - R$ (en $\\%$) pour $Z_1 = 1, Z_2 = 4$ ?", en: "Power transmittance $T$ (%) for $Z_1=1, Z_2=4$?" }, answers: ["64"], hint: { fr: "$100 - 36 = 64\\%$.", en: "$64\\%$." }, solution: { fr: "$64\\%$.", en: "$64\\%$." } },
        { question: { fr: "L'hypothèse des quanta de Planck ($E = nh\\nu$) a résolu la catastrophe ultraviolette du corps noir : vrai (1) ou faux (0) ?", en: "Did Planck's energy quantization resolve the ultraviolet catastrophe: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "Acte de naissance de la mécanique quantique (1900).", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },

  // =========================================================================
  // PRÉPA SPÉ — PSI (+2 -> 10 chapitres -> Total AetherPhysique = 80 chapitres!)
  // =========================================================================
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-gauss-ampere",
      title: {
        fr: "Électrostatique (Gauss), magnétostatique (Ampère) et effet de peau",
        en: "Electrostatics (Gauss), Magnetostatics (Ampère) & Skin Effect"
      },
      subtitle: {
        fr: "Symétries, théorème de Gauss, théorème d'Ampère (solénoïde, câble coaxial), inductance $L$ et épaisseur de peau $\\delta$",
        en: "Symmetries, Gauss's & Ampère's laws (solenoid, coaxial cable), inductance $L$ & skin depth $\\delta$"
      },
      diagram: "gauss",
      sections: [
        {
          title: {
            fr: "1. Théorèmes de Gauss et d'Ampère, énergie magnétique et effet de peau",
            en: "1. Gauss's & Ampère's Theorems, Magnetic Energy & Skin Depth"
          },
          content: {
            fr: "**Théorème de Gauss (électrostatique) :**\nLe flux du champ $\\vec{E}$ à travers toute surface fermée $\\Sigma$ vaut :\n$$\\oiint_\\Sigma \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0}.$$\n*Condensateur plan ($S, e$) :* $E = \\frac{\\sigma}{\\varepsilon_0}$ entre les armatures, capacité $C = \\frac{\\varepsilon_0 S}{e}$ et densité d'énergie $u_e = \\frac{1}{2}\\varepsilon_0 E^2$.\n\n**Théorème d'Ampère (magnétostatique) :**\nLa circulation de $\\vec{B}$ le long d'un contour fermé orienté $\\mathcal{C}$ vaut :\n$$\\oint_{\\mathcal{C}} \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enlacé}}.$$\n- **Fil rectiligne infini** : $B(r) = \\frac{\\mu_0 I}{2\\pi r}$ (orthoradial).\n- **Solénoïde infini** ($n$ spires/m) : $B = \\mu_0 n I$ à l'intérieur, $0$ à l'extérieur ; inductance propre $L = \\mu_0 n^2 \\mathcal{V}$ et densité d'énergie $u_m = \\frac{B^2}{2\\mu_0}$.\n\n**Effet de peau dans un conducteur ohmique ($\\gamma$) en régime sinusoïdal ($\\omega$) :**\nLes courants de haute fréquence se concentrent près de la surface sur l'**épaisseur de peau** :\n$$\\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}} = \\frac{1}{\\sqrt{\\pi \\mu_0 \\gamma f}}.$$",
            en: "**Gauss's law:** $\\oiint \\vec{E}\\cdot d\\vec{S} = Q_{\\text{int}}/\\varepsilon_0$ (parallel-plate capacitance $C = \\varepsilon_0 S/e$, energy density $u_e = \\frac{1}{2}\\varepsilon_0 E^2$).\n\n**Ampère's law:** $\\oint \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enc}}$. Infinite wire $B = \\frac{\\mu_0 I}{2\\pi r}$; infinite solenoid $B = \\mu_0 n I$, inductance $L = \\mu_0 n^2 \\mathcal{V}$, $u_m = B^2/(2\\mu_0)$.\n\n**Skin effect:** AC currents decay exponentially with skin depth $\\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}}$."
          },
          tip: {
            fr: "Avant d'appliquer Gauss ou Ampère, commence **toujours** par l'étude des **invariances** (dépendance spatiale) et des **plans de symétrie / antisymétrie** (direction de $\\vec{E}$ ou $\\vec{B}$) : c'est la moitié des points en concours PSI !",
            en: "Always establish **invariances** and **symmetry/antisymmetry planes** before writing Gauss's or Ampère's integral!"
          },
          formula: "$$\\oiint \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0} \\; ; \\; \\oint \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enl}} \\; ; \\; \\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}}$$",
          example: {
            problem: {
              fr: "Un long solénoïde comporte $n = 2000\\text{ spires}\\cdot\\text{m}^{-1}$ et est parcouru par $I = 2{,}5\\text{ A}$ ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H}\\cdot\\text{m}^{-1}$). Calculer le champ magnétique $B$ à l'intérieur (en $\\text{mT}$, sous la forme $k\\pi$).",
              en: "A long solenoid has $n = 2000\\text{ turns/m}$ carrying $I = 2.5\\text{ A}$. Compute internal $B$ in $\\text{mT}$ (in terms of $\\pi$)."
            },
            steps: [
              {
                title: { fr: "Appliquer le résultat du théorème d'Ampère", en: "Apply the solenoid formula from Ampère's law" },
                detail: { fr: "$B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times 2000 \\times 2{,}5 = 2\\pi \\times 10^{-3}\\text{ T} = 2\\pi\\text{ mT} \\approx 6{,}28\\text{ mT}$.", en: "$B = 4\\pi \\times 10^{-7} \\times 5000 = 2\\pi\\text{ mT} \\approx 6.28\\text{ mT}$." }
              }
            ],
            conclusion: {
              fr: "Le champ magnétique intérieur vaut $B = 2\\pi\\text{ mT} \\approx 6{,}28\\text{ mT}$.",
              en: "The internal magnetic field is $B = 2\\pi\\text{ mT} \\approx 6.28\\text{ mT}$."
            }
          },
          exercises: [
            { question: { fr: "Dans un solénoïde infini ($B = \\mu_0 n I$), si on double à la fois $n$ et $I$, par quel facteur $B$ est-il multiplié ?", en: "Doubling both $n$ and $I$ in an infinite solenoid multiplies $B$ by what factor?" }, answers: ["4"], hint: { fr: "$2 \\times 2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Champ $B = \\frac{\\mu_0 I}{2\\pi r}$ (en $\\mu\\text{T}$) à $r = 0{,}1\\text{ m}$ d'un fil infini parcouru par $I = 5\\text{ A}$ ($\\mu_0 / (2\\pi) = 2 \\times 10^{-7}$) ?", en: "Magnetic field $B$ ($\\mu\\text{T}$) at $r = 0.1\\text{ m}$ from an infinite wire carrying $5\\text{ A}$?" }, answers: ["10"], hint: { fr: "$2 \\times 10^{-7} \\times 5 / 0{,}1 = 10^{-5}\\text{ T} = 10\\,\\mu\\text{T}$.", en: "$10\\,\\mu\\text{T}$." }, solution: { fr: "$10\\,\\mu\\text{T}$.", en: "$10\\,\\mu\\text{T}$." } },
            { question: { fr: "Si la fréquence $f$ d'un courant alternatif est multipliée par $4$, par quel facteur l'épaisseur de peau $\\delta \\propto 1/\\sqrt{f}$ est-elle divisée ?", en: "Quadrupling AC frequency divides skin depth $\\delta \\propto 1/\\sqrt{f}$ by what factor?" }, answers: ["2"], hint: { fr: "$\\sqrt{4} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Dans un câble coaxial parcouru par $+I$ au centre et $-I$ dans la gaine extérieure, que vaut le champ magnétique $B$ à l'extérieur du câble ?", en: "What is the magnetic field $B$ outside a coaxial cable carrying $+I$ inside and $-I$ on the outer shield?" }, answers: ["0"], hint: { fr: "$I_{\\text{enlacé}} = I - I = 0$.", en: "$0$." }, solution: { fr: "$0\\text{ T}$.", en: "$0$." } },
            { question: { fr: "À l'intérieur d'une sphère creuse uniformément chargée en surface (charge $Q$), que vaut le champ électrostatique $E$ ?", en: "What is the electric field $E$ inside a uniformly charged hollow sphere?" }, answers: ["0"], hint: { fr: "$Q_{\\text{int}} = 0$ par Gauss.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Si on double la distance $e$ entre les armatures d'un condensateur plan ($C = \\varepsilon_0 S / e$), par quel facteur $C$ est-elle divisée ?", en: "Doubling plate spacing $e$ divides parallel-plate capacitance $C$ by what factor?" }, answers: ["2"], hint: { fr: "$C \\propto 1/e$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "L'inductance d'un solénoïde vaut $L = \\mu_0 n^2 \\mathcal{V}$. Si on triple le nombre de spires par mètre $n$ à volume constant, par quel facteur $L$ est-elle multipliée ?", en: "Tripling turns-per-meter $n$ at fixed volume multiplies solenoid inductance $L = \\mu_0 n^2 \\mathcal{V}$ by what factor?" }, answers: ["9"], hint: { fr: "$3^2 = 9$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Une épaisseur de peau vaut $\\delta = 10\\text{ mm}$ à $f = 50\\text{ Hz}$. Que vaut-elle (en $\\text{mm}$) à $f = 5000\\text{ Hz}$ ?", en: "Skin depth is $10\\text{ mm}$ at $50\\text{ Hz}$. Find $\\delta$ (mm) at $5000\\text{ Hz}$." }, answers: ["1", "1.0"], hint: { fr: "$f$ est multiplié par $100 \\implies \\delta$ divisé par $\\sqrt{100} = 10$.", en: "$10 / 10 = 1\\text{ mm}$." }, solution: { fr: "$1\\text{ mm}$.", en: "$1\\text{ mm}$." } },
            { question: { fr: "Par symétrie, le champ magnétique $\\vec{B}$ est-il perpendiculaire (1) ou contenu (0) dans un plan de symétrie des courants ?", en: "Is $\\vec{B}$ perpendicular (1) or parallel (0) to a symmetry plane of the current distribution?" }, answers: ["1"], hint: { fr: "$\\vec{B}$ est un pseudovecteur (vecteur axial).", en: "Perpendicular (1)." }, solution: { fr: "$1$ (perpendiculaire).", en: "$1$." } },
            { question: { fr: "Si la conductivité $\\gamma$ d'un métal est multipliée par $9$ à fréquence fixe, par quel facteur $\\delta = \\sqrt{2/(\\mu_0 \\gamma \\omega)}$ est-elle divisée ?", en: "Multiplying conductivity $\\gamma$ by $9$ at fixed frequency divides skin depth $\\delta$ by what factor?" }, answers: ["3"], hint: { fr: "$\\sqrt{9} = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Champ $B$ (en $\\mu\\text{T}$) à $r = 0{,}05\\text{ m}$ d'un fil infini parcouru par $I = 10\\text{ A}$ ?", en: "Field $B$ ($\\mu\\text{T}$) at $r=0.05\\text{ m}$ from a $10\\text{ A}$ wire?" }, answers: ["40"], hint: { fr: "$2 \\times 10^{-7} \\times 10 / 0{,}05 = 40\\,\\mu\\text{T}$.", en: "$40\\,\\mu\\text{T}$." }, solution: { fr: "$40\\,\\mu\\text{T}$.", en: "$40\\,\\mu\\text{T}$." } },
        { question: { fr: "Si $f$ est multipliée par $16$, par quel facteur l'épaisseur de peau $\\delta$ est-elle divisée ?", en: "Multiplying $f$ by $16$ divides skin depth $\\delta$ by what factor?" }, answers: ["4"], hint: { fr: "$\\sqrt{16} = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Champ $\\vec{E}$ à l'extérieur d'un condensateur plan infini ($+\\sigma$ et $-\\sigma$) ?", en: "Electric field outside an infinite parallel-plate capacitor?" }, answers: ["0"], hint: { fr: "Les champs des deux plans se compensent à l'extérieur.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Si on double le champ $B$, par quel facteur la densité d'énergie magnétique $u_m = B^2 / (2\\mu_0)$ est-elle multipliée ?", en: "Doubling $B$ multiplies magnetic energy density $u_m = B^2/(2\\mu_0)$ by what factor?" }, answers: ["4"], hint: { fr: "$2^2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "En électrostatique, le champ $\\vec{E}$ est contenu dans tout plan de symétrie des charges : vrai (1) ou faux (0) ?", en: "Is $\\vec{E}$ contained in every symmetry plane of the charge distribution: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$\\vec{E}$ est un vecteur polaire.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-diffusion-ferro",
      title: {
        fr: "Diffusion thermique (Fourier), convection et ferromagnétisme",
        en: "Thermal Diffusion (Fourier), Convection & Ferromagnetism"
      },
      subtitle: {
        fr: "Équation de la chaleur $\\partial_t T = D\\Delta T$, résistances thermiques (conduction + loi de Newton), circuit magnétique (Hopkinson) et transformateur",
        en: "Heat equation $\\partial_t T = D\\Delta T$, thermal resistances (conduction + Newton cooling), magnetic circuits & transformers"
      },
      diagram: "fourier",
      sections: [
        {
          title: {
            fr: "1. Transferts thermiques (Fourier, Newton) et milieux ferromagnétiques (circuit magnétique)",
            en: "1. Heat Transfer (Fourier & Newton) & Ferromagnetic Circuits"
          },
          content: {
            fr: "**Diffusion thermique et convection :**\n- **Loi de Fourier** : $\\vec{j}_{\\text{th}} = -\\lambda \\vec{\\nabla} T$, conduisant à l'équation de la diffusion thermique (sans source) :\n$$\\frac{\\partial T}{\\partial t} = D \\Delta T \\qquad \\text{avec } D = \\frac{\\lambda}{\\rho c} \\; (\\text{diffusivité thermique, en m}^2\\cdot\\text{s}^{-1}).$$\nTemps caractéristique de diffusion sur une longueur $L$ : $\\tau \\sim \\frac{L^2}{D}$.\n- **Résistances thermiques en régime stationnaire** ($\\Phi = \\frac{T_1 - T_2}{R_{\\text{th}}}$) : mur plan $R_{\\text{cond}} = \\frac{e}{\\lambda S}$, convection de Newton ($\\varphi = h(T_p - T_\\infty)$) $R_{\\text{conv}} = \\frac{1}{h S}$. En série, $R_{\\text{eq}} = R_1 + R_2$.\n\n**Ferromagnétisme et circuits magnétiques (PSI) :**\nLes matériaux ferromagnétiques doux (fer, acier au silicium) canalisent le flux magnétique ($\\mu_r \\gg 1$, cycle d'hystérésis étroit minimisant les pertes fer). Dans un circuit magnétique de réluctance $\\mathcal{R} = \\frac{\\ell}{\\mu_0 \\mu_r S}$ (et d'entrefer $\\mathcal{R}_e = \\frac{e}{\\mu_0 S}$) :\n$$\\text{Loi d'Hopkinson : } \\mathcal{R}_{\\text{tot}} \\Phi = N I \\qquad \\text{et} \\qquad L = \\frac{N^2}{\\mathcal{R}_{\\text{tot}}}.$$\n*Transformateur idéal ($N_1, N_2$ spires) :* $m = \\frac{u_2}{u_1} = \\frac{N_2}{N_1}$ et $\\frac{i_2}{i_1} = -\\frac{N_1}{N_2}$.",
            en: "**Thermal diffusion & convection:**\nFourier's law $\\vec{j}_{\\text{th}} = -\\lambda \\vec{\\nabla} T$ yields $\\partial_t T = D\\Delta T$ ($D = \\lambda / (\\rho c)$, diffusion time $\\tau \\sim L^2/D$). Steady-state thermal resistances: $R_{\\text{cond}} = e/(\\lambda S)$ and $R_{\\text{conv}} = 1/(hS)$ add in series.\n\n**Ferromagnetic circuits & ideal transformer:**\nReluctance $\\mathcal{R} = \\ell / (\\mu_0 \\mu_r S)$ obeys **Hopkinson's law** $\\mathcal{R}_{\\text{tot}} \\Phi = NI$, giving inductance $L = N^2 / \\mathcal{R}_{\\text{tot}}$. Ideal transformer ratio: $m = u_2 / u_1 = N_2 / N_1$."
          },
          tip: {
            fr: "Même un très mince entrefer d'air ($\\mu_r = 1$) domine souvent la réluctance totale d'un circuit en fer ($\\mu_r \\sim 10^3$), car $\\mathcal{R}_{\\text{entrefer}} = \\frac{e}{\\mu_0 S}$ n'est pas divisé par $\\mu_r$ !",
            en: "Even a tiny air gap ($\\mu_r = 1$) often dominates the total reluctance of an iron core ($\\mu_r \\sim 10^3$)!"
          },
          formula: "$$D = \\frac{\\lambda}{\\rho c} \\; ; \\; R_{\\text{cond}} = \\frac{e}{\\lambda S} \\; ; \\; R_{\\text{conv}} = \\frac{1}{hS} \\; ; \\; \\mathcal{R}\\Phi = NI \\; ; \\; \\frac{u_2}{u_1} = \\frac{N_2}{N_1}$$",
          example: {
            problem: {
              fr: "Un mur plan ($S = 10\\text{ m}^2$, $e = 0{,}20\\text{ m}$, $\\lambda = 0{,}80\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$) sépare une pièce à $T_1 = 20^\\circ\\text{C}$ de l'extérieur à $T_2 = 0^\\circ\\text{C}$ (convection négligée). Calculer sa résistance thermique $R_{\\text{th}}$ et le flux perdu $\\Phi$.",
              en: "A flat wall ($S = 10\\text{ m}^2, e = 0.20\\text{ m}, \\lambda = 0.80\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$) separates $20^\\circ\\text{C}$ from $0^\\circ\\text{C}$. Find $R_{\\text{th}}$ and heat flux $\\Phi$."
            },
            steps: [
              {
                title: { fr: "Calculer la résistance thermique $R_{\\text{th}}$", en: "Compute thermal resistance $R_{\\text{th}}$" },
                detail: { fr: "$R_{\\text{th}} = \\frac{e}{\\lambda S} = \\frac{0{,}20}{0{,}80 \\times 10} = 0{,}025\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$R_{\\text{th}} = 0.20 / 8.0 = 0.025\\text{ K}\\cdot\\text{W}^{-1}$." }
              },
              {
                title: { fr: "Calculer le flux thermique $\\Phi$", en: "Compute heat flux $\\Phi$" },
                detail: { fr: "$\\Phi = \\frac{T_1 - T_2}{R_{\\text{th}}} = \\frac{20}{0{,}025} = 800\\text{ W}$.", en: "$\\Phi = 20 / 0.025 = 800\\text{ W}$." }
              }
            ],
            conclusion: {
              fr: "$R_{\\text{th}} = 0{,}025\\text{ K}\\cdot\\text{W}^{-1}$ et le flux thermique vaut $\\Phi = 800\\text{ W}$.",
              en: "$R_{\\text{th}} = 0.025\\text{ K}\\cdot\\text{W}^{-1}$ and $\\Phi = 800\\text{ W}$."
            }
          },
          exercises: [
            { question: { fr: "Résistance thermique $R_{\\text{cond}} = e/(\\lambda S)$ (en $\\text{K}\\cdot\\text{W}^{-1}$) pour $e = 0{,}1\\text{ m}$, $\\lambda = 0{,}5\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$ et $S = 2\\text{ m}^2$ ?", en: "Thermal resistance $e/(\\lambda S)$ (K/W) for $e=0.1, \\lambda=0.5, S=2$?" }, answers: ["0.1", "0,1"], hint: { fr: "$0{,}1 / (0{,}5 \\times 2)$.", en: "$0.1$." }, solution: { fr: "$0{,}1\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.1\\text{ K/W}$." } },
            { question: { fr: "Résistance convective $R_{\\text{conv}} = 1/(hS)$ (en $\\text{K}\\cdot\\text{W}^{-1}$) pour $h = 10\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-1}$ et $S = 5\\text{ m}^2$ ?", en: "Convective resistance $1/(hS)$ (K/W) for $h=10, S=5$?" }, answers: ["0.02", "0,02"], hint: { fr: "$1 / 50$.", en: "$0.02$." }, solution: { fr: "$0{,}02\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.02\\text{ K/W}$." } },
            { question: { fr: "Deux couches en série ont $R_1 = 0{,}15$ et $R_2 = 0{,}35\\text{ K}\\cdot\\text{W}^{-1}$ avec $\\Delta T = 25\\text{ K}$. Flux thermique $\\Phi$ (en $\\text{W}$) ?", en: "Two layers in series ($R_1=0.15, R_2=0.35\\text{ K/W}$) with $\\Delta T=25\\text{ K}$. Heat flux (W)?" }, answers: ["50"], hint: { fr: "$25 / (0{,}15 + 0{,}35)$.", en: "$50\\text{ W}$." }, solution: { fr: "$50\\text{ W}$.", en: "$50\\text{ W}$." } },
            { question: { fr: "Si l'épaisseur $L$ d'un mur est multipliée par $3$, par quel facteur le temps caractéristique de diffusion $\\tau \\sim L^2 / D$ est-il multiplié ?", en: "Tripling wall thickness $L$ multiplies diffusion time $\\tau \\sim L^2/D$ by what factor?" }, answers: ["9"], hint: { fr: "$3^2 = 9$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Diffusivité $D = \\lambda / (\\rho c)$ (en $10^{-5}\\text{ m}^2\\cdot\\text{s}^{-1}$) pour $\\lambda = 40$, $\\rho = 2000$ et $c = 500$ ?", en: "Thermal diffusivity $D = \\lambda/(\\rho c)$ (in $10^{-5}\\text{ m}^2/\\text{s}$) for $\\lambda=40, \\rho=2000, c=500$?" }, answers: ["4"], hint: { fr: "$40 / 10^6 = 4 \\times 10^{-5}$.", en: "$4$." }, solution: { fr: "$4 \\times 10^{-5}\\text{ m}^2\\cdot\\text{s}^{-1}$.", en: "$4 \\times 10^{-5}\\text{ m}^2/\\text{s}$." } },
            { question: { fr: "Transformateur idéal : $N_1 = 500$ spires, $N_2 = 100$ spires, $U_1 = 230\\text{ V}$. Tension secondaire $U_2$ (en $\\text{V}$) ?", en: "Ideal transformer: $N_1=500, N_2=100, U_1=230\\text{ V}$. Secondary voltage $U_2$ (V)?" }, answers: ["46"], hint: { fr: "$230 \\times (100 / 500)$.", en: "$46\\text{ V}$." }, solution: { fr: "$46\\text{ V}$.", en: "$46\\text{ V}$." } },
            { question: { fr: "Dans le transformateur idéal précédent ($N_1 = 500, N_2 = 100$), si $I_2 = 5\\text{ A}$, quel est le courant primaire $I_1$ (en $\\text{A}$) ?", en: "In the same ideal transformer ($N_1=500, N_2=100$), if $I_2 = 5\\text{ A}$, find primary current $I_1$ (A)." }, answers: ["1", "1.0"], hint: { fr: "$N_1 I_1 = N_2 I_2 \\implies I_1 = 5 \\times 100 / 500$.", en: "$1\\text{ A}$." }, solution: { fr: "$1\\text{ A}$.", en: "$1\\text{ A}$." } },
            { question: { fr: "Loi d'Hopkinson : $\\mathcal{R} = 2 \\times 10^5\\text{ H}^{-1}$, $N = 200$ spires, $I = 2\\text{ A}$. Flux $\\Phi = NI / \\mathcal{R}$ (en $\\text{mWb}$) ?", en: "Hopkinson's law: $\\mathcal{R} = 2 \\times 10^5\\text{ H}^{-1}, N = 200, I = 2\\text{ A}$. Flux $\\Phi$ (mWb)?" }, answers: ["2"], hint: { fr: "$400 / (2 \\times 10^5) = 2 \\times 10^{-3}\\text{ Wb} = 2\\text{ mWb}$.", en: "$2\\text{ mWb}$." }, solution: { fr: "$2\\text{ mWb}$.", en: "$2\\text{ mWb}$." } },
            { question: { fr: "Inductance propre $L = N^2 / \\mathcal{R}$ (en $\\text{H}$) d'une bobine de $N = 1000$ spires sur un circuit de réluctance $\\mathcal{R} = 2 \\times 10^6\\text{ H}^{-1}$ ?", en: "Inductance $L = N^2/\\mathcal{R}$ (H) for $N = 1000$ turns and $\\mathcal{R} = 2 \\times 10^6\\text{ H}^{-1}$?" }, answers: ["0.5", "0,5", "1/2"], hint: { fr: "$10^6 / (2 \\times 10^6)$.", en: "$0.5\\text{ H}$." }, solution: { fr: "$0{,}5\\text{ H}$.", en: "$0.5\\text{ H}$." } },
            { question: { fr: "Pour limiter les pertes par courants de Foucault dans un noyau de transformateur, on utilise un noyau feuilleté (1) ou massif (0) ?", en: "To reduce eddy-current losses in a transformer core, use a laminated (1) or solid (0) core?" }, answers: ["1"], hint: { fr: "Tôles isolées = noyau feuilleté.", en: "Laminated (1)." }, solution: { fr: "$1$ (noyau feuilleté).", en: "$1$ (laminated)." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Flux thermique $\\Phi$ (en $\\text{W}$) à travers $R_{\\text{th}} = 0{,}05\\text{ K}\\cdot\\text{W}^{-1}$ pour $\\Delta T = 30\\text{ K}$ ?", en: "Heat flux (W) across $R_{\\text{th}} = 0.05\\text{ K/W}$ for $\\Delta T = 30\\text{ K}$?" }, answers: ["600"], hint: { fr: "$30 / 0{,}05$.", en: "$600\\text{ W}$." }, solution: { fr: "$600\\text{ W}$.", en: "$600\\text{ W}$." } },
        { question: { fr: "Transformateur idéal ($N_1 = 200, N_2 = 1000, U_1 = 24\\text{ V}$). Tension secondaire $U_2$ (en $\\text{V}$) ?", en: "Ideal transformer ($N_1=200, N_2=1000, U_1=24\\text{ V}$). Find $U_2$ (V)." }, answers: ["120"], hint: { fr: "$24 \\times 5$.", en: "$120\\text{ V}$." }, solution: { fr: "$120\\text{ V}$.", en: "$120\\text{ V}$." } },
        { question: { fr: "Inductance $L = N^2 / \\mathcal{R}$ (en $\\text{mH}$) pour $N = 100$ spires et $\\mathcal{R} = 10^5\\text{ H}^{-1}$ ?", en: "Inductance (mH) for $N=100, \\mathcal{R}=10^5\\text{ H}^{-1}$?" }, answers: ["100"], hint: { fr: "$10^4 / 10^5 = 0{,}1\\text{ H} = 100\\text{ mH}$.", en: "$100\\text{ mH}$." }, solution: { fr: "$100\\text{ mH}$.", en: "$100\\text{ mH}$." } },
        { question: { fr: "Un matériau ferromagnétique **doux** possède un cycle d'hystérésis étroit (1) ou très large (0) ?", en: "Does a soft ferromagnetic material have a narrow (1) or wide (0) hysteresis loop?" }, answers: ["1"], hint: { fr: "Cycle étroit $\\implies$ faibles pertes par hystérésis (transformateur).", en: "Narrow (1)." }, solution: { fr: "$1$ (étroit).", en: "$1$." } },
        { question: { fr: "La loi de Newton pour la convection relie le flux surfacique à $(T_{\\text{paroi}} - T_\\infty)$ de façon linéaire : vrai (1) ou faux (0) ?", en: "Newton's cooling law relates heat flux linearly to $(T_{\\text{wall}} - T_\\infty)$: true (1) or false (0)?" }, answers: ["1"], hint: { fr: "$\\varphi = h(T_p - T_\\infty)$.", en: "True (1)." }, solution: { fr: "$1$ (vrai).", en: "$1$." } }
      ]
    }
  }
];
