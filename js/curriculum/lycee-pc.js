// Lycée Physique-Chimie Curriculum: Seconde (5 ch), Première Spé (5 ch), Terminale Spé (6 ch) = 16 chapters (16 * 150 XP = 2400 XP = Légende!)
window.CurriculumPC_Lycee = [
  // =========================================================================
  // SECONDE (5 chapitres)
  // =========================================================================
  {
    id: "seconde",
    cycle: "lycee",
    name: { fr: "Seconde — Physique-Chimie", en: "10th Grade (Seconde) — Physics & Chemistry" },
    shortName: { fr: "2nde", en: "2nde" },
    themes: [
      {
        id: "2nde-pc-chimie",
        name: { fr: "Constitution & Transformations de la Matière", en: "Matter & Chemistry" },
        icon: "🧪",
        chapters: [
          {
            id: "2nde-pc-solutions",
            title: { fr: "Solutions aqueuses, concentration en masse et dilution", en: "Aqueous Solutions, Mass Concentration & Dilution" },
            subtitle: { fr: "Soluté, solvant, $C_m = m/V$, facteur de dilution et fiole jaugée", en: "Solute, solvent, $C_m = m/V$ and dilution factor" },
            diagram: "dilution",
            sections: [
              {
                title: { fr: "1. Concentration en masse et protocole de dilution", en: "1. Mass Concentration & Dilution Protocol" },
                content: {
                  fr: "**Solution aqueuse :**\nUne solution aqueuse est obtenue par dissolution d'un **soluté** (solide, liquide ou gaz) dans de l'eau (**solvant**). Sa **concentration en masse** $C_m$ (en $\\text{g}\\cdot\\text{L}^{-1}$) mesure la masse de soluté dissous par litre de solution :\n$$C_m = \\frac{m}{V}$$\n**Principe de la dilution :**\nDiluer une solution mère ($C_m$) consiste à ajouter du solvant (eau distillée) pour obtenir une solution fille moins concentrée ($C_f < C_m$). Comme on ne rajoute pas de soluté, la **masse de soluté se conserve** :\n$$C_m \\cdot V_m = C_f \\cdot V_f \\quad \\text{et} \\quad F = \\frac{C_m}{C_f} = \\frac{V_f}{V_m} > 1.$$",
                  en: "**Mass concentration:** $C_m = m / V$ (in $\\text{g}\\cdot\\text{L}^{-1}$). **Dilution:** Adding solvent conserves solute mass: $C_m V_m = C_f V_f$, with dilution factor $F = C_m / C_f = V_f / V_m$."
                },
                tip: {
                  fr: "Convertis toujours les volumes en **litres** ($100\\text{ mL} = 0{,}1\\text{ L}$) avant de calculer $C_m = m/V$ ! En revanche, dans $C_m V_m = C_f V_f$, il suffit que $V_m$ et $V_f$ aient la **même unité** (ex. tous deux en $\\text{mL}$).",
                  en: "Always convert volumes to liters for $C_m = m/V$, and match units for $C_m V_m = C_f V_f$."
                },
                formula: "$$C_m = \\frac{m}{V} \\quad ; \\quad C_m V_m = C_f V_f \\quad ; \\quad F = \\frac{C_m}{C_f} = \\frac{V_f}{V_m}$$",
                example: {
                  problem: { fr: "On veut préparer $V_f = 100\\text{ mL}$ d'une solution fille à $C_f = 2\\text{ g}\\cdot\\text{L}^{-1}$ à partir d'une solution mère à $C_m = 10\\text{ g}\\cdot\\text{L}^{-1}$. Quel volume $V_m$ (en $\\text{mL}$) prélever ?", en: "Prepare $V_f = 100\\text{ mL}$ at $C_f = 2\\text{ g/L}$ from a $C_m = 10\\text{ g/L}$ stock solution. Find $V_m$ in $\\text{mL}$." },
                  steps: [
                    { title: { fr: "Écrire la conservation de la masse de soluté", en: "Write solute conservation" }, detail: { fr: "Au cours de la dilution : $C_m \\cdot V_m = C_f \\cdot V_f$.", en: "$C_m V_m = C_f V_f$." } },
                    { title: { fr: "Isoler $V_m$", en: "Isolate $V_m$" }, detail: { fr: "$V_m = \\frac{C_f \\cdot V_f}{C_m} = \\frac{2 \\times 100}{10}$.", en: "$V_m = (2 \\times 100)/10$." } },
                    { title: { fr: "Calculer et choisir la verrerie", en: "Compute and pick glassware" }, detail: { fr: "$V_m = 20\\text{ mL}$ (facteur de dilution $F = 5$) : pipette jaugée de $20\\text{ mL}$ + fiole jaugée de $100\\text{ mL}$.", en: "$V_m = 20\\text{ mL}$ ($F = 5$)." } }
                  ],
                  conclusion: { fr: "Il faut prélever $V_m = 20\\text{ mL}$ de solution mère.", en: "Pipette $V_m = 20\\text{ mL}$ of stock solution." }
                },
                exercises: [
                  { question: { fr: "On dissout $m = 6\\text{ g}$ de sel dans $V = 0{,}5\\text{ L}$ d'eau. Calculer $C_m$ (en $\\text{g}\\cdot\\text{L}^{-1}$).", en: "Dissolve $6\\text{ g}$ salt in $0.5\\text{ L}$. Find $C_m$ ($\\text{g/L}$)." }, answers: ["12"], hint: { fr: "$C_m = 6 / 0{,}5$.", en: "$6 / 0.5$." }, solution: { fr: "$12\\text{ g}\\cdot\\text{L}^{-1}$.", en: "$12$." } },
                  { question: { fr: "Quelle masse $m$ (en $\\text{g}$) de sucre faut-il pour préparer $2\\text{ L}$ à $C_m = 15\\text{ g}\\cdot\\text{L}^{-1}$ ?", en: "Mass $m$ (g) for $2\\text{ L}$ at $15\\text{ g/L}$?" }, answers: ["30"], hint: { fr: "$m = C_m \\times V$.", en: "$15 \\times 2$." }, solution: { fr: "$30\\text{ g}$.", en: "$30$." } },
                  { question: { fr: "On dissout $4\\text{ g}$ dans $200\\text{ mL}$ ($= 0{,}2\\text{ L}$). Calculer $C_m$ (en $\\text{g}\\cdot\\text{L}^{-1}$).", en: "$4\\text{ g}$ in $200\\text{ mL}$. Find $C_m$ ($\\text{g/L}$)." }, answers: ["20"], hint: { fr: "$4 / 0{,}2$.", en: "$4 / 0.2$." }, solution: { fr: "$20\\text{ g}\\cdot\\text{L}^{-1}$.", en: "$20$." } },
                  { question: { fr: "Facteur de dilution $F$ si $C_m = 25\\text{ g}\\cdot\\text{L}^{-1}$ et $C_f = 5\\text{ g}\\cdot\\text{L}^{-1}$ ?", en: "Dilution factor $F$ from $25$ to $5\\text{ g/L}$?" }, answers: ["5"], hint: { fr: "$F = C_m / C_f$.", en: "$25 / 5$." }, solution: { fr: "$F = 5$.", en: "$5$." } },
                  { question: { fr: "Volume $V_m$ (en $\\text{mL}$) à prélever pour préparer $V_f = 250\\text{ mL}$ avec un facteur $F = 10$ ?", en: "Volume $V_m$ (mL) for $V_f = 250\\text{ mL}$ with $F = 10$?" }, answers: ["25"], hint: { fr: "$V_m = V_f / F$.", en: "$250 / 10$." }, solution: { fr: "$25\\text{ mL}$.", en: "$25$." } },
                  { question: { fr: "On prélève $10\\text{ mL}$ d'une solution à $40\\text{ g}\\cdot\\text{L}^{-1}$ dans une fiole de $200\\text{ mL}$. Calculer $C_f$ (en $\\text{g}\\cdot\\text{L}^{-1}$).", en: "$10\\text{ mL}$ of $40\\text{ g/L}$ diluted to $200\\text{ mL}$. Find $C_f$." }, answers: ["2"], hint: { fr: "$C_f = 40 \\times 10 / 200$.", en: "$40 \\times 10 / 200$." }, solution: { fr: "$2\\text{ g}\\cdot\\text{L}^{-1}$.", en: "$2$." } },
                  { question: { fr: "Une solution a pour masse volumique $\\rho = 1{,}2\\text{ g}\\cdot\\text{mL}^{-1}$. Quelle est la masse (en $\\text{g}$) de $50\\text{ mL}$ ?", en: "Density $1.2\\text{ g/mL}$. Mass (g) of $50\\text{ mL}$?" }, answers: ["60"], hint: { fr: "$m = \\rho \\times V$.", en: "$1.2 \\times 50$." }, solution: { fr: "$60\\text{ g}$.", en: "$60$." } },
                  { question: { fr: "Concentration $C_m$ (en $\\text{g}\\cdot\\text{L}^{-1}$) si $m = 0{,}5\\text{ g}$ dans $V = 50\\text{ mL}$ ($0{,}05\\text{ L}$) ?", en: "$0.5\\text{ g}$ in $50\\text{ mL}$. Find $C_m$ ($\\text{g/L}$)." }, answers: ["10"], hint: { fr: "$0{,}5 / 0{,}05$.", en: "$0.5 / 0.05$." }, solution: { fr: "$10\\text{ g}\\cdot\\text{L}^{-1}$.", en: "$10$." } },
                  { question: { fr: "On dilue $50\\text{ mL}$ de solution mère dans une fiole de $250\\text{ mL}$. Que vaut le facteur $F$ ?", en: "$50\\text{ mL}$ diluted to $250\\text{ mL}$. Find $F$." }, answers: ["5"], hint: { fr: "$250 / 50$.", en: "$250 / 50$." }, solution: { fr: "$5$.", en: "$5$." } },
                  { question: { fr: "Volume $V$ (en $\\text{L}$) contenant $9\\text{ g}$ de soluté à $C_m = 3\\text{ g}\\cdot\\text{L}^{-1}$ ?", en: "Volume $V$ (L) holding $9\\text{ g}$ at $3\\text{ g/L}$?" }, answers: ["3"], hint: { fr: "$V = m / C_m$.", en: "$9 / 3$." }, solution: { fr: "$3\\text{ L}$.", en: "$3$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Calculer $C_m$ (en $\\text{g}\\cdot\\text{L}^{-1}$) pour $3\\text{ g}$ dissous dans $250\\text{ mL}$.", en: "Find $C_m$ for $3\\text{ g}$ in $250\\text{ mL}$." }, answers: ["12"], hint: { fr: "$3 / 0{,}25$.", en: "$3 / 0.25$." }, solution: { fr: "$12$.", en: "$12$." } },
              { question: { fr: "Volume $V_m$ (en $\\text{mL}$) d'une solution à $8\\text{ g}\\cdot\\text{L}^{-1}$ pour préparer $100\\text{ mL}$ à $2\\text{ g}\\cdot\\text{L}^{-1}$ ?", en: "Find $V_m$ (mL) from $8\\text{ g/L}$ to make $100\\text{ mL}$ at $2\\text{ g/L}$." }, answers: ["25"], hint: { fr: "$2 \\times 100 / 8$.", en: "$25$." }, solution: { fr: "$25$.", en: "$25$." } },
              { question: { fr: "Facteur de dilution si on passe de $15\\text{ g}\\cdot\\text{L}^{-1}$ à $3\\text{ g}\\cdot\\text{L}^{-1}$ ?", en: "Dilution factor from $15$ to $3\\text{ g/L}$?" }, answers: ["5"], hint: { fr: "$15 / 3$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Masse (en $\\text{g}$) de soluté dans $500\\text{ mL}$ à $C_m = 18\\text{ g}\\cdot\\text{L}^{-1}$ ?", en: "Mass (g) in $500\\text{ mL}$ at $18\\text{ g/L}$?" }, answers: ["9"], hint: { fr: "$18 \\times 0{,}5$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
              { question: { fr: "Volume final $V_f$ (en $\\text{mL}$) obtenu en diluant $20\\text{ mL}$ d'un facteur $F = 5$ ?", en: "Final volume $V_f$ (mL) diluting $20\\text{ mL}$ by $F=5$?" }, answers: ["100"], hint: { fr: "$20 \\times 5$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } }
            ]
          },
          {
            id: "2nde-pc-atome",
            title: { fr: "Modèle de l'atome, cortège électronique et ions", en: "Atomic Model, Electron Shells & Ions" },
            subtitle: { fr: "Notation ${}^{A}_{Z}\\text{X}$, numéro atomique, neutrons, couches $1s\\,2s\\,2p$ et stabilité", en: "${}^{A}_{Z}\\text{X}$ notation, nucleons, electron shells & ions" },
            diagram: "atome",
            sections: [
              {
                title: { fr: "1. Composition du noyau, électrons et formation des ions", en: "1. Nucleus Composition, Electrons & Ion Formation" },
                content: {
                  fr: "**Représentation symbolique ${}^{A}_{Z}\\text{X}$ :**\n- **$Z$** est le **numéro atomique** = nombre de **protons** (charge $+e$) = nombre d'**électrons** dans un atome électriquement neutre.\n- **$A$** est le **nombre de masse** = nombre total de **nucléons** (protons + neutrons). Le nombre de neutrons vaut donc **$N = A - Z$**.\n\n**Cortège électronique et ions monoatomiques :**\nLes électrons remplissent les sous-couches dans l'ordre $1s^2 \\; 2s^2 \\; 2p^6 \\; 3s^2 \\; 3p^6$. Pour devenir stables (règle du duet $2e^-$ ou de l'octet $8e^-$ sur la couche externe), les atomes gagnent des électrons (**anions** négatifs, ex. $\\text{Cl}^-$) ou en perdent (**cations** positifs, ex. $\\text{Na}^+$, $\\text{Mg}^{2+}$).",
                  en: "**Notation ${}^{A}_{Z}\\text{X}$:** $Z$ protons (and $Z$ electrons in a neutral atom), $A$ nucleons, $N = A - Z$ neutrons. Atoms form cations (lose $e^-$) or anions (gain $e^-$) to reach a noble-gas valence shell."
                },
                tip: {
                  fr: "Un cation comme $\\text{Mg}^{2+}$ a **perdu** $2$ électrons (donc $Z - 2$ électrons), jamais gagné de protons ! Le noyau reste strictement inchangé en chimie.",
                  en: "A cation like $\\text{Mg}^{2+}$ lost 2 electrons ($Z - 2$ electrons) — the nucleus never changes in chemistry!"
                },
                formula: "$$N = A - Z \\quad ; \\quad q_{\\text{noyau}} = +Z\\cdot e \\quad ; \\quad m_{\\text{atome}} \\approx A \\cdot m_{\\text{nucléon}}$$",
                example: {
                  problem: { fr: "Déterminer le nombre de protons, de neutrons et d'électrons de l'ion oxygène $\\text{O}^{2-}$ sachant ${}^{16}_{8}\\text{O}$.", en: "Find protons, neutrons, and electrons in $\\text{O}^{2-}$ given ${}^{16}_{8}\\text{O}$." },
                  steps: [
                    { title: { fr: "Lire $Z$ et $A$", en: "Read $Z$ and $A$" }, detail: { fr: "$Z = 8$ protons et $A = 16$ nucléons.", en: "$Z = 8$, $A = 16$." } },
                    { title: { fr: "Calculer le nombre de neutrons", en: "Compute neutrons" }, detail: { fr: "$N = A - Z = 16 - 8 = 8$ neutrons.", en: "$N = 16 - 8 = 8$." } },
                    { title: { fr: "Calculer le nombre d'électrons de l'ion", en: "Compute electrons in the ion" }, detail: { fr: "La charge $2-$ indique un gain de $2$ électrons : $8 + 2 = 10$ électrons (structure stable $1s^2 2s^2 2p^6$ du néon).", en: "$8 + 2 = 10$ electrons." } }
                  ],
                  conclusion: { fr: "$\\text{O}^{2-}$ possède $8$ protons, $8$ neutrons et $10$ électrons.", en: "$8$ protons, $8$ neutrons, $10$ electrons." }
                },
                exercises: [
                  { question: { fr: "Nombre de protons dans l'atome de carbone ${}^{12}_{6}\\text{C}$ ?", en: "Protons in ${}^{12}_{6}\\text{C}$?" }, answers: ["6"], hint: { fr: "Lire $Z$.", en: "$Z = 6$." }, solution: { fr: "$6$.", en: "$6$." } },
                  { question: { fr: "Nombre de neutrons dans le sodium ${}^{23}_{11}\\text{Na}$ ?", en: "Neutrons in ${}^{23}_{11}\\text{Na}$?" }, answers: ["12"], hint: { fr: "$N = A - Z = 23 - 11$.", en: "$23 - 11$." }, solution: { fr: "$12$.", en: "$12$." } },
                  { question: { fr: "Nombre d'électrons de l'ion $\\text{Na}^+$ ($Z = 11$) ?", en: "Electrons in $\\text{Na}^+$ ($Z=11$)?" }, answers: ["10"], hint: { fr: "$11 - 1$.", en: "$11 - 1$." }, solution: { fr: "$10$.", en: "$10$." } },
                  { question: { fr: "Nombre d'électrons de l'ion chlorure $\\text{Cl}^-$ ($Z = 17$) ?", en: "Electrons in $\\text{Cl}^-$ ($Z=17$)?" }, answers: ["18"], hint: { fr: "$17 + 1$.", en: "$17 + 1$." }, solution: { fr: "$18$.", en: "$18$." } },
                  { question: { fr: "Nombre de neutrons dans l'isotope carbone 14 (${}^{14}_{6}\\text{C}$) ?", en: "Neutrons in ${}^{14}_{6}\\text{C}$?" }, answers: ["8"], hint: { fr: "$14 - 6$.", en: "$14 - 6$." }, solution: { fr: "$8$.", en: "$8$." } },
                  { question: { fr: "Nombre d'électrons de valence de l'oxygène ($Z = 8$, $1s^2 2s^2 2p^4$) ?", en: "Valence electrons of oxygen ($Z=8$)?" }, answers: ["6"], hint: { fr: "Couche $n = 2$ : $2 + 4$.", en: "$2 + 4$." }, solution: { fr: "$6$.", en: "$6$." } },
                  { question: { fr: "Nombre d'électrons de l'ion $\\text{Al}^{3+}$ ($Z = 13$) ?", en: "Electrons in $\\text{Al}^{3+}$ ($Z=13$)?" }, answers: ["10"], hint: { fr: "$13 - 3$.", en: "$13 - 3$." }, solution: { fr: "$10$.", en: "$10$." } },
                  { question: { fr: "Nombre total de nucléons $A$ si un noyau contient $15$ protons et $16$ neutrons ?", en: "Mass number $A$ with $15$ protons and $16$ neutrons?" }, answers: ["31"], hint: { fr: "$A = Z + N$.", en: "$15 + 16$." }, solution: { fr: "$31$.", en: "$31$." } },
                  { question: { fr: "Nombre d'électrons de valence du chlore ($Z = 17$, $1s^2 2s^2 2p^6 3s^2 3p^5$) ?", en: "Valence electrons of chlorine ($Z=17$)?" }, answers: ["7"], hint: { fr: "Couche $n = 3$ : $2 + 5$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                  { question: { fr: "Nombre de protons dans l'ion $\\text{Fe}^{2+}$ sachant $Z(\\text{Fe}) = 26$ ?", en: "Protons in $\\text{Fe}^{2+}$ ($Z=26$)?" }, answers: ["26"], hint: { fr: "Le nombre de protons ne change pas !", en: "$26$." }, solution: { fr: "$26$.", en: "$26$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Nombre de neutrons dans ${}^{35}_{17}\\text{Cl}$ ?", en: "Neutrons in ${}^{35}_{17}\\text{Cl}$?" }, answers: ["18"], hint: { fr: "$35 - 17$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } },
              { question: { fr: "Nombre d'électrons de l'ion $\\text{Mg}^{2+}$ ($Z = 12$) ?", en: "Electrons in $\\text{Mg}^{2+}$ ($Z=12$)?" }, answers: ["10"], hint: { fr: "$12 - 2$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
              { question: { fr: "Nombre d'électrons de l'ion sulfure $\\text{S}^{2-}$ ($Z = 16$) ?", en: "Electrons in $\\text{S}^{2-}$ ($Z=16$)?" }, answers: ["18"], hint: { fr: "$16 + 2$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } },
              { question: { fr: "Nombre d'électrons de valence du carbone ($Z = 6$) ?", en: "Valence electrons of carbon ($Z=6$)?" }, answers: ["4"], hint: { fr: "$1s^2 2s^2 2p^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
              { question: { fr: "Numéro atomique $Z$ d'un atome ayant $A = 40$ et $N = 20$ neutrons ?", en: "$Z$ for $A=40, N=20$?" }, answers: ["20"], hint: { fr: "$40 - 20$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } }
            ]
          }
        ]
      },
      {
        id: "2nde-pc-meca",
        name: { fr: "Mouvement et Interactions", en: "Motion & Forces" },
        icon: "🚀",
        chapters: [
          {
            id: "2nde-pc-mouvement",
            title: { fr: "Mouvement, vitesse, poids et principe d'inertie", en: "Motion, Velocity, Weight & Inertia" },
            subtitle: { fr: "Référentiel, $v = d/\\Delta t$, $P = mg$ et 1ère loi de Newton", en: "Reference frame, velocity, weight $P = mg$ & 1st law" },
            diagram: "mouvement",
            sections: [
              {
                title: { fr: "1. Vecteur vitesse, poids et principe d'inertie", en: "1. Velocity, Weight & Principle of Inertia" },
                content: {
                  fr: "**Vitesse moyenne et conversion d'unités :**\nDans un référentiel donné, la vitesse vaut $v = \\frac{d}{\\Delta t}$ (en $\\text{m}\\cdot\\text{s}^{-1}$). Pour passer de $\\text{m}\\cdot\\text{s}^{-1}$ en $\\text{km}\\cdot\\text{h}^{-1}$, on **multiplie par $3{,}6$** (et on divise par $3{,}6$ dans l'autre sens).\n\n**Poids et principe d'inertie :**\n- Le **poids** vaut $P = m \\cdot g$ (avec $g \\approx 9{,}8\\text{ N}\\cdot\\text{kg}^{-1}$ ou $10\\text{ N}\\cdot\\text{kg}^{-1}$ sur Terre).\n- **Principe d'inertie :** Un système est au repos ou en mouvement **rectiligne uniforme** ($\\vec{v} = \\overrightarrow{\\text{cte}}$) si et seulement si les forces qui s'exercent sur lui se compensent ($\\sum \\vec{F} = \\vec{0}$).",
                  en: "**Velocity:** $v = d / \\Delta t$ ($1\\text{ m/s} = 3.6\\text{ km/h}$). **Weight:** $P = m g$. **Inertia:** $\\sum \\vec{F} = \\vec{0} \\iff \\vec{v} = \\text{const}$."
                },
                tip: {
                  fr: "Ne confonds jamais **masse** $m$ (en $\\text{kg}$, invariante partout dans l'Univers) et **poids** $P = mg$ (force en newtons $\\text{N}$, qui dépend de l'astre) !",
                  en: "Never confuse mass $m$ (kg, invariant) with weight $P = mg$ (force in newtons)!"
                },
                formula: "$$v = \\frac{d}{\\Delta t} \\quad ; \\quad P = m \\cdot g \\quad ; \\quad \\sum \\vec{F} = \\vec{0} \\iff \\vec{v} = \\overrightarrow{\\text{cte}}$$",
                example: {
                  problem: { fr: "Une voiture roule à $72\\text{ km}\\cdot\\text{h}^{-1}$ pendant $20\\text{ s}$ sur une route droite. Calculer sa vitesse en $\\text{m}\\cdot\\text{s}^{-1}$ et la distance parcourue.", en: "A car travels at $72\\text{ km/h}$ for $20\\text{ s}$. Find its speed in $\\text{m/s}$ and distance covered." },
                  steps: [
                    { title: { fr: "Convertir en $\\text{m}\\cdot\\text{s}^{-1}$", en: "Convert to $\\text{m/s}$" }, detail: { fr: "$v = \\frac{72}{3{,}6} = 20\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$72 / 3.6 = 20\\text{ m/s}$." } },
                    { title: { fr: "Calculer la distance $d = v \\cdot \\Delta t$", en: "Compute distance" }, detail: { fr: "$d = 20 \\times 20 = 400\\text{ m}$.", en: "$d = 400\\text{ m}$." } }
                  ],
                  conclusion: { fr: "$v = 20\\text{ m}\\cdot\\text{s}^{-1}$ et $d = 400\\text{ m}$.", en: "$v = 20\\text{ m/s}$ and $d = 400\\text{ m}$." }
                },
                exercises: [
                  { question: { fr: "Convertir $36\\text{ km}\\cdot\\text{h}^{-1}$ en $\\text{m}\\cdot\\text{s}^{-1}$.", en: "Convert $36\\text{ km/h}$ to $\\text{m/s}$." }, answers: ["10"], hint: { fr: "Diviser par $3{,}6$.", en: "$36 / 3.6$." }, solution: { fr: "$10\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$10$." } },
                  { question: { fr: "Convertir $25\\text{ m}\\cdot\\text{s}^{-1}$ en $\\text{km}\\cdot\\text{h}^{-1}$.", en: "Convert $25\\text{ m/s}$ to $\\text{km/h}$." }, answers: ["90"], hint: { fr: "Multiplier par $3{,}6$.", en: "$25 \\times 3.6$." }, solution: { fr: "$90\\text{ km}\\cdot\\text{h}^{-1}$.", en: "$90$." } },
                  { question: { fr: "Un sprinter parcourt $100\\text{ m}$ en $10\\text{ s}$. Vitesse moyenne (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "$100\\text{ m}$ in $10\\text{ s}$. Average speed ($\\text{m/s}$)?" }, answers: ["10"], hint: { fr: "$100 / 10$.", en: "$10$." }, solution: { fr: "$10\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$10$." } },
                  { question: { fr: "Poids $P$ (en $\\text{N}$) d'une masse $m = 5\\text{ kg}$ avec $g = 10\\text{ N}\\cdot\\text{kg}^{-1}$ ?", en: "Weight $P$ (N) of $5\\text{ kg}$ with $g = 10\\text{ N/kg}$?" }, answers: ["50"], hint: { fr: "$P = m g$.", en: "$5 \\times 10$." }, solution: { fr: "$50\\text{ N}$.", en: "$50$." } },
                  { question: { fr: "Masse $m$ (en $\\text{kg}$) d'un objet de poids $P = 147\\text{ N}$ ($g = 9{,}8\\text{ N}\\cdot\\text{kg}^{-1}$) ?", en: "Mass (kg) for $P = 147\\text{ N}$ ($g = 9.8$)?" }, answers: ["15"], hint: { fr: "$m = 147 / 9{,}8$.", en: "$147 / 9.8$." }, solution: { fr: "$15\\text{ kg}$.", en: "$15$." } },
                  { question: { fr: "Distance (en $\\text{m}$) parcourue en $15\\text{ s}$ à $v = 8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Distance (m) in $15\\text{ s}$ at $8\\text{ m/s}$?" }, answers: ["120"], hint: { fr: "$8 \\times 15$.", en: "$120$." }, solution: { fr: "$120\\text{ m}$.", en: "$120$." } },
                  { question: { fr: "Un livre de poids $12\\text{ N}$ est immobile sur une table horizontale. Valeur de la réaction $R$ (en $\\text{N}$) ?", en: "Book weighing $12\\text{ N}$ at rest on table. Normal force $R$ (N)?" }, answers: ["12"], hint: { fr: "Principe d'inertie : $R = P$.", en: "$12$." }, solution: { fr: "$12\\text{ N}$.", en: "$12$." } },
                  { question: { fr: "Durée $\\Delta t$ (en $\\text{s}$) pour parcourir $300\\text{ m}$ à $v = 15\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Time (s) for $300\\text{ m}$ at $15\\text{ m/s}$?" }, answers: ["20"], hint: { fr: "$300 / 15$.", en: "$20$." }, solution: { fr: "$20\\text{ s}$.", en: "$20$." } },
                  { question: { fr: "Convertir $108\\text{ km}\\cdot\\text{h}^{-1}$ en $\\text{m}\\cdot\\text{s}^{-1}$.", en: "Convert $108\\text{ km/h}$ to $\\text{m/s}$." }, answers: ["30"], hint: { fr: "$108 / 3{,}6$.", en: "$30$." }, solution: { fr: "$30\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$30$." } },
                  { question: { fr: "Poids (en $\\text{N}$) sur la Lune ($g_L = 1{,}6\\text{ N}\\cdot\\text{kg}^{-1}$) d'un astronaute de $80\\text{ kg}$ ?", en: "Lunar weight ($g_L = 1.6$) of an $80\\text{ kg}$ astronaut?" }, answers: ["128"], hint: { fr: "$80 \\times 1{,}6$.", en: "$128$." }, solution: { fr: "$128\\text{ N}$.", en: "$128$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Convertir $54\\text{ km}\\cdot\\text{h}^{-1}$ en $\\text{m}\\cdot\\text{s}^{-1}$.", en: "Convert $54\\text{ km/h}$ to $\\text{m/s}$." }, answers: ["15"], hint: { fr: "$54 / 3{,}6$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } },
              { question: { fr: "Poids (en $\\text{N}$) d'une masse de $60\\text{ kg}$ ($g = 9{,}8\\text{ N}\\cdot\\text{kg}^{-1}$) ?", en: "Weight (N) of $60\\text{ kg}$ ($g=9.8$)?" }, answers: ["588"], hint: { fr: "$60 \\times 9{,}8$.", en: "$588$." }, solution: { fr: "$588$.", en: "$588$." } },
              { question: { fr: "Distance (en $\\text{m}$) parcourue à $20\\text{ m}\\cdot\\text{s}^{-1}$ en $40\\text{ s}$ ?", en: "Distance in $40\\text{ s}$ at $20\\text{ m/s}$?" }, answers: ["800"], hint: { fr: "$20 \\times 40$.", en: "$800$." }, solution: { fr: "$800$.", en: "$800$." } },
              { question: { fr: "Force de frottement (en $\\text{N}$) sur un chariot en mouvement rectiligne uniforme tiré par $45\\text{ N}$ ?", en: "Friction (N) on a cart moving at constant velocity pulled by $45\\text{ N}$?" }, answers: ["45"], hint: { fr: "Forces compensées.", en: "$45$." }, solution: { fr: "$45$.", en: "$45$." } },
              { question: { fr: "Vitesse (en $\\text{m}\\cdot\\text{s}^{-1}$) de $144\\text{ km}\\cdot\\text{h}^{-1}$ ?", en: "Speed ($\\text{m/s}$) of $144\\text{ km/h}$?" }, answers: ["40"], hint: { fr: "$144 / 3{,}6$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } }
            ]
          }
        ]
      },
      {
        id: "2nde-pc-ondes-elec",
        name: { fr: "Ondes, Optique & Électricité", en: "Waves, Optics & Electricity" },
        icon: "⚡",
        chapters: [
          {
            id: "2nde-pc-optique",
            title: { fr: "Lumière, indice optique et lois de Snell-Descartes", en: "Light, Refractive Index & Snell's Law" },
            subtitle: { fr: "Célérité $c$, indice $n = c/v$, réflexion $r = i_1$ et réfraction $n_1 \\sin i_1 = n_2 \\sin i_2$", en: "Speed $c$, index $n=c/v$, reflection & refraction" },
            diagram: "snell",
            sections: [
              {
                title: { fr: "1. Indice de réfraction et lois de Snell-Descartes", en: "1. Refractive Index & Snell-Descartes Laws" },
                content: {
                  fr: "**Indice optique d'un milieu transparent :**\nLa lumière se propage dans le vide à $c = 3{,}00 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$. Dans un milieu d'indice $n \\ge 1$, sa vitesse vaut $v = \\frac{c}{n}$.\n\n**Lois de Snell-Descartes au passage d'un dioptre :**\nLes angles sont toujours mesurés par rapport à la **normale** au dioptre :\n1. **Réflexion :** $r = i_1$.\n2. **Réfraction :** $n_1 \\sin(i_1) = n_2 \\sin(i_2)$.",
                  en: "**Refractive index:** $n = c / v$. **Snell-Descartes:** angles measured from the normal; reflection $r = i_1$, refraction $n_1 \\sin i_1 = n_2 \\sin i_2$."
                },
                tip: {
                  fr: "Attention : les angles $i_1$ et $i_2$ sont toujours mesurés par rapport à la **normale** (perpendiculaire à la surface), jamais par rapport à la surface du dioptre !",
                  en: "Always measure $i_1$ and $i_2$ from the **normal**, never from the interface surface!"
                },
                formula: "$$n = \\frac{c}{v} \\quad ; \\quad r = i_1 \\quad ; \\quad n_1 \\sin(i_1) = n_2 \\sin(i_2)$$",
                example: {
                  problem: { fr: "Un rayon passe de l'air ($n_1 = 1$) dans un milieu d'indice $n_2 = 1{,}5$ avec $i_1 = 30^\\circ$. Calculer $\\sin(i_2)$ (fraction).", en: "A ray enters a medium ($n_2 = 1.5$) from air ($n_1 = 1$) at $i_1 = 30^\\circ$. Compute $\\sin(i_2)$." },
                  steps: [
                    { title: { fr: "Écrire la loi de réfraction", en: "Write Snell's law" }, detail: { fr: "$n_1 \\sin(i_1) = n_2 \\sin(i_2) \\implies 1 \\times \\sin(30^\\circ) = 1{,}5 \\sin(i_2)$.", en: "$\\sin(30^\\circ) = 1.5 \\sin(i_2)$." } },
                    { title: { fr: "Calculer $\\sin(i_2)$", en: "Solve for $\\sin(i_2)$" }, detail: { fr: "Comme $\\sin(30^\\circ) = 0{,}5$, on obtient $\\sin(i_2) = \\frac{0{,}5}{1{,}5} = \\frac{1}{3} \\approx 0{,}333$ (soit $i_2 \\approx 19{,}5^\\circ$).", en: "$\\sin(i_2) = 0.5 / 1.5 = 1/3$." } }
                  ],
                  conclusion: { fr: "$\\sin(i_2) = \\frac{1}{3}$ (le rayon s'est bien rapproché de la normale).", en: "$\\sin(i_2) = 1/3$." }
                },
                exercises: [
                  { question: { fr: "Un rayon arrive sous $i_1 = 42^\\circ$ sur un miroir. Angle de réflexion $r$ (en degrés) ?", en: "Incident angle $42^\\circ$ on a mirror. Reflection angle $r$ (deg)?" }, answers: ["42"], hint: { fr: "$r = i_1$.", en: "$42$." }, solution: { fr: "$42^\\circ$.", en: "$42$." } },
                  { question: { fr: "Dans le verre ($n = 1{,}5$), vitesse de la lumière $v$ en $10^8\\text{ m}\\cdot\\text{s}^{-1}$ (donner le chiffre avant $10^8$) ?", en: "Light speed in glass ($n=1.5$) in units of $10^8\\text{ m/s}$?" }, answers: ["2"], hint: { fr: "$3 / 1{,}5$.", en: "$2$." }, solution: { fr: "$2 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$2$." } },
                  { question: { fr: "Indice $n$ d'un milieu où la lumière se propage à $v = 1{,}5 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Index $n$ if $v = 1.5 \\times 10^8\\text{ m/s}$?" }, answers: ["2"], hint: { fr: "$3 / 1{,}5$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Si $i_1 = 0^\\circ$ (incidence normale), que vaut l'angle de réfraction $i_2$ (en degrés) ?", en: "If $i_1 = 0^\\circ$, what is $i_2$?" }, answers: ["0"], hint: { fr: "$\\sin(0) = 0$.", en: "$0$." }, solution: { fr: "$0^\\circ$ (pas de déviation).", en: "$0$." } },
                  { question: { fr: "Si $n_1 = 1$, $i_1 = 30^\\circ$ ($\\sin 30^\\circ = 0{,}5$) et $n_2 = 2$, que vaut $\\sin(i_2)$ ?", en: "If $n_1=1, i_1=30^\\circ, n_2=2$, find $\\sin(i_2)$." }, answers: ["0.25", "1/4"], hint: { fr: "$0{,}5 / 2$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
                  { question: { fr: "Angle $i_1$ (en degrés) si le rayon incident fait $35^\\circ$ avec la **surface** du dioptre ?", en: "Angle $i_1$ from normal if ray makes $35^\\circ$ with surface?" }, answers: ["55"], hint: { fr: "$90 - 35$.", en: "$55$." }, solution: { fr: "$55^\\circ$.", en: "$55$." } },
                  { question: { fr: "Si $n_1 = 1{,}5$, $\\sin(i_1) = 0{,}4$ et $n_2 = 1$, que vaut $\\sin(i_2)$ ?", en: "If $n_1=1.5, \\sin i_1=0.4, n_2=1$, find $\\sin i_2$." }, answers: ["0.6", "3/5"], hint: { fr: "$1{,}5 \\times 0{,}4$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
                  { question: { fr: "Vitesse de la lumière dans le diamant ($n = 2{,}4$) en $10^8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Light speed in diamond ($n=2.4$) in $10^8\\text{ m/s}$?" }, answers: ["1.25", "5/4"], hint: { fr: "$3 / 2{,}4$.", en: "$1.25$." }, solution: { fr: "$1{,}25 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$1.25$." } },
                  { question: { fr: "Si $n_1 = 2$, $n_2 = 1$, que vaut $\\sin(i_{\\text{lim}})$ pour la réflexion totale ($i_2 = 90^\\circ$) ?", en: "Critical angle $\\sin(i_{\\text{lim}})$ from $n_1=2$ to $n_2=1$?" }, answers: ["0.5", "1/2"], hint: { fr: "$n_2 / n_1$.", en: "$0.5$." }, solution: { fr: "$0{,}5$ ($i_{\\text{lim}} = 30^\\circ$).", en: "$0.5$." } },
                  { question: { fr: "Dans l'eau ($n = 4/3$), $v$ en $10^8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Speed in water ($n=4/3$) in $10^8\\text{ m/s}$?" }, answers: ["2.25", "9/4"], hint: { fr: "$3 / (4/3) = 9/4$.", en: "$2.25$." }, solution: { fr: "$2{,}25$.", en: "$2.25$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Indice $n$ si $v = 2{,}0 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Index $n$ for $v = 2.0 \\times 10^8\\text{ m/s}$?" }, answers: ["1.5", "3/2"], hint: { fr: "$3 / 2$.", en: "$1.5$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
              { question: { fr: "Angle réfléchi $r$ si $i_1 = 28^\\circ$ ?", en: "Reflected angle if $i_1 = 28^\\circ$?" }, answers: ["28"], hint: { fr: "$r = i_1$.", en: "$28$." }, solution: { fr: "$28^\\circ$.", en: "$28$." } },
              { question: { fr: "Si $n_1 = 1$, $\\sin i_1 = 0{,}6$ et $n_2 = 1{,}2$, calculer $\\sin i_2$.", en: "Find $\\sin i_2$ if $n_1=1, \\sin i_1=0.6, n_2=1.2$." }, answers: ["0.5", "1/2"], hint: { fr: "$0{,}6 / 1{,}2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
              { question: { fr: "Angle $i_1$ par rapport à la normale si le rayon fait $20^\\circ$ avec le dioptre ?", en: "Incidence angle if ray is $20^\\circ$ from interface?" }, answers: ["70"], hint: { fr: "$90 - 20$.", en: "$70$." }, solution: { fr: "$70^\\circ$.", en: "$70$." } },
              { question: { fr: "Si $n_1 = 1{,}5$ et $n_2 = 1$, calculer $\\sin(i_{\\text{lim}})$ (fraction).", en: "Critical $\\sin(i_{\\text{lim}})$ from $1.5$ to $1$?" }, answers: ["2/3", "0.667"], hint: { fr: "$1 / 1{,}5 = 2/3$.", en: "$2/3$." }, solution: { fr: "$2/3$.", en: "$2/3$." } }
            ]
          },
          {
            id: "2nde-pc-elec",
            title: { fr: "Circuits électriques, loi d'Ohm et lois de Kirchhoff", en: "Electric Circuits, Ohm's & Kirchhoff's Laws" },
            subtitle: { fr: "Loi d'Ohm $U = RI$, loi des nœuds, loi des mailles et puissance $P = UI$", en: "Ohm's law, node rule, loop rule & power $P = UI$" },
            diagram: "circuit-ohm",
            sections: [
              {
                title: { fr: "1. Loi d'Ohm, loi des nœuds et loi des mailles", en: "1. Ohm's Law, Node Rule & Loop Rule" },
                content: {
                  fr: "**Les 3 lois fondamentales des circuits :**\n1. **Loi d'Ohm :** Aux bornes d'un conducteur ohmique de résistance $R$ (en $\\Omega$) en convention récepteur : $U = R \\cdot I$.\n2. **Loi des nœuds :** La somme des intensités qui arrivent à un nœud est égale à la somme des intensités qui en repartent ($\\sum I_{\\text{entrants}} = \\sum I_{\\text{sortants}}$).\n3. **Loi des mailles :** La somme algébrique des tensions le long d'une boucle fermée est nulle (ex. en série : $E = U_1 + U_2$).",
                  en: "**Three circuit pillars:** Ohm's law $U = RI$, Kirchhoff's current law ($\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$), and Kirchhoff's voltage law ($\\sum U = 0$ around any loop)."
                },
                tip: {
                  fr: "Un ampèremètre se branche toujours en **série** ; un voltmètre se branche toujours en **dérivation** (parallèle) !",
                  en: "Ammeters connect in **series**; voltmeters connect in **parallel**!"
                },
                formula: "$$U = R \\cdot I \\quad ; \\quad \\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\quad ; \\quad \\sum U_{\\text{maille}} = 0$$",
                example: {
                  problem: { fr: "Un générateur de $E = 12\\text{ V}$ alimente deux résistances en série $R_1 = 100\\,\\Omega$ et $R_2 = 200\\,\\Omega$. Calculer $I$ (en $\\text{mA}$) et $U_1$ (en $\\text{V}$).", en: "A $12\\text{ V}$ source feeds $R_1 = 100\\,\\Omega$ and $R_2 = 200\\,\\Omega$ in series. Find $I$ (mA) and $U_1$ (V)." },
                  steps: [
                    { title: { fr: "Résistance équivalente en série", en: "Equivalent series resistance" }, detail: { fr: "$R_{\\text{éq}} = R_1 + R_2 = 300\\,\\Omega$.", en: "$R_{\\text{eq}} = 300\\,\\Omega$." } },
                    { title: { fr: "Calculer l'intensité $I$", en: "Compute current $I$" }, detail: { fr: "$I = \\frac{E}{R_{\\text{éq}}} = \\frac{12}{300} = 0{,}04\\text{ A} = 40\\text{ mA}$.", en: "$I = 0.04\\text{ A} = 40\\text{ mA}$." } },
                    { title: { fr: "Calculer $U_1 = R_1 I$", en: "Compute $U_1$" }, detail: { fr: "$U_1 = 100 \\times 0{,}04 = 4\\text{ V}$ (et $U_2 = 8\\text{ V}$, bien $4 + 8 = 12\\text{ V}$).", en: "$U_1 = 4\\text{ V}$." } }
                  ],
                  conclusion: { fr: "$I = 40\\text{ mA}$ et $U_1 = 4\\text{ V}$.", en: "$I = 40\\text{ mA}$ and $U_1 = 4\\text{ V}$." }
                },
                exercises: [
                  { question: { fr: "Tension $U$ (en $\\text{V}$) aux bornes de $R = 50\\,\\Omega$ traversée par $I = 0{,}2\\text{ A}$ ?", en: "Voltage $U$ across $50\\,\\Omega$ carrying $0.2\\text{ A}$?" }, answers: ["10"], hint: { fr: "$U = 50 \\times 0{,}2$.", en: "$10$." }, solution: { fr: "$10\\text{ V}$.", en: "$10$." } },
                  { question: { fr: "Intensité $I$ (en $\\text{A}$) pour $U = 12\\text{ V}$ et $R = 4\\,\\Omega$ ?", en: "Current $I$ (A) for $12\\text{ V}$ across $4\\,\\Omega$?" }, answers: ["3"], hint: { fr: "$12 / 4$.", en: "$3$." }, solution: { fr: "$3\\text{ A}$.", en: "$3$." } },
                  { question: { fr: "Résistance $R$ (en $\\Omega$) si $U = 9\\text{ V}$ et $I = 0{,}3\\text{ A}$ ?", en: "Resistance $R$ ($\\Omega$) for $9\\text{ V}, 0.3\\text{ A}$?" }, answers: ["30"], hint: { fr: "$9 / 0{,}3$.", en: "$30$." }, solution: { fr: "$30\\,\\Omega$.", en: "$30$." } },
                  { question: { fr: "À un nœud entrent $I_1 = 3\\text{ A}$ et $I_2 = 2\\text{ A}$, et repart une branche $I_3$. Valeur de $I_3$ (en $\\text{A}$) ?", en: "$3\\text{ A}$ and $2\\text{ A}$ enter a node; $I_3$ leaves. Find $I_3$." }, answers: ["5"], hint: { fr: "$3 + 2$.", en: "$5$." }, solution: { fr: "$5\\text{ A}$.", en: "$5$." } },
                  { question: { fr: "Dans une maille avec générateur $E = 15\\text{ V}$ et deux dipôles en série ($U_1 = 6\\text{ V}$), valeur de $U_2$ (en $\\text{V}$) ?", en: "Loop with $E=15\\text{ V}, U_1=6\\text{ V}$. Find $U_2$." }, answers: ["9"], hint: { fr: "$15 - 6$.", en: "$9$." }, solution: { fr: "$9\\text{ V}$.", en: "$9$." } },
                  { question: { fr: "Puissance $P = U I$ (en $\\text{W}$) d'une lampe sous $12\\text{ V}$ parcourue par $0{,}5\\text{ A}$ ?", en: "Power (W) at $12\\text{ V}$ and $0.5\\text{ A}$?" }, answers: ["6"], hint: { fr: "$12 \\times 0{,}5$.", en: "$6$." }, solution: { fr: "$6\\text{ W}$.", en: "$6$." } },
                  { question: { fr: "Résistance équivalente (en $\\Omega$) de $R_1 = 40\\,\\Omega$ et $R_2 = 60\\,\\Omega$ en série ?", en: "Series equivalent of $40\\,\\Omega$ and $60\\,\\Omega$?" }, answers: ["100"], hint: { fr: "$40 + 60$.", en: "$100$." }, solution: { fr: "$100\\,\\Omega$.", en: "$100$." } },
                  { question: { fr: "Intensité $I$ (en $\\text{A}$) pour $E = 24\\text{ V}$ sur $R_1 = 4\\,\\Omega$ et $R_2 = 8\\,\\Omega$ en série ?", en: "Current (A) for $24\\text{ V}$ across $4\\,\\Omega$ and $8\\,\\Omega$ in series?" }, answers: ["2"], hint: { fr: "$24 / 12$.", en: "$2$." }, solution: { fr: "$2\\text{ A}$.", en: "$2$." } },
                  { question: { fr: "Convertir $250\\text{ mA}$ en $\\text{A}$.", en: "Convert $250\\text{ mA}$ to $\\text{A}$." }, answers: ["0.25", "1/4"], hint: { fr: "Diviser par $1000$.", en: "$0.25$." }, solution: { fr: "$0{,}25\\text{ A}$.", en: "$0.25$." } },
                  { question: { fr: "Puissance dissipée par effet Joule $P = R I^2$ (en $\\text{W}$) pour $R = 10\\,\\Omega$ et $I = 2\\text{ A}$ ?", en: "Joule power $R I^2$ (W) for $10\\,\\Omega, 2\\text{ A}$?" }, answers: ["40"], hint: { fr: "$10 \\times 2^2$.", en: "$40$." }, solution: { fr: "$40\\text{ W}$.", en: "$40$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Tension $U$ (en $\\text{V}$) pour $R = 25\\,\\Omega$ et $I = 0{,}4\\text{ A}$ ?", en: "Voltage for $25\\,\\Omega, 0.4\\text{ A}$?" }, answers: ["10"], hint: { fr: "$25 \\times 0{,}4$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
              { question: { fr: "À un nœud entrent $8\\text{ A}$ et sortent $3\\text{ A}$ et $I_2$. Valeur de $I_2$ (en $\\text{A}$) ?", en: "$8\\text{ A}$ enters; $3\\text{ A}$ and $I_2$ leave. Find $I_2$." }, answers: ["5"], hint: { fr: "$8 - 3$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Dans une maille $E = 9\\text{ V}$, $U_1 = 2{,}5\\text{ V}$, $U_2 = 3{,}5\\text{ V}$. Valeur de $U_3$ (en $\\text{V}$) ?", en: "Loop $9\\text{ V} = 2.5 + 3.5 + U_3$. Find $U_3$." }, answers: ["3"], hint: { fr: "$9 - 6$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Résistance $R$ (en $\\Omega$) si $U = 18\\text{ V}$ et $I = 0{,}6\\text{ A}$ ?", en: "Resistance for $18\\text{ V}, 0.6\\text{ A}$?" }, answers: ["30"], hint: { fr: "$18 / 0{,}6$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
              { question: { fr: "Puissance (en $\\text{W}$) si $U = 20\\text{ V}$ et $I = 1{,}5\\text{ A}$ ?", en: "Power for $20\\text{ V}, 1.5\\text{ A}$?" }, answers: ["30"], hint: { fr: "$20 \\times 1{,}5$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // PREMIÈRE SPÉ PHYSIQUE-CHIMIE (5 chapitres)
  // =========================================================================
  {
    id: "premiere",
    cycle: "lycee",
    name: { fr: "Première — Spécialité Physique-Chimie", en: "11th Grade (1ère) — Physics & Chemistry" },
    shortName: { fr: "1ère", en: "1ère" },
    themes: [
      {
        id: "1ere-pc-chimie",
        name: { fr: "Chimie : Mole, Avancement & Oxydoréduction", en: "Chemistry: Mole, Stoichiometry & Redox" },
        icon: "⚗",
        chapters: [
          {
            id: "1ere-pc-mole",
            title: { fr: "Quantité de matière, mole et tableau d'avancement", en: "Amount of Substance, Mole & Reaction Progress" },
            subtitle: { fr: "$n = m/M = C \\cdot V = V/V_m$, avancement $x_{\\max}$ et réactif limitant", en: "$n = m/M = CV$, limiting reactant & $x_{\\max}$" },
            diagram: "avancement",
            sections: [
              {
                title: { fr: "1. Quantité de matière et avancement maximal $x_{\\max}$", en: "1. Amount of Substance & Maximum Progress $x_{\\max}$" },
                content: {
                  fr: "**Les 3 formules vitales de la quantité de matière $n$ (en $\\text{mol}$) :**\n- Pour un solide/liquide : $n = \\frac{m}{M}$ ($M$ masse molaire en $\\text{g}\\cdot\\text{mol}^{-1}$).\n- Pour un soluté en solution : $n = C \\cdot V$ ($C$ en $\\text{mol}\\cdot\\text{L}^{-1}$, $V$ en $\\text{L}$).\n- Pour un gaz : $n = \\frac{V_{\\text{gaz}}}{V_m}$ (souvent $V_m = 24\\text{ L}\\cdot\\text{mol}^{-1}$ à $20^\\circ\\text{C}$).\n\n**Tableau d'avancement pour $a\\,\\text{A} + b\\,\\text{B} \\to c\\,\\text{C}$ :**\nÀ l'état final, le réactif limitant s'annule en premier, donc :\n$$x_{\\max} = \\min\\left(\\frac{n_0(\\text{A})}{a} \\; ; \\; \\frac{n_0(\\text{B})}{b}\\right).$$",
                  en: "**Moles:** $n = m/M = C V = V_{\\text{gas}}/V_m$. **Limiting reactant:** $x_{\\max} = \\min(n_0(A)/a, n_0(B)/b)$."
                },
                tip: {
                  fr: "N'oublie JAMAIS de diviser $n_0$ par le **coefficient stœchiométrique** pour trouver le réactif limitant !",
                  en: "Always divide initial moles by each stoichiometric coefficient to identify the limiting reactant!"
                },
                formula: "$$n = \\frac{m}{M} = C \\cdot V \\quad ; \\quad x_{\\max} = \\min\\left(\\frac{n_0(\\text{A})}{a}, \\frac{n_0(\\text{B})}{b}\\right)$$",
                example: {
                  problem: { fr: "Soit la réaction $2\\,\\text{H}_2 + \\text{O}_2 \\to 2\\,\\text{H}_2\\text{O}$ avec $n_0(\\text{H}_2) = 6\\text{ mol}$ et $n_0(\\text{O}_2) = 2\\text{ mol}$. Trouver $x_{\\max}$ et la quantité d'eau formée.", en: "For $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$ with $6\\text{ mol H}_2$ and $2\\text{ mol O}_2$, find $x_{\\max}$ and moles of $\\text{H}_2\\text{O}$." },
                  steps: [
                    { title: { fr: "Comparer les rapports $n_0 / \\text{coeff}$", en: "Compare $n_0 / \\text{coeff}$" }, detail: { fr: "$\\frac{n_0(\\text{H}_2)}{2} = \\frac{6}{2} = 3\\text{ mol}$ et $\\frac{n_0(\\text{O}_2)}{1} = \\frac{2}{1} = 2\\text{ mol}$.", en: "$6/2 = 3$ vs $2/1 = 2$." } },
                    { title: { fr: "Identifier le limitant et $x_{\\max}$", en: "Find limiting reactant and $x_{\\max}$" }, detail: { fr: "$\\text{O}_2$ est limitant et $x_{\\max} = 2\\text{ mol}$.", en: "$\\text{O}_2$ is limiting, $x_{\\max} = 2\\text{ mol}$." } },
                    { title: { fr: "Quantité d'eau formée", en: "Water formed" }, detail: { fr: "$n_f(\\text{H}_2\\text{O}) = 2 x_{\\max} = 4\\text{ mol}$ (et il reste $6 - 2\\times 2 = 2\\text{ mol}$ de $\\text{H}_2$).", en: "$n_f(\\text{H}_2\\text{O}) = 4\\text{ mol}$." } }
                  ],
                  conclusion: { fr: "$x_{\\max} = 2\\text{ mol}$ et $n_f(\\text{H}_2\\text{O}) = 4\\text{ mol}$.", en: "$x_{\\max} = 2\\text{ mol}$, $4\\text{ mol}$ water formed." }
                },
                exercises: [
                  { question: { fr: "Masse molaire $M(\\text{H}_2\\text{O})$ (en $\\text{g}\\cdot\\text{mol}^{-1}$) avec $M(\\text{H})=1$ et $M(\\text{O})=16$ ?", en: "Molar mass of $\\text{H}_2\\text{O}$?" }, answers: ["18"], hint: { fr: "$2 \\times 1 + 16$.", en: "$18$." }, solution: { fr: "$18\\text{ g}\\cdot\\text{mol}^{-1}$.", en: "$18$." } },
                  { question: { fr: "Quantité de matière $n$ (en $\\text{mol}$) dans $36\\text{ g}$ d'eau ($M = 18\\text{ g}\\cdot\\text{mol}^{-1}$) ?", en: "Moles in $36\\text{ g}$ of water ($M=18$)?" }, answers: ["2"], hint: { fr: "$36 / 18$.", en: "$2$." }, solution: { fr: "$2\\text{ mol}$.", en: "$2$." } },
                  { question: { fr: "Quantité $n$ (en $\\text{mol}$) dans $V = 0{,}5\\text{ L}$ d'une solution à $C = 0{,}4\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "Moles in $0.5\\text{ L}$ of $0.4\\text{ mol/L}$ solution?" }, answers: ["0.2", "1/5"], hint: { fr: "$0{,}4 \\times 0{,}5$.", en: "$0.2$." }, solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2$." } },
                  { question: { fr: "Masse molaire $M(\\text{CO}_2)$ avec $M(\\text{C})=12, M(\\text{O})=16$ ?", en: "Molar mass of $\\text{CO}_2$?" }, answers: ["44"], hint: { fr: "$12 + 2 \\times 16$.", en: "$44$." }, solution: { fr: "$44\\text{ g}\\cdot\\text{mol}^{-1}$.", en: "$44$." } },
                  { question: { fr: "Pour $\\text{A} + 2\\,\\text{B} \\to \\text{C}$ avec $n_0(\\text{A})=3$ et $n_0(\\text{B})=4$, calculer $x_{\\max}$ (en $\\text{mol}$).", en: "For $A + 2B \\to C$ with $n_0(A)=3, n_0(B)=4$, find $x_{\\max}$." }, answers: ["2"], hint: { fr: "$\\min(3/1, 4/2) = 2$.", en: "$2$." }, solution: { fr: "$2\\text{ mol}$.", en: "$2$." } },
                  { question: { fr: "Dans l'exercice précédent ($x_{\\max} = 2$), combien de moles de $\\text{A}$ restent à l'état final ?", en: "In the previous reaction, remaining moles of $A$?" }, answers: ["1"], hint: { fr: "$3 - 2$.", en: "$1$." }, solution: { fr: "$1\\text{ mol}$.", en: "$1$." } },
                  { question: { fr: "Concentration $C$ (en $\\text{mol}\\cdot\\text{L}^{-1}$) si $n = 0{,}1\\text{ mol}$ dans $V = 200\\text{ mL}$ ?", en: "Molarity $C$ for $0.1\\text{ mol}$ in $200\\text{ mL}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$0{,}1 / 0{,}2$.", en: "$0.5$." }, solution: { fr: "$0{,}5\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.5$." } },
                  { question: { fr: "Volume de gaz (en $\\text{L}$) pour $n = 0{,}5\\text{ mol}$ avec $V_m = 24\\text{ L}\\cdot\\text{mol}^{-1}$ ?", en: "Gas volume (L) for $0.5\\text{ mol}$ ($V_m = 24$)?" }, answers: ["12"], hint: { fr: "$0{,}5 \\times 24$.", en: "$12$." }, solution: { fr: "$12\\text{ L}$.", en: "$12$." } },
                  { question: { fr: "Masse (en $\\text{g}$) de $0{,}25\\text{ mol}$ de $\\text{CH}_4$ ($M = 16\\text{ g}\\cdot\\text{mol}^{-1}$) ?", en: "Mass (g) of $0.25\\text{ mol CH}_4$ ($M=16$)?" }, answers: ["4"], hint: { fr: "$0{,}25 \\times 16$.", en: "$4$." }, solution: { fr: "$4\\text{ g}$.", en: "$4$." } },
                  { question: { fr: "Pour $2\\,\\text{A} + 3\\,\\text{B} \\to 4\\,\\text{C}$ avec $n_0(\\text{A})=10$ et $n_0(\\text{B})=9$, calculer $x_{\\max}$.", en: "For $2A+3B\\to 4C$ with $n_0(A)=10, n_0(B)=9$, find $x_{\\max}$." }, answers: ["3"], hint: { fr: "$\\min(10/2, 9/3) = 3$.", en: "$3$." }, solution: { fr: "$3\\text{ mol}$.", en: "$3$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Quantité $n$ (en $\\text{mol}$) dans $88\\text{ g}$ de $\\text{CO}_2$ ($M = 44$) ?", en: "Moles in $88\\text{ g CO}_2$ ($M=44$)?" }, answers: ["2"], hint: { fr: "$88 / 44$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Concentration $C$ (en $\\text{mol}\\cdot\\text{L}^{-1}$) de $0{,}3\\text{ mol}$ dans $500\\text{ mL}$ ?", en: "Molarity of $0.3\\text{ mol}$ in $500\\text{ mL}$?" }, answers: ["0.6", "3/5"], hint: { fr: "$0{,}3 / 0{,}5$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
              { question: { fr: "Pour $2\\,\\text{A} + \\text{B} \\to 3\\,\\text{C}$ avec $n_0(\\text{A})=5, n_0(\\text{B})=4$, calculer $x_{\\max}$.", en: "Find $x_{\\max}$ for $2A+B\\to 3C$, $n_0(A)=5, n_0(B)=4$." }, answers: ["2.5", "5/2"], hint: { fr: "$\\min(5/2, 4/1)$.", en: "$2.5$." }, solution: { fr: "$2{,}5$.", en: "$2.5$." } },
              { question: { fr: "Quantité de produit $\\text{C}$ formée dans la question précédente ?", en: "Moles of $C$ formed above?" }, answers: ["7.5", "15/2"], hint: { fr: "$3 \\times 2{,}5$.", en: "$7.5$." }, solution: { fr: "$7{,}5$.", en: "$7.5$." } },
              { question: { fr: "Quantité $n$ (en $\\text{mol}$) de $6\\text{ L}$ de gaz ($V_m = 24\\text{ L}\\cdot\\text{mol}^{-1}$) ?", en: "Moles of $6\\text{ L}$ gas ($V_m = 24$)?" }, answers: ["0.25", "1/4"], hint: { fr: "$6 / 24$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } }
            ]
          },
          {
            id: "1ere-pc-redox",
            title: { fr: "Oxydoréduction et titrages colorimétriques", en: "Redox Reactions & Colorimetric Titrations" },
            subtitle: { fr: "Couples $\\text{Ox}/\\text{Red}$, demi-équations électroniques et relation à l'équivalence", en: "Redox couples, half-equations & equivalence relation" },
            diagram: "titrage",
            sections: [
              {
                title: { fr: "1. Couples Ox/Red et dosage par titrage", en: "1. Redox Couples & Titration Equivalence" },
                content: {
                  fr: "**Définitions clés (mnémotechnique : *Oxydant Gagne*) :**\n- Un **oxydant** $\\text{Ox}$ est une espèce capable de **capter** un ou plusieurs électrons : $\\text{Ox} + n\\,e^- = \\text{Red}$.\n- Une **oxydation** est une **perte** d'électrons ; une **réduction** est un **gain** d'électrons.\n\n**Principe du titrage direct :**\nOn fait réagir une espèce titrée ($C_1, V_1$) avec un réactif titrant ($C_2$, versé à la burette). À l'**équivalence** ($V = V_E$), les deux réactifs ont été introduits dans les proportions stœchiométriques de $a\\,\\text{A} + b\\,\\text{B} \\to \\text{produits}$ :\n$$\\frac{C_1 V_1}{a} = \\frac{C_2 V_E}{b}.$$",
                  en: "**Redox:** Oxidant gains electrons ($\\text{Ox} + n e^- = \\text{Red}$). **Titration equivalence:** $\\frac{C_1 V_1}{a} = \\frac{C_2 V_E}{b}$."
                },
                tip: {
                  fr: "Les électrons ne doivent JAMAIS apparaître dans l'équation bilan finale : multiplie les demi-équations pour que le nombre d'électrons échangés soit identique !",
                  en: "Electrons must always cancel completely in the final balanced redox equation!"
                },
                formula: "$$\\text{Ox}_1 + n_1 e^- = \\text{Red}_1 \\quad ; \\quad \\frac{C_1 V_1}{a} = \\frac{C_2 V_E}{b}$$",
                example: {
                  problem: { fr: "On titre $V_1 = 20\\text{ mL}$ d'ions $\\text{Fe}^{2+}$ par une solution de permanganate $\\text{MnO}_4^-$ à $C_2 = 0{,}02\\text{ mol}\\cdot\\text{L}^{-1}$ ($5\\,\\text{Fe}^{2+} + \\text{MnO}_4^- + 8\\,\\text{H}^+ \\to 5\\,\\text{Fe}^{3+} + \\text{Mn}^{2+} + 4\\,\\text{H}_2\\text{O}$). L'équivalence est atteinte à $V_E = 10\\text{ mL}$. Calculer $C_1$.", en: "Titrate $20\\text{ mL}$ of $\\text{Fe}^{2+}$ with $0.02\\text{ mol/L}$ $\\text{MnO}_4^-$ ($5:1$ ratio); $V_E = 10\\text{ mL}$. Find $C_1$." },
                  steps: [
                    { title: { fr: "Écrire la relation à l'équivalence", en: "Write equivalence relation" }, detail: { fr: "$\\frac{n(\\text{Fe}^{2+})}{5} = \\frac{n_E(\\text{MnO}_4^-)}{1} \\implies C_1 V_1 = 5 C_2 V_E$.", en: "$C_1 V_1 = 5 C_2 V_E$." } },
                    { title: { fr: "Calculer $C_1$", en: "Compute $C_1$" }, detail: { fr: "$C_1 = \\frac{5 \\times 0{,}02 \\times 10}{20} = 0{,}05\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$C_1 = 0.05\\text{ mol/L}$." } }
                  ],
                  conclusion: { fr: "$C_1 = 0{,}05\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$C_1 = 0.05\\text{ mol/L}$." }
                },
                exercises: [
                  { question: { fr: "Nombre d'électrons $n$ dans $\\text{Cu}^{2+} + n\\,e^- = \\text{Cu}$ ?", en: "Electrons $n$ in $\\text{Cu}^{2+} + n e^- = \\text{Cu}$?" }, answers: ["2"], hint: { fr: "Conservation de la charge.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Nombre d'électrons $n$ dans $\\text{Al}^{3+} + n\\,e^- = \\text{Al}$ ?", en: "Electrons $n$ in $\\text{Al}^{3+} + n e^- = \\text{Al}$?" }, answers: ["3"], hint: { fr: "$3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                  { question: { fr: "Nombre d'électrons échangés dans $\\text{I}_2 + n\\,e^- = 2\\,\\text{I}^-$ ?", en: "Electrons in $\\text{I}_2 + n e^- = 2\\text{I}^-$?" }, answers: ["2"], hint: { fr: "Charge à droite = $-2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Titrage $1:1$ : $V_1 = 10\\text{ mL}$, $C_2 = 0{,}1\\text{ mol}\\cdot\\text{L}^{-1}$, $V_E = 15\\text{ mL}$. Calculer $C_1$.", en: "$1:1$ titration: $V_1=10, C_2=0.1, V_E=15$. Find $C_1$." }, answers: ["0.15"], hint: { fr: "$0{,}1 \\times 15 / 10$.", en: "$0.15$." }, solution: { fr: "$0{,}15\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.15$." } },
                  { question: { fr: "Titrage $1:2$ ($\\text{I}_2 + 2\\,\\text{S}_2\\text{O}_3^{2-}$) : $V_1 = 20\\text{ mL}$ de $\\text{I}_2$, $C_2 = 0{,}2$, $V_E = 10\\text{ mL}$. Calculer $C_1$.", en: "Titration $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-}$: $V_1=20, C_2=0.2, V_E=10$. Find $C_1$." }, answers: ["0.05"], hint: { fr: "$C_1 V_1 = C_2 V_E / 2$.", en: "$0.05$." }, solution: { fr: "$0{,}05\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.05$." } },
                  { question: { fr: "Nombre d'ions $\\text{H}^+$ nécessaires pour équilibrer $\\text{MnO}_4^- + ?\\,\\text{H}^+ + 5\\,e^- = \\text{Mn}^{2+} + 4\\,\\text{H}_2\\text{O}$ ?", en: "Number of $\\text{H}^+$ in $\\text{MnO}_4^- / \\text{Mn}^{2+}$ half-equation?" }, answers: ["8"], hint: { fr: "$4 \\times 2 = 8$ atomes H.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
                  { question: { fr: "Titrage $1:1$ : $C_1 = 0{,}2$, $V_1 = 25\\text{ mL}$, $C_2 = 0{,}5$. Calculer $V_E$ (en $\\text{mL}$).", en: "$1:1$ titration: $C_1=0.2, V_1=25, C_2=0.5$. Find $V_E$." }, answers: ["10"], hint: { fr: "$0{,}2 \\times 25 / 0{,}5$.", en: "$10$." }, solution: { fr: "$10\\text{ mL}$.", en: "$10$." } },
                  { question: { fr: "Nombre d'électrons dans $\\text{Cr}_2\\text{O}_7^{2-} + 14\\,\\text{H}^+ + n\\,e^- = 2\\,\\text{Cr}^{3+} + 7\\,\\text{H}_2\\text{O}$ ?", en: "Electrons $n$ in $\\text{Cr}_2\\text{O}_7^{2-} / \\text{Cr}^{3+}$?" }, answers: ["6"], hint: { fr: "$-2 + 14 - n = +6 \\implies n = 6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
                  { question: { fr: "Dans $2\\,\\text{Ag}^+ + \\text{Cu} \\to 2\\,\\text{Ag} + \\text{Cu}^{2+}$, combien d'électrons sont échangés ?", en: "Electrons transferred in $2\\text{Ag}^+ + \\text{Cu} \\to 2\\text{Ag} + \\text{Cu}^{2+}$?" }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Titrage $5:1$ : $V_1 = 10\\text{ mL}$, $C_2 = 0{,}01$, $V_E = 12\\text{ mL}$ ($C_1 V_1 = 5 C_2 V_E$). Calculer $C_1$.", en: "$5:1$ titration: $V_1=10, C_2=0.01, V_E=12$. Find $C_1$." }, answers: ["0.06"], hint: { fr: "$5 \\times 0{,}01 \\times 12 / 10$.", en: "$0.06$." }, solution: { fr: "$0{,}06\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.06$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Nombre d'électrons $n$ dans $\\text{Fe}^{3+} + n\\,e^- = \\text{Fe}^{2+}$ ?", en: "Electrons in $\\text{Fe}^{3+}/\\text{Fe}^{2+}$?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
              { question: { fr: "Titrage $1:1$ : $V_1 = 20\\text{ mL}$, $C_2 = 0{,}05$, $V_E = 16\\text{ mL}$. Calculer $C_1$.", en: "$1:1$ titration: $V_1=20, C_2=0.05, V_E=16$. Find $C_1$." }, answers: ["0.04"], hint: { fr: "$0{,}05 \\times 16 / 20$.", en: "$0.04$." }, solution: { fr: "$0{,}04$.", en: "$0.04$." } },
              { question: { fr: "Titrage $1:2$ ($C_1 V_1 = C_2 V_E / 2$) : $V_1 = 10$, $C_2 = 0{,}1$, $V_E = 18$. Calculer $C_1$.", en: "$1:2$ titration: $V_1=10, C_2=0.1, V_E=18$. Find $C_1$." }, answers: ["0.09"], hint: { fr: "$0{,}1 \\times 18 / 20$.", en: "$0.09$." }, solution: { fr: "$0{,}09$.", en: "$0.09$." } },
              { question: { fr: "Nombre de molécules $\\text{H}_2\\text{O}$ pour équilibrer $\\text{O}_2 + 4\\,\\text{H}^+ + 4\\,e^- = ?\\,\\text{H}_2\\text{O}$ ?", en: "Water molecules in $\\text{O}_2 + 4\\text{H}^+ + 4e^- = ?\\text{H}_2\\text{O}$?" }, answers: ["2"], hint: { fr: "$2$ atomes O.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Volume $V_E$ (en $\\text{mL}$) pour un titrage $1:1$ avec $C_1 = 0{,}1$, $V_1 = 30\\text{ mL}$, $C_2 = 0{,}2$ ?", en: "Find $V_E$ ($1:1$): $C_1=0.1, V_1=30, C_2=0.2$." }, answers: ["15"], hint: { fr: "$0{,}1 \\times 30 / 0{,}2$.", en: "$15$." }, solution: { fr: "$15$.", en: "$15$." } }
            ]
          }
        ]
      },
      {
        id: "1ere-pc-meca-ondes",
        name: { fr: "Énergie Mécanique, Ondes & Optique", en: "Mechanical Energy, Waves & Optics" },
        icon: "🌊",
        chapters: [
          {
            id: "1ere-pc-energie",
            title: { fr: "Travail d'une force et conservation de l'énergie mécanique", en: "Work & Conservation of Mechanical Energy" },
            subtitle: { fr: "$W_{AB}(\\vec{F}) = \\vec{F}\\cdot\\overrightarrow{AB}$, $E_c = \\frac{1}{2}mv^2$, $E_{pp} = mgz$ et $E_m$", en: "Work, kinetic & potential energy, conservation" },
            diagram: "energie-meca",
            sections: [
              {
                title: { fr: "1. Travail, théorème de l'énergie cinétique et conservation de $E_m$", en: "1. Work, Work-Energy Theorem & Conservation of $E_m$" },
                content: {
                  fr: "**Travail d'une force constante :** $W_{AB}(\\vec{F}) = F \\cdot AB \\cdot \\cos(\\alpha)$ (en joules $\\text{J}$). Le travail du poids vaut $W_{AB}(\\vec{P}) = m g (z_A - z_B)$.\n\n**Énergies et conservation :**\n- **Énergie cinétique :** $E_c = \\frac{1}{2} m v^2$ · **Énergie potentielle de pesanteur :** $E_{pp} = m g z$.\n- **Énergie mécanique :** $E_m = E_c + E_{pp}$. En absence de frottements ($W(\\vec{f}) = 0$), **$E_m$ se conserve** : $\\Delta E_m = 0$ ! Sinon, $\\Delta E_m = W_{AB}(\\vec{f}) < 0$.",
                  en: "**Work:** $W = F \\cdot AB \\cos\\alpha$. **Mechanical energy:** $E_m = \\frac{1}{2}mv^2 + mgz$. Without friction, $\\Delta E_m = 0$."
                },
                tip: {
                  fr: "Une force perpendiculaire au déplacement ($\\alpha = 90^\\circ$, comme la réaction normale $\\vec{R}_N$ sans frottements) a un travail **nul** : $W(\\vec{R}_N) = 0$ !",
                  en: "Any force perpendicular to motion ($\\alpha = 90^\\circ$, like normal force) does zero work!"
                },
                formula: "$$E_c = \\frac{1}{2} m v^2 \\quad ; \\quad E_{pp} = m g z \\quad ; \\quad \\Delta E_m = W_{AB}(\\vec{F}_{\\text{nc}})$$",
                example: {
                  problem: { fr: "Une bille de masse $m = 2\\text{ kg}$ est lâchée sans vitesse initiale d'une hauteur $h = 5\\text{ m}$ sans frottements ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). Calculer sa vitesse $v$ au sol ($z = 0$).", en: "A $2\\text{ kg}$ ball falls from $h = 5\\text{ m}$ from rest ($g = 10$, no friction). Find speed $v$ at the ground." },
                  steps: [
                    { title: { fr: "Appliquer la conservation de $E_m$", en: "Apply conservation of $E_m$" }, detail: { fr: "Sans frottements, $E_m(A) = E_m(B) \\implies 0 + m g h = \\frac{1}{2} m v^2 + 0$.", en: "$mgh = \\frac{1}{2}mv^2$." } },
                    { title: { fr: "Simplifier par $m$ et isoler $v$", en: "Cancel $m$ and solve for $v$" }, detail: { fr: "$v = \\sqrt{2 g h} = \\sqrt{2 \\times 10 \\times 5} = \\sqrt{100} = 10\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$v = \\sqrt{100} = 10\\text{ m/s}$." } }
                  ],
                  conclusion: { fr: "$v = 10\\text{ m}\\cdot\\text{s}^{-1}$ (indépendant de la masse !).", en: "$v = 10\\text{ m/s}$ (mass-independent!)." }
                },
                exercises: [
                  { question: { fr: "Énergie cinétique $E_c$ (en $\\text{J}$) pour $m = 4\\text{ kg}$ et $v = 5\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Kinetic energy (J) for $4\\text{ kg}$ at $5\\text{ m/s}$?" }, answers: ["50"], hint: { fr: "$\\frac{1}{2} \\times 4 \\times 25$.", en: "$50$." }, solution: { fr: "$50\\text{ J}$.", en: "$50$." } },
                  { question: { fr: "Énergie potentielle $E_{pp}$ (en $\\text{J}$) pour $m = 3\\text{ kg}$, $g = 10$, $z = 4\\text{ m}$ ?", en: "Potential energy (J) for $3\\text{ kg}, g=10, z=4\\text{ m}$?" }, answers: ["120"], hint: { fr: "$3 \\times 10 \\times 4$.", en: "$120$." }, solution: { fr: "$120\\text{ J}$.", en: "$120$." } },
                  { question: { fr: "Travail $W$ (en $\\text{J}$) d'une force horizontale $F = 20\\text{ N}$ sur $AB = 6\\text{ m}$ ($\\alpha = 0^\\circ$) ?", en: "Work (J) of $20\\text{ N}$ over $6\\text{ m}$ ($\\alpha=0$)?" }, answers: ["120"], hint: { fr: "$20 \\times 6 \\times 1$.", en: "$120$." }, solution: { fr: "$120\\text{ J}$.", en: "$120$." } },
                  { question: { fr: "Travail d'une force perpendiculaire au déplacement ($\\alpha = 90^\\circ$) ?", en: "Work of a perpendicular force?" }, answers: ["0"], hint: { fr: "$\\cos(90^\\circ) = 0$.", en: "$0$." }, solution: { fr: "$0\\text{ J}$.", en: "$0$." } },
                  { question: { fr: "Travail $W(\\vec{f})$ (en $\\text{J}$) d'un frottement $f = 5\\text{ N}$ opposé au mouvement ($\\alpha = 180^\\circ$) sur $10\\text{ m}$ ?", en: "Work (J) of $5\\text{ N}$ friction opposing $10\\text{ m}$ motion?" }, answers: ["-50"], hint: { fr: "$5 \\times 10 \\times (-1)$.", en: "$-50$." }, solution: { fr: "$-50\\text{ J}$.", en: "$-50$." } },
                  { question: { fr: "Vitesse (en $\\text{m}\\cdot\\text{s}^{-1}$) au sol d'une chute libre sans frottements depuis $h = 20\\text{ m}$ ($g = 10$) ?", en: "Ground speed falling from $h = 20\\text{ m}$ ($g=10$)?" }, answers: ["20"], hint: { fr: "$\\sqrt{2 \\times 10 \\times 20}$.", en: "$20$." }, solution: { fr: "$20\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$20$." } },
                  { question: { fr: "Si $E_c = 35\\text{ J}$ et $E_{pp} = 65\\text{ J}$, que vaut $E_m$ (en $\\text{J}$) ?", en: "If $E_c=35\\text{ J}$ and $E_{pp}=65\\text{ J}$, find $E_m$." }, answers: ["100"], hint: { fr: "$35 + 65$.", en: "$100$." }, solution: { fr: "$100\\text{ J}$.", en: "$100$." } },
                  { question: { fr: "Si $E_m$ passe de $100\\text{ J}$ à $70\\text{ J}$, quel est le travail des frottements $W(\\vec{f})$ (en $\\text{J}$) ?", en: "If $E_m$ drops from $100$ to $70\\text{ J}$, find $W(\\vec{f})$." }, answers: ["-30"], hint: { fr: "$\\Delta E_m = 70 - 100$.", en: "$-30$." }, solution: { fr: "$-30\\text{ J}$.", en: "$-30$." } },
                  { question: { fr: "Travail $W$ (en $\\text{J}$) de $F = 10\\text{ N}$ sur $8\\text{ m}$ avec $\\alpha = 60^\\circ$ ($\\cos 60^\\circ = 0{,}5$) ?", en: "Work of $10\\text{ N}$ over $8\\text{ m}$ at $60^\\circ$?" }, answers: ["40"], hint: { fr: "$10 \\times 8 \\times 0{,}5$.", en: "$40$." }, solution: { fr: "$40\\text{ J}$.", en: "$40$." } },
                  { question: { fr: "Hauteur maximale $h$ (en $\\text{m}$) atteinte par une balle lancée verticalement à $v_0 = 10\\text{ m}\\cdot\\text{s}^{-1}$ ($g = 10$) ?", en: "Max height (m) thrown up at $10\\text{ m/s}$ ($g=10$)?" }, answers: ["5"], hint: { fr: "$h = v_0^2 / (2g) = 100 / 20$.", en: "$5$." }, solution: { fr: "$5\\text{ m}$.", en: "$5$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$E_c$ (en $\\text{J}$) pour $m = 2\\text{ kg}$ et $v = 6\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "$E_c$ for $2\\text{ kg}$ at $6\\text{ m/s}$?" }, answers: ["36"], hint: { fr: "$\\frac{1}{2} \\times 2 \\times 36$.", en: "$36$." }, solution: { fr: "$36$.", en: "$36$." } },
              { question: { fr: "$W_{AB}(\\vec{P})$ (en $\\text{J}$) pour $m = 5\\text{ kg}$ descendant de $z_A = 8\\text{ m}$ à $z_B = 2\\text{ m}$ ($g = 10$) ?", en: "Work of weight for $5\\text{ kg}$ dropping from $8$ to $2\\text{ m}$ ($g=10$)?" }, answers: ["300"], hint: { fr: "$5 \\times 10 \\times 6$.", en: "$300$." }, solution: { fr: "$300$.", en: "$300$." } },
              { question: { fr: "Vitesse (en $\\text{m}\\cdot\\text{s}^{-1}$) après chute libre de $h = 45\\text{ m}$ ($g = 10$) ?", en: "Speed after $45\\text{ m}$ free fall ($g=10$)?" }, answers: ["30"], hint: { fr: "$\\sqrt{900}$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
              { question: { fr: "Si $E_m(A) = 80\\text{ J}$ et $W(\\vec{f}) = -15\\text{ J}$, que vaut $E_m(B)$ (en $\\text{J}$) ?", en: "If $E_m(A)=80\\text{ J}$ and $W(f)=-15\\text{ J}$, find $E_m(B)$." }, answers: ["65"], hint: { fr: "$80 - 15$.", en: "$65$." }, solution: { fr: "$65$.", en: "$65$." } },
              { question: { fr: "Travail d'une force $F = 12\\text{ N}$ à $60^\\circ$ sur $5\\text{ m}$ ?", en: "Work of $12\\text{ N}$ at $60^\\circ$ over $5\\text{ m}$?" }, answers: ["30"], hint: { fr: "$12 \\times 5 \\times 0{,}5$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } }
            ]
          },
          {
            id: "1ere-pc-ondes",
            title: { fr: "Ondes mécaniques progressives et périodiques", en: "Progressive & Periodic Mechanical Waves" },
            subtitle: { fr: "Célérité $v = d/\\tau$, période $T$, fréquence $f = 1/T$ et $\\lambda = v T = v/f$", en: "Wave speed, period $T$, frequency $f$ & wavelength $\\lambda$" },
            diagram: "onde-periodique",
            sections: [
              {
                title: { fr: "1. Célérité, retard et double périodicité", en: "1. Wave Speed, Delay & Double Periodicity" },
                content: {
                  fr: "**Onde mécanique progressive :**\nC'est la propagation d'une perturbation dans un milieu matériel avec **transport d'énergie sans transport de matière**. Entre deux points $M_1$ et $M_2$ distants de $d$, le **retard** vaut $\\tau = \\frac{d}{v}$.\n\n**Double périodicité d'une onde sinusoïdale :**\n- **Période temporelle $T$** (en $\\text{s}$) et **fréquence** $f = \\frac{1}{T}$ (en $\\text{Hz}$).\n- **Période spatiale** = **longueur d'onde $\\lambda$** (en $\\text{m}$), reliée à la célérité $v$ par :\n$$\\lambda = v \\cdot T = \\frac{v}{f}.$$",
                  en: "**Mechanical wave:** transfers energy without matter transport; delay $\\tau = d/v$. **Double periodicity:** $\\lambda = v T = v / f$."
                },
                tip: {
                  fr: "Deux points séparés d'un multiple entier de $\\lambda$ ($d = k\\lambda$) vibrent **en phase** ; séparés de $(k + \\frac{1}{2})\\lambda$, ils vibrent en **opposition de phase** !",
                  en: "Points separated by $k\\lambda$ oscillate in phase; separated by $(k+1/2)\\lambda$, in opposite phase!"
                },
                formula: "$$v = \\frac{d}{\\tau} \\quad ; \\quad f = \\frac{1}{T} \\quad ; \\quad \\lambda = v \\cdot T = \\frac{v}{f}$$",
                example: {
                  problem: { fr: "Une onde sonore de fréquence $f = 680\\text{ Hz}$ se propage dans l'air à $v = 340\\text{ m}\\cdot\\text{s}^{-1}$. Calculer sa longueur d'onde $\\lambda$ (en $\\text{m}$).", en: "A $680\\text{ Hz}$ sound wave travels at $340\\text{ m/s}$. Find its wavelength $\\lambda$ (m)." },
                  steps: [
                    { title: { fr: "Utiliser $\\lambda = v / f$", en: "Apply $\\lambda = v / f$" }, detail: { fr: "$\\lambda = \\frac{340}{680} = 0{,}5\\text{ m}$.", en: "$\\lambda = 0.5\\text{ m}$." } }
                  ],
                  conclusion: { fr: "$\\lambda = 0{,}5\\text{ m} = 50\\text{ cm}$.", en: "$\\lambda = 0.5\\text{ m}$." }
                },
                exercises: [
                  { question: { fr: "Fréquence $f$ (en $\\text{Hz}$) d'une onde de période $T = 0{,}02\\text{ s}$ ?", en: "Frequency (Hz) for $T = 0.02\\text{ s}$?" }, answers: ["50"], hint: { fr: "$1 / 0{,}02$.", en: "$50$." }, solution: { fr: "$50\\text{ Hz}$.", en: "$50$." } },
                  { question: { fr: "Longueur d'onde $\\lambda$ (en $\\text{m}$) pour $v = 340\\text{ m}\\cdot\\text{s}^{-1}$ et $f = 170\\text{ Hz}$ ?", en: "Wavelength (m) for $v=340, f=170\\text{ Hz}$?" }, answers: ["2"], hint: { fr: "$340 / 170$.", en: "$2$." }, solution: { fr: "$2\\text{ m}$.", en: "$2$." } },
                  { question: { fr: "Célérité $v$ (en $\\text{m}\\cdot\\text{s}^{-1}$) si $\\lambda = 0{,}4\\text{ m}$ et $f = 25\\text{ Hz}$ ?", en: "Speed ($\\text{m/s}$) for $\\lambda = 0.4\\text{ m}, f = 25\\text{ Hz}$?" }, answers: ["10"], hint: { fr: "$0{,}4 \\times 25$.", en: "$10$." }, solution: { fr: "$10\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$10$." } },
                  { question: { fr: "Retard $\\tau$ (en $\\text{s}$) du tonnerre à $d = 1700\\text{ m}$ ($v_{\\text{son}} = 340\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "Thunder delay (s) at $1700\\text{ m}$ ($v=340$)?" }, answers: ["5"], hint: { fr: "$1700 / 340$.", en: "$5$." }, solution: { fr: "$5\\text{ s}$.", en: "$5$." } },
                  { question: { fr: "Période $T$ (en $\\text{ms}$) d'une onde de fréquence $f = 200\\text{ Hz}$ ?", en: "Period $T$ (ms) for $f = 200\\text{ Hz}$?" }, answers: ["5"], hint: { fr: "$1/200 = 0{,}005\\text{ s} = 5\\text{ ms}$.", en: "$5\\text{ ms}$." }, solution: { fr: "$5\\text{ ms}$.", en: "$5$." } },
                  { question: { fr: "Un sonar reçoit un écho après $\\Delta t = 2\\text{ s}$ dans l'eau ($v = 1500\\text{ m}\\cdot\\text{s}^{-1}$). Profondeur (en $\\text{m}$) ?", en: "Sonar echo after $2\\text{ s}$ ($v=1500\\text{ m/s}$). Depth (m)?" }, answers: ["1500"], hint: { fr: "Aller-retour : $d = v \\Delta t / 2$.", en: "$1500$." }, solution: { fr: "$1500\\text{ m}$.", en: "$1500$." } },
                  { question: { fr: "Longueur d'onde $\\lambda$ (en $\\text{m}$) pour $v = 15\\text{ m}\\cdot\\text{s}^{-1}$ et $T = 0{,}2\\text{ s}$ ?", en: "Wavelength (m) for $v=15, T=0.2\\text{ s}$?" }, answers: ["3"], hint: { fr: "$15 \\times 0{,}2$.", en: "$3$." }, solution: { fr: "$3\\text{ m}$.", en: "$3$." } },
                  { question: { fr: "Fréquence $f$ (en $\\text{Hz}$) si $v = 12\\text{ m}\\cdot\\text{s}^{-1}$ et $\\lambda = 0{,}3\\text{ m}$ ?", en: "Frequency for $v=12, \\lambda=0.3$?" }, answers: ["40"], hint: { fr: "$12 / 0{,}3$.", en: "$40$." }, solution: { fr: "$40\\text{ Hz}$.", en: "$40$." } },
                  { question: { fr: "On mesure $5\\lambda = 10\\text{ cm}$. Que vaut $\\lambda$ (en $\\text{cm}$) ?", en: "If $5\\lambda = 10\\text{ cm}$, find $\\lambda$ (cm)." }, answers: ["2"], hint: { fr: "$10 / 5$.", en: "$2$." }, solution: { fr: "$2\\text{ cm}$.", en: "$2$." } },
                  { question: { fr: "Célérité $v$ (en $\\text{m}\\cdot\\text{s}^{-1}$) d'une onde parcourant $6\\text{ m}$ en $0{,}4\\text{ s}$ ?", en: "Speed traveling $6\\text{ m}$ in $0.4\\text{ s}$?" }, answers: ["15"], hint: { fr: "$6 / 0{,}4$.", en: "$15$." }, solution: { fr: "$15\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$15$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Longueur d'onde $\\lambda$ (en $\\text{m}$) si $v = 340\\text{ m}\\cdot\\text{s}^{-1}$ et $f = 340\\text{ Hz}$ ?", en: "Wavelength for $v=340, f=340$?" }, answers: ["1"], hint: { fr: "$340 / 340$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
              { question: { fr: "Fréquence (en $\\text{Hz}$) si $T = 0{,}004\\text{ s}$ ?", en: "Frequency for $T = 0.004\\text{ s}$?" }, answers: ["250"], hint: { fr: "$1 / 0{,}004$.", en: "$250$." }, solution: { fr: "$250$.", en: "$250$." } },
              { question: { fr: "Profondeur (en $\\text{m}$) si un écho sonar revient en $0{,}4\\text{ s}$ ($v = 1500\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "Depth for $0.4\\text{ s}$ echo ($v=1500$)?" }, answers: ["300"], hint: { fr: "$1500 \\times 0{,}4 / 2$.", en: "$300$." }, solution: { fr: "$300$.", en: "$300$." } },
              { question: { fr: "Célérité $v$ (en $\\text{m}\\cdot\\text{s}^{-1}$) si $\\lambda = 0{,}25\\text{ m}$ et $f = 80\\text{ Hz}$ ?", en: "Speed for $\\lambda=0.25, f=80$?" }, answers: ["20"], hint: { fr: "$0{,}25 \\times 80$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
              { question: { fr: "Retard $\\tau$ (en $\\text{s}$) pour $d = 680\\text{ m}$ à $v = 340\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Delay for $680\\text{ m}$ at $340\\text{ m/s}$?" }, answers: ["2"], hint: { fr: "$680 / 340$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
            ]
          },
          {
            id: "1ere-pc-lentilles",
            title: { fr: "Lentilles minces convergentes et relation de conjugaison", en: "Converging Thin Lenses & Lens Equation" },
            subtitle: { fr: "Foyers $F, F'$, relation de Descartes $\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'}$ et grandissement $\\gamma$", en: "Foci, thin lens equation & magnification $\\gamma$" },
            diagram: "lentille",
            sections: [
              {
                title: { fr: "1. Relation de conjugaison de Descartes et grandissement", en: "1. Thin Lens Equation & Magnification" },
                content: {
                  fr: "**Grandeurs algébriques (axe orienté dans le sens de la lumière) :**\nPour un objet réel placé avant la lentille, $\\overline{OA} < 0$. Pour une lentille convergente, $f' = \\overline{OF'} > 0$ (et vergence $C = 1/f'$ en dioptries $\\delta$).\n\n**Formules de Descartes :**\n$$\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'} \\quad \\text{et} \\quad \\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}.$$\n- Si $\\gamma < 0$ : image **renversée** (réelle si $\\overline{OA'} > 0$).\n- Si $|\\gamma| > 1$ : image **agrandie** (cas de la loupe quand $0 < OA < f'$).",
                  en: "**Descartes thin lens equation:** $\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'}$ and magnification $\\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}$."
                },
                tip: {
                  fr: "N'oublie JAMAIS le signe **moins** de $\\overline{OA}$ pour un objet réel (ex. à $30\\text{ cm}$ avant la lentille : $\\overline{OA} = -30\\text{ cm}$) !",
                  en: "Never forget the negative sign of $\\overline{OA}$ for a real object in front of the lens!"
                },
                formula: "$$\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'} \\quad ; \\quad \\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}$$",
                example: {
                  problem: { fr: "Une lentille convergente a $f' = 20\\text{ cm}$. Un objet $AB$ est placé à $60\\text{ cm}$ devant ($\\overline{OA} = -60\\text{ cm}$). Calculer $\\overline{OA'}$ et $\\gamma$.", en: "A lens has $f' = 20\\text{ cm}$, object at $\\overline{OA} = -60\\text{ cm}$. Find $\\overline{OA'}$ and $\\gamma$." },
                  steps: [
                    { title: { fr: "Appliquer Descartes", en: "Apply lens equation" }, detail: { fr: "$\\frac{1}{\\overline{OA'}} = \\frac{1}{f'} + \\frac{1}{\\overline{OA}} = \\frac{1}{20} - \\frac{1}{60} = \\frac{3 - 1}{60} = \\frac{1}{30}$.", en: "$1/\\overline{OA'} = 1/20 - 1/60 = 1/30$." } },
                    { title: { fr: "En déduire $\\overline{OA'}$ et $\\gamma$", en: "Compute $\\overline{OA'}$ and $\\gamma$" }, detail: { fr: "$\\overline{OA'} = +30\\text{ cm}$ (image réelle) et $\\gamma = \\frac{30}{-60} = -0{,}5$ (image renversée, 2 fois plus petite).", en: "$\\overline{OA'} = +30\\text{ cm}$, $\\gamma = -0.5$." } }
                  ],
                  conclusion: { fr: "$\\overline{OA'} = 30\\text{ cm}$ et $\\gamma = -0{,}5$.", en: "$\\overline{OA'} = 30\\text{ cm}$, $\\gamma = -0.5$." }
                },
                exercises: [
                  { question: { fr: "Si $f' = 10\\text{ cm}$ et $\\overline{OA} = -20\\text{ cm}$, calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "For $f'=10\\text{ cm}, \\overline{OA}=-20\\text{ cm}$, find $\\overline{OA'}$." }, answers: ["20"], hint: { fr: "$1/10 - 1/20 = 1/20$.", en: "$20$." }, solution: { fr: "$20\\text{ cm}$ (montage $2f'-2f'$).", en: "$20$." } },
                  { question: { fr: "Dans l'exercice précédent ($\\overline{OA}=-20, \\overline{OA'}=20$), que vaut $\\gamma$ ?", en: "Above, what is $\\gamma$?" }, answers: ["-1"], hint: { fr: "$20 / (-20)$.", en: "$-1$." }, solution: { fr: "$-1$.", en: "$-1$." } },
                  { question: { fr: "Vergence $C = 1/f'$ (en dioptries $\\delta$) d'une lentille de focale $f' = 0{,}25\\text{ m}$ ?", en: "Vergence (diopters) for $f' = 0.25\\text{ m}$?" }, answers: ["4"], hint: { fr: "$1 / 0{,}25$.", en: "$4$." }, solution: { fr: "$4\\,\\delta$.", en: "$4$." } },
                  { question: { fr: "Distance focale $f'$ (en $\\text{cm}$) d'une lentille de vergence $C = +5\\,\\delta$ ?", en: "Focal length $f'$ (cm) for $C = +5\\,\\delta$?" }, answers: ["20"], hint: { fr: "$1/5 = 0{,}2\\text{ m} = 20\\text{ cm}$.", en: "$20$." }, solution: { fr: "$20\\text{ cm}$.", en: "$20$." } },
                  { question: { fr: "Si $f' = 15\\text{ cm}$ et $\\overline{OA} = -30\\text{ cm}$, calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "For $f'=15, \\overline{OA}=-30$, find $\\overline{OA'}$." }, answers: ["30"], hint: { fr: "$1/15 - 1/30 = 1/30$.", en: "$30$." }, solution: { fr: "$30\\text{ cm}$.", en: "$30$." } },
                  { question: { fr: "Un objet de taille $AB = 4\\text{ cm}$ a un grandissement $\\gamma = -2$. Valeur de $\\overline{A'B'}$ (en $\\text{cm}$) ?", en: "Object $4\\text{ cm}$ with $\\gamma = -2$. Find $\\overline{A'B'}$ (cm)." }, answers: ["-8"], hint: { fr: "$\\gamma \\cdot AB$.", en: "$-8$." }, solution: { fr: "$-8\\text{ cm}$.", en: "$-8$." } },
                  { question: { fr: "Si $f' = 12\\text{ cm}$ et $\\overline{OA} = -20\\text{ cm}$, calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "For $f'=12, \\overline{OA}=-20$, find $\\overline{OA'}$." }, answers: ["30"], hint: { fr: "$1/12 - 1/20 = 2/60 = 1/30$.", en: "$30$." }, solution: { fr: "$30\\text{ cm}$.", en: "$30$." } },
                  { question: { fr: "Si $\\overline{OA} = -15\\text{ cm}$ et $\\overline{OA'} = +45\\text{ cm}$, calculer $\\gamma$.", en: "Find $\\gamma$ for $\\overline{OA}=-15, \\overline{OA'}=+45$." }, answers: ["-3"], hint: { fr: "$45 / (-15)$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
                  { question: { fr: "Effet loupe : $f' = 10\\text{ cm}$, $\\overline{OA} = -5\\text{ cm}$. Calculer $\\overline{OA'}$ (en $\\text{cm}$, signé).", en: "Magnifier: $f'=10, \\overline{OA}=-5$. Find signed $\\overline{OA'}$." }, answers: ["-10"], hint: { fr: "$1/10 - 1/5 = -1/10$.", en: "$-10$." }, solution: { fr: "$-10\\text{ cm}$ (image virtuelle).", en: "$-10$." } },
                  { question: { fr: "Dans l'effet loupe précédent ($\\overline{OA}=-5, \\overline{OA'}=-10$), que vaut $\\gamma$ ?", en: "Magnification $\\gamma$ above?" }, answers: ["2"], hint: { fr: "$(-10)/(-5) = +2$ (droite et agrandie).", en: "$2$." }, solution: { fr: "$+2$.", en: "$2$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Si $f' = 10\\text{ cm}$ et $\\overline{OA} = -15\\text{ cm}$, calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "For $f'=10, \\overline{OA}=-15$, find $\\overline{OA'}$." }, answers: ["30"], hint: { fr: "$1/10 - 1/15 = 1/30$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
              { question: { fr: "Grandissement $\\gamma$ dans la question précédente ?", en: "Magnification $\\gamma$ above?" }, answers: ["-2"], hint: { fr: "$30 / (-15)$.", en: "$-2$." }, solution: { fr: "$-2$.", en: "$-2$." } },
              { question: { fr: "Vergence $C$ (en $\\delta$) si $f' = 50\\text{ cm}$ ($0{,}5\\text{ m}$) ?", en: "Vergence for $f' = 50\\text{ cm}$?" }, answers: ["2"], hint: { fr: "$1 / 0{,}5$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Si $f' = 20\\text{ cm}$ et $\\overline{OA} = -10\\text{ cm}$, calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "For $f'=20, \\overline{OA}=-10$, find $\\overline{OA'}$." }, answers: ["-20"], hint: { fr: "$1/20 - 1/10 = -1/20$.", en: "$-20$." }, solution: { fr: "$-20$.", en: "$-20$." } },
              { question: { fr: "Taille $\\overline{A'B'}$ (en $\\text{cm}$) si $AB = 3\\text{ cm}$ et $\\gamma = 2$ ?", en: "Image height if $AB=3\\text{ cm}, \\gamma=2$?" }, answers: ["6"], hint: { fr: "$3 \\times 2$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // TERMINALE SPÉ PHYSIQUE-CHIMIE (6 chapitres — avec Démonstrations exigibles !)
  // =========================================================================
  {
    id: "terminale",
    cycle: "lycee",
    name: { fr: "Terminale — Spécialité Physique-Chimie", en: "12th Grade (Terminale) — Physics & Chemistry" },
    shortName: { fr: "Term", en: "Term" },
    themes: [
      {
        id: "term-pc-chimie",
        name: { fr: "Chimie : Acides-Bases & Cinétique", en: "Chemistry: Acids-Bases & Kinetics" },
        icon: "🧪",
        chapters: [
          {
            id: "term-pc-acides",
            title: { fr: "Acides, bases, pH et constante d'acidité $K_A$", en: "Acids, Bases, pH & Acidity Constant $K_A$" },
            subtitle: { fr: "$\\text{pH} = -\\log([\\text{H}_3\\text{O}^+]/c^\\circ)$, $K_e = 10^{-14}$, Henderson-Hasselbalch", en: "pH definition, $K_e$, $K_A$ & predominance diagram" },
            diagram: "predominance",
            sections: [
              {
                title: { fr: "1. Définition du pH, $K_A$ et diagramme de prédominance", en: "1. pH, $K_A$ & Predominance Diagram" },
                content: {
                  fr: "**Définition du pH (en solution diluée, $c^\\circ = 1\\text{ mol}\\cdot\\text{L}^{-1}$) :**\n$$\\text{pH} = -\\log\\left(\\frac{[\\text{H}_3\\text{O}^+]}{c^\\circ}\\right) \\iff [\\text{H}_3\\text{O}^+] = c^\\circ \\cdot 10^{-\\text{pH}}.$$\nPour un **acide fort** de concentration $C$ : $\\text{pH} = -\\log(C)$.\n\n**Constante d'acidité $K_A$ et relation de Henderson-Hasselbalch :**\nPour un couple $\\text{AH}/\\text{A}^-$, $K_A = \\frac{[\\text{A}^-][\\text{H}_3\\text{O}^+]}{[\\text{AH}]\\cdot c^\\circ}$ et $\\text{p}K_A = -\\log(K_A)$, d'où :\n$$\\text{pH} = \\text{p}K_A + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right).$$",
                  en: "**pH:** $\\text{pH} = -\\log([\\text{H}_3\\text{O}^+]/c^\\circ)$. **Henderson-Hasselbalch:** $\\text{pH} = \\text{p}K_A + \\log([\\text{A}^-]/[\\text{AH}])$."
                },
                tip: {
                  fr: "Diluer un acide fort par $10$ fait **augmenter** son pH de $+1$ unité (tant qu'il reste acide, $\\text{pH} < 6{,}5$) !",
                  en: "Diluting a strong acid by a factor of 10 increases its pH by $+1$ unit!"
                },
                formula: "$$\\text{pH} = -\\log([\\text{H}_3\\text{O}^+]) \\quad ; \\quad \\text{pH} = \\text{p}K_A + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]}$$",
                example: {
                  problem: { fr: "Une solution contient un couple de $\\text{p}K_A = 4{,}8$ avec $[\\text{A}^-] = 10\\,[\\text{AH}]$. Calculer le pH de la solution.", en: "A buffer has $\\text{p}K_A = 4.8$ and $[\\text{A}^-] = 10[\\text{AH}]$. Compute its pH." },
                  steps: [
                    { title: { fr: "Appliquer la relation de Henderson", en: "Apply Henderson equation" }, detail: { fr: "$\\text{pH} = \\text{p}K_A + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right) = 4{,}8 + \\log(10)$.", en: "$\\text{pH} = 4.8 + \\log(10)$." } },
                    { title: { fr: "Utiliser $\\log(10) = 1$", en: "Evaluate $\\log(10) = 1$" }, detail: { fr: "$\\text{pH} = 4{,}8 + 1 = 5{,}8$.", en: "$\\text{pH} = 5.8$." } }
                  ],
                  conclusion: { fr: "$\\text{pH} = 5{,}8$ (la base $\\text{A}^-$ prédomine bien car $\\text{pH} > \\text{p}K_A$).", en: "$\\text{pH} = 5.8$." }
                },
                exercises: [
                  { question: { fr: "pH d'une solution d'acide fort $\\text{HCl}$ à $C = 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "pH of $10^{-3}\\text{ mol/L}$ strong acid HCl?" }, answers: ["3"], hint: { fr: "$-\\log(10^{-3})$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                  { question: { fr: "Si $[\\text{H}_3\\text{O}^+] = 10^{-5}\\text{ mol}\\cdot\\text{L}^{-1}$, que vaut le pH ?", en: "pH if $[\\text{H}_3\\text{O}^+] = 10^{-5}$?" }, answers: ["5"], hint: { fr: "$5$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                  { question: { fr: "Si $[\\text{AH}] = [\\text{A}^-]$ pour un couple de $\\text{p}K_A = 4{,}8$, que vaut le pH ?", en: "pH when $[\\text{AH}] = [\\text{A}^-]$ and $\\text{p}K_A = 4.8$?" }, answers: ["4.8"], hint: { fr: "$\\log(1) = 0$.", en: "$4.8$." }, solution: { fr: "$4{,}8$.", en: "$4.8$." } },
                  { question: { fr: "pH d'une solution de base forte $\\text{NaOH}$ à $C = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$ ($\\text{p}K_e = 14$) ?", en: "pH of $10^{-2}\\text{ mol/L}$ strong base NaOH?" }, answers: ["12"], hint: { fr: "$14 + \\log(10^{-2}) = 12$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
                  { question: { fr: "Si $K_A = 10^{-4}$, que vaut $\\text{p}K_A$ ?", en: "Find $\\text{p}K_A$ if $K_A = 10^{-4}$." }, answers: ["4"], hint: { fr: "$-\\log(10^{-4})$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "On dilue par $10$ un acide fort de $\\text{pH} = 2$. Quel est le nouveau pH ?", en: "Dilute a $\\text{pH}=2$ strong acid 10-fold. New pH?" }, answers: ["3"], hint: { fr: "$2 + 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                  { question: { fr: "Si $\\text{p}K_A = 9{,}2$ et $[\\text{A}^-] / [\\text{AH}] = 100$, calculer le pH.", en: "Find pH if $\\text{p}K_A = 9.2$ and $[\\text{A}^-]/[\\text{AH}] = 100$." }, answers: ["11.2"], hint: { fr: "$9{,}2 + \\log(100) = 9{,}2 + 2$.", en: "$11.2$." }, solution: { fr: "$11{,}2$.", en: "$11.2$." } },
                  { question: { fr: "Si $\\text{p}K_A = 3{,}8$ et $[\\text{A}^-] / [\\text{AH}] = 0{,}1$, calculer le pH.", en: "Find pH if $\\text{p}K_A = 3.8$ and ratio is $0.1$." }, answers: ["2.8"], hint: { fr: "$3{,}8 + \\log(0{,}1) = 3{,}8 - 1$.", en: "$2.8$." }, solution: { fr: "$2{,}8$.", en: "$2.8$." } },
                  { question: { fr: "Dans une solution neutre à $25^\\circ\\text{C}$ ($\\text{p}K_e = 14$), que vaut le pH ?", en: "Neutral pH at $25^\\circ\\text{C}$?" }, answers: ["7"], hint: { fr: "$14 / 2$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
                  { question: { fr: "Taux d'avancement final $\\tau$ d'un acide fort ($\\text{HCl}$) dans l'eau ?", en: "Final dissociation ratio $\\tau$ of a strong acid?" }, answers: ["1"], hint: { fr: "Réaction totale.", en: "$1$." }, solution: { fr: "$1$ ($100\\%$).", en: "$1$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "pH d'un acide fort à $C = 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "pH of $10^{-4}\\text{ mol/L}$ strong acid?" }, answers: ["4"], hint: { fr: "$4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
              { question: { fr: "pH d'une base forte à $C = 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "pH of $10^{-3}\\text{ mol/L}$ strong base?" }, answers: ["11"], hint: { fr: "$14 - 3$.", en: "$11$." }, solution: { fr: "$11$.", en: "$11$." } },
              { question: { fr: "Si $\\text{p}K_A = 4{,}8$ et $\\text{pH} = 5{,}8$, que vaut le rapport $[\\text{A}^-]/[\\text{AH}]$ ?", en: "Ratio $[\\text{A}^-]/[\\text{AH}]$ if $\\text{pH}=5.8, \\text{p}K_A=4.8$?" }, answers: ["10"], hint: { fr: "$10^{5{,}8 - 4{,}8}$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
              { question: { fr: "pH obtenu après dilution par $100$ d'un acide fort à $\\text{pH} = 1$ ?", en: "pH after 100-fold dilution of $\\text{pH}=1$ strong acid?" }, answers: ["3"], hint: { fr: "$1 + 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Si $[\\text{AH}] = [\\text{A}^-]$ et $\\text{p}K_A = 7{,}2$, que vaut le pH ?", en: "pH at half-equivalence if $\\text{p}K_A = 7.2$?" }, answers: ["7.2"], hint: { fr: "$\\text{pH} = \\text{p}K_A$.", en: "$7.2$." }, solution: { fr: "$7{,}2$.", en: "$7.2$." } }
            ]
          },
          {
            id: "term-pc-cinetique",
            title: { fr: "Cinétique chimique, ordre 1 et temps de demi-réaction", en: "Chemical Kinetics, 1st-Order Law & Half-Life" },
            subtitle: { fr: "Vitesse volumique $v$, loi d'ordre 1 $[A](t) = [A]_0 e^{-kt}$ et $t_{1/2} = \\frac{\\ln 2}{k}$", en: "Reaction rate, 1st-order decay & half-life $t_{1/2}$" },
            diagram: "cinetique",
            sections: [
              {
                title: { fr: "1. Vitesse volumique, loi de vitesse d'ordre 1 et $t_{1/2}$", en: "1. Volumetric Rate, 1st-Order Decay & $t_{1/2}$" },
                content: {
                  fr: "**Vitesse volumique et facteurs cinétiques :**\nLa vitesse volumique de disparition d'un réactif $\\text{A}$ vaut $v_d(\\text{A}) = -\\frac{d[\\text{A}]}{dt}$. Augmenter la **température**, les **concentrations initiales**, ou ajouter un **catalyseur** accélère la réaction (sans modifier l'état final).\n\n**Loi de vitesse d'ordre $1$ :**\nSi $v_d(\\text{A}) = k[\\text{A}]$, alors $[\\text{A}](t) = [\\text{A}]_0 e^{-kt}$, et le **temps de demi-réaction** est **indépendant** de $[\\text{A}]_0$ :\n$$t_{1/2} = \\frac{\\ln 2}{k}.$$",
                  en: "**1st-order kinetics:** $-d[A]/dt = k[A] \\implies [A](t) = [A]_0 e^{-kt}$ with concentration-independent half-life $t_{1/2} = \\ln(2)/k$."
                },
                tip: {
                  fr: "Après $n$ temps de demi-réaction ($t = n \\cdot t_{1/2}$), la concentration restante en ordre $1$ est simplement divisée par $2^n$ : $[\\text{A}](n t_{1/2}) = \\frac{[\\text{A}]_0}{2^n}$ !",
                  en: "After $n$ half-lives in 1st-order kinetics, $[A] = [A]_0 / 2^n$!"
                },
                formula: "$$v_d(\\text{A}) = -\\frac{d[\\text{A}]}{dt} = k[\\text{A}] \\implies [\\text{A}](t) = [\\text{A}]_0 e^{-kt} \\quad ; \\quad t_{1/2} = \\frac{\\ln 2}{k}$$",
                example: {
                  problem: { fr: "Une réaction d'ordre $1$ a $t_{1/2} = 10\\text{ min}$ et $[\\text{A}]_0 = 0{,}80\\text{ mol}\\cdot\\text{L}^{-1}$. Calculer $[\\text{A}]$ au bout de $30\\text{ min}$.", en: "1st-order reaction with $t_{1/2} = 10\\text{ min}$ and $[A]_0 = 0.80\\text{ mol/L}$. Find $[A]$ after $30\\text{ min}$." },
                  steps: [
                    { title: { fr: "Compter le nombre de demi-vies", en: "Count half-lives" }, detail: { fr: "$t = 30\\text{ min} = 3 \\times t_{1/2}$.", en: "$3$ half-lives." } },
                    { title: { fr: "Diviser par $2^3 = 8$", en: "Divide by $2^3 = 8$" }, detail: { fr: "$[\\text{A}](30) = \\frac{0{,}80}{2^3} = \\frac{0{,}80}{8} = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.80 / 8 = 0.10\\text{ mol/L}$." } }
                  ],
                  conclusion: { fr: "$[\\text{A}](30\\text{ min}) = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.10\\text{ mol/L}$." }
                },
                exercises: [
                  { question: { fr: "Ordre 1 avec $[\\text{A}]_0 = 1{,}0$ et $t_{1/2} = 5\\text{ min}$. Valeur de $[\\text{A}]$ à $t = 10\\text{ min}$ ?", en: "$[A]_0=1.0, t_{1/2}=5\\text{ min}$. Find $[A]$ at $10\\text{ min}$." }, answers: ["0.25", "1/4"], hint: { fr: "$2$ demi-vies : $1 / 4$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
                  { question: { fr: "Si $[\\text{A}]_0 = 0{,}64$ et $t_{1/2} = 4\\text{ s}$, valeur de $[\\text{A}]$ à $t = 12\\text{ s}$ ?", en: "$[A]_0=0.64, t_{1/2}=4\\text{ s}$. Find $[A]$ at $12\\text{ s}$." }, answers: ["0.08"], hint: { fr: "$0{,}64 / 8$.", en: "$0.08$." }, solution: { fr: "$0{,}08$.", en: "$0.08$." } },
                  { question: { fr: "Si $x_f = 10\\text{ mmol}$, quelle est la valeur de $x(t_{1/2})$ (en $\\text{mmol}$) ?", en: "If $x_f = 10\\text{ mmol}$, find $x(t_{1/2})$." }, answers: ["5"], hint: { fr: "$x_f / 2$.", en: "$5$." }, solution: { fr: "$5\\text{ mmol}$.", en: "$5$." } },
                  { question: { fr: "Ordre 1 : $[\\text{A}]$ passe de $0{,}4$ à $0{,}1$ en $20\\text{ min}$. Que vaut $t_{1/2}$ (en $\\text{min}$) ?", en: "$[A]$ drops from $0.4$ to $0.1$ in $20\\text{ min}$. Find $t_{1/2}$." }, answers: ["10"], hint: { fr: "Divisé par $4 = 2^2$, donc $2 t_{1/2} = 20$.", en: "$10$." }, solution: { fr: "$10\\text{ min}$.", en: "$10$." } },
                  { question: { fr: "Pour $k = 0{,}693\\text{ min}^{-1}$ ($\\approx \\ln 2$), que vaut $t_{1/2}$ (en $\\text{min}$) ?", en: "If $k = 0.693\\text{ min}^{-1}$, find $t_{1/2}$." }, answers: ["1"], hint: { fr: "$\\ln 2 / k \\approx 1$.", en: "$1$." }, solution: { fr: "$1\\text{ min}$.", en: "$1$." } },
                  { question: { fr: "Un échantillon radioactif (ordre 1) a $t_{1/2} = 8\\text{ jours}$. Fraction restante après $24\\text{ jours}$ ?", en: "Fraction left after $24\\text{ days}$ if $t_{1/2} = 8\\text{ days}$?" }, answers: ["0.125", "1/8"], hint: { fr: "$1 / 2^3$.", en: "$1/8$." }, solution: { fr: "$1/8 = 0{,}125$.", en: "$1/8$." } },
                  { question: { fr: "Si la tangente à $t = 0$ a pour pente $dx/dt = 0{,}04\\text{ mol}\\cdot\\text{s}^{-1}$ et $V = 2\\text{ L}$, calculer $v = \\frac{1}{V}\\frac{dx}{dt}$.", en: "If $dx/dt = 0.04\\text{ mol/s}$ and $V=2\\text{ L}$, find $v$." }, answers: ["0.02"], hint: { fr: "$0{,}04 / 2$.", en: "$0.02$." }, solution: { fr: "$0{,}02\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$.", en: "$0.02$." } },
                  { question: { fr: "Ordre 1 : en combien de demi-vies $[\\text{A}]$ est-il divisé par $16$ ?", en: "How many half-lives to divide $[A]$ by $16$?" }, answers: ["4"], hint: { fr: "$2^4 = 16$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "Si un catalyseur est ajouté à $x_f = 5\\text{ mmol}$, quelle est la nouvelle valeur de $x_f$ (en $\\text{mmol}$) ?", en: "If a catalyst is added when $x_f = 5\\text{ mmol}$, new $x_f$?" }, answers: ["5"], hint: { fr: "Un catalyseur ne modifie jamais l'état final.", en: "$5$." }, solution: { fr: "$5\\text{ mmol}$.", en: "$5$." } },
                  { question: { fr: "Ordre 1 avec $k = 0{,}1\\text{ s}^{-1}$ et $[\\text{A}] = 2\\text{ mol}\\cdot\\text{L}^{-1}$. Calculer $v_d = k[\\text{A}]$.", en: "Find $v_d = k[A]$ for $k=0.1, [A]=2$." }, answers: ["0.2", "1/5"], hint: { fr: "$0{,}1 \\times 2$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Ordre 1 : $[\\text{A}]_0 = 1{,}6$, $t_{1/2} = 6\\text{ s}$. Valeur de $[\\text{A}]$ à $t = 24\\text{ s}$ ?", en: "$[A]_0=1.6, t_{1/2}=6\\text{ s}$. Find $[A]$ at $24\\text{ s}$." }, answers: ["0.1", "1/10"], hint: { fr: "$1{,}6 / 2^4 = 1{,}6 / 16$.", en: "$0.1$." }, solution: { fr: "$0{,}1$.", en: "$0.1$." } },
              { question: { fr: "Temps $t$ (en $\\text{min}$) pour diviser $[\\text{A}]$ par $8$ si $t_{1/2} = 7\\text{ min}$ ?", en: "Time to divide $[A]$ by $8$ if $t_{1/2}=7\\text{ min}$?" }, answers: ["21"], hint: { fr: "$3 \\times 7$.", en: "$21$." }, solution: { fr: "$21$.", en: "$21$." } },
              { question: { fr: "Si $x_f = 24\\text{ mmol}$, que vaut $x(t_{1/2})$ (en $\\text{mmol}$) ?", en: "Find $x(t_{1/2})$ if $x_f = 24\\text{ mmol}$." }, answers: ["12"], hint: { fr: "$24 / 2$.", en: "$12$." }, solution: { fr: "$12$.", en: "$12$." } },
              { question: { fr: "Si $v_d = k[\\text{A}]$ avec $k = 0{,}25\\text{ s}^{-1}$ et $[\\text{A}] = 0{,}4$, calculer $v_d$.", en: "Compute $v_d$ for $k=0.25, [A]=0.4$." }, answers: ["0.1", "1/10"], hint: { fr: "$0{,}25 \\times 0{,}4$.", en: "$0.1$." }, solution: { fr: "$0{,}1$.", en: "$0.1$." } },
              { question: { fr: "Si $[\\text{A}]$ passe de $0{,}8$ à $0{,}1$ en $15\\text{ s}$, que vaut $t_{1/2}$ (en $\\text{s}$) ?", en: "$[A]$ goes from $0.8$ to $0.1$ in $15\\text{ s}$. Find $t_{1/2}$." }, answers: ["5"], hint: { fr: "$15 / 3$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } }
            ]
          }
        ]
      },
      {
        id: "term-pc-physique",
        name: { fr: "Mécanique, Électricité, Thermo & Ondes", en: "Mechanics, Circuits, Thermo & Waves" },
        icon: "⚛",
        chapters: [
          {
            id: "term-pc-newton",
            title: { fr: "Lois de Newton et mouvement dans un champ uniforme", en: "Newton's Laws & Motion in a Uniform Field" },
            subtitle: { fr: "$\\sum \\vec{F} = m\\vec{a}$, équations horaires, trajectoire parabolique et lois de Kepler", en: "2nd law, kinematics, parabolic trajectory & Kepler" },
            diagram: "parabole",
            sections: [
              {
                title: { fr: "1. Deuxième loi de Newton et équations horaires en chute libre", en: "1. Newton's 2nd Law & Projectile Equations" },
                content: {
                  fr: "**Deuxième loi de Newton (en référentiel galiléen) :**\n$$\\sum \\vec{F}_{\\text{ext}} = m \\vec{a} \\quad \\text{avec } \\vec{a} = \\frac{d\\vec{v}}{dt} = \\frac{d^2\\overrightarrow{OM}}{dt^2}.$$\n**Chute libre dans un champ $\\vec{g}$ uniforme (lancer depuis $O$ avec $\\vec{v}_0$ d'angle $\\alpha$) :**\nPar intégrations successives de $a_x = 0$ et $a_z = -g$ :\n$$x(t) = (v_0 \\cos\\alpha)\\,t \\quad ; \\quad z(t) = -\\frac{1}{2} g t^2 + (v_0 \\sin\\alpha)\\,t.$$\nL'équation de la trajectoire $z(x) = -\\frac{g}{2 v_0^2 \\cos^2\\alpha} x^2 + (\\tan\\alpha) x$ est une **parabole**.",
                  en: "**Newton's 2nd law:** $\\sum \\vec{F} = m\\vec{a}$. **Projectile motion:** $x(t) = (v_0\\cos\\alpha)t$, $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t$."
                },
                tip: {
                  fr: "Au **sommet $S$** de la parabole, la vitesse n'est PAS nulle : seule sa composante verticale s'annule ($v_z = 0$, mais $v_x = v_0 \\cos\\alpha \\neq 0$) !",
                  en: "At the apex $S$, only $v_z = 0$; horizontal velocity $v_x = v_0\\cos\\alpha$ stays non-zero!"
                },
                formula: "$$\\sum \\vec{F} = m\\vec{a} \\quad ; \\quad z(x) = -\\frac{g}{2 v_0^2 \\cos^2\\alpha} x^2 + (\\tan\\alpha) x$$",
                example: {
                  problem: { fr: "Une balle est lancée à $v_0 = 20\\text{ m}\\cdot\\text{s}^{-1}$ sous $\\alpha = 30^\\circ$ ($\\sin 30^\\circ = 0{,}5$, $g = 10\\text{ m}\\cdot\\text{s}^{-2}$). Calculer l'instant $t_S$ et la hauteur $z_S$ du sommet.", en: "Ball launched at $20\\text{ m/s}$ at $30^\\circ$ ($g=10$). Find apex time $t_S$ and height $z_S$." },
                  steps: [
                    { title: { fr: "Trouver $t_S$ via $v_z(t_S) = 0$", en: "Solve $v_z(t_S) = 0$" }, detail: { fr: "$v_z(t) = -g t + v_0 \\sin\\alpha = 0 \\implies t_S = \\frac{20 \\times 0{,}5}{10} = 1\\text{ s}$.", en: "$t_S = 1\\text{ s}$." } },
                    { title: { fr: "Calculer la flèche $z_S = z(t_S)$", en: "Compute $z_S = z(t_S)$" }, detail: { fr: "$z_S = -5(1)^2 + 10(1) = 5\\text{ m}$.", en: "$z_S = 5\\text{ m}$." } }
                  ],
                  conclusion: { fr: "Sommet atteint à $t_S = 1\\text{ s}$ à l'altitude $z_S = 5\\text{ m}$.", en: "$t_S = 1\\text{ s}$, $z_S = 5\\text{ m}$." }
                },
                exercises: [
                  { question: { fr: "Accélération $a$ (en $\\text{m}\\cdot\\text{s}^{-2}$) d'une masse $m = 4\\text{ kg}$ soumise à $F = 24\\text{ N}$ ?", en: "Acceleration of $4\\text{ kg}$ under $24\\text{ N}$?" }, answers: ["6"], hint: { fr: "$a = F / m$.", en: "$6$." }, solution: { fr: "$6\\text{ m}\\cdot\\text{s}^{-2}$.", en: "$6$." } },
                  { question: { fr: "Hauteur de chute $z = \\frac{1}{2} g t^2$ (en $\\text{m}$) après $t = 3\\text{ s}$ sans vitesse initiale ($g = 10$) ?", en: "Free-fall distance after $3\\text{ s}$ ($g=10$)?" }, answers: ["45"], hint: { fr: "$5 \\times 9$.", en: "$45$." }, solution: { fr: "$45\\text{ m}$.", en: "$45$." } },
                  { question: { fr: "Si $v_0 = 40\\text{ m}\\cdot\\text{s}^{-1}$, $\\alpha = 30^\\circ$ ($\\sin 30^\\circ = 0{,}5$), $g = 10$, instant du sommet $t_S$ (en $\\text{s}$) ?", en: "Apex time $t_S$ for $v_0=40, \\alpha=30^\\circ, g=10$?" }, answers: ["2"], hint: { fr: "$v_0 \\sin\\alpha / g = 20 / 10$.", en: "$2$." }, solution: { fr: "$2\\text{ s}$.", en: "$2$." } },
                  { question: { fr: "Dans l'exercice précédent, durée totale du vol $t_{\\text{vol}} = 2 t_S$ (en $\\text{s}$) ?", en: "Total flight time $2 t_S$ above?" }, answers: ["4"], hint: { fr: "$2 \\times 2$.", en: "$4$." }, solution: { fr: "$4\\text{ s}$.", en: "$4$." } },
                  { question: { fr: "Portée maximale $x_P = \\frac{v_0^2}{g}$ (pour $\\alpha = 45^\\circ$) avec $v_0 = 20\\text{ m}\\cdot\\text{s}^{-1}$ et $g = 10$ ?", en: "Max range $v_0^2/g$ for $v_0=20, g=10$?" }, answers: ["40"], hint: { fr: "$400 / 10$.", en: "$40$." }, solution: { fr: "$40\\text{ m}$.", en: "$40$." } },
                  { question: { fr: "Force résultante $F$ (en $\\text{N}$) pour accélérer $m = 1000\\text{ kg}$ à $a = 2{,}5\\text{ m}\\cdot\\text{s}^{-2}$ ?", en: "Net force (N) on $1000\\text{ kg}$ at $2.5\\text{ m/s}^2$?" }, answers: ["2500"], hint: { fr: "$1000 \\times 2{,}5$.", en: "$2500$." }, solution: { fr: "$2500\\text{ N}$.", en: "$2500$." } },
                  { question: { fr: "Accélération normale $a_N = v^2 / R$ d'un satellite à $v = 10\\text{ m}\\cdot\\text{s}^{-1}$ sur un cercle de rayon $R = 25\\text{ m}$ ?", en: "Centripetal acceleration $v^2/R$ for $v=10, R=25$?" }, answers: ["4"], hint: { fr: "$100 / 25$.", en: "$4$." }, solution: { fr: "$4\\text{ m}\\cdot\\text{s}^{-2}$.", en: "$4$." } },
                  { question: { fr: "Vitesse $v_z$ (en $\\text{m}\\cdot\\text{s}^{-1}$) au bout de $4\\text{ s}$ d'une chute libre lâchée sans vitesse initiale ($g = 10$) ?", en: "Speed after $4\\text{ s}$ free fall from rest ($g=10$)?" }, answers: ["40"], hint: { fr: "$g t$.", en: "$40$." }, solution: { fr: "$40\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$40$." } },
                  { question: { fr: "3ème loi de Kepler : si le rayon $r$ d'une orbite est multiplié par $4$, par combien est multipliée la période $T$ ?", en: "Kepler's 3rd law: if orbit radius $r \\times 4$, $T$ multiplies by?" }, answers: ["8"], hint: { fr: "$T^2 \\propto r^3 \\implies T \\propto 4^{3/2} = 8$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
                  { question: { fr: "Composante horizontale $v_x$ (en $\\text{m}\\cdot\\text{s}^{-1}$) au sommet pour $v_0 = 30\\text{ m}\\cdot\\text{s}^{-1}$ et $\\alpha = 60^\\circ$ ($\\cos 60^\\circ = 0{,}5$) ?", en: "Horizontal speed $v_x$ at apex for $v_0=30, \\alpha=60^\\circ$?" }, answers: ["15"], hint: { fr: "$30 \\times 0{,}5$.", en: "$15$." }, solution: { fr: "$15\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$15$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Accélération (en $\\text{m}\\cdot\\text{s}^{-2}$) de $5\\text{ kg}$ sous $35\\text{ N}$ ?", en: "Acceleration of $5\\text{ kg}$ under $35\\text{ N}$?" }, answers: ["7"], hint: { fr: "$35 / 5$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
              { question: { fr: "Portée maximale $v_0^2/g$ pour $v_0 = 30\\text{ m}\\cdot\\text{s}^{-1}$ et $g = 10$ ?", en: "Max range for $v_0=30, g=10$?" }, answers: ["90"], hint: { fr: "$900 / 10$.", en: "$90$." }, solution: { fr: "$90$.", en: "$90$." } },
              { question: { fr: "Hauteur de chute (en $\\text{m}$) en $t = 4\\text{ s}$ ($g = 10$) ?", en: "Free-fall distance in $4\\text{ s}$ ($g=10$)?" }, answers: ["80"], hint: { fr: "$5 \\times 16$.", en: "$80$." }, solution: { fr: "$80$.", en: "$80$." } },
              { question: { fr: "Accélération centripète $v^2/R$ pour $v = 12\\text{ m}\\cdot\\text{s}^{-1}$ et $R = 36\\text{ m}$ ?", en: "Centripetal acceleration for $v=12, R=36$?" }, answers: ["4"], hint: { fr: "$144 / 36$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
              { question: { fr: "Instant du sommet $t_S$ pour $v_0 = 60\\text{ m}\\cdot\\text{s}^{-1}$, $\\alpha = 30^\\circ$, $g = 10$ ?", en: "Apex time for $v_0=60, \\alpha=30^\\circ, g=10$?" }, answers: ["3"], hint: { fr: "$30 / 10$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
            ]
          },
          {
            id: "term-pc-rc",
            title: { fr: "Circuit RC série et régime transitoire", en: "Series RC Circuit & Transient Response" },
            subtitle: { fr: "$i = C\\frac{du_C}{dt}$, équation $u_C + RC\\frac{du_C}{dt} = E$ et constante de temps $\\tau = RC$", en: "Capacitor differential equation & time constant $\\tau = RC$" },
            diagram: "rc-charge",
            sections: [
              {
                title: { fr: "1. Condensateur, équation différentielle et constante de temps $\\tau$", en: "1. Capacitor, ODE & Time Constant $\\tau = RC$" },
                content: {
                  fr: "**Relation intensité-tension du condensateur (convention récepteur) :**\n$$q = C \\cdot u_C \\quad \\text{et} \\quad i(t) = \\frac{dq}{dt} = C \\frac{du_C}{dt}.$$\n**Équation différentielle de charge (loi des mailles $u_R + u_C = E$) :**\n$$u_C(t) + \\tau \\frac{du_C}{dt} = E \\quad \\text{avec } \\tau = R \\cdot C \\text{ (en secondes)}.$$\n- **Charge** ($u_C(0)=0$) : $u_C(t) = E\\left(1 - e^{-t/\\tau}\\right)$ ($u_C(\\tau) \\approx 0{,}63 E$, régime permanent à $5\\tau$).\n- **Décharge** ($u_C(0)=E$) : $u_C(t) = E e^{-t/\\tau}$ ($u_C(\\tau) \\approx 0{,}37 E$).",
                  en: "**RC ODE:** $u_C + \\tau\\frac{du_C}{dt} = E$ with $\\tau = RC$. Charge: $u_C(t) = E(1 - e^{-t/\\tau})$; discharge: $u_C(t) = E e^{-t/\\tau}$."
                },
                tip: {
                  fr: "La tension $u_C(t)$ aux bornes d'un condensateur est **toujours continue** (elle ne saute jamais brutalement), alors que le courant $i(t)$ peut être discontinu à $t = 0$ !",
                  en: "Capacitor voltage $u_C(t)$ is always continuous across switching instants!"
                },
                formula: "$$i = C\\frac{du_C}{dt} \\quad ; \\quad \\tau = RC \\quad ; \\quad u_C(t) = E(1 - e^{-t/\\tau})$$",
                example: {
                  problem: { fr: "Un circuit RC comporte $R = 2\\text{ k}\\Omega$ et $C = 50\\,\\mu\\text{F}$ sous $E = 10\\text{ V}$. Calculer $\\tau$ (en $\\text{s}$) et le courant initial $i(0^+)$ (en $\\text{mA}$).", en: "$R = 2\\text{ k}\\Omega$, $C = 50\\,\\mu\\text{F}$, $E = 10\\text{ V}$. Find $\\tau$ (s) and $i(0^+)$ (mA)." },
                  steps: [
                    { title: { fr: "Calculer $\\tau = R C$", en: "Compute $\\tau = RC$" }, detail: { fr: "$\\tau = (2 \\times 10^3) \\times (50 \\times 10^{-6}) = 0{,}1\\text{ s}$.", en: "$\\tau = 0.1\\text{ s}$." } },
                    { title: { fr: "Courant initial $i(0^+)$", en: "Initial current $i(0^+)$" }, detail: { fr: "Par continuité $u_C(0^+) = 0$, donc $i(0^+) = \\frac{E}{R} = \\frac{10}{2000} = 5\\text{ mA}$.", en: "$i(0^+) = E/R = 5\\text{ mA}$." } }
                  ],
                  conclusion: { fr: "$\\tau = 0{,}1\\text{ s}$ et $i(0^+) = 5\\text{ mA}$.", en: "$\\tau = 0.1\\text{ s}$, $i(0^+) = 5\\text{ mA}$." }
                },
                exercises: [
                  { question: { fr: "Constante de temps $\\tau$ (en $\\text{s}$) pour $R = 1000\\,\\Omega$ et $C = 2\\text{ mF}$ ($2 \\times 10^{-3}\\text{ F}$) ?", en: "Time constant $\\tau$ (s) for $1000\\,\\Omega, 2\\text{ mF}$?" }, answers: ["2"], hint: { fr: "$1000 \\times 0{,}002$.", en: "$2$." }, solution: { fr: "$2\\text{ s}$.", en: "$2$." } },
                  { question: { fr: "Constante $\\tau$ (en $\\text{ms}$) pour $R = 10\\text{ k}\\Omega$ et $C = 5\\,\\mu\\text{F}$ ?", en: "$\\tau$ (ms) for $10\\text{ k}\\Omega, 5\\,\\mu\\text{F}$?" }, answers: ["50"], hint: { fr: "$10^4 \\times 5\\cdot 10^{-6} = 0{,}05\\text{ s} = 50\\text{ ms}$.", en: "$50$." }, solution: { fr: "$50\\text{ ms}$.", en: "$50$." } },
                  { question: { fr: "En charge avec $E = 10\\text{ V}$, valeur approchée de $u_C(\\tau)$ (en $\\text{V}$, avec $1 - e^{-1} \\approx 0{,}63$) ?", en: "Approx $u_C(\\tau)$ (V) during charge with $E = 10\\text{ V}$?" }, answers: ["6.3"], hint: { fr: "$0{,}63 \\times 10$.", en: "$6.3$." }, solution: { fr: "$6{,}3\\text{ V}$.", en: "$6.3$." } },
                  { question: { fr: "En décharge depuis $E = 10\\text{ V}$, valeur approchée de $u_C(\\tau)$ ($e^{-1} \\approx 0{,}37$) ?", en: "Approx $u_C(\\tau)$ during discharge from $10\\text{ V}$?" }, answers: ["3.7"], hint: { fr: "$0{,}37 \\times 10$.", en: "$3.7$." }, solution: { fr: "$3{,}7\\text{ V}$.", en: "$3.7$." } },
                  { question: { fr: "Durée pratique $5\\tau$ (en $\\text{s}$) de charge si $\\tau = 0{,}4\\text{ s}$ ?", en: "Practical charging time $5\\tau$ (s) for $\\tau = 0.4\\text{ s}$?" }, answers: ["2"], hint: { fr: "$5 \\times 0{,}4$.", en: "$2$." }, solution: { fr: "$2\\text{ s}$.", en: "$2$." } },
                  { question: { fr: "Énergie stockée $E_e = \\frac{1}{2} C u_C^2$ (en $\\text{J}$) pour $C = 2\\text{ F}$ et $u_C = 5\\text{ V}$ ?", en: "Stored energy $\\frac{1}{2}Cu_C^2$ (J) for $C=2\\text{ F}, u_C=5\\text{ V}$?" }, answers: ["25"], hint: { fr: "$\\frac{1}{2} \\times 2 \\times 25$.", en: "$25$." }, solution: { fr: "$25\\text{ J}$.", en: "$25$." } },
                  { question: { fr: "Courant en régime permanent ($t \\to +\\infty$) dans un circuit RC série alimenté en continu $E$ ?", en: "Steady-state DC current in a series RC circuit?" }, answers: ["0"], hint: { fr: "Condensateur = interrupteur ouvert en continu.", en: "$0$." }, solution: { fr: "$0\\text{ A}$.", en: "$0$." } },
                  { question: { fr: "Charge $q = C u_C$ (en $\\text{mC}$) si $C = 4\\text{ mF}$ et $u_C = 6\\text{ V}$ ?", en: "Charge $q$ (mC) for $4\\text{ mF}, 6\\text{ V}$?" }, answers: ["24"], hint: { fr: "$4 \\times 6$.", en: "$24$." }, solution: { fr: "$24\\text{ mC}$.", en: "$24$." } },
                  { question: { fr: "Capacité $C$ (en $\\mu\\text{F}$) si $\\tau = 0{,}2\\text{ s}$ et $R = 4\\text{ k}\\Omega$ ?", en: "Capacitance $C$ ($\\mu\\text{F}$) if $\\tau=0.2\\text{ s}, R=4\\text{ k}\\Omega$?" }, answers: ["50"], hint: { fr: "$0{,}2 / 4000 = 50 \\times 10^{-6}\\text{ F}$.", en: "$50$." }, solution: { fr: "$50\\,\\mu\\text{F}$.", en: "$50$." } },
                  { question: { fr: "Courant initial $i(0^+)$ (en $\\text{mA}$) lors de la charge sous $E = 12\\text{ V}$ avec $R = 600\\,\\Omega$ ?", en: "Initial current (mA) for $E=12\\text{ V}, R=600\\,\\Omega$?" }, answers: ["20"], hint: { fr: "$12 / 600 = 0{,}02\\text{ A}$.", en: "$20$." }, solution: { fr: "$20\\text{ mA}$.", en: "$20$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$\\tau$ (en $\\text{s}$) pour $R = 500\\,\\Omega$ et $C = 6\\text{ mF}$ ?", en: "$\\tau$ (s) for $500\\,\\Omega, 6\\text{ mF}$?" }, answers: ["3"], hint: { fr: "$500 \\times 0{,}006$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Résistance $R$ (en $\\Omega$) si $\\tau = 0{,}5\\text{ s}$ et $C = 1\\text{ mF}$ ?", en: "Find $R$ if $\\tau=0.5\\text{ s}, C=1\\text{ mF}$." }, answers: ["500"], hint: { fr: "$0{,}5 / 0{,}001$.", en: "$500$." }, solution: { fr: "$500$.", en: "$500$." } },
              { question: { fr: "Énergie $\\frac{1}{2} C E^2$ (en $\\text{mJ}$) pour $C = 2\\text{ mF}$ et $E = 10\\text{ V}$ ?", en: "Stored energy (mJ) for $2\\text{ mF}, 10\\text{ V}$?" }, answers: ["100"], hint: { fr: "$\\frac{1}{2} \\times 2 \\times 100$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
              { question: { fr: "En charge ($E = 20\\text{ V}$), valeur approchée de $u_C(\\tau)$ (avec $0{,}63 E$) ?", en: "Approx $u_C(\\tau)$ for $E=20\\text{ V}$?" }, answers: ["12.6"], hint: { fr: "$0{,}63 \\times 20$.", en: "$12.6$." }, solution: { fr: "$12{,}6$.", en: "$12.6$." } },
              { question: { fr: "Courant initial $i(0^+)$ (en $\\text{mA}$) pour $E = 9\\text{ V}$ et $R = 300\\,\\Omega$ ?", en: "Initial current (mA) for $9\\text{ V}, 300\\,\\Omega$?" }, answers: ["30"], hint: { fr: "$9 / 300 = 0{,}03\\text{ A}$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } }
            ]
          },
          {
            id: "term-pc-thermo",
            title: { fr: "Premier principe de la thermodynamique et transferts thermiques", en: "First Law of Thermodynamics & Heat Transfer" },
            subtitle: { fr: "$\\Delta U = W + Q$, capacité thermique $mc\\Delta T$, flux thermique et résistance thermique", en: "$\\Delta U = W + Q$, specific heat & thermal resistance" },
            diagram: "thermo-1er",
            sections: [
              {
                title: { fr: "1. Premier principe, capacité thermique et résistance thermique", en: "1. First Law, Specific Heat & Thermal Resistance" },
                content: {
                  fr: "**Premier principe (système fermé au repos macroscopique) :**\n$$\\Delta U = W + Q$$\nPour un solide ou liquide incompressible de masse $m$ et capacité thermique massique $c$ (eau : $c \\approx 4{,}18\\text{ kJ}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$), sans changement d'état :\n$$\\Delta U = m \\cdot c \\cdot (T_f - T_i).$$\n**Transfert thermique en régime stationnaire :**\nLe flux thermique $\\Phi = \\frac{Q}{\\Delta t}$ (en $\\text{W}$) traversant une paroi de résistance thermique $R_{th}$ (en $\\text{K}\\cdot\\text{W}^{-1}$) vaut $\\Phi = \\frac{T_1 - T_2}{R_{th}}$.",
                  en: "**1st Law:** $\\Delta U = W + Q$. **Incompressible heating:** $\\Delta U = m c \\Delta T$. **Steady heat flux:** $\\Phi = (T_1 - T_2)/R_{th}$."
                },
                tip: {
                  fr: "Un écart de température $\\Delta T$ a la **même valeur** en degrés Celsius ($^\\circ\\text{C}$) et en kelvins ($\\text{K}$) !",
                  en: "A temperature difference $\\Delta T$ has the exact same numeric value in $^\\circ\\text{C}$ and in $\\text{K}$!"
                },
                formula: "$$\\Delta U = W + Q \\quad ; \\quad \\Delta U = m c \\Delta T \\quad ; \\quad \\Phi = \\frac{T_1 - T_2}{R_{th}}$$",
                example: {
                  problem: { fr: "Un mur de résistance thermique $R_{th} = 0{,}05\\text{ K}\\cdot\\text{W}^{-1}$ sépare l'intérieur à $20^\\circ\\text{C}$ de l'extérieur à $5^\\circ\\text{C}$. Calculer le flux thermique $\\Phi$ (en $\\text{W}$).", en: "Wall with $R_{th} = 0.05\\text{ K/W}$ between $20^\\circ\\text{C}$ and $5^\\circ\\text{C}$. Find heat flux $\\Phi$ (W)." },
                  steps: [
                    { title: { fr: "Calculer $\\Delta T$", en: "Compute $\\Delta T$" }, detail: { fr: "$\\Delta T = 20 - 5 = 15\\text{ K}$.", en: "$\\Delta T = 15\\text{ K}$." } },
                    { title: { fr: "Calculer le flux $\\Phi$", en: "Compute $\\Phi$" }, detail: { fr: "$\\Phi = \\frac{15}{0{,}05} = 300\\text{ W}$.", en: "$\\Phi = 300\\text{ W}$." } }
                  ],
                  conclusion: { fr: "Le mur perd une puissance thermique de $\\Phi = 300\\text{ W}$.", en: "$\\Phi = 300\\text{ W}$." }
                },
                exercises: [
                  { question: { fr: "Calculer $\\Delta U$ (en $\\text{J}$) si un système reçoit $W = 120\\text{ J}$ et cède $Q = -40\\text{ J}$.", en: "Find $\\Delta U$ if $W=120\\text{ J}, Q=-40\\text{ J}$." }, answers: ["80"], hint: { fr: "$120 + (-40)$.", en: "$80$." }, solution: { fr: "$80\\text{ J}$.", en: "$80$." } },
                  { question: { fr: "Chaleur $Q$ (en $\\text{kJ}$) pour chauffer $2\\text{ kg}$ d'eau ($c = 4{,}2\\text{ kJ}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) de $20^\\circ\\text{C}$ à $30^\\circ\\text{C}$ ?", en: "Heat (kJ) to warm $2\\text{ kg}$ water ($c=4.2$) by $10\\text{ K}$?" }, answers: ["84"], hint: { fr: "$2 \\times 4{,}2 \\times 10$.", en: "$84$." }, solution: { fr: "$84\\text{ kJ}$.", en: "$84$." } },
                  { question: { fr: "Flux thermique $\\Phi$ (en $\\text{W}$) si $T_1 = 22^\\circ\\text{C}$, $T_2 = 2^\\circ\\text{C}$ et $R_{th} = 0{,}1\\text{ K}\\cdot\\text{W}^{-1}$ ?", en: "Heat flux (W) for $\\Delta T = 20\\text{ K}, R_{th}=0.1$?" }, answers: ["200"], hint: { fr: "$20 / 0{,}1$.", en: "$200$." }, solution: { fr: "$200\\text{ W}$.", en: "$200$." } },
                  { question: { fr: "Résistance thermique équivalente (en $\\text{K}\\cdot\\text{W}^{-1}$) de deux couches en série $R_1 = 0{,}04$ et $R_2 = 0{,}06$ ?", en: "Series thermal resistance of $0.04$ and $0.06$?" }, answers: ["0.1", "1/10"], hint: { fr: "En série, les résistances thermiques s'additionnent.", en: "$0.1$." }, solution: { fr: "$0{,}1\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.1$." } },
                  { question: { fr: "Convertir $27^\\circ\\text{C}$ en kelvins (avec $T(\\text{K}) = \\theta + 273$) ?", en: "Convert $27^\\circ\\text{C}$ to Kelvin ($+273$)?" }, answers: ["300"], hint: { fr: "$27 + 273$.", en: "$300$." }, solution: { fr: "$300\\text{ K}$.", en: "$300$." } },
                  { question: { fr: "Énergie $Q$ (en $\\text{J}$) transférée en $10\\text{ s}$ par un flux $\\Phi = 50\\text{ W}$ ?", en: "Heat $Q$ (J) in $10\\text{ s}$ at $50\\text{ W}$?" }, answers: ["500"], hint: { fr: "$50 \\times 10$.", en: "$500$." }, solution: { fr: "$500\\text{ J}$.", en: "$500$." } },
                  { question: { fr: "Si une transformation est adiabatique ($Q = 0$) et reçoit $W = 250\\text{ J}$, valeur de $\\Delta U$ (en $\\text{J}$) ?", en: "Adiabatic process receiving $W = 250\\text{ J}$. Find $\\Delta U$." }, answers: ["250"], hint: { fr: "$\\Delta U = W$.", en: "$250$." }, solution: { fr: "$250\\text{ J}$.", en: "$250$." } },
                  { question: { fr: "Si $P = 2000\\text{ W}$ chauffe un liquide pendant $30\\text{ s}$, énergie fournie (en $\\text{kJ}$) ?", en: "Energy (kJ) supplied by $2000\\text{ W}$ for $30\\text{ s}$?" }, answers: ["60"], hint: { fr: "$2\\text{ kW} \\times 30\\text{ s}$.", en: "$60$." }, solution: { fr: "$60\\text{ kJ}$.", en: "$60$." } },
                  { question: { fr: "Variation $\\Delta U$ d'un système isolé ($W = 0, Q = 0$) ?", en: "$\\Delta U$ of an isolated system?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0\\text{ J}$.", en: "$0$." } },
                  { question: { fr: "Si $\\Delta U = 400\\text{ J}$ et $Q = 150\\text{ J}$, calculer $W$ (en $\\text{J}$).", en: "If $\\Delta U = 400\\text{ J}, Q = 150\\text{ J}$, find $W$." }, answers: ["250"], hint: { fr: "$400 - 150$.", en: "$250$." }, solution: { fr: "$250\\text{ J}$.", en: "$250$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Calculer $\\Delta U$ (en $\\text{J}$) si $W = -50\\text{ J}$ et $Q = 180\\text{ J}$.", en: "Find $\\Delta U$ for $W=-50, Q=180$." }, answers: ["130"], hint: { fr: "$180 - 50$.", en: "$130$." }, solution: { fr: "$130$.", en: "$130$." } },
              { question: { fr: "Flux $\\Phi$ (en $\\text{W}$) pour $\\Delta T = 12\\text{ K}$ et $R_{th} = 0{,}04\\text{ K}\\cdot\\text{W}^{-1}$ ?", en: "Flux for $\\Delta T=12, R_{th}=0.04$?" }, answers: ["300"], hint: { fr: "$12 / 0{,}04$.", en: "$300$." }, solution: { fr: "$300$.", en: "$300$." } },
              { question: { fr: "$Q$ (en $\\text{kJ}$) pour chauffer $1\\text{ kg}$ ($c = 4\\text{ kJ}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) de $15^\\circ\\text{C}$ à $40^\\circ\\text{C}$ ?", en: "Heat (kJ) for $1\\text{ kg}, c=4, \\Delta T=25\\text{ K}$?" }, answers: ["100"], hint: { fr: "$1 \\times 4 \\times 25$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
              { question: { fr: "Convertir $100^\\circ\\text{C}$ en kelvins ($+273$) ?", en: "Convert $100^\\circ\\text{C}$ to K ($+273$)?" }, answers: ["373"], hint: { fr: "$373$.", en: "$373$." }, solution: { fr: "$373$.", en: "$373$." } },
              { question: { fr: "$R_{th}$ totale de deux parois en série $0{,}08$ et $0{,}12\\text{ K}\\cdot\\text{W}^{-1}$ ?", en: "Total $R_{th}$ of $0.08$ and $0.12$ in series?" }, answers: ["0.2", "1/5"], hint: { fr: "$0{,}08 + 0{,}12$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } }
            ]
          },
          {
            id: "term-pc-diffraction",
            title: { fr: "Diffraction, interférences et effet Doppler", en: "Diffraction, Interference & Doppler Effect" },
            subtitle: { fr: "$\\theta = \\lambda/a$, $L = 2\\lambda D/a$, interfrange $i = \\lambda D / b$ et décalage Doppler", en: "Single-slit diffraction, Young's fringes & Doppler" },
            diagram: "diffraction",
            sections: [
              {
                title: { fr: "1. Diffraction par une fente, interférences d'Young et effet Doppler", en: "1. Single-Slit Diffraction, Interference & Doppler" },
                content: {
                  fr: "**Diffraction (obstacle ou fente de largeur $a$) :**\nDans l'approximation des petits angles, le demi-angle de diffraction vaut $\\theta = \\frac{\\lambda}{a}$ (en radians). Sur un écran à la distance $D$, la largeur de la tache centrale vaut :\n$$L = \\frac{2 \\lambda D}{a}.$$\n**Interférences lumineuses (fentes d'Young séparées de $b$) :**\nConstructives si la différence de marche $\\delta = k\\lambda$ ($k \\in \\mathbb{Z}$), destructives si $\\delta = (k + \\frac{1}{2})\\lambda$. L'interfrange vaut $i = \\frac{\\lambda D}{b}$.",
                  en: "**Diffraction:** $\\theta = \\lambda/a$, central width $L = 2\\lambda D/a$. **Interference:** constructive if $\\delta = k\\lambda$, fringe spacing $i = \\lambda D / b$."
                },
                tip: {
                  fr: "Plus la fente $a$ est **étroite**, plus la tache centrale $L = \\frac{2\\lambda D}{a}$ est **large** (proportionnalité inverse) !",
                  en: "A narrower slit $a$ creates a wider central diffraction fringe $L$!"
                },
                formula: "$$\\theta = \\frac{\\lambda}{a} \\quad ; \\quad L = \\frac{2\\lambda D}{a} \\quad ; \\quad i = \\frac{\\lambda D}{b}$$",
                example: {
                  problem: { fr: "Un laser $\\lambda = 600\\text{ nm}$ éclaire une fente de largeur $a = 0{,}10\\text{ mm}$. L'écran est à $D = 2{,}0\\text{ m}$. Calculer la largeur $L$ (en $\\text{mm}$) de la tache centrale.", en: "Laser $\\lambda = 600\\text{ nm}$, slit $a = 0.10\\text{ mm}$, $D = 2.0\\text{ m}$. Find central width $L$ (mm)." },
                  steps: [
                    { title: { fr: "Convertir en mètres", en: "Convert to meters" }, detail: { fr: "$\\lambda = 6 \\times 10^{-7}\\text{ m}$, $a = 10^{-4}\\text{ m}$, $D = 2\\text{ m}$.", en: "$\\lambda = 6\\times 10^{-7}\\text{ m}, a = 10^{-4}\\text{ m}$." } },
                    { title: { fr: "Appliquer $L = 2\\lambda D / a$", en: "Compute $L$" }, detail: { fr: "$L = \\frac{2 \\times 6 \\times 10^{-7} \\times 2}{10^{-4}} = 24 \\times 10^{-3}\\text{ m} = 24\\text{ mm}$.", en: "$L = 24\\text{ mm}$." } }
                  ],
                  conclusion: { fr: "$L = 24\\text{ mm}$.", en: "$L = 24\\text{ mm}$." }
                },
                exercises: [
                  { question: { fr: "Si $\\lambda = 500\\text{ nm}$ et $a = 0{,}1\\text{ mm}$, calculer $\\theta = \\lambda / a$ (en $\\text{mrad}$).", en: "Find $\\theta$ (mrad) for $\\lambda=500\\text{ nm}, a=0.1\\text{ mm}$." }, answers: ["5"], hint: { fr: "$5\\times 10^{-7} / 10^{-4} = 5 \\times 10^{-3}\\text{ rad}$.", en: "$5$." }, solution: { fr: "$5\\text{ mrad}$.", en: "$5$." } },
                  { question: { fr: "Largeur $L$ (en $\\text{mm}$) si $\\theta = 5\\text{ mrad}$ et $D = 2\\text{ m}$ ($L = 2 D \\theta$) ?", en: "Width $L$ (mm) if $\\theta = 5\\text{ mrad}, D = 2\\text{ m}$?" }, answers: ["20"], hint: { fr: "$2 \\times 2 \\times 5\\text{ mm}$.", en: "$20$." }, solution: { fr: "$20\\text{ mm}$.", en: "$20$." } },
                  { question: { fr: "Si on divise la largeur de la fente $a$ par $2$, par combien est multipliée $L$ ?", en: "If slit width $a$ is halved, $L$ multiplies by?" }, answers: ["2"], hint: { fr: "$L \\propto 1/a$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Interfrange $i = \\lambda D / b$ (en $\\text{mm}$) pour $\\lambda = 600\\text{ nm}$, $D = 2\\text{ m}$, $b = 0{,}3\\text{ mm}$ ?", en: "Fringe spacing $i$ (mm) for $\\lambda=600\\text{ nm}, D=2\\text{ m}, b=0.3\\text{ mm}$?" }, answers: ["4"], hint: { fr: "$6\\times 10^{-7} \\times 2 / (3\\times 10^{-4}) = 4\\times 10^{-3}\\text{ m}$.", en: "$4$." }, solution: { fr: "$4\\text{ mm}$.", en: "$4$." } },
                  { question: { fr: "On mesure $5$ interfranges égaux à $15\\text{ mm}$. Que vaut l'interfrange $i$ (en $\\text{mm}$) ?", en: "$5$ fringe spacings measure $15\\text{ mm}$. Find $i$ (mm)." }, answers: ["3"], hint: { fr: "$15 / 5$.", en: "$3$." }, solution: { fr: "$3\\text{ mm}$.", en: "$3$." } },
                  { question: { fr: "Pour $\\delta = 3\\lambda$, les interférences sont-elles constructives (1) ou destructives (0) ?", en: "For $\\delta = 3\\lambda$, constructive (1) or destructive (0)?" }, answers: ["1"], hint: { fr: "Multiple entier $k = 3$.", en: "$1$." }, solution: { fr: "Constructives ($1$).", en: "$1$." } },
                  { question: { fr: "Pour $\\delta = 2{,}5\\lambda$, constructives (1) ou destructives (0) ?", en: "For $\\delta = 2.5\\lambda$, constructive (1) or destructive (0)?" }, answers: ["0"], hint: { fr: "Demi-entier $(2 + 1/2)\\lambda$.", en: "$0$." }, solution: { fr: "Destructives ($0$).", en: "$0$." } },
                  { question: { fr: "Effet Doppler : une source sonore ($f_e = 600\\text{ Hz}$) s'approche à $v_s$ telle que $f_r = f_e \\frac{v}{v - v_s}$ avec $v = 340, v_s = 40$. Calculer $f_r$ (en $\\text{Hz}$).", en: "Doppler approaching: $f_e=600, v=340, v_s=40$. Find $f_r$." }, answers: ["680"], hint: { fr: "$600 \\times 340 / 300$.", en: "$680$." }, solution: { fr: "$680\\text{ Hz}$.", en: "$680$." } },
                  { question: { fr: "Largeur $a$ (en $\\text{mm}$) si $\\lambda = 600\\text{ nm}$, $D = 1\\text{ m}$ et $L = 12\\text{ mm}$ ?", en: "Slit width $a$ (mm) if $\\lambda=600\\text{ nm}, D=1\\text{ m}, L=12\\text{ mm}$?" }, answers: ["0.1", "1/10"], hint: { fr: "$a = 2\\lambda D / L = 1{,}2\\times 10^{-6} / 0{,}012$.", en: "$0.1$." }, solution: { fr: "$0{,}1\\text{ mm}$.", en: "$0.1$." } },
                  { question: { fr: "Si on double la distance $D$ fente-écran, par combien est multipliée l'interfrange $i$ ?", en: "If screen distance $D$ doubles, $i$ multiplies by?" }, answers: ["2"], hint: { fr: "$i \\propto D$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Largeur $L$ (en $\\text{mm}$) pour $\\lambda = 500\\text{ nm}$, $a = 0{,}05\\text{ mm}$, $D = 1\\text{ m}$ ?", en: "Central width $L$ (mm) for $500\\text{ nm}, 0.05\\text{ mm}, 1\\text{ m}$?" }, answers: ["20"], hint: { fr: "$2 \\times 5\\cdot 10^{-7} / (5\\cdot 10^{-5}) = 0{,}02\\text{ m}$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
              { question: { fr: "Interfrange $i$ (en $\\text{mm}$) pour $\\lambda = 500\\text{ nm}$, $D = 3\\text{ m}$, $b = 0{,}5\\text{ mm}$ ?", en: "Fringe spacing $i$ (mm) for $500\\text{ nm}, 3\\text{ m}, 0.5\\text{ mm}$?" }, answers: ["3"], hint: { fr: "$1{,}5\\cdot 10^{-6} / (5\\cdot 10^{-4})$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Angle $\\theta$ (en $\\text{mrad}$) si $\\lambda = 600\\text{ nm}$ et $a = 0{,}2\\text{ mm}$ ?", en: "Angle $\\theta$ (mrad) for $600\\text{ nm}, 0.2\\text{ mm}$?" }, answers: ["3"], hint: { fr: "$6\\cdot 10^{-7} / (2\\cdot 10^{-4})$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Pour $\\delta = 4{,}5\\lambda$, constructives (1) ou destructives (0) ?", en: "For $\\delta = 4.5\\lambda$: constructive (1) or destructive (0)?" }, answers: ["0"], hint: { fr: "Destructives.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
              { question: { fr: "Doppler (source qui s'éloigne : $f_r = f_e \\frac{v}{v + v_s}$) avec $f_e = 400\\text{ Hz}, v = 340, v_s = 60$. Calculer $f_r$.", en: "Receding Doppler: $f_e=400, v=340, v_s=60$. Find $f_r$." }, answers: ["340"], hint: { fr: "$400 \\times 340 / 400$.", en: "$340$." }, solution: { fr: "$340$.", en: "$340$." } }
            ]
          }
        ]
      }
    ]
  }
];
