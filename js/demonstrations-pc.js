// Rigorous Physical Law Derivations ("Démonstrations exigibles") for Terminale Spé PC & Prépa (MPSI, PCSI, MP, PC, PSI)
window.DemonstrationsAPI = (function() {
  const PROOFS = {
    // TERMINALE SPÉ PHYSIQUE-CHIMIE
    "term-pc-acides": [
      {
        title: { fr: "Relation de Henderson-Hasselbalch : $\\text{pH} = \\text{p}K_A + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]}$", en: "Henderson-Hasselbalch Equation" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "Pour tout couple acide-base $\\text{AH}/\\text{A}^-$ en solution aqueuse diluée : $$\\text{pH} = \\text{p}K_A + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right).$$", en: "For any weak acid-base pair $\\text{AH}/\\text{A}^-$, $\\text{pH} = \\text{p}K_A + \\log([\\text{A}^-]/[\\text{AH}])$." },
        keyIdea: { fr: "Partir de la définition de $K_A$ et appliquer $-\\log(\\cdot)$ aux deux membres.", en: "Start from the definition of $K_A$ and apply $-\\log(\\cdot)$ to both sides." },
        steps: [
          { title: { fr: "Écrire $K_A$", en: "Write $K_A$" }, detail: { fr: "$K_A = \\frac{[\\text{A}^-] [\\text{H}_3\\text{O}^+]}{[\\text{AH}] \\cdot c^\\circ}$.", en: "$K_A = [\\text{A}^-][\\text{H}_3\\text{O}^+]/([\\text{AH}]c^\\circ)$." } },
          { title: { fr: "Prendre le logarithme décimal opposé", en: "Take $-\\log_{10}$" }, detail: { fr: "$-\\log(K_A) = -\\log\\left(\\frac{[\\text{H}_3\\text{O}^+]}{c^\\circ}\\right) - \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right)$, soit $\\text{p}K_A = \\text{pH} - \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right)$.", en: "$\\text{p}K_A = \\text{pH} - \\log([\\text{A}^-]/[\\text{AH}])$." } }
        ],
        qed: { fr: "En isolant le pH, on obtient $\\text{pH} = \\text{p}K_A + \\log\\left(\\frac{[\\text{A}^-]}{[\\text{AH}]}\\right)$. $\\square$", en: "Hence $\\text{pH} = \\text{p}K_A + \\log([\\text{A}^-]/[\\text{AH}])$. $\\square$" }
      }
    ],
    "term-pc-cinetique": [
      {
        title: { fr: "Loi de vitesse d'ordre $1$ et expression de $t_{1/2} = \\frac{\\ln 2}{k}$", en: "1st-Order Decay Law & Half-Life $t_{1/2} = \\ln(2)/k$" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "Si $-\\frac{d[\\text{A}]}{dt} = k[\\text{A}]$, alors $[\\text{A}](t) = [\\text{A}]_0 e^{-kt}$ et $t_{1/2} = \\frac{\\ln 2}{k}$ est indépendant de $[\\text{A}]_0$.", en: "From $-d[A]/dt = k[A]$, derive $[A](t) = [A]_0 e^{-kt}$ and $t_{1/2} = \\ln(2)/k$." },
        keyIdea: { fr: "Résoudre l'équation différentielle linéaire homogène d'ordre 1 puis résoudre $[\\text{A}](t_{1/2}) = [\\text{A}]_0 / 2$.", en: "Solve the 1st-order ODE and set $[A](t_{1/2}) = [A]_0 / 2$." },
        steps: [
          { title: { fr: "Résoudre l'équation différentielle", en: "Solve the ODE" }, detail: { fr: "$\\frac{d[\\text{A}]}{dt} + k[\\text{A}] = 0 \\implies [\\text{A}](t) = C e^{-kt}$. À $t = 0$, $C = [\\text{A}]_0$.", en: "$[A](t) = [A]_0 e^{-kt}$." } },
          { title: { fr: "Calculer $t_{1/2}$", en: "Solve for $t_{1/2}$" }, detail: { fr: "$[\\text{A}]_0 e^{-k t_{1/2}} = \\frac{[\\text{A}]_0}{2} \\iff e^{-k t_{1/2}} = \\frac{1}{2} \\iff k t_{1/2} = \\ln 2 \\iff t_{1/2} = \\frac{\\ln 2}{k}$.", en: "$e^{-k t_{1/2}} = 1/2 \\implies t_{1/2} = \\ln(2)/k$." } }
        ],
        qed: { fr: "Le temps de demi-réaction en ordre $1$ ne dépend pas de la concentration initiale. $\\square$", en: "Hence $t_{1/2} = \\ln(2)/k$ is independent of $[A]_0$. $\\square$" }
      }
    ],
    "term-pc-newton": [
      {
        title: { fr: "Équation de la trajectoire parabolique en chute libre", en: "Parabolic Trajectory Equation in Uniform Gravity" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "Dans un champ uniforme $\\vec{g} = -g\\vec{u}_z$, un projectile lancé depuis $O$ à $\\vec{v}_0$ sous angle $\\alpha$ décrit la parabole $z(x) = -\\frac{g}{2v_0^2\\cos^2\\alpha}x^2 + (\\tan\\alpha)x$.", en: "Derive $z(x) = -\\frac{g}{2v_0^2\\cos^2\\alpha}x^2 + (\\tan\\alpha)x$." },
        keyIdea: { fr: "Intégrer deux fois $\\vec{a} = \\vec{g}$ avec les conditions initiales, puis éliminer $t = x/(v_0\\cos\\alpha)$.", en: "Integrate $\\vec{a} = \\vec{g}$ twice and eliminate $t$." },
        steps: [
          { title: { fr: "2ème loi de Newton", en: "Newton's 2nd law" }, detail: { fr: "$m\\vec{g} = m\\vec{a} \\implies a_x = 0$ et $a_z = -g$.", en: "$a_x = 0, a_z = -g$." } },
          { title: { fr: "Intégration vitesse et position", en: "Integrate velocity & position" }, detail: { fr: "$x(t) = (v_0\\cos\\alpha)t$ et $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t$.", en: "$x(t) = (v_0\\cos\\alpha)t$, $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t$." } },
          { title: { fr: "Élimination du temps $t$", en: "Eliminate $t$" }, detail: { fr: "En injectant $t = \\frac{x}{v_0\\cos\\alpha}$ dans $z(t)$, on obtient $z(x) = -\\frac{g}{2v_0^2\\cos^2\\alpha}x^2 + (\\tan\\alpha)x$.", en: "Substitute $t = x/(v_0\\cos\\alpha)$ into $z(t)$." } }
        ],
        qed: { fr: "La trajectoire est une parabole indépendante de la masse. $\\square$", en: "Parabolic trajectory proved. $\\square$" }
      }
    ],
    "term-pc-rc": [
      {
        title: { fr: "Équation différentielle et solution de charge d'un circuit RC", en: "Series RC Charging ODE & Solution" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "Sous un échelon $E$ avec $u_C(0) = 0$, $u_C(t)$ vérifie $u_C + RC\\frac{du_C}{dt} = E$ et vaut $u_C(t) = E(1 - e^{-t/\\tau})$.", en: "Derive $u_C + RC\\dot{u}_C = E$ and $u_C(t) = E(1 - e^{-t/\\tau})$." },
        keyIdea: { fr: "Combiner loi des mailles, loi d'Ohm et $i = C\\dot{u}_C$, puis appliquer la continuité de $u_C$ en $t = 0$.", en: "Combine KVL, Ohm's law, $i = C\\dot{u}_C$, and continuity at $t=0$." },
        steps: [
          { title: { fr: "Établir l'équation différentielle", en: "Derive the ODE" }, detail: { fr: "Loi des mailles : $u_R + u_C = E \\implies R i + u_C = E \\implies RC\\frac{du_C}{dt} + u_C = E$.", en: "$RC\\dot{u}_C + u_C = E$." } },
          { title: { fr: "Résoudre avec $u_C(0) = 0$", en: "Solve with $u_C(0) = 0$" }, detail: { fr: "Solution générale $u_C(t) = A e^{-t/\\tau} + E$ ($\\tau = RC$). Comme $u_C(0) = 0$, $A + E = 0 \\implies A = -E$.", en: "$u_C(t) = A e^{-t/\\tau} + E$ and $u_C(0)=0 \\implies A = -E$." } }
        ],
        qed: { fr: "D'où $u_C(t) = E(1 - e^{-t/\\tau})$ et $i(t) = \\frac{E}{R} e^{-t/\\tau}$. $\\square$", en: "Hence $u_C(t) = E(1 - e^{-t/\\tau})$. $\\square$" }
      }
    ],
    "term-pc-thermo": [
      {
        title: { fr: "Loi phénoménologique de Newton du refroidissement", en: "Newton's Law of Cooling ODE" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "Un corps de capacité thermique $C$ plongé dans un thermostat $T_{\\text{ext}}$ vérifie $\\frac{dT}{dt} + \\frac{1}{\\tau}T = \\frac{T_{\\text{ext}}}{\\tau}$ avec $\\tau = \\frac{C}{h S}$.", en: "Derive Newton's cooling ODE $dT/dt + (T - T_{\\text{ext}})/\\tau = 0$." },
        keyIdea: { fr: "Écrire le 1er principe sur $dt$ : $dU = C\\,dT = \\delta Q = -h S (T - T_{\\text{ext}})\\,dt$.", en: "Apply the 1st law over $dt$: $C\\,dT = -hS(T - T_{\\text{ext}})\\,dt$." },
        steps: [
          { title: { fr: "Bilan d'énergie sur $dt$", en: "Energy balance over $dt$" }, detail: { fr: "Sans travail ($W = 0$), $dU = C\\,dT = \\Phi\\,dt = -h S (T - T_{\\text{ext}})\\,dt$.", en: "$C\\,dT = -hS(T - T_{\\text{ext}})\\,dt$." } },
          { title: { fr: "Intégration", en: "Integrate" }, detail: { fr: "En posant $\\tau = \\frac{C}{hS}$, on obtient $T(t) = T_{\\text{ext}} + (T_0 - T_{\\text{ext}}) e^{-t/\\tau}$.", en: "$T(t) = T_{\\text{ext}} + (T_0 - T_{\\text{ext}})e^{-t/\\tau}$." } }
        ],
        qed: { fr: "La température relaxe exponentiellement vers $T_{\\text{ext}}$ avec la constante de temps $\\tau = \\frac{C}{hS}$. $\\square$", en: "Exponential thermal relaxation proved. $\\square$" }
      }
    ],
    "term-pc-diffraction": [
      {
        title: { fr: "Largeur de la tache centrale de diffraction $L = \\frac{2\\lambda D}{a}$", en: "Central Diffraction Fringe Width $L = 2\\lambda D / a$" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "À partir de $\\theta = \\frac{\\lambda}{a}$ et dans l'approximation des petits angles, montrer que $L = \\frac{2\\lambda D}{a}$.", en: "From $\\theta = \\lambda/a$ and small-angle approximation, prove $L = 2\\lambda D / a$." },
        keyIdea: { fr: "Utiliser $\\tan\\theta = \\frac{L/2}{D} \\approx \\theta$ dans le triangle rectangle formé par la fente et l'écran.", en: "Use $\\tan\\theta = (L/2)/D \\approx \\theta$." },
        steps: [
          { title: { fr: "Géométrie du triangle rectangle", en: "Right-triangle geometry" }, detail: { fr: "Le demi-écart angulaire $\\theta$ vérifie $\\tan\\theta = \\frac{L/2}{D} = \\frac{L}{2D}$.", en: "$\\tan\\theta = L / (2D)$." } },
          { title: { fr: "Approximation des petits angles", en: "Small-angle approximation" }, detail: { fr: "Comme $\\theta \\ll 1\\text{ rad}$, $\\tan\\theta \\approx \\theta = \\frac{\\lambda}{a}$, donc $\\frac{L}{2D} = \\frac{\\lambda}{a}$.", en: "$L/(2D) = \\lambda / a$." } }
        ],
        qed: { fr: "D'où $L = \\frac{2\\lambda D}{a}$. $\\square$", en: "Hence $L = 2\\lambda D / a$. $\\square$" }
      }
    ],

    // PRÉPA SUP — MPSI
    "mpsi-pc-oscillateurs": [
      {
        title: { fr: "Bilan de puissance et forme canonique d'un oscillateur amorti RLC", en: "Power Balance & Canonical Form of Damped RLC" },
        tag: { fr: "Classique Khôlle MPSI", en: "MPSI Oral Proof" },
        statement: { fr: "En régime libre ($E = 0$), l'énergie électromagnétique totale $E_{em} = \\frac{1}{2}Cu_C^2 + \\frac{1}{2}Li^2$ décroît exactement par effet Joule : $\\frac{dE_{em}}{dt} = -R i^2 \\le 0$.", en: "Prove $dE_{em}/dt = -R i^2 \\le 0$ for a free RLC circuit." },
        keyIdea: { fr: "Multiplier la loi des mailles $L\\frac{di}{dt} + Ri + u_C = 0$ par le courant $i = C\\frac{du_C}{dt}$.", en: "Multiply KVL by $i = C\\dot{u}_C$." },
        steps: [
          { title: { fr: "Multiplier la loi des mailles par $i$", en: "Multiply KVL by $i$" }, detail: { fr: "$L i \\frac{di}{dt} + u_C \\cdot C\\frac{du_C}{dt} + R i^2 = 0$.", en: "$L i\\dot{i} + C u_C\\dot{u}_C + Ri^2 = 0$." } },
          { title: { fr: "Reconnaître une dérivée totale", en: "Recognize exact time derivative" }, detail: { fr: "$\\frac{d}{dt}\\left(\\frac{1}{2}L i^2 + \\frac{1}{2}C u_C^2\\right) = -R i^2 \\le 0$.", en: "$\\frac{d}{dt}(\\frac{1}{2}Li^2 + \\frac{1}{2}Cu_C^2) = -Ri^2$." } }
        ],
        qed: { fr: "L'énergie totale se dissipe intégralement par effet Joule dans la résistance $R$. $\\square$", en: "Energy dissipates solely via Joule heating. $\\square$" }
      }
    ],
    "mpsi-pc-meca-force-centrale": [
      {
        title: { fr: "Conservation de $\\vec{L}_O$, mouvement plan et loi des aires", en: "Conservation of $\\vec{L}_O$, Planar Motion & Kepler's 2nd Law" },
        tag: { fr: "Exigible Khôlle MPSI", en: "Core MPSI Proof" },
        statement: { fr: "Pour un point matériel soumis à une force centrale $\\vec{F} = F(r)\\vec{u}_r$, $\\vec{L}_O$ est constant, la trajectoire est plane et l'aire balayée par unité de temps vaut $\\frac{d\\mathcal{A}}{dt} = \\frac{C}{2} = \\text{cte}$.", en: "Derive planar motion and constant areal velocity $d\\mathcal{A}/dt = C/2$ for a central force." },
        keyIdea: { fr: "Appliquer le TMC en $O$ pour montrer $\\frac{d\\vec{L}_O}{dt} = \\vec{0}$, puis exprimer $\\vec{L}_O$ en coordonnées polaires.", en: "Use $\\dot{\\vec{L}}_O = \\vec{r} \\times \\vec{F} = \\vec{0}$ and express $\\vec{L}_O$ in polar coordinates." },
        steps: [
          { title: { fr: "Conservation du moment cinétique", en: "Angular momentum conservation" }, detail: { fr: "$\\frac{d\\vec{L}_O}{dt} = \\overrightarrow{OM} \\wedge \\vec{F} = r\\vec{u}_r \\wedge F(r)\\vec{u}_r = \\vec{0}$, donc $\\vec{L}_O = \\overrightarrow{\\text{cte}}$.", en: "$\\dot{\\vec{L}}_O = \\vec{0} \\implies \\vec{L}_O = \\text{const}$." } },
          { title: { fr: "Planéité et loi des aires", en: "Planarity & areal velocity" }, detail: { fr: "$\\overrightarrow{OM}\\cdot\\vec{L}_O = 0$ donc $M$ reste dans le plan orthogonal à $\\vec{L}_O$. En polaires, $\\vec{L}_O = m r^2 \\dot{\\theta}\\,\\vec{u}_z$, d'où $r^2\\dot{\\theta} = C = \\frac{L_O}{m}$ et $d\\mathcal{A} = \\frac{1}{2}r^2 d\\theta = \\frac{C}{2}\\,dt$.", en: "$r^2\\dot{\\theta} = C$ and $d\\mathcal{A}/dt = C/2$." } }
        ],
        qed: { fr: "Les lois de planéité et des aires (2ème loi de Kepler) sont démontrées. $\\square$", en: "Planarity and Kepler's 2nd law proved. $\\square$" }
      }
    ],
    "mpsi-pc-thermo-sup": [
      {
        title: { fr: "Théorème de Carnot : rendement maximal $\\eta \\le 1 - \\frac{T_F}{T_C}$", en: "Carnot Efficiency Bound $\\eta \\le 1 - T_F/T_C$" },
        tag: { fr: "Exigible Khôlle MPSI", en: "Core MPSI Proof" },
        statement: { fr: "Le rendement d'un moteur thermique ditherme fonctionnant cycliquement entre $T_C$ et $T_F < T_C$ vérifie $\\eta = \\frac{-W}{Q_C} \\le 1 - \\frac{T_F}{T_C}$, avec égalité pour un cycle réversible.", en: "Prove $\\eta = -W/Q_C \\le 1 - T_F/T_C$ for any cyclic heat engine." },
        keyIdea: { fr: "Combiner le 1er principe ($W + Q_C + Q_F = 0$) et l'inégalité de Clausius ($\\frac{Q_C}{T_C} + \\frac{Q_F}{T_F} \\le 0$) pour éliminer $Q_F$.", en: "Combine 1st law and Clausius inequality to eliminate $Q_F$." },
        steps: [
          { title: { fr: "1er et 2ème principes sur un cycle", en: "1st and 2nd laws on a cycle" }, detail: { fr: "$\\Delta U = 0 \\implies -W = Q_C + Q_F$ ; $\\Delta S = 0 \\implies \\frac{Q_C}{T_C} + \\frac{Q_F}{T_F} = -S_c \\le 0$.", en: "$-W = Q_C + Q_F$ and $Q_C/T_C + Q_F/T_F = -S_c \\le 0$." } },
          { title: { fr: "Isoler $Q_F$ et reporter dans $\\eta$", en: "Bound $Q_F$ and substitute into $\\eta$" }, detail: { fr: "$Q_F \\le -\\frac{T_F}{T_C} Q_C$, d'où $\\eta = \\frac{Q_C + Q_F}{Q_C} = 1 + \\frac{Q_F}{Q_C} \\le 1 - \\frac{T_F}{T_C}$ (car $Q_C > 0$).", en: "$\\eta = 1 + Q_F/Q_C \\le 1 - T_F/T_C$." } }
        ],
        qed: { fr: "L'égalité est atteinte ssi $S_c = 0$ (cycle réversible de Carnot). $\\square$", en: "Equality holds iff $S_c = 0$ (reversible Carnot cycle). $\\square$" }
      }
    ],

    // PRÉPA SUP — PCSI
    "pcsi-pc-optique-geo": [
      {
        title: { fr: "Grossissement $G = \\frac{f'_1}{f'_2}$ d'une lunette astronomique afocale", en: "Magnification $G = f'_1 / f'_2$ of an Afocal Telescope" },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: { fr: "Pour une lunette afocale ($F'_1 = F_2$) dans l'approximation des petits angles, le grossissement vaut $G = \\left|\\frac{\\theta'}{\\theta}\\right| = \\frac{f'_1}{f'_2}$.", en: "Derive $G = |\\theta'/\\theta| = f'_1 / f'_2$ for an afocal telescope." },
        keyIdea: { fr: "Exprimer la taille de l'image intermédiaire $A_1 B_1$ (située dans le plan focal commun $F'_1 = F_2$) de deux façons : via l'objectif $L_1$ puis via l'oculaire $L_2$.", en: "Express intermediate image height $A_1 B_1$ from both $L_1$ and $L_2$." },
        steps: [
          { title: { fr: "Image intermédiaire par l'objectif $L_1$", en: "Intermediate image via $L_1$" }, detail: { fr: "L'objet à l'infini vu sous $\\theta$ forme son image $A_1 B_1$ dans le plan focal image $F'_1$ : $\\tan\\theta \\approx \\theta = \\frac{A_1 B_1}{f'_1}$.", en: "$A_1 B_1 \\approx f'_1 \\theta$." } },
          { title: { fr: "Rayon émergent par l'oculaire $L_2$", en: "Emergent ray via $L_2$" }, detail: { fr: "Comme $A_1 = F'_1 = F_2$, le faisceau ressort parallèle sous l'angle $\\theta'$ vérifiant $\\tan\\theta' \\approx \\theta' = \\frac{A_1 B_1}{f'_2}$.", en: "$A_1 B_1 \\approx f'_2 \\theta'$." } }
        ],
        qed: { fr: "En divisant les deux expressions : $G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2}$. $\\square$", en: "Dividing gives $G = f'_1 / f'_2$. $\\square$" }
      }
    ],
    "pcsi-pc-thermo-chimie": [
      {
        title: { fr: "Loi de Van't Hoff : $\\frac{d\\ln K^\\circ}{dT} = \\frac{\\Delta_r H^\\circ}{R T^2}$", en: "Van't Hoff Relation" },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: { fr: "La constante d'équilibre $K^\\circ(T)$ vérifie $\\frac{d\\ln K^\\circ}{dT} = \\frac{\\Delta_r H^\\circ(T)}{R T^2}$.", en: "Derive Van't Hoff's equation from $\\Delta_r G^\\circ = -RT\\ln K^\\circ$ and Gibbs-Helmholtz." },
        keyIdea: { fr: "Dériver $\\ln K^\\circ = -\\frac{\\Delta_r G^\\circ}{RT}$ par rapport à $T$ à l'aide de la relation de Gibbs-Helmholtz.", en: "Differentiate $\\ln K^\\circ = -\\Delta_r G^\\circ/(RT)$ using Gibbs-Helmholtz." },
        steps: [
          { title: { fr: "Exprimer $\\ln K^\\circ$", en: "Express $\\ln K^\\circ$" }, detail: { fr: "De $\\Delta_r G^\\circ(T) = -R T \\ln K^\\circ(T)$, on tire $\\ln K^\\circ(T) = -\\frac{\\Delta_r G^\\circ(T)}{R T}$.", en: "$\\ln K^\\circ = -\\Delta_r G^\\circ / (RT)$." } },
          { title: { fr: "Appliquer Gibbs-Helmholtz", en: "Apply Gibbs-Helmholtz" }, detail: { fr: "Comme $\\frac{d}{dT}\\left(\\frac{\\Delta_r G^\\circ}{T}\\right) = -\\frac{\\Delta_r H^\\circ}{T^2}$, on obtient immédiatement $\\frac{d\\ln K^\\circ}{dT} = \\frac{\\Delta_r H^\\circ}{R T^2}$.", en: "$\\frac{d}{dT}(\\Delta_r G^\\circ/T) = -\\Delta_r H^\\circ/T^2$ yields Van't Hoff." } }
        ],
        qed: { fr: "Ainsi, une élévation de $T$ augmente $K^\\circ$ (déplacement sens direct) ssi la réaction est endothermique ($\\Delta_r H^\\circ > 0$). $\\square$", en: "Raising $T$ shifts equilibrium in the endothermic direction. $\\square$" }
      }
    ],
    "pcsi-pc-meca-fluides-stat": [
      {
        title: { fr: "Relation fondamentale de la statique des fluides $\\frac{dP}{dz} = -\\rho g$", en: "Fundamental Equation of Hydrostatics" },
        tag: { fr: "Exigible Khôlle PCSI", en: "Core PCSI Proof" },
        statement: { fr: "Dans un fluide au repos dans le champ de pesanteur $\\vec{g} = -g\\vec{u}_z$, la pression vérifie $\\frac{dP}{dz} = -\\rho g$.", en: "Derive $dP/dz = -\\rho g$ from force balance on a fluid slice." },
        keyIdea: { fr: "Écrire l'équilibre mécanique d'une tranche horizontale élémentaire de fluide d'épaisseur $dz$ et section $S$.", en: "Balance pressure forces and weight on a horizontal fluid slab of thickness $dz$." },
        steps: [
          { title: { fr: "Bilan des forces verticales sur la tranche $[z ; z + dz]$", en: "Vertical force balance" }, detail: { fr: "Forces pressantes : $+P(z)S$ (face basse) et $-P(z+dz)S$ (face haute). Poids : $-\\rho S\\,dz\\,g$.", en: "$P(z)S - P(z+dz)S - \\rho g S\\,dz = 0$." } },
          { title: { fr: "Passer à la limite $dz \\to 0$", en: "Divide by $S\\,dz$" }, detail: { fr: "En divisant par $S\\,dz$ : $-\\frac{P(z+dz) - P(z)}{dz} = \\rho g \\implies \\frac{dP}{dz} = -\\rho g$.", en: "$dP/dz = -\\rho g$." } }
        ],
        qed: { fr: "Si $\\rho = \\text{cte}$, l'intégration donne $P(z) + \\rho g z = \\text{cte}$, soit $P(h) = P_0 + \\rho g h$. $\\square$", en: "Integrating for constant $\\rho$ gives $P(h) = P_0 + \\rho g h$. $\\square$" }
      }
    ],

    // PRÉPA SPÉ — MP
    "mp-pc-em-maxwell": [
      {
        title: { fr: "Établissement de l'équation de d'Alembert à partir des équations de Maxwell", en: "Deriving d'Alembert's Wave Equation from Maxwell's Equations" },
        tag: { fr: "Exigible Concours MP", en: "Core MP Proof" },
        statement: { fr: "Dans le vide sans charges ni courants, $\\vec{E}$ vérifie $\\Delta\\vec{E} - \\mu_0\\varepsilon_0 \\frac{\\partial^2 \\vec{E}}{\\partial t^2} = \\vec{0}$.", en: "Derive $\\Delta \\vec{E} - \\frac{1}{c^2}\\partial_t^2\\vec{E} = \\vec{0}$ in vacuum." },
        keyIdea: { fr: "Prendre le rotationnel de Maxwell-Faraday et utiliser l'identité $\\overrightarrow{\\text{rot}}(\\overrightarrow{\\text{rot}}\\,\\vec{E}) = \\overrightarrow{\\text{grad}}(\\text{div}\\,\\vec{E}) - \\Delta\\vec{E}$.", en: "Take the curl of Maxwell-Faraday and substitute Maxwell-Ampère and Maxwell-Gauss." },
        steps: [
          { title: { fr: "Rotationnel de Maxwell-Faraday", en: "Curl of Maxwell-Faraday" }, detail: { fr: "$\\overrightarrow{\\text{rot}}(\\overrightarrow{\\text{rot}}\\,\\vec{E}) = -\\frac{\\partial}{\\partial t}(\\overrightarrow{\\text{rot}}\\,\\vec{B}) = -\\mu_0\\varepsilon_0 \\frac{\\partial^2 \\vec{E}}{\\partial t^2}$ (via Maxwell-Ampère).", en: "$\\nabla\\times(\\nabla\\times\\vec{E}) = -\\mu_0\\varepsilon_0\\partial_t^2\\vec{E}$." } },
          { title: { fr: "Utiliser $\\text{div}\\,\\vec{E} = 0$", en: "Use Maxwell-Gauss ($\\text{div}\\,\\vec{E}=0$)" }, detail: { fr: "Comme $\\overrightarrow{\\text{rot}}(\\overrightarrow{\\text{rot}}\\,\\vec{E}) = \\overrightarrow{\\text{grad}}(\\text{div}\\,\\vec{E}) - \\Delta\\vec{E} = -\\Delta\\vec{E}$, on obtient $\\Delta\\vec{E} - \\frac{1}{c^2}\\frac{\\partial^2\\vec{E}}{\\partial t^2} = \\vec{0}$ avec $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$.", en: "$-\\Delta\\vec{E} = -\\frac{1}{c^2}\\partial_t^2\\vec{E}$." } }
        ],
        qed: { fr: "Les champs $\\vec{E}$ et $\\vec{B}$ se propagent dans le vide à la célérité $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$. $\\square$", en: "Electromagnetic waves travel at $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$. $\\square$" }
      }
    ],
    "mp-pc-quantique": [
      {
        title: { fr: "Quantification de l'énergie dans un puits de potentiel infini 1D", en: "Energy Quantization in a 1D Infinite Well" },
        tag: { fr: "Exigible Concours MP", en: "Core MP Proof" },
        statement: { fr: "Dans un puits infini sur $[0 ; L]$, les seules énergies stationnaires permises sont $E_n = \\frac{n^2 h^2}{8mL^2}$ ($n \\in \\mathbb{N}^*$).", en: "Derive $E_n = n^2 h^2 / (8 m L^2)$ from Schrödinger's equation." },
        keyIdea: { fr: "Résoudre $\\psi'' + k^2\\psi = 0$ dans $]0 ; L[$ et imposer la continuité de $\\psi$ aux parois : $\\psi(0) = \\psi(L) = 0$.", en: "Solve $\\psi'' + k^2\\psi = 0$ and enforce $\\psi(0) = \\psi(L) = 0$." },
        steps: [
          { title: { fr: "Solution dans $]0 ; L[$ ($V = 0$)", en: "Solve inside the well" }, detail: { fr: "Avec $k = \\frac{\\sqrt{2mE}}{\\hbar}$, $\\psi''(x) + k^2\\psi(x) = 0 \\implies \\psi(x) = A\\cos(kx) + B\\sin(kx)$.", en: "$\\psi(x) = A\\cos(kx) + B\\sin(kx)$." } },
          { title: { fr: "Conditions aux limites en $0$ et $L$", en: "Apply boundary conditions" }, detail: { fr: "$\\psi(0) = 0 \\implies A = 0$. Puis $\\psi(L) = B\\sin(kL) = 0$ (avec $B \\neq 0$) impose $kL = n\\pi$ ($n \\in \\mathbb{N}^*$).", en: "$A = 0$ and $kL = n\\pi$." } },
          { title: { fr: "En déduire $E_n$", en: "Compute $E_n$" }, detail: { fr: "$E_n = \\frac{\\hbar^2 k^2}{2m} = \\frac{\\hbar^2 n^2 \\pi^2}{2m L^2} = \\frac{n^2 h^2}{8 m L^2}$ (car $\\hbar = h/(2\\pi)$).", en: "$E_n = n^2 h^2 / (8mL^2)$." } }
        ],
        qed: { fr: "Le confinement quantifie l'énergie en $E_n = n^2 E_1$. $\\square$", en: "Quantized energy spectrum proved. $\\square$" }
      }
    ],
    "mp-pc-thermo-stat": [
      {
        title: { fr: "Établissement de l'équation de la chaleur 1D : $\\frac{\\partial T}{\\partial t} = D \\frac{\\partial^2 T}{\\partial x^2}$", en: "Deriving the 1D Heat Diffusion Equation" },
        tag: { fr: "Exigible Concours MP", en: "Core MP Proof" },
        statement: { fr: "Dans un solide homogène sans sources thermiques, $T(x, t)$ obéit à $\\frac{\\partial T}{\\partial t} = D\\frac{\\partial^2 T}{\\partial x^2}$ avec $D = \\frac{\\lambda}{\\rho c}$.", en: "Derive $\\partial_t T = D\\,\\partial_x^2 T$ using energy balance and Fourier's law." },
        keyIdea: { fr: "Faire le bilan enthalpique sur une tranche $[x ; x+dx]$ pendant $dt$ puis injecter la loi de Fourier $j_{th} = -\\lambda\\frac{\\partial T}{\\partial x}$.", en: "Perform local energy balance on $[x, x+dx]$ and substitute Fourier's law." },
        steps: [
          { title: { fr: "Bilan d'énergie sur $[x ; x+dx]$", en: "Local energy balance" }, detail: { fr: "$dU = \\rho c S\\,dx\\,\\frac{\\partial T}{\\partial t}dt = \\big(j_{th}(x) - j_{th}(x+dx)\\big) S\\,dt = -\\frac{\\partial j_{th}}{\\partial x} S\\,dx\\,dt$.", en: "$\\rho c \\partial_t T = -\\partial_x j_{th}$." } },
          { title: { fr: "Injecter Fourier $j_{th} = -\\lambda\\frac{\\partial T}{\\partial x}$", en: "Substitute Fourier's law" }, detail: { fr: "$\\rho c \\frac{\\partial T}{\\partial t} = \\lambda \\frac{\\partial^2 T}{\\partial x^2} \\implies \\frac{\\partial T}{\\partial t} = D \\frac{\\partial^2 T}{\\partial x^2}$ avec $D = \\frac{\\lambda}{\\rho c}$.", en: "$\\partial_t T = D\\,\\partial_x^2 T$." } }
        ],
        qed: { fr: "L'équation de la diffusion thermique (irréversible en $t \\to -t$) est établie. $\\square$", en: "1D heat equation established. $\\square$" }
      }
    ],

    // PRÉPA SPÉ — PC
    "pc-pc-ondes-em": [
      {
        title: { fr: "Relation de dispersion dans un conducteur ohmique et épaisseur de peau $\\delta$", en: "Conductor Dispersion & Skin Depth $\\delta$" },
        tag: { fr: "Exigible Concours PC", en: "Core PC Proof" },
        statement: { fr: "Dans un bon conducteur ($\\omega \\ll \\gamma / \\varepsilon_0$), $\\underline{k}^2 = i\\mu_0\\gamma\\omega$, d'où l'épaisseur de peau $\\delta = \\sqrt{\\frac{2}{\\mu_0\\gamma\\omega}}$.", en: "Derive $\\underline{k} = (1+i)/\\delta$ and $\\delta = \\sqrt{2/(\\mu_0\\gamma\\omega)}$." },
        keyIdea: { fr: "Négliger le courant de déplacement dans Maxwell-Ampère, puis injecter une onde plane $e^{i(\\omega t - \\underline{k}z)}$ dans $\\Delta\\vec{E} = \\mu_0\\gamma\\partial_t\\vec{E}$.", en: "Drop displacement current in Maxwell-Ampère and plug $e^{i(\\omega t - \\underline{k}z)}$ into the diffusion PDE." },
        steps: [
          { title: { fr: "Équation de diffusion de $\\vec{E}$", en: "Diffusion PDE for $\\vec{E}$" }, detail: { fr: "Avec $\\overrightarrow{\\text{rot}}\\,\\vec{B} \\approx \\mu_0\\gamma\\vec{E}$, le rotationnel de Maxwell-Faraday donne $\\Delta\\vec{E} = \\mu_0\\gamma\\frac{\\partial\\vec{E}}{\\partial t}$.", en: "$\\Delta\\vec{E} = \\mu_0\\gamma\\partial_t\\vec{E}$." } },
          { title: { fr: "Racine complexe de $i = \\frac{(1+i)^2}{2}$", en: "Take complex square root" }, detail: { fr: "$(-i\\underline{k})^2 = i\\mu_0\\gamma\\omega \\implies \\underline{k}^2 = -i\\mu_0\\gamma\\omega$ (selon convention $e^{i(\\omega t - \\underline{k}z)}$), d'où $\\underline{k} = \\frac{1 - i}{\\delta}$ avec $\\delta = \\sqrt{\\frac{2}{\\mu_0\\gamma\\omega}}$, et $e^{-i\\underline{k}z} = e^{-z/\\delta}e^{-iz/\\delta}$.", en: "$\\underline{k} = (1-i)/\\delta$ yields $e^{-z/\\delta}$ attenuation." } }
        ],
        qed: { fr: "L'onde s'atténue sur l'épaisseur de peau $\\delta = \\sqrt{\\frac{2}{\\mu_0\\gamma\\omega}}$. $\\square$", en: "Skin depth $\\delta$ proved. $\\square$" }
      }
    ],
    "pc-pc-meca-fluides": [
      {
        title: { fr: "Formule de Torricelli $v = \\sqrt{2gh}$ via le théorème de Bernoulli", en: "Torricelli's Law via Bernoulli's Theorem" },
        tag: { fr: "Classique Khôlle PC", en: "Classic PC Proof" },
        statement: { fr: "Un grand réservoir percé à la profondeur $h$ sous la surface libre (à $P_0$) éjecte le fluide parfait incompressible à la vitesse $v = \\sqrt{2gh}$.", en: "Prove exit speed $v = \\sqrt{2gh}$ from Bernoulli's theorem." },
        keyIdea: { fr: "Appliquer Bernoulli entre un point $A$ de la surface libre ($P_A = P_0$, $v_A \\approx 0$, $z_A = h$) et un point $B$ du jet ($P_B = P_0$, $z_B = 0$).", en: "Apply Bernoulli between top surface $A$ ($v_A \\approx 0, P_0$) and exit jet $B$ ($P_0$)." },
        steps: [
          { title: { fr: "Hypothèses et ligne de courant $A \\to B$", en: "Hypotheses & streamline $A \\to B$" }, detail: { fr: "Fluide parfait, incompressible, quasi-stationnaire ($S_{\\text{trou}} \\ll S_{\\text{cuve}} \\implies v_A \\approx 0$).", en: "Perfect incompressible quasi-steady flow with $v_A \\approx 0$." } },
          { title: { fr: "Appliquer Bernoulli", en: "Apply Bernoulli" }, detail: { fr: "$P_0 + 0 + \\rho g h = P_0 + \\frac{1}{2}\\rho v_B^2 + 0 \\implies v_B^2 = 2 g h$.", en: "$\\rho g h = \\frac{1}{2}\\rho v_B^2$." } }
        ],
        qed: { fr: "D'où $v = \\sqrt{2gh}$ (même vitesse qu'une chute libre sans frottements !). $\\square$", en: "Hence $v = \\sqrt{2gh}$. $\\square$" }
      }
    ],
    "pc-pc-chimie-orga": [
      {
        title: { fr: "Relation entre $K^\\circ$ d'une réaction redox et $\\Delta E^\\circ$", en: "Redox Equilibrium Constant $K^\\circ$ from $\\Delta E^\\circ$" },
        tag: { fr: "Exigible Concours PC", en: "Core PC Proof" },
        statement: { fr: "Pour une réaction redox échangeant $n$ électrons entre deux couples ($E_1^\\circ > E_2^\\circ$) à $25^\\circ\\text{C}$ : $$\\log(K^\\circ) = \\frac{n (E_1^\\circ - E_2^\\circ)}{0{,}06}.$$", en: "Derive $\\log K^\\circ = n(E_1^\\circ - E_2^\\circ)/0.06$ at $25^\\circ\\text{C}$." },
        keyIdea: { fr: "Écrire l'égalité des potentiels de Nernst $E_1 = E_2$ à l'équilibre chimique.", en: "Equate the Nernst potentials $E_1 = E_2$ at equilibrium." },
        steps: [
          { title: { fr: "Égalité des potentiels à l'équilibre", en: "Equate Nernst potentials" }, detail: { fr: "$E_1^\\circ + \\frac{0{,}06}{n}\\log\\frac{a_{\\text{Ox}_1}^{\\alpha_1}}{a_{\\text{Red}_1}^{\\beta_1}} = E_2^\\circ + \\frac{0{,}06}{n}\\log\\frac{a_{\\text{Ox}_2}^{\\alpha_2}}{a_{\\text{Red}_2}^{\\beta_2}}$.", en: "$E_1 = E_2$ at equilibrium." } },
          { title: { fr: "Regrouper les logarithmes pour faire apparaître $Q_{r,\\text{éq}} = K^\\circ$", en: "Combine logs to form $K^\\circ$" }, detail: { fr: "$E_1^\\circ - E_2^\\circ = \\frac{0{,}06}{n}\\log(Q_{r,\\text{éq}}) = \\frac{0{,}06}{n}\\log(K^\\circ)$.", en: "$E_1^\\circ - E_2^\\circ = (0.06/n)\\log K^\\circ$." } }
        ],
        qed: { fr: "D'où $K^\\circ = 10^{\\frac{n(E_1^\\circ - E_2^\\circ)}{0{,}06}}$ (réaction quasi totale dès que $\\Delta E^\\circ > 0{,}3\\text{ V}$). $\\square$", en: "Hence $\\log K^\\circ = n\\Delta E^\\circ / 0.06$. $\\square$" }
      }
    ],

    // PRÉPA SPÉ — PSI
    "psi-pc-induction": [
      {
        title: { fr: "Équation du mouvement et constante de temps des rails de Laplace", en: "Braking Equation & Time Constant on Laplace Rails" },
        tag: { fr: "Exigible Concours PSI", en: "Core PSI Proof" },
        statement: { fr: "Une barre de masse $m$ lancée à $v_0$ sans frottements sur des rails fermés par $R$ dans un champ $\\vec{B}$ uniforme décélère exponentiellement : $v(t) = v_0 e^{-t/\\tau_m}$ avec $\\tau_m = \\frac{m R}{B^2 a^2}$.", en: "Prove $v(t) = v_0 e^{-t/\\tau_m}$ with $\\tau_m = mR/(B^2 a^2)$ on Laplace rails." },
        keyIdea: { fr: "Coupler l'équation électrique ($R i = e = -B a v$) et l'équation mécanique ($m\\dot{v} = F_L = i a B$).", en: "Couple Faraday's law ($Ri = -Bav$) with Newton's 2nd law ($m\\dot{v} = iaB$)." },
        steps: [
          { title: { fr: "Équation électrique (Faraday)", en: "Electrical equation" }, detail: { fr: "Flux $\\Phi = B a x \\implies e = -B a v$, et en négligeant $L$ : $i = \\frac{e}{R} = -\\frac{B a v}{R}$.", en: "$i = -Bav/R$." } },
          { title: { fr: "Équation mécanique (Newton + Laplace)", en: "Mechanical equation" }, detail: { fr: "$m\\frac{dv}{dt} = i a B = -\\frac{B^2 a^2}{R} v \\implies \\frac{dv}{dt} + \\frac{v}{\\tau_m} = 0$ avec $\\tau_m = \\frac{m R}{B^2 a^2}$.", en: "$\\dot{v} + v/\\tau_m = 0$." } }
        ],
        qed: { fr: "Ainsi $v(t) = v_0 e^{-t/\\tau_m}$ : toute l'énergie cinétique initiale $\\frac{1}{2}mv_0^2$ est dissipée par effet Joule dans $R$. $\\square$", en: "Exponential magnetic braking proved. $\\square$" }
      }
    ],
    "psi-pc-electronique": [
      {
        title: { fr: "Fonction de transfert et coupure à $-3\\text{ dB}$ d'un filtre passe-bas RC", en: "1st-Order RC Low-Pass Transfer Function & $-3\\text{ dB}$ Cutoff" },
        tag: { fr: "Exigible Khôlle PSI", en: "Core PSI Proof" },
        statement: { fr: "Le filtre RC (sortie aux bornes de $C$) a pour fonction de transfert $\\underline{H}(j\\omega) = \\frac{1}{1 + j\\omega/\\omega_c}$ avec $\\omega_c = \\frac{1}{RC}$ et $G_{\\text{dB}}(\\omega_c) = -3\\text{ dB}$.", en: "Derive $\\underline{H}(j\\omega) = (1 + j\\omega/\\omega_c)^{-1}$ and $G_{\\text{dB}}(\\omega_c) = -3\\text{ dB}$." },
        keyIdea: { fr: "Appliquer le pont diviseur de tension en impédances complexes avec $Z_C = \\frac{1}{jC\\omega}$.", en: "Apply complex voltage divider with $Z_C = 1/(jC\\omega)$." },
        steps: [
          { title: { fr: "Pont diviseur complexe", en: "Complex voltage divider" }, detail: { fr: "$\\underline{H}(j\\omega) = \\frac{Z_C}{R + Z_C} = \\frac{1/(jC\\omega)}{R + 1/(jC\\omega)} = \\frac{1}{1 + jRC\\omega} = \\frac{1}{1 + j\\omega/\\omega_c}$.", en: "$\\underline{H}(j\\omega) = (1 + jRC\\omega)^{-1}$." } },
          { title: { fr: "Module et gain en dB à $\\omega = \\omega_c$", en: "Gain at $\\omega = \\omega_c$" }, detail: { fr: "$|\\underline{H}(j\\omega)| = \\frac{1}{\\sqrt{1 + (\\omega/\\omega_c)^2}}$. À $\\omega = \\omega_c$, $|\\underline{H}| = \\frac{1}{\\sqrt{2}}$ et $G_{\\text{dB}} = 20\\log(1/\\sqrt{2}) = -10\\log(2) \\approx -3\\text{ dB}$.", en: "$G_{\\text{dB}}(\\omega_c) = -10\\log 2 \\approx -3\\text{ dB}$." } }
        ],
        qed: { fr: "À $\\omega = \\omega_c$, la puissance transmise est exactement divisée par $2$ ($-3\\text{ dB}$). $\\square$", en: "Half-power $-3\\text{ dB}$ cutoff proved. $\\square$" }
      }
    ],
    "psi-pc-meca-fluides-psi": [
      {
        title: { fr: "Poussée exercée par un jet sur un obstacle (bilan de quantité de mouvement)", en: "Jet Thrust Force via Momentum Balance" },
        tag: { fr: "Exigible Concours PSI", en: "Core PSI Proof" },
        statement: { fr: "Un jet de débit massique $D_m$ et vitesse $v\\vec{u}_x$ s'écrasant perpendiculairement sur une plaque plane fixe exerce sur la plaque la force $\\vec{F}_{\\text{fluide}\\to\\text{plaque}} = D_m v\\,\\vec{u}_x$.", en: "Derive $\\vec{F} = D_m v\\,\\vec{u}_x$ for a steady jet hitting a flat plate." },
        keyIdea: { fr: "Appliquer le bilan de quantité de mouvement stationnaire $\\sum \\vec{F}_{\\text{ext}} = D_m(\\vec{v}_s - \\vec{v}_e)$ puis le principe des actions réciproques.", en: "Apply steady momentum balance $\\sum \\vec{F} = D_m(\\vec{v}_s - \\vec{v}_e)$ and Newton's 3rd law." },
        steps: [
          { title: { fr: "Bilan projeté sur $Ox$", en: "Project momentum balance on $Ox$" }, detail: { fr: "En entrée $v_{e,x} = v$ ; en sortie (le fluide part radialement parallèlement à la plaque), $v_{s,x} = 0$. Donc $F_{\\text{plaque}\\to\\text{fluide}, x} = D_m(0 - v) = -D_m v$.", en: "$F_{\\text{wall}\\to\\text{fluid}} = -D_m v$." } },
          { title: { fr: "3ème loi de Newton", en: "Newton's 3rd law" }, detail: { fr: "La force exercée par le jet sur la plaque est l'opposée : $\\vec{F}_{\\text{fluide}\\to\\text{plaque}} = +D_m v\\,\\vec{u}_x$.", en: "$\\vec{F}_{\\text{fluid}\\to\\text{wall}} = +D_m v\\,\\vec{u}_x$." } }
        ],
        qed: { fr: "Si la plaque est un auget Pelton qui renvoie le jet en sens inverse ($v_{s,x} = -v$), la force double : $2 D_m v$ ! $\\square$", en: "A Pelton bucket reversing the jet doubles the thrust to $2 D_m v$! $\\square$" }
      }
    ],

    // Flagship derivations for extended Terminale Spé & Prépa Physique-Chimie chapters
    "term-pc-nucleaire": [
      {
        title: { fr: "Loi de décroissance radioactive $N(t) = N_0 e^{-\\lambda t}$ et $t_{1/2} = \\frac{\\ln 2}{\\lambda}$", en: "Radioactive Decay Law & Half-Life" },
        tag: { fr: "Exigible Bac", en: "Required Derivation" },
        statement: { fr: "Le nombre moyen $N(t)$ de noyaux radioactifs suit $\\frac{dN}{dt} + \\lambda N = 0$, d'où $N(t) = N_0 e^{-\\lambda t}$ et $t_{1/2} = \\frac{\\ln 2}{\\lambda}$.", en: "From $dN/dt = -\\lambda N$, derive $N(t) = N_0 e^{-\\lambda t}$ and $t_{1/2} = \\ln(2)/\\lambda$." },
        keyIdea: { fr: "Traduire la probabilité constante de désintégration $dN = -\\lambda N\\,dt$, intégrer puis résoudre $N(t_{1/2}) = N_0 / 2$.", en: "Integrate $dN/N = -\\lambda\\,dt$ and solve $N(t_{1/2}) = N_0 / 2$." },
        steps: [
          { title: { fr: "Équation différentielle", en: "Differential equation" }, detail: { fr: "Pendant $dt$, le nombre de désintégrations est $-dN = \\lambda N\\,dt \\implies \\frac{dN}{dt} + \\lambda N = 0$.", en: "$dN/dt + \\lambda N = 0$." } },
          { title: { fr: "Solution et demi-vie $t_{1/2}$", en: "Solution and half-life" }, detail: { fr: "$N(t) = N_0 e^{-\\lambda t}$. Puis $N(t_{1/2}) = \\frac{N_0}{2} \\iff e^{-\\lambda t_{1/2}} = \\frac{1}{2} \\iff t_{1/2} = \\frac{\\ln 2}{\\lambda}$.", en: "$N(t) = N_0 e^{-\\lambda t}$ and $t_{1/2} = \\ln(2)/\\lambda$." } }
        ],
        qed: { fr: "L'activité $A(t) = \\lambda N(t) = A_0 e^{-\\lambda t}$ suit la même décroissance exponentielle. $\\square$", en: "Activity follows the same exponential decay. $\\square$" }
      }
    ],
    "mp-pc-optique-ond": [
      {
        title: { fr: "Différence de marche d'un interféromètre de Michelson en lame d'air ($\\delta = 2 e \\cos i$)", en: "Michelson Interferometer Air-Slab Optical Path Difference" },
        tag: { fr: "Exigible Concours MP/PC", en: "Core CPGE Derivation" },
        statement: { fr: "Pour un Michelson réglé en lame d'air d'épaisseur $e$ éclairé sous incidence $i$, la différence de marche entre les deux rayons émergents vaut $\\delta = 2 e \\cos i$.", en: "Prove $\\delta = 2 e \\cos i$ for a Michelson interferometer in air-slab configuration." },
        keyIdea: { fr: "Remplacer un miroir par son image $M'_2$ par la séparatrice : les deux rayons se réfléchissent sur deux plans parallèles distants de $e$.", en: "Replace $M_2$ by its mirror image $M'_2$ parallel to $M_1$ at distance $e$." },
        steps: [
          { title: { fr: "Calcul géométrique du retard", en: "Geometric path difference" }, detail: { fr: "Le rayon réfléchi sur le plan arrière parcourt un aller-retour oblique $\\frac{2e}{\\cos i}$, tandis que le rayon avant parcourt $2e\\tan i \\sin i$ jusqu'au même plan d'onde.", en: "$\\delta = \\frac{2e}{\\cos i} - 2e\\tan i\\sin i$." } },
          { title: { fr: "Factoriser par $2e/\\cos i$", en: "Simplify trig identity" }, detail: { fr: "$\\delta = \\frac{2e}{\\cos i}(1 - \\sin^2 i) = \\frac{2e\\cos^2 i}{\\cos i} = 2 e \\cos i$.", en: "$\\delta = 2e(1-\\sin^2 i)/\\cos i = 2e\\cos i$." } }
        ],
        qed: { fr: "Les franges d'égale inclinaison sont des anneaux concentriques localisés à l'infini. $\\square$", en: "Equal-inclination fringes form concentric rings at infinity. $\\square$" }
      }
    ],
    "mp-pc-electro-magneto": [
      {
        title: { fr: "Champ électrostatique d'un fil infini uniformément chargé (théorème de Gauss)", en: "Electric Field of an Infinite Charged Wire via Gauss's Law" },
        tag: { fr: "Exigible Concours MP/PC/PSI", en: "Core CPGE Derivation" },
        statement: { fr: "Un fil rectiligne infini de densité linéique $\\lambda$ crée à la distance $r$ le champ $\\vec{E}(r) = \\frac{\\lambda}{2\\pi \\varepsilon_0 r}\\,\\vec{u}_r$.", en: "Prove $\\vec{E}(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}\\vec{u}_r$ using Gauss's law." },
        keyIdea: { fr: "Exploiter les invariances cylindriques ($\\vec{E} = E(r)\\vec{u}_r$) et appliquer Gauss sur un cylindre coaxial de rayon $r$ et hauteur $h$.", en: "Use cylindrical symmetry and apply Gauss's law to a coaxial cylinder of radius $r$ and height $h$." },
        steps: [
          { title: { fr: "Symétries et invariances", en: "Symmetry & invariance" }, detail: { fr: "Tout plan contenant le fil et tout plan orthogonal au fil sont plans de symétrie, donc $\\vec{E} = E(r)\\vec{u}_r$.", en: "$\\vec{E} = E(r)\\vec{u}_r$." } },
          { title: { fr: "Flux sur le cylindre de Gauss", en: "Flux through Gaussian cylinder" }, detail: { fr: "Le flux à travers les bases est nul ; sur la paroi latérale, $\\Phi = E(r) \\cdot 2\\pi r h = \\frac{Q_{\\text{int}}}{\\varepsilon_0} = \\frac{\\lambda h}{\\varepsilon_0}$.", en: "$E(r) \\cdot 2\\pi r h = \\lambda h / \\varepsilon_0$." } }
        ],
        qed: { fr: "En simplifiant par $h$, $\\vec{E}(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}\\,\\vec{u}_r$. $\\square$", en: "Hence $\\vec{E}(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}\\vec{u}_r$. $\\square$" }
      }
    ]
  };

  function isProofEligibleYear(yearId) {
    return yearId === "terminale" || ["mpsi", "pcsi", "mp", "pc", "psi"].includes(yearId);
  }

  function buildAutoProof(chapter) {
    const sec = chapter.sections && chapter.sections[0];
    const ex = sec && sec.example;
    if (!sec || !ex || !ex.steps) return [];
    return [
      {
        title: {
          fr: `Démonstration / Établissement type — ${chapter.title.fr}`,
          en: `Core Derivation — ${chapter.title.en}`
        },
        tag: { fr: "Exigible Khôlle / DS", en: "Required Derivation" },
        statement: ex.problem,
        keyIdea: sec.tip || chapter.subtitle,
        steps: ex.steps,
        qed: ex.conclusion || { fr: "Loi établie rigoureusement. $\\square$", en: "Law rigorously derived. $\\square$" }
      }
    ];
  }

  function hasDemonstrations(chapterId) {
    if (Array.isArray(PROOFS[chapterId]) && PROOFS[chapterId].length > 0) return true;
    if (!window.CurriculumAPI) return false;
    const ch = window.CurriculumAPI.getChapter(chapterId);
    return !!(ch && ch.id === chapterId && isProofEligibleYear(ch.yearId));
  }

  function getChapterDemonstrations(chapterId) {
    if (Array.isArray(PROOFS[chapterId]) && PROOFS[chapterId].length > 0) {
      return PROOFS[chapterId];
    }
    if (!window.CurriculumAPI) return [];
    const ch = window.CurriculumAPI.getChapter(chapterId);
    if (!ch || ch.id !== chapterId || !isProofEligibleYear(ch.yearId)) return [];
    return buildAutoProof(ch);
  }

  return {
    hasDemonstrations,
    isProofEligibleYear,
    getChapterDemonstrations
  };
})();
