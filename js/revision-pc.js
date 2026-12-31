// Complete Revision Space Data for AetherPhysique (Flashcards, Flash MCQs, Mind Maps, Fiches, Rédaction DS)
window.RevisionAPI = (function() {
  const REV = {
    "2nde-pc-solutions": {
      flashcards: [
        { q: { fr: "Formule de la concentration en masse $C_m$ ?", en: "Mass concentration formula?" }, a: { fr: "$C_m = \\frac{m}{V}$ (en $\\text{g}\\cdot\\text{L}^{-1}$, avec $V$ en $\\text{L}$).", en: "$C_m = m / V$ ($\\text{g/L}$)." } },
        { q: { fr: "Relation fondamentale de la dilution ?", en: "Dilution conservation relation?" }, a: { fr: "$C_m \\cdot V_m = C_f \\cdot V_f$ (conservation de la masse de soluté).", en: "$C_m V_m = C_f V_f$." } },
        { q: { fr: "Définition du facteur de dilution $F$ ?", en: "Dilution factor $F$?" }, a: { fr: "$F = \\frac{C_m}{C_f} = \\frac{V_f}{V_m} > 1$.", en: "$F = C_m / C_f = V_f / V_m$." } },
        { q: { fr: "Quelle verrerie précise utilise-t-on pour diluer ?", en: "Precision glassware for dilution?" }, a: { fr: "**Pipette jaugée** (prélèvement $V_m$) + **fiole jaugée** (volume final $V_f$).", en: "Volumetric pipette + volumetric flask." } }
      ],
      mcqs: [
        { q: { fr: "Si on dissout $8\\text{ g}$ dans $0{,}5\\text{ L}$, $C_m =$", en: "$8\\text{ g}$ in $0.5\\text{ L}$ gives $C_m =$" }, options: ["$4\\text{ g/L}$", "$16\\text{ g/L}$", "$8\\text{ g/L}$", "$2\\text{ g/L}$"], correct: 1, exp: { fr: "$8 / 0{,}5 = 16\\text{ g}\\cdot\\text{L}^{-1}$.", en: "$16\\text{ g/L}$." } },
        { q: { fr: "Pour diluer $5$ fois et préparer $100\\text{ mL}$, il faut prélever :", en: "To dilute 5-fold into $100\\text{ mL}$, pipette:" }, options: ["$5\\text{ mL}$", "$10\\text{ mL}$", "$20\\text{ mL}$", "$50\\text{ mL}$"], correct: 2, exp: { fr: "$V_m = 100 / 5 = 20\\text{ mL}$.", en: "$20\\text{ mL}$." } },
        { q: { fr: "Lors d'une dilution, quelle grandeur se conserve ?", en: "What is conserved during dilution?" }, options: ["La concentration", "Le volume total", "La masse de soluté", "La masse volumique"], correct: 2, exp: { fr: "On n'ajoute que du solvant : la masse de soluté est conservée.", en: "Solute mass is conserved." } }
      ],
      mindmap: {
        center: { fr: "Solutions & Dilution", en: "Solutions & Dilution" },
        branches: [
          { title: { fr: "Concentration", en: "Concentration" }, color: "#38bdf8", nodes: ["$C_m = m / V$", "$m$ en $\\text{g}$, $V$ en $\\text{L}$"] },
          { title: { fr: "Dilution", en: "Dilution" }, color: "#22c55e", nodes: ["$C_m V_m = C_f V_f$", "$F = C_m / C_f = V_f / V_m$"] },
          { title: { fr: "Verrerie", en: "Glassware" }, color: "#f59e0b", nodes: ["Pipette jaugée ($V_m$)", "Fiole jaugée ($V_f$)"] }
        ]
      }
    },
    "term-pc-rc": {
      flashcards: [
        { q: { fr: "Relation $i(t)$ et $u_C(t)$ d'un condensateur (conv. récepteur) ?", en: "Capacitor $i$-$u_C$ law?" }, a: { fr: "$i(t) = C \\frac{du_C}{dt}$ (et $q = C u_C$).", en: "$i = C\\,du_C/dt$." } },
        { q: { fr: "Expression de la constante de temps $\\tau$ d'un dipôle RC ?", en: "RC time constant $\\tau$?" }, a: { fr: "$\\tau = R \\cdot C$ (en secondes).", en: "$\\tau = RC$ (seconds)." } },
        { q: { fr: "Solution de charge $u_C(t)$ sous échelon $E$ ($u_C(0)=0$) ?", en: "Charging solution $u_C(t)$?" }, a: { fr: "$u_C(t) = E\\left(1 - e^{-t/\\tau}\\right)$.", en: "$u_C(t) = E(1 - e^{-t/\\tau})$." } },
        { q: { fr: "Énergie électrostatique stockée dans un condensateur ?", en: "Energy stored in a capacitor?" }, a: { fr: "$E_e = \\frac{1}{2} C u_C^2$.", en: "$E_e = \\frac{1}{2} C u_C^2$." } }
      ],
      mcqs: [
        { q: { fr: "Pour $R = 2\\text{ k}\\Omega$ et $C = 100\\,\\mu\\text{F}$, $\\tau =$", en: "For $2\\text{ k}\\Omega, 100\\,\\mu\\text{F}$, $\\tau =$" }, options: ["$0{,}02\\text{ s}$", "$0{,}2\\text{ s}$", "$2\\text{ s}$", "$20\\text{ s}$"], correct: 1, exp: { fr: "$2\\times 10^3 \\times 10^{-4} = 0{,}2\\text{ s}$.", en: "$0.2\\text{ s}$." } },
        { q: { fr: "À $t = \\tau$ pendant la charge, $u_C(\\tau) \\approx$", en: "At $t = \\tau$ during charging, $u_C(\\tau) \\approx$" }, options: ["$0{,}37 E$", "$0{,}50 E$", "$0{,}63 E$", "$0{,}99 E$"], correct: 2, exp: { fr: "$1 - e^{-1} \\approx 0{,}63$.", en: "$0.63 E$." } },
        { q: { fr: "En régime permanent continu, un condensateur se comporte comme :", en: "In steady DC, a capacitor acts as:" }, options: ["Un fil", "Un interrupteur ouvert", "Une résistance $R$", "Un générateur"], correct: 1, exp: { fr: "$du_C/dt = 0 \\implies i = 0$ (interrupteur ouvert).", en: "Open circuit ($i = 0$)." } }
      ],
      mindmap: {
        center: { fr: "Circuit RC série", en: "Series RC Circuit" },
        branches: [
          { title: { fr: "Condensateur", en: "Capacitor" }, color: "#38bdf8", nodes: ["$q = C u_C$", "$i = C\\,du_C/dt$", "$u_C$ continue"] },
          { title: { fr: "Équation & $\\tau$", en: "ODE & $\\tau$" }, color: "#f59e0b", nodes: ["$u_C + RC\\dot{u}_C = E$", "$\\tau = RC$", "Permanent à $5\\tau$"] },
          { title: { fr: "Énergie", en: "Energy" }, color: "#22c55e", nodes: ["$E_e = \\frac{1}{2}Cu_C^2$", "Charge : $E(1-e^{-t/\\tau})$"] }
        ]
      }
    },
    "mp-pc-em-maxwell": {
      flashcards: [
        { q: { fr: "Équation de Maxwell-Faraday ?", en: "Maxwell-Faraday equation?" }, a: { fr: "$\\overrightarrow{\\text{rot}}\\,\\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}$.", en: "$\\nabla \\times \\vec{E} = -\\partial_t \\vec{B}$." } },
        { q: { fr: "Relation de structure d'une OPPM dans le vide ?", en: "Plane wave relation in vacuum?" }, a: { fr: "$\\vec{B} = \\frac{\\vec{u}_k \\wedge \\vec{E}}{c}$ (trièdre direct $(\\vec{E}, \\vec{B}, \\vec{u}_k)$).", en: "$\\vec{B} = (\\vec{u}_k \\times \\vec{E})/c$." } },
        { q: { fr: "Expression du vecteur de Poynting $\\vec{\\Pi}$ ?", en: "Poynting vector $\\vec{\\Pi}$?" }, a: { fr: "$\\vec{\\Pi} = \\frac{\\vec{E} \\wedge \\vec{B}}{\\mu_0}$ (en $\\text{W}\\cdot\\text{m}^{-2}$).", en: "$\\vec{\\Pi} = (\\vec{E} \\times \\vec{B})/\\mu_0$." } },
        { q: { fr: "Célérité $c$ en fonction de $\\mu_0$ et $\\varepsilon_0$ ?", en: "Speed of light $c$?" }, a: { fr: "$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3{,}00 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$c = 1/\\sqrt{\\mu_0 \\varepsilon_0}$." } }
      ],
      mcqs: [
        { q: { fr: "Dans le vide, pour $E_0 = 300\\text{ V}\\cdot\\text{m}^{-1}$, $B_0 =$", en: "In vacuum, $E_0=300\\text{ V/m}$ gives $B_0 =$" }, options: ["$1\\,\\mu\\text{T}$", "$3\\,\\mu\\text{T}$", "$10\\,\\mu\\text{T}$", "$0{,}1\\,\\mu\\text{T}$"], correct: 0, exp: { fr: "$B_0 = 300 / (3\\times 10^8) = 1\\,\\mu\\text{T}$.", en: "$1\\,\\mu\\text{T}$." } },
        { q: { fr: "Dans une OPPM dans le vide, les densités $u_e$ et $u_m$ vérifient :", en: "In a vacuum plane EM wave:" }, options: ["$u_e = 0$", "$u_e = u_m$", "$u_e = 2 u_m$", "$u_m = 0$"], correct: 1, exp: { fr: "Équipartition exacte : $u_e = u_m = \\frac{1}{2}\\varepsilon_0 E^2$.", en: "$u_e = u_m$." } },
        { q: { fr: "L'équation de Maxwell-Thomson s'écrit :", en: "Maxwell-Thomson law:" }, options: ["$\\text{div}\\,\\vec{E} = 0$", "$\\text{div}\\,\\vec{B} = 0$", "$\\overrightarrow{\\text{rot}}\\,\\vec{B} = \\vec{0}$", "$\\Delta \\vec{B} = \\vec{0}$"], correct: 1, exp: { fr: "$\\text{div}\\,\\vec{B} = 0$ (flux magnétique conservatif).", en: "$\\text{div}\\,\\vec{B} = 0$." } }
      ],
      mindmap: {
        center: { fr: "Maxwell & Ondes EM", en: "Maxwell & EM Waves" },
        branches: [
          { title: { fr: "4 Équations", en: "4 Equations" }, color: "#38bdf8", nodes: ["$\\text{div}\\,\\vec{E} = \\rho/\\varepsilon_0$", "$\\text{div}\\,\\vec{B} = 0$", "$\\overrightarrow{\\text{rot}}\\,\\vec{E} = -\\partial_t\\vec{B}$"] },
          { title: { fr: "OPPM Vide", en: "Plane Wave" }, color: "#22c55e", nodes: ["$c = 1/\\sqrt{\\mu_0\\varepsilon_0}$", "$\\vec{B} = (\\vec{u}_k\\wedge\\vec{E})/c$", "$\\omega = c k$"] },
          { title: { fr: "Énergie", en: "Energy" }, color: "#f59e0b", nodes: ["$\\vec{\\Pi} = (\\vec{E}\\wedge\\vec{B})/\\mu_0$", "$u_e = u_m = \\frac{1}{2}\\varepsilon_0 E^2$"] }
        ]
      }
    }
  };

  const REDACTIONS = {
    "term-pc-newton": {
      title: { fr: "Exercice type Bac / DS — Équation de la trajectoire d'un projectile", en: "Exam Write-Up — Projectile Trajectory Derivation" },
      statement: { fr: "Une balle de masse $m$ est lancée depuis l'origine $O$ avec une vitesse $\\vec{v}_0$ faisant un angle $\\alpha$ avec l'horizontale dans un champ de pesanteur uniforme $\\vec{g} = -g\\,\\vec{u}_z$. Établir les équations horaires puis l'équation de la trajectoire $z(x)$.", en: "Launch a ball from $O$ with $\\vec{v}_0$ at angle $\\alpha$ in uniform $\\vec{g}$. Derive $x(t), z(t)$ and $z(x)$." },
      lines: [
        { text: { fr: "**1. Définition du cadre mécanique :**\n- **Système :** la balle de masse $m$.\n- **Référentiel :** terrestre supposé galiléen, muni du repère $(O, \\vec{u}_x, \\vec{u}_z)$.\n- **Bilan des forces :** seul le poids $\\vec{P} = m\\vec{g}$ s'exerce (frottements négligés).", en: "**1. Mechanical setup:** System: ball ($m$); frame: Earth (inertial); only weight $\\vec{P} = m\\vec{g}$ acts." }, note: { fr: "Toujours préciser le triptyque **Système / Référentiel galiléen / Bilan des forces** avant d'appliquer Newton !", en: "Always state System, Inertial Frame, and Free-Body Diagram first!" } },
        { text: { fr: "**2. Application de la 2ème loi de Newton :**\n$$\\sum \\vec{F}_{\\text{ext}} = m\\vec{a} \\implies m\\vec{g} = m\\vec{a} \\implies \\vec{a} = \\vec{g}.$$\nPar projection sur les axes : $a_x(t) = 0$ et $a_z(t) = -g$.", en: "**2. Newton's 2nd law:** $\\vec{a} = \\vec{g}$, so $a_x = 0$ and $a_z = -g$." }, note: { fr: "Projette explicitement vectoriellement puis coordonnée par coordonnée.", en: "Write the vector law first, then project onto axes." } },
        { text: { fr: "**3. Intégrations avec conditions initiales :**\nÀ $t = 0$, $v_x(0) = v_0\\cos\\alpha$, $v_z(0) = v_0\\sin\\alpha$, $x(0) = 0$ et $z(0) = 0$.\nEn primitivant deux fois :\n$$x(t) = (v_0\\cos\\alpha)\\,t \\quad ; \\quad z(t) = -\\frac{1}{2}g t^2 + (v_0\\sin\\alpha)\\,t.$$", en: "**3. Integrate with ICs:** $x(t) = (v_0\\cos\\alpha)t$ and $z(t) = -\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t$." }, note: { fr: "Mentionne explicitement les conditions initiales qui fixent les constantes d'intégration !", en: "Explicitly cite initial conditions fixing each integration constant." } },
        { text: { fr: "**4. Élimination du temps $t$ et conclusion :**\nPour $\\cos\\alpha \\neq 0$, $t = \\frac{x}{v_0\\cos\\alpha}$. En reportant dans $z(t)$ :\n$$z(x) = -\\frac{g}{2 v_0^2 \\cos^2\\alpha} x^2 + (\\tan\\alpha)\\,x.$$\nLa trajectoire est donc une **parabole** (indépendante de la masse $m$).", en: "**4. Eliminate $t$:** $z(x) = -\\frac{g}{2v_0^2\\cos^2\\alpha}x^2 + (\\tan\\alpha)x$, a parabola." }, note: { fr: "Vérifie l'homogénéité du résultat : $\\frac{g x^2}{v_0^2}$ est bien en mètres !", en: "Check dimensional consistency!" } }
      ]
    },
    "mpsi-pc-oscillateurs": {
      title: { fr: "Exercice type DS Prépa — Établissement et analyse d'un circuit RLC série", en: "CPGE Exam Write-Up — Series RLC Equation & Damping" },
      statement: { fr: "Un circuit RLC série est soumis à un échelon de tension $E$ à $t = 0$ (condensateur initialement déchargé, courant nul). Établir l'équation différentielle vérifiée par $u_C(t)$ sous forme canonique et discuter les régimes.", en: "Derive the canonical ODE for $u_C(t)$ in a series RLC step response and classify damping regimes." },
      lines: [
        { text: { fr: "**1. Loi des mailles et lois de comportement :**\nEn convention récepteur pour $R, L, C$ : $u_R + u_L + u_C = E$, avec $u_R = R i$, $u_L = L\\frac{di}{dt}$ et $i = C\\frac{du_C}{dt}$.", en: "**1. KVL & constitutive laws:** $u_R + u_L + u_C = E$ with $i = C\\dot{u}_C$." }, note: { fr: "Précise la convention récepteur et l'orientation choisie sur le schéma !", en: "Always state passive sign convention!" } },
        { text: { fr: "**2. Mise sous forme canonique :**\nEn remplaçant $i$ par $C\\dot{u}_C$ et en divisant par $LC > 0$ :\n$$\\ddot{u}_C + \\frac{R}{L}\\dot{u}_C + \\frac{1}{LC} u_C = \\frac{E}{LC} \\iff \\ddot{u}_C + \\frac{\\omega_0}{Q}\\dot{u}_C + \\omega_0^2 u_C = \\omega_0^2 E$$\navec $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ et $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.", en: "**2. Canonical form:** $\\ddot{u}_C + \\frac{\\omega_0}{Q}\\dot{u}_C + \\omega_0^2 u_C = \\omega_0^2 E$." }, note: { fr: "Donne explicitement les expressions de $\\omega_0$ et $Q$ et vérifie que $Q$ est sans dimension.", en: "Always state $\\omega_0$ and dimensionless $Q$ explicitly." } },
        { text: { fr: "**3. Discriminant de l'équation caractéristique et régimes :**\n$\\Delta = \\omega_0^2\\left(\\frac{1}{Q^2} - 4\\right)$ : pseudo-périodique si $Q > 1/2$, critique si $Q = 1/2$, apériodique si $Q < 1/2$.", en: "**3. Regimes:** underdamped ($Q>1/2$), critical ($Q=1/2$), overdamped ($Q<1/2$)." }, note: { fr: "N'oublie jamais les 2 conditions de continuité à $t = 0^+$ : $u_C(0^+) = 0$ et $i(0^+) = 0$.", en: "Always note continuity of $u_C$ and $i$ at $t=0^+$." } }
      ]
    }
  };

  // Auto-build clean Flashcards, MCQs, Mindmap, Fiche, and Rédaction DS for EVERY chapter without bespoke override
  function buildAutoRevision(chapter) {
    const sec = chapter.sections[0];
    const exs = sec.exercises || [];
    const flashcards = [
      {
        q: { fr: `Quelle est la loi ou formule centrale du chapitre « ${chapter.title.fr} » ?`, en: `Core law/formula of "${chapter.title.en}"?` },
        a: { fr: sec.formula || sec.content.fr.slice(0, 180), en: sec.formula || sec.content.en.slice(0, 180) }
      },
      {
        q: { fr: "Quel est le piège classique ou réflexe clé à retenir en DS ?", en: "Key exam reflex or common pitfall?" },
        a: sec.tip || { fr: "Vérifier l'homogénéité et les unités SI.", en: "Check dimensional analysis and SI units." }
      },
      ...exs.slice(0, 3).map((e) => ({
        q: e.question,
        a: { fr: `**Réponse :** ${e.solution.fr} — *Méthode :* ${e.hint.fr}`, en: `**Answer:** ${e.solution.en} — *Hint:* ${e.hint.en}` }
      }))
    ];

    // Build 4 clean MCQs from the chapter's exercises with realistic distinct distractors
    const mcqs = exs.slice(0, 4).map((e, idx) => {
      const correctAns = e.answers[0];
      const num = parseFloat(correctAns);
      let opts;
      if (!isNaN(num) && String(num) === correctAns.replace(",", ".")) {
        const d1 = num === 0 ? 1 : Number((num * 2).toPrecision(3));
        const d2 = num === 0 ? -1 : Number((num / 2).toPrecision(3));
        const d3 = num === 0 ? 2 : Number((num + (num > 0 ? 1 : -1)).toPrecision(3));
        const raw = [`$${correctAns}$`, `$${d1}$`, `$${d2}$`, `$${d3}$`];
        // Rotate correct index deterministically
        const pos = idx % 4;
        opts = raw.slice();
        const tmp = opts[0];
        opts[0] = opts[pos];
        opts[pos] = tmp;
        return { q: e.question, options: opts, correct: pos, exp: e.hint };
      }
      return {
        q: e.question,
        options: [`$${correctAns}$`, "$0$", "$1$", "$10$"],
        correct: 0,
        exp: e.hint
      };
    });

    const mindmap = {
      center: chapter.title,
      branches: [
        {
          title: { fr: "Notions clés", en: "Core Concepts" },
          color: "#38bdf8",
          nodes: [chapter.subtitle]
        },
        {
          title: { fr: "Formules clés", en: "Key Laws" },
          color: "#22c55e",
          nodes: [sec.formula ? sec.formula.replace(/\$\$/g, "$") : chapter.title]
        },
        {
          title: { fr: "Réflexe DS / TP", en: "Exam Reflex" },
          color: "#f59e0b",
          nodes: [sec.tip || { fr: "Vérifier les unités SI", en: "Check SI units" }]
        }
      ]
    };

    return { flashcards, mcqs, mindmap };
  }

  function getChapterRevision(chapterId) {
    if (REV[chapterId]) return REV[chapterId];
    const ch = window.CurriculumAPI.getChapter(chapterId);
    return buildAutoRevision(ch);
  }

  function getYearFlashcards(yearId) {
    const chapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === yearId);
    const out = [];
    for (const ch of chapters) {
      const d = getChapterRevision(ch.id);
      for (const fc of d.flashcards) {
        out.push(Object.assign({}, fc, { chapterTitle: ch.title, chapterId: ch.id }));
      }
    }
    return out;
  }

  function getYearMCQs(yearId) {
    const chapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === yearId);
    const out = [];
    for (const ch of chapters) {
      const d = getChapterRevision(ch.id);
      for (const m of d.mcqs) {
        out.push(Object.assign({}, m, { chapterTitle: ch.title, chapterId: ch.id }));
      }
    }
    return out;
  }

  function getChapterFiche(chapterId) {
    const chapter = window.CurriculumAPI.getChapter(chapterId);
    const rev = getChapterRevision(chapterId);
    const formulas = chapter.sections.map((s) => s.formula).filter(Boolean);
    const tips = chapter.sections.map((s) => s.tip).filter(Boolean);
    const keyPoints = (rev.flashcards || []).slice(0, 4).map((fc) => ({
      title: fc.q,
      body: fc.a
    }));
    return {
      title: chapter.title,
      yearShort: chapter.yearShort,
      themeName: chapter.themeName,
      keyPoints,
      formulas,
      tips,
      mindmapBranches: (rev.mindmap && rev.mindmap.branches) || []
    };
  }

  function getChapterRedaction(chapterId) {
    if (REDACTIONS[chapterId]) return REDACTIONS[chapterId];
    const chapter = window.CurriculumAPI.getChapter(chapterId);
    const sec = chapter.sections[0];
    const ex = sec && sec.example;
    if (ex && ex.steps) {
      const lines = ex.steps.map((st, idx) => ({
        text: {
          fr: `**Étape ${idx + 1} — ${st.title.fr} :**\n${st.detail.fr}`,
          en: `**Step ${idx + 1} — ${st.title.en}:**\n${st.detail.en}`
        },
        note: {
          fr: idx === 0
            ? "Toujours poser les hypothèses, le système étudié et la loi physique littérale avant toute application numérique."
            : "Vérifie l'homogénéité dimensionnelle, les unités SI et les chiffres significatifs.",
          en: idx === 0
            ? "Always state hypotheses and the symbolic physical law before plugging in numbers."
            : "Check dimensional homogeneity, SI units, and significant figures."
        }
      }));
      if (ex.conclusion) {
        lines.push({
          text: {
            fr: `**Conclusion :**\n${ex.conclusion.fr}`,
            en: `**Conclusion:**\n${ex.conclusion.en}`
          },
          note: {
            fr: "Encadre le résultat numérique avec son **unité** et commente son ordre de grandeur physique.",
            en: "Box the final result with its unit and check physical plausibility."
          }
        });
      }
      return {
        title: {
          fr: `Rédaction attendue en DS — ${chapter.title.fr}`,
          en: `Model Exam Write-Up — ${chapter.title.en}`
        },
        statement: ex.problem,
        lines
      };
    }
    return REDACTIONS["term-pc-newton"];
  }

  return {
    getChapterRevision,
    getYearFlashcards,
    getYearMCQs,
    getChapterFiche,
    getChapterRedaction
  };
})();
