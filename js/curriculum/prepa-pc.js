// Prépa Physique-Chimie Curriculum: MPSI (3), PCSI (3), MP (3), PC (3), PSI (3) = 15 chapters (3 * 800 XP = 2400 XP = Légende per track!)
window.CurriculumPC_Prepa = [
  // =========================================================================
  // PRÉPA SUP — MPSI (3 chapitres)
  // =========================================================================
  {
    id: "mpsi",
    cycle: "prepa",
    name: { fr: "Prépa Sup — MPSI (Physique)", en: "CPGE Year 1 — MPSI (Physics)" },
    shortName: { fr: "MPSI", en: "MPSI" },
    themes: [
      {
        id: "mpsi-pc-meca-elec",
        name: { fr: "Oscillateurs, Mécanique & Thermo", en: "Oscillators, Mechanics & Thermo" },
        icon: "⚙",
        chapters: [
          {
            id: "mpsi-pc-oscillateurs",
            title: { fr: "Oscillateur harmonique et circuit RLC amorti", en: "Harmonic Oscillator & Damped RLC Circuit" },
            subtitle: { fr: "Forme canonique $\\ddot{x} + \\frac{\\omega_0}{Q}\\dot{x} + \\omega_0^2 x = 0$, pulsation $\\omega_0$ et facteur de qualité $Q$", en: "Canonical 2nd-order ODE, $\\omega_0$ & quality factor $Q$" },
            diagram: "oscillateur-rlc",
            sections: [
              {
                title: { fr: "1. Forme canonique et régimes transitoires d'ordre 2", en: "1. Canonical 2nd-Order Form & Transient Regimes" },
                content: {
                  fr: "**Forme canonique universelle (mécanique masse-ressort ou circuit RLC série) :**\n$$\\ddot{x} + \\frac{\\omega_0}{Q}\\dot{x} + \\omega_0^2 x = \\omega_0^2 x_{\\text{éq}}$$\n- **Masse-ressort :** $\\omega_0 = \\sqrt{\\frac{k}{m}}$ · **RLC série :** $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ et $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{L\\omega_0}{R}$.\n\n**Discussion selon le facteur de qualité $Q$ (discriminant $\\Delta = \\omega_0^2(\\frac{1}{Q^2} - 4)$) :**\n- **$Q > \\frac{1}{2}$** : régime **pseudo-périodique** (oscillations amorties).\n- **$Q = \\frac{1}{2}$** : régime **critique** (retour à l'équilibre le plus rapide sans dépasser).\n- **$Q < \\frac{1}{2}$** : régime **apériodique**.",
                  en: "**Canonical 2nd-order ODE:** $\\ddot{x} + \\frac{\\omega_0}{Q}\\dot{x} + \\omega_0^2 x = 0$. Underdamped ($Q>1/2$), critical ($Q=1/2$), overdamped ($Q<1/2$)."
                },
                tip: {
                  fr: "En RLC série, la résistance critique vaut $R_c = 2\\sqrt{\\frac{L}{C}}$ (qui correspond exactement à $Q = 1/2$) !",
                  en: "In a series RLC circuit, critical damping occurs at $R_c = 2\\sqrt{L/C}$ ($Q = 1/2$)!"
                },
                formula: "$$\\ddot{u}_C + \\frac{\\omega_0}{Q}\\dot{u}_C + \\omega_0^2 u_C = \\omega_0^2 E \\quad ; \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}} \\quad ; \\quad Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$$",
                example: {
                  problem: { fr: "Un circuit RLC série a $L = 0{,}1\\text{ H}$, $C = 10\\,\\mu\\text{F}$ et $R = 20\\,\\Omega$. Calculer $\\omega_0$ et $Q$ puis préciser le régime.", en: "Series RLC with $L=0.1\\text{ H}, C=10\\,\\mu\\text{F}, R=20\\,\\Omega$. Find $\\omega_0$, $Q$ and regime." },
                  steps: [
                    { title: { fr: "Calculer $\\omega_0 = 1/\\sqrt{LC}$", en: "Compute $\\omega_0$" }, detail: { fr: "$LC = 0{,}1 \\times 10^{-5} = 10^{-6}\\text{ s}^2 \\implies \\omega_0 = 1000\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$\\omega_0 = 1000\\text{ rad/s}$." } },
                    { title: { fr: "Calculer $Q = L\\omega_0 / R$", en: "Compute $Q$" }, detail: { fr: "$Q = \\frac{0{,}1 \\times 1000}{20} = 5 > 0{,}5$ : régime **pseudo-périodique**.", en: "$Q = 5 > 0.5$ (underdamped)." } }
                  ],
                  conclusion: { fr: "$\\omega_0 = 1000\\text{ rad}\\cdot\\text{s}^{-1}$, $Q = 5$ (pseudo-périodique).", en: "$\\omega_0 = 1000\\text{ rad/s}$, $Q = 5$." }
                },
                exercises: [
                  { question: { fr: "Pulsation propre $\\omega_0$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) pour $k = 100\\text{ N}\\cdot\\text{m}^{-1}$ et $m = 4\\text{ kg}$ ?", en: "Natural frequency $\\omega_0$ for $k=100, m=4$?" }, answers: ["5"], hint: { fr: "$\\sqrt{100/4}$.", en: "$5$." }, solution: { fr: "$5\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$5$." } },
                  { question: { fr: "Pulsation $\\omega_0$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un circuit LC avec $L = 0{,}01\\text{ H}$ et $C = 100\\,\\mu\\text{F}$ ?", en: "$\\omega_0$ for $L=0.01\\text{ H}, C=100\\,\\mu\\text{F}$?" }, answers: ["1000"], hint: { fr: "$LC = 10^{-6}$.", en: "$1000$." }, solution: { fr: "$1000\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$1000$." } },
                  { question: { fr: "Facteur de qualité $Q$ pour $L = 0{,}1\\text{ H}$, $\\omega_0 = 500\\text{ rad}\\cdot\\text{s}^{-1}$ et $R = 10\\,\\Omega$ ?", en: "Quality factor $Q$ for $L=0.1, \\omega_0=500, R=10$?" }, answers: ["5"], hint: { fr: "$L\\omega_0 / R$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                  { question: { fr: "Valeur de $Q$ correspondant au régime **critique** ?", en: "Value of $Q$ for critical damping?" }, answers: ["0.5", "1/2"], hint: { fr: "$1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
                  { question: { fr: "Résistance critique $R_c = 2\\sqrt{L/C}$ (en $\\Omega$) si $L = 0{,}04\\text{ H}$ et $C = 100\\,\\mu\\text{F}$ ?", en: "Critical resistance $R_c$ for $L=0.04, C=100\\,\\mu\\text{F}$?" }, answers: ["40"], hint: { fr: "$2\\sqrt{400} = 40$.", en: "$40$." }, solution: { fr: "$40\\,\\Omega$.", en: "$40$." } },
                  { question: { fr: "Énergie potentielle élastique $\\frac{1}{2}k x^2$ (en $\\text{J}$) pour $k = 50\\text{ N}\\cdot\\text{m}^{-1}$ et $x = 0{,}2\\text{ m}$ ?", en: "Spring energy for $k=50, x=0.2\\text{ m}$?" }, answers: ["1"], hint: { fr: "$25 \\times 0{,}04$.", en: "$1$." }, solution: { fr: "$1\\text{ J}$.", en: "$1$." } },
                  { question: { fr: "Énergie magnétique $\\frac{1}{2} L i^2$ (en $\\text{J}$) pour $L = 0{,}5\\text{ H}$ et $i = 2\\text{ A}$ ?", en: "Inductor energy for $L=0.5\\text{ H}, i=2\\text{ A}$?" }, answers: ["1"], hint: { fr: "$0{,}25 \\times 4$.", en: "$1$." }, solution: { fr: "$1\\text{ J}$.", en: "$1$." } },
                  { question: { fr: "Si $\\omega_0 = 2\\pi \\times 50\\text{ rad}\\cdot\\text{s}^{-1}$, quelle est la fréquence propre $f_0$ (en $\\text{Hz}$) ?", en: "Natural frequency $f_0$ if $\\omega_0 = 100\\pi$?" }, answers: ["50"], hint: { fr: "$\\omega_0 / (2\\pi)$.", en: "$50$." }, solution: { fr: "$50\\text{ Hz}$.", en: "$50$." } },
                  { question: { fr: "Si on quadruple la masse $m$ d'un ressort, par combien est multipliée la période $T_0 = 2\\pi\\sqrt{m/k}$ ?", en: "If mass $m$ quadruples, period $T_0$ multiplies by?" }, answers: ["2"], hint: { fr: "$\\sqrt{4} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Allongement à l'équilibre $\\Delta \\ell_{\\text{éq}} = mg/k$ (en $\\text{m}$) pour $m = 2\\text{ kg}, g = 10, k = 100$ ?", en: "Equilibrium stretch $mg/k$ for $m=2, g=10, k=100$?" }, answers: ["0.2", "1/5"], hint: { fr: "$20 / 100$.", en: "$0.2$." }, solution: { fr: "$0{,}2\\text{ m}$.", en: "$0.2$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$\\omega_0$ pour $k = 36\\text{ N}\\cdot\\text{m}^{-1}$ et $m = 4\\text{ kg}$ ?", en: "$\\omega_0$ for $k=36, m=4$?" }, answers: ["3"], hint: { fr: "$\\sqrt{9}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "$Q$ pour $L = 0{,}2\\text{ H}, \\omega_0 = 200, R = 8\\,\\Omega$ ?", en: "$Q$ for $L=0.2, \\omega_0=200, R=8$?" }, answers: ["5"], hint: { fr: "$40 / 8$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Résistance critique $R_c$ si $L = 0{,}01\\text{ H}$ et $C = 100\\,\\mu\\text{F}$ ?", en: "Critical $R_c$ for $L=0.01, C=100\\,\\mu\\text{F}$?" }, answers: ["20"], hint: { fr: "$2\\sqrt{100}$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
              { question: { fr: "Énergie $\\frac{1}{2}Li^2$ (en $\\text{J}$) pour $L = 0{,}4\\text{ H}$ et $i = 5\\text{ A}$ ?", en: "Magnetic energy for $L=0.4, i=5$?" }, answers: ["5"], hint: { fr: "$0{,}2 \\times 25$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Pour $Q = 3$, le régime est pseudo-périodique (1) ou apériodique (0) ?", en: "For $Q=3$: underdamped (1) or overdamped (0)?" }, answers: ["1"], hint: { fr: "$3 > 0{,}5$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
            ]
          },
          {
            id: "mpsi-pc-meca-force-centrale",
            title: { fr: "Moment cinétique et mouvements à force centrale", en: "Angular Momentum & Central Force Motion" },
            subtitle: { fr: "Théorème du moment cinétique, constante des aires $C = r^2\\dot{\\theta}$, Kepler et $E_{p,\\text{eff}}$", en: "Angular momentum conservation, area law & effective potential" },
            diagram: "kepler",
            sections: [
              {
                title: { fr: "1. Conservation du moment cinétique et lois de Kepler", en: "1. Angular Momentum Conservation & Kepler's Laws" },
                content: {
                  fr: "**Théorème du moment cinétique (TMC) en un point fixe $O$ :**\n$$\\frac{d\\vec{L}_O}{dt} = \\overrightarrow{\\mathcal{M}}_O(\\vec{F}) = \\overrightarrow{OM} \\wedge \\vec{F}.$$\nPour une **force centrale** ($\\vec{F}$ colinéaire à $\\overrightarrow{OM}$), $\\overrightarrow{\\mathcal{M}}_O(\\vec{F}) = \\vec{0}$, donc **$\\vec{L}_O = m r^2 \\dot{\\theta} \\,\\vec{u}_z$ est constant** ! Conséquences immédiates :\n1. Trajectoire **plane** ($\\perp \\vec{L}_O$).\n2. **Loi des aires** : $r^2 \\dot{\\theta} = C = \\text{cte}$.\n3. Pour un champ newtonien ($F = -\\frac{GMm}{r^2}$), l'énergie mécanique d'une orbite circulaire de rayon $r$ vaut $E_m = -\\frac{GMm}{2r} = -E_c$.",
                  en: "**Central force:** $\\vec{L}_O = \\text{const} \\implies$ planar motion and area law $r^2\\dot{\\theta} = C$. For circular orbit: $E_m = -E_c = -GMm/(2r)$."
                },
                tip: {
                  fr: "Pour une orbite circulaire gravitationnelle, retiens l'identité magique : $E_p = -2 E_c$ et $E_m = -E_c < 0$ (état lié) !",
                  en: "For a circular gravitational orbit: $E_p = -2 E_c$ and $E_m = -E_c < 0$!"
                },
                formula: "$$\\vec{L}_O = \\overrightarrow{OM} \\wedge m\\vec{v} = \\overrightarrow{\\text{cte}} \\quad ; \\quad r^2\\dot{\\theta} = C \\quad ; \\quad \\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM}$$",
                example: {
                  problem: { fr: "Une planète passe au périhélie à $r_P = 2\\text{ UA}$ avec $v_P = 40\\text{ km}\\cdot\\text{s}^{-1}$. À l'aphélie $r_A = 8\\text{ UA}$, calculer sa vitesse $v_A$.", en: "Perihelion $r_P = 2\\text{ AU}, v_P = 40\\text{ km/s}$. Find speed $v_A$ at aphelion $r_A = 8\\text{ AU}$." },
                  steps: [
                    { title: { fr: "Utiliser la conservation de $L_O$", en: "Use conservation of $L_O$" }, detail: { fr: "Aux apsides, $\\vec{v} \\perp \\overrightarrow{OM}$, donc $r_P v_P = r_A v_A$.", en: "$r_P v_P = r_A v_A$." } },
                    { title: { fr: "Calculer $v_A$", en: "Solve for $v_A$" }, detail: { fr: "$v_A = \\frac{r_P}{r_A} v_P = \\frac{2}{8} \\times 40 = 10\\text{ km}\\cdot\\text{s}^{-1}$.", en: "$v_A = 10\\text{ km/s}$." } }
                  ],
                  conclusion: { fr: "$v_A = 10\\text{ km}\\cdot\\text{s}^{-1}$.", en: "$v_A = 10\\text{ km/s}$." }
                },
                exercises: [
                  { question: { fr: "Si $r_P = 3, v_P = 30$ et $r_A = 9$, calculer $v_A$ (conservation de $r v$).", en: "Find $v_A$ if $r_P=3, v_P=30, r_A=9$." }, answers: ["10"], hint: { fr: "$3 \\times 30 / 9$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
                  { question: { fr: "Satellite en orbite circulaire avec $E_c = 50\\text{ MJ}$. Que vaut son énergie mécanique $E_m$ (en $\\text{MJ}$) ?", en: "Circular orbit with $E_c = 50\\text{ MJ}$. Find $E_m$ (MJ)." }, answers: ["-50"], hint: { fr: "$E_m = -E_c$.", en: "$-50$." }, solution: { fr: "$-50\\text{ MJ}$.", en: "$-50$." } },
                  { question: { fr: "Dans l'exercice précédent ($E_c = 50\\text{ MJ}$), que vaut $E_p$ (en $\\text{MJ}$) ?", en: "Above, find $E_p$ (MJ)." }, answers: ["-100"], hint: { fr: "$E_p = -2 E_c$.", en: "$-100$." }, solution: { fr: "$-100\\text{ MJ}$.", en: "$-100$." } },
                  { question: { fr: "Demi-grand axe $a = \\frac{r_P + r_A}{2}$ si $r_P = 4\\text{ UA}$ et $r_A = 12\\text{ UA}$ ?", en: "Semi-major axis $a$ if $r_P=4, r_A=12$?" }, answers: ["8"], hint: { fr: "$(4 + 12)/2$.", en: "$8$." }, solution: { fr: "$8\\text{ UA}$.", en: "$8$." } },
                  { question: { fr: "Excentricité $e = \\frac{r_A - r_P}{r_A + r_P}$ si $r_P = 4$ et $r_A = 12$ ?", en: "Eccentricity $e$ for $r_P=4, r_A=12$?" }, answers: ["0.5", "1/2"], hint: { fr: "$8 / 16$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
                  { question: { fr: "Constante des aires $C = r^2 \\dot{\\theta}$ pour $r = 2\\text{ m}$ et $\\dot{\\theta} = 3\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Area constant $C = r^2\\dot{\\theta}$ for $r=2, \\dot{\\theta}=3$?" }, answers: ["12"], hint: { fr: "$4 \\times 3$.", en: "$12$." }, solution: { fr: "$12\\text{ m}^2\\cdot\\text{s}^{-1}$.", en: "$12$." } },
                  { question: { fr: "Rapport $v_{\\text{lib}} / v_{\\text{circ}}$ (vitesse de libération sur vitesse circulaire au même rayon) au carré ?", en: "Square of escape/circular speed ratio $(v_{\\text{esc}}/v_{\\text{circ}})^2$?" }, answers: ["2"], hint: { fr: "$v_{\\text{lib}} = \\sqrt{2}\\,v_{\\text{circ}}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Moment cinétique $L_O = m r v$ (en $\\text{SI}$) pour $m = 2\\text{ kg}, r = 3\\text{ m}, v = 5\\text{ m}\\cdot\\text{s}^{-1}$ ($\\vec{v} \\perp \\vec{r}$) ?", en: "$L_O = mrv$ for $m=2, r=3, v=5$?" }, answers: ["30"], hint: { fr: "$2 \\times 3 \\times 5$.", en: "$30$." }, solution: { fr: "$30\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$.", en: "$30$." } },
                  { question: { fr: "Moment d'une force centrale $\\mathcal{M}_O(\\vec{F})$ au centre de force $O$ ?", en: "Torque of a central force about $O$?" }, answers: ["0"], hint: { fr: "$\\overrightarrow{OM} \\wedge \\vec{F} = \\vec{0}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Pour une trajectoire hyperbolique (état de diffusion), $E_m$ est-elle $> 0$ (1) ou $< 0$ (0) ?", en: "For hyperbolic unbound orbit, $E_m > 0$ (1) or $< 0$ (0)?" }, answers: ["1"], hint: { fr: "État libre : $E_m > 0$.", en: "$1$." }, solution: { fr: "$1$ ($E_m > 0$).", en: "$1$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Si $r_P = 1, v_P = 50$ et $r_A = 5$, calculer $v_A$.", en: "Find $v_A$ if $r_P=1, v_P=50, r_A=5$." }, answers: ["10"], hint: { fr: "$50 / 5$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
              { question: { fr: "Si $E_p = -80\\text{ MJ}$ en orbite circulaire, calculer $E_m$ (en $\\text{MJ}$).", en: "Circular orbit with $E_p = -80\\text{ MJ}$. Find $E_m$." }, answers: ["-40"], hint: { fr: "$E_m = E_p / 2$.", en: "$-40$." }, solution: { fr: "$-40$.", en: "$-40$." } },
              { question: { fr: "Demi-grand axe $a$ si $r_P = 3$ et $r_A = 7$ ?", en: "Semi-major axis for $r_P=3, r_A=7$?" }, answers: ["5"], hint: { fr: "$(3+7)/2$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Excentricité $e$ si $r_P = 3$ et $r_A = 7$ ?", en: "Eccentricity for $r_P=3, r_A=7$?" }, answers: ["0.4", "2/5"], hint: { fr: "$4 / 10$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } },
              { question: { fr: "Kepler : si $a$ est multiplié par $9$, par combien est multipliée $T$ ?", en: "If $a$ multiplies by $9$, $T$ multiplies by?" }, answers: ["27"], hint: { fr: "$9^{3/2} = 27$.", en: "$27$." }, solution: { fr: "$27$.", en: "$27$." } }
            ]
          },
          {
            id: "mpsi-pc-thermo-sup",
            title: { fr: "1er & 2ème principes de la thermo et machines thermiques", en: "1st & 2nd Laws of Thermodynamics & Heat Engines" },
            subtitle: { fr: "Gaz parfait, enthalpie $H$, entropie $\\Delta S = S_e + S_c$, rendement de Carnot", en: "Ideal gas, enthalpy, entropy & Carnot efficiency" },
            diagram: "carnot",
            sections: [
              {
                title: { fr: "1. Second principe, entropie et rendement de Carnot", en: "1. Second Law, Entropy & Carnot Efficiency" },
                content: {
                  fr: "**Second principe de la thermodynamique :**\nL'entropie $S$ est une fonction d'état extensive telle que $\\Delta S = S_e + S_c$ avec $S_c \\ge 0$ ($S_c = 0$ ssi la transformation est **réversible**). Pour un échange thermique à température de surface $T_{\\text{surf}}$, $S_e = \\frac{Q}{T_{\\text{surf}}}$.\n\n**Machine thermique ditherme (cycle entre $T_C$ et $T_F < T_C$) :**\n- **1er principe :** $W + Q_C + Q_F = 0$.\n- **2ème principe (Clausius) :** $\\frac{Q_C}{T_C} + \\frac{Q_F}{T_F} = -S_c \\le 0$.\n- **Rendement moteur maximal (Carnot) :** $\\eta = \\frac{-W}{Q_C} \\le \\eta_C = 1 - \\frac{T_F}{T_C}$.",
                  en: "**2nd Law:** $\\Delta S = S_e + S_c$ ($S_c \\ge 0$). **Carnot engine:** $\\eta \\le 1 - T_F / T_C$ (in Kelvin)."
                },
                tip: {
                  fr: "Convertis TOUJOURS $T_C$ et $T_F$ en **kelvins** avant de calculer le rendement de Carnot $1 - T_F / T_C$ !",
                  en: "Always convert temperatures to Kelvin before computing Carnot efficiency!"
                },
                formula: "$$\\Delta S = S_e + S_c \\; (S_c \\ge 0) \\quad ; \\quad \\eta_{\\text{moteur}} \\le 1 - \\frac{T_F}{T_C} \\quad ; \\quad e_{\\text{frigo}} \\le \\frac{T_F}{T_C - T_F}$$",
                example: {
                  problem: { fr: "Un moteur fonctionne entre $T_F = 300\\text{ K}$ et $T_C = 600\\text{ K}$. Calculer son rendement maximal de Carnot $\\eta_C$ et la puissance mécanique maximale si $Q_C = 1000\\text{ J}$.", en: "Engine between $300\\text{ K}$ and $600\\text{ K}$. Find Carnot efficiency and max work for $Q_C = 1000\\text{ J}$." },
                  steps: [
                    { title: { fr: "Rendement de Carnot", en: "Carnot efficiency" }, detail: { fr: "$\\eta_C = 1 - \\frac{300}{600} = 0{,}5$ ($50\\%$).", en: "$\\eta_C = 0.5$." } },
                    { title: { fr: "Travail utile maximal", en: "Max useful work" }, detail: { fr: "$-W_{\\max} = \\eta_C Q_C = 0{,}5 \\times 1000 = 500\\text{ J}$.", en: "$500\\text{ J}$." } }
                  ],
                  conclusion: { fr: "$\\eta_C = 0{,}5$ et $-W_{\\max} = 500\\text{ J}$.", en: "$\\eta_C = 0.5$, max work $500\\text{ J}$." }
                },
                exercises: [
                  { question: { fr: "Rendement de Carnot $\\eta_C$ entre $T_F = 300\\text{ K}$ et $T_C = 1200\\text{ K}$ ?", en: "Carnot efficiency between $300\\text{ K}$ and $1200\\text{ K}$?" }, answers: ["0.75", "3/4"], hint: { fr: "$1 - 300/1200$.", en: "$0.75$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
                  { question: { fr: "Rendement de Carnot entre $T_F = 300\\text{ K}$ et $T_C = 500\\text{ K}$ ?", en: "Carnot efficiency between $300\\text{ K}$ and $500\\text{ K}$?" }, answers: ["0.4", "2/5"], hint: { fr: "$1 - 3/5$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } },
                  { question: { fr: "Pour un moteur recevant $Q_C = 800\\text{ J}$ et cédant $Q_F = -500\\text{ J}$, calculer le travail utile $-W$ (en $\\text{J}$).", en: "Engine with $Q_C=800\\text{ J}, Q_F=-500\\text{ J}$. Useful work $-W$?" }, answers: ["300"], hint: { fr: "$W + Q_C + Q_F = 0$.", en: "$300$." }, solution: { fr: "$300\\text{ J}$.", en: "$300$." } },
                  { question: { fr: "COP maximal d'une pompe à chaleur $e_{\\text{PAC}} = \\frac{T_C}{T_C - T_F}$ entre $T_F = 270\\text{ K}$ et $T_C = 300\\text{ K}$ ?", en: "Max heat pump COP between $270\\text{ K}$ and $300\\text{ K}$?" }, answers: ["10"], hint: { fr: "$300 / 30$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
                  { question: { fr: "COP maximal d'un réfrigérateur $e_f = \\frac{T_F}{T_C - T_F}$ entre $270\\text{ K}$ et $300\\text{ K}$ ?", en: "Max fridge COP between $270\\text{ K}$ and $300\\text{ K}$?" }, answers: ["9"], hint: { fr: "$270 / 30$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
                  { question: { fr: "Entropie créée $S_c$ pour une transformation réversible ?", en: "Entropy generated $S_c$ in a reversible process?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Entropie échangée $S_e = Q / T$ (en $\\text{J}\\cdot\\text{K}^{-1}$) si $Q = 600\\text{ J}$ à $T = 300\\text{ K}$ ?", en: "$S_e = Q/T$ for $600\\text{ J}$ at $300\\text{ K}$?" }, answers: ["2"], hint: { fr: "$600 / 300$.", en: "$2$." }, solution: { fr: "$2\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$2$." } },
                  { question: { fr: "Variation $\\Delta U$ d'un gaz parfait au cours d'une transformation **isotherme** ?", en: "$\\Delta U$ of an ideal gas in an isothermal process?" }, answers: ["0"], hint: { fr: "1ère loi de Joule : $U$ ne dépend que de $T$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Relation de Mayer pour $1\\text{ mol}$ de GP : $C_{p,m} - C_{v,m} = R$. Si $C_{v,m} = \\frac{3}{2} R$, que vaut $\\gamma = C_p / C_v$ (fraction) ?", en: "For monatomic ideal gas ($C_v = 3R/2$), find $\\gamma = C_p/C_v$." }, answers: ["5/3", "1.667"], hint: { fr: "$\\frac{5/2}{3/2} = 5/3$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
                  { question: { fr: "Pour un GP diatomique ($C_{v,m} = \\frac{5}{2} R$), que vaut $\\gamma = C_p / C_v$ ?", en: "For diatomic ideal gas ($C_v = 5R/2$), find $\\gamma$." }, answers: ["1.4", "7/5"], hint: { fr: "$7/5 = 1{,}4$.", en: "$1.4$." }, solution: { fr: "$1{,}4$.", en: "$1.4$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$\\eta_C$ entre $T_F = 300\\text{ K}$ et $T_C = 750\\text{ K}$ ?", en: "Carnot efficiency between $300\\text{ K}$ and $750\\text{ K}$?" }, answers: ["0.6", "3/5"], hint: { fr: "$1 - 300/750$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
              { question: { fr: "Travail utile $-W$ si $\\eta = 0{,}25$ et $Q_C = 400\\text{ J}$ ?", en: "Useful work if $\\eta=0.25, Q_C=400\\text{ J}$?" }, answers: ["100"], hint: { fr: "$0{,}25 \\times 400$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } },
              { question: { fr: "$e_{\\text{PAC}}$ maximal entre $280\\text{ K}$ et $320\\text{ K}$ ?", en: "Max heat pump COP between $280\\text{ K}$ and $320\\text{ K}$?" }, answers: ["8"], hint: { fr: "$320 / 40$.", en: "$8$." }, solution: { fr: "$8$.", en: "$8$." } },
              { question: { fr: "$S_e$ (en $\\text{J}\\cdot\\text{K}^{-1}$) pour $Q = -900\\text{ J}$ à $T = 300\\text{ K}$ ?", en: "$S_e$ for $Q=-900\\text{ J}$ at $300\\text{ K}$?" }, answers: ["-3"], hint: { fr: "$-900 / 300$.", en: "$-3$." }, solution: { fr: "$-3$.", en: "$-3$." } },
              { question: { fr: "$\\Delta S$ sur un cycle complet ?", en: "$\\Delta S$ over a full cycle?" }, answers: ["0"], hint: { fr: "Fonction d'état.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // PRÉPA SUP — PCSI (3 chapitres)
  // =========================================================================
  {
    id: "pcsi",
    cycle: "prepa",
    name: { fr: "Prépa Sup — PCSI (Physique-Chimie)", en: "CPGE Year 1 — PCSI (Physics & Chemistry)" },
    shortName: { fr: "PCSI", en: "PCSI" },
    themes: [
      {
        id: "pcsi-pc-core",
        name: { fr: "Optique, Thermochimie & Fluides", en: "Optics, Thermochemistry & Fluids" },
        icon: "🔭",
        chapters: [
          {
            id: "pcsi-pc-optique-geo",
            title: { fr: "Optique géométrique, lentilles accolées et lunette afocale", en: "Geometric Optics & Afocal Telescope" },
            subtitle: { fr: "Conditions de Gauss, vergences additives, encombrement $f'_1 + f'_2$ et grossissement $G$", en: "Gauss conditions, lens combinations & telescope magnification" },
            diagram: "lunette",
            sections: [
              {
                title: { fr: "1. Instruments d'optique et lunette astronomique afocale", en: "1. Optical Instruments & Afocal Telescope" },
                content: {
                  fr: "**Théorème des vergences (lentilles minces accolées) :**\nDeux lentilles minces accolées équivalent à une lentille unique de vergence $V = V_1 + V_2$, soit $\\frac{1}{f'} = \\frac{1}{f'_1} + \\frac{1}{f'_2}$.\n\n**Lunette astronomique afocale ($F'_1 = F_2$) :**\nElle donne d'un objet à l'infini une image à l'infini (observation sans accommodation) :\n- **Encombrement :** $O_1 O_2 = f'_1 + f'_2$.\n- **Grossissement :** $G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2}$ (avec $f'_1 \\gg f'_2$).",
                  en: "**Contact lenses:** $V = V_1 + V_2$. **Afocal telescope ($F'_1 = F_2$):** length $f'_1 + f'_2$, angular magnification $G = f'_1 / f'_2$."
                },
                tip: {
                  fr: "Un grand grossissement $G = f'_1 / f'_2$ impose un objectif de **grande** focale $f'_1$ et un oculaire de **petite** focale $f'_2$ !",
                  en: "High magnification needs a long objective $f'_1$ and a short eyepiece $f'_2$!"
                },
                formula: "$$\\frac{1}{f'} = \\frac{1}{f'_1} + \\frac{1}{f'_2} \\quad ; \\quad O_1 O_2 = f'_1 + f'_2 \\quad ; \\quad G = \\frac{f'_1}{f'_2}$$",
                example: {
                  problem: { fr: "Une lunette afocale a un objectif $f'_1 = 100\\text{ cm}$ et un oculaire $f'_2 = 2{,}5\\text{ cm}$. Calculer son encombrement et son grossissement $G$.", en: "Afocal telescope with $f'_1=100\\text{ cm}, f'_2=2.5\\text{ cm}$. Find length and $G$." },
                  steps: [
                    { title: { fr: "Encombrement", en: "Tube length" }, detail: { fr: "$O_1 O_2 = 100 + 2{,}5 = 102{,}5\\text{ cm}$.", en: "$102.5\\text{ cm}$." } },
                    { title: { fr: "Grossissement $G$", en: "Magnification" }, detail: { fr: "$G = \\frac{100}{2{,}5} = 40$.", en: "$G = 40$." } }
                  ],
                  conclusion: { fr: "$O_1 O_2 = 102{,}5\\text{ cm}$ et $G = 40$.", en: "$102.5\\text{ cm}$, $G = 40$." }
                },
                exercises: [
                  { question: { fr: "Grossissement $G$ d'une lunette afocale avec $f'_1 = 80\\text{ cm}$ et $f'_2 = 4\\text{ cm}$ ?", en: "$G$ for $f'_1=80\\text{ cm}, f'_2=4\\text{ cm}$?" }, answers: ["20"], hint: { fr: "$80 / 4$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
                  { question: { fr: "Encombrement (en $\\text{cm}$) de cette lunette ($f'_1 = 80, f'_2 = 4$) ?", en: "Length (cm) above?" }, answers: ["84"], hint: { fr: "$80 + 4$.", en: "$84$." }, solution: { fr: "$84\\text{ cm}$.", en: "$84$." } },
                  { question: { fr: "Vergence équivalente (en $\\delta$) de deux lentilles accolées $V_1 = +4\\,\\delta$ et $V_2 = +6\\,\\delta$ ?", en: "Combined vergence of $+4$ and $+6\\,\\delta$?" }, answers: ["10"], hint: { fr: "$4 + 6$.", en: "$10$." }, solution: { fr: "$10\\,\\delta$.", en: "$10$." } },
                  { question: { fr: "Focale équivalente $f'$ (en $\\text{cm}$) de deux lentilles accolées $f'_1 = 20\\text{ cm}$ et $f'_2 = 20\\text{ cm}$ ?", en: "Equivalent $f'$ of two $20\\text{ cm}$ lenses in contact?" }, answers: ["10"], hint: { fr: "$1/20 + 1/20 = 1/10$.", en: "$10$." }, solution: { fr: "$10\\text{ cm}$.", en: "$10$." } },
                  { question: { fr: "Si une étoile double est vue sous $\\theta = 0{,}5\\text{ mrad}$ et $G = 30$, angle apparent $\\theta'$ (en $\\text{mrad}$) ?", en: "Apparent angle $\\theta'$ for $\\theta=0.5\\text{ mrad}, G=30$?" }, answers: ["15"], hint: { fr: "$30 \\times 0{,}5$.", en: "$15$." }, solution: { fr: "$15\\text{ mrad}$.", en: "$15$." } },
                  { question: { fr: "Focale $f'_2$ (en $\\text{cm}$) d'un oculaire pour obtenir $G = 25$ avec $f'_1 = 50\\text{ cm}$ ?", en: "Eyepiece $f'_2$ (cm) for $G=25, f'_1=50\\text{ cm}$?" }, answers: ["2"], hint: { fr: "$50 / 25$.", en: "$2$." }, solution: { fr: "$2\\text{ cm}$.", en: "$2$." } },
                  { question: { fr: "Rayon du cercle oculaire $r_c = r_1 / G$ (en $\\text{mm}$) pour $r_1 = 40\\text{ mm}$ et $G = 20$ ?", en: "Exit pupil radius $r_1/G$ for $r_1=40\\text{ mm}, G=20$?" }, answers: ["2"], hint: { fr: "$40 / 20$.", en: "$2$." }, solution: { fr: "$2\\text{ mm}$.", en: "$2$." } },
                  { question: { fr: "Vergence équivalente de $V_1 = +5\\,\\delta$ et $V_2 = -3\\,\\delta$ accolées ?", en: "Combined vergence of $+5$ and $-3\\,\\delta$?" }, answers: ["2"], hint: { fr: "$5 - 3$.", en: "$2$." }, solution: { fr: "$2\\,\\delta$.", en: "$2$." } },
                  { question: { fr: "Relation de Newton $\\overline{FA}\\cdot\\overline{F'A'} = -f'^2$ : si $f' = 10\\text{ cm}$ et $\\overline{FA} = -5\\text{ cm}$, calculer $\\overline{F'A'}$ (en $\\text{cm}$).", en: "Newton's form: $f'=10, \\overline{FA}=-5$. Find $\\overline{F'A'}$." }, answers: ["20"], hint: { fr: "$-100 / (-5) = 20$.", en: "$20$." }, solution: { fr: "$20\\text{ cm}$.", en: "$20$." } },
                  { question: { fr: "Distance minimale objet-image réelle ($4 f'$) pour $f' = 15\\text{ cm}$ (en $\\text{cm}$) ?", en: "Minimum object-real-image distance $4f'$ for $f'=15\\text{ cm}$?" }, answers: ["60"], hint: { fr: "$4 \\times 15$.", en: "$60$." }, solution: { fr: "$60\\text{ cm}$.", en: "$60$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$G$ pour $f'_1 = 120\\text{ cm}, f'_2 = 3\\text{ cm}$ ?", en: "$G$ for $f'_1=120, f'_2=3$?" }, answers: ["40"], hint: { fr: "$120 / 3$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
              { question: { fr: "Encombrement $f'_1 + f'_2$ ci-dessus (en $\\text{cm}$) ?", en: "Length above (cm)?" }, answers: ["123"], hint: { fr: "$120 + 3$.", en: "$123$." }, solution: { fr: "$123$.", en: "$123$." } },
              { question: { fr: "Focale équivalente de $f'_1 = 30\\text{ cm}$ et $f'_2 = 60\\text{ cm}$ accolées ?", en: "Equivalent $f'$ of $30$ and $60\\text{ cm}$ in contact?" }, answers: ["20"], hint: { fr: "$1/30 + 1/60 = 1/20$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
              { question: { fr: "Newton : $f'=10, \\overline{FA}=-20$. Calculer $\\overline{F'A'}$.", en: "Newton: $f'=10, \\overline{FA}=-20$. Find $\\overline{F'A'}$." }, answers: ["5"], hint: { fr: "$-100/(-20)$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Distance minimale $4 f'$ pour $f' = 25\\text{ cm}$ ?", en: "Min distance $4f'$ for $f'=25\\text{ cm}$?" }, answers: ["100"], hint: { fr: "$4 \\times 25$.", en: "$100$." }, solution: { fr: "$100$.", en: "$100$." } }
            ]
          },
          {
            id: "pcsi-pc-thermo-chimie",
            title: { fr: "Équilibres chimiques, quotient $Q_r$ et loi d'action de masse", en: "Chemical Equilibria, $Q_r$ & Mass Action Law" },
            subtitle: { fr: "Activités, $Q_r = K^\\circ(T)$, critère d'évolution et déplacement d'équilibre (Le Chatelier)", en: "Activities, $Q_r = K^\\circ(T)$, Van't Hoff & Le Chatelier" },
            diagram: "equilibre-chim",
            sections: [
              {
                title: { fr: "1. Quotient de réaction $Q_r$ et constante d'équilibre $K^\\circ(T)$", en: "1. Reaction Quotient $Q_r$ & Equilibrium Constant $K^\\circ(T)$" },
                content: {
                  fr: "**Activités des espèces :**\n- Solide pur ou solvant (eau) : $a = 1$.\n- Soluté dilué : $a = \\frac{[X]}{c^\\circ}$ · Gaz parfait : $a = \\frac{P_i}{P^\\circ}$.\n\n**Loi d'action de masse (Guldberg-Waage) :**\nPour $\\sum \\nu_i A_i = 0$, $Q_r = \\prod a_i^{\\nu_i}$. À l'équilibre, $Q_{r,\\text{éq}} = K^\\circ(T)$ (qui ne dépend que de $T$).\n- Si $Q_r < K^\\circ$ : évolution en **sens direct** (1).\n- Si $Q_r > K^\\circ$ : évolution en **sens inverse** (2).\n- Si on combine deux équilibres (somme), les constantes se **multiplient** : $K = K_1 \\cdot K_2$.",
                  en: "**Mass action law:** $Q_{r,\\text{eq}} = K^\\circ(T)$. Forward if $Q_r < K^\\circ$, reverse if $Q_r > K^\\circ$. Adding equilibria multiplies $K$."
                },
                tip: {
                  fr: "Un solide pur a toujours une activité égale à **$1$** : il n'apparaît JAMAIS dans l'expression de $Q_r$, mais sa présence est indispensable pour que l'équilibre existe !",
                  en: "Pure solids have activity $1$ and never appear in $Q_r$!"
                },
                formula: "$$Q_r = \\prod_i a_i^{\\nu_i} \\quad ; \\quad Q_{r,\\text{éq}} = K^\\circ(T) \\quad ; \\quad K_{1+2} = K_1 \\cdot K_2$$",
                example: {
                  problem: { fr: "Soit $\\text{A}_{(aq)} \\rightleftharpoons \\text{B}_{(aq)}$ de constante $K^\\circ = 4$. On introduit $[\\text{A}]_0 = 0{,}5\\text{ mol}\\cdot\\text{L}^{-1}$ et $[\\text{B}]_0 = 0$. Calculer $[\\text{B}]_{\\text{éq}}$.", en: "For $A \\rightleftharpoons B$ with $K^\\circ = 4$ and $[A]_0 = 0.5, [B]_0 = 0$, find $[B]_{\\text{eq}}$." },
                  steps: [
                    { title: { fr: "Écrire $Q_{r,\\text{éq}} = K^\\circ$", en: "Apply mass action law" }, detail: { fr: "Avec $x = [\\text{B}]_{\\text{éq}}$ : $\\frac{x}{0{,}5 - x} = 4$.", en: "$x / (0.5 - x) = 4$." } },
                    { title: { fr: "Résoudre pour $x$", en: "Solve for $x$" }, detail: { fr: "$x = 2 - 4x \\implies 5x = 2 \\implies x = 0{,}4\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$x = 0.4\\text{ mol/L}$." } }
                  ],
                  conclusion: { fr: "$[\\text{B}]_{\\text{éq}} = 0{,}4\\text{ mol}\\cdot\\text{L}^{-1}$ (et $[\\text{A}]_{\\text{éq}} = 0{,}1\\text{ mol}\\cdot\\text{L}^{-1}$).", en: "$[B]_{\\text{eq}} = 0.4\\text{ mol/L}$." }
                },
                exercises: [
                  { question: { fr: "Activité d'un solide pur comme $\\text{CaCO}_{3(s)}$ ?", en: "Activity of a pure solid?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                  { question: { fr: "Si une réaction a $K_1 = 5$, quelle est la constante de la réaction **inverse** ?", en: "Equilibrium constant of the reverse reaction if $K_1 = 5$?" }, answers: ["0.2", "1/5"], hint: { fr: "$1 / K_1$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
                  { question: { fr: "Si $K_1 = 3$ et $K_2 = 10$, constante de la réaction somme $(1) + (2)$ ?", en: "Constant of sum reaction if $K_1=3, K_2=10$?" }, answers: ["30"], hint: { fr: "$K_1 \\times K_2$.", en: "$30$." }, solution: { fr: "$30$.", en: "$30$." } },
                  { question: { fr: "Si on multiplie une équation chimique par $2$, et $K = 4$, nouvelle constante $K'$ ?", en: "Doubling an equation with $K = 4$ gives $K' = ?$" }, answers: ["16"], hint: { fr: "$K^2 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
                  { question: { fr: "Pour $\\text{A} \\rightleftharpoons \\text{B}$ avec $K^\\circ = 3$ et $[\\text{A}]_0 = 0{,}8, [\\text{B}]_0 = 0$, calculer $[\\text{B}]_{\\text{éq}}$.", en: "For $A \\rightleftharpoons B, K=3, [A]_0=0.8$, find $[B]_{\\text{eq}}$." }, answers: ["0.6", "3/5"], hint: { fr: "$x/(0{,}8-x)=3 \\implies 4x = 2{,}4$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
                  { question: { fr: "Pour $\\text{A} + \\text{B} \\rightleftharpoons \\text{C}$ avec $[\\text{A}]=0{,}5, [\\text{B}]=0{,}2, [\\text{C}]=0{,}5$, calculer $Q_r = \\frac{[\\text{C}]}{[\\text{A}][\\text{B}]}$.", en: "Compute $Q_r = [C]/([A][B])$ for $0.5, 0.2, 0.5$." }, answers: ["5"], hint: { fr: "$0{,}5 / 0{,}1$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
                  { question: { fr: "Si $Q_r = 2$ et $K^\\circ = 10$, le système évolue-t-il en sens direct (1) ou inverse (2) ?", en: "If $Q_r = 2 < K^\\circ = 10$, forward (1) or reverse (2)?" }, answers: ["1"], hint: { fr: "$Q_r < K^\\circ \\implies$ sens direct (1).", en: "$1$." }, solution: { fr: "Sens direct ($1$).", en: "$1$." } },
                  { question: { fr: "Solubilité $s$ (en $\\text{mol}\\cdot\\text{L}^{-1}$) de $\\text{AgCl}$ si $K_s = s^2 = 10^{-10}$ (écrire `1e-5` ou `0.00001`) ?", en: "Solubility $s$ if $s^2 = 10^{-10}$?" }, answers: ["1e-5", "0.00001"], hint: { fr: "$\\sqrt{10^{-10}} = 10^{-5}$.", en: "$1e-5$." }, solution: { fr: "$10^{-5}\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$10^{-5}$." } },
                  { question: { fr: "Loi de Van't Hoff : pour une réaction **endothermique** ($\\Delta_r H^\\circ > 0$), chauffer favorise-t-il le sens direct (1) ou inverse (2) ?", en: "Heating an endothermic reaction favors forward (1) or reverse (2)?" }, answers: ["1"], hint: { fr: "Sens endothermique = sens direct (1).", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                  { question: { fr: "Constante d'une réaction différence $(1) - (2)$ avec $K_1 = 100$ et $K_2 = 4$ ?", en: "Constant of $(1) - (2)$ with $K_1=100, K_2=4$?" }, answers: ["25"], hint: { fr: "$K_1 / K_2$.", en: "$25$." }, solution: { fr: "$25$.", en: "$25$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Constante de la réaction inverse si $K = 2$ ?", en: "Reverse constant for $K = 2$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
              { question: { fr: "Pour $\\text{A} \\rightleftharpoons \\text{B}$ avec $K = 9$ et $[\\text{A}]_0 = 1$, calculer $[\\text{B}]_{\\text{éq}}$.", en: "For $A\\rightleftharpoons B, K=9, [A]_0=1$, find $[B]_{\\text{eq}}$." }, answers: ["0.9", "9/10"], hint: { fr: "$9/10$.", en: "$0.9$." }, solution: { fr: "$0{,}9$.", en: "$0.9$." } },
              { question: { fr: "Constante de $(1) + (2)$ avec $K_1 = 5$ et $K_2 = 8$ ?", en: "Product $K_1 K_2$ for $5$ and $8$?" }, answers: ["40"], hint: { fr: "$40$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
              { question: { fr: "Si $Q_r = 50 > K^\\circ = 10$, sens direct (1) ou inverse (2) ?", en: "If $Q_r=50 > K^\\circ=10$: forward (1) or reverse (2)?" }, answers: ["2"], hint: { fr: "Inverse ($2$).", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Solubilité $s$ si $K_s = s^2 = 4 \\times 10^{-4}$ ?", en: "Solubility $s$ if $s^2 = 4 \\times 10^{-4}$?" }, answers: ["0.02", "2e-2"], hint: { fr: "$0{,}02$.", en: "$0.02$." }, solution: { fr: "$0{,}02$.", en: "$0.02$." } }
            ]
          },
          {
            id: "pcsi-pc-meca-fluides-stat",
            title: { fr: "Statique des fluides et poussée d'Archimède", en: "Fluid Statics & Archimedes' Buoyancy" },
            subtitle: { fr: "Relation fondamentale $\\frac{dP}{dz} = -\\rho g$, hydrostatique et poussée d'Archimède", en: "Hydrostatic law $dP/dz = -\\rho g$ & buoyancy force" },
            diagram: "archimede",
            sections: [
              {
                title: { fr: "1. Loi fondamentale de l'hydrostatique et poussée d'Archimède", en: "1. Fundamental Hydrostatic Law & Buoyancy" },
                content: {
                  fr: "**Relation fondamentale de la statique des fluides (axe $Oz$ vers le haut) :**\n$$\\frac{dP}{dz} = -\\rho g$$\nPour un fluide **incompressible** ($\\rho = \\text{cte}$), à la profondeur $h$ sous la surface libre à pression $P_0$ :\n$$P(h) = P_0 + \\rho g h.$$\n**Poussée d'Archimède :** Tout corps immergé subit une force verticale dirigée vers le haut égale au poids du fluide déplacé : $\\Pi_A = \\rho_{\\text{fluide}} \\cdot V_{\\text{immergé}} \\cdot g$.",
                  en: "**Hydrostatics:** $dP/dz = -\\rho g \\implies P(h) = P_0 + \\rho g h$. **Buoyancy:** $\\Pi_A = \\rho_f V_{\\text{imm}} g$ upward."
                },
                tip: {
                  fr: "Ordre de grandeur indispensable en colle : dans l'eau ($\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$), descendre de **$10\\text{ m}$** ajoute environ **$1\\text{ bar} = 10^5\\text{ Pa}$** !",
                  en: "Rule of thumb: every $10\\text{ m}$ of water depth adds $\\approx 1\\text{ bar} = 10^5\\text{ Pa}$!"
                },
                formula: "$$\\frac{dP}{dz} = -\\rho g \\quad ; \\quad P(h) = P_0 + \\rho g h \\quad ; \\quad \\Pi_A = \\rho_f V_{\\text{imm}} g$$",
                example: {
                  problem: { fr: "Calculer la pression absolue (en $\\text{bar}$) à $h = 30\\text{ m}$ de profondeur dans l'eau ($\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$, $g = 10\\text{ m}\\cdot\\text{s}^{-2}$, $P_0 = 1\\text{ bar} = 10^5\\text{ Pa}$).", en: "Find absolute pressure (bar) at $30\\text{ m}$ water depth ($P_0 = 1\\text{ bar}, g = 10$)." },
                  steps: [
                    { title: { fr: "Calculer la surpression $\\rho g h$", en: "Compute gauge pressure $\\rho g h$" }, detail: { fr: "$\\rho g h = 1000 \\times 10 \\times 30 = 3 \\times 10^5\\text{ Pa} = 3\\text{ bar}$.", en: "$3\\text{ bar}$." } },
                    { title: { fr: "Ajouter $P_0$", en: "Add $P_0$" }, detail: { fr: "$P = 1 + 3 = 4\\text{ bar}$.", en: "$P = 4\\text{ bar}$." } }
                  ],
                  conclusion: { fr: "$P(30\\text{ m}) = 4\\text{ bar}$.", en: "$4\\text{ bar}$." }
                },
                exercises: [
                  { question: { fr: "Pression absolue (en $\\text{bar}$) à $20\\text{ m}$ sous l'eau ($P_0 = 1\\text{ bar}, \\rho = 1000, g = 10$) ?", en: "Pressure (bar) at $20\\text{ m}$ depth ($P_0=1\\text{ bar}$)?" }, answers: ["3"], hint: { fr: "$1 + 2 = 3\\text{ bar}$.", en: "$3$." }, solution: { fr: "$3\\text{ bar}$.", en: "$3$." } },
                  { question: { fr: "Force pressante $F = P \\cdot S$ (en $\\text{N}$) exercée par $P = 2000\\text{ Pa}$ sur $S = 0{,}5\\text{ m}^2$ ?", en: "Pressure force $F = P S$ for $2000\\text{ Pa}$ on $0.5\\text{ m}^2$?" }, answers: ["1000"], hint: { fr: "$2000 \\times 0{,}5$.", en: "$1000$." }, solution: { fr: "$1000\\text{ N}$.", en: "$1000$." } },
                  { question: { fr: "Poussée d'Archimède (en $\\text{N}$) sur un volume $V = 0{,}02\\text{ m}^3$ totalement immergé dans l'eau ($\\rho = 1000, g = 10$) ?", en: "Buoyancy (N) on $0.02\\text{ m}^3$ in water ($g=10$)?" }, answers: ["200"], hint: { fr: "$1000 \\times 0{,}02 \\times 10$.", en: "$200$." }, solution: { fr: "$200\\text{ N}$.", en: "$200$." } },
                  { question: { fr: "Un bloc de glace ($\\rho_g = 900$) flotte sur l'eau ($\\rho_e = 1000$). Fraction immergée $V_{\\text{imm}}/V$ ?", en: "Iceberg ($\\rho=900$) floating in water ($\\rho=1000$). Submerged fraction?" }, answers: ["0.9", "9/10"], hint: { fr: "$\\rho_g / \\rho_e = 0{,}9$.", en: "$0.9$." }, solution: { fr: "$0{,}9$ ($90\\%$).", en: "$0.9$." } },
                  { question: { fr: "Profondeur $h$ (en $\\text{m}$) où la pression atteint $6\\text{ bar}$ ($P_0 = 1\\text{ bar}, \\rho = 1000, g = 10$) ?", en: "Depth (m) where pressure reaches $6\\text{ bar}$?" }, answers: ["50"], hint: { fr: "$(6 - 1) \\times 10$.", en: "$50$." }, solution: { fr: "$50\\text{ m}$.", en: "$50$." } },
                  { question: { fr: "Surpression $\\rho g h$ (en $\\text{kPa}$) au fond d'un bassin de $h = 4\\text{ m}$ d'eau ($g = 10$) ?", en: "Gauge pressure (kPa) at $4\\text{ m}$ water depth?" }, answers: ["40"], hint: { fr: "$1000 \\times 10 \\times 4 = 40\\,000\\text{ Pa}$.", en: "$40$." }, solution: { fr: "$40\\text{ kPa}$.", en: "$40$." } },
                  { question: { fr: "Poids apparent $P - \\Pi_A$ (en $\\text{N}$) d'un objet de poids $50\\text{ N}$ subissant $\\Pi_A = 18\\text{ N}$ ?", en: "Apparent weight for $P=50\\text{ N}, \\Pi_A=18\\text{ N}$?" }, answers: ["32"], hint: { fr: "$50 - 18$.", en: "$32$." }, solution: { fr: "$32\\text{ N}$.", en: "$32$." } },
                  { question: { fr: "Un objet de masse volumique $600\\text{ kg}\\cdot\\text{m}^{-3}$ flotte sur l'eau ($1000$). Fraction **émergée** ?", en: "Object ($\\rho=600$) floats on water ($1000$). Fraction above water?" }, answers: ["0.4", "2/5"], hint: { fr: "$1 - 0{,}6 = 0{,}4$.", en: "$0.4$." }, solution: { fr: "$0{,}4$.", en: "$0.4$." } },
                  { question: { fr: "Pression $P = F/S$ (en $\\text{Pa}$) exercée par $F = 500\\text{ N}$ sur $S = 0{,}05\\text{ m}^2$ ?", en: "Pressure (Pa) of $500\\text{ N}$ on $0.05\\text{ m}^2$?" }, answers: ["10000"], hint: { fr: "$500 / 0{,}05$.", en: "$10000$." }, solution: { fr: "$10\\,000\\text{ Pa}$.", en: "$10000$." } },
                  { question: { fr: "Dans un liquide de $\\rho = 800\\text{ kg}\\cdot\\text{m}^{-3}$ ($g = 10$), surpression $\\Delta P$ (en $\\text{kPa}$) pour $h = 5\\text{ m}$ ?", en: "Gauge pressure (kPa) at $5\\text{ m}$ in fluid with $\\rho=800, g=10$?" }, answers: ["40"], hint: { fr: "$800 \\times 10 \\times 5$.", en: "$40$." }, solution: { fr: "$40\\text{ kPa}$.", en: "$40$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Pression (en $\\text{bar}$) à $40\\text{ m}$ sous l'eau ($P_0 = 1\\text{ bar}, g = 10$) ?", en: "Pressure (bar) at $40\\text{ m}$ depth?" }, answers: ["5"], hint: { fr: "$1 + 4$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Poussée d'Archimède (en $\\text{N}$) sur $V = 0{,}05\\text{ m}^3$ dans l'eau ($g = 10$) ?", en: "Buoyancy on $0.05\\text{ m}^3$ in water ($g=10$)?" }, answers: ["500"], hint: { fr: "$1000 \\times 0{,}05 \\times 10$.", en: "$500$." }, solution: { fr: "$500$.", en: "$500$." } },
              { question: { fr: "Fraction immergée d'un bois ($\\rho = 750$) sur l'eau ($1000$) ?", en: "Submerged fraction of wood ($\\rho=750$) in water?" }, answers: ["0.75", "3/4"], hint: { fr: "$750 / 1000$.", en: "$0.75$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
              { question: { fr: "Force pressante (en $\\text{N}$) pour $P = 10^5\\text{ Pa}$ sur $S = 0{,}02\\text{ m}^2$ ?", en: "Force for $10^5\\text{ Pa}$ on $0.02\\text{ m}^2$?" }, answers: ["2000"], hint: { fr: "$2000$.", en: "$2000$." }, solution: { fr: "$2000$.", en: "$2000$." } },
              { question: { fr: "Surpression (en $\\text{kPa}$) à $h = 2\\text{ m}$ dans l'eau ($g = 10$) ?", en: "Gauge pressure (kPa) at $2\\text{ m}$ water depth?" }, answers: ["20"], hint: { fr: "$20\\text{ kPa}$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // PRÉPA SPÉ — MP (3 chapitres)
  // =========================================================================
  {
    id: "mp",
    cycle: "prepa",
    name: { fr: "Prépa Spé — MP (Physique)", en: "CPGE Year 2 — MP (Physics)" },
    shortName: { fr: "MP", en: "MP" },
    themes: [
      {
        id: "mp-pc-core",
        name: { fr: "Électromagnétisme, Quantique & Diffusion", en: "Electromagnetism, Quantum & Diffusion" },
        icon: "⚡",
        chapters: [
          {
            id: "mp-pc-em-maxwell",
            title: { fr: "Équations de Maxwell et ondes électromagnétiques", en: "Maxwell's Equations & Electromagnetic Waves" },
            subtitle: { fr: "Équation de d'Alembert, structure OPPM, $B = E/c$ et vecteur de Poynting $\\vec{\\Pi}$", en: "d'Alembert wave equation, plane waves & Poynting vector" },
            diagram: "onde-em",
            sections: [
              {
                title: { fr: "1. Équations de Maxwell dans le vide, OPPM et énergie électromagnétique", en: "1. Maxwell's Equations, Plane Waves & Poynting Vector" },
                content: {
                  fr: "**Les 4 équations de Maxwell (dans le vide sans charges ni courants) :**\n$$\\text{div}\\,\\vec{E} = 0 \\; ; \\; \\text{div}\\,\\vec{B} = 0 \\; ; \\; \\overrightarrow{\\text{rot}}\\,\\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t} \\; ; \\; \\overrightarrow{\\text{rot}}\\,\\vec{B} = \\mu_0 \\varepsilon_0 \\frac{\\partial \\vec{E}}{\\partial t}.$$\nOn en déduit l'équation de d'Alembert $\\Delta \\vec{E} - \\frac{1}{c^2}\\frac{\\partial^2 \\vec{E}}{\\partial t^2} = \\vec{0}$ avec $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$.\n**Structure d'une OPPM dans le vide :** $\\vec{B} = \\frac{\\vec{u}_k \\wedge \\vec{E}}{c}$, $\\omega = c k$, et vecteur de Poynting $\\vec{\\Pi} = \\frac{\\vec{E} \\wedge \\vec{B}}{\\mu_0}$ (puissance surfacique moyenne $\\langle \\Pi \\rangle = \\frac{E_0^2}{2 \\mu_0 c}$).",
                  en: "**Maxwell in vacuum:** leads to d'Alembert wave equation with $c = 1/\\sqrt{\\mu_0 \\varepsilon_0}$, $\\vec{B} = (\\vec{u}_k \\wedge \\vec{E})/c$, and Poynting vector $\\vec{\\Pi} = (\\vec{E} \\wedge \\vec{B})/\\mu_0$."
                },
                tip: {
                  fr: "Pour une OPPM dans le vide, l'énergie volumique électrique et magnétique sont **égales** : $u_e = u_m = \\frac{1}{2}\\varepsilon_0 E^2$ et $u_{\\text{em}} = \\varepsilon_0 E^2$ !",
                  en: "In a vacuum plane EM wave, electric and magnetic energy densities are equal: $u_e = u_m$!"
                },
                formula: "$$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\quad ; \\quad \\vec{B} = \\frac{\\vec{u}_k \\wedge \\vec{E}}{c} \\quad ; \\quad \\vec{\\Pi} = \\frac{\\vec{E} \\wedge \\vec{B}}{\\mu_0}$$",
                example: {
                  problem: { fr: "Une OPPM dans le vide a une amplitude $E_0 = 600\\text{ V}\\cdot\\text{m}^{-1}$ ($c = 3 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$). Calculer $B_0$ (en $\\mu\\text{T}$).", en: "Vacuum plane EM wave with $E_0 = 600\\text{ V/m}$. Compute $B_0$ in $\\mu\\text{T}$." },
                  steps: [
                    { title: { fr: "Utiliser $B_0 = E_0 / c$", en: "Use $B_0 = E_0 / c$" }, detail: { fr: "$B_0 = \\frac{600}{3 \\times 10^8} = 2 \\times 10^{-6}\\text{ T} = 2\\,\\mu\\text{T}$.", en: "$B_0 = 2\\,\\mu\\text{T}$." } }
                  ],
                  conclusion: { fr: "$B_0 = 2\\,\\mu\\text{T}$.", en: "$B_0 = 2\\,\\mu\\text{T}$." }
                },
                exercises: [
                  { question: { fr: "Amplitude $B_0$ (en $\\mu\\text{T}$) d'une OPPM dans le vide si $E_0 = 900\\text{ V}\\cdot\\text{m}^{-1}$ ($c = 3\\times 10^8$) ?", en: "$B_0$ ($\\mu\\text{T}$) for $E_0 = 900\\text{ V/m}$?" }, answers: ["3"], hint: { fr: "$900 / (3\\times 10^8) = 3\\,\\mu\\text{T}$.", en: "$3$." }, solution: { fr: "$3\\,\\mu\\text{T}$.", en: "$3$." } },
                  { question: { fr: "Amplitude $E_0$ (en $\\text{V}\\cdot\\text{m}^{-1}$) si $B_0 = 5\\,\\mu\\text{T}$ ($c = 3\\times 10^8$) ?", en: "$E_0$ (V/m) for $B_0 = 5\\,\\mu\\text{T}$?" }, answers: ["1500"], hint: { fr: "$5\\times 10^{-6} \\times 3\\times 10^8$.", en: "$1500$." }, solution: { fr: "$1500\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$1500$." } },
                  { question: { fr: "Dans une OPPM dans le vide, rapport $u_e / u_m$ entre densités d'énergie électrique et magnétique ?", en: "Ratio $u_e / u_m$ in a vacuum plane EM wave?" }, answers: ["1"], hint: { fr: "Équipartition : $u_e = u_m$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                  { question: { fr: "Valeur de $\\text{div}\\,\\vec{B}$ selon Maxwell-Thomson ?", en: "Value of $\\text{div}\\,\\vec{B}$?" }, answers: ["0"], hint: { fr: "Flux conservatif.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Si $\\omega = 6 \\times 10^8\\text{ rad}\\cdot\\text{s}^{-1}$, norme du vecteur d'onde $k = \\omega / c$ (en $\\text{m}^{-1}$) dans le vide ?", en: "Wavenumber $k = \\omega/c$ for $\\omega = 6\\times 10^8\\text{ rad/s}$?" }, answers: ["2"], hint: { fr: "$6\\times 10^8 / (3\\times 10^8)$.", en: "$2$." }, solution: { fr: "$2\\text{ m}^{-1}$.", en: "$2$." } },
                  { question: { fr: "Angle (en degrés) entre $\\vec{E}$ et $\\vec{B}$ dans une OPPM dans le vide ?", en: "Angle (deg) between $\\vec{E}$ and $\\vec{B}$?" }, answers: ["90"], hint: { fr: "Trièdre orthogonal.", en: "$90$." }, solution: { fr: "$90^\\circ$.", en: "$90$." } },
                  { question: { fr: "Si $E_0$ est doublée, par combien est multipliée la puissance moyenne $\\langle \\Pi \\rangle \\propto E_0^2$ ?", en: "If $E_0$ doubles, average Poynting flux multiplies by?" }, answers: ["4"], hint: { fr: "$2^2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "Puissance rayonnée traversant $S = 2\\text{ m}^2$ perpendiculaire à $\\langle \\Pi \\rangle = 500\\text{ W}\\cdot\\text{m}^{-2}$ (en $\\text{W}$) ?", en: "Power across $2\\text{ m}^2$ with $\\langle \\Pi \\rangle = 500\\text{ W/m}^2$?" }, answers: ["1000"], hint: { fr: "$500 \\times 2$.", en: "$1000$." }, solution: { fr: "$1000\\text{ W}$.", en: "$1000$." } },
                  { question: { fr: "Dans un milieu non magnétique d'indice $n = 2$, rapport $B_0 / (E_0 / c)$ ?", en: "In a medium of index $n=2$, ratio $B_0 / (E_0/c)$?" }, answers: ["2"], hint: { fr: "$B_0 = n E_0 / c$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Si $k = 2\\pi \\times 10^6\\text{ m}^{-1}$, longueur d'onde $\\lambda = 2\\pi / k$ (en $\\mu\\text{m}$) ?", en: "Wavelength ($\\mu\\text{m}$) if $k = 2\\pi\\times 10^6\\text{ m}^{-1}$?" }, answers: ["1"], hint: { fr: "$10^{-6}\\text{ m} = 1\\,\\mu\\text{m}$.", en: "$1$." }, solution: { fr: "$1\\,\\mu\\text{m}$.", en: "$1$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$B_0$ (en $\\mu\\text{T}$) pour $E_0 = 1200\\text{ V}\\cdot\\text{m}^{-1}$ dans le vide ?", en: "$B_0$ ($\\mu\\text{T}$) for $E_0 = 1200\\text{ V/m}$?" }, answers: ["4"], hint: { fr: "$1200 / (3\\times 10^8)$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
              { question: { fr: "$k$ (en $\\text{m}^{-1}$) si $\\omega = 9 \\times 10^8\\text{ rad}\\cdot\\text{s}^{-1}$ dans le vide ?", en: "$k$ for $\\omega = 9\\times 10^8$?" }, answers: ["3"], hint: { fr: "$9/3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Rapport $u_e / u_{\\text{em}}$ dans une OPPM dans le vide ?", en: "Fraction $u_e / u_{\\text{em}}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
              { question: { fr: "Si $E_0$ est multipliée par $3$, par combien est multipliée $\\langle \\Pi \\rangle$ ?", en: "If $E_0 \\times 3$, $\\langle \\Pi \\rangle$ multiplies by?" }, answers: ["9"], hint: { fr: "$3^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
              { question: { fr: "Angle (en degrés) entre $\\vec{\\Pi}$ et $\\vec{E}$ dans une OPPM ?", en: "Angle between $\\vec{\\Pi}$ and $\\vec{E}$?" }, answers: ["90"], hint: { fr: "$90^\\circ$.", en: "$90$." }, solution: { fr: "$90$.", en: "$90$." } }
            ]
          },
          {
            id: "mp-pc-quantique",
            title: { fr: "Mécanique quantique et puits de potentiel infini", en: "Quantum Mechanics & Infinite Potential Well" },
            subtitle: { fr: "de Broglie $\\lambda = h/p$, Schrödinger 1D, quantification $E_n = n^2 E_1$ et Heisenberg", en: "de Broglie wavelength, 1D Schrödinger & quantized levels" },
            diagram: "puits-quantique",
            sections: [
              {
                title: { fr: "1. Équation de Schrödinger stationnaire et puits infini 1D", en: "1. Time-Independent Schrödinger Equation & 1D Box" },
                content: {
                  fr: "**Dualité onde-corpuscule et équation de Schrödinger 1D :**\nUne particule d'impulsion $p$ est associée à $\\lambda = \\frac{h}{p}$ (de Broglie) et un photon à $E = h\\nu = \\hbar\\omega$. En état stationnaire :\n$$-\\frac{\\hbar^2}{2m} \\frac{d^2\\psi}{dx^2} + V(x)\\psi(x) = E\\psi(x).$$\n**Puits de potentiel infini sur $[0 ; L]$ :**\nLes conditions aux limites $\\psi(0) = \\psi(L) = 0$ quantifient l'énergie en :\n$$E_n = n^2 E_1 \\quad \\text{avec} \\quad E_1 = \\frac{h^2}{8 m L^2} \\; (n \\in \\mathbb{N}^*), \\quad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right).$$",
                  en: "**1D Infinite Well:** $\\psi(0)=\\psi(L)=0$ quantizes energy into $E_n = n^2 E_1$ with $E_1 = \\frac{h^2}{8mL^2}$ and $\\psi_n(x) = \\sqrt{2/L}\\sin(n\\pi x/L)$."
                },
                tip: {
                  fr: "L'énergie fondamentale $E_1 > 0$ n'est **jamais nulle** (énergie de confinement) : cela reflète directement l'inégalité d'Heisenberg $\\Delta x \\cdot \\Delta p \\ge \\hbar / 2$ !",
                  en: "Ground state energy $E_1 > 0$ is strictly non-zero due to Heisenberg uncertainty!"
                },
                formula: "$$E_n = \\frac{n^2 h^2}{8 m L^2} = n^2 E_1 \\quad ; \\quad \\lambda = \\frac{h}{p} \\quad ; \\quad \\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$$",
                example: {
                  problem: { fr: "Un électron dans un puits infini 1D a pour énergie fondamentale $E_1 = 2\\text{ eV}$. Calculer $E_3$ et l'énergie du photon émis lors de la transition $n=3 \\to n=1$.", en: "Infinite well with $E_1 = 2\\text{ eV}$. Compute $E_3$ and the photon energy for $n=3 \\to 1$." },
                  steps: [
                    { title: { fr: "Calculer $E_3 = 3^2 E_1$", en: "Compute $E_3$" }, detail: { fr: "$E_3 = 9 \\times 2 = 18\\text{ eV}$.", en: "$E_3 = 18\\text{ eV}$." } },
                    { title: { fr: "Énergie du photon émis", en: "Emitted photon energy" }, detail: { fr: "$h\\nu = E_3 - E_1 = 18 - 2 = 16\\text{ eV}$.", en: "$16\\text{ eV}$." } }
                  ],
                  conclusion: { fr: "$E_3 = 18\\text{ eV}$ et $h\\nu = 16\\text{ eV}$.", en: "$E_3 = 18\\text{ eV}$, photon $16\\text{ eV}$." }
                },
                exercises: [
                  { question: { fr: "Dans un puits infini avec $E_1 = 3\\text{ eV}$, que vaut $E_2$ (en $\\text{eV}$) ?", en: "If $E_1 = 3\\text{ eV}$, find $E_2$ (eV)." }, answers: ["12"], hint: { fr: "$2^2 \\times 3$.", en: "$12$." }, solution: { fr: "$12\\text{ eV}$.", en: "$12$." } },
                  { question: { fr: "Si $E_1 = 1{,}5\\text{ eV}$, que vaut $E_4$ (en $\\text{eV}$) ?", en: "If $E_1 = 1.5\\text{ eV}$, find $E_4$ (eV)." }, answers: ["24"], hint: { fr: "$16 \\times 1{,}5$.", en: "$24$." }, solution: { fr: "$24\\text{ eV}$.", en: "$24$." } },
                  { question: { fr: "Si on double la largeur $L$ du puits, par combien est divisée l'énergie $E_1 \\propto 1/L^2$ ?", en: "Doubling well width $L$ divides $E_1$ by?" }, answers: ["4"], hint: { fr: "$2^2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "Nombre de nœuds **internes** (strictement dans $]0 ; L[$) de la fonction d'onde $\\psi_3(x)$ ?", en: "Internal nodes of $\\psi_3(x)$ in $]0;L[$?" }, answers: ["2"], hint: { fr: "$n - 1 = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Probabilité $\\int_0^L |\\psi_n(x)|^2\\,dx$ de trouver la particule dans le puits ?", en: "Total probability $\\int_0^L |\\psi_n|^2 dx$?" }, answers: ["1"], hint: { fr: "Normalisation.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                  { question: { fr: "Probabilité de trouver la particule dans la moitié gauche $[0 ; L/2]$ par symétrie ?", en: "Probability in the left half $[0; L/2]$ by symmetry?" }, answers: ["0.5", "1/2"], hint: { fr: "$0{,}5$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
                  { question: { fr: "Énergie du photon émis lors de la transition $n=4 \\to n=2$ si $E_1 = 1\\text{ eV}$ (en $\\text{eV}$) ?", en: "Photon energy for $n=4 \\to 2$ if $E_1 = 1\\text{ eV}$?" }, answers: ["12"], hint: { fr: "$(16 - 4) \\times 1$.", en: "$12$." }, solution: { fr: "$12\\text{ eV}$.", en: "$12$." } },
                  { question: { fr: "Atome d'hydrogène ($E_n = -13{,}6 / n^2\\text{ eV}$) : valeur de $E_2$ (en $\\text{eV}$) ?", en: "Hydrogen $E_2 = -13.6/4$ (eV)?" }, answers: ["-3.4"], hint: { fr: "$-13{,}6 / 4$.", en: "$-3.4$." }, solution: { fr: "$-3{,}4\\text{ eV}$.", en: "$-3.4$." } },
                  { question: { fr: "Si l'impulsion $p$ d'un électron est triplée, par combien est divisée sa longueur d'onde de de Broglie $\\lambda = h/p$ ?", en: "Tripling $p$ divides de Broglie $\\lambda$ by?" }, answers: ["3"], hint: { fr: "$3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                  { question: { fr: "Rapport $E_3 / E_1$ dans un puits de potentiel infini ?", en: "Ratio $E_3 / E_1$ in an infinite well?" }, answers: ["9"], hint: { fr: "$3^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Dans un puits infini avec $E_1 = 2\\text{ eV}$, calculer $E_5$ (en $\\text{eV}$).", en: "If $E_1 = 2\\text{ eV}$, find $E_5$." }, answers: ["50"], hint: { fr: "$25 \\times 2$.", en: "$50$." }, solution: { fr: "$50$.", en: "$50$." } },
              { question: { fr: "Énergie du photon pour $n=3 \\to n=2$ si $E_1 = 2\\text{ eV}$ ?", en: "Photon energy for $n=3 \\to 2$ if $E_1 = 2\\text{ eV}$?" }, answers: ["10"], hint: { fr: "$(9 - 4) \\times 2$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
              { question: { fr: "Si on divise $L$ par $3$, par combien est multipliée $E_1$ ?", en: "Dividing $L$ by $3$ multiplies $E_1$ by?" }, answers: ["9"], hint: { fr: "$3^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
              { question: { fr: "Nombre de nœuds internes de $\\psi_4(x)$ ?", en: "Internal nodes of $\\psi_4(x)$?" }, answers: ["3"], hint: { fr: "$n - 1$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
              { question: { fr: "Hydrogène : énergie d'ionisation depuis $n = 2$ ($E_2 = -3{,}4\\text{ eV}$, en $\\text{eV}$) ?", en: "Ionization energy from $n=2$ ($E_2=-3.4\\text{ eV}$)?" }, answers: ["3.4"], hint: { fr: "$0 - (-3{,}4)$.", en: "$3.4$." }, solution: { fr: "$3{,}4$.", en: "$3.4$." } }
            ]
          },
          {
            id: "mp-pc-thermo-stat",
            title: { fr: "Transferts thermiques par diffusion et loi de Fourier", en: "Heat Diffusion & Fourier's Law" },
            subtitle: { fr: "$\\vec{j}_{th} = -\\lambda\\vec{\\nabla}T$, équation de la chaleur $\\frac{\\partial T}{\\partial t} = D\\Delta T$ et $R_{th} = \\frac{e}{\\lambda S}$", en: "Fourier's law, heat equation & thermal resistance" },
            diagram: "fourier",
            sections: [
              {
                title: { fr: "1. Loi de Fourier, équation de la chaleur et analogie électrique", en: "1. Fourier's Law, Heat Equation & Thermal Resistance" },
                content: {
                  fr: "**Loi phénoménologique de Fourier :**\n$$\\vec{j}_{th} = -\\lambda \\vec{\\nabla} T \\quad (\\text{en } \\text{W}\\cdot\\text{m}^{-2}).$$\nAssociée au 1er principe local sans sources, elle mène à l'**équation de la diffusion thermique** :\n$$\\frac{\\partial T}{\\partial t} = D \\Delta T \\quad \\text{avec la diffusivité } D = \\frac{\\lambda}{\\rho c} \\text{ (temps caractéristique } \\tau \\sim \\frac{L^2}{D}\\text{)}.$$\nEn régime permanent 1D à travers une paroi plane d'épaisseur $e$ et surface $S$, $T(x)$ est affine et $R_{th} = \\frac{e}{\\lambda S}$.",
                  en: "**Fourier's law:** $\\vec{j}_{th} = -\\lambda\\vec{\\nabla}T$, giving the heat equation $\\partial_t T = D\\Delta T$ ($D = \\lambda/(\\rho c)$, $\\tau \\sim L^2/D$), and steady planar resistance $R_{th} = e/(\\lambda S)$."
                },
                tip: {
                  fr: "Loi d'échelle réflexe en diffusion : doubler l'épaisseur $L$ d'un milieu **quadruple** le temps de diffusion thermique $\\tau \\sim L^2 / D$ !",
                  en: "Diffusion scaling: doubling thickness $L$ quadruples diffusion time $\\tau \\sim L^2 / D$!"
                },
                formula: "$$\\vec{j}_{th} = -\\lambda\\vec{\\nabla}T \\quad ; \\quad \\frac{\\partial T}{\\partial t} = D\\Delta T \\quad ; \\quad R_{th} = \\frac{e}{\\lambda S}$$",
                example: {
                  problem: { fr: "Une vitre de surface $S = 2\\text{ m}^2$, d'épaisseur $e = 0{,}01\\text{ m}$ et conductivité $\\lambda = 1\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$ sépare $20^\\circ\\text{C}$ et $10^\\circ\\text{C}$. Calculer $R_{th}$ et le flux $\\Phi$.", en: "Glass pane $S=2\\text{ m}^2, e=0.01\\text{ m}, \\lambda=1$ between $20^\\circ\\text{C}$ and $10^\\circ\\text{C}$. Find $R_{th}$ and $\\Phi$." },
                  steps: [
                    { title: { fr: "Calculer $R_{th} = e / (\\lambda S)$", en: "Compute $R_{th}$" }, detail: { fr: "$R_{th} = \\frac{0{,}01}{1 \\times 2} = 0{,}005\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$R_{th} = 0.005\\text{ K/W}$." } },
                    { title: { fr: "Calculer $\\Phi = \\Delta T / R_{th}$", en: "Compute $\\Phi$" }, detail: { fr: "$\\Phi = \\frac{10}{0{,}005} = 2000\\text{ W}$.", en: "$\\Phi = 2000\\text{ W}$." } }
                  ],
                  conclusion: { fr: "$R_{th} = 0{,}005\\text{ K}\\cdot\\text{W}^{-1}$ et $\\Phi = 2000\\text{ W}$.", en: "$R_{th} = 0.005$, $\\Phi = 2000\\text{ W}$." }
                },
                exercises: [
                  { question: { fr: "Résistance thermique $R_{th} = e/(\\lambda S)$ (en $\\text{K}\\cdot\\text{W}^{-1}$) pour $e = 0{,}2\\text{ m}, \\lambda = 0{,}5, S = 4\\text{ m}^2$ ?", en: "$R_{th}$ for $e=0.2, \\lambda=0.5, S=4$?" }, answers: ["0.1", "1/10"], hint: { fr: "$0{,}2 / 2$.", en: "$0.1$." }, solution: { fr: "$0{,}1\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.1$." } },
                  { question: { fr: "Flux $\\Phi$ (en $\\text{W}$) si $\\Delta T = 25\\text{ K}$ et $R_{th} = 0{,}1\\text{ K}\\cdot\\text{W}^{-1}$ ?", en: "Heat flux for $\\Delta T=25, R_{th}=0.1$?" }, answers: ["250"], hint: { fr: "$25 / 0{,}1$.", en: "$250$." }, solution: { fr: "$250\\text{ W}$.", en: "$250$." } },
                  { question: { fr: "Si on triple l'épaisseur $L$ d'une plaque, par combien est multiplié le temps de diffusion $\\tau = L^2 / D$ ?", en: "Tripling $L$ multiplies diffusion time $\\tau = L^2/D$ by?" }, answers: ["9"], hint: { fr: "$3^2 = 9$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
                  { question: { fr: "Densité de flux $j_{th} = \\lambda \\frac{\\Delta T}{e}$ (en $\\text{W}\\cdot\\text{m}^{-2}$) pour $\\lambda = 2, \\Delta T = 15, e = 0{,}3\\text{ m}$ ?", en: "Flux density $j_{th}$ for $\\lambda=2, \\Delta T=15, e=0.3$?" }, answers: ["100"], hint: { fr: "$2 \\times 15 / 0{,}3$.", en: "$100$." }, solution: { fr: "$100\\text{ W}\\cdot\\text{m}^{-2}$.", en: "$100$." } },
                  { question: { fr: "En régime permanent 1D sans sources, que vaut $\\frac{d^2 T}{dx^2}$ ?", en: "In steady 1D heat conduction without sources, $d^2T/dx^2 = ?$" }, answers: ["0"], hint: { fr: "Profil linéaire.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Température au milieu ($x = e/2$) d'un mur homogène entre $T_1 = 30^\\circ\\text{C}$ et $T_2 = 10^\\circ\\text{C}$ ?", en: "Midpoint temperature in a homogeneous wall between $30^\\circ\\text{C}$ and $10^\\circ\\text{C}$?" }, answers: ["20"], hint: { fr: "Moyenne $(30+10)/2$.", en: "$20$." }, solution: { fr: "$20^\\circ\\text{C}$.", en: "$20$." } },
                  { question: { fr: "Deux parois identiques de $R_{th} = 0{,}2$ sont en **parallèle**. Résistance thermique équivalente ?", en: "Parallel equivalent of two $0.2\\text{ K/W}$ walls?" }, answers: ["0.1", "1/10"], hint: { fr: "$0{,}2 / 2$.", en: "$0.1$." }, solution: { fr: "$0{,}1\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.1$." } },
                  { question: { fr: "Diffusivité $D = \\lambda / (\\rho c)$ (en $\\text{m}^2\\cdot\\text{s}^{-1}$) si $\\lambda = 400$, $\\rho c = 4 \\times 10^6$ (donner en $10^{-4}$, soit `1e-4`) ?", en: "Diffusivity $D$ for $\\lambda=400, \\rho c = 4\\times 10^6$?" }, answers: ["1e-4", "0.0001"], hint: { fr: "$400 / (4\\times 10^6) = 10^{-4}$.", en: "$1e-4$." }, solution: { fr: "$10^{-4}\\text{ m}^2\\cdot\\text{s}^{-1}$.", en: "$10^{-4}$." } },
                  { question: { fr: "Temps caractéristique $\\tau = L^2 / D$ (en $\\text{s}$) pour $L = 0{,}1\\text{ m}$ et $D = 10^{-4}\\text{ m}^2\\cdot\\text{s}^{-1}$ ?", en: "Diffusion time $\\tau = L^2/D$ for $L=0.1, D=10^{-4}$?" }, answers: ["100"], hint: { fr: "$0{,}01 / 10^{-4}$.", en: "$100$." }, solution: { fr: "$100\\text{ s}$.", en: "$100$." } },
                  { question: { fr: "Si on double la conductivité $\\lambda$ d'une paroi à $\\Delta T$ fixé, par combien est multiplié le flux $\\Phi$ ?", en: "Doubling $\\lambda$ multiplies heat flux $\\Phi$ by?" }, answers: ["2"], hint: { fr: "$\\Phi \\propto \\lambda$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$R_{th}$ pour $e = 0{,}1\\text{ m}, \\lambda = 0{,}05, S = 10\\text{ m}^2$ ?", en: "$R_{th}$ for $e=0.1, \\lambda=0.05, S=10$?" }, answers: ["0.2", "1/5"], hint: { fr: "$0{,}1 / 0{,}5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
              { question: { fr: "Flux $\\Phi$ pour $\\Delta T = 16\\text{ K}$ et $R_{th} = 0{,}2\\text{ K}\\cdot\\text{W}^{-1}$ ?", en: "Flux for $\\Delta T=16, R_{th}=0.2$?" }, answers: ["80"], hint: { fr: "$16 / 0{,}2$.", en: "$80$." }, solution: { fr: "$80$.", en: "$80$." } },
              { question: { fr: "Température au milieu d'une paroi homogène entre $40^\\circ\\text{C}$ et $0^\\circ\\text{C}$ ?", en: "Midpoint temperature between $40^\\circ\\text{C}$ and $0^\\circ\\text{C}$?" }, answers: ["20"], hint: { fr: "$20$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
              { question: { fr: "$\\tau = L^2 / D$ pour $L = 0{,}2\\text{ m}$ et $D = 10^{-4}\\text{ m}^2\\cdot\\text{s}^{-1}$ ?", en: "$\\tau$ for $L=0.2, D=10^{-4}$?" }, answers: ["400"], hint: { fr: "$0{,}04 / 10^{-4}$.", en: "$400$." }, solution: { fr: "$400$.", en: "$400$." } },
              { question: { fr: "Résistance équivalente de $R_1 = 0{,}3$ et $R_2 = 0{,}6$ en parallèle ?", en: "Parallel equivalent of $0.3$ and $0.6$?" }, answers: ["0.2", "1/5"], hint: { fr: "$(0{,}3 \\times 0{,}6) / 0{,}9$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // PRÉPA SPÉ — PC (3 chapitres)
  // =========================================================================
  {
    id: "pc",
    cycle: "prepa",
    name: { fr: "Prépa Spé — PC (Physique-Chimie)", en: "CPGE Year 2 — PC (Physics & Chemistry)" },
    shortName: { fr: "PC", en: "PC" },
    themes: [
      {
        id: "pc-pc-core",
        name: { fr: "Ondes EM, Fluides & Électrochimie", en: "EM Waves, Fluid Dynamics & Electrochemistry" },
        icon: "⚗",
        chapters: [
          {
            id: "pc-pc-ondes-em",
            title: { fr: "Ondes électromagnétiques dans les conducteurs et effet de peau", en: "EM Waves in Conductors & Skin Effect" },
            subtitle: { fr: "Approximation ARQS conducteur, épaisseur de peau $\\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}}$ et réflexion métallique", en: "Skin depth $\\delta$, conductor attenuation & metallic reflection" },
            diagram: "effet-peau",
            sections: [
              {
                title: { fr: "1. Relation de dispersion dans un bon conducteur et épaisseur de peau $\\delta$", en: "1. Good Conductor Dispersion & Skin Depth $\\delta$" },
                content: {
                  fr: "**Dans un conducteur ohmique ($\\vec{j} = \\gamma \\vec{E}$) aux fréquences usuelles ($\\omega \\ll \\gamma / \\varepsilon_0$) :**\nLe courant de déplacement est négligeable devant le courant de conduction, donnant une équation de diffusion $\\Delta \\vec{E} = \\mu_0 \\gamma \\frac{\\partial \\vec{E}}{\\partial t}$ et la relation de dispersion $\\underline{k}^2 = i \\mu_0 \\gamma \\omega$.\nOn en déduit l'**épaisseur de peau** :\n$$\\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}} \\quad \\text{et} \\quad |E(z)| = E_0 e^{-z/\\delta}.$$",
                  en: "**Good conductor:** $k^2 = i\\mu_0\\gamma\\omega$ gives skin depth $\\delta = \\sqrt{2/(\\mu_0\\gamma\\omega)}$ and decay $E_0 e^{-z/\\delta}$."
                },
                tip: {
                  fr: "Plus la fréquence $f$ augmente, plus $\\delta \\propto 1/\\sqrt{f}$ est **petite** : le courant se concentre en surface du conducteur !",
                  en: "As frequency increases, skin depth $\\delta \\propto 1/\\sqrt{f}$ shrinks!"
                },
                formula: "$$\\underline{k} = \\frac{1 + i}{\\delta} \\quad ; \\quad \\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}} \\quad ; \\quad |E(z)| = E_0 e^{-z/\\delta}$$",
                example: {
                  problem: { fr: "Si l'épaisseur de peau dans le cuivre vaut $\\delta_1 = 10\\text{ mm}$ à $f_1 = 50\\text{ Hz}$, que vaut $\\delta_2$ (en $\\text{mm}$) à $f_2 = 5000\\text{ Hz}$ ?", en: "Skin depth is $10\\text{ mm}$ at $50\\text{ Hz}$. Find $\\delta_2$ at $5000\\text{ Hz}$." },
                  steps: [
                    { title: { fr: "Utiliser la loi d'échelle $\\delta \\propto 1/\\sqrt{f}$", en: "Use $\\delta \\propto 1/\\sqrt{f}$" }, detail: { fr: "$\\frac{\\delta_2}{\\delta_1} = \\sqrt{\\frac{f_1}{f_2}} = \\sqrt{\\frac{50}{5000}} = \\frac{1}{10}$.", en: "Ratio is $1/10$." } },
                    { title: { fr: "Calculer $\\delta_2$", en: "Compute $\\delta_2$" }, detail: { fr: "$\\delta_2 = 10 / 10 = 1\\text{ mm}$.", en: "$\\delta_2 = 1\\text{ mm}$." } }
                  ],
                  conclusion: { fr: "$\\delta_2 = 1\\text{ mm}$.", en: "$\\delta_2 = 1\\text{ mm}$." }
                },
                exercises: [
                  { question: { fr: "Si la fréquence $f$ est multipliée par $4$, par combien est divisée l'épaisseur de peau $\\delta$ ?", en: "Quadrupling $f$ divides skin depth $\\delta$ by?" }, answers: ["2"], hint: { fr: "$\\sqrt{4} = 2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
                  { question: { fr: "Si la conductivité $\\gamma$ est multipliée par $9$, par combien est divisée $\\delta$ ?", en: "Multiplying $\\gamma$ by $9$ divides $\\delta$ by?" }, answers: ["3"], hint: { fr: "$\\sqrt{9} = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
                  { question: { fr: "Coefficient de réflexion en puissance $R$ sur un **conducteur parfait** ($\\gamma \\to +\\infty$) ?", en: "Power reflectance $R$ on a perfect conductor?" }, answers: ["1"], hint: { fr: "Réflexion totale.", en: "$1$." }, solution: { fr: "$1$ ($100\\%$).", en: "$1$." } },
                  { question: { fr: "Champ électrique à l'intérieur d'un conducteur parfait ?", en: "Electric field inside a perfect conductor?" }, answers: ["0"], hint: { fr: "$\\vec{E} = \\vec{0}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Rapport $|E(z = \\delta)| / E_0$ approché ($e^{-1} \\approx 0{,}37$) ?", en: "Approx ratio $|E(\\delta)|/E_0$?" }, answers: ["0.37"], hint: { fr: "$e^{-1} \\approx 0{,}37$.", en: "$0.37$." }, solution: { fr: "$0{,}37$.", en: "$0.37$." } },
                  { question: { fr: "À $z = \\delta$, la puissance ($\\propto E^2$) est multipliée par $e^{-2} \\approx$ (donner $0{,}14$) ?", en: "Power fraction $e^{-2}$ at $z = \\delta$?" }, answers: ["0.14"], hint: { fr: "$0{,}37^2 \\approx 0{,}14$.", en: "$0.14$." }, solution: { fr: "$0{,}14$.", en: "$0.14$." } },
                  { question: { fr: "Si $\\delta = 2\\text{ mm}$ à $1\\text{ kHz}$, valeur de $\\delta$ (en $\\text{mm}$) à $4\\text{ kHz}$ ?", en: "If $\\delta = 2\\text{ mm}$ at $1\\text{ kHz}$, find $\\delta$ at $4\\text{ kHz}$." }, answers: ["1"], hint: { fr: "$2 / 2$.", en: "$1$." }, solution: { fr: "$1\\text{ mm}$.", en: "$1$." } },
                  { question: { fr: "Si $\\delta = 0{,}5\\text{ mm}$ à $100\\text{ kHz}$, valeur de $\\delta$ (en $\\text{mm}$) à $25\\text{ kHz}$ ?", en: "If $\\delta = 0.5\\text{ mm}$ at $100\\text{ kHz}$, find $\\delta$ at $25\\text{ kHz}$." }, answers: ["1"], hint: { fr: "$0{,}5 \\times 2$.", en: "$1$." }, solution: { fr: "$1\\text{ mm}$.", en: "$1$." } },
                  { question: { fr: "Distance entre deux nœuds consécutifs d'une onde stationnaire (en multiples de $\\lambda$) ?", en: "Distance between consecutive nodes in a standing wave (in $\\lambda$)?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\lambda / 2$.", en: "$0.5$." }, solution: { fr: "$0{,}5\\,\\lambda$.", en: "$0.5$." } },
                  { question: { fr: "Déphasage (en degrés) entre $\\underline{B}$ et $\\underline{E}$ dans un bon conducteur ($\\arg(1+i)$) ?", en: "Phase lag (deg) of $\\underline{B}$ behind $\\underline{E}$ in a good conductor?" }, answers: ["45"], hint: { fr: "$\\pi/4 = 45^\\circ$.", en: "$45$." }, solution: { fr: "$45^\\circ$.", en: "$45$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Si $f$ est multipliée par $16$, par combien est divisée $\\delta$ ?", en: "Multiplying $f$ by $16$ divides $\\delta$ by?" }, answers: ["4"], hint: { fr: "$\\sqrt{16}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
              { question: { fr: "Si $\\delta = 6\\text{ mm}$ à $100\\text{ Hz}$, valeur (en $\\text{mm}$) à $900\\text{ Hz}$ ?", en: "If $\\delta=6\\text{ mm}$ at $100\\text{ Hz}$, find $\\delta$ at $900\\text{ Hz}$." }, answers: ["2"], hint: { fr: "$6 / 3$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Coefficient de réflexion $R$ sur un métal parfait ?", en: "Reflectance $R$ of a perfect metal?" }, answers: ["1"], hint: { fr: "$1$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
              { question: { fr: "Déphasage (en degrés) entre $\\vec{E}$ et $\\vec{B}$ dans un bon conducteur ?", en: "Phase shift (deg) between $E$ and $B$ in a good conductor?" }, answers: ["45"], hint: { fr: "$45^\\circ$.", en: "$45$." }, solution: { fr: "$45$.", en: "$45$." } },
              { question: { fr: "Distance entre deux nœuds d'onde stationnaire si $\\lambda = 6\\text{ cm}$ (en $\\text{cm}$) ?", en: "Node spacing if $\\lambda = 6\\text{ cm}$?" }, answers: ["3"], hint: { fr: "$\\lambda / 2$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
            ]
          },
          {
            id: "pc-pc-meca-fluides",
            title: { fr: "Dynamique des fluides, débit et théorème de Bernoulli", en: "Fluid Dynamics, Flow Rate & Bernoulli's Theorem" },
            subtitle: { fr: "Conservation du débit $D_v = Sv$, Bernoulli $P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{cte}$ et Reynolds", en: "Continuity equation, Bernoulli's law & Reynolds number" },
            diagram: "bernoulli",
            sections: [
              {
                title: { fr: "1. Conservation du débit, théorème de Bernoulli et formule de Torricelli", en: "1. Continuity, Bernoulli's Theorem & Torricelli's Law" },
                content: {
                  fr: "**Conservation du débit volumique (écoulement stationnaire incompressible) :**\n$$D_v = S_1 v_1 = S_2 v_2 \\quad (\\text{en } \\text{m}^3\\cdot\\text{s}^{-1}).$$\n**Théorème de Bernoulli (fluide parfait, incompressible, stationnaire, le long d'une ligne de courant) :**\n$$P + \\frac{1}{2} \\rho v^2 + \\rho g z = \\text{cte}.$$\n**Conséquences phares :** effet Venturi ($S \\searrow \\implies v \\nearrow \\implies P \\searrow$) et vidange de Torricelli ($v = \\sqrt{2 g h}$).",
                  en: "**Continuity:** $S_1 v_1 = S_2 v_2$. **Bernoulli:** $P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{const}$ along a streamline (giving Venturi effect and Torricelli $v = \\sqrt{2gh}$)."
                },
                tip: {
                  fr: "Vérifie TOUJOURS les **4 hypothèses** avant d'appliquer Bernoulli en DS : fluide **parfait** (non visqueux), **incompressible**, écoulement **stationnaire**, le long d'une **ligne de courant** !",
                  en: "Always state all 4 hypotheses before applying Bernoulli in an exam!"
                },
                formula: "$$D_v = S v = \\text{cte} \\quad ; \\quad P + \\frac{1}{2}\\rho v^2 + \\rho g z = \\text{cte} \\quad ; \\quad \\text{Re} = \\frac{\\rho v L}{\\eta}$$",
                example: {
                  problem: { fr: "De l'eau ($\\rho = 1000$) s'écoule dans un tuyau horizontal passant de $S_1 = 4\\text{ cm}^2$ ($v_1 = 2\\text{ m}\\cdot\\text{s}^{-1}$) à $S_2 = 1\\text{ cm}^2$. Calculer $v_2$ et la chute de pression $P_1 - P_2$ (en $\\text{kPa}$).", en: "Horizontal pipe narrows from $4\\text{ cm}^2$ ($v_1=2\\text{ m/s}$) to $1\\text{ cm}^2$. Find $v_2$ and $P_1 - P_2$ (kPa)." },
                  steps: [
                    { title: { fr: "Conservation du débit", en: "Continuity" }, detail: { fr: "$v_2 = \\frac{S_1}{S_2} v_1 = 4 \\times 2 = 8\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$v_2 = 8\\text{ m/s}$." } },
                    { title: { fr: "Bernoulli ($z_1 = z_2$)", en: "Bernoulli ($z_1=z_2$)" }, detail: { fr: "$P_1 - P_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2) = 500 \\times (64 - 4) = 30\\,000\\text{ Pa} = 30\\text{ kPa}$.", en: "$P_1 - P_2 = 30\\text{ kPa}$." } }
                  ],
                  conclusion: { fr: "$v_2 = 8\\text{ m}\\cdot\\text{s}^{-1}$ et $P_1 - P_2 = 30\\text{ kPa}$.", en: "$v_2 = 8\\text{ m/s}$, $\\Delta P = 30\\text{ kPa}$." }
                },
                exercises: [
                  { question: { fr: "Si $S_1 = 6\\text{ cm}^2$, $v_1 = 3\\text{ m}\\cdot\\text{s}^{-1}$ et $S_2 = 2\\text{ cm}^2$, calculer $v_2$ (en $\\text{m}\\cdot\\text{s}^{-1}$).", en: "Find $v_2$ if $S_1=6, v_1=3, S_2=2$." }, answers: ["9"], hint: { fr: "$6 \\times 3 / 2$.", en: "$9$." }, solution: { fr: "$9\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$9$." } },
                  { question: { fr: "Formule de Torricelli : vitesse d'éjection $v = \\sqrt{2gh}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $h = 5\\text{ m}$ ($g = 10$) ?", en: "Torricelli speed for $h = 5\\text{ m}$ ($g=10$)?" }, answers: ["10"], hint: { fr: "$\\sqrt{100}$.", en: "$10$." }, solution: { fr: "$10\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$10$." } },
                  { question: { fr: "Pression dynamique $\\frac{1}{2}\\rho v^2$ (en $\\text{kPa}$) dans l'eau ($\\rho = 1000$) à $v = 4\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Dynamic pressure (kPa) in water at $v = 4\\text{ m/s}$?" }, answers: ["8"], hint: { fr: "$500 \\times 16 = 8000\\text{ Pa}$.", en: "$8$." }, solution: { fr: "$8\\text{ kPa}$.", en: "$8$." } },
                  { question: { fr: "Si le rayon $r$ d'un tuyau est divisé par $2$, par combien est multipliée la vitesse $v$ ?", en: "Halving pipe radius $r$ multiplies speed $v$ by?" }, answers: ["4"], hint: { fr: "$S = \\pi r^2$ est divisée par $4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "Débit massique $D_m = \\rho D_v$ (en $\\text{kg}\\cdot\\text{s}^{-1}$) pour de l'eau ($\\rho = 1000$) avec $D_v = 0{,}005\\text{ m}^3\\cdot\\text{s}^{-1}$ ?", en: "Mass flow rate (kg/s) for water with $D_v = 0.005\\text{ m}^3/\\text{s}$?" }, answers: ["5"], hint: { fr: "$1000 \\times 0{,}005$.", en: "$5$." }, solution: { fr: "$5\\text{ kg}\\cdot\\text{s}^{-1}$.", en: "$5$." } },
                  { question: { fr: "Tube de Pitot dans l'eau ($\\rho = 1000$) mesurant $\\Delta P = 18\\text{ kPa}$. Vitesse $v = \\sqrt{2\\Delta P / \\rho}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "Pitot tube in water reads $\\Delta P = 18\\text{ kPa}$. Find $v$." }, answers: ["6"], hint: { fr: "$\\sqrt{36} = 6$.", en: "$6$." }, solution: { fr: "$6\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$6$." } },
                  { question: { fr: "Nombre de Reynolds $\\text{Re} = \\frac{\\rho v L}{\\eta}$ pour $\\rho = 1000, v = 2, L = 0{,}01, \\eta = 0{,}001$ ?", en: "Reynolds number for $\\rho=1000, v=2, L=0.01, \\eta=0.001$?" }, answers: ["20000"], hint: { fr: "$20 / 0{,}001$.", en: "$20000$." }, solution: { fr: "$20\\,000$ (turbulent).", en: "$20000$." } },
                  { question: { fr: "Divergence du champ des vitesses $\\text{div}\\,\\vec{v}$ pour un écoulement incompressible ?", en: "$\\text{div}\\,\\vec{v}$ for incompressible flow?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Chute de pression $P_1 - P_2$ (en $\\text{kPa}$) dans un Venturi horizontal d'eau où $v_1 = 0$ et $v_2 = 6\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "$P_1 - P_2$ (kPa) in horizontal water pipe with $v_1=0, v_2=6$?" }, answers: ["18"], hint: { fr: "$500 \\times 36 = 18\\,000\\text{ Pa}$.", en: "$18$." }, solution: { fr: "$18\\text{ kPa}$.", en: "$18$." } },
                  { question: { fr: "Torricelli : hauteur $h$ (en $\\text{m}$) nécessaire pour obtenir $v = 20\\text{ m}\\cdot\\text{s}^{-1}$ ($g = 10$) ?", en: "Height $h$ (m) for Torricelli speed $20\\text{ m/s}$ ($g=10$)?" }, answers: ["20"], hint: { fr: "$v^2 / (2g) = 400 / 20$.", en: "$20$." }, solution: { fr: "$20\\text{ m}$.", en: "$20$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Si $S_1 = 10, v_1 = 2, S_2 = 4$, calculer $v_2$.", en: "Find $v_2$ for $S_1=10, v_1=2, S_2=4$." }, answers: ["5"], hint: { fr: "$20 / 4$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
              { question: { fr: "Torricelli : $v$ pour $h = 20\\text{ m}$ ($g = 10$) ?", en: "Torricelli speed for $h=20\\text{ m}$ ($g=10$)?" }, answers: ["20"], hint: { fr: "$\\sqrt{400}$.", en: "$20$." }, solution: { fr: "$20$.", en: "$20$." } },
              { question: { fr: "Pression dynamique (en $\\text{kPa}$) dans l'eau ($\\rho = 1000$) à $v = 10\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Dynamic pressure (kPa) in water at $10\\text{ m/s}$?" }, answers: ["50"], hint: { fr: "$500 \\times 100$.", en: "$50$." }, solution: { fr: "$50$.", en: "$50$." } },
              { question: { fr: "Si le rayon du tuyau est divisé par $3$, par combien est multipliée $v$ ?", en: "Dividing radius by $3$ multiplies $v$ by?" }, answers: ["9"], hint: { fr: "$3^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
              { question: { fr: "Pitot dans l'eau : $\\Delta P = 8\\text{ kPa}$, trouver $v$ (en $\\text{m}\\cdot\\text{s}^{-1}$).", en: "Pitot in water with $\\Delta P = 8\\text{ kPa}$. Find $v$." }, answers: ["4"], hint: { fr: "$\\sqrt{16}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
            ]
          },
          {
            id: "pc-pc-chimie-orga",
            title: { fr: "Thermodynamique chimique, piles et loi de Nernst", en: "Chemical Thermodynamics, Cells & Nernst Equation" },
            subtitle: { fr: "$\\Delta_r G^\\circ = -RT\\ln K^\\circ$, loi de Nernst $E = E^\\circ + \\frac{0{,}06}{n}\\log\\frac{[\\text{Ox}]}{[\\text{Red}]}$ et piles", en: "Gibbs energy, Nernst potential & electrochemical cells" },
            diagram: "pile-daniell",
            sections: [
              {
                title: { fr: "1. Enthalpie libre de réaction, loi de Nernst et piles électrochimiques", en: "1. Gibbs Free Energy, Nernst Law & Galvanic Cells" },
                content: {
                  fr: "**Relation fondamentale entre thermodynamique et constante d'équilibre :**\n$$\\Delta_r G = \\Delta_r G^\\circ + R T \\ln(Q_r) \\quad \\text{et} \\quad \\Delta_r G^\\circ = - R T \\ln(K^\\circ).$$\n**Formule de Nernst (à $25^\\circ\\text{C}$, $\\frac{RT}{F}\\ln 10 \\approx 0{,}06\\text{ V}$) :**\nPour un couple $\\text{Ox} + n\\,e^- = \\text{Red}$ :\n$$E = E^\\circ + \\frac{0{,}06}{n} \\log\\left(\\frac{a_{\\text{Ox}}}{a_{\\text{Red}}}\\right).$$\nDans une pile qui débite, l'**oxydation** a lieu à l'**anode** (−) et la **réduction** à la **cathode** (+), de f.é.m. $e = E_+ - E_- > 0$.",
                  en: "**Gibbs & Nernst:** $\\Delta_r G^\\circ = -RT\\ln K^\\circ$ and $E = E^\\circ + \\frac{0.06}{n}\\log(a_{\\text{Ox}}/a_{\\text{Red}})$ at $25^\\circ\\text{C}$. Cell emf $e = E_{\\text{cathode}} - E_{\\text{anode}}$."
                },
                tip: {
                  fr: "Mnémotechnique imparable : **A**node = **O**xydation (deux voyelles) ; **C**athode = **R**éduction (deux consonnes) !",
                  en: "Classic mnemonic: **A**node = **O**xidation (vowels), **C**athode = **R**eduction (consonants)!"
                },
                formula: "$$\\Delta_r G^\\circ = -RT\\ln K^\\circ \\quad ; \\quad E = E^\\circ + \\frac{0{,}06}{n}\\log\\frac{a_{\\text{Ox}}}{a_{\\text{Red}}} \\quad ; \\quad e = E_+ - E_-$$",
                example: {
                  problem: { fr: "Une pile Daniell associe $\\text{Cu}^{2+}/\\text{Cu}$ ($E_1^\\circ = +0{,}34\\text{ V}$) et $\\text{Zn}^{2+}/\\text{Zn}$ ($E_2^\\circ = -0{,}76\\text{ V}$) dans les conditions standard. Calculer sa f.é.m. $e^\\circ$.", en: "Standard Daniell cell with $E^\\circ(\\text{Cu}^{2+}/\\text{Cu})=+0.34\\text{ V}$ and $E^\\circ(\\text{Zn}^{2+}/\\text{Zn})=-0.76\\text{ V}$. Find $e^\\circ$." },
                  steps: [
                    { title: { fr: "Identifier cathode (+) et anode (−)", en: "Identify cathode (+) and anode (−)" }, detail: { fr: "$E_1^\\circ > E_2^\\circ$ : le cuivre est la cathode (+) et le zinc l'anode (−).", en: "Cu is cathode (+), Zn is anode (−)." } },
                    { title: { fr: "Calculer $e^\\circ = E_+^\\circ - E_-^\\circ$", en: "Compute $e^\\circ$" }, detail: { fr: "$e^\\circ = 0{,}34 - (-0{,}76) = 1{,}10\\text{ V}$.", en: "$e^\\circ = 1.10\\text{ V}$." } }
                  ],
                  conclusion: { fr: "$e^\\circ = 1{,}10\\text{ V}$.", en: "$e^\\circ = 1.10\\text{ V}$." }
                },
                exercises: [
                  { question: { fr: "Potentiel $E$ (en $\\text{V}$) du couple $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($E^\\circ = 0{,}77\\text{ V}, n=1$) si $[\\text{Fe}^{3+}]/[\\text{Fe}^{2+}] = 10$ ?", en: "$E$ (V) for $E^\\circ=0.77, n=1$, ratio $10$?" }, answers: ["0.83"], hint: { fr: "$0{,}77 + 0{,}06 \\times 1$.", en: "$0.83$." }, solution: { fr: "$0{,}83\\text{ V}$.", en: "$0.83$." } },
                  { question: { fr: "Potentiel $E$ (en $\\text{V}$) de $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ = 0{,}34\\text{ V}, n=2$) si $[\\text{Cu}^{2+}] = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "$E$ (V) for $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ=0.34, n=2$) at $[\\text{Cu}^{2+}]=10^{-2}$?" }, answers: ["0.28"], hint: { fr: "$0{,}34 + 0{,}03 \\times (-2) = 0{,}34 - 0{,}06$.", en: "$0.28$." }, solution: { fr: "$0{,}28\\text{ V}$.", en: "$0.28$." } },
                  { question: { fr: "f.é.m. standard $e^\\circ$ (en $\\text{V}$) d'une pile avec $E_+^\\circ = 0{,}80\\text{ V}$ et $E_-^\\circ = 0{,}34\\text{ V}$ ?", en: "Standard emf $e^\\circ$ for $0.80\\text{ V}$ and $0.34\\text{ V}$?" }, answers: ["0.46"], hint: { fr: "$0{,}80 - 0{,}34$.", en: "$0.46$." }, solution: { fr: "$0{,}46\\text{ V}$.", en: "$0.46$." } },
                  { question: { fr: "Valeur de la f.é.m. $e = E_+ - E_-$ lorsque la pile est **complètement usée** (à l'équilibre) ?", en: "Cell emf $e$ when completely discharged (at equilibrium)?" }, answers: ["0"], hint: { fr: "$E_+ = E_-$.", en: "$0$." }, solution: { fr: "$0\\text{ V}$.", en: "$0$." } },
                  { question: { fr: "Valeur de $\\Delta_r G$ à l'équilibre chimique ?", en: "$\\Delta_r G$ at chemical equilibrium?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
                  { question: { fr: "Potentiel $E$ (en $\\text{V}$) de $\\text{Ag}^+/\\text{Ag}$ ($E^\\circ = 0{,}80\\text{ V}, n=1$) pour $[\\text{Ag}^+] = 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "$E$ for $\\text{Ag}^+/\\text{Ag}$ ($E^\\circ=0.80, n=1$) at $10^{-3}$?" }, answers: ["0.62"], hint: { fr: "$0{,}80 - 3 \\times 0{,}06$.", en: "$0.62$." }, solution: { fr: "$0{,}62\\text{ V}$.", en: "$0.62$." } },
                  { question: { fr: "Dans un diagramme $E$-pH, pente $\\frac{dE}{d\\text{pH}}$ (en $\\text{V}$ par unité pH) du couple $\\text{H}^+/\\text{H}_2$ ($2\\,\\text{H}^+ + 2e^- = \\text{H}_2$) ?", en: "Slope $dE/d\\text{pH}$ (V/pH) of $\\text{H}^+/\\text{H}_2$?" }, answers: ["-0.06"], hint: { fr: "$-0{,}06\\text{ V}$.", en: "$-0.06$." }, solution: { fr: "$-0{,}06\\text{ V}$.", en: "$-0.06$." } },
                  { question: { fr: "Charge maximale $Q = n(e^-) \\cdot F$ (en $\\text{C}$) si $n(e^-) = 0{,}1\\text{ mol}$ et $F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$ ?", en: "Charge $Q$ (C) for $0.1\\text{ mol } e^-$ ($F = 96500$)?" }, answers: ["9650"], hint: { fr: "$0{,}1 \\times 96\\,500$.", en: "$9650$." }, solution: { fr: "$9650\\text{ C}$.", en: "$9650$." } },
                  { question: { fr: "Si $\\Delta_r G^\\circ = -5\\text{ kJ}\\cdot\\text{mol}^{-1} < 0$, $K^\\circ$ est-il $> 1$ (1) ou $< 1$ (0) ?", en: "If $\\Delta_r G^\\circ < 0$, is $K^\\circ > 1$ (1) or $< 1$ (0)?" }, answers: ["1"], hint: { fr: "$\\ln K^\\circ > 0 \\implies K^\\circ > 1$.", en: "$1$." }, solution: { fr: "$1$ ($K^\\circ > 1$).", en: "$1$." } },
                  { question: { fr: "Pour $\\log K^\\circ = \\frac{n(E_1^\\circ - E_2^\\circ)}{0{,}06}$ avec $n=2$ et $\\Delta E^\\circ = 0{,}30\\text{ V}$, que vaut $\\log K^\\circ$ ?", en: "Compute $\\log K^\\circ$ for $n=2, \\Delta E^\\circ = 0.30\\text{ V}$." }, answers: ["10"], hint: { fr: "$2 \\times 0{,}30 / 0{,}06 = 10$.", en: "$10$." }, solution: { fr: "$10$ ($K^\\circ = 10^{10}$).", en: "$10$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$e^\\circ$ (en $\\text{V}$) pour $E_+^\\circ = 0{,}77\\text{ V}$ et $E_-^\\circ = -0{,}44\\text{ V}$ ?", en: "$e^\\circ$ for $0.77\\text{ V}$ and $-0.44\\text{ V}$?" }, answers: ["1.21"], hint: { fr: "$0{,}77 + 0{,}44$.", en: "$1.21$." }, solution: { fr: "$1{,}21$.", en: "$1.21$." } },
              { question: { fr: "$E$ (en $\\text{V}$) de $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($E^\\circ = 0{,}77, n=1$) si $[\\text{Fe}^{3+}]/[\\text{Fe}^{2+}] = 0{,}01$ ?", en: "$E$ for $E^\\circ=0.77, n=1$, ratio $0.01$?" }, answers: ["0.65"], hint: { fr: "$0{,}77 - 0{,}12$.", en: "$0.65$." }, solution: { fr: "$0{,}65$.", en: "$0.65$." } },
              { question: { fr: "$\\log K^\\circ$ pour $n = 1$ et $\\Delta E^\\circ = 0{,}36\\text{ V}$ ?", en: "$\\log K^\\circ$ for $n=1, \\Delta E^\\circ=0.36\\text{ V}$?" }, answers: ["6"], hint: { fr: "$0{,}36 / 0{,}06$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
              { question: { fr: "Pente (en $\\text{V}$/pH) d'une frontière à $2\\,\\text{H}^+$ et $2\\,e^-$ ?", en: "Slope (V/pH) for $2\\,\\text{H}^+$ and $2 e^-$?" }, answers: ["-0.06"], hint: { fr: "$-0{,}06$.", en: "$-0.06$." }, solution: { fr: "$-0{,}06$.", en: "$-0.06$." } },
              { question: { fr: "Charge $Q$ (en $\\text{C}$) de $0{,}2\\text{ mol}$ d'électrons ($F = 96\\,500$) ?", en: "Charge of $0.2\\text{ mol } e^-$ ($F=96500$)?" }, answers: ["19300"], hint: { fr: "$0{,}2 \\times 96\\,500$.", en: "$19300$." }, solution: { fr: "$19\\,300$.", en: "$19300$." } }
            ]
          }
        ]
      }
    ]
  },

  // =========================================================================
  // PRÉPA SPÉ — PSI (3 chapitres)
  // =========================================================================
  {
    id: "psi",
    cycle: "prepa",
    name: { fr: "Prépa Spé — PSI (Physique & SI)", en: "CPGE Year 2 — PSI (Physics)" },
    shortName: { fr: "PSI", en: "PSI" },
    themes: [
      {
        id: "psi-pc-core",
        name: { fr: "Induction, Électronique & Mécanique des Fluides", en: "Induction, Electronics & Fluid Mechanics" },
        icon: "🔌",
        chapters: [
          {
            id: "psi-pc-induction",
            title: { fr: "Induction électromagnétique, loi de Faraday et rails de Laplace", en: "Electromagnetic Induction, Faraday & Laplace Rails" },
            subtitle: { fr: "Flux $\\Phi$, loi de Faraday $e = -\\frac{d\\Phi}{dt}$, loi de Lenz et couplage électromécanique", en: "Magnetic flux, Faraday's law, Lenz's law & rails" },
            diagram: "laplace",
            sections: [
              {
                title: { fr: "1. Loi de Faraday, loi de Lenz et force de Laplace", en: "1. Faraday's Law, Lenz's Law & Laplace Force" },
                content: {
                  fr: "**Loi de Faraday (convention récepteur/générateur orientée par la règle de la main droite) :**\n$$e = -\\frac{d\\Phi}{dt} \\quad \\text{avec } \\Phi = \\iint \\vec{B}\\cdot d\\vec{S}.$$\n**Loi de Lenz :** Les phénomènes d'induction s'opposent par leurs effets aux causes qui leur ont donné naissance (sur les rails de Laplace, la force de Laplace $F_L = -i a B$ **freine** la barre).\n**Conversion électromécanique parfaite :** $\\mathcal{P}_{\\text{Laplace}} + e \\cdot i = 0$.",
                  en: "**Faraday's law:** $e = -d\\Phi/dt$. **Lenz's law:** induced currents oppose the change producing them. **Electromechanical coupling:** $\\mathcal{P}_L + e i = 0$."
                },
                tip: {
                  fr: "Toujours vérifier le **signe** de ton résultat final grâce à la **loi de Lenz** : si la barre accélère, le courant induit doit créer une force de Laplace qui la freine !",
                  en: "Always double-check signs with Lenz's law: induced Laplace forces must oppose the motion!"
                },
                formula: "$$e = -\\frac{d\\Phi}{dt} \\quad ; \\quad \\vec{F}_L = i\\,\\vec{\\ell} \\wedge \\vec{B} \\quad ; \\quad \\mathcal{P}_L + e\\,i = 0$$",
                example: {
                  problem: { fr: "Une barre de longueur $a = 0{,}5\\text{ m}$ glisse à $v = 4\\text{ m}\\cdot\\text{s}^{-1}$ sur des rails ($R = 2\\,\\Omega$) dans $B = 0{,}5\\text{ T}$ perpendiculaire. Calculer $|e|$, $|i|$ et $|F_L|$.", en: "Bar $a=0.5\\text{ m}$ moves at $4\\text{ m/s}$ on rails ($R=2\\,\\Omega$) in $B=0.5\\text{ T}$. Find $|e|, |i|, |F_L|$." },
                  steps: [
                    { title: { fr: "Force électromotrice induite $|e| = B a v$", en: "Induced emf $|e| = B a v$" }, detail: { fr: "$|e| = 0{,}5 \\times 0{,}5 \\times 4 = 1\\text{ V}$.", en: "$|e| = 1\\text{ V}$." } },
                    { title: { fr: "Courant $|i| = |e|/R$ et force de Laplace $|F_L| = |i| a B$", en: "Current & Laplace force" }, detail: { fr: "$|i| = 1 / 2 = 0{,}5\\text{ A}$ et $|F_L| = 0{,}5 \\times 0{,}5 \\times 0{,}5 = 0{,}125\\text{ N}$.", en: "$|i|=0.5\\text{ A}, |F_L|=0.125\\text{ N}$." } }
                  ],
                  conclusion: { fr: "$|e| = 1\\text{ V}$, $|i| = 0{,}5\\text{ A}$ et $|F_L| = 0{,}125\\text{ N}$.", en: "$|e|=1\\text{ V}, |i|=0.5\\text{ A}, |F_L|=0.125\\text{ N}$." }
                },
                exercises: [
                  { question: { fr: "Flux magnétique $\\Phi = B S$ (en $\\text{Wb}$) pour $B = 0{,}4\\text{ T}$ perpendiculaire à $S = 0{,}5\\text{ m}^2$ ?", en: "Magnetic flux $\\Phi$ (Wb) for $B=0.4\\text{ T}, S=0.5\\text{ m}^2$?" }, answers: ["0.2", "1/5"], hint: { fr: "$0{,}4 \\times 0{,}5$.", en: "$0.2$." }, solution: { fr: "$0{,}2\\text{ Wb}$.", en: "$0.2$." } },
                  { question: { fr: "Valeur absolue $|e| = B a v$ (en $\\text{V}$) pour $B = 0{,}2\\text{ T}, a = 0{,}5\\text{ m}, v = 10\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "$|e| = Bav$ for $B=0.2, a=0.5, v=10$?" }, answers: ["1"], hint: { fr: "$0{,}2 \\times 0{,}5 \\times 10$.", en: "$1$." }, solution: { fr: "$1\\text{ V}$.", en: "$1$." } },
                  { question: { fr: "Force de Laplace $F_L = i a B$ (en $\\text{N}$) pour $i = 4\\text{ A}, a = 0{,}5\\text{ m}, B = 0{,}5\\text{ T}$ ?", en: "Laplace force for $i=4, a=0.5, B=0.5$?" }, answers: ["1"], hint: { fr: "$4 \\times 0{,}5 \\times 0{,}5$.", en: "$1$." }, solution: { fr: "$1\\text{ N}$.", en: "$1$." } },
                  { question: { fr: "Flux propre $\\Phi_p = L i$ (en $\\text{Wb}$) d'une bobine $L = 0{,}2\\text{ H}$ parcourue par $i = 5\\text{ A}$ ?", en: "Self-flux $Li$ for $L=0.2\\text{ H}, i=5\\text{ A}$?" }, answers: ["1"], hint: { fr: "$0{,}2 \\times 5$.", en: "$1$." }, solution: { fr: "$1\\text{ Wb}$.", en: "$1$." } },
                  { question: { fr: "Transformateur idéal ($u_2 / u_1 = N_2 / N_1$) : $u_1 = 230\\text{ V}, N_1 = 1000, N_2 = 100$. Calculer $u_2$ (en $\\text{V}$).", en: "Ideal transformer: $u_1=230\\text{ V}, N_1=1000, N_2=100$. Find $u_2$." }, answers: ["23"], hint: { fr: "$230 \\times 100 / 1000$.", en: "$23$." }, solution: { fr: "$23\\text{ V}$.", en: "$23$." } },
                  { question: { fr: "Dans un transformateur idéal avec $N_2 / N_1 = 0{,}1$ et $i_2 = 5\\text{ A}$, calculer $i_1$ (en $\\text{A}$).", en: "Ideal transformer $N_2/N_1 = 0.1, i_2 = 5\\text{ A}$. Find $i_1$." }, answers: ["0.5", "1/2"], hint: { fr: "$u_1 i_1 = u_2 i_2 \\implies i_1 = 0{,}1 \\times 5$.", en: "$0.5$." }, solution: { fr: "$0{,}5\\text{ A}$.", en: "$0.5$." } },
                  { question: { fr: "Puissance dissipée $P_J = e^2 / R$ (en $\\text{W}$) si $e = 4\\text{ V}$ et $R = 8\\,\\Omega$ ?", en: "Joule power $e^2/R$ for $4\\text{ V}, 8\\,\\Omega$?" }, answers: ["2"], hint: { fr: "$16 / 8$.", en: "$2$." }, solution: { fr: "$2\\text{ W}$.", en: "$2$." } },
                  { question: { fr: "Tension aux bornes d'une bobine $u_L = L \\frac{di}{dt}$ (en $\\text{V}$) si $L = 0{,}1\\text{ H}$ et $\\frac{di}{dt} = 30\\text{ A}\\cdot\\text{s}^{-1}$ ?", en: "$u_L = L\\,di/dt$ for $L=0.1\\text{ H}, di/dt=30$?" }, answers: ["3"], hint: { fr: "$0{,}1 \\times 30$.", en: "$3$." }, solution: { fr: "$3\\text{ V}$.", en: "$3$." } },
                  { question: { fr: "Constante de temps mécanique $\\tau_m = \\frac{m R}{B^2 a^2}$ (en $\\text{s}$) pour $m = 1, R = 4, B = 1, a = 2$ ?", en: "Mechanical braking time $mR/(B^2 a^2)$ for $m=1, R=4, B=1, a=2$?" }, answers: ["1"], hint: { fr: "$4 / 4$.", en: "$1$." }, solution: { fr: "$1\\text{ s}$.", en: "$1$." } },
                  { question: { fr: "Somme $\\mathcal{P}_{\\text{Laplace}} + e \\cdot i$ lors d'une conversion électromécanique ?", en: "Sum $\\mathcal{P}_{\\text{Laplace}} + e i$?" }, answers: ["0"], hint: { fr: "$0$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$|e| = B a v$ pour $B = 0{,}5, a = 0{,}4, v = 10$ ?", en: "$|e|$ for $B=0.5, a=0.4, v=10$?" }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Force $F_L = i a B$ pour $i = 5, a = 0{,}2, B = 2$ ?", en: "$F_L$ for $i=5, a=0.2, B=2$?" }, answers: ["2"], hint: { fr: "$2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
              { question: { fr: "Transformateur idéal : $u_1 = 100\\text{ V}, N_2/N_1 = 3$. Calculer $u_2$.", en: "Ideal transformer $u_1=100\\text{ V}, N_2/N_1=3$. Find $u_2$." }, answers: ["300"], hint: { fr: "$300$.", en: "$300$." }, solution: { fr: "$300$.", en: "$300$." } },
              { question: { fr: "$\\tau_m = mR/(B^2 a^2)$ pour $m=2, R=8, B=2, a=1$ ?", en: "$\\tau_m$ for $m=2, R=8, B=2, a=1$?" }, answers: ["4"], hint: { fr: "$16 / 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
              { question: { fr: "$u_L = L\\,di/dt$ pour $L = 0{,}5\\text{ H}$ et $di/dt = 12\\text{ A}\\cdot\\text{s}^{-1}$ ?", en: "$u_L$ for $L=0.5, di/dt=12$?" }, answers: ["6"], hint: { fr: "$6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } }
            ]
          },
          {
            id: "psi-pc-electronique",
            title: { fr: "Filtrage linéaire, fonction de transfert et diagramme de Bode", en: "Linear Filtering, Transfer Function & Bode Plot" },
            subtitle: { fr: "$\\underline{H}(j\\omega)$, gain $G_{\\text{dB}} = 20\\log|\\underline{H}|$, coupure à $-3\\text{ dB}$ et amplificateur linéaire intégré (ALI)", en: "Transfer function, Bode dB plot, $-3\\text{ dB}$ cutoff & op-amps" },
            diagram: "bode",
            sections: [
              {
                title: { fr: "1. Fonction de transfert, diagramme de Bode et montages à ALI", en: "1. Transfer Function, Bode Plot & Op-Amp Circuits" },
                content: {
                  fr: "**Fonction de transfert d'un filtre passe-bas d'ordre 1 (RC) :**\n$$\\underline{H}(j\\omega) = \\frac{1}{1 + j\\frac{\\omega}{\\omega_c}} \\quad \\text{avec } \\omega_c = \\frac{1}{RC}.$$\n**Diagramme de Bode en gain :** $G_{\\text{dB}}(\\omega) = 20\\log|\\underline{H}(j\\omega)|$.\n- Basse fréquence ($\\omega \\ll \\omega_c$) : $G_{\\text{dB}} \\approx 0\\text{ dB}$.\n- Haute fréquence ($\\omega \\gg \\omega_c$) : $G_{\\text{dB}} \\approx -20\\log(\\omega/\\omega_c)$ (pente **$-20\\text{ dB/décade}$**).\n- À $\\omega = \\omega_c$ : $|\\underline{H}| = \\frac{1}{\\sqrt{2}} \\implies G_{\\text{dB}}(\\omega_c) = -3\\text{ dB}$ et phase $\\varphi(\\omega_c) = -45^\\circ$.",
                  en: "**1st-order low-pass filter:** $\\underline{H}(j\\omega) = (1 + j\\omega/\\omega_c)^{-1}$, $G_{\\text{dB}} = 20\\log|H|$, $-20\\text{ dB/dec}$ high-frequency slope, $-3\\text{ dB}$ at $\\omega_c$."
                },
                tip: {
                  fr: "Un gain $|H|$ multiplié par $10$ ajoute **$+20\\text{ dB}$** ; divisé par $\\sqrt{2}$ retire **$-3\\text{ dB}$** ; divisé par $2$ retire **$-6\\text{ dB}$** !",
                  en: "Factor $\\times 10 \\to +20\\text{ dB}$, $\\div \\sqrt{2} \\to -3\\text{ dB}$, $\\div 2 \\to -6\\text{ dB}$!"
                },
                formula: "$$G_{\\text{dB}} = 20\\log|\\underline{H}(j\\omega)| \\quad ; \\quad \\omega_c = \\frac{1}{RC} \\quad ; \\quad G_{\\text{dB}}(\\omega_c) = G_{\\max} - 3\\text{ dB}$$",
                example: {
                  problem: { fr: "Un passe-bas RC a $R = 1\\text{ k}\\Omega$ et $C = 1\\,\\mu\\text{F}$. Calculer $\\omega_c$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) et le gain asymptotique en $\\text{dB}$ à $\\omega = 100\\,\\omega_c$.", en: "RC low-pass with $R=1\\text{ k}\\Omega, C=1\\,\\mu\\text{F}$. Find $\\omega_c$ and asymptotic gain at $100\\,\\omega_c$." },
                  steps: [
                    { title: { fr: "Pulsation de coupure $\\omega_c = 1/(RC)$", en: "Cutoff $\\omega_c$" }, detail: { fr: "$\\omega_c = \\frac{1}{10^3 \\times 10^{-6}} = 1000\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$\\omega_c = 1000\\text{ rad/s}$." } },
                    { title: { fr: "Gain à $100\\,\\omega_c$ (2 décades)", en: "Gain at $100\\,\\omega_c$ (2 decades)" }, detail: { fr: "$G_{\\text{dB}} \\approx -20\\log(100) = -40\\text{ dB}$.", en: "$-40\\text{ dB}$." } }
                  ],
                  conclusion: { fr: "$\\omega_c = 1000\\text{ rad}\\cdot\\text{s}^{-1}$ et $G_{\\text{dB}}(100\\omega_c) = -40\\text{ dB}$.", en: "$\\omega_c = 1000\\text{ rad/s}$, $-40\\text{ dB}$." }
                },
                exercises: [
                  { question: { fr: "Gain en $\\text{dB}$ pour $|H| = 1$ ?", en: "Gain (dB) for $|H| = 1$?" }, answers: ["0"], hint: { fr: "$20\\log(1) = 0$.", en: "$0$." }, solution: { fr: "$0\\text{ dB}$.", en: "$0$." } },
                  { question: { fr: "Gain en $\\text{dB}$ pour $|H| = 10$ ?", en: "Gain (dB) for $|H| = 10$?" }, answers: ["20"], hint: { fr: "$20\\log(10)$.", en: "$20$." }, solution: { fr: "$+20\\text{ dB}$.", en: "$20$." } },
                  { question: { fr: "Gain en $\\text{dB}$ pour $|H| = 0{,}01$ ?", en: "Gain (dB) for $|H| = 0.01$?" }, answers: ["-40"], hint: { fr: "$20 \\times (-2)$.", en: "$-40$." }, solution: { fr: "$-40\\text{ dB}$.", en: "$-40$." } },
                  { question: { fr: "Pente asymptotique haute fréquence (en $\\text{dB/décade}$) d'un passe-bas d'ordre $2$ ?", en: "High-frequency slope (dB/dec) of a 2nd-order low-pass?" }, answers: ["-40"], hint: { fr: "$-20 \\times 2$.", en: "$-40$." }, solution: { fr: "$-40\\text{ dB/décade}$.", en: "$-40$." } },
                  { question: { fr: "Phase $\\varphi(\\omega_c)$ (en degrés) d'un passe-bas d'ordre $1$ à sa pulsation de coupure ?", en: "Phase (deg) at $\\omega_c$ for 1st-order low-pass?" }, answers: ["-45"], hint: { fr: "$-\\arctan(1) = -45^\\circ$.", en: "$-45$." }, solution: { fr: "$-45^\\circ$.", en: "$-45$." } },
                  { question: { fr: "Montage ALI **amplificateur inverseur** ($A_v = -R_2/R_1$) avec $R_1 = 1\\text{ k}\\Omega, R_2 = 5\\text{ k}\\Omega$. Calculer $A_v$.", en: "Inverting op-amp gain $-R_2/R_1$ for $1\\text{ k}\\Omega, 5\\text{ k}\\Omega$?" }, answers: ["-5"], hint: { fr: "$-5/1$.", en: "$-5$." }, solution: { fr: "$-5$.", en: "$-5$." } },
                  { question: { fr: "Montage ALI **non-inverseur** ($A_v = 1 + R_2/R_1$) avec $R_1 = 2\\text{ k}\\Omega, R_2 = 6\\text{ k}\\Omega$. Calculer $A_v$.", en: "Non-inverting op-amp gain $1 + R_2/R_1$ for $2\\text{ k}\\Omega, 6\\text{ k}\\Omega$?" }, answers: ["4"], hint: { fr: "$1 + 6/2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "Gain en tension d'un montage **suiveur** à ALI idéal ?", en: "Voltage gain of an ideal op-amp voltage follower?" }, answers: ["1"], hint: { fr: "$u_s = u_e$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
                  { question: { fr: "Pulsation de coupure $\\omega_c$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) pour $R = 500\\,\\Omega$ et $C = 4\\,\\mu\\text{F}$ ?", en: "$\\omega_c$ for $R=500\\,\\Omega, C=4\\,\\mu\\text{F}$?" }, answers: ["500"], hint: { fr: "$1 / (2\\times 10^{-3})$.", en: "$500$." }, solution: { fr: "$500\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$500$." } },
                  { question: { fr: "Bande passante $\\Delta\\omega = \\omega_0 / Q$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un passe-bande de $\\omega_0 = 2000$ et $Q = 10$ ?", en: "Bandwidth $\\omega_0/Q$ for $\\omega_0=2000, Q=10$?" }, answers: ["200"], hint: { fr: "$2000 / 10$.", en: "$200$." }, solution: { fr: "$200\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$200$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "Gain en $\\text{dB}$ pour $|H| = 100$ ?", en: "Gain (dB) for $|H|=100$?" }, answers: ["40"], hint: { fr: "$20\\log(100)$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
              { question: { fr: "Gain ALI non-inverseur pour $R_1 = 1\\text{ k}\\Omega, R_2 = 9\\text{ k}\\Omega$ ?", en: "Non-inverting gain for $1\\text{ k}\\Omega, 9\\text{ k}\\Omega$?" }, answers: ["10"], hint: { fr: "$1 + 9$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
              { question: { fr: "Gain ALI inverseur pour $R_1 = 2\\text{ k}\\Omega, R_2 = 8\\text{ k}\\Omega$ ?", en: "Inverting gain for $2\\text{ k}\\Omega, 8\\text{ k}\\Omega$?" }, answers: ["-4"], hint: { fr: "$-8/2$.", en: "$-4$." }, solution: { fr: "$-4$.", en: "$-4$." } },
              { question: { fr: "Bande passante $\\omega_0 / Q$ pour $\\omega_0 = 1000, Q = 25$ ?", en: "Bandwidth for $\\omega_0=1000, Q=25$?" }, answers: ["40"], hint: { fr: "$1000 / 25$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
              { question: { fr: "Gain asymptotique (en $\\text{dB}$) d'un passe-bas ordre 1 à $\\omega = 1000\\,\\omega_c$ ?", en: "Asymptotic gain (dB) of 1st-order low-pass at $1000\\,\\omega_c$?" }, answers: ["-60"], hint: { fr: "$-20 \\times 3$.", en: "$-60$." }, solution: { fr: "$-60$.", en: "$-60$." } }
            ]
          },
          {
            id: "psi-pc-meca-fluides-psi",
            title: { fr: "Bilans macroscopiques et Bernoulli généralisé", en: "Macroscopic Fluid Balances & Generalized Bernoulli" },
            subtitle: { fr: "Pertes de charge, puissance d'une pompe et poussée d'un jet (bilan de quantité de mouvement)", en: "Head loss, pump power & jet thrust momentum balance" },
            diagram: "bernoulli",
            sections: [
              {
                title: { fr: "1. Bernoulli généralisé avec machine et bilan de quantité de mouvement", en: "1. Generalized Bernoulli & Momentum Balance" },
                content: {
                  fr: "**Bernoulli généralisé (entre entrée $1$ et sortie $2$ avec pompe de puissance utile $\\mathcal{P}_u$ et perte de charge $\\Delta P_{\\text{pertes}} \\ge 0$) :**\n$$\\left(P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g z_2\\right) - \\left(P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g z_1\\right) = \\frac{\\mathcal{P}_u}{D_v} - \\Delta P_{\\text{pertes}}.$$\n**Bilan de quantité de mouvement (régime stationnaire) :**\nLa résultante des forces extérieures sur le fluide dans un volume de contrôle vaut $\\sum \\vec{F}_{\\text{ext}} = D_m (\\vec{v}_2 - \\vec{v}_1)$ (d'où la poussée d'un réacteur $F = D_m (v_e - v_0)$).",
                  en: "**Generalized Bernoulli:** $\\Delta(P + \\frac{1}{2}\\rho v^2 + \\rho g z) = \\mathcal{P}_u / D_v - \\Delta P_{\\text{loss}}$. **Momentum balance:** $\\sum \\vec{F}_{\\text{ext}} = D_m(\\vec{v}_2 - \\vec{v}_1)$."
                },
                tip: {
                  fr: "Pour la force exercée **par le fluide sur un coude/tuyère**, prends l'**opposé** de la force exercée par la paroi sur le fluide (3ème loi de Newton) !",
                  en: "Force exerted by the fluid on the pipe is opposite to the wall's force on the fluid!"
                },
                formula: "$$\\Delta\\left(P + \\frac{1}{2}\\rho v^2 + \\rho g z\\right) = \\frac{\\mathcal{P}_u}{D_v} - \\Delta P_{\\text{pertes}} \\quad ; \\quad \\sum \\vec{F}_{\\text{ext}} = D_m(\\vec{v}_2 - \\vec{v}_1)$$",
                example: {
                  problem: { fr: "Une pompe élève $D_v = 0{,}02\\text{ m}^3\\cdot\\text{s}^{-1}$ d'eau ($\\rho = 1000, g = 10$) d'une hauteur $\\Delta z = 15\\text{ m}$ sans pertes ni variation de pression/vitesse. Calculer la puissance utile $\\mathcal{P}_u$ (en $\\text{W}$).", en: "Pump lifts $0.02\\text{ m}^3/\\text{s}$ of water by $15\\text{ m}$ (no losses). Compute useful power (W)." },
                  steps: [
                    { title: { fr: "Appliquer Bernoulli généralisé", en: "Apply generalized Bernoulli" }, detail: { fr: "$\\frac{\\mathcal{P}_u}{D_v} = \\rho g \\Delta z = 1000 \\times 10 \\times 15 = 1{,}5 \\times 10^5\\text{ Pa}$.", en: "$\\mathcal{P}_u / D_v = 1.5 \\times 10^5\\text{ Pa}$." } },
                    { title: { fr: "En déduire $\\mathcal{P}_u$", en: "Solve for $\\mathcal{P}_u$" }, detail: { fr: "$\\mathcal{P}_u = 0{,}02 \\times 1{,}5 \\times 10^5 = 3000\\text{ W}$ ($3\\text{ kW}$).", en: "$3000\\text{ W}$." } }
                  ],
                  conclusion: { fr: "$\\mathcal{P}_u = 3000\\text{ W}$.", en: "$3000\\text{ W}$." }
                },
                exercises: [
                  { question: { fr: "Puissance utile $\\mathcal{P}_u = D_v \\rho g \\Delta z$ (en $\\text{W}$) pour $D_v = 0{,}01$, $\\rho = 1000$, $g = 10$, $\\Delta z = 20\\text{ m}$ ?", en: "Pump power (W) for $D_v=0.01, \\rho=1000, g=10, \\Delta z=20$?" }, answers: ["2000"], hint: { fr: "$0{,}01 \\times 200\\,000$.", en: "$2000$." }, solution: { fr: "$2000\\text{ W}$.", en: "$2000$." } },
                  { question: { fr: "Poussée $F = D_m v_e$ (en $\\text{N}$) d'une fusée éjectant $D_m = 50\\text{ kg}\\cdot\\text{s}^{-1}$ à $v_e = 2000\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Rocket thrust $D_m v_e$ for $50\\text{ kg/s}$ at $2000\\text{ m/s}$?" }, answers: ["100000"], hint: { fr: "$50 \\times 2000$.", en: "$100000$." }, solution: { fr: "$100\\,000\\text{ N}$.", en: "$100000$." } },
                  { question: { fr: "Force $F = D_m v$ (en $\\text{N}$) d'un jet d'eau ($D_m = 4\\text{ kg}\\cdot\\text{s}^{-1}, v = 10\\text{ m}\\cdot\\text{s}^{-1}$) frappant un mur plat perpendiculairement ?", en: "Force of water jet ($D_m=4\\text{ kg/s}, v=10\\text{ m/s}$) hitting a flat wall?" }, answers: ["40"], hint: { fr: "$4 \\times 10$.", en: "$40$." }, solution: { fr: "$40\\text{ N}$.", en: "$40$." } },
                  { question: { fr: "Si le jet précédent fait demi-tour complet ($v_2 = -v_1$, auget Pelton), force $F = 2 D_m v$ (en $\\text{N}$) ?", en: "Force if the jet reverses completely ($2 D_m v$)?" }, answers: ["80"], hint: { fr: "$2 \\times 40$.", en: "$80$." }, solution: { fr: "$80\\text{ N}$.", en: "$80$." } },
                  { question: { fr: "Puissance électrique absorbée (en $\\text{W}$) par une pompe fournissant $\\mathcal{P}_u = 400\\text{ W}$ avec un rendement $\\eta = 0{,}8$ ?", en: "Input power for $\\mathcal{P}_u=400\\text{ W}, \\eta=0.8$?" }, answers: ["500"], hint: { fr: "$400 / 0{,}8$.", en: "$500$." }, solution: { fr: "$500\\text{ W}$.", en: "$500$." } },
                  { question: { fr: "Perte de charge singulière $\\Delta P = K \\frac{1}{2}\\rho v^2$ (en $\\text{kPa}$) pour $K = 0{,}5, \\rho = 1000, v = 4\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Minor head loss (kPa) for $K=0.5, \\rho=1000, v=4$?" }, answers: ["4"], hint: { fr: "$0{,}5 \\times 8000 = 4000\\text{ Pa}$.", en: "$4$." }, solution: { fr: "$4\\text{ kPa}$.", en: "$4$." } },
                  { question: { fr: "Si une conduite horizontale subit une perte de charge de $15\\text{ kPa}$ avec $P_1 = 200\\text{ kPa}$ et $v_1 = v_2$, calculer $P_2$ (en $\\text{kPa}$).", en: "Horizontal pipe with $P_1=200\\text{ kPa}$ and $15\\text{ kPa}$ loss. Find $P_2$." }, answers: ["185"], hint: { fr: "$200 - 15$.", en: "$185$." }, solution: { fr: "$185\\text{ kPa}$.", en: "$185$." } },
                  { question: { fr: "Hauteur manométrique $H = \\Delta P / (\\rho g)$ (en $\\text{m}$) équivalente à $\\Delta P = 2{,}5\\text{ bar}$ ($2{,}5\\times 10^5\\text{ Pa}$) d'eau ($g = 10$) ?", en: "Pump head $H$ (m) for $\\Delta P = 2.5\\text{ bar}$ of water?" }, answers: ["25"], hint: { fr: "$2{,}5\\times 10^5 / 10^4$.", en: "$25$." }, solution: { fr: "$25\\text{ m}$.", en: "$25$." } },
                  { question: { fr: "Si on double la vitesse $v$ dans un coude, par combien est multipliée la perte de charge singulière ($\\propto v^2$) ?", en: "Doubling $v$ multiplies minor loss ($\\propto v^2$) by?" }, answers: ["4"], hint: { fr: "$2^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
                  { question: { fr: "Puissance récupérable par une turbine hydraulique ($\\eta = 1$) pour $D_v = 0{,}5\\text{ m}^3\\cdot\\text{s}^{-1}$ chutant de $10\\text{ m}$ ($\\rho=1000, g=10$, en $\\text{kW}$) ?", en: "Turbine power (kW) for $D_v=0.5\\text{ m}^3/\\text{s}, \\Delta z=10\\text{ m}$?" }, answers: ["50"], hint: { fr: "$0{,}5 \\times 1000 \\times 10 \\times 10 = 50\\,000\\text{ W}$.", en: "$50$." }, solution: { fr: "$50\\text{ kW}$.", en: "$50$." } }
                ]
              }
            ],
            conclusionTest: [
              { question: { fr: "$\\mathcal{P}_u$ (en $\\text{W}$) pour $D_v = 0{,}05, \\rho = 1000, g = 10, \\Delta z = 6\\text{ m}$ ?", en: "Pump power for $D_v=0.05, \\Delta z=6\\text{ m}$?" }, answers: ["3000"], hint: { fr: "$3000$.", en: "$3000$." }, solution: { fr: "$3000$.", en: "$3000$." } },
              { question: { fr: "Poussée $F = D_m v$ d'un jet ($D_m = 6\\text{ kg}\\cdot\\text{s}^{-1}, v = 15\\text{ m}\\cdot\\text{s}^{-1}$) sur un mur plat ?", en: "Jet force on flat wall for $D_m=6, v=15$?" }, answers: ["90"], hint: { fr: "$6 \\times 15$.", en: "$90$." }, solution: { fr: "$90$.", en: "$90$." } },
              { question: { fr: "Force sur un auget faisant demi-tour ($2 D_m v$) pour $D_m = 5, v = 12$ ?", en: "Pelton force $2 D_m v$ for $D_m=5, v=12$?" }, answers: ["120"], hint: { fr: "$2 \\times 60$.", en: "$120$." }, solution: { fr: "$120$.", en: "$120$." } },
              { question: { fr: "Hauteur manométrique $H$ (en $\\text{m}$) pour $\\Delta P = 4\\text{ bar}$ d'eau ($g = 10$) ?", en: "Pump head (m) for $4\\text{ bar}$ water?" }, answers: ["40"], hint: { fr: "$40$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
              { question: { fr: "Puissance absorbée si $\\mathcal{P}_u = 600\\text{ W}$ et $\\eta = 0{,}75$ ?", en: "Input power for $\\mathcal{P}_u=600\\text{ W}, \\eta=0.75$?" }, answers: ["800"], hint: { fr: "$600 / 0{,}75$.", en: "$800$." }, solution: { fr: "$800$.", en: "$800$." } }
            ]
          }
        ]
      }
    ]
  }
];
