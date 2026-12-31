// Annotated Scientific SVG Diagrams for AetherPhysique (2nde -> Prépa MP/PC/PSI)
// Every diagram adapts cleanly to Dark & Light themes and any selected accent color.
window.DiagramAPI = (function() {
  const DEFS = `
    <defs>
      <marker id="arr-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#38bdf8"/>
      </marker>
      <marker id="arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f59e0b"/>
      </marker>
      <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#f43f5e"/>
      </marker>
      <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#22c55e"/>
      </marker>
      <marker id="arr-txt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor"/>
      </marker>
    </defs>`;

  function svgWrap(inner, h = 230) {
    return `<svg viewBox="0 0 560 ${h}" xmlns="http://www.w3.org/2000/svg" style="color:var(--text-primary);font-family:var(--font-sans);" role="img">${DEFS}${inner}</svg>`;
  }

  const DIAGRAMS = {
    // 1. 2nde — Dilution & fiole jaugée
    "dilution": {
      title: { fr: "Protocole de dilution & conservation de la matière", en: "Dilution Protocol & Conservation of Solute" },
      caption: { fr: "Lors d'une dilution, la masse (et quantité) de soluté prélevé dans la solution mère est conservée : $C_m V_m = C_f V_f$.", en: "During dilution, solute mass is conserved: $C_m V_m = C_f V_f$." },
      svg: svgWrap(`
        <!-- Becher solution mere -->
        <rect x="40" y="90" width="95" height="95" rx="6" fill="rgba(59,130,246,0.12)" stroke="currentColor" stroke-width="2"/>
        <rect x="42" y="122" width="91" height="61" rx="4" fill="rgba(59,130,246,0.52)"/>
        <text x="87" y="78" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Solution mère</text>
        <text x="87" y="156" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">Cm (concentrée)</text>
        <!-- Pipette -->
        <path d="M 155 110 L 245 110" stroke="#38bdf8" stroke-width="3" marker-end="url(#arr-acc)"/>
        <text x="200" y="96" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Prélèvement Vm</text>
        <text x="200" y="128" text-anchor="middle" fill="var(--text-secondary)" font-size="11">(pipette jaugée)</text>
        <!-- Fiole jaugee -->
        <path d="M 305 42 L 325 42 L 325 102 L 358 178 Q 362 188 350 188 L 280 188 Q 268 188 272 178 L 305 102 Z" fill="rgba(56,189,248,0.15)" stroke="currentColor" stroke-width="2"/>
        <path d="M 306 105 L 324 105 L 355 178 Q 357 186 348 186 L 282 186 Q 273 186 275 178 Z" fill="rgba(56,189,248,0.34)"/>
        <line x1="298" y1="74" x2="332" y2="74" stroke="#f59e0b" stroke-width="2.5"/>
        <text x="342" y="78" fill="#f59e0b" font-size="11" font-weight="700">Trait de jauge (Vf)</text>
        <text x="315" y="210" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Fiole jaugée · Solution fille Cf</text>
        <!-- Box conservation -->
        <rect x="395" y="102" width="145" height="72" rx="10" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="1.6"/>
        <text x="467" y="126" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Facteur F = Cm / Cf</text>
        <text x="467" y="148" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Cm · Vm = Cf · Vf</text>
        <text x="467" y="165" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Eau distillée q.s.p. Vf</text>
      `)
    },

    // 2. 2nde — Modèle de l'atome
    "atome": {
      title: { fr: "Structure de l'atome (exemple du Carbone ${}^{12}_{6}\\text{C}$)", en: "Atomic Structure (Carbon-12 Example)" },
      caption: { fr: "Le noyau regroupe $Z$ protons (+) et $N = A - Z$ neutrons ; $Z$ électrons (−) se répartissent sur les couches électroniques.", en: "Nucleus holds $Z$ protons and $N=A-Z$ neutrons; $Z$ electrons occupy shells." },
      svg: svgWrap(`
        <!-- Couches -->
        <circle cx="190" cy="118" r="88" fill="none" stroke="rgba(56,189,248,0.4)" stroke-width="1.8" stroke-dasharray="5 4"/>
        <circle cx="190" cy="118" r="52" fill="none" stroke="rgba(56,189,248,0.65)" stroke-width="1.8" stroke-dasharray="5 4"/>
        <!-- Noyau -->
        <circle cx="190" cy="118" r="22" fill="rgba(244,63,94,0.28)" stroke="#f43f5e" stroke-width="2"/>
        <circle cx="183" cy="112" r="6" fill="#f43f5e"/>
        <circle cx="196" cy="113" r="6" fill="#94a3b8"/>
        <circle cx="188" cy="124" r="6" fill="#f43f5e"/>
        <circle cx="197" cy="124" r="6" fill="#94a3b8"/>
        <text x="190" y="121" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">+6e</text>
        <!-- Electrons couche 1 (2e-) -->
        <circle cx="190" cy="66" r="6" fill="#38bdf8"/><circle cx="190" cy="170" r="6" fill="#38bdf8"/>
        <!-- Electrons couche 2 (4e-) -->
        <circle cx="102" cy="118" r="6" fill="#38bdf8"/><circle cx="278" cy="118" r="6" fill="#38bdf8"/>
        <circle cx="190" cy="30" r="6" fill="#38bdf8"/><circle cx="190" cy="206" r="6" fill="#38bdf8"/>
        <!-- Annotations -->
        <line x1="212" y1="110" x2="325" y2="62" stroke="#f43f5e" stroke-width="1.6"/>
        <text x="332" y="58" fill="#f43f5e" font-size="13" font-weight="700">Noyau (A = 12 nucléons)</text>
        <text x="332" y="75" fill="var(--text-secondary)" font-size="11.5">Z = 6 protons (+) · N = 6 neutrons</text>
        <line x1="278" y1="118" x2="325" y2="118" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="332" y="114" fill="#38bdf8" font-size="13" font-weight="700">Cortège électronique (6 e⁻)</text>
        <text x="332" y="131" fill="var(--text-secondary)" font-size="11.5">Configuration : 1s² 2s² 2p²</text>
        <rect x="332" y="152" width="200" height="52" rx="9" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.4"/>
        <text x="432" y="173" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Neutralité électrique</text>
        <text x="432" y="192" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">Nombre de protons = d'électrons = Z</text>
      `)
    },

    // 3. 2nde — Mouvement & Principe d'inertie
    "mouvement": {
      title: { fr: "Vecteur vitesse, variation $\\Delta\\vec{v}$ et bilan des forces", en: "Velocity Vector, $\\Delta\\vec{v}$ & Free-Body Diagram" },
      caption: { fr: "Si les forces se compensent ($\\sum \\vec{F} = \\vec{0}$), le mouvement est rectiligne uniforme ; sinon $\\Delta\\vec{v}$ a même direction et sens que $\\sum \\vec{F}$.", en: "If $\\sum \\vec{F} = \\vec{0}$, velocity is constant; otherwise $\\Delta\\vec{v}$ aligns with net force." },
      svg: svgWrap(`
        <!-- Sol incline / horizontal -->
        <line x1="30" y1="180" x2="275" y2="180" stroke="currentColor" stroke-width="2"/>
        <rect x="115" y="138" width="60" height="42" rx="6" fill="rgba(59,130,246,0.22)" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="145" cy="159" r="3.5" fill="currentColor"/>
        <!-- Forces R et P -->
        <line x1="145" y1="159" x2="145" y2="85" stroke="#22c55e" stroke-width="2.5" marker-end="url(#arr-green)"/>
        <text x="155" y="96" fill="#22c55e" font-size="13" font-weight="700">R (réaction)</text>
        <line x1="145" y1="159" x2="145" y2="218" stroke="#f43f5e" stroke-width="2.5" marker-end="url(#arr-red)"/>
        <text x="155" y="216" fill="#f43f5e" font-size="13" font-weight="700">P (poids)</text>
        <!-- Vitesse -->
        <line x1="175" y1="159" x2="245" y2="159" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#arr-acc)"/>
        <text x="215" y="148" fill="#38bdf8" font-size="13" font-weight="700">v = cte</text>
        <text x="145" y="42" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Forces compensées : P + R = 0</text>
        <text x="145" y="60" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">Mouvement rectiligne uniforme</text>
        <!-- Separateur -->
        <line x1="295" y1="25" x2="295" y2="210" stroke="var(--border-strong)" stroke-dasharray="4 4"/>
        <!-- Construction delta v -->
        <text x="425" y="42" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Variation de vitesse Δv</text>
        <path d="M 335 160 Q 420 82 515 152" fill="none" stroke="rgba(148,163,184,0.6)" stroke-width="2" stroke-dasharray="4 4"/>
        <circle cx="375" cy="128" r="4" fill="#38bdf8"/>
        <line x1="375" y1="128" x2="430" y2="96" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-acc)"/>
        <text x="394" y="98" fill="#38bdf8" font-size="12" font-weight="700">v₁</text>
        <circle cx="460" cy="120" r="4" fill="#38bdf8"/>
        <line x1="460" y1="120" x2="515" y2="146" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-acc)"/>
        <text x="498" y="128" fill="#38bdf8" font-size="12" font-weight="700">v₂</text>
        <line x1="460" y1="120" x2="460" y2="188" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#arr-warn)"/>
        <text x="470" y="180" fill="#f59e0b" font-size="12.5" font-weight="700">Δv // ΣF</text>
      `)
    },

    // 4. 2nde — Réfraction Snell-Descartes
    "snell": {
      title: { fr: "Lois de Snell-Descartes : réflexion et réfraction", en: "Snell-Descartes Reflection & Refraction" },
      caption: { fr: "À la traversée du dioptre ($n_2 > n_1$), le rayon réfracté se rapproche de la normale : $n_1 \\sin i_1 = n_2 \\sin i_2$.", en: "Entering a denser medium ($n_2 > n_1$), the refracted ray bends toward the normal." },
      svg: svgWrap(`
        <!-- Milieu 2 -->
        <rect x="35" y="120" width="490" height="92" fill="rgba(56,189,248,0.16)"/>
        <!-- Dioptre -->
        <line x1="35" y1="120" x2="525" y2="120" stroke="#38bdf8" stroke-width="2.4"/>
        <!-- Normale -->
        <line x1="280" y1="22" x2="280" y2="215" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 5"/>
        <text x="290" y="34" fill="var(--text-secondary)" font-size="11.5">Normale</text>
        <!-- Labels milieux -->
        <text x="52" y="54" fill="currentColor" font-size="13" font-weight="700">Milieu 1 (ex : Air, n₁ = 1,00)</text>
        <text x="52" y="196" fill="#38bdf8" font-size="13" font-weight="700">Milieu 2 (ex : Verre, n₂ = 1,50)</text>
        <!-- Rayon incident -->
        <line x1="145" y1="32" x2="280" y2="120" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#arr-warn)"/>
        <text x="155" y="84" fill="#f59e0b" font-size="12" font-weight="700">Rayon incident</text>
        <!-- Rayon reflechi -->
        <line x1="280" y1="120" x2="415" y2="32" stroke="#22c55e" stroke-width="2" stroke-dasharray="6 3" marker-end="url(#arr-green)"/>
        <text x="392" y="75" fill="#22c55e" font-size="12" font-weight="700">Réfléchi (r = i₁)</text>
        <!-- Rayon refracte -->
        <line x1="280" y1="120" x2="342" y2="212" stroke="#f43f5e" stroke-width="2.8" marker-end="url(#arr-red)"/>
        <text x="355" y="182" fill="#f43f5e" font-size="12" font-weight="700">Rayon réfracté</text>
        <!-- Arcs d'angles -->
        <path d="M 280 86 A 34 34 0 0 0 252 101" fill="none" stroke="#f59e0b" stroke-width="2"/>
        <text x="255" y="78" fill="#f59e0b" font-size="12" font-weight="700">i₁</text>
        <path d="M 280 158 A 38 38 0 0 0 301 151" fill="none" stroke="#f43f5e" stroke-width="2"/>
        <text x="289" y="176" fill="#f43f5e" font-size="12" font-weight="700">i₂</text>
        <circle cx="280" cy="120" r="4" fill="currentColor"/>
      `)
    },

    // 5. 2nde — Circuit électrique, loi d'Ohm & mailles
    "circuit-ohm": {
      title: { fr: "Circuit en convention récepteur, loi d'Ohm & loi des mailles", en: "Ohm's Law & Kirchhoff's Loop Rule" },
      caption: { fr: "En convention récepteur, la flèche de tension $U_R$ est opposée au sens du courant $I$, et $U_R = R\\cdot I$.", en: "In passive sign convention, $U_R$ opposes current $I$, giving $U_R = R I$." },
      svg: svgWrap(`
        <!-- Boucle circuit -->
        <rect x="90" y="55" width="380" height="125" rx="4" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <!-- Generateur a gauche -->
        <circle cx="90" cy="118" r="24" fill="var(--bg-input)" stroke="#38bdf8" stroke-width="2.4"/>
        <text x="90" y="123" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">G</text>
        <line x1="52" y1="150" x2="52" y2="85" stroke="#22c55e" stroke-width="2.4" marker-end="url(#arr-green)"/>
        <text x="24" y="122" fill="#22c55e" font-size="13" font-weight="700">E</text>
        <!-- Resistance en haut -->
        <rect x="225" y="42" width="110" height="26" rx="4" fill="var(--bg-card)" stroke="#f59e0b" stroke-width="2.4"/>
        <text x="280" y="60" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">R</text>
        <!-- Fleche courant I -->
        <line x1="135" y1="55" x2="188" y2="55" stroke="#38bdf8" stroke-width="3" marker-end="url(#arr-acc)"/>
        <text x="162" y="42" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">I →</text>
        <!-- Fleche tension UR (convention recepteur) -->
        <line x1="335" y1="26" x2="225" y2="26" stroke="#f43f5e" stroke-width="2.4" marker-end="url(#arr-red)"/>
        <text x="280" y="18" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="700">U_R = R·I</text>
        <!-- Amperemetre / Dipole 2 a droite -->
        <rect x="457" y="92" width="26" height="52" rx="4" fill="var(--bg-card)" stroke="#38bdf8" stroke-width="2"/>
        <text x="470" y="122" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">R₂</text>
        <line x1="500" y1="145" x2="500" y2="90" stroke="#f43f5e" stroke-width="2.2" marker-end="url(#arr-red)"/>
        <text x="512" y="122" fill="#f43f5e" font-size="12" font-weight="700">U₂</text>
        <!-- Loi des mailles -->
        <rect x="175" y="112" width="210" height="44" rx="10" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="280" y="139" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Maille : E − U_R − U₂ = 0</text>
      `)
    },

    // 6. 1ère — Mole & tableau d'avancement
    "avancement": {
      title: { fr: "Bilan de matière et réactif limitant (avancement $x$)", en: "Stoichiometry & Reaction Progress $x$" },
      caption: { fr: "L'avancement $x$ croît de $0$ à $x_{\\max}$ jusqu'à épuisement total du réactif limitant.", en: "Progress $x$ increases from $0$ to $x_{\\max}$ until the limiting reactant is exhausted." },
      svg: svgWrap(`
        <!-- Axes -->
        <line x1="65" y1="185" x2="495" y2="185" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="65" y1="185" x2="65" y2="30" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="505" y="189" fill="currentColor" font-size="12" font-weight="700">x (mol)</text>
        <text x="35" y="34" fill="currentColor" font-size="12" font-weight="700">n (mol)</text>
        <!-- Reactif limitant A -->
        <line x1="65" y1="65" x2="365" y2="185" stroke="#f43f5e" stroke-width="2.8"/>
        <text x="150" y="88" fill="#f43f5e" font-size="12" font-weight="700">n(A) = n₀(A) − a·x (limitant)</text>
        <!-- Reactif en exces B -->
        <line x1="65" y1="45" x2="365" y2="115" stroke="#f59e0b" stroke-width="2.4"/>
        <text x="200" y="54" fill="#f59e0b" font-size="12" font-weight="700">n(B) (en excès)</text>
        <!-- Produit C -->
        <line x1="65" y1="185" x2="365" y2="75" stroke="#22c55e" stroke-width="2.8"/>
        <text x="374" y="78" fill="#22c55e" font-size="12" font-weight="700">n(C) = c·x (produit)</text>
        <!-- Ligne xmax -->
        <line x1="365" y1="40" x2="365" y2="185" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="365" cy="185" r="5" fill="#38bdf8"/>
        <text x="365" y="206" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">x_max (état final)</text>
      `)
    },

    // 7. 1ère — Titrage colorimétrique & Redox
    "titrage": {
      title: { fr: "Montage expérimental d'un titrage direct", en: "Direct Titration Experimental Setup" },
      caption: { fr: "À l'équivalence ($V = V_E$), les réactifs titré et titrant ont été introduits dans les proportions stœchiométriques.", en: "At the equivalence point ($V = V_E$), titrant and analyte meet in exact stoichiometric ratio." },
      svg: svgWrap(`
        <!-- Potence -->
        <line x1="110" y1="22" x2="110" y2="205" stroke="var(--text-muted)" stroke-width="4"/>
        <line x1="78" y1="205" x2="260" y2="205" stroke="var(--text-muted)" stroke-width="5"/>
        <line x1="110" y1="55" x2="178" y2="55" stroke="var(--text-muted)" stroke-width="3"/>
        <!-- Burette graduee -->
        <rect x="172" y="28" width="16" height="82" fill="rgba(56,189,248,0.22)" stroke="currentColor" stroke-width="1.8"/>
        <rect x="173" y="50" width="14" height="59" fill="rgba(56,189,248,0.55)"/>
        <polygon points="172,110 188,110 180,126" fill="rgba(56,189,248,0.55)" stroke="currentColor" stroke-width="1.5"/>
        <line x1="165" y1="114" x2="195" y2="114" stroke="#f59e0b" stroke-width="3"/>
        <!-- Goutte -->
        <circle cx="180" cy="134" r="2.8" fill="#38bdf8"/>
        <!-- Becher -->
        <rect x="148" y="142" width="64" height="52" rx="4" fill="rgba(244,63,94,0.12)" stroke="currentColor" stroke-width="2"/>
        <rect x="150" y="164" width="60" height="28" rx="3" fill="rgba(244,63,94,0.35)"/>
        <rect x="168" y="186" width="24" height="4" rx="2" fill="#ffffff"/>
        <!-- Agitateur -->
        <rect x="136" y="194" width="88" height="11" rx="3" fill="rgba(148,163,184,0.35)" stroke="currentColor" stroke-width="1.4"/>
        <!-- Annotations -->
        <text x="215" y="48" fill="#38bdf8" font-size="12.5" font-weight="700">Burette graduée : réactif titrant</text>
        <text x="215" y="65" fill="var(--text-secondary)" font-size="11.5">(concentration C₂ connue, volume V_E)</text>
        <text x="225" y="165" fill="#f43f5e" font-size="12.5" font-weight="700">Bécher : réactif titré</text>
        <text x="225" y="182" fill="var(--text-secondary)" font-size="11.5">(volume V₁ connu, C₁ inconnue)</text>
        <rect x="330" y="92" width="205" height="54" rx="10" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="1.6"/>
        <text x="432" y="114" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Relation à l'équivalence</text>
        <text x="432" y="134" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">(C₁ · V₁) / a = (C₂ · V_E) / b</text>
      `)
    },

    // 8. 1ère — Conservation de l'énergie mécanique
    "energie-meca": {
      title: { fr: "Échange $E_c \\leftrightarrow E_{pp}$ et conservation de $E_m$", en: "Kinetic / Potential Energy Exchange ($E_m = \\text{const}$)" },
      caption: { fr: "Sans frottements, l'énergie mécanique $E_m = E_c + E_{pp}$ reste constante : l'énergie potentielle se convertit en énergie cinétique.", en: "Without friction, mechanical energy $E_m = E_c + E_{pp}$ is conserved." },
      svg: svgWrap(`
        <!-- Courbe piste -->
        <path d="M 45 55 Q 115 190 250 185 Q 370 182 465 72" fill="none" stroke="currentColor" stroke-width="2.6"/>
        <!-- Bille A (sommet) -->
        <circle cx="62" cy="80" r="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
        <text x="80" y="74" fill="#38bdf8" font-size="12" font-weight="700">A : z = h, v = 0</text>
        <text x="80" y="90" fill="var(--text-secondary)" font-size="11">E_pp max · E_c = 0</text>
        <!-- Bille B (creux) -->
        <circle cx="245" cy="175" r="10" fill="#22c55e" stroke="#fff" stroke-width="2"/>
        <line x1="258" y1="175" x2="318" y2="175" stroke="#22c55e" stroke-width="2.4" marker-end="url(#arr-green)"/>
        <text x="245" y="206" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">B : z = 0, v_B = √(2gh)</text>
        <!-- Hauteur h -->
        <line x1="42" y1="80" x2="42" y2="185" stroke="#f59e0b" stroke-width="2" marker-start="url(#arr-warn)" marker-end="url(#arr-warn)"/>
        <text x="26" y="136" fill="#f59e0b" font-size="13" font-weight="800">h</text>
        <!-- Ligne Em constante -->
        <rect x="330" y="26" width="205" height="62" rx="10" fill="rgba(59,130,246,0.14)" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="432" y="48" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">Conservation : ΔE_m = 0</text>
        <text x="432" y="67" text-anchor="middle" fill="currentColor" font-size="12">½ m v² + m g z = cte</text>
        <text x="432" y="82" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">(si forces non conservatives W = 0)</text>
      `)
    },

    // 9. 1ère — Onde mécanique périodique
    "onde-periodique": {
      title: { fr: "Onde sinusoïdale : longueur d'onde $\\lambda$ et amplitude $A$", en: "Sinusoidal Wave: Wavelength $\\lambda$ & Amplitude $A$" },
      caption: { fr: "La longueur d'onde $\\lambda$ est la période spatiale (distance entre deux crêtes) ; elle vérifie $\\lambda = v \\cdot T = \\frac{v}{f}$.", en: "Wavelength $\\lambda$ is the spatial period: $\\lambda = vT = v/f$." },
      svg: svgWrap(`
        <!-- Axes -->
        <line x1="42" y1="125" x2="525" y2="125" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="58" y1="205" x2="58" y2="30" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="532" y="129" fill="currentColor" font-size="12" font-weight="700">x</text>
        <text x="42" y="34" fill="currentColor" font-size="12" font-weight="700">y</text>
        <!-- Sinusoide (periode = 180px) -->
        <path d="M 58 125 C 88 55, 118 55, 148 125 C 178 195, 208 195, 238 125 C 268 55, 298 55, 328 125 C 358 195, 388 195, 418 125 C 448 55, 478 55, 508 125" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <!-- Lambda entre deux cretes -->
        <line x1="103" y1="54" x2="283" y2="54" stroke="#f59e0b" stroke-width="2.2" marker-start="url(#arr-warn)" marker-end="url(#arr-warn)"/>
        <line x1="103" y1="54" x2="103" y2="73" stroke="#f59e0b" stroke-dasharray="3 3"/>
        <line x1="283" y1="54" x2="283" y2="73" stroke="#f59e0b" stroke-dasharray="3 3"/>
        <text x="193" y="44" text-anchor="middle" fill="#f59e0b" font-size="13.5" font-weight="800">λ = v · T</text>
        <!-- Amplitude A -->
        <line x1="463" y1="125" x2="463" y2="74" stroke="#22c55e" stroke-width="2.2" marker-end="url(#arr-green)"/>
        <text x="476" y="102" fill="#22c55e" font-size="13" font-weight="800">A</text>
        <text x="290" y="212" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">Photographie de l'onde à un instant t fixé (période spatiale λ)</text>
      `)
    },

    // 10. 1ère — Lentille mince convergente
    "lentille": {
      title: { fr: "Construction d'image réelle par une lentille mince convergente", en: "Ray Diagram for a Converging Thin Lens" },
      caption: { fr: "Les 3 rayons particuliers (parallèle → $F'$, passant par $O$ non dévié, passant par $F$ → parallèle) convergent en $B'$.", en: "The three principal rays intersect cleanly at the real inverted image $B'$." },
      svg: svgWrap(`
        <!-- Axe optique -->
        <line x1="30" y1="120" x2="530" y2="120" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr-txt)"/>
        <!-- Lentille -->
        <line x1="275" y1="30" x2="275" y2="210" stroke="#38bdf8" stroke-width="3" marker-start="url(#arr-acc)" marker-end="url(#arr-acc)"/>
        <text x="282" y="135" fill="currentColor" font-size="12" font-weight="700">O</text>
        <!-- Foyers F et F' (f' = 85px) -->
        <circle cx="190" cy="120" r="3.5" fill="#f59e0b"/><text x="186" y="138" fill="#f59e0b" font-size="12" font-weight="700">F</text>
        <circle cx="360" cy="120" r="3.5" fill="#f59e0b"/><text x="355" y="138" fill="#f59e0b" font-size="12" font-weight="700">F'</text>
        <!-- Objet AB (x=105, y=120->65) -->
        <line x1="105" y1="120" x2="105" y2="65" stroke="#22c55e" stroke-width="3" marker-end="url(#arr-green)"/>
        <text x="94" y="136" fill="#22c55e" font-size="12" font-weight="700">A</text>
        <text x="94" y="64" fill="#22c55e" font-size="12" font-weight="700">B</text>
        <!-- Image A'B' (x=445, y=120->175, puisque OA = -2f' -> OA' = +2f') -->
        <line x1="445" y1="120" x2="445" y2="175" stroke="#f43f5e" stroke-width="3" marker-end="url(#arr-red)"/>
        <text x="441" y="112" fill="#f43f5e" font-size="12" font-weight="700">A'</text>
        <text x="454" y="182" fill="#f43f5e" font-size="12" font-weight="700">B'</text>
        <!-- 3 rayons -->
        <polyline points="105,65 275,65 445,175" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
        <line x1="105" y1="65" x2="445" y2="175" stroke="#38bdf8" stroke-width="1.8"/>
        <polyline points="105,65 275,175 445,175" fill="none" stroke="#a855f7" stroke-width="1.6" stroke-dasharray="5 3"/>
      `)
    },

    // 11. Terminale — Diagramme de prédominance Acide/Base
    "predominance": {
      title: { fr: "Diagramme de prédominance d'un couple acide-base $\\text{AH}/\\text{A}^-$", en: "Acid-Base Predominance Diagram" },
      caption: { fr: "Pour $\\text{pH} < \\text{p}K_A$, l'acide $\\text{AH}$ prédomine ; pour $\\text{pH} > \\text{p}K_A$, la base conjuguée $\\text{A}^-$ prédomine.", en: "Acid $\\text{AH}$ predominates for $\\text{pH} < \\text{p}K_A$; conjugate base $\\text{A}^-$ predominates for $\\text{pH} > \\text{p}K_A$." },
      svg: svgWrap(`
        <!-- Zones -->
        <rect x="45" y="72" width="235" height="62" rx="8" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="1.6"/>
        <rect x="280" y="72" width="235" height="62" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
        <!-- Axe pH -->
        <line x1="35" y1="158" x2="528" y2="158" stroke="currentColor" stroke-width="2.4" marker-end="url(#arr-txt)"/>
        <text x="532" y="162" fill="currentColor" font-size="13" font-weight="800">pH</text>
        <text x="48" y="178" fill="var(--text-secondary)" font-size="11.5">0</text>
        <text x="504" y="178" fill="var(--text-secondary)" font-size="11.5">14</text>
        <!-- Marqueur pKA -->
        <line x1="280" y1="54" x2="280" y2="168" stroke="#f59e0b" stroke-width="2.6"/>
        <text x="280" y="45" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">[AH] = [A⁻]</text>
        <text x="280" y="186" text-anchor="middle" fill="#f59e0b" font-size="13.5" font-weight="800">pH = pK_A</text>
        <!-- Labels zones -->
        <text x="162" y="98" text-anchor="middle" fill="#f43f5e" font-size="14" font-weight="800">Acide AH prédomine</text>
        <text x="162" y="118" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">[AH] &gt; [A⁻]</text>
        <text x="398" y="98" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">Base A⁻ prédomine</text>
        <text x="398" y="118" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">[A⁻] &gt; [AH]</text>
      `, 210)
    },

    // 12. Terminale — Cinétique chimique & t1/2
    "cinetique": {
      title: { fr: "Évolution de l'avancement $x(t)$ et temps de demi-réaction $t_{1/2}$", en: "Kinetic Curve $x(t)$ & Half-Life $t_{1/2}$" },
      caption: { fr: "La vitesse volumique est proportionnelle au coefficient directeur de la tangente ; $t_{1/2}$ vérifie $x(t_{1/2}) = x_f / 2$.", en: "Reaction rate tracks the tangent slope; $t_{1/2}$ is reached when $x = x_f / 2$." },
      svg: svgWrap(`
        <line x1="62" y1="188" x2="510" y2="188" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="62" y1="188" x2="62" y2="26" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="518" y="192" fill="currentColor" font-size="12" font-weight="700">t</text>
        <text x="42" y="32" fill="currentColor" font-size="12" font-weight="700">x(t)</text>
        <!-- Asymptote xf -->
        <line x1="62" y1="54" x2="490" y2="54" stroke="#22c55e" stroke-width="1.6" stroke-dasharray="5 4"/>
        <text x="46" y="58" text-anchor="end" fill="#22c55e" font-size="12" font-weight="700">x_f</text>
        <!-- Courbe exponentielle x(t) = xf(1 - e^-kt) -->
        <path d="M 62 188 C 96 115, 165 62, 485 55" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <!-- Tangente initiale -->
        <line x1="62" y1="188" x2="152" y2="54" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="160" y="45" fill="#f59e0b" font-size="11.5" font-weight="700">Tangente à t = 0 (v max)</text>
        <!-- xf/2 et t1/2 -->
        <line x1="62" y1="121" x2="132" y2="121" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4 4"/>
        <line x1="132" y1="121" x2="132" y2="188" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4 4"/>
        <circle cx="132" cy="121" r="4.5" fill="#f43f5e"/>
        <text x="52" y="125" text-anchor="end" fill="#f43f5e" font-size="11.5" font-weight="700">x_f / 2</text>
        <text x="132" y="208" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="800">t₁/₂</text>
      `)
    },

    // 13. Terminale — Tir parabolique (Lois de Newton)
    "parabole": {
      title: { fr: "Mouvement parabolique dans un champ de pesanteur uniforme $\\vec{g}$", en: "Projectile Motion in a Uniform Gravitational Field" },
      caption: { fr: "La 2ème loi de Newton donne $\\vec{a} = \\vec{g}$ : mouvement uniforme selon $Ox$ et uniformément accéléré selon $Oz$.", en: "Newton's 2nd law yields $\\vec{a} = \\vec{g}$, producing a parabolic trajectory." },
      svg: svgWrap(`
        <line x1="55" y1="188" x2="515" y2="188" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="55" y1="188" x2="55" y2="26" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="522" y="192" fill="currentColor" font-size="12" font-weight="700">x</text>
        <text x="40" y="34" fill="currentColor" font-size="12" font-weight="700">z</text>
        <!-- Parabole -->
        <path d="M 55 188 Q 260 -15 465 188" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <!-- Vecteur v0 -->
        <line x1="55" y1="188" x2="128" y2="118" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#arr-warn)"/>
        <text x="108" y="112" fill="#f59e0b" font-size="13" font-weight="800">v₀</text>
        <path d="M 92 188 A 37 37 0 0 0 82 162" fill="none" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="102" y="176" fill="#f59e0b" font-size="12" font-weight="700">α</text>
        <!-- Sommet S -->
        <circle cx="260" cy="87" r="5" fill="#22c55e"/>
        <line x1="260" y1="87" x2="318" y2="87" stroke="#22c55e" stroke-width="2.2" marker-end="url(#arr-green)"/>
        <text x="260" y="72" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Sommet S (v_z = 0)</text>
        <!-- Champ g -->
        <line x1="445" y1="54" x2="445" y2="108" stroke="#f43f5e" stroke-width="2.6" marker-end="url(#arr-red)"/>
        <text x="458" y="86" fill="#f43f5e" font-size="13" font-weight="800">g (a = g)</text>
        <!-- Portee -->
        <circle cx="465" cy="188" r="4.5" fill="#38bdf8"/>
        <text x="465" y="208" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Portée x_P</text>
      `)
    },

    // 14. Terminale — Circuit RC & courbe de charge
    "rc-charge": {
      title: { fr: "Circuit RC série et courbe de charge $u_C(t) = E(1 - e^{-t/\\tau})$", en: "Series RC Circuit & Capacitor Charging Curve" },
      caption: { fr: "La tangente à l'origine coupe l'asymptote $u_C = E$ à l'instant $t = \\tau = RC$ (où $u_C(\\tau) \\approx 0{,}63 E$).", en: "The initial tangent meets the asymptote $E$ at $t = \\tau = RC$ ($u_C(\\tau) \\approx 0.63E$)." },
      svg: svgWrap(`
        <!-- Circuit RC a gauche -->
        <rect x="38" y="55" width="165" height="115" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="38" cy="112" r="18" fill="var(--bg-input)" stroke="#22c55e" stroke-width="2"/>
        <text x="38" y="117" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="800">E</text>
        <rect x="92" y="45" width="56" height="20" rx="3" fill="var(--bg-card)" stroke="#f59e0b" stroke-width="2"/>
        <text x="120" y="59" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="800">R</text>
        <!-- Condensateur a droite -->
        <rect x="190" y="96" width="26" height="32" fill="var(--bg-input)"/>
        <line x1="186" y1="104" x2="220" y2="104" stroke="#38bdf8" stroke-width="3"/>
        <line x1="186" y1="118" x2="220" y2="118" stroke="#38bdf8" stroke-width="3"/>
        <text x="232" y="116" fill="#38bdf8" font-size="12.5" font-weight="800">C</text>
        <text x="120" y="196" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">τ = R · C</text>
        <!-- Graphe a droite -->
        <line x1="278" y1="182" x2="532" y2="182" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="278" y1="182" x2="278" y2="32" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="536" y="186" fill="currentColor" font-size="11.5" font-weight="700">t</text>
        <text x="262" y="36" fill="currentColor" font-size="11.5" font-weight="700">u_C</text>
        <line x1="278" y1="58" x2="515" y2="58" stroke="#22c55e" stroke-dasharray="5 4" stroke-width="1.6"/>
        <text x="268" y="62" text-anchor="end" fill="#22c55e" font-size="12" font-weight="700">E</text>
        <path d="M 278 182 C 306 105, 360 63, 515 59" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
        <line x1="278" y1="182" x2="345" y2="58" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="345" y1="58" x2="345" y2="182" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="3 3"/>
        <text x="345" y="200" text-anchor="middle" fill="#f59e0b" font-size="12.5" font-weight="800">τ</text>
        <circle cx="345" cy="104" r="4" fill="#f43f5e"/>
        <text x="415" y="108" fill="#f43f5e" font-size="11" font-weight="700">0,63 E à t = τ</text>
      `)
    },

    // 15. Terminale — 1er principe Thermo
    "thermo-1er": {
      title: { fr: "Bilan énergétique d'un système thermodynamique fermé", en: "First Law Energy Balance of a Closed System" },
      caption: { fr: "Convention égoïste : $W > 0$ et $Q > 0$ lorsqu'ils sont **reçus** par le système, et $\\Delta U = W + Q$.", en: "Sign convention: work $W$ and heat $Q$ received by the system are positive, $\\Delta U = W + Q$." },
      svg: svgWrap(`
        <!-- Systeme central -->
        <rect x="175" y="55" width="210" height="120" rx="18" fill="rgba(59,130,246,0.18)" stroke="#38bdf8" stroke-width="2.6"/>
        <text x="280" y="106" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">Système fermé</text>
        <text x="280" y="130" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">ΔU = W + Q</text>
        <text x="280" y="152" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Énergie interne U (fonction d'état)</text>
        <!-- Fleche W recu -->
        <line x1="45" y1="115" x2="165" y2="115" stroke="#22c55e" stroke-width="3" marker-end="url(#arr-green)"/>
        <text x="102" y="96" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">Travail W &gt; 0</text>
        <text x="102" y="136" text-anchor="middle" fill="var(--text-secondary)" font-size="11">(reçu par le système)</text>
        <!-- Fleche Q recu -->
        <line x1="515" y1="115" x2="395" y2="115" stroke="#f59e0b" stroke-width="3" marker-end="url(#arr-warn)"/>
        <text x="458" y="96" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">Chaleur Q &gt; 0</text>
        <text x="458" y="136" text-anchor="middle" fill="var(--text-secondary)" font-size="11">(transfert thermique)</text>
      `, 210)
    },

    // 16. Terminale — Diffraction par une fente
    "diffraction": {
      title: { fr: "Diffraction d'un faisceau laser par une fente de largeur $a$", en: "Single-Slit Laser Diffraction Pattern" },
      caption: { fr: "Demi-angle de diffraction $\\theta = \\frac{\\lambda}{a}$ et largeur de la tache centrale $L = \\frac{2\\lambda D}{a}$.", en: "Half-angle $\\theta = \\lambda/a$ and central fringe width $L = 2\\lambda D / a$." },
      svg: svgWrap(`
        <!-- Laser -->
        <rect x="28" y="98" width="66" height="32" rx="5" fill="rgba(244,63,94,0.22)" stroke="#f43f5e" stroke-width="2"/>
        <text x="61" y="119" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">LASER</text>
        <line x1="94" y1="114" x2="178" y2="114" stroke="#f43f5e" stroke-width="3"/>
        <!-- Fente -->
        <line x1="178" y1="45" x2="178" y2="104" stroke="currentColor" stroke-width="4"/>
        <line x1="178" y1="124" x2="178" y2="185" stroke="currentColor" stroke-width="4"/>
        <text x="165" y="118" text-anchor="end" fill="#f59e0b" font-size="12.5" font-weight="800">a</text>
        <!-- Faisceau diffracte -->
        <polygon points="178,114 455,64 455,164" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="1.8"/>
        <line x1="178" y1="114" x2="455" y2="114" stroke="var(--text-muted)" stroke-dasharray="5 4"/>
        <text x="275" y="106" fill="#f59e0b" font-size="12.5" font-weight="800">θ = λ / a</text>
        <!-- Ecran + taches -->
        <line x1="455" y1="28" x2="455" y2="202" stroke="currentColor" stroke-width="3"/>
        <rect x="458" y="64" width="12" height="100" rx="5" fill="#f43f5e"/>
        <rect x="458" y="34" width="9" height="22" rx="4" fill="rgba(244,63,94,0.6)"/>
        <rect x="458" y="172" width="9" height="22" rx="4" fill="rgba(244,63,94,0.6)"/>
        <line x1="485" y1="64" x2="485" y2="164" stroke="#38bdf8" stroke-width="2" marker-start="url(#arr-acc)" marker-end="url(#arr-acc)"/>
        <text x="498" y="118" fill="#38bdf8" font-size="12.5" font-weight="800">L = 2λD/a</text>
        <!-- Distance D -->
        <line x1="178" y1="205" x2="455" y2="205" stroke="currentColor" stroke-width="1.6" marker-start="url(#arr-txt)" marker-end="url(#arr-txt)"/>
        <text x="316" y="221" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Distance D (fente → écran)</text>
      `)
    },

    // 17. MPSI — Oscillateur amorti & régimes RLC
    "oscillateur-rlc": {
      title: { fr: "Régimes transitoires d'un oscillateur amorti selon le facteur de qualité $Q$", en: "Damped Oscillator Regimes by Quality Factor $Q$" },
      caption: { fr: "Pseudo-périodique ($Q > 1/2$), critique ($Q = 1/2$, retour le plus rapide sans oscillation) et apériodique ($Q < 1/2$).", en: "Underdamped ($Q>1/2$), critically damped ($Q=1/2$), and overdamped ($Q<1/2$)." },
      svg: svgWrap(`
        <line x1="55" y1="130" x2="520" y2="130" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="55" y1="205" x2="55" y2="26" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="526" y="134" fill="currentColor" font-size="12" font-weight="700">t</text>
        <text x="40" y="34" fill="currentColor" font-size="12" font-weight="700">x(t)</text>
        <!-- Pseudo-periodique (Q > 1/2) -->
        <path d="M 55 48 C 95 48, 108 190, 152 184 C 192 180, 204 86, 248 92 C 292 98, 306 154, 355 150 C 402 146, 425 118, 505 130" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
        <!-- Critique (Q = 1/2) -->
        <path d="M 55 48 C 115 52, 140 124, 235 130 L 505 130" fill="none" stroke="#22c55e" stroke-width="2.4"/>
        <!-- Aperiodique (Q < 1/2) -->
        <path d="M 55 48 C 155 58, 250 112, 505 128" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="6 4"/>
        <!-- Legende -->
        <rect x="332" y="24" width="202" height="72" rx="10" fill="var(--bg-card)" stroke="var(--border-strong)"/>
        <line x1="346" y1="42" x2="370" y2="42" stroke="#38bdf8" stroke-width="2.8"/>
        <text x="378" y="46" fill="#38bdf8" font-size="11.5" font-weight="700">Pseudo-périodique (Q &gt; ½)</text>
        <line x1="346" y1="62" x2="370" y2="62" stroke="#22c55e" stroke-width="2.4"/>
        <text x="378" y="66" fill="#22c55e" font-size="11.5" font-weight="700">Critique (Q = ½)</text>
        <line x1="346" y1="82" x2="370" y2="82" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="378" y="86" fill="#f59e0b" font-size="11.5" font-weight="700">Apériodique (Q &lt; ½)</text>
      `)
    },

    // 18. MPSI — Force centrale & Lois de Kepler
    "kepler": {
      title: { fr: "Mouvement à force centrale : orbite elliptique et loi des aires", en: "Central Force Motion: Elliptical Orbit & Area Law" },
      caption: { fr: "Le moment cinétique $\\vec{L}_O$ est conservé : le rayon vecteur balaie des aires égales en des temps égaux ($\\mathcal{A}_1 = \\mathcal{A}_2$).", en: "Angular momentum $\\vec{L}_O$ is conserved, so equal areas are swept in equal times." },
      svg: svgWrap(`
        <!-- Ellipse -->
        <ellipse cx="280" cy="118" rx="185" ry="86" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
        <!-- Foyer O (astre) -->
        <circle cx="178" cy="118" r="12" fill="#f59e0b"/>
        <text x="178" y="148" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">Astre O</text>
        <!-- Aire 1 (perihelie) -->
        <path d="M 178 118 L 106 82 A 185 86 0 0 0 106 154 Z" fill="rgba(34,197,94,0.28)" stroke="#22c55e" stroke-width="1.4"/>
        <text x="128" y="122" fill="#22c55e" font-size="11.5" font-weight="800">A₁</text>
        <!-- Aire 2 (aphelie) -->
        <path d="M 178 118 L 456 96 A 185 86 0 0 1 456 140 Z" fill="rgba(34,197,94,0.28)" stroke="#22c55e" stroke-width="1.4"/>
        <text x="382" y="122" fill="#22c55e" font-size="11.5" font-weight="800">A₂ = A₁</text>
        <!-- Planete M + Force centrale -->
        <circle cx="335" cy="36" r="7" fill="#38bdf8" stroke="#fff" stroke-width="1.8"/>
        <line x1="335" y1="36" x2="255" y2="78" stroke="#f43f5e" stroke-width="2.4" marker-end="url(#arr-red)"/>
        <text x="276" y="54" fill="#f43f5e" font-size="12" font-weight="800">F centrale</text>
        <line x1="335" y1="36" x2="262" y2="28" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#arr-acc)"/>
        <text x="292" y="23" fill="#38bdf8" font-size="12" font-weight="700">v</text>
        <text x="280" y="220" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">L_O = cte ⇒ trajectoire plane &amp; constante des aires C = r² θ̇</text>
      `)
    },

    // 19. MPSI — Machine thermique (Carnot)
    "carnot": {
      title: { fr: "Schéma de principe d'un moteur thermique ditherme (Carnot)", en: "Carnot Heat Engine Schematic" },
      caption: { fr: "Un moteur prélève $Q_C > 0$ à la source chaude $T_C$, fournit $W < 0$ et cède $Q_F < 0$ à la source froide $T_F$ : $\\eta_{\\max} = 1 - T_F/T_C$.", en: "Max Carnot efficiency is $\\eta_{\\max} = 1 - T_F / T_C$ (temperatures in Kelvin)." },
      svg: svgWrap(`
        <!-- Source chaude -->
        <rect x="35" y="75" width="128" height="80" rx="12" fill="rgba(244,63,94,0.2)" stroke="#f43f5e" stroke-width="2.2"/>
        <text x="99" y="108" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="800">Source chaude</text>
        <text x="99" y="130" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">T_C (K)</text>
        <!-- Moteur -->
        <circle cx="280" cy="115" r="46" fill="rgba(59,130,246,0.2)" stroke="#38bdf8" stroke-width="2.6"/>
        <text x="280" y="112" text-anchor="middle" fill="#38bdf8" font-size="13.5" font-weight="800">Moteur</text>
        <text x="280" y="130" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Cycle ΔU = 0</text>
        <!-- Source froide -->
        <rect x="397" y="75" width="128" height="80" rx="12" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="461" y="108" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">Source froide</text>
        <text x="461" y="130" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">T_F &lt; T_C</text>
        <!-- Flux -->
        <line x1="163" y1="115" x2="226" y2="115" stroke="#f43f5e" stroke-width="2.8" marker-end="url(#arr-red)"/>
        <text x="195" y="102" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">Q_C &gt; 0</text>
        <line x1="326" y1="115" x2="389" y2="115" stroke="#38bdf8" stroke-width="2.8" marker-end="url(#arr-acc)"/>
        <text x="358" y="102" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Q_F &lt; 0</text>
        <!-- Travail fourni -->
        <line x1="280" y1="161" x2="280" y2="206" stroke="#22c55e" stroke-width="3" marker-end="url(#arr-green)"/>
        <text x="348" y="198" fill="#22c55e" font-size="13" font-weight="800">Travail utile (−W &gt; 0)</text>
        <text x="280" y="34" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">η = −W / Q_C ≤ η_Carnot = 1 − T_F / T_C</text>
      `)
    },

    // 20. PCSI — Lunette astronomique afocale
    "lunette": {
      title: { fr: "Lunette astronomique afocale ($F'_1 = F_2$)", en: "Afocal Astronomical Telescope ($F'_1 = F_2$)" },
      caption: { fr: "Un faisceau parallèle incident d'angle $\\theta$ ressort parallèle sous l'angle $\\theta'$ avec le grossissement $G = f'_1 / f'_2$.", en: "Parallel incoming rays at angle $\\theta$ exit parallel at $\\theta'$, with angular magnification $G = f'_1 / f'_2$." },
      svg: svgWrap(`
        <line x1="25" y1="120" x2="535" y2="120" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr-txt)"/>
        <!-- Objectif L1 -->
        <line x1="150" y1="30" x2="150" y2="210" stroke="#38bdf8" stroke-width="3" marker-start="url(#arr-acc)" marker-end="url(#arr-acc)"/>
        <text x="150" y="22" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Objectif L₁ (f'₁)</text>
        <!-- Oculaire L2 -->
        <line x1="410" y1="45" x2="410" y2="195" stroke="#22c55e" stroke-width="3" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
        <text x="410" y="36" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="800">Oculaire L₂ (f'₂)</text>
        <!-- Foyer commun F'1 = F2 -->
        <circle cx="330" cy="120" r="4.5" fill="#f59e0b"/>
        <text x="330" y="106" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">F'₁ = F₂</text>
        <!-- Rayons -->
        <polyline points="35,70 150,95 330,152 410,177 525,112" fill="none" stroke="#f59e0b" stroke-width="2"/>
        <polyline points="35,95 150,120 330,152 410,138 525,73" fill="none" stroke="#f43f5e" stroke-width="2"/>
        <text x="72" y="112" fill="#f43f5e" font-size="12" font-weight="700">θ</text>
        <text x="466" y="138" fill="#f43f5e" font-size="12" font-weight="700">θ' = G·θ</text>
        <text x="280" y="216" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">Encombrement O₁O₂ = f'₁ + f'₂ · Grossissement G = f'₁ / f'₂</text>
      `)
    },

    // 21. PCSI — Équilibre chimique Qr vs K°
    "equilibre-chim": {
      title: { fr: "Critère d'évolution spontanée : quotient $Q_r$ vs constante $K^\\circ(T)$", en: "Spontaneous Evolution Criterion: $Q_r$ vs $K^\\circ(T)$" },
      caption: { fr: "Le système évolue spontanément vers l'état d'équilibre où $Q_{r,\\text{éq}} = K^\\circ(T)$ (sens direct si $Q_r < K^\\circ$, inverse si $Q_r > K^\\circ$).", en: "Forward reaction proceeds if $Q_r < K^\\circ$; reverse proceeds if $Q_r > K^\\circ$." },
      svg: svgWrap(`
        <line x1="42" y1="125" x2="520" y2="125" stroke="currentColor" stroke-width="2.4" marker-end="url(#arr-txt)"/>
        <text x="526" y="129" fill="currentColor" font-size="13" font-weight="800">Q_r</text>
        <!-- Equilibre K° -->
        <line x1="280" y1="50" x2="280" y2="165" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="280" cy="125" r="7" fill="#f59e0b"/>
        <text x="280" y="40" text-anchor="middle" fill="#f59e0b" font-size="13.5" font-weight="800">Équilibre : Q_r = K°(T)</text>
        <!-- Fleche sens direct -->
        <line x1="85" y1="95" x2="245" y2="95" stroke="#22c55e" stroke-width="3.2" marker-end="url(#arr-green)"/>
        <text x="165" y="82" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">Sens direct (1) →</text>
        <text x="165" y="155" text-anchor="middle" fill="var(--text-secondary)" font-size="12">Q_r &lt; K° (Δ_r G &lt; 0)</text>
        <!-- Fleche sens inverse -->
        <line x1="475" y1="95" x2="315" y2="95" stroke="#f43f5e" stroke-width="3.2" marker-end="url(#arr-red)"/>
        <text x="395" y="82" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="800">← Sens inverse (2)</text>
        <text x="395" y="155" text-anchor="middle" fill="var(--text-secondary)" font-size="12">Q_r &gt; K° (Δ_r G &gt; 0)</text>
      `, 195)
    },

    // 22. PCSI — Statique des fluides & Archimède
    "archimede": {
      title: { fr: "Statique des fluides ($P(z)$) et poussée d'Archimède $\\vec{\\Pi}_A$", en: "Hydrostatic Pressure & Buoyancy Force" },
      caption: { fr: "Dans un fluide incompressible au repos, la pression augmente linéairement avec la profondeur : $P(h) = P_0 + \\rho g h$.", en: "Hydrostatic pressure grows with depth: $P(h) = P_0 + \\rho g h$." },
      svg: svgWrap(`
        <!-- Cuve fluide -->
        <rect x="70" y="55" width="230" height="150" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="70" y1="68" x2="300" y2="68" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="185" y="45" text-anchor="middle" fill="var(--text-secondary)" font-size="12" font-weight="700">Surface libre · Pression P₀</text>
        <!-- Objet immerge -->
        <rect x="148" y="106" width="74" height="52" rx="6" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="2.2"/>
        <circle cx="185" cy="132" r="3.5" fill="currentColor"/>
        <!-- Poussee Archimede -->
        <line x1="185" y1="132" x2="185" y2="78" stroke="#22c55e" stroke-width="2.8" marker-end="url(#arr-green)"/>
        <text x="200" y="92" fill="#22c55e" font-size="12.5" font-weight="800">Π_A = ρ_f V g</text>
        <!-- Poids -->
        <line x1="185" y1="132" x2="185" y2="190" stroke="#f43f5e" stroke-width="2.8" marker-end="url(#arr-red)"/>
        <text x="200" y="186" fill="#f43f5e" font-size="12.5" font-weight="800">P = m g</text>
        <!-- Axe profondeur h -->
        <line x1="44" y1="68" x2="44" y2="192" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="30" y="136" fill="currentColor" font-size="12.5" font-weight="700">h</text>
        <!-- Formule a droite -->
        <rect x="332" y="74" width="205" height="106" rx="12" fill="var(--bg-card)" stroke="var(--border-strong)"/>
        <text x="434" y="100" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">Loi fondamentale</text>
        <text x="434" y="124" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">dP / dz = −ρ g</text>
        <text x="434" y="148" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="700">P(h) = P₀ + ρ g h</text>
        <text x="434" y="168" text-anchor="middle" fill="var(--text-secondary)" font-size="11">(+1 bar ≈ +10 m d'eau)</text>
      `)
    },

    // 23. MP / PC — Onde électromagnétique plane progressive
    "onde-em": {
      title: { fr: "Structure d'une onde électromagnétique plane progressive (OPPM)", en: "Plane Electromagnetic Wave Trihedron $(\\vec{E}, \\vec{B}, \\vec{k})$" },
      caption: { fr: "Dans le vide, $(\\vec{E}, \\vec{B}, \\vec{u}_k)$ forme un trièdre direct, les champs sont en phase et $B = E / c$.", en: "In vacuum, $(\\vec{E}, \\vec{B}, \\vec{u}_k)$ is right-handed, in phase, with $B = E/c$." },
      svg: svgWrap(`
        <!-- Axe propagation Oz -->
        <line x1="65" y1="125" x2="515" y2="125" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="524" y="129" fill="currentColor" font-size="12.5" font-weight="800">z (k)</text>
        <!-- Axe E (vertical) -->
        <line x1="65" y1="195" x2="65" y2="30" stroke="#f43f5e" stroke-width="2" marker-end="url(#arr-red)"/>
        <text x="50" y="34" fill="#f43f5e" font-size="13" font-weight="800">E</text>
        <!-- Axe B (oblique) -->
        <line x1="65" y1="125" x2="25" y2="178" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-acc)"/>
        <text x="16" y="192" fill="#38bdf8" font-size="13" font-weight="800">B</text>
        <!-- Onde E (verticale) -->
        <path d="M 65 125 C 102 45, 138 45, 175 125 C 212 205, 248 205, 285 125 C 322 45, 358 45, 395 125 C 432 205, 468 205, 500 125" fill="none" stroke="#f43f5e" stroke-width="2.6"/>
        <line x1="120" y1="125" x2="120" y2="68" stroke="#f43f5e" stroke-width="1.8" marker-end="url(#arr-red)"/>
        <line x1="340" y1="125" x2="340" y2="68" stroke="#f43f5e" stroke-width="1.8" marker-end="url(#arr-red)"/>
        <!-- Onde B (perspective horizontale) -->
        <path d="M 65 125 C 102 168, 138 168, 175 125 C 212 82, 248 82, 285 125 C 322 168, 358 168, 395 125 C 432 82, 468 82, 500 125" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="6 3"/>
        <line x1="120" y1="125" x2="120" y2="155" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-acc)"/>
        <line x1="340" y1="125" x2="340" y2="155" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#arr-acc)"/>
        <text x="290" y="218" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Trièdre direct (E, B, k) · B = (u_k ∧ E) / c · Π = (E ∧ B) / μ₀</text>
      `)
    },

    // 24. MP — Puits de potentiel infini quantique
    "puits-quantique": {
      title: { fr: "Puits de potentiel infini 1D : quantification $E_n = n^2 E_1$", en: "1D Infinite Quantum Potential Well" },
      caption: { fr: "Les conditions aux limites $\\psi(0) = \\psi(L) = 0$ quantifient l'énergie en $E_n = \\frac{n^2 h^2}{8 m L^2}$.", en: "Boundary conditions $\\psi(0) = \\psi(L) = 0$ quantize energy levels as $E_n = n^2 E_1$." },
      svg: svgWrap(`
        <!-- Murs infinis -->
        <rect x="45" y="28" width="58" height="175" fill="rgba(148,163,184,0.16)"/>
        <rect x="345" y="28" width="58" height="175" fill="rgba(148,163,184,0.16)"/>
        <polyline points="103,28 103,203 345,203 345,28" fill="none" stroke="currentColor" stroke-width="3"/>
        <text x="74" y="118" text-anchor="middle" fill="var(--text-muted)" font-size="12" font-weight="700">V = +∞</text>
        <text x="374" y="118" text-anchor="middle" fill="var(--text-muted)" font-size="12" font-weight="700">V = +∞</text>
        <text x="103" y="220" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">0</text>
        <text x="345" y="220" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">L</text>
        <!-- Niveau n=1 -->
        <line x1="103" y1="176" x2="345" y2="176" stroke="#22c55e" stroke-dasharray="4 4"/>
        <path d="M 103 176 Q 224 134 345 176" fill="none" stroke="#22c55e" stroke-width="2.6"/>
        <text x="415" y="180" fill="#22c55e" font-size="12" font-weight="800">n = 1 : E₁</text>
        <!-- Niveau n=2 -->
        <line x1="103" y1="126" x2="345" y2="126" stroke="#38bdf8" stroke-dasharray="4 4"/>
        <path d="M 103 126 Q 163 86 224 126 Q 284 166 345 126" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
        <text x="415" y="130" fill="#38bdf8" font-size="12" font-weight="800">n = 2 : E₂ = 4 E₁</text>
        <!-- Niveau n=3 -->
        <line x1="103" y1="62" x2="345" y2="62" stroke="#f59e0b" stroke-dasharray="4 4"/>
        <path d="M 103 62 Q 143 32 183 62 Q 224 92 264 62 Q 304 32 345 62" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
        <text x="415" y="66" fill="#f59e0b" font-size="12" font-weight="800">n = 3 : E₃ = 9 E₁</text>
      `)
    },

    // 25. MP — Conduction thermique (Loi de Fourier)
    "fourier": {
      title: { fr: "Diffusion thermique en régime permanent : loi de Fourier", en: "Steady-State Heat Conduction (Fourier's Law)" },
      caption: { fr: "Le flux thermique va du chaud vers le froid ($\\vec{j}_{th} = -\\lambda \\vec{\\nabla} T$) et la résistance thermique vaut $R_{th} = \\frac{e}{\\lambda S}$.", en: "Heat flows from hot to cold with thermal resistance $R_{th} = e / (\\lambda S)$." },
      svg: svgWrap(`
        <!-- Mur -->
        <rect x="175" y="45" width="180" height="145" fill="rgba(59,130,246,0.16)" stroke="currentColor" stroke-width="2.4"/>
        <!-- Cote chaud -->
        <rect x="65" y="45" width="110" height="145" fill="rgba(244,63,94,0.16)"/>
        <text x="120" y="92" text-anchor="middle" fill="#f43f5e" font-size="14" font-weight="800">T₁ (chaud)</text>
        <!-- Cote froid -->
        <rect x="355" y="45" width="110" height="145" fill="rgba(56,189,248,0.16)"/>
        <text x="410" y="92" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">T₂ &lt; T₁</text>
        <!-- Profil lineaire T(x) -->
        <line x1="175" y1="68" x2="355" y2="164" stroke="#f59e0b" stroke-width="3"/>
        <text x="265" y="102" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">Profil linéaire T(x)</text>
        <!-- Flux Phi -->
        <line x1="130" y1="136" x2="405" y2="136" stroke="#22c55e" stroke-width="3" marker-end="url(#arr-green)"/>
        <text x="265" y="158" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="800">Flux Φ = (T₁ − T₂) / R_th</text>
        <!-- Epaisseur e -->
        <line x1="175" y1="205" x2="355" y2="205" stroke="currentColor" stroke-width="1.6" marker-start="url(#arr-txt)" marker-end="url(#arr-txt)"/>
        <text x="265" y="222" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Épaisseur e · Conductivité λ</text>
      `)
    },

    // 26. PC / PSI — Tube de courant & Bernoulli
    "bernoulli": {
      title: { fr: "Effet Venturi : conservation du débit et théorème de Bernoulli", en: "Venturi Tube: Continuity & Bernoulli's Theorem" },
      caption: { fr: "Quand la section diminue ($S_2 < S_1$), la vitesse augmente ($v_2 > v_1$) et la pression statique chute ($P_2 < P_1$).", en: "Where the pipe narrows ($S_2 < S_1$), speed rises ($v_2 > v_1$) and pressure drops ($P_2 < P_1$)." },
      svg: svgWrap(`
        <!-- Conduite Venturi -->
        <path d="M 45 55 L 185 55 C 230 55, 240 86, 285 86 L 375 86 C 420 86, 430 55, 475 55 L 520 55" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <path d="M 45 175 L 185 175 C 230 175, 240 144, 285 144 L 375 144 C 420 144, 430 175, 475 175 L 520 175" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <path d="M 45 57 L 185 57 C 230 57, 240 88, 285 88 L 375 88 C 420 88, 430 57, 475 57 L 520 57 L 520 173 L 475 173 C 430 173, 420 142, 375 142 L 285 142 C 240 142, 230 173, 185 173 L 45 173 Z" fill="rgba(56,189,248,0.14)"/>
        <!-- Vecteur v1 -->
        <line x1="85" y1="115" x2="145" y2="115" stroke="#22c55e" stroke-width="2.8" marker-end="url(#arr-green)"/>
        <text x="115" y="102" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="800">v₁, S₁, P₁</text>
        <!-- Vecteur v2 plus long -->
        <line x1="275" y1="115" x2="385" y2="115" stroke="#f59e0b" stroke-width="3" marker-end="url(#arr-warn)"/>
        <text x="330" y="105" text-anchor="middle" fill="#f59e0b" font-size="12.5" font-weight="800">v₂ &gt; v₁ (P₂ &lt; P₁)</text>
        <text x="280" y="208" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">D_v = S₁ v₁ = S₂ v₂   ·   P + ½ ρ v² + ρ g z = cte</text>
      `)
    },

    // 27. PC — Pile électrochimique (Nernst)
    "pile-daniell": {
      title: { fr: "Pile électrochimique (Daniell) et loi de Nernst", en: "Electrochemical Cell (Daniell) & Nernst Equation" },
      caption: { fr: "Oxydation à l'anode (−), réduction à la cathode (+) : $e_{\\text{pile}} = E_{\\text{cathode}} - E_{\\text{anode}} > 0$.", en: "Oxidation at the anode (−), reduction at the cathode (+); cell voltage $e = E_+ - E_-$." },
      svg: svgWrap(`
        <!-- Becher Anode -->
        <rect x="65" y="110" width="135" height="90" rx="6" fill="rgba(148,163,184,0.16)" stroke="currentColor" stroke-width="2"/>
        <rect x="98" y="82" width="18" height="95" rx="3" fill="#94a3b8" stroke="currentColor" stroke-width="1.5"/>
        <text x="132" y="192" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">Zn²⁺ (aq)</text>
        <text x="80" y="96" fill="#f43f5e" font-size="14" font-weight="800">−</text>
        <text x="108" y="218" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="700">Anode (oxydation)</text>
        <!-- Becher Cathode -->
        <rect x="360" y="110" width="135" height="90" rx="6" fill="rgba(56,189,248,0.22)" stroke="currentColor" stroke-width="2"/>
        <rect x="444" y="82" width="18" height="95" rx="3" fill="#f59e0b" stroke="currentColor" stroke-width="1.5"/>
        <text x="425" y="192" text-anchor="middle" fill="#38bdf8" font-size="11.5">Cu²⁺ (aq)</text>
        <text x="476" y="96" fill="#22c55e" font-size="14" font-weight="800">+</text>
        <text x="440" y="218" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Cathode (réduction)</text>
        <!-- Pont salin -->
        <path d="M 168 145 L 168 95 Q 168 78 188 78 L 372 78 Q 392 78 392 95 L 392 145" fill="none" stroke="#a855f7" stroke-width="10" stroke-linecap="round" opacity="0.55"/>
        <text x="280" y="98" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Pont salin (électroneutralité)</text>
        <!-- Circuit exterieur -->
        <polyline points="107,82 107,38 453,38 453,82" fill="none" stroke="currentColor" stroke-width="2"/>
        <line x1="155" y1="30" x2="235" y2="30" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-warn)"/>
        <text x="195" y="22" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="800">e⁻ →</text>
        <line x1="405" y1="30" x2="325" y2="30" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-acc)"/>
        <text x="365" y="22" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">← I</text>
      `)
    },

    // 28. PSI — Induction & Rails de Laplace
    "laplace": {
      title: { fr: "Induction électromagnétique : rails de Laplace et loi de Faraday", en: "Electromagnetic Induction: Laplace Rails & Faraday's Law" },
      caption: { fr: "Le déplacement de la barre dans $\\vec{B}$ fait varier le flux $\\Phi = B a x$, créant $e = -\\frac{d\\Phi}{dt} = -B a v$ (Lenz).", en: "Moving bar changes magnetic flux $\\Phi = B a x$, inducing emf $e = -d\\Phi/dt = -Bav$." },
      svg: svgWrap(`
        <!-- Zone champ B sortant -->
        <rect x="85" y="42" width="380" height="142" rx="10" fill="rgba(56,189,248,0.10)" stroke="rgba(56,189,248,0.35)" stroke-dasharray="5 4"/>
        <text x="415" y="64" fill="#38bdf8" font-size="13" font-weight="800">B ⊙ (sortant)</text>
        <!-- Rails -->
        <polyline points="455,68 110,68 110,162 455,162" fill="none" stroke="currentColor" stroke-width="2.6"/>
        <!-- Resistance a gauche -->
        <rect x="98" y="96" width="24" height="38" rx="3" fill="var(--bg-card)" stroke="#f59e0b" stroke-width="2"/>
        <text x="84" y="119" text-anchor="end" fill="#f59e0b" font-size="12.5" font-weight="800">R</text>
        <!-- Barre mobile -->
        <line x1="290" y1="54" x2="290" y2="176" stroke="#22c55e" stroke-width="6" stroke-linecap="round"/>
        <line x1="298" y1="115" x2="365" y2="115" stroke="#22c55e" stroke-width="2.6" marker-end="url(#arr-green)"/>
        <text x="342" y="105" fill="#22c55e" font-size="12.5" font-weight="800">v →</text>
        <!-- Force de Laplace freinante -->
        <line x1="282" y1="115" x2="215" y2="115" stroke="#f43f5e" stroke-width="2.6" marker-end="url(#arr-red)"/>
        <text x="242" y="105" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">F_L (Lenz)</text>
        <text x="280" y="210" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Φ(t) = B · a · x(t)   ⇒   e = −dΦ/dt = −B a v</text>
      `)
    },

    // 29. PSI — Diagramme de Bode (Passe-bas ordre 1)
    "bode": {
      title: { fr: "Diagramme de Bode en gain d'un filtre passe-bas d'ordre 1", en: "1st-Order Low-Pass Filter Bode Gain Plot" },
      caption: { fr: "Asymptote $0\\text{ dB}$ en basse fréquence, pente $-20\\text{ dB/décade}$ en haute fréquence, et $G_{\\text{dB}}(\\omega_c) = -3\\text{ dB}$.", en: "0 dB low-frequency asymptote, $-20\\text{ dB/dec}$ roll-off, and $-3\\text{ dB}$ at cutoff $\\omega_c$." },
      svg: svgWrap(`
        <line x1="65" y1="62" x2="510" y2="62" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="65" y1="196" x2="65" y2="28" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="518" y="66" fill="currentColor" font-size="11.5" font-weight="700">log(ω)</text>
        <text x="38" y="34" fill="currentColor" font-size="11.5" font-weight="700">G_dB</text>
        <text x="54" y="66" text-anchor="end" fill="currentColor" font-size="11.5">0 dB</text>
        <!-- Asymptotes -->
        <polyline points="65,62 275,62 495,182" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
        <!-- Courbe reelle -->
        <path d="M 65 63 L 200 64 C 248 66, 275 80, 315 100 L 495 184" fill="none" stroke="#38bdf8" stroke-width="3"/>
        <!-- Pulsation de coupure wc -->
        <line x1="275" y1="45" x2="275" y2="195" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 4"/>
        <circle cx="275" cy="82" r="4.5" fill="#f43f5e"/>
        <text x="275" y="212" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">ω_c = 1 / (RC)</text>
        <text x="235" y="96" text-anchor="end" fill="#f43f5e" font-size="11.5" font-weight="700">−3 dB</text>
        <text x="415" y="122" fill="#f59e0b" font-size="12" font-weight="800">Pente −20 dB / décade</text>
      `)
    },

    // 30. PC — Effet de peau dans un conducteur
    "effet-peau": {
      title: { fr: "Atténuation exponentielle dans un conducteur (effet de peau $\\delta$)", en: "Exponential Attenuation in a Conductor (Skin Depth $\\delta$)" },
      caption: { fr: "Dans un bon conducteur, l'onde pénètre sur une épaisseur caractéristique $\\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}}$ : $|E(z)| = E_0 e^{-z/\\delta}$.", en: "Field amplitude decays as $E_0 e^{-z/\\delta}$ with skin depth $\\delta = \\sqrt{2/(\\mu_0 \\gamma \\omega)}$." },
      svg: svgWrap(`
        <!-- Vide vs Conducteur -->
        <rect x="165" y="34" width="350" height="156" fill="rgba(56,189,248,0.12)"/>
        <line x1="165" y1="34" x2="165" y2="196" stroke="currentColor" stroke-width="2.6"/>
        <text x="100" y="54" text-anchor="middle" fill="var(--text-secondary)" font-size="12" font-weight="700">Vide (z &lt; 0)</text>
        <text x="340" y="54" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="800">Conducteur métallique (z &gt; 0)</text>
        <line x1="45" y1="190" x2="520" y2="190" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="526" y="194" fill="currentColor" font-size="12" font-weight="700">z</text>
        <!-- Enveloppe e^-z/delta -->
        <path d="M 165 68 C 205 136, 265 178, 495 188" fill="none" stroke="#f43f5e" stroke-width="2.8"/>
        <text x="275" y="108" fill="#f43f5e" font-size="12.5" font-weight="800">E(z) = E₀ · exp(−z / δ)</text>
        <!-- Marqueur delta -->
        <line x1="235" y1="145" x2="235" y2="190" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="235" cy="145" r="4.5" fill="#f59e0b"/>
        <text x="235" y="210" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">z = δ (E₀ / e)</text>
      `)
    },

    // 31. Géométrie VSEPR & polarité (H2O)
    "vsepr": {
      title: { fr: "Géométrie VSEPR et polarité de la molécule d'eau ($\\text{H}_2\\text{O}$)", en: "VSEPR Geometry & Polarity of Water ($\\text{H}_2\\text{O}$)" },
      caption: { fr: "Molécule $\\text{AX}_2\\text{E}_2$ coudée ($104{,}5^\\circ$) : les barycentres $G_-$ et $G_+$ ne coïncident pas, donc le moment dipolaire $\\vec{p} \\neq \\vec{0}$.", en: "Bent $\\text{AX}_2\\text{E}_2$ geometry ($104.5^\\circ$): charge centers $G_-$ and $G_+$ do not coincide, giving a nonzero dipole $\\vec{p}$." },
      svg: svgWrap(`
        <!-- Doublets non liants (lobes violets) -->
        <ellipse cx="145" cy="68" rx="22" ry="11" transform="rotate(-38 145 68)" fill="rgba(168,85,247,0.22)" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="4 2"/>
        <circle cx="136" cy="61" r="2.6" fill="#a855f7"/>
        <circle cx="143" cy="56" r="2.6" fill="#a855f7"/>
        <ellipse cx="225" cy="68" rx="22" ry="11" transform="rotate(38 225 68)" fill="rgba(168,85,247,0.22)" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="4 2"/>
        <circle cx="234" cy="61" r="2.6" fill="#a855f7"/>
        <circle cx="227" cy="56" r="2.6" fill="#a855f7"/>
        <text x="185" y="34" text-anchor="middle" fill="#a855f7" font-size="11.5" font-weight="700">2 doublets non liants (E₂)</text>
        <!-- Liaisons O-H -->
        <line x1="185" y1="100" x2="112" y2="162" stroke="currentColor" stroke-width="3.5"/>
        <line x1="185" y1="100" x2="258" y2="162" stroke="currentColor" stroke-width="3.5"/>
        <!-- Arc angle 104.5 deg -->
        <path d="M 152 128 Q 185 150 218 128" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
        <text x="185" y="154" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">104,5°</text>
        <!-- Atome O -->
        <circle cx="185" cy="100" r="22" fill="rgba(244,63,94,0.28)" stroke="#f43f5e" stroke-width="2.4"/>
        <text x="185" y="105" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">O</text>
        <text x="185" y="72" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">2δ⁻ (G₋)</text>
        <!-- Atomes H -->
        <circle cx="112" cy="162" r="16" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="112" y="167" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">H</text>
        <text x="82" y="172" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">δ⁺</text>
        <circle cx="258" cy="162" r="16" fill="rgba(56,189,248,0.25)" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="258" y="167" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">H</text>
        <text x="288" y="172" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">δ⁺</text>
        <!-- Barycentre G+ et moment dipolaire p -->
        <circle cx="185" cy="162" r="3.5" fill="#22c55e"/>
        <text x="185" y="181" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="700">G₊</text>
        <line x1="185" y1="122" x2="185" y2="212" stroke="#22c55e" stroke-width="2.8" marker-end="url(#arr-green)"/>
        <text x="200" y="206" fill="#22c55e" font-size="12.5" font-weight="800">p ≠ 0</text>
        <!-- Encadre synthese -->
        <rect x="330" y="48" width="205" height="136" rx="10" fill="rgba(56,189,248,0.10)" stroke="rgba(56,189,248,0.45)" stroke-width="1.6"/>
        <text x="432" y="74" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">Type VSEPR : AX₂E₂</text>
        <text x="432" y="98" text-anchor="middle" fill="currentColor" font-size="11.8">• Figure de répulsion : tétraèdre</text>
        <text x="432" y="120" text-anchor="middle" fill="currentColor" font-size="11.8">• Géométrie réelle : coudée</text>
        <text x="432" y="142" text-anchor="middle" fill="#f59e0b" font-size="11.8" font-weight="700">• Δχ(O−H) &gt; 0 : liaisons polarisées</text>
        <text x="432" y="166" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="800">G₋ ≠ G₊ ⇒ Molécule polaire</text>
      `)
    },

    // 32. Décroissance radioactive N(t)
    "radioactivite": {
      title: { fr: "Loi de décroissance radioactive $N(t) = N_0 e^{-\\lambda t}$ et demi-vie $t_{1/2}$", en: "Radioactive Decay $N(t) = N_0 e^{-\\lambda t}$ & Half-Life $t_{1/2}$" },
      caption: { fr: "À chaque durée $t_{1/2} = \\frac{\\ln 2}{\\lambda}$, le nombre de noyaux radioactifs est divisé par $2$ ($N_0/2$, puis $N_0/4$, $N_0/8\\dots$).", en: "Every half-life $t_{1/2} = \\ln(2)/\\lambda$, the remaining nuclei halve ($N_0/2$, $N_0/4$, $N_0/8\\dots$)." },
      svg: svgWrap(`
        <!-- Axes -->
        <line x1="72" y1="192" x2="520" y2="192" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="72" y1="192" x2="72" y2="26" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="526" y="196" fill="currentColor" font-size="12.5" font-weight="700">t</text>
        <text x="56" y="34" text-anchor="end" fill="currentColor" font-size="12.5" font-weight="700">N(t)</text>
        <!-- Tangente initiale (tau) -->
        <line x1="72" y1="42" x2="225" y2="192" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 4"/>
        <text x="225" y="210" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">τ = 1/λ</text>
        <!-- Courbe exponentielle N(t) = N0 exp(-t/tau): (72,42) -> (178,117) -> (284,154.5) -> (390,173.3) -> (496,182.6) -->
        <path d="M 72 42 C 115 84, 145 102, 178 117 C 218 135, 250 146, 284 155 C 330 166, 360 171, 390 174 C 430 179, 465 182, 500 184" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
        <!-- Reperes N0, N0/2, N0/4 -->
        <text x="64" y="46" text-anchor="end" fill="currentColor" font-size="12" font-weight="800">N₀</text>
        <line x1="72" y1="117" x2="178" y2="117" stroke="#22c55e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="178" y1="117" x2="178" y2="192" stroke="#22c55e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <circle cx="178" cy="117" r="4.8" fill="#22c55e"/>
        <text x="64" y="121" text-anchor="end" fill="#22c55e" font-size="11.5" font-weight="700">N₀ / 2</text>
        <text x="178" y="210" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="800">t₁/₂</text>
        <line x1="72" y1="155" x2="284" y2="155" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="284" y1="155" x2="284" y2="192" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <circle cx="284" cy="155" r="4.8" fill="#f43f5e"/>
        <text x="64" y="159" text-anchor="end" fill="#f43f5e" font-size="11.5" font-weight="700">N₀ / 4</text>
        <text x="284" y="210" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">2 t₁/₂</text>
        <circle cx="390" cy="174" r="4" fill="#a855f7"/>
        <text x="390" y="210" text-anchor="middle" fill="#a855f7" font-size="11.5" font-weight="700">3 t₁/₂</text>
        <!-- Encadre formule -->
        <rect x="310" y="38" width="215" height="74" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="417" y="62" text-anchor="middle" fill="#38bdf8" font-size="13.5" font-weight="800">N(t) = N₀ · exp(−λ t)</text>
        <text x="417" y="83" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">t₁/₂ = ln(2) / λ = τ · ln 2</text>
        <text x="417" y="102" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Activité A(t) = λ N(t) (en Bq)</text>
      `)
    },

    // 33. Effet photoélectrique (Einstein)
    "photoelectrique": {
      title: { fr: "Effet photoélectrique : relation d'Einstein $h\\nu = W_s + E_{c,\\max}$", en: "Photoelectric Effect: Einstein Relation $h\\nu = W_s + E_{c,\\max}$" },
      caption: { fr: "L'extraction d'électrons n'a lieu que si $\\nu > \\nu_0 = W_s / h$ ; au-delà, $E_{c,\\max}$ croît linéairement avec $\\nu$ de pente $h$.", en: "Electron emission requires $\\nu > \\nu_0 = W_s/h$; above threshold, $E_{c,\\max}$ grows linearly with slope $h$." },
      svg: svgWrap(`
        <!-- Panneau gauche : schema physique -->
        <rect x="28" y="142" width="195" height="46" rx="6" fill="rgba(148,163,184,0.28)" stroke="currentColor" stroke-width="2"/>
        <text x="125" y="170" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">Métal (travail d'extraction W_s)</text>
        <!-- Photon incident -->
        <path d="M 48 48 Q 60 36, 70 54 T 92 72 T 114 90" fill="none" stroke="#f59e0b" stroke-width="2.6"/>
        <line x1="112" y1="88" x2="128" y2="136" stroke="#f59e0b" stroke-width="2.6" marker-end="url(#arr-warn)"/>
        <text x="64" y="92" fill="#f59e0b" font-size="12.5" font-weight="800">Photon hν</text>
        <!-- Electron ejecte -->
        <line x1="138" y1="138" x2="195" y2="62" stroke="#38bdf8" stroke-width="2.8" marker-end="url(#arr-acc)"/>
        <circle cx="198" cy="58" r="9" fill="#38bdf8"/>
        <text x="198" y="62" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">e⁻</text>
        <text x="194" y="102" fill="#38bdf8" font-size="11.5" font-weight="800">E_c,max</text>
        <text x="125" y="208" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">hν = W_s + E_c,max</text>
        <!-- Separateur -->
        <line x1="252" y1="26" x2="252" y2="206" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Panneau droit : graphe Ec,max(nu) -->
        <line x1="286" y1="150" x2="532" y2="150" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="286" y1="204" x2="286" y2="26" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="536" y="154" fill="currentColor" font-size="12" font-weight="700">ν</text>
        <text x="296" y="34" fill="currentColor" font-size="11.5" font-weight="700">E_c,max</text>
        <!-- Extrapolation vers -Ws -->
        <line x1="286" y1="194" x2="366" y2="150" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="286" cy="194" r="3.5" fill="#f43f5e"/>
        <text x="294" y="202" fill="#f43f5e" font-size="11.5" font-weight="700">−W_s</text>
        <!-- Droite reelle au-dela de nu0 -->
        <line x1="366" y1="150" x2="510" y2="48" stroke="#22c55e" stroke-width="3.2"/>
        <circle cx="366" cy="150" r="4.8" fill="#f59e0b"/>
        <text x="366" y="170" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">ν₀ = W_s / h</text>
        <text x="466" y="114" fill="#22c55e" font-size="12" font-weight="800">Pente = h</text>
        <text x="442" y="198" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Pas d'émission si ν &lt; ν₀</text>
      `)
    },

    // 34. Ondes stationnaires sur corde vibrante (modes propres)
    "corde-stationnaire": {
      title: { fr: "Ondes stationnaires et modes propres d'une corde vibrante ($n = 1, 2, 3$)", en: "Standing Waves & Normal Modes on a Vibrating String ($n = 1, 2, 3$)" },
      caption: { fr: "Extrémités fixes ($x=0, L$) : $L = n\\frac{\\lambda_n}{2}$ et fréquences propres quantifiées $f_n = n\\frac{c}{2L}$ (nœuds N et ventres V).", en: "Fixed ends impose $L = n\\lambda_n/2$ and quantized eigenfrequencies $f_n = nc/(2L)$ (nodes N, antinodes V)." },
      svg: svgWrap(`
        <!-- Parois fixes -->
        <line x1="95" y1="22" x2="95" y2="194" stroke="currentColor" stroke-width="3"/>
        <line x1="435" y1="22" x2="435" y2="194" stroke="currentColor" stroke-width="3"/>
        <!-- Mode n = 1 (y=50) -->
        <line x1="95" y1="50" x2="435" y2="50" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="3 3"/>
        <path d="M 95 50 Q 265 18 435 50" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
        <path d="M 95 50 Q 265 82 435 50" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>
        <circle cx="95" cy="50" r="4" fill="#f43f5e"/>
        <circle cx="435" cy="50" r="4" fill="#f43f5e"/>
        <text x="265" y="30" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="800">V</text>
        <text x="452" y="47" fill="#38bdf8" font-size="12" font-weight="800">n = 1 (f₁)</text>
        <text x="452" y="61" fill="var(--text-secondary)" font-size="10.5">L = λ₁ / 2</text>
        <!-- Mode n = 2 (y=108) -->
        <line x1="95" y1="108" x2="435" y2="108" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="3 3"/>
        <path d="M 95 108 Q 180 78 265 108 Q 350 138 435 108" fill="none" stroke="#22c55e" stroke-width="2.8"/>
        <path d="M 95 108 Q 180 138 265 108 Q 350 78 435 108" fill="none" stroke="#22c55e" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>
        <circle cx="95" cy="108" r="4" fill="#f43f5e"/>
        <circle cx="265" cy="108" r="4.5" fill="#f43f5e"/>
        <circle cx="435" cy="108" r="4" fill="#f43f5e"/>
        <text x="265" y="96" text-anchor="middle" fill="#f43f5e" font-size="10.5" font-weight="800">N</text>
        <text x="180" y="90" text-anchor="middle" fill="#22c55e" font-size="10.5" font-weight="800">V</text>
        <text x="350" y="90" text-anchor="middle" fill="#22c55e" font-size="10.5" font-weight="800">V</text>
        <text x="452" y="105" fill="#22c55e" font-size="12" font-weight="800">n = 2 (2 f₁)</text>
        <text x="452" y="119" fill="var(--text-secondary)" font-size="10.5">L = λ₂</text>
        <!-- Mode n = 3 (y=166) -->
        <line x1="95" y1="166" x2="435" y2="166" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="3 3"/>
        <path d="M 95 166 Q 152 138 208 166 Q 265 194 322 166 Q 378 138 435 166" fill="none" stroke="#f59e0b" stroke-width="2.8"/>
        <path d="M 95 166 Q 152 194 208 166 Q 265 138 322 166 Q 378 194 435 166" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>
        <circle cx="95" cy="166" r="4" fill="#f43f5e"/>
        <circle cx="208" cy="166" r="4.5" fill="#f43f5e"/>
        <circle cx="322" cy="166" r="4.5" fill="#f43f5e"/>
        <circle cx="435" cy="166" r="4" fill="#f43f5e"/>
        <text x="452" y="163" fill="#f59e0b" font-size="12" font-weight="800">n = 3 (3 f₁)</text>
        <text x="452" y="177" fill="var(--text-secondary)" font-size="10.5">L = 3 λ₃ / 2</text>
        <!-- Legende -->
        <text x="48" y="54" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">N : nœud</text>
        <text x="48" y="72" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="700">V : ventre</text>
        <text x="265" y="216" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">Distance entre 2 nœuds consécutifs = λₙ / 2   ·   fₙ = n · c / (2L)</text>
      `)
    },

    // 35. Force de Lorentz & mouvement cyclotron
    "lorentz": {
      title: { fr: "Force de Lorentz et trajectoire circulaire uniforme dans $\\vec{B}$", en: "Lorentz Force & Circular Cyclotron Motion in Uniform $\\vec{B}$" },
      caption: { fr: "La force magnétique $\\vec{F}_m = q\\vec{v}\\wedge\\vec{B}$ ne travaille pas ($v = \\text{cte}$) et impose un rayon cyclotron $R = \\frac{mv}{|q|B}$.", en: "Magnetic force $\\vec{F}_m = q\\vec{v}\\times\\vec{B}$ does zero work ($v = \\text{const}$) with cyclotron radius $R = mv/(|q|B)$." },
      svg: svgWrap(`
        <!-- Zone champ B sortant -->
        <rect x="34" y="24" width="286" height="186" rx="12" fill="rgba(56,189,248,0.10)" stroke="rgba(56,189,248,0.4)" stroke-dasharray="5 4"/>
        <text x="52" y="46" fill="#38bdf8" font-size="13" font-weight="800">B ⊙ (sortant)</text>
        <!-- Symboles B sortant -->
        <circle cx="70" cy="184" r="6" fill="none" stroke="#38bdf8" stroke-width="1.4"/><circle cx="70" cy="184" r="1.8" fill="#38bdf8"/>
        <circle cx="290" cy="48" r="6" fill="none" stroke="#38bdf8" stroke-width="1.4"/><circle cx="290" cy="48" r="1.8" fill="#38bdf8"/>
        <circle cx="290" cy="184" r="6" fill="none" stroke="#38bdf8" stroke-width="1.4"/><circle cx="290" cy="184" r="1.8" fill="#38bdf8"/>
        <!-- Trajectoire circulaire -->
        <circle cx="178" cy="118" r="66" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-dasharray="7 4"/>
        <circle cx="178" cy="118" r="3.5" fill="currentColor"/>
        <!-- Rayon R -->
        <line x1="178" y1="118" x2="122" y2="152" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="142" y="131" fill="currentColor" font-size="12" font-weight="800">R</text>
        <!-- Particule q > 0 au sommet -->
        <circle cx="178" cy="52" r="9" fill="#f43f5e"/>
        <text x="178" y="56" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">q⁺</text>
        <!-- Vecteur vitesse v (vers la droite) -->
        <line x1="188" y1="52" x2="250" y2="52" stroke="#22c55e" stroke-width="2.8" marker-end="url(#arr-green)"/>
        <text x="234" y="42" fill="#22c55e" font-size="12.5" font-weight="800">v</text>
        <!-- Force de Lorentz F_m (centripete, vers le bas) -->
        <line x1="178" y1="62" x2="178" y2="108" stroke="#f43f5e" stroke-width="2.8" marker-end="url(#arr-red)"/>
        <text x="190" y="96" fill="#f43f5e" font-size="12" font-weight="800">F_m = q v ∧ B</text>
        <!-- Encadre formules -->
        <rect x="338" y="34" width="202" height="162" rx="10" fill="rgba(245,158,11,0.10)" stroke="rgba(245,158,11,0.45)" stroke-width="1.6"/>
        <text x="439" y="60" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">Mouvement cyclotron</text>
        <text x="439" y="88" text-anchor="middle" fill="currentColor" font-size="12">F_m ⊥ v  ⇒  P(F_m) = 0</text>
        <text x="439" y="112" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">v = cte (circulaire uniforme)</text>
        <text x="439" y="142" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">R = m v / (|q| B)</text>
        <text x="439" y="170" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">ω_c = |q| B / m</text>
      `)
    },

    // 36. Référentiel tournant : forces d'inertie de Coriolis et d'entraînement
    "coriolis": {
      title: { fr: "Référentiel tournant : forces de Coriolis ($\\vec{F}_{ic}$) et centrifuge ($\\vec{F}_{ie}$)", en: "Rotating Frame: Coriolis ($\\vec{F}_{ic}$) & Centrifugal ($\\vec{F}_{ie}$) Forces" },
      caption: { fr: "Dans un référentiel tournant à $\\vec{\\Omega}$, s'ajoutent $\\vec{F}_{ie} = m\\Omega^2 \\overrightarrow{HM}$ et $\\vec{F}_{ic} = -2m\\vec{\\Omega}\\wedge\\vec{v}_r$ (déviation vers la droite dans l'hémisphère Nord).", en: "In a rotating frame, fictitious forces are centrifugal $\\vec{F}_{ie} = m\\Omega^2\\overrightarrow{HM}$ and Coriolis $\\vec{F}_{ic} = -2m\\vec{\\Omega}\\times\\vec{v}_r$." },
      svg: svgWrap(`
        <!-- Disque en rotation -->
        <circle cx="170" cy="118" r="88" fill="rgba(56,189,248,0.10)" stroke="#38bdf8" stroke-width="2.2"/>
        <!-- Fleche rotation Omega anti-horaire -->
        <path d="M 122 44 A 88 88 0 0 1 218 44" fill="none" stroke="#a855f7" stroke-width="2.4" marker-start="url(#arr-acc)"/>
        <text x="170" y="24" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">Rotation Ω ⊙ (anti-horaire)</text>
        <!-- Centre O -->
        <circle cx="170" cy="118" r="4" fill="currentColor"/>
        <text x="158" y="132" fill="currentColor" font-size="11.5" font-weight="700">O</text>
        <!-- Trajectoire deviee -->
        <path d="M 170 118 Q 204 114, 240 156" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3"/>
        <!-- Point M sur l'axe radial droit -->
        <line x1="170" y1="118" x2="214" y2="118" stroke="var(--text-secondary)" stroke-width="1.4" stroke-dasharray="3 2"/>
        <circle cx="214" cy="118" r="6" fill="currentColor"/>
        <text x="206" y="108" fill="currentColor" font-size="12" font-weight="800">M</text>
        <!-- Vitesse relative vr vers la droite -->
        <line x1="220" y1="118" x2="274" y2="118" stroke="#22c55e" stroke-width="2.8" marker-end="url(#arr-green)"/>
        <text x="266" y="108" fill="#22c55e" font-size="12" font-weight="800">v_r</text>
        <!-- Force centrifuge Fie (radiale sortante, decalee legerement en haut) -->
        <line x1="220" y1="110" x2="262" y2="95" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-acc)"/>
        <text x="266" y="92" fill="#38bdf8" font-size="11.5" font-weight="800">F_ie</text>
        <!-- Force de Coriolis Fic (vers le bas = droite de vr) -->
        <line x1="214" y1="124" x2="214" y2="180" stroke="#f43f5e" stroke-width="2.8" marker-end="url(#arr-red)"/>
        <text x="224" y="176" fill="#f43f5e" font-size="12" font-weight="800">F_ic (Coriolis)</text>
        <!-- Encadre formules -->
        <rect x="315" y="42" width="225" height="148" rx="10" fill="rgba(244,63,94,0.09)" stroke="rgba(244,63,94,0.45)" stroke-width="1.6"/>
        <text x="427" y="68" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="800">PFD en référentiel tournant</text>
        <text x="427" y="94" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">m a_r = F + F_ie + F_ic</text>
        <text x="427" y="122" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">F_ie = + m Ω² r u_r (centrifuge)</text>
        <text x="427" y="148" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">F_ic = −2 m (Ω ∧ v_r)</text>
        <text x="427" y="172" text-anchor="middle" fill="#22c55e" font-size="11">P(F_ic) = F_ic · v_r = 0 (ne travaille pas)</text>
      `)
    },

    // 37. Interféromètre de Michelson en lame d'air
    "michelson": {
      title: { fr: "Interféromètre de Michelson réglé en lame d'air (anneaux d'égale inclinaison)", en: "Michelson Interferometer in Air-Slab Mode (Equal-Inclination Rings)" },
      caption: { fr: "La séparatrice divise l'amplitude vers $M_1$ et $M_2$ ($M_2'$ image de $M_2$) : différence de marche $\\delta = 2e\\cos i$.", en: "Beam splitter sends light to $M_1$ and $M_2$: path difference $\\delta = 2e\\cos i$ forms concentric circular rings." },
      svg: svgWrap(`
        <!-- Source S -->
        <circle cx="54" cy="112" r="10" fill="#f59e0b"/>
        <text x="54" y="138" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">Source S</text>
        <!-- Separatrice a 45 deg -->
        <line x1="168" y1="142" x2="228" y2="82" stroke="#38bdf8" stroke-width="4"/>
        <text x="164" y="92" text-anchor="end" fill="#38bdf8" font-size="11.5" font-weight="800">Séparatrice (Sp)</text>
        <!-- Miroir M1 (en haut) -->
        <line x1="160" y1="30" x2="236" y2="30" stroke="currentColor" stroke-width="4"/>
        <text x="246" y="34" fill="currentColor" font-size="12.5" font-weight="800">M₁</text>
        <!-- Image M2' (en haut decalee de e) -->
        <line x1="164" y1="46" x2="232" y2="46" stroke="#a855f7" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="246" y="51" fill="#a855f7" font-size="11" font-weight="700">M₂' (lame e)</text>
        <!-- Miroir M2 (a droite) -->
        <line x1="308" y1="74" x2="308" y2="150" stroke="currentColor" stroke-width="4"/>
        <text x="320" y="116" fill="currentColor" font-size="12.5" font-weight="800">M₂</text>
        <!-- Rayons optiques -->
        <line x1="64" y1="112" x2="198" y2="112" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-warn)"/>
        <line x1="198" y1="112" x2="198" y2="34" stroke="#f43f5e" stroke-width="2.2"/>
        <line x1="198" y1="112" x2="304" y2="112" stroke="#22c55e" stroke-width="2.2"/>
        <line x1="198" y1="112" x2="198" y2="192" stroke="#38bdf8" stroke-width="2.6" marker-end="url(#arr-acc)"/>
        <!-- Ecran E -->
        <line x1="158" y1="198" x2="238" y2="198" stroke="currentColor" stroke-width="3"/>
        <text x="198" y="216" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Écran (plan focal)</text>
        <!-- Inset Anneaux d'egale inclinaison -->
        <rect x="366" y="24" width="170" height="184" rx="10" fill="rgba(15,23,42,0.22)" stroke="rgba(56,189,248,0.45)" stroke-width="1.6"/>
        <text x="451" y="44" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">Anneaux (lame d'air)</text>
        <circle cx="451" cy="108" r="46" fill="none" stroke="#f59e0b" stroke-width="2.2" opacity="0.6"/>
        <circle cx="451" cy="108" r="33" fill="none" stroke="#f59e0b" stroke-width="2.6" opacity="0.8"/>
        <circle cx="451" cy="108" r="19" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <circle cx="451" cy="108" r="6" fill="#f59e0b"/>
        <text x="451" y="176" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">δ = 2 e cos(i)</text>
        <text x="451" y="196" text-anchor="middle" fill="#22c55e" font-size="11">I = 2 I₀ [1 + cos(2πδ/λ)]</text>
      `)
    },

    // 38. Théorème de Gauss et Théorème d'Ampère
    "gauss": {
      title: { fr: "Théorème de Gauss (électrostatique) et théorème d'Ampère (magnétostatique)", en: "Gauss's Law (Electrostatics) & Ampère's Law (Magnetostatics)" },
      caption: { fr: "Flux sortant $\\iint_\\Sigma \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0}$ et circulation $\\oint_\\Gamma \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enl}}$ (exploiter symétries et invariances).", en: "Electric flux $\\iint_\\Sigma \\vec{E}\\cdot d\\vec{S} = Q_{\\text{int}}/\\varepsilon_0$ and magnetic circulation $\\oint_\\Gamma \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enc}}$." },
      svg: svgWrap(`
        <!-- Panneau gauche : Gauss -->
        <text x="140" y="28" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">Théorème de Gauss</text>
        <circle cx="140" cy="112" r="56" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="140" cy="112" r="14" fill="rgba(244,63,94,0.28)" stroke="#f43f5e" stroke-width="2"/>
        <text x="140" y="117" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">+Q</text>
        <!-- Fleches E radiales -->
        <line x1="196" y1="112" x2="234" y2="112" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-warn)"/>
        <line x1="84" y1="112" x2="46" y2="112" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-warn)"/>
        <line x1="140" y1="56" x2="140" y2="34" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-warn)"/>
        <line x1="180" y1="72" x2="208" y2="46" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#arr-warn)"/>
        <text x="218" y="64" fill="#f59e0b" font-size="11.5" font-weight="800">E // dS</text>
        <text x="184" y="156" fill="#38bdf8" font-size="11.5" font-weight="700">Surface Σ</text>
        <text x="140" y="206" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">∬_Σ E · dS = Q_int / ε₀</text>
        <!-- Separateur -->
        <line x1="280" y1="22" x2="280" y2="214" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Panneau droit : Ampere -->
        <text x="420" y="28" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">Théorème d'Ampère</text>
        <circle cx="420" cy="112" r="56" fill="rgba(34,197,94,0.10)" stroke="#22c55e" stroke-width="2.2" stroke-dasharray="6 4"/>
        <!-- Fil courant I sortant -->
        <circle cx="420" cy="112" r="14" fill="rgba(245,158,11,0.24)" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="420" cy="112" r="3.5" fill="#f59e0b"/>
        <text x="444" y="116" fill="#f59e0b" font-size="12" font-weight="800">I ⊙</text>
        <!-- Vecteurs B tangents (anti-horaire) -->
        <line x1="420" y1="56" x2="378" y2="56" stroke="#22c55e" stroke-width="2.6" marker-end="url(#arr-green)"/>
        <line x1="476" y1="112" x2="476" y2="72" stroke="#22c55e" stroke-width="2.6" marker-end="url(#arr-green)"/>
        <line x1="420" y1="168" x2="462" y2="168" stroke="#22c55e" stroke-width="2.6" marker-end="url(#arr-green)"/>
        <text x="498" y="88" fill="#22c55e" font-size="12" font-weight="800">B // dl</text>
        <text x="352" y="156" fill="#22c55e" font-size="11.5" font-weight="700">Contour Γ</text>
        <text x="420" y="206" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">∮_Γ B · dl = μ₀ I_enl</text>
      `)
    },

    // 39. Barrière de potentiel quantique & effet tunnel
    "tunnel": {
      title: { fr: "Effet tunnel quantique à travers une barrière de potentiel ($E < V_0$)", en: "Quantum Tunneling Through a Potential Barrier ($E < V_0$)" },
      caption: { fr: "Dans la zone classiquement interdite ($0 < x < L$), l'onde est évanescente ($e^{-\\kappa x}$) et la transmission décroît exponentiellement : $T \\propto e^{-2\\kappa L}$.", en: "Inside the classically forbidden barrier ($E < V_0$), $\\psi$ decays as $e^{-\\kappa x}$ yielding transmission $T \\propto e^{-2\\kappa L}$." },
      svg: svgWrap(`
        <!-- Axes -->
        <line x1="42" y1="184" x2="528" y2="184" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="42" y1="194" x2="42" y2="24" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="534" y="188" fill="currentColor" font-size="12" font-weight="700">x</text>
        <text x="52" y="34" fill="currentColor" font-size="11.5" font-weight="700">E, V(x)</text>
        <!-- Barriere de potentiel V0 -->
        <rect x="215" y="44" width="120" height="140" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="2.4"/>
        <text x="275" y="64" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">Barrière V₀</text>
        <text x="215" y="198" text-anchor="middle" fill="currentColor" font-size="11">0</text>
        <text x="335" y="198" text-anchor="middle" fill="currentColor" font-size="11">L</text>
        <!-- Niveau d'energie E < V0 -->
        <line x1="42" y1="120" x2="518" y2="120" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="64" y="112" fill="#f59e0b" font-size="12" font-weight="800">E &lt; V₀</text>
        <!-- Onde incidente (zone I) -->
        <path d="M 52 120 Q 72 82, 92 120 T 132 120 T 172 120 T 215 92" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
        <text x="128" y="74" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Onde incidente</text>
        <!-- Onde evanescente dans la barriere (zone II) -->
        <path d="M 215 92 C 245 108, 285 116, 335 116" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <text x="275" y="96" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="800">∝ exp(−κ x)</text>
        <!-- Onde transmise (zone III) -->
        <path d="M 335 116 Q 355 104, 375 120 T 415 120 T 455 120 T 495 120" fill="none" stroke="#22c55e" stroke-width="2.8"/>
        <text x="430" y="94" text-anchor="middle" fill="#22c55e" font-size="11.5" font-weight="800">Onde transmise (T &gt; 0)</text>
        <!-- Formule en bas -->
        <text x="280" y="218" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">κ = √[2m(V₀ − E)] / ℏ   ·   T ∝ exp(−2 κ L)</text>
      `)
    },

    // 40. Diagramme potentiel-pH (E-pH) du Fer
    "diagramme-eph": {
      title: { fr: "Diagramme potentiel-pH ($E$-pH) du fer : immunité, corrosion, passivation", en: "Pourbaix ($E$-pH) Diagram of Iron: Immunity, Corrosion & Passivation" },
      caption: { fr: "Permet de prévoir la stabilité thermodynamique du métal : **immunité** ($\\text{Fe}$), **corrosion** ($\\text{Fe}^{2+}, \\text{Fe}^{3+}$) ou **passivation** ($\\text{Fe(OH)}_3$).", en: "Predicts thermodynamic domains of iron: **immunity** ($\\text{Fe}$), **corrosion** ($\\text{Fe}^{2+}/\\text{Fe}^{3+}$), or **passivation** ($\\text{Fe(OH)}_3$)." },
      svg: svgWrap(`
        <!-- Axes E vs pH -->
        <line x1="78" y1="194" x2="518" y2="194" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="78" y1="194" x2="78" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="526" y="198" fill="currentColor" font-size="12" font-weight="700">pH</text>
        <text x="66" y="32" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">E (V)</text>
        <!-- Zones colorees -->
        <!-- Immunite (Fe solide, bas) -->
        <polygon points="78,150 320,150 495,184 495,194 78,194" fill="rgba(34,197,94,0.20)"/>
        <!-- Corrosion (Fe2+ / Fe3+, haut gauche) -->
        <polygon points="78,36 165,36 165,92 320,150 78,150" fill="rgba(244,63,94,0.18)"/>
        <!-- Passivation (Fe(OH)3 / Fe(OH)2, droite) -->
        <polygon points="165,36 495,36 495,184 320,150 165,92" fill="rgba(56,189,248,0.18)"/>
        <!-- Frontieres du Fer -->
        <line x1="78" y1="150" x2="320" y2="150" stroke="#22c55e" stroke-width="2.4"/>
        <line x1="320" y1="150" x2="495" y2="184" stroke="#22c55e" stroke-width="2.4"/>
        <line x1="78" y1="92" x2="165" y2="92" stroke="#f43f5e" stroke-width="2"/>
        <line x1="165" y1="36" x2="165" y2="92" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="165" y1="92" x2="320" y2="150" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="320" y1="150" x2="320" y2="182" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3"/>
        <!-- Droites de l'eau (O2/H2O et H+/H2) -->
        <line x1="78" y1="54" x2="495" y2="132" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="6 4"/>
        <line x1="78" y1="126" x2="495" y2="192" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="458" y="114" fill="#f59e0b" font-size="10.5" font-weight="700">O₂/H₂O</text>
        <text x="458" y="176" fill="#f59e0b" font-size="10.5" font-weight="700">H⁺/H₂</text>
        <!-- Labels domaines -->
        <text x="122" y="70" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">Fe³⁺</text>
        <text x="155" y="130" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">CORROSION (Fe²⁺)</text>
        <text x="342" y="88" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">PASSIVATION</text>
        <text x="342" y="106" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">Fe(OH)₃ (s) / Fe(OH)₂ (s)</text>
        <text x="225" y="178" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">IMMUNITÉ — Fe (s)</text>
        <!-- Graduations -->
        <text x="70" y="96" text-anchor="end" fill="var(--text-secondary)" font-size="10.5">+0,77</text>
        <text x="70" y="154" text-anchor="end" fill="var(--text-secondary)" font-size="10.5">−0,44</text>
        <text x="165" y="210" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">pH ≈ 2</text>
        <text x="320" y="210" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">pH ≈ 7</text>
        <text x="488" y="210" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">14</text>
      `)
    },

    // 41. Loi de Beer-Lambert (spectrophotométrie UV-visible)
    "beer-lambert": {
      title: { fr: "Spectrophotométrie UV-visible et loi de Beer-Lambert ($A = \\varepsilon \\ell C$)", en: "UV-Visible Spectrophotometry & Beer-Lambert Law ($A = \\varepsilon \\ell C$)" },
      caption: { fr: "En solution diluée, l'absorbance $A = \\log(I_0 / I)$ est proportionnelle à la concentration $C$ : la droite d'étalonnage $A = k C$ passe par l'origine.", en: "For dilute solutions, absorbance $A = \\log(I_0/I) = \\varepsilon \\ell C$ is linear in concentration $C$." },
      svg: svgWrap(`
        <!-- Panneau gauche : spectrophotometre -->
        <rect x="24" y="84" width="52" height="52" rx="8" fill="rgba(245,158,11,0.20)" stroke="#f59e0b" stroke-width="2"/>
        <text x="50" y="108" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="800">Lampe</text>
        <text x="50" y="124" text-anchor="middle" fill="#f59e0b" font-size="10.5">λ_max</text>
        <!-- Faisceau incident I0 -->
        <line x1="76" y1="110" x2="124" y2="110" stroke="#f59e0b" stroke-width="3.2" marker-end="url(#arr-warn)"/>
        <text x="100" y="96" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">I₀</text>
        <!-- Cuve largeur l -->
        <rect x="130" y="62" width="56" height="96" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2.4"/>
        <text x="158" y="114" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Cuve</text>
        <text x="158" y="130" text-anchor="middle" fill="var(--text-secondary)" font-size="10.5">conc. C</text>
        <line x1="130" y1="172" x2="186" y2="172" stroke="currentColor" stroke-width="1.6" marker-start="url(#arr-txt)" marker-end="url(#arr-txt)"/>
        <text x="158" y="190" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">ℓ (cm)</text>
        <!-- Faisceau transmis I -->
        <line x1="186" y1="110" x2="230" y2="110" stroke="#22c55e" stroke-width="2" marker-end="url(#arr-green)"/>
        <text x="208" y="96" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="800">I &lt; I₀</text>
        <!-- Detecteur -->
        <rect x="234" y="88" width="44" height="44" rx="6" fill="rgba(34,197,94,0.18)" stroke="#22c55e" stroke-width="2"/>
        <text x="256" y="114" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="800">Dét.</text>
        <text x="150" y="216" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">A = −log(I / I₀) = ε · ℓ · C</text>
        <!-- Separateur -->
        <line x1="298" y1="26" x2="298" y2="210" stroke="var(--text-secondary)" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Panneau droit : droite d'etalonnage A(C) -->
        <line x1="332" y1="186" x2="532" y2="186" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <line x1="332" y1="186" x2="332" y2="30" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-txt)"/>
        <text x="536" y="190" fill="currentColor" font-size="12" font-weight="700">C</text>
        <text x="322" y="36" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">A</text>
        <!-- Droite A = k C -->
        <line x1="332" y1="186" x2="512" y2="48" stroke="#38bdf8" stroke-width="3"/>
        <!-- Points etalons -->
        <circle cx="377" cy="151.5" r="4" fill="#f59e0b"/>
        <circle cx="422" cy="117" r="4" fill="#f59e0b"/>
        <circle cx="467" cy="82.5" r="4" fill="#f59e0b"/>
        <!-- Lecture inconnue -->
        <line x1="332" y1="100" x2="444" y2="100" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <line x1="444" y1="100" x2="444" y2="186" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 3"/>
        <circle cx="444" cy="100" r="4.8" fill="#f43f5e"/>
        <text x="326" y="104" text-anchor="end" fill="#f43f5e" font-size="11" font-weight="800">A_x</text>
        <text x="444" y="204" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">C_x</text>
        <text x="454" y="54" fill="#38bdf8" font-size="11.5" font-weight="800">Pente k = ε ℓ</text>
      `)
    },

    // 42. Courbe de titrage pH-métrique & méthode des tangentes
    "titrage-ph": {
      title: { fr: "Titrage pH-métrique d'un acide par une base forte : saut de pH et point $E$", en: "pH-Metric Acid-Base Titration Curve & Equivalence Point $E$" },
      caption: { fr: "À l'équivalence ($V = V_E$), le pH présente un point d'inflexion (pic de la dérivée $\\frac{d\\text{pH}}{dV}$) et les réactifs sont introduits en proportions stœchiométriques : $C_A V_A = C_B V_E$.", en: "At equivalence ($V = V_E$), $\\text{pH}(V)$ has an inflection point (maximum of $d\\text{pH}/dV$) with $C_A V_A = C_B V_E$." },
      svg: svgWrap(`
        <!-- Axes -->
        <line x1="72" y1="192" x2="520" y2="192" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="72" y1="192" x2="72" y2="26" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="526" y="196" fill="currentColor" font-size="12" font-weight="700">V_B</text>
        <text x="60" y="34" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">pH</text>
        <!-- Graduations pH -->
        <text x="64" y="114" text-anchor="end" fill="var(--text-secondary)" font-size="11">7</text>
        <line x1="68" y1="110" x2="76" y2="110" stroke="currentColor" stroke-width="1.4"/>
        <text x="64" y="46" text-anchor="end" fill="var(--text-secondary)" font-size="11">13</text>
        <text x="64" y="172" text-anchor="end" fill="var(--text-secondary)" font-size="11">2</text>
        <!-- Courbe derivee dpH/dV (pic rouge en arriere-plan) -->
        <path d="M 80 190 L 230 189 C 258 188, 272 170, 280 54 C 288 170, 302 188, 330 189 L 495 190" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="348" y="84" fill="#f43f5e" font-size="11.5" font-weight="700">Pic de dpH / dV</text>
        <!-- Courbe sigmoide pH(V) -->
        <path d="M 76 168 C 130 158, 210 150, 255 142 C 272 138, 276 118, 280 96 C 284 74, 290 58, 310 52 C 355 44, 430 42, 500 40" fill="none" stroke="#38bdf8" stroke-width="3.2"/>
        <!-- Demi-equivalence (pH = pKa) -->
        <line x1="72" y1="152" x2="176" y2="152" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="176" y1="152" x2="176" y2="192" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="176" cy="152" r="4.5" fill="#a855f7"/>
        <text x="176" y="210" text-anchor="middle" fill="#a855f7" font-size="11.5" font-weight="800">V_E / 2</text>
        <text x="128" y="144" fill="#a855f7" font-size="11.5" font-weight="800">pH = pK_a</text>
        <!-- Tangentes paralleles -->
        <line x1="210" y1="156" x2="318" y2="128" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="242" y1="68" x2="350" y2="40" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
        <!-- Point equivalence E -->
        <line x1="280" y1="96" x2="280" y2="192" stroke="#22c55e" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="72" y1="96" x2="280" y2="96" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="280" cy="96" r="5.5" fill="#22c55e"/>
        <text x="294" y="102" fill="#22c55e" font-size="12.5" font-weight="800">E (V_E, pH_E)</text>
        <text x="280" y="210" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="800">V_E</text>
        <!-- Encadre relation -->
        <rect x="355" y="114" width="166" height="58" rx="8" fill="rgba(34,197,94,0.12)" stroke="#22c55e" stroke-width="1.5"/>
        <text x="438" y="138" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="800">C_A V_A = C_B V_E</text>
        <text x="438" y="158" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Saut brusque de pH</text>
      `)
    },

    // 43. Diagramme de Clapeyron (P, v) d'un corps pur
    "clapeyron": {
      title: { fr: "Diagramme de Clapeyron $(P, v)$ d'un corps pur et théorème des moments", en: "Clapeyron $(P, v)$ Diagram of a Pure Substance & Lever Rule" },
      caption: { fr: "Sous la courbe de saturation (cloche $L+V$), une isotherme est un palier horizontal $P = P_{\\text{sat}}(T)$ et le titre en vapeur vaut $x_V = \\frac{v - v_L}{v_V - v_L}$.", en: "Inside the two-phase dome ($L+V$), isotherms are horizontal at $P_{\\text{sat}}(T)$ with vapor quality $x_V = (v - v_L)/(v_V - v_L)$." },
      svg: svgWrap(`
        <!-- Axes P vs v -->
        <line x1="68" y1="194" x2="520" y2="194" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <line x1="68" y1="194" x2="68" y2="24" stroke="currentColor" stroke-width="2" marker-end="url(#arr-txt)"/>
        <text x="526" y="198" fill="currentColor" font-size="12" font-weight="700">v</text>
        <text x="56" y="34" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">P</text>
        <!-- Cloche de saturation L+V -->
        <path d="M 118 190 C 122 104, 152 60, 210 60 C 288 60, 385 118, 455 190 Z" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.8"/>
        <!-- Point critique C -->
        <circle cx="210" cy="60" r="5.5" fill="#f43f5e"/>
        <text x="210" y="44" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">Point critique C</text>
        <!-- Isotherme supercritique (T > Tc) -->
        <path d="M 102 36 C 145 48, 250 68, 495 104" fill="none" stroke="#a855f7" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="452" y="92" fill="#a855f7" font-size="11" font-weight="700">T &gt; T_c</text>
        <!-- Isotherme d'Andrews (T < Tc) avec palier horizontal -->
        <path d="M 108 58 L 130 132 L 368 132 C 415 150, 455 162, 502 170" fill="none" stroke="#f59e0b" stroke-width="3"/>
        <!-- Points L, M, V sur le palier -->
        <circle cx="130" cy="132" r="4.8" fill="#22c55e"/>
        <circle cx="268" cy="132" r="5" fill="#f43f5e"/>
        <circle cx="368" cy="132" r="4.8" fill="#22c55e"/>
        <text x="122" y="122" text-anchor="end" fill="#22c55e" font-size="12" font-weight="800">L</text>
        <text x="268" y="120" text-anchor="middle" fill="#f43f5e" font-size="12" font-weight="800">M</text>
        <text x="380" y="124" fill="#22c55e" font-size="12" font-weight="800">V</text>
        <!-- Projections vL, v, vV -->
        <line x1="130" y1="132" x2="130" y2="194" stroke="#22c55e" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="268" y1="132" x2="268" y2="194" stroke="#f43f5e" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="368" y1="132" x2="368" y2="194" stroke="#22c55e" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="130" y="210" text-anchor="middle" fill="#22c55e" font-size="11.5" font-weight="700">v_L</text>
        <text x="268" y="210" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="800">v</text>
        <text x="368" y="210" text-anchor="middle" fill="#22c55e" font-size="11.5" font-weight="700">v_V</text>
        <!-- Zones -->
        <text x="90" y="160" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="700">Liquide</text>
        <text x="245" y="176" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Équilibre L + V</text>
        <text x="460" y="142" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="700">Vapeur sèche</text>
        <!-- Encadre theoreme des moments -->
        <rect x="334" y="24" width="204" height="50" rx="8" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="436" y="44" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="800">Théorème des moments</text>
        <text x="436" y="63" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">x_V = LM / LV = (v − v_L) / (v_V − v_L)</text>
      `)
    },

    // 44. Solide en rotation autour d'un axe fixe (moment d'inertie J_Delta)
    "solide-rotation": {
      title: { fr: "Dynamique d'un solide en rotation autour d'un axe fixe $\\Delta$ ($J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$)", en: "Rigid Body Rotation About a Fixed Axis $\\Delta$ ($J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$)" },
      caption: { fr: "Le théorème du moment cinétique scalaire donne $J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}})$, avec énergie cinétique $E_c = \\frac{1}{2} J_\\Delta \\dot{\\theta}^2$.", en: "Angular momentum theorem about fixed axis $\\Delta$: $J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$ and $E_c = \\frac{1}{2}J_\\Delta \\dot{\\theta}^2$." },
      svg: svgWrap(`
        <!-- Disque / Solide en rotation -->
        <circle cx="176" cy="116" r="78" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2.8"/>
        <circle cx="176" cy="116" r="7" fill="currentColor"/>
        <text x="164" y="136" text-anchor="end" fill="currentColor" font-size="12" font-weight="800">Axe Δ ⊙</text>
        <!-- Rayon r et angle theta -->
        <line x1="176" y1="116" x2="254" y2="116" stroke="var(--text-secondary)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="176" y1="116" x2="232" y2="62" stroke="#f59e0b" stroke-width="2.2"/>
        <path d="M 214 116 A 38 38 0 0 0 204 88" fill="none" stroke="#f59e0b" stroke-width="2"/>
        <text x="224" y="102" fill="#f59e0b" font-size="12.5" font-weight="800">θ</text>
        <text x="196" y="84" fill="#f59e0b" font-size="11.5" font-weight="700">R</text>
        <!-- Point P et force tangentielle F -->
        <circle cx="232" cy="62" r="5" fill="#f43f5e"/>
        <line x1="232" y1="62" x2="188" y2="18" stroke="#f43f5e" stroke-width="2.8" marker-end="url(#arr-red)"/>
        <text x="178" y="30" text-anchor="end" fill="#f43f5e" font-size="12.5" font-weight="800">F (bras de levier d)</text>
        <!-- Fleche rotation omega -->
        <path d="M 114 70 A 78 78 0 0 0 114 162" fill="none" stroke="#22c55e" stroke-width="2.6" marker-end="url(#arr-green)"/>
        <text x="72" y="120" text-anchor="middle" fill="#22c55e" font-size="12.5" font-weight="800">ω = θ̇</text>
        <!-- Encadre lois -->
        <rect x="304" y="30" width="236" height="170" rx="10" fill="rgba(56,189,248,0.10)" stroke="rgba(56,189,248,0.45)" stroke-width="1.6"/>
        <text x="422" y="54" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">Lois de rotation (axe Δ)</text>
        <text x="422" y="80" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">J_Δ · θ̈ = Σ M_Δ(F_ext)</text>
        <text x="422" y="106" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">L_Δ = J_Δ ω   ·   E_c = ½ J_Δ ω²</text>
        <text x="422" y="132" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">P = M_Δ · ω</text>
        <line x1="322" y1="146" x2="522" y2="146" stroke="var(--text-secondary)" stroke-width="1" opacity="0.4"/>
        <text x="422" y="166" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Disque plein : J_Δ = ½ m R²</text>
        <text x="422" y="185" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Cerceau : J_Δ = m R² · Tige (O) : ⅓ m L²</text>
      `)
    },

    // 45. Cristallographie : maille Cubique Faces Centrées (CFC)
    "cristallographie": {
      title: { fr: "Cristallographie : maille Cubique Faces Centrées (CFC) et compacité", en: "Crystallography: Face-Centered Cubic (FCC) Unit Cell & Packing" },
      caption: { fr: "Multiplicité $Z = 8\\times\\frac{1}{8} + 6\\times\\frac{1}{2} = 4$ atomes/maille, contact selon la diagonale d'une face $a\\sqrt{2} = 4R$ et compacité maximale $C = \\frac{\\pi\\sqrt{2}}{6} \\approx 0{,}74$.", en: "Multiplicity $Z = 4$ atoms/cell, face-diagonal contact $a\\sqrt{2} = 4R$, and close-packed density $C = \\pi\\sqrt{2}/6 \\approx 0.74$." },
      svg: svgWrap(`
        <!-- Cube en perspective cavaliere -->
        <!-- Face arriere -->
        <rect x="132" y="42" width="124" height="124" fill="none" stroke="var(--text-secondary)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <!-- Aretes fuyantes -->
        <line x1="88" y1="84" x2="132" y2="42" stroke="currentColor" stroke-width="1.6"/>
        <line x1="212" y1="84" x2="256" y2="42" stroke="currentColor" stroke-width="1.6"/>
        <line x1="212" y1="208" x2="256" y2="166" stroke="currentColor" stroke-width="1.6"/>
        <line x1="88" y1="208" x2="132" y2="166" stroke="var(--text-secondary)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <!-- Face avant -->
        <rect x="88" y="84" width="124" height="124" fill="rgba(56,189,248,0.08)" stroke="currentColor" stroke-width="2.2"/>
        <!-- Diagonale de contact sur la face avant -->
        <line x1="88" y1="208" x2="212" y2="84" stroke="#f59e0b" stroke-width="2.6"/>
        <text x="164" y="166" fill="#f59e0b" font-size="11.5" font-weight="800">a√2 = 4R</text>
        <!-- Parametre a -->
        <text x="150" y="224" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">Paramètre de maille a</text>
        <!-- 8 atomes aux sommets (bleus) -->
        <circle cx="88" cy="84" r="8" fill="#38bdf8" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="212" cy="84" r="8" fill="#38bdf8" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="88" cy="208" r="8" fill="#38bdf8" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="212" cy="208" r="8" fill="#38bdf8" stroke="currentColor" stroke-width="1.4"/>
        <circle cx="132" cy="42" r="7" fill="#38bdf8" opacity="0.75"/>
        <circle cx="256" cy="42" r="7" fill="#38bdf8" opacity="0.75"/>
        <circle cx="132" cy="166" r="7" fill="#38bdf8" opacity="0.55"/>
        <circle cx="256" cy="166" r="7" fill="#38bdf8" opacity="0.75"/>
        <!-- 6 atomes au centre des faces (verts / orange) -->
        <circle cx="150" cy="146" r="9" fill="#22c55e" stroke="currentColor" stroke-width="1.5"/>
        <circle cx="194" cy="104" r="7" fill="#22c55e" opacity="0.6"/>
        <circle cx="172" cy="63" r="7.5" fill="#22c55e" stroke="currentColor" stroke-width="1.2"/>
        <circle cx="172" cy="187" r="7.5" fill="#22c55e" opacity="0.7"/>
        <circle cx="110" cy="125" r="7.5" fill="#22c55e" opacity="0.75"/>
        <circle cx="234" cy="125" r="7.5" fill="#22c55e" stroke="currentColor" stroke-width="1.2"/>
        <!-- Encadre proprietes CFC -->
        <rect x="294" y="28" width="246" height="178" rx="10" fill="rgba(34,197,94,0.10)" stroke="rgba(34,197,94,0.45)" stroke-width="1.6"/>
        <text x="417" y="54" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">Maille CFC (Cu, Al, Ag, Au)</text>
        <text x="417" y="80" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Z = 8×(1/8) + 6×(1/2) = 4</text>
        <text x="417" y="106" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">Contact : a√2 = 4R</text>
        <text x="417" y="132" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Compacité C = π√2 / 6 ≈ 0,74</text>
        <text x="417" y="158" text-anchor="middle" fill="currentColor" font-size="11.5">Coordinence = 12 (compact)</text>
        <text x="417" y="182" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Masse volumique : ρ = Z·M / (N_A · a³)</text>
      `)
    }
  };

  function renderDiagramCard(diagramKey) {
    const d = DIAGRAMS[diagramKey];
    if (!d) return "";
    return `
      <div class="diagram-card">
        <div class="diagram-header">
          <div class="box-kicker" style="margin-bottom:0;">🔬 ${window.t("diagramTitle")} — ${window.MathUtils.renderMathHTML(window.bi(d.title))}</div>
          <span class="badge">${window.t("diagramBadge")}</span>
        </div>
        <div class="diagram-stage">${d.svg}</div>
        <div class="diagram-caption">${window.MathUtils.renderMathHTML(window.bi(d.caption))}</div>
      </div>
    `;
  }

  return {
    DIAGRAMS,
    renderDiagramCard
  };
})();
