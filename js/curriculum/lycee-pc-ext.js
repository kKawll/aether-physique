// Lycée Physique-Chimie Curriculum Extension: 8 additional chapters (2nde: 2, 1ère Spé: 3, Term Spé: 3)
// Aligned with Hatier Physique-Chimie 2nde (9782401058927), 1ère (9782401058699), Terminale (9782401073371)
window.CurriculumPCExt_Lycee = [
  // =========================================================================
  // SECONDE — 2 chapitres supplémentaires
  // =========================================================================
  {
    yearId: "seconde",
    themeId: "2nde-pc-chimie",
    chapter: {
      id: "2nde-pc-transformations",
      title: {
        fr: "Transformations physiques, chimiques et nucléaires",
        en: "Physical, Chemical & Nuclear Transformations"
      },
      subtitle: {
        fr: "Changements d'état, équations ajustées, réactif limitant et lois de Soddy",
        en: "Phase changes, balanced equations, limiting reactant & Soddy's laws"
      },
      diagram: "avancement",
      sections: [
        {
          title: {
            fr: "1. Distinguer transformations physique, chimique et nucléaire",
            en: "1. Physical, Chemical & Nuclear Transformations"
          },
          content: {
            fr: "**1. Transformation physique (changement d'état) :**\nLes espèces chimiques sont conservées, seul leur état physique change (ex. $\\text{H}_2\\text{O}_{(s)} \\rightarrow \\text{H}_2\\text{O}_{(l)}$). L'énergie thermique transférée vaut $Q = m \\cdot L$ (avec $L$ l'énergie massique de changement d'état en $\\text{J}\\cdot\\text{kg}^{-1}$). La fusion et la vaporisation sont **endothermiques** ($Q > 0$), la solidification et la liquéfaction sont **exothermiques** ($Q < 0$).\n\n**2. Transformation chimique et réactif limitant :**\nDes réactifs disparaissent pour former de nouveaux produits. L'équation ajustée respecte la **conservation des éléments chimiques** et de la **charge électrique** : $a\\,\\text{A} + b\\,\\text{B} \\rightarrow c\\,\\text{C} + d\\,\\text{D}$. Le **réactif limitant** est celui qui s'épuise en premier : c'est celui qui donne le plus petit rapport $\\frac{n_0(\\text{A})}{a}$ ou $\\frac{n_0(\\text{B})}{b}$.\n\n**3. Transformation nucléaire (lois de Soddy) :**\nLes noyaux changent de nature (fission, fusion, radioactivité) en conservant le nombre total de nucléons $A$ et le nombre de charges $Z$ :\n$$\\sum A_{\\text{réactifs}} = \\sum A_{\\text{produits}} \\quad \\text{et} \\quad \\sum Z_{\\text{réactifs}} = \\sum Z_{\\text{produits}}.$$",
            en: "**1. Physical transformation:** Species are conserved, only the phase changes; latent heat transfer is $Q = m L$. **2. Chemical transformation:** Atoms and total charge are conserved in $a\\,\\text{A} + b\\,\\text{B} \\rightarrow c\\,\\text{C} + d\\,\\text{D}$. The limiting reactant minimizes $n_0 / \\nu$. **3. Nuclear transformation:** Nuclei change while conserving mass number $A$ and atomic number $Z$ (Soddy's laws)."
          },
          tip: {
            fr: "Pour trouver le réactif limitant sans erreur, compare toujours les rapports $\\frac{n_0}{\\text{coefficient stœchiométrique}}$ — jamais les quantités $n_0$ brutes ! Et en nucléaire, vérifie séparément la somme des nombres en haut ($A$) et en bas ($Z$).",
            en: "Always compare $n_0 / \\text{stoichiometric coeff}$ to identify the limiting reactant, and check top ($A$) and bottom ($Z$) sums separately in nuclear reactions."
          },
          formula: "$$Q = m \\cdot L \\quad ; \\quad x_{\\max} = \\min\\left(\\frac{n_0(\\text{A})}{a},\\frac{n_0(\\text{B})}{b}\\right) \\quad ; \\quad \\sum A_i = \\sum A_f,\\; \\sum Z_i = \\sum Z_f$$",
          example: {
            problem: {
              fr: "On considère la combustion complète du méthane : $\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$. On introduit $n_0(\\text{CH}_4) = 3\\text{ mol}$ et $n_0(\\text{O}_2) = 4\\text{ mol}$. Déterminer le réactif limitant, $x_{\\max}$ et la quantité de $\\text{H}_2\\text{O}$ formée.",
              en: "Consider $\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$ with $n_0(\\text{CH}_4) = 3\\text{ mol}$ and $n_0(\\text{O}_2) = 4\\text{ mol}$. Find the limiting reactant, $x_{\\max}$, and moles of $\\text{H}_2\\text{O}$ formed."
            },
            steps: [
              {
                title: { fr: "Calculer les rapports initiaux", en: "Compute initial ratios" },
                detail: {
                  fr: "Pour $\\text{CH}_4$ : $\\frac{3}{1} = 3\\text{ mol}$. Pour $\\text{O}_2$ : $\\frac{4}{2} = 2\\text{ mol}$.",
                  en: "For $\\text{CH}_4$: $3/1 = 3\\text{ mol}$. For $\\text{O}_2$: $4/2 = 2\\text{ mol}$."
                }
              },
              {
                title: { fr: "Identifier le réactif limitant et $x_{\\max}$", en: "Identify limiting reactant and $x_{\\max}$" },
                detail: {
                  fr: "Comme $2 < 3$, le dioxygène $\\text{O}_2$ est le réactif limitant et $x_{\\max} = 2\\text{ mol}$.",
                  en: "Since $2 < 3$, $\\text{O}_2$ is limiting and $x_{\\max} = 2\\text{ mol}$."
                }
              },
              {
                title: { fr: "Déduire la quantité d'eau formée", en: "Find water formed" },
                detail: {
                  fr: "Le coefficient de $\\text{H}_2\\text{O}$ vaut $2$, donc $n_f(\\text{H}_2\\text{O}) = 2\\,x_{\\max} = 4\\text{ mol}$.",
                  en: "$n_f(\\text{H}_2\\text{O}) = 2\\,x_{\\max} = 4\\text{ mol}$."
                }
              }
            ],
            conclusion: {
              fr: "$\\text{O}_2$ est limitant, $x_{\\max} = 2\\text{ mol}$, et il se forme $4\\text{ mol}$ de $\\text{H}_2\\text{O}$.",
              en: "$\\text{O}_2$ is limiting, $x_{\\max} = 2\\text{ mol}$, forming $4\\text{ mol}$ of $\\text{H}_2\\text{O}$."
            }
          },
          exercises: [
            {
              question: { fr: "Énergie $Q$ (en $\\text{kJ}$) pour faire fondre $m = 2\\text{ kg}$ de glace ($L_{\\text{fus}} = 334\\text{ kJ}\\cdot\\text{kg}^{-1}$) ?", en: "Heat $Q$ ($\\text{kJ}$) to melt $2\\text{ kg}$ of ice ($L_{\\text{fus}} = 334\\text{ kJ/kg}$)?" },
              answers: ["668"],
              hint: { fr: "$Q = m \\cdot L_{\\text{fus}} = 2 \\times 334$.", en: "$2 \\times 334$." },
              solution: { fr: "$668\\text{ kJ}$.", en: "$668\\text{ kJ}$." }
            },
            {
              question: { fr: "Dans $2\\,\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\,\\text{H}_2\\text{O}$, avec $6\\text{ mol}$ de $\\text{H}_2$ et $5\\text{ mol}$ de $\\text{O}_2$, combien vaut $x_{\\max}$ (en $\\text{mol}$) ?", en: "In $2\\,\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\,\\text{H}_2\\text{O}$ with $6\\text{ mol}$ $\\text{H}_2$ and $5\\text{ mol}$ $\\text{O}_2$, find $x_{\\max}$." },
              answers: ["3"],
              hint: { fr: "$\\min(6/2,\\; 5/1) = 3$.", en: "$\\min(6/2, 5/1) = 3$." },
              solution: { fr: "$x_{\\max} = 3\\text{ mol}$.", en: "$3$." }
            },
            {
              question: { fr: "Pour la même réaction ($x_{\\max} = 3\\text{ mol}$), combien reste-t-il de $\\text{O}_2$ (en $\\text{mol}$) à l'état final ?", en: "In the previous reaction ($x_{\\max} = 3$), how many moles of $\\text{O}_2$ remain?" },
              answers: ["2"],
              hint: { fr: "$n_f(\\text{O}_2) = 5 - x_{\\max}$.", en: "$5 - 3$." },
              solution: { fr: "$2\\text{ mol}$.", en: "$2$." }
            },
            {
              question: { fr: "Ajuster la combustion du propane : $\\text{C}_3\\text{H}_8 + a\\,\\text{O}_2 \\rightarrow 3\\,\\text{CO}_2 + 4\\,\\text{H}_2\\text{O}$. Quelle est la valeur de $a$ ?", en: "Balance $\\text{C}_3\\text{H}_8 + a\\,\\text{O}_2 \\rightarrow 3\\,\\text{CO}_2 + 4\\,\\text{H}_2\\text{O}$. Find $a$." },
              answers: ["5"],
              hint: { fr: "Compter les atomes $\\text{O}$ à droite : $3\\times 2 + 4 = 10$.", en: "$6 + 4 = 10$ oxygen atoms, so $a = 5$." },
              solution: { fr: "$a = 5$.", en: "$5$." }
            },
            {
              question: { fr: "Fusion nucléaire : ${}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\rightarrow {}^{A}_{2}\\text{He} + {}^{1}_{0}\\text{n}$. Trouver le nombre de masse $A$.", en: "Fusion ${}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\rightarrow {}^{A}_{2}\\text{He} + {}^{1}_{0}\\text{n}$. Find $A$." },
              answers: ["4"],
              hint: { fr: "$2 + 3 = A + 1$.", en: "$5 - 1 = 4$." },
              solution: { fr: "$A = 4$.", en: "$4$." }
            },
            {
              question: { fr: "Désintégration $\\alpha$ : ${}^{238}_{92}\\text{U} \\rightarrow {}^{234}_{Z}\\text{Th} + {}^{4}_{2}\\text{He}$. Trouver $Z$.", en: "Alpha decay ${}^{238}_{92}\\text{U} \\rightarrow {}^{234}_{Z}\\text{Th} + {}^{4}_{2}\\text{He}$. Find $Z$." },
              answers: ["90"],
              hint: { fr: "$92 = Z + 2$.", en: "$92 - 2 = 90$." },
              solution: { fr: "$Z = 90$.", en: "$90$." }
            },
            {
              question: { fr: "Dans $\\text{N}_2 + 3\\,\\text{H}_2 \\rightarrow 2\\,\\text{NH}_3$, avec $4\\text{ mol}$ de $\\text{N}_2$ et $9\\text{ mol}$ de $\\text{H}_2$, quelle quantité de $\\text{NH}_3$ (en $\\text{mol}$) est produite ?", en: "In $\\text{N}_2 + 3\\,\\text{H}_2 \\rightarrow 2\\,\\text{NH}_3$ with $4\\text{ mol}$ $\\text{N}_2$ and $9\\text{ mol}$ $\\text{H}_2$, find moles of $\\text{NH}_3$ formed." },
              answers: ["6"],
              hint: { fr: "$x_{\\max} = \\min(4/1,\\; 9/3) = 3$, puis $n(\\text{NH}_3) = 2\\,x_{\\max}$.", en: "$x_{\\max} = 3$, $2 \\times 3 = 6$." },
              solution: { fr: "$6\\text{ mol}$.", en: "$6$." }
            },
            {
              question: { fr: "Quelle masse $m$ (en $\\text{kg}$) d'eau peut-on vaporiser avec $Q = 4520\\text{ kJ}$ sachant $L_{\\text{vap}} = 2260\\text{ kJ}\\cdot\\text{kg}^{-1}$ ?", en: "What mass $m$ ($\\text{kg}$) of water is vaporized by $4520\\text{ kJ}$ ($L_{\\text{vap}} = 2260\\text{ kJ/kg}$)?" },
              answers: ["2"],
              hint: { fr: "$m = Q / L_{\\text{vap}}$.", en: "$4520 / 2260$." },
              solution: { fr: "$2\\text{ kg}$.", en: "$2$." }
            },
            {
              question: { fr: "Fission : ${}^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\rightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + k\\,{}^{1}_{0}\\text{n}$. Combien de neutrons $k$ sont libérés ?", en: "Fission ${}^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\rightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + k\\,{}^{1}_{0}\\text{n}$. Find $k$." },
              answers: ["3"],
              hint: { fr: "$236 = 141 + 92 + k$.", en: "$236 - 233 = 3$." },
              solution: { fr: "$k = 3$.", en: "$3$." }
            },
            {
              question: { fr: "Dans $\\text{Fe} + 2\\,\\text{H}^+ \\rightarrow \\text{Fe}^{2+} + \\text{H}_2$, la charge totale à gauche vaut $+2$. Quelle est la charge totale à droite (nombre entier) ?", en: "In $\\text{Fe} + 2\\,\\text{H}^+ \\rightarrow \\text{Fe}^{2+} + \\text{H}_2$, what is the total charge on the right?" },
              answers: ["2", "+2"],
              hint: { fr: "La charge se conserve : $+2 + 0 = +2$.", en: "$+2$." },
              solution: { fr: "$+2$.", en: "$+2$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Énergie $Q$ (en $\\text{kJ}$) pour faire fondre $0{,}5\\text{ kg}$ de glace ($L_{\\text{fus}} = 334\\text{ kJ}\\cdot\\text{kg}^{-1}$) ?", en: "Heat $Q$ ($\\text{kJ}$) to melt $0.5\\text{ kg}$ ice ($L_{\\text{fus}} = 334\\text{ kJ/kg}$)?" },
          answers: ["167"],
          hint: { fr: "$0{,}5 \\times 334$.", en: "$167$." },
          solution: { fr: "$167\\text{ kJ}$.", en: "$167$." }
        },
        {
          question: { fr: "Dans $2\\,\\text{Al} + 3\\,\\text{Cl}_2 \\rightarrow 2\\,\\text{AlCl}_3$ avec $4\\text{ mol}$ de $\\text{Al}$ et $9\\text{ mol}$ de $\\text{Cl}_2$, que vaut $x_{\\max}$ ?", en: "In $2\\,\\text{Al} + 3\\,\\text{Cl}_2 \\rightarrow 2\\,\\text{AlCl}_3$ with $4\\text{ mol}$ $\\text{Al}$ and $9\\text{ mol}$ $\\text{Cl}_2$, find $x_{\\max}$." },
          answers: ["2"],
          hint: { fr: "$\\min(4/2,\\; 9/3) = 2$.", en: "$2$." },
          solution: { fr: "$2\\text{ mol}$.", en: "$2$." }
        },
        {
          question: { fr: "Désintégration $\\beta^-$ : ${}^{14}_{6}\\text{C} \\rightarrow {}^{14}_{Z}\\text{N} + {}^{0}_{-1}\\text{e}$. Trouver $Z$.", en: "Beta-minus decay ${}^{14}_{6}\\text{C} \\rightarrow {}^{14}_{Z}\\text{N} + {}^{0}_{-1}\\text{e}$. Find $Z$." },
          answers: ["7"],
          hint: { fr: "$6 = Z - 1$.", en: "$7$." },
          solution: { fr: "$Z = 7$.", en: "$7$." }
        },
        {
          question: { fr: "Combustion de l'éthanol : $\\text{C}_2\\text{H}_6\\text{O} + a\\,\\text{O}_2 \\rightarrow 2\\,\\text{CO}_2 + 3\\,\\text{H}_2\\text{O}$. Trouver $a$.", en: "Balance $\\text{C}_2\\text{H}_6\\text{O} + a\\,\\text{O}_2 \\rightarrow 2\\,\\text{CO}_2 + 3\\,\\text{H}_2\\text{O}$. Find $a$." },
          answers: ["3"],
          hint: { fr: "$1 + 2a = 4 + 3 = 7$.", en: "$a = 3$." },
          solution: { fr: "$a = 3$.", en: "$3$." }
        },
        {
          question: { fr: "Pour la fusion ${}^{2}_{1}\\text{H} + {}^{2}_{1}\\text{H} \\rightarrow {}^{3}_{2}\\text{He} + {}^{A}_{0}\\text{n}$, que vaut $A$ ?", en: "In ${}^{2}_{1}\\text{H} + {}^{2}_{1}\\text{H} \\rightarrow {}^{3}_{2}\\text{He} + {}^{A}_{0}\\text{n}$, find $A$." },
          answers: ["1"],
          hint: { fr: "$2 + 2 = 3 + A$.", en: "$1$." },
          solution: { fr: "$A = 1$.", en: "$1$." }
        }
      ]
    }
  },
  {
    yearId: "seconde",
    themeId: "2nde-pc-ondes-elec",
    chapter: {
      id: "2nde-pc-son",
      title: {
        fr: "Émission, propagation et perception d'un son",
        en: "Sound Emission, Propagation & Perception"
      },
      subtitle: {
        fr: "Vitesse du son, période $T$, fréquence $f = 1/T$, hauteur, timbre et niveau d'intensité",
        en: "Speed of sound, period $T$, frequency $f = 1/T$, pitch, timbre & sound level"
      },
      diagram: "onde-periodique",
      sections: [
        {
          title: {
            fr: "1. Propagation d'un signal sonore et caractéristiques perceptives",
            en: "1. Sound Propagation & Perceptual Properties"
          },
          content: {
            fr: "**1. Émission et propagation :**\nUn son est produit par la vibration d'un objet (corde, membrane) et amplifié par une caisse de résonance. C'est une **onde mécanique** qui a impérativement besoin d'un **milieu matériel** pour se propager (le son ne se propage pas dans le vide). Dans l'air à $20\\,^\\circ\\text{C}$, sa célérité vaut $v_{\\text{air}} \\approx 340\\text{ m}\\cdot\\text{s}^{-1}$ (et environ $1500\\text{ m}\\cdot\\text{s}^{-1}$ dans l'eau).\n\n**2. Signal périodique, hauteur et timbre :**\nLa **période** $T$ (en $\\text{s}$) est la plus petite durée au bout de laquelle le motif se répète identiquement. La **fréquence** vaut $f = \\frac{1}{T}$ (en $\\text{Hz}$).\n- L'oreille humaine perçoit les sons entre **$20\\text{ Hz}$ et $20\\,000\\text{ Hz}$** (en dessous : infrasons ; au-dessus : ultrasons).\n- La **hauteur** d'un son est liée à sa fréquence fondamentale $f$ (son grave = basse fréquence, son aigu = haute fréquence).\n- Le **timbre** dépend de la forme du signal (présence d'harmoniques).\n\n**3. Niveau d'intensité sonore :**\nLe niveau d'intensité sonore $L$ s'exprime en **décibels ($\\text{dB}$)** (seuil d'audibilité $0\\text{ dB}$, seuil de danger $85\\text{ dB}$, seuil de douleur $120\\text{ dB}$). Doubler l'intensité sonore (deux sources identiques) augmente le niveau de **$+3\\text{ dB}$**.",
            en: "**1. Propagation:** Sound is a mechanical wave requiring a material medium (no sound in vacuum), with $v_{\\text{air}} \\approx 340\\text{ m/s}$ at $20\\,^\\circ\\text{C}$. **2. Period & frequency:** $f = 1/T$ ($\\text{Hz}$). Human hearing spans $20\\text{ Hz}$ to $20\\text{ kHz}$. Pitch depends on $f$; timbre depends on waveform shape. **3. Sound level:** Measured in $\\text{dB}$; doubling sound intensity adds $+3\\text{ dB}$."
          },
          tip: {
            fr: "Dans un problème d'écho ou de sonar, le son fait un **aller-retour** ($2d = v \\cdot \\Delta t$), donc la distance à l'obstacle vaut $d = \\frac{v \\cdot \\Delta t}{2}$ ! Et pense à convertir $T$ en secondes ($1\\text{ ms} = 10^{-3}\\text{ s}$) avant de calculer $f = 1/T$.",
            en: "In echo/sonar problems, sound travels a round trip ($2d = v\\Delta t$), so $d = v\\Delta t / 2$! Convert milliseconds to seconds before computing $f = 1/T$."
          },
          formula: "$$v = \\frac{d}{\\Delta t} \\quad ; \\quad f = \\frac{1}{T} \\quad ; \\quad d_{\\text{écho}} = \\frac{v \\cdot \\Delta t}{2} \\quad ; \\quad L(2I) = L(I) + 3\\text{ dB}$$",
          example: {
            problem: {
              fr: "Un signal sonore périodique enregistré sur un oscilloscope montre $5$ motifs élémentaires sur une durée totale de $10\\text{ ms}$. Calculer la période $T$, la fréquence $f$, et déterminer si ce son est audible.",
              en: "A sound wave displays $5$ full periods in $10\\text{ ms}$. Compute period $T$, frequency $f$, and state whether it is audible."
            },
            steps: [
              {
                title: { fr: "Calculer la période $T$", en: "Compute period $T$" },
                detail: {
                  fr: "$5\\,T = 10\\text{ ms} \\implies T = 2\\text{ ms} = 2 \\times 10^{-3}\\text{ s}$.",
                  en: "$T = 10/5 = 2\\text{ ms} = 2 \\times 10^{-3}\\text{ s}$."
                }
              },
              {
                title: { fr: "Calculer la fréquence $f$", en: "Compute frequency $f$" },
                detail: {
                  fr: "$f = \\frac{1}{T} = \\frac{1}{2 \\times 10^{-3}} = 500\\text{ Hz}$.",
                  en: "$f = 1 / 0.002 = 500\\text{ Hz}$."
                }
              },
              {
                title: { fr: "Vérifier le domaine audible", en: "Check audible range" },
                detail: {
                  fr: "$20\\text{ Hz} \\le 500\\text{ Hz} \\le 20\\,000\\text{ Hz}$ : le son est bien audible.",
                  en: "$20\\text{ Hz} \\le 500\\text{ Hz} \\le 20\\,000\\text{ Hz}$: audible."
                }
              }
            ],
            conclusion: {
              fr: "$T = 2\\text{ ms}$ et $f = 500\\text{ Hz}$ (son audible).",
              en: "$T = 2\\text{ ms}$, $f = 500\\text{ Hz}$ (audible)."
            }
          },
          exercises: [
            {
              question: { fr: "Distance $d$ (en $\\text{m}$) parcourue par le son dans l'air ($v = 340\\text{ m}\\cdot\\text{s}^{-1}$) en $\\Delta t = 3\\text{ s}$ (ex. tonnerre) ?", en: "Distance $d$ ($\\text{m}$) traveled by sound in air ($340\\text{ m/s}$) in $3\\text{ s}$?" },
              answers: ["1020"],
              hint: { fr: "$d = 340 \\times 3$.", en: "$340 \\times 3$." },
              solution: { fr: "$1020\\text{ m}$.", en: "$1020$." }
            },
            {
              question: { fr: "Un son a une période $T = 0{,}004\\text{ s}$ ($4\\text{ ms}$). Calculer sa fréquence $f$ (en $\\text{Hz}$).", en: "Period $T = 4\\text{ ms}$. Find frequency $f$ ($\\text{Hz}$)." },
              answers: ["250"],
              hint: { fr: "$f = 1 / 0{,}004$.", en: "$1000 / 4$." },
              solution: { fr: "$250\\text{ Hz}$.", en: "$250$." }
            },
            {
              question: { fr: "Quelle est la fréquence $f$ (en $\\text{Hz}$) d'un signal sonore de période $T = 5\\text{ ms}$ ?", en: "Find the frequency $f$ ($\\text{Hz}$) of a sound with period $T = 5\\text{ ms}$." },
              answers: ["200"],
              hint: { fr: "$f = 1 / 0{,}005$.", en: "$1000 / 5$." },
              solution: { fr: "$200\\text{ Hz}$.", en: "$200$." }
            },
            {
              question: { fr: "Un sonar sous-marin ($v = 1500\\text{ m}\\cdot\\text{s}^{-1}$) reçoit l'écho du fond après $\\Delta t = 0{,}4\\text{ s}$. Profondeur $d$ (en $\\text{m}$) ?", en: "Sonar ($v = 1500\\text{ m/s}$) receives an echo after $0.4\\text{ s}$. Depth $d$ ($\\text{m}$)?" },
              answers: ["300"],
              hint: { fr: "Aller-retour : $d = v \\cdot \\Delta t / 2 = 1500 \\times 0{,}4 / 2$.", en: "$1500 \\times 0.4 / 2$." },
              solution: { fr: "$300\\text{ m}$.", en: "$300$." }
            },
            {
              question: { fr: "Sur un oscillogramme, $4$ périodes occupent $8\\text{ ms}$. Quelle est la période $T$ (en $\\text{ms}$) ?", en: "$4$ periods take $8\\text{ ms}$. What is period $T$ ($\\text{ms}$)?" },
              answers: ["2"],
              hint: { fr: "$8 / 4$.", en: "$2$." },
              solution: { fr: "$2\\text{ ms}$.", en: "$2$." }
            },
            {
              question: { fr: "Une enceinte produit un niveau sonore de $75\\text{ dB}$. Quel niveau (en $\\text{dB}$) produisent $2$ enceintes identiques ensemble ?", en: "One speaker produces $75\\text{ dB}$. What level ($\\text{dB}$) do $2$ identical speakers produce?" },
              answers: ["78"],
              hint: { fr: "Doubler l'intensité ajoute $+3\\text{ dB}$.", en: "$75 + 3$." },
              solution: { fr: "$78\\text{ dB}$.", en: "$78$." }
            },
            {
              question: { fr: "Un violon produit $70\\text{ dB}$. Quel niveau (en $\\text{dB}$) produisent $4$ violons identiques ($2 \\times 2$) ?", en: "One violin produces $70\\text{ dB}$. What level ($\\text{dB}$) do $4$ identical violins produce?" },
              answers: ["76"],
              hint: { fr: "Doubler deux fois : $+3 + 3 = +6\\text{ dB}$.", en: "$70 + 6$." },
              solution: { fr: "$76\\text{ dB}$.", en: "$76$." }
            },
            {
              question: { fr: "Un cri face à une falaise revient en écho après $\\Delta t = 2\\text{ s}$ ($v = 340\\text{ m}\\cdot\\text{s}^{-1}$). Distance de la falaise (en $\\text{m}$) ?", en: "A shout echoes back from a cliff after $2\\text{ s}$ ($v = 340\\text{ m/s}$). Distance to cliff ($\\text{m}$)?" },
              answers: ["340"],
              hint: { fr: "$d = 340 \\times 2 / 2$.", en: "$340$." },
              solution: { fr: "$340\\text{ m}$.", en: "$340$." }
            },
            {
              question: { fr: "Quelle est la période $T$ (en $\\text{ms}$) d'un signal sonore de fréquence $f = 1000\\text{ Hz}$ ?", en: "Period $T$ ($\\text{ms}$) of a $1000\\text{ Hz}$ sound?" },
              answers: ["1"],
              hint: { fr: "$T = 1/1000\\text{ s} = 1\\text{ ms}$.", en: "$1\\text{ ms}$." },
              solution: { fr: "$1\\text{ ms}$.", en: "$1$." }
            },
            {
              question: { fr: "Une chauve-souris émet des ultrasons à $f = 40\\,000\\text{ Hz}$. Quelle est la limite supérieure (en $\\text{kHz}$) d'audition humaine ?", en: "What is the upper frequency limit of human hearing (in $\\text{kHz}$)?" },
              answers: ["20"],
              hint: { fr: "$20\\,000\\text{ Hz} = 20\\text{ kHz}$.", en: "$20\\text{ kHz}$." },
              solution: { fr: "$20\\text{ kHz}$.", en: "$20$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Fréquence $f$ (en $\\text{Hz}$) d'un son de période $T = 2{,}5\\text{ ms}$ ?", en: "Frequency $f$ ($\\text{Hz}$) for $T = 2.5\\text{ ms}$?" },
          answers: ["400"],
          hint: { fr: "$1 / 0{,}0025$.", en: "$400$." },
          solution: { fr: "$400\\text{ Hz}$.", en: "$400$." }
        },
        {
          question: { fr: "Un éclair est vu, puis le tonnerre est entendu $5\\text{ s}$ plus tard ($v = 340\\text{ m}\\cdot\\text{s}^{-1}$). Distance de l'orage (en $\\text{m}$) ?", en: "Thunder arrives $5\\text{ s}$ after lightning ($v = 340\\text{ m/s}$). Storm distance ($\\text{m}$)?" },
          answers: ["1700"],
          hint: { fr: "$340 \\times 5$.", en: "$1700$." },
          solution: { fr: "$1700\\text{ m}$.", en: "$1700$." }
        },
        {
          question: { fr: "Écho ultrasonore dans l'air ($v = 340\\text{ m}\\cdot\\text{s}^{-1}$) reçu après $\\Delta t = 0{,}01\\text{ s}$. Distance de l'obstacle (en $\\text{m}$) ?", en: "Ultrasonic echo in air ($340\\text{ m/s}$) after $0.01\\text{ s}$. Obstacle distance ($\\text{m}$)?" },
          answers: ["1.7"],
          hint: { fr: "$340 \\times 0{,}01 / 2$.", en: "$1.7$." },
          solution: { fr: "$1{,}7\\text{ m}$.", en: "$1.7$." }
        },
        {
          question: { fr: "Deux machines identiques fonctionnent ensemble et produisent $83\\text{ dB}$. Quel est le niveau d'une seule machine (en $\\text{dB}$) ?", en: "Two identical machines produce $83\\text{ dB}$. What is the level of one machine ($\\text{dB}$)?" },
          answers: ["80"],
          hint: { fr: "$83 - 3$.", en: "$80$." },
          solution: { fr: "$80\\text{ dB}$.", en: "$80$." }
        },
        {
          question: { fr: "Vitesse du son dans le vide (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "Speed of sound in a vacuum (in $\\text{m/s}$)?" },
          answers: ["0"],
          hint: { fr: "Le son ne se propage pas dans le vide.", en: "$0$." },
          solution: { fr: "$0\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$0$." }
        }
      ]
    }
  },

  // =========================================================================
  // PREMIÈRE SPÉ — 3 chapitres supplémentaires
  // =========================================================================
  {
    yearId: "premiere",
    themeId: "1ere-pc-chimie",
    chapter: {
      id: "1ere-pc-polarite",
      title: {
        fr: "Schéma de Lewis, polarité, cohésion et solubilité",
        en: "Lewis Structure, Polarity, Cohesion & Solubility"
      },
      subtitle: {
        fr: "Doublets liants/non liants, géométrie VSEPR, électronégativité, liaisons hydrogène et solvants",
        en: "Bonding/lone pairs, VSEPR geometry, electronegativity, hydrogen bonds & solubility"
      },
      diagram: "vsepr",
      sections: [
        {
          title: {
            fr: "1. Schéma de Lewis, géométrie, polarité et cohésion des solides",
            en: "1. Lewis Diagrams, Geometry, Polarity & Cohesion"
          },
          content: {
            fr: "**1. Schéma de Lewis et règle de l'octet :**\nUn atome de valence $n_v$ forme des **doublets liants** (liaisons covalentes) et possède des **doublets non liants** pour atteindre un octet ($8$ électrons de valence, ou duet $= 2$ pour $\\text{H}$). En pratique : $\\text{C}$ ($4$ liaisons, $0$ non liant), $\\text{N}$ ($3$ liaisons, $1$ non liant), $\\text{O}$ ($2$ liaisons, $2$ non liants), $\\text{H}$ ($1$ liaison, $0$ non liant), halogènes $\\text{Cl},\\text{F}$ ($1$ liaison, $3$ non liants).\n\n**2. Géométrie (répulsion des doublets) et polarité :**\nLes doublets autour de l'atome central se repoussent au maximum : $4$ doublets liants $\\rightarrow$ **tétraédrique** ($\\text{CH}_4$, $109{,}5^\\circ$) ; $3$ liants + $1$ non liant $\\rightarrow$ **pyramidale** ($\\text{NH}_3$) ; $2$ liants + $2$ non liants $\\rightarrow$ **coudée** ($\\text{H}_2\\text{O}$) ; $2$ directions $\\rightarrow$ **linéaire** ($\\text{CO}_2$, $180^\\circ$).\nUne liaison $\\text{A}-\\text{B}$ est **polarisée** si $|\\chi(\\text{A}) - \\chi(\\text{B})| \\ge 0{,}4$. Une molécule est **polaire** si les barycentres des charges partielles positives ($\\delta^+$) et négatives ($\\delta^-$) ne sont pas confondus ($\\text{H}_2\\text{O}$ est polaire ; $\\text{CO}_2$ est apolaire par symétrie).\n\n**3. Cohésion, solubilité et espèces amphiphiles :**\n- Solides ioniques : cohésion par interaction électrostatique. Dissolution : **dissociation, solvatation, dispersion**.\n- Solides moléculaires : interactions de **Van der Waals** et **liaisons hydrogène** (entre un $\\text{H}$ lié à $\\text{O},\\text{N},\\text{F}$ et un doublet non liant de $\\text{O},\\text{N},\\text{F}$).\n- Règle d'or : un solvant polaire (eau) dissout les composés polaires/ioniques ; un solvant apolaire (cyclohexane) dissout les composés apolaires.",
            en: "**1. Lewis structure:** Atoms share bonding pairs and keep lone pairs to satisfy the duet ($\\text{H}$) or octet ($\\text{C}, \\text{N}, \\text{O}, \\text{Cl}$) rule. **2. VSEPR & Polarity:** Electron domains repel each other (tetrahedral $\\text{CH}_4$, pyramidal $\\text{NH}_3$, bent $\\text{H}_2\\text{O}$, linear $\\text{CO}_2$). A molecule is polar when the $\\delta^+$ and $\\delta^-$ charge centers do not coincide. **3. Cohesion & Solubility:** Ionic solids are held by electrostatic forces; molecular solids by Van der Waals and hydrogen bonds. Like dissolves like."
          },
          tip: {
            fr: "Une molécule peut avoir des liaisons **polarisées** tout en étant globalement **apolaire** si elle est symétrique ! C'est le piège classique de $\\text{CO}_2$ (linéaire) et $\\text{CCl}_4$ (tétraédrique).",
            en: "A molecule with polar bonds can still be nonpolar overall by symmetry — classic traps are linear $\\text{CO}_2$ and tetrahedral $\\text{CCl}_4$!"
          },
          formula: "$$n_{\\text{doublets}} = \\frac{1}{2}\\sum n_{v,i} \\quad ; \\quad \\Delta\\chi = |\\chi(\\text{A}) - \\chi(\\text{B})| \\ge 0{,}4 \\implies \\text{liaison polarisée}$$",
          example: {
            problem: {
              fr: "Établir le schéma de Lewis de la molécule d'eau $\\text{H}_2\\text{O}$ ($Z(\\text{H})=1$, $Z(\\text{O})=8$) et justifier qu'elle est polaire sachant $\\chi(\\text{O}) = 3{,}44$ et $\\chi(\\text{H}) = 2{,}20$.",
              en: "Draw the Lewis electron count for $\\text{H}_2\\text{O}$ ($Z(\\text{H})=1, Z(\\text{O})=8$) and show why it is polar given $\\chi(\\text{O})=3.44, \\chi(\\text{H})=2.20$."
            },
            steps: [
              {
                title: { fr: "Compter les électrons et doublets de valence", en: "Count valence electrons and pairs" },
                detail: {
                  fr: "$n_v = 2 \\times 1 + 6 = 8$ électrons, soit $4$ doublets : $2$ doublets liants $\\text{O}-\\text{H}$ et $2$ doublets non liants sur $\\text{O}$.",
                  en: "$8$ valence electrons $= 4$ pairs: $2$ bonding $\\text{O}-\\text{H}$ pairs and $2$ lone pairs on $\\text{O}$."
                }
              },
              {
                title: { fr: "Déterminer la géométrie", en: "Determine geometry" },
                detail: {
                  fr: "Les $4$ doublets autour de $\\text{O}$ adoptent un arrangement tétraédrique : la molécule $\\text{H}_2\\text{O}$ est donc **coudée**.",
                  en: "Four domains around $\\text{O}$ give a **bent** molecular shape."
                }
              },
              {
                title: { fr: "Conclure sur la polarité", en: "Conclude on polarity" },
                detail: {
                  fr: "$\\Delta\\chi = 3{,}44 - 2{,}20 = 1{,}24 \\ge 0{,}4$ : liaisons polarisées ($\\text{O}^{\\delta-}$, $\\text{H}^{\\delta+}$). Comme la molécule est coudée, les barycentres $G^+$ et $G^-$ ne coïncident pas : $\\text{H}_2\\text{O}$ est **polaire**.",
                  en: "$\\Delta\\chi = 1.24 \\ge 0.4$ and bent shape $\\implies$ charge centers do not coincide, so $\\text{H}_2\\text{O}$ is **polar**."
                }
              }
            ],
            conclusion: {
              fr: "$\\text{H}_2\\text{O}$ possède $2$ doublets liants, $2$ doublets non liants, une géométrie coudée et est fortement polaire.",
              en: "$\\text{H}_2\\text{O}$ has $2$ bonding pairs, $2$ lone pairs, bent geometry, and is strongly polar."
            }
          },
          exercises: [
            {
              question: { fr: "Nombre total d'électrons de valence dans la molécule d'ammoniac $\\text{NH}_3$ ($n_v(\\text{N})=5$, $n_v(\\text{H})=1$) ?", en: "Total valence electrons in $\\text{NH}_3$ ($n_v(\\text{N})=5, n_v(\\text{H})=1$)?" },
              answers: ["8"],
              hint: { fr: "$5 + 3 \\times 1$.", en: "$8$." },
              solution: { fr: "$8$ électrons de valence ($4$ doublets).", en: "$8$." }
            },
            {
              question: { fr: "Nombre de doublets **non liants** portés par l'atome d'azote dans $\\text{NH}_3$ ?", en: "Number of **lone pairs** on nitrogen in $\\text{NH}_3$?" },
              answers: ["1"],
              hint: { fr: "$4$ doublets au total dont $3$ liaisons $\\text{N}-\\text{H}$.", en: "$1$." },
              solution: { fr: "$1$ doublet non liant.", en: "$1$." }
            },
            {
              question: { fr: "Nombre total de doublets (liants + non liants) dans le dioxyde de carbone $\\text{CO}_2$ ($n_v(\\text{C})=4$, $n_v(\\text{O})=6$) ?", en: "Total electron pairs (bonding + lone) in $\\text{CO}_2$?" },
              answers: ["8"],
              hint: { fr: "$(4 + 2 \\times 6) / 2 = 16 / 2$.", en: "$8$." },
              solution: { fr: "$8$ doublets ($4$ liants + $4$ non liants).", en: "$8$." }
            },
            {
              question: { fr: "Nombre de doublets **non liants** au total dans la molécule de dichlore $\\text{Cl}_2$ ($n_v(\\text{Cl})=7$) ?", en: "Total **lone pairs** in $\\text{Cl}_2$ ($n_v(\\text{Cl})=7$)?" },
              answers: ["6"],
              hint: { fr: "Chaque $\\text{Cl}$ porte $3$ doublets non liants.", en: "$3 + 3 = 6$." },
              solution: { fr: "$6$ doublets non liants.", en: "$6$." }
            },
            {
              question: { fr: "Calculer $\\Delta\\chi = |\\chi(\\text{Cl}) - \\chi(\\text{H})|$ pour $\\text{HCl}$ avec $\\chi(\\text{Cl}) = 3{,}16$ et $\\chi(\\text{H}) = 2{,}20$.", en: "Compute $\\Delta\\chi$ for $\\text{HCl}$ with $\\chi(\\text{Cl})=3.16$ and $\\chi(\\text{H})=2.20$." },
              answers: ["0.96"],
              hint: { fr: "$3{,}16 - 2{,}20$.", en: "$0.96$." },
              solution: { fr: "$0{,}96$ (liaison fortement polarisée).", en: "$0.96$." }
            },
            {
              question: { fr: "La molécule linéaire $\\text{CO}_2$ est-elle polaire (1) ou apolaire (0) ?", en: "Is linear $\\text{CO}_2$ polar (1) or nonpolar (0)?" },
              answers: ["0"],
              hint: { fr: "Par symétrie, $G^+$ et $G^-$ sont confondus sur $\\text{C}$.", en: "$0$." },
              solution: { fr: "$0$ (apolaire).", en: "$0$." }
            },
            {
              question: { fr: "La molécule pyramidale $\\text{NH}_3$ est-elle polaire (1) ou apolaire (0) ?", en: "Is pyramidal $\\text{NH}_3$ polar (1) or nonpolar (0)?" },
              answers: ["1"],
              hint: { fr: "$G^+$ est au centre du triangle des $\\text{H}$, distinct de $\\text{N}$.", en: "$1$." },
              solution: { fr: "$1$ (polaire).", en: "$1$." }
            },
            {
              question: { fr: "Dans la dissolution $\\text{Fe}_2(\\text{SO}_4)_3 \\rightarrow 2\\,\\text{Fe}^{3+} + 3\\,\\text{SO}_4^{2-}$, si $C = 0{,}2\\text{ mol}\\cdot\\text{L}^{-1}$, calculer $[\\text{SO}_4^{2-}]$ (en $\\text{mol}\\cdot\\text{L}^{-1}$).", en: "In $\\text{Fe}_2(\\text{SO}_4)_3 \\rightarrow 2\\,\\text{Fe}^{3+} + 3\\,\\text{SO}_4^{2-}$ at $C = 0.2\\text{ mol/L}$, find $[\\text{SO}_4^{2-}]$." },
              answers: ["0.6"],
              hint: { fr: "$[\\text{SO}_4^{2-}] = 3\\,C$.", en: "$3 \\times 0.2$." },
              solution: { fr: "$0{,}6\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.6$." }
            },
            {
              question: { fr: "Nombre de doublets **liants** autour du carbone dans le méthanal $\\text{H}_2\\text{C}=\\text{O}$ ?", en: "Number of **bonding pairs** around carbon in formaldehyde $\\text{H}_2\\text{C}=\\text{O}$?" },
              answers: ["4"],
              hint: { fr: "$2$ liaisons simples $\\text{C}-\\text{H}$ + $1$ double liaison $\\text{C}=\\text{O}$.", en: "$4$." },
              solution: { fr: "$4$ doublets liants.", en: "$4$." }
            },
            {
              question: { fr: "Le diiode $\\text{I}_2$ (apolaire) est-il plus soluble dans l'eau (1) ou dans le cyclohexane apolaire (2) ?", en: "Is nonpolar $\\text{I}_2$ more soluble in water (1) or nonpolar cyclohexane (2)?" },
              answers: ["2"],
              hint: { fr: "Qui se ressemble s'assemble !", en: "$2$." },
              solution: { fr: "$2$ (cyclohexane).", en: "$2$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Nombre de doublets non liants sur l'atome d'oxygène dans l'éthanol $\\text{CH}_3\\text{CH}_2\\text{OH}$ ?", en: "Lone pairs on oxygen in ethanol $\\text{CH}_3\\text{CH}_2\\text{OH}$?" },
          answers: ["2"],
          hint: { fr: "L'oxygène forme $2$ liaisons et garde $2$ doublets non liants.", en: "$2$." },
          solution: { fr: "$2$.", en: "$2$." }
        },
        {
          question: { fr: "La molécule tétraédrique $\\text{CCl}_4$ est-elle polaire (1) ou apolaire (0) ?", en: "Is tetrahedral $\\text{CCl}_4$ polar (1) or nonpolar (0)?" },
          answers: ["0"],
          hint: { fr: "Symétrie tétraédrique parfaite.", en: "$0$." },
          solution: { fr: "$0$ (apolaire).", en: "$0$." }
        },
        {
          question: { fr: "Dissolution de $\\text{CaCl}_2$ à $C = 0{,}15\\text{ mol}\\cdot\\text{L}^{-1}$ : que vaut $[\\text{Cl}^-]$ (en $\\text{mol}\\cdot\\text{L}^{-1}$) ?", en: "Dissolving $\\text{CaCl}_2$ at $C = 0.15\\text{ mol/L}$: find $[\\text{Cl}^-]$." },
          answers: ["0.3"],
          hint: { fr: "$[\\text{Cl}^-] = 2\\,C$.", en: "$0.3$." },
          solution: { fr: "$0{,}3\\text{ mol}\\cdot\\text{L}^{-1}$.", en: "$0.3$." }
        },
        {
          question: { fr: "Écart d'électronégativité $\\Delta\\chi$ pour $\\text{C}-\\text{H}$ avec $\\chi(\\text{C}) = 2{,}55$ et $\\chi(\\text{H}) = 2{,}20$ ?", en: "Compute $\\Delta\\chi$ for $\\text{C}-\\text{H}$ ($\\chi(\\text{C})=2.55, \\chi(\\text{H})=2.20$)." },
          answers: ["0.35"],
          hint: { fr: "$2{,}55 - 2{,}20$ (donc liaison apolaire car $< 0{,}4$).", en: "$0.35$." },
          solution: { fr: "$0{,}35$.", en: "$0.35$." }
        },
        {
          question: { fr: "Nombre total d'électrons de valence dans la molécule $\\text{CH}_4$ ?", en: "Total valence electrons in $\\text{CH}_4$?" },
          answers: ["8"],
          hint: { fr: "$4 + 4 \\times 1$.", en: "$8$." },
          solution: { fr: "$8$.", en: "$8$." }
        }
      ]
    }
  },
  {
    yearId: "premiere",
    themeId: "1ere-pc-chimie",
    chapter: {
      id: "1ere-pc-chimie-orga",
      title: {
        fr: "Chimie organique : familles fonctionnelles et synthèses",
        en: "Organic Chemistry: Functional Groups & Synthesis"
      },
      subtitle: {
        fr: "Formules topologiques, alcools/aldéhydes/cétones/acides, spectroscopie IR, chauffage à reflux et rendement",
        en: "Skeletal formulas, functional groups, IR spectroscopy, reflux & synthesis yield"
      },
      diagram: "vsepr",
      sections: [
        {
          title: {
            fr: "1. Nomenclature, spectroscopie IR et rendement d'une synthèse",
            en: "1. Nomenclature, IR Spectroscopy & Synthesis Yield"
          },
          content: {
            fr: "**1. Familles fonctionnelles oxygénées et nomenclature IUPAC :**\n- **Alcool** ($-\\text{OH}$, suffixe *-ol*) : ex. propan-1-ol.\n- **Aldéhyde** ($-\\text{CHO}$ en bout de chaîne, suffixe *-al*) : ex. éthanal.\n- **Cétone** ($-\\text{CO}-$ en milieu de chaîne, suffixe *-one*) : ex. propanone.\n- **Acide carboxylique** ($-\\text{COOH}$, préfixe *acide* + suffixe *-oïque*) : ex. acide éthanoïque.\nPréfixes de chaîne principale : $1\\text{ C}$ = *méth-*, $2\\text{ C}$ = *éth-*, $3\\text{ C}$ = *prop-*, $4\\text{ C}$ = *but-*, $5\\text{ C}$ = *pent-*, $6\\text{ C}$ = *hex-*.\n\n**2. Identification par spectroscopie infrarouge (IR) :**\nOn repère les bandes d'absorption en nombre d'onde $\\sigma$ (en $\\text{cm}^{-1}$) :\n- $\\text{O}-\\text{H}$ alcool lié : bande **large et forte** vers $3200 - 3400\\text{ cm}^{-1}$.\n- $\\text{C}=\\text{O}$ (aldéhyde, cétone, acide, ester) : bande **fine et très intense** vers $1700 - 1750\\text{ cm}^{-1}$.\n\n**3. Protocole et rendement d'une synthèse organique :**\nLes 4 étapes clés : **transformation** (chauffage à reflux pour accélérer sans perte de matière), **isolement** (extraction liquide-liquide ou filtration Büchner), **purification** (recristallisation, distillation), **analyse** (CCM, température de fusion, IR). Le **rendement** $\\eta$ vaut :\n$$\\eta = \\frac{n_{\\text{exp}}}{n_{\\text{max}}} = \\frac{m_{\\text{exp}}}{m_{\\text{max}}} \\le 1 \\quad (\\text{souvent exprimé en }\\%).$$",
            en: "**1. Functional groups:** Alcohols ($-\\text{OH}$, *-ol*), aldehydes ($-\\text{CHO}$, *-al*), ketones ($-\\text{CO}-$, *-one*), carboxylic acids ($-\\text{COOH}$, *-oic acid*). **2. IR spectroscopy:** Broad $\\text{O}-\\text{H}$ band near $3200-3400\\text{ cm}^{-1}$; sharp intense $\\text{C}=\\text{O}$ band near $1700-1750\\text{ cm}^{-1}$. **3. Synthesis yield:** Reflux accelerates reactions without solvent loss; yield is $\\eta = n_{\\text{exp}} / n_{\\text{max}} = m_{\\text{exp}} / m_{\\text{max}}$."
          },
          tip: {
            fr: "Un rendement $\\eta$ est **toujours compris entre $0$ et $1$** ($0\\%$ à $100\\%$). Si tu trouves $\\eta > 100\\%$, c'est soit une erreur de calcul de $n_{\\text{max}}$, soit que le produit solide n'était pas encore sec !",
            en: "Yield $\\eta$ is always $\\le 100\\%$. Finding $> 100\\%$ in the lab usually means the isolated solid is still wet!"
          },
          formula: "$$\\eta = \\frac{n_{\\text{exp}}}{n_{\\text{max}}} = \\frac{m_{\\text{exp}}}{m_{\\text{max}}} \\quad ; \\quad R_f = \\frac{h_{\\text{tache}}}{h_{\\text{éluant}}} \\quad ; \\quad \\sigma(\\text{C}=\\text{O}) \\approx 1720\\text{ cm}^{-1}$$",
          example: {
            problem: {
              fr: "Lors de la synthèse d'un ester (masse molaire $M = 130\\text{ g}\\cdot\\text{mol}^{-1}$), l'avancement maximal est $x_{\\max} = 0{,}20\\text{ mol}$ et on recueille $m_{\\text{exp}} = 19{,}5\\text{ g}$ d'ester pur. Calculer le rendement $\\eta$ en pourcentage.",
              en: "In an ester synthesis ($M = 130\\text{ g/mol}$), $x_{\\max} = 0.20\\text{ mol}$ and $m_{\\text{exp}} = 19.5\\text{ g}$ is isolated. Compute the percentage yield $\\eta$."
            },
            steps: [
              {
                title: { fr: "Calculer la masse maximale théorique $m_{\\text{max}}$", en: "Compute theoretical mass $m_{\\text{max}}$" },
                detail: {
                  fr: "$m_{\\text{max}} = n_{\\text{max}} \\cdot M = 0{,}20 \\times 130 = 26\\text{ g}$.",
                  en: "$m_{\\text{max}} = 0.20 \\times 130 = 26\\text{ g}$."
                }
              },
              {
                title: { fr: "Calculer le rendement $\\eta$", en: "Compute yield $\\eta$" },
                detail: {
                  fr: "$\\eta = \\frac{m_{\\text{exp}}}{m_{\\text{max}}} = \\frac{19{,}5}{26} = 0{,}75 = 75\\%$.",
                  en: "$\\eta = 19.5 / 26 = 0.75 = 75\\%$."
                }
              }
            ],
            conclusion: {
              fr: "Le rendement de la synthèse est de $\\eta = 75\\%$.",
              en: "The synthesis yield is $\\eta = 75\\%$."
            }
          },
          exercises: [
            {
              question: { fr: "Combien d'atomes de carbone possède la chaîne principale du **butanal** ?", en: "How many carbons are in the main chain of **butanal**?" },
              answers: ["4"],
              hint: { fr: "Préfixe *but-* $= 4$ carbones.", en: "$4$." },
              solution: { fr: "$4$ atomes de carbone.", en: "$4$." }
            },
            {
              question: { fr: "Combien d'atomes de carbone au total dans le **2-méthylpropan-1-ol** ?", en: "Total carbon atoms in **2-methylpropan-1-ol**?" },
              answers: ["4"],
              hint: { fr: "Chaîne *prop-* ($3$) + ramification *méthyl-* ($1$).", en: "$3 + 1 = 4$." },
              solution: { fr: "$4$ atomes de carbone.", en: "$4$." }
            },
            {
              question: { fr: "Calculer la masse molaire $M$ (en $\\text{g}\\cdot\\text{mol}^{-1}$) de l'éthanol $\\text{C}_2\\text{H}_6\\text{O}$ ($\\text{C}=12, \\text{H}=1, \\text{O}=16$).", en: "Molar mass $M$ ($\\text{g/mol}$) of ethanol $\\text{C}_2\\text{H}_6\\text{O}$?" },
              answers: ["46"],
              hint: { fr: "$2\\times 12 + 6\\times 1 + 16$.", en: "$46$." },
              solution: { fr: "$46\\text{ g}\\cdot\\text{mol}^{-1}$.", en: "$46$." }
            },
            {
              question: { fr: "Calculer le rendement (en $\\%$) si $n_{\\text{exp}} = 0{,}16\\text{ mol}$ et $n_{\\text{max}} = 0{,}20\\text{ mol}$.", en: "Percentage yield if $n_{\\text{exp}} = 0.16\\text{ mol}$ and $n_{\\text{max}} = 0.20\\text{ mol}$?" },
              answers: ["80"],
              hint: { fr: "$(0{,}16 / 0{,}20) \\times 100$.", en: "$80\\%$." },
              solution: { fr: "$80\\%$.", en: "$80$." }
            },
            {
              question: { fr: "Masse expérimentale $m_{\\text{exp}}$ (en $\\text{g}$) obtenue si $m_{\\text{max}} = 40\\text{ g}$ et le rendement vaut $\\eta = 65\\%$ ?", en: "Experimental mass $m_{\\text{exp}}$ ($\\text{g}$) for $m_{\\text{max}} = 40\\text{ g}$ and $\\eta = 65\\%$?" },
              answers: ["26"],
              hint: { fr: "$40 \\times 0{,}65$.", en: "$26$." },
              solution: { fr: "$26\\text{ g}$.", en: "$26$." }
            },
            {
              question: { fr: "Sur une CCM, la tache migre de $h = 3{,}6\\text{ cm}$ et le front de l'éluant de $H = 6{,}0\\text{ cm}$. Calculer le rapport frontal $R_f$.", en: "On TLC, spot height $3.6\\text{ cm}$, solvent front $6.0\\text{ cm}$. Find $R_f$." },
              answers: ["0.6"],
              hint: { fr: "$3{,}6 / 6{,}0$.", en: "$0.6$." },
              solution: { fr: "$R_f = 0{,}6$.", en: "$0.6$." }
            },
            {
              question: { fr: "Combien d'atomes d'oxygène contient un acide carboxylique (comme l'acide éthanoïque $\\text{CH}_3\\text{COOH}$) ?", en: "How many oxygen atoms are in a carboxylic acid ($-\\text{COOH}$)?" },
              answers: ["2"],
              hint: { fr: "Groupe $-\\text{COOH}$.", en: "$2$." },
              solution: { fr: "$2$ atomes d'oxygène.", en: "$2$." }
            },
            {
              question: { fr: "Un composé a une bande IR forte et fine à $1715\\text{ cm}^{-1}$ et aucune bande large vers $3300\\text{ cm}^{-1}$. Est-ce un alcool (1) ou une cétone (2) ?", en: "IR shows a sharp band at $1715\\text{ cm}^{-1}$ and no broad $3300\\text{ cm}^{-1}$ band: alcohol (1) or ketone (2)?" },
              answers: ["2"],
              hint: { fr: "Présence de $\\text{C}=\\text{O}$, absence de $\\text{O}-\\text{H}$.", en: "$2$." },
              solution: { fr: "$2$ (cétone).", en: "$2$." }
            },
            {
              question: { fr: "On prélève $V = 20\\text{ mL}$ d'un alcool de masse volumique $\\rho = 0{,}80\\text{ g}\\cdot\\text{mL}^{-1}$. Calculer sa masse $m$ (en $\\text{g}$).", en: "Volume $20\\text{ mL}$ of an alcohol with density $0.80\\text{ g/mL}$. Find mass $m$ ($\\text{g}$)." },
              answers: ["16"],
              hint: { fr: "$m = \\rho \\cdot V = 0{,}80 \\times 20$.", en: "$16$." },
              solution: { fr: "$16\\text{ g}$.", en: "$16$." }
            },
            {
              question: { fr: "Masse molaire $M$ (en $\\text{g}\\cdot\\text{mol}^{-1}$) de l'acide éthanoïque $\\text{C}_2\\text{H}_4\\text{O}_2$ ($\\text{C}=12, \\text{H}=1, \\text{O}=16$) ?", en: "Molar mass $M$ ($\\text{g/mol}$) of ethanoic acid $\\text{C}_2\\text{H}_4\\text{O}_2$?" },
              answers: ["60"],
              hint: { fr: "$24 + 4 + 32$.", en: "$60$." },
              solution: { fr: "$60\\text{ g}\\cdot\\text{mol}^{-1}$.", en: "$60$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Rendement (en $\\%$) si on obtient $15\\text{ g}$ pour une masse théorique $m_{\\text{max}} = 25\\text{ g}$ ?", en: "Percentage yield if $15\\text{ g}$ is obtained out of $25\\text{ g}$ theoretical?" },
          answers: ["60"],
          hint: { fr: "$15 / 25 \\times 100$.", en: "$60$." },
          solution: { fr: "$60\\%$.", en: "$60$." }
        },
        {
          question: { fr: "Combien de carbones au total dans la **3-méthylpentan-2-one** ?", en: "Total carbon atoms in **3-methylpentan-2-one**?" },
          answers: ["6"],
          hint: { fr: "$5 + 1$.", en: "$6$." },
          solution: { fr: "$6$.", en: "$6$." }
        },
        {
          question: { fr: "Rapport frontal $R_f$ si la tache monte de $4{,}2\\text{ cm}$ et le front d'éluant de $7{,}0\\text{ cm}$ ?", en: "TLC $R_f$ for spot $4.2\\text{ cm}$ and front $7.0\\text{ cm}$?" },
          answers: ["0.6"],
          hint: { fr: "$4{,}2 / 7{,}0$.", en: "$0.6$." },
          solution: { fr: "$0{,}6$.", en: "$0.6$." }
        },
        {
          question: { fr: "Masse molaire $M$ (en $\\text{g}\\cdot\\text{mol}^{-1}$) de la propanone $\\text{C}_3\\text{H}_6\\text{O}$ ?", en: "Molar mass $M$ ($\\text{g/mol}$) of propanone $\\text{C}_3\\text{H}_6\\text{O}$?" },
          answers: ["58"],
          hint: { fr: "$36 + 6 + 16$.", en: "$58$." },
          solution: { fr: "$58\\text{ g}\\cdot\\text{mol}^{-1}$.", en: "$58$." }
        },
        {
          question: { fr: "Quel est le nombre maximal de liaisons covalentes formées par un atome de carbone neutre ?", en: "How many covalent bonds does a neutral carbon atom form?" },
          answers: ["4"],
          hint: { fr: "Le carbone est tétravalent.", en: "$4$." },
          solution: { fr: "$4$.", en: "$4$." }
        }
      ]
    }
  },
  {
    yearId: "premiere",
    themeId: "1ere-pc-meca-ondes",
    chapter: {
      id: "1ere-pc-champs-fluides",
      title: {
        fr: "Champs gravitationnel, électrostatique et statique des fluides",
        en: "Gravitational/Electric Fields & Fluid Statics"
      },
      subtitle: {
        fr: "Loi de Coulomb, champs $\\vec{G}$ et $\\vec{E}$, pression $P = F/S$, loi de Mariotte et hydrostatique",
        en: "Coulomb's law, fields $\\vec{G}$ & $\\vec{E}$, pressure $P = F/S$, Boyle-Mariotte & hydrostatics"
      },
      diagram: "archimede",
      sections: [
        {
          title: {
            fr: "1. Interactions fondamentales, champs et statique des fluides",
            en: "1. Fundamental Fields & Fluid Statics"
          },
          content: {
            fr: "**1. Champs gravitationnel et électrostatique :**\n- Une masse $M$ crée un champ gravitationnel $\\vec{G} = -G\\frac{M}{r^2}\\vec{u}_r$ (en $\\text{N}\\cdot\\text{kg}^{-1}$), et une masse $m$ subit $\\vec{F}_G = m\\,\\vec{G}$.\n- Une charge $q_A$ crée un champ électrostatique $\\vec{E} = k\\frac{q_A}{r^2}\\vec{u}_r$ (en $\\text{N}\\cdot\\text{C}^{-1}$ ou $\\text{V}\\cdot\\text{m}^{-1}$, $k \\approx 9{,}0 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\cdot\\text{C}^{-2}$), et une charge $q$ subit $\\vec{F}_e = q\\,\\vec{E}$. Entre deux plaques planes parallèles (condensateur plan) distantes de $d$ sous tension $U$, le champ est **uniforme** : $E = \\frac{U}{d}$.\n\n**2. Statique des fluides au repos :**\n- **Force pressante :** $F = P \\cdot S$ (pression $P$ en pascals $\\text{Pa}$, $1\\text{ bar} = 10^5\\text{ Pa}$).\n- **Loi de Boyle-Mariotte (gaz à $T$ constante) :** $P \\cdot V = \\text{cte}$.\n- **Loi fondamentale de la statique des fluides (fluide incompressible de masse volumique $\\rho$) :**\n$$P_B - P_A = \\rho \\cdot g \\cdot (z_A - z_B) = \\rho \\cdot g \\cdot h.$$",
            en: "**1. Fields:** Gravitational field $\\vec{F}_G = m\\vec{G}$ and electric field $\\vec{F}_e = q\\vec{E}$ (between parallel plates, $E = U/d$). **2. Fluid statics:** Pressure force $F = P S$; Boyle-Mariotte law $P V = \\text{const}$ at constant temperature; hydrostatic pressure $P(h) = P_0 + \\rho g h$."
          },
          tip: {
            fr: "Dans l'eau ($\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$, $g \\approx 10\\text{ m}\\cdot\\text{s}^{-2}$), la pression augmente de **$1\\text{ bar}$ ($10^5\\text{ Pa}$) tous les $10\\text{ m}$** de profondeur ! C'est un repère ultra-pratique pour vérifier tes calculs de plongée.",
            en: "In water, pressure increases by $1\\text{ bar}$ ($10^5\\text{ Pa}$) every $10\\text{ m}$ of depth — a great sanity check!"
          },
          formula: "$$\\vec{F}_e = q\\,\\vec{E} \\quad ; \\quad E = \\frac{U}{d} \\quad ; \\quad P \\cdot V = \\text{cte} \\quad ; \\quad P_B - P_A = \\rho\\,g\\,h$$",
          example: {
            problem: {
              fr: "Un plongeur descend à $h = 20\\text{ m}$ dans de l'eau de masse volumique $\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$, pression atmosphérique $P_0 = 1{,}0\\text{ bar} = 1{,}0\\times 10^5\\text{ Pa}$). Calculer la pression $P$ à $20\\text{ m}$ (en $\\text{bar}$) et le volume d'une bulle d'air qui occupait $V_0 = 6\\text{ mL}$ à la surface (à $T$ constante).",
              en: "A diver descends to $h = 20\\text{ m}$ in water ($\\rho = 1000\\text{ kg/m}^3, g = 10\\text{ m/s}^2, P_0 = 1.0\\text{ bar}$). Find the pressure $P$ in $\\text{bar}$ and the volume of a bubble that was $6\\text{ mL}$ at the surface."
            },
            steps: [
              {
                title: { fr: "Appliquer la loi fondamentale de la statique des fluides", en: "Apply hydrostatics law" },
                detail: {
                  fr: "$P = P_0 + \\rho\\,g\\,h = 1{,}0\\times 10^5 + 1000 \\times 10 \\times 20 = 3{,}0\\times 10^5\\text{ Pa} = 3{,}0\\text{ bar}$.",
                  en: "$P = 10^5 + 2\\times 10^5 = 3.0\\times 10^5\\text{ Pa} = 3.0\\text{ bar}$."
                }
              },
              {
                title: { fr: "Appliquer la loi de Boyle-Mariotte", en: "Apply Boyle-Mariotte law" },
                detail: {
                  fr: "$P_0 V_0 = P V \\implies V = \\frac{P_0 V_0}{P} = \\frac{1{,}0 \\times 6}{3{,}0} = 2\\text{ mL}$.",
                  en: "$V = 1.0 \\times 6 / 3.0 = 2\\text{ mL}$."
                }
              }
            ],
            conclusion: {
              fr: "À $20\\text{ m}$, $P = 3\\text{ bar}$ et la bulle a un volume $V = 2\\text{ mL}$.",
              en: "At $20\\text{ m}$, $P = 3\\text{ bar}$ and $V = 2\\text{ mL}$."
            }
          },
          exercises: [
            {
              question: { fr: "Champ électrique uniforme $E$ (en $\\text{V}\\cdot\\text{m}^{-1}$) entre deux plaques distantes de $d = 0{,}05\\text{ m}$ sous $U = 200\\text{ V}$ ?", en: "Uniform electric field $E$ ($\\text{V/m}$) across $d = 0.05\\text{ m}$ with $U = 200\\text{ V}$?" },
              answers: ["4000"],
              hint: { fr: "$E = U / d = 200 / 0{,}05$.", en: "$4000$." },
              solution: { fr: "$4000\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$4000$." }
            },
            {
              question: { fr: "Force électrostatique $F$ (en $\\text{N}$) sur une charge $q = 2\\times 10^{-3}\\text{ C}$ dans un champ $E = 5000\\text{ V}\\cdot\\text{m}^{-1}$ ?", en: "Electric force $F$ ($\\text{N}$) on $q = 2\\times 10^{-3}\\text{ C}$ in $E = 5000\\text{ V/m}$?" },
              answers: ["10"],
              hint: { fr: "$F = |q| E$.", en: "$10$." },
              solution: { fr: "$10\\text{ N}$.", en: "$10$." }
            },
            {
              question: { fr: "Force pressante $F$ (en $\\text{N}$) exercée par une pression $P = 10^5\\text{ Pa}$ sur une surface $S = 0{,}02\\text{ m}^2$ ?", en: "Pressure force $F$ ($\\text{N}$) from $P = 10^5\\text{ Pa}$ on $S = 0.02\\text{ m}^2$?" },
              answers: ["2000"],
              hint: { fr: "$F = P \\cdot S$.", en: "$2000$." },
              solution: { fr: "$2000\\text{ N}$.", en: "$2000$." }
            },
            {
              question: { fr: "Un gaz occupe $V_1 = 12\\text{ L}$ à $P_1 = 2\\text{ bar}$. Quel volume $V_2$ (en $\\text{L}$) occupe-t-il à $P_2 = 6\\text{ bar}$ (à $T$ constante) ?", en: "Gas has $V_1 = 12\\text{ L}$ at $2\\text{ bar}$. Find $V_2$ ($\\text{L}$) at $6\\text{ bar}$ (constant $T$)." },
              answers: ["4"],
              hint: { fr: "$V_2 = P_1 V_1 / P_2 = 24 / 6$.", en: "$4$." },
              solution: { fr: "$4\\text{ L}$.", en: "$4$." }
            },
            {
              question: { fr: "Pression absolue $P$ (en $\\text{bar}$) à $h = 30\\text{ m}$ de profondeur dans l'eau ($P_0 = 1\\text{ bar}$, $\\rho = 1000$, $g = 10$) ?", en: "Absolute pressure $P$ ($\\text{bar}$) at $30\\text{ m}$ depth in water ($P_0 = 1\\text{ bar}, \\rho=1000, g=10$)?" },
              answers: ["4"],
              hint: { fr: "$1 + 30/10$.", en: "$4$." },
              solution: { fr: "$4\\text{ bar}$.", en: "$4$." }
            },
            {
              question: { fr: "Si on double la distance $r$ entre deux charges ponctuelles, par combien est divisée la force de Coulomb ?", en: "If distance $r$ between two point charges doubles, Coulomb's force is divided by?" },
              answers: ["4"],
              hint: { fr: "Loi en $1/r^2$ : $2^2 = 4$.", en: "$4$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "Surpression hydrostatique $\\Delta P = \\rho g h$ (en $\\text{Pa}$) au fond d'un réservoir d'huile ($\\rho = 800\\text{ kg}\\cdot\\text{m}^{-3}$) de hauteur $h = 5\\text{ m}$ ($g = 10$) ?", en: "Hydrostatic gauge pressure $\\rho g h$ ($\\text{Pa}$) for $5\\text{ m}$ of oil ($\\rho = 800, g = 10$)?" },
              answers: ["40000"],
              hint: { fr: "$800 \\times 10 \\times 5$.", en: "$40000$." },
              solution: { fr: "$40\\,000\\text{ Pa}$.", en: "$40000$." }
            },
            {
              question: { fr: "Champ gravitationnel $G_0$ (en $\\text{N}\\cdot\\text{kg}^{-1}$) si une masse $m = 60\\text{ kg}$ subit un poids de $96\\text{ N}$ (sur la Lune) ?", en: "Gravitational field ($\\text{N/kg}$) if $60\\text{ kg}$ weighs $96\\text{ N}$ on the Moon?" },
              answers: ["1.6"],
              hint: { fr: "$96 / 60$.", en: "$1.6$." },
              solution: { fr: "$1{,}6\\text{ N}\\cdot\\text{kg}^{-1}$.", en: "$1.6$." }
            },
            {
              question: { fr: "Poussée d'Archimède $\\Pi = \\rho_{\\text{eau}} V g$ (en $\\text{N}$) sur un volume immergé $V = 0{,}004\\text{ m}^3$ dans l'eau ($\\rho = 1000$, $g = 10$) ?", en: "Buoyant force $\\rho V g$ ($\\text{N}$) on $V = 0.004\\text{ m}^3$ in water ($\\rho=1000, g=10$)?" },
              answers: ["40"],
              hint: { fr: "$1000 \\times 0{,}004 \\times 10$.", en: "$40$." },
              solution: { fr: "$40\\text{ N}$.", en: "$40$." }
            },
            {
              question: { fr: "Tension $U$ (en $\\text{V}$) entre deux plaques distantes de $d = 2\\text{ cm}$ ($0{,}02\\text{ m}$) créant un champ $E = 1500\\text{ V}\\cdot\\text{m}^{-1}$ ?", en: "Voltage $U$ ($\\text{V}$) across $2\\text{ cm}$ giving $E = 1500\\text{ V/m}$?" },
              answers: ["30"],
              hint: { fr: "$U = E \\cdot d = 1500 \\times 0{,}02$.", en: "$30$." },
              solution: { fr: "$30\\text{ V}$.", en: "$30$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Champ $E$ (en $\\text{V}\\cdot\\text{m}^{-1}$) entre deux plaques à $d = 0{,}04\\text{ m}$ sous $U = 120\\text{ V}$ ?", en: "$E$ ($\\text{V/m}$) for $U = 120\\text{ V}, d = 0.04\\text{ m}$?" },
          answers: ["3000"],
          hint: { fr: "$120 / 0{,}04$.", en: "$3000$." },
          solution: { fr: "$3000\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$3000$." }
        },
        {
          question: { fr: "Pression $P$ (en $\\text{bar}$) à $50\\text{ m}$ sous l'eau ($P_0 = 1\\text{ bar}, \\rho = 1000, g = 10$) ?", en: "Pressure ($\\text{bar}$) at $50\\text{ m}$ underwater?" },
          answers: ["6"],
          hint: { fr: "$1 + 5$.", en: "$6$." },
          solution: { fr: "$6\\text{ bar}$.", en: "$6$." }
        },
        {
          question: { fr: "Gaz à $P_1 = 3\\text{ bar}, V_1 = 8\\text{ L}$. Pression $P_2$ (en $\\text{bar}$) si on comprime à $V_2 = 2\\text{ L}$ (à $T$ constante) ?", en: "Gas at $3\\text{ bar}, 8\\text{ L}$ compressed to $2\\text{ L}$. Find $P_2$ ($\\text{bar}$)." },
          answers: ["12"],
          hint: { fr: "$3 \\times 8 / 2$.", en: "$12$." },
          solution: { fr: "$12\\text{ bar}$.", en: "$12$." }
        },
        {
          question: { fr: "Force pressante $F$ (en $\\text{N}$) pour $P = 2\\times 10^5\\text{ Pa}$ sur $S = 0{,}05\\text{ m}^2$ ?", en: "Pressure force $F$ ($\\text{N}$) for $2\\times 10^5\\text{ Pa}$ on $0.05\\text{ m}^2$?" },
          answers: ["10000"],
          hint: { fr: "$2\\times 10^5 \\times 0{,}05$.", en: "$10000$." },
          solution: { fr: "$10\\,000\\text{ N}$.", en: "$10000$." }
        },
        {
          question: { fr: "Si on triple la distance $r$ entre deux astres, par combien est divisée la force gravitationnelle ?", en: "If distance $r$ triples, gravitational force is divided by?" },
          answers: ["9"],
          hint: { fr: "$3^2 = 9$.", en: "$9$." },
          solution: { fr: "$9$.", en: "$9$." }
        }
      ]
    }
  },

  // =========================================================================
  // TERMINALE SPÉ — 3 chapitres supplémentaires
  // =========================================================================
  {
    yearId: "terminale",
    themeId: "term-pc-chimie",
    chapter: {
      id: "term-pc-nucleaire",
      title: {
        fr: "Radioactivité, décroissance nucléaire et datation",
        en: "Radioactivity, Nuclear Decay & Dating"
      },
      subtitle: {
        fr: "Désintégrations $\\alpha, \\beta^-, \\beta^+, \\gamma$, loi $N(t) = N_0 e^{-\\lambda t}$, demi-vie $t_{1/2}$ et activité $A$",
        en: "$\\alpha, \\beta^-, \\beta^+, \\gamma$ decay, $N(t) = N_0 e^{-\\lambda t}$, half-life $t_{1/2}$ & activity $A$"
      },
      diagram: "radioactivite",
      sections: [
        {
          title: {
            fr: "1. Loi de décroissance radioactive, activité et datation",
            en: "1. Radioactive Decay Law, Activity & Dating"
          },
          content: {
            fr: "**1. Types de désintégrations (lois de Soddy) :**\n- **$\\alpha$** : émission de ${}^{4}_{2}\\text{He}$ (noyaux lourds, $A > 200$).\n- **$\\beta^-$** : émission d'un électron ${}^{0}_{-1}\\text{e}$ (excès de neutrons, $n \\rightarrow p + e^-$).\n- **$\\beta^+$** : émission d'un positon ${}^{0}_{+1}\\text{e}$ (excès de protons, $p \\rightarrow n + e^+$).\n- **$\\gamma$** : désexcitation d'un noyau fils par émission d'un photon $\\gamma$ (sans changement de $A$ ni $Z$).\n\n**2. Équation différentielle et loi de décroissance :**\nLa désintégration est aléatoire, spontanée et inéluctable. Le nombre de noyaux radioactifs $N(t)$ vérifie :\n$$\\frac{dN}{dt} = -\\lambda\\,N(t) \\implies N(t) = N_0\\,e^{-\\lambda t}$$\n- **Activité** (en becquerels $\\text{Bq} = \\text{s}^{-1}$) : $A(t) = -\\frac{dN}{dt} = \\lambda\\,N(t) = A_0\\,e^{-\\lambda t}$.\n- **Temps de demi-vie** $t_{1/2}$ : durée au bout de laquelle la moitié des noyaux s'est désintégrée :\n$$t_{1/2} = \\frac{\\ln 2}{\\lambda} = \\tau\\,\\ln 2 \\quad \\left(\\text{avec } \\tau = \\frac{1}{\\lambda}\\right).$$\nAprès $k$ demi-vies ($t = k\\,t_{1/2}$), il reste $N = \\frac{N_0}{2^k}$.\n\n**3. Principe de la datation (ex. carbone 14) :**\n$$t = \\frac{t_{1/2}}{\\ln 2}\\ln\\left(\\frac{N_0}{N(t)}\\right) = \\frac{t_{1/2}}{\\ln 2}\\ln\\left(\\frac{A_0}{A(t)}\\right).$$",
            en: "**1. Decay modes:** $\\alpha$ (${}^{4}_{2}\\text{He}$), $\\beta^-$ (${}^{0}_{-1}\\text{e}$), $\\beta^+$ (${}^{0}_{+1}\\text{e}$), $\\gamma$ (photon de-excitation). **2. Decay law:** $N(t) = N_0 e^{-\\lambda t}$, activity $A(t) = \\lambda N(t) = A_0 e^{-\\lambda t}$ ($\\text{Bq}$), half-life $t_{1/2} = \\ln 2 / \\lambda$. After $k$ half-lives, $N = N_0 / 2^k$. **3. Dating:** $t = (t_{1/2}/\\ln 2)\\ln(A_0/A)$."
          },
          tip: {
            fr: "Retiens la règle des puissances de $2$ : après $1\\,t_{1/2} \\to 50\\%$, après $2\\,t_{1/2} \\to 25\\%$, après $3\\,t_{1/2} \\to 12{,}5\\%$, après $4\\,t_{1/2} \\to 6{,}25\\%$ ! Et attention aux unités : dans $A = \\lambda N$, $\\lambda$ doit être en $\\text{s}^{-1}$ pour avoir $A$ en $\\text{Bq}$.",
            en: "Memorize powers of $2$: $1\\,t_{1/2} \\to 1/2$, $2\\,t_{1/2} \\to 1/4$, $3\\,t_{1/2} \\to 1/8$, $4\\,t_{1/2} \\to 1/16$! Always use $\\lambda$ in $\\text{s}^{-1}$ for $A$ in $\\text{Bq}$."
          },
          formula: "$$N(t) = N_0 e^{-\\lambda t} \\quad ; \\quad A(t) = \\lambda N(t) \\quad ; \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda} \\quad ; \\quad t = \\frac{t_{1/2}}{\\ln 2}\\ln\\left(\\frac{A_0}{A}\\right)$$",
          example: {
            problem: {
              fr: "Un échantillon de bois ancien présente une activité en carbone 14 ($t_{1/2} = 5730\\text{ ans}$) égale à $A = 2{,}0\\text{ Bq}$, contre $A_0 = 16{,}0\\text{ Bq}$ pour un bois vivant de même masse. Déterminer l'âge $t$ de l'échantillon.",
              en: "An ancient wood sample has $^{14}\\text{C}$ activity $A = 2.0\\text{ Bq}$ vs $A_0 = 16.0\\text{ Bq}$ for living wood ($t_{1/2} = 5730\\text{ yr}$). Find its age $t$."
            },
            steps: [
              {
                title: { fr: "Calculer le rapport $A_0 / A$", en: "Compute $A_0 / A$" },
                detail: {
                  fr: "$\\frac{A_0}{A} = \\frac{16{,}0}{2{,}0} = 8 = 2^3$.",
                  en: "$A_0 / A = 16 / 2 = 8 = 2^3$."
                }
              },
              {
                title: { fr: "En déduire le nombre de demi-vies écoulées", en: "Deduce elapsed half-lives" },
                detail: {
                  fr: "$t = \\frac{t_{1/2}}{\\ln 2}\\ln(2^3) = 3\\,t_{1/2} = 3 \\times 5730 = 17\\,190\\text{ ans}$.",
                  en: "$t = 3\\,t_{1/2} = 3 \\times 5730 = 17\\,190\\text{ yr}$."
                }
              }
            ],
            conclusion: {
              fr: "L'échantillon de bois a un âge d'environ $17\\,190\\text{ ans}$.",
              en: "The wood sample is about $17\\,190\\text{ years}$ old."
            }
          },
          exercises: [
            {
              question: { fr: "Un échantillon contient $N_0 = 8000$ noyaux radioactifs. Combien en reste-t-il après $3$ demi-vies ?", en: "$N_0 = 8000$ nuclei. How many remain after $3$ half-lives?" },
              answers: ["1000"],
              hint: { fr: "$8000 / 2^3 = 8000 / 8$.", en: "$1000$." },
              solution: { fr: "$1000$ noyaux.", en: "$1000$." }
            },
            {
              question: { fr: "L'iode 131 a $t_{1/2} = 8\\text{ jours}$. Quelle durée (en jours) faut-il pour que son activité soit divisée par $16$ ?", en: "Iodine-131 has $t_{1/2} = 8\\text{ days}$. Time (days) for activity to drop by a factor of $16$?" },
              answers: ["32"],
              hint: { fr: "$16 = 2^4 \\implies 4 \\times 8$.", en: "$32$." },
              solution: { fr: "$32\\text{ jours}$.", en: "$32$." }
            },
            {
              question: { fr: "Calculer l'activité $A$ (en $\\text{Bq}$) d'un échantillon de $N = 10^{12}$ noyaux avec $\\lambda = 4\\times 10^{-9}\\text{ s}^{-1}$.", en: "Activity $A$ ($\\text{Bq}$) for $N = 10^{12}$ and $\\lambda = 4\\times 10^{-9}\\text{ s}^{-1}$?" },
              answers: ["4000"],
              hint: { fr: "$A = \\lambda N = 4\\times 10^3$.", en: "$4000$." },
              solution: { fr: "$4000\\text{ Bq}$.", en: "$4000$." }
            },
            {
              question: { fr: "Constante de temps $\\tau = 1/\\lambda$ (en $\\text{s}$) si $\\lambda = 0{,}02\\text{ s}^{-1}$ ?", en: "Time constant $\\tau = 1/\\lambda$ ($\\text{s}$) if $\\lambda = 0.02\\text{ s}^{-1}$?" },
              answers: ["50"],
              hint: { fr: "$1 / 0{,}02$.", en: "$50$." },
              solution: { fr: "$50\\text{ s}$.", en: "$50$." }
            },
            {
              question: { fr: "Désintégration $\\beta^+$ du fluor 18 : ${}^{18}_{9}\\text{F} \\rightarrow {}^{18}_{Z}\\text{O} + {}^{0}_{+1}\\text{e}$. Trouver $Z$.", en: "Beta-plus decay ${}^{18}_{9}\\text{F} \\rightarrow {}^{18}_{Z}\\text{O} + {}^{0}_{+1}\\text{e}$. Find $Z$." },
              answers: ["8"],
              hint: { fr: "$9 = Z + 1$.", en: "$8$." },
              solution: { fr: "$Z = 8$.", en: "$8$." }
            },
            {
              question: { fr: "Désintégration $\\alpha$ du radium : ${}^{226}_{88}\\text{Ra} \\rightarrow {}^{A}_{86}\\text{Rn} + {}^{4}_{2}\\text{He}$. Trouver $A$.", en: "Alpha decay ${}^{226}_{88}\\text{Ra} \\rightarrow {}^{A}_{86}\\text{Rn} + {}^{4}_{2}\\text{He}$. Find $A$." },
              answers: ["222"],
              hint: { fr: "$226 - 4$.", en: "$222$." },
              solution: { fr: "$A = 222$.", en: "$222$." }
            },
            {
              question: { fr: "Une source a $A_0 = 640\\text{ Bq}$ et $t_{1/2} = 6\\text{ h}$. Quelle est son activité (en $\\text{Bq}$) au bout de $24\\text{ h}$ ?", en: "$A_0 = 640\\text{ Bq}, t_{1/2} = 6\\text{ h}$. Activity ($\\text{Bq}$) after $24\\text{ h}$?" },
              answers: ["40"],
              hint: { fr: "$24 / 6 = 4$ demi-vies : $640 / 16$.", en: "$40$." },
              solution: { fr: "$40\\text{ Bq}$.", en: "$40$." }
            },
            {
              question: { fr: "Pour une demi-vie $t_{1/2} = 69{,}3\\text{ s}$ (avec $\\ln 2 \\approx 0{,}693$), quelle est la constante de temps $\\tau = t_{1/2}/\\ln 2$ (en $\\text{s}$) ?", en: "If $t_{1/2} = 69.3\\text{ s}$ ($\\ln 2 \\approx 0.693$), find $\\tau$ ($\\text{s}$)." },
              answers: ["100"],
              hint: { fr: "$69{,}3 / 0{,}693$.", en: "$100$." },
              solution: { fr: "$100\\text{ s}$.", en: "$100$." }
            },
            {
              question: { fr: "Quel pourcentage (en $\\%$) de noyaux se sont **désintégrés** au bout de $2$ demi-vies ?", en: "What percentage of nuclei have **decayed** after $2$ half-lives?" },
              answers: ["75"],
              hint: { fr: "Il en reste $25\\%$, donc $100 - 25 = 75\\%$ désintégrés.", en: "$75\\%$." },
              solution: { fr: "$75\\%$.", en: "$75$." }
            },
            {
              question: { fr: "Un fossile a un rapport $N(t)/N_0 = 1/4$ en ${}^{14}\\text{C}$ ($t_{1/2} = 5730\\text{ ans}$). Quel est son âge (en années) ?", en: "A fossil has $N(t)/N_0 = 1/4$ in ${}^{14}\\text{C}$ ($t_{1/2} = 5730\\text{ yr}$). Age in years?" },
              answers: ["11460"],
              hint: { fr: "$2 \\times 5730$.", en: "$11460$." },
              solution: { fr: "$11\\,460\\text{ ans}$.", en: "$11460$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Activité restante (en $\\text{Bq}$) après $3$ demi-vies pour $A_0 = 240\\text{ Bq}$ ?", en: "Remaining activity ($\\text{Bq}$) after $3$ half-lives for $A_0 = 240\\text{ Bq}$?" },
          answers: ["30"],
          hint: { fr: "$240 / 8$.", en: "$30$." },
          solution: { fr: "$30\\text{ Bq}$.", en: "$30$." }
        },
        {
          question: { fr: "Nombre de demi-vies nécessaires pour diviser $N_0$ par $32$ ?", en: "How many half-lives to divide $N_0$ by $32$?" },
          answers: ["5"],
          hint: { fr: "$2^5 = 32$.", en: "$5$." },
          solution: { fr: "$5$.", en: "$5$." }
        },
        {
          question: { fr: "Pour $\\lambda = 0{,}00693\\text{ s}^{-1}$ ($\\ln 2 \\approx 0{,}693$), trouver $t_{1/2}$ (en $\\text{s}$).", en: "For $\\lambda = 0.00693\\text{ s}^{-1}$, find $t_{1/2}$ ($\\text{s}$)." },
          answers: ["100"],
          hint: { fr: "$0{,}693 / 0{,}00693$.", en: "$100$." },
          solution: { fr: "$100\\text{ s}$.", en: "$100$." }
        },
        {
          question: { fr: "Dans ${}^{60}_{27}\\text{Co} \\rightarrow {}^{60}_{Z}\\text{Ni} + {}^{0}_{-1}\\text{e}$, trouver $Z$.", en: "In ${}^{60}_{27}\\text{Co} \\rightarrow {}^{60}_{Z}\\text{Ni} + {}^{0}_{-1}\\text{e}$, find $Z$." },
          answers: ["28"],
          hint: { fr: "$27 = Z - 1$.", en: "$28$." },
          solution: { fr: "$28$.", en: "$28$." }
        },
        {
          question: { fr: "Activité $A$ (en $\\text{Bq}$) pour $N = 5\\times 10^{10}$ noyaux et $\\lambda = 2\\times 10^{-8}\\text{ s}^{-1}$ ?", en: "Activity $A$ ($\\text{Bq}$) for $N = 5\\times 10^{10}$ and $\\lambda = 2\\times 10^{-8}\\text{ s}^{-1}$?" },
          answers: ["1000"],
          hint: { fr: "$5\\times 10^{10} \\times 2\\times 10^{-8}$.", en: "$1000$." },
          solution: { fr: "$1000\\text{ Bq}$.", en: "$1000$." }
        }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-pc-chimie",
    chapter: {
      id: "term-pc-piles-equilibres",
      title: {
        fr: "Équilibres chimiques, piles et électrolyse",
        en: "Chemical Equilibria, Galvanic Cells & Electrolysis"
      },
      subtitle: {
        fr: "Quotient de réaction $Q_r$, constante $K(T)$, critère d'évolution spontanée, pile Daniell et Faraday",
        en: "Reaction quotient $Q_r$, equilibrium constant $K(T)$, Daniell cell & Faraday's law"
      },
      diagram: "pile-daniell",
      sections: [
        {
          title: {
            fr: "1. Quotient de réaction, piles électrochimiques et électrolyse",
            en: "1. Reaction Quotient, Galvanic Cells & Electrolysis"
          },
          content: {
            fr: "**1. Quotient de réaction $Q_r$ et critère d'évolution spontanée :**\nPour $a\\,\\text{A}_{(aq)} + b\\,\\text{B}_{(aq)} \\rightleftharpoons c\\,\\text{C}_{(aq)} + d\\,\\text{D}_{(aq)}$, on définit (avec $c^\\circ = 1\\text{ mol}\\cdot\\text{L}^{-1}$, les solides et le solvant eau ayant une activité égale à $1$) :\n$$Q_r = \\frac{([\\text{C}]/c^\\circ)^c \\cdot ([\\text{D}]/c^\\circ)^d}{([\\text{A}]/c^\\circ)^a \\cdot ([\\text{B}]/c^\\circ)^b}.$$\nÀ l'équilibre, $Q_{r,\\text{éq}} = K(T)$. Si $Q_{r,i} < K$, le système évolue spontanément dans le **sens direct** ; si $Q_{r,i} > K$, dans le **sens inverse**.\n\n**2. Piles (évolution spontanée) et électrolyse (évolution forcée) :**\nDans toute cellule électrochimique :\n- **Anode** = siège de l'**oxydation** (perte d'$e^-$ ; pôle $-$ d'une pile, pôle $+$ d'un électrolyseur).\n- **Cathode** = siège de la **réduction** (gain d'$e^-$ ; pôle $+$ d'une pile, pôle $-$ d'un électrolyseur).\nExemple (pile Daniell $\\text{Zn}/\\text{Cu}$) : $\\text{Zn}_{(s)} + \\text{Cu}^{2+}_{(aq)} \\rightarrow \\text{Zn}^{2+}_{(aq)} + \\text{Cu}_{(s)}$.\n\n**3. Quantité d'électricité et constante de Faraday :**\n$$Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\quad \\text{avec } F = N_A \\cdot e \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}.$$",
            en: "**1. Reaction quotient:** $Q_r$ uses aqueous concentrations divided by $c^\\circ = 1\\text{ mol/L}$ (solids & water $= 1$). Spontaneous evolution goes forward if $Q_{r,i} < K(T)$, backward if $Q_{r,i} > K(T)$. **2. Cells & electrolysis:** Oxidation always occurs at the **anode**, reduction at the **cathode**. **3. Faraday's law:** $Q = I\\Delta t = n(e^-) F$ with $F \\approx 96\\,500\\text{ C/mol}$."
          },
          tip: {
            fr: "Retiens le moyen mnémotechnique absolu : **Anode = Oxydation** (deux voyelles) et **Cathode = Réduction** (deux consonnes) — valable aussi bien pour une **pile** que pour un **électrolyseur** !",
            en: "Remember **Anode = Oxidation** (vowels) and **Cathode = Reduction** (consonants) — true for both galvanic and electrolytic cells!"
          },
          formula: "$$Q_{r,i} < K \\implies \\text{sens direct} \\quad ; \\quad Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\quad ; \\quad F \\approx 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$$",
          example: {
            problem: {
              fr: "On réalise une électrolyse d'une solution de $\\text{Cu}^{2+}$ ($\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}_{(s)}$) avec un courant constant $I = 1{,}93\\text{ A}$ pendant $\\Delta t = 1000\\text{ s}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$, $M(\\text{Cu}) = 63{,}5\\text{ g}\\cdot\\text{mol}^{-1}$). Calculer la masse de cuivre déposée à la cathode.",
              en: "Electrolyze $\\text{Cu}^{2+}$ ($\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$) with $I = 1.93\\text{ A}$ for $1000\\text{ s}$ ($F = 96\\,500\\text{ C/mol}, M(\\text{Cu}) = 63.5\\text{ g/mol}$). Find the copper mass deposited."
            },
            steps: [
              {
                title: { fr: "Calculer la charge $Q$ et $n(e^-)$", en: "Compute charge $Q$ and $n(e^-)$" },
                detail: {
                  fr: "$Q = I \\cdot \\Delta t = 1{,}93 \\times 1000 = 1930\\text{ C}$, donc $n(e^-) = \\frac{1930}{96\\,500} = 0{,}020\\text{ mol}$.",
                  en: "$Q = 1930\\text{ C} \\implies n(e^-) = 0.020\\text{ mol}$."
                }
              },
              {
                title: { fr: "Relier $n(\\text{Cu})$ à $n(e^-)$", en: "Relate $n(\\text{Cu})$ to $n(e^-)$" },
                detail: {
                  fr: "Il faut $2\\text{ mol}$ d'électrons par mole de cuivre : $n(\\text{Cu}) = \\frac{n(e^-)}{2} = 0{,}010\\text{ mol}$.",
                  en: "$n(\\text{Cu}) = n(e^-)/2 = 0.010\\text{ mol}$."
                }
              },
              {
                title: { fr: "Calculer la masse déposée", en: "Compute deposited mass" },
                detail: {
                  fr: "$m(\\text{Cu}) = 0{,}010 \\times 63{,}5 = 0{,}635\\text{ g}$.",
                  en: "$m(\\text{Cu}) = 0.635\\text{ g}$."
                }
              }
            ],
            conclusion: {
              fr: "Une masse de $0{,}635\\text{ g}$ de cuivre se dépose à la cathode.",
              en: "$0.635\\text{ g}$ of copper deposits at the cathode."
            }
          },
          exercises: [
            {
              question: { fr: "Pour $\\text{Zn}_{(s)} + \\text{Cu}^{2+} \\rightleftharpoons \\text{Zn}^{2+} + \\text{Cu}_{(s)}$ avec $[\\text{Zn}^{2+}] = 0{,}20$ et $[\\text{Cu}^{2+}] = 0{,}05\\text{ mol}\\cdot\\text{L}^{-1}$, calculer $Q_r$.", en: "For $\\text{Zn}_{(s)} + \\text{Cu}^{2+} \\rightleftharpoons \\text{Zn}^{2+} + \\text{Cu}_{(s)}$ with $[\\text{Zn}^{2+}]=0.20, [\\text{Cu}^{2+}]=0.05$, find $Q_r$." },
              answers: ["4"],
              hint: { fr: "Les solides valent $1$ : $Q_r = [\\text{Zn}^{2+}] / [\\text{Cu}^{2+}]$.", en: "$0.20 / 0.05 = 4$." },
              solution: { fr: "$Q_r = 4$.", en: "$4$." }
            },
            {
              question: { fr: "Si $Q_{r,i} = 10^2$ et $K = 10^5$, le système évolue dans le sens direct (1) ou inverse (2) ?", en: "If $Q_{r,i} = 10^2$ and $K = 10^5$, does it shift forward (1) or backward (2)?" },
              answers: ["1"],
              hint: { fr: "$Q_{r,i} < K \\implies$ sens direct.", en: "$1$." },
              solution: { fr: "$1$ (sens direct).", en: "$1$." }
            },
            {
              question: { fr: "Charge électrique $Q$ (en $\\text{C}$) transférée par un courant $I = 0{,}5\\text{ A}$ pendant $\\Delta t = 400\\text{ s}$ ?", en: "Charge $Q$ ($\\text{C}$) for $I = 0.5\\text{ A}$ over $400\\text{ s}$?" },
              answers: ["200"],
              hint: { fr: "$Q = I \\cdot \\Delta t$.", en: "$200$." },
              solution: { fr: "$200\\text{ C}$.", en: "$200$." }
            },
            {
              question: { fr: "Quantité d'électrons $n(e^-)$ (en $\\text{mol}$) correspondant à $Q = 19\\,300\\text{ C}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$) ?", en: "Moles of electrons $n(e^-)$ for $Q = 19\\,300\\text{ C}$ ($F = 96\\,500$)?" },
              answers: ["0.2", "1/5"],
              hint: { fr: "$19\\,300 / 96\\,500$.", en: "$0.2$." },
              solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2$." }
            },
            {
              question: { fr: "Pour $\\text{Ag}^+ + e^- \\rightarrow \\text{Ag}_{(s)}$, si $n(e^-) = 0{,}05\\text{ mol}$, quelle quantité d'argent $n(\\text{Ag})$ (en $\\text{mol}$) se forme ?", en: "For $\\text{Ag}^+ + e^- \\rightarrow \\text{Ag}$ with $n(e^-) = 0.05\\text{ mol}$, find $n(\\text{Ag})$." },
              answers: ["0.05"],
              hint: { fr: "Rapport $1:1$.", en: "$0.05$." },
              solution: { fr: "$0{,}05\\text{ mol}$.", en: "$0.05$." }
            },
            {
              question: { fr: "Pour $\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}_{(s)}$, si $n(e^-) = 0{,}60\\text{ mol}$, quelle quantité d'aluminium $n(\\text{Al})$ (en $\\text{mol}$) se forme ?", en: "For $\\text{Al}^{3+} + 3e^- \\rightarrow \\text{Al}$ with $n(e^-) = 0.60\\text{ mol}$, find $n(\\text{Al})$." },
              answers: ["0.2", "1/5"],
              hint: { fr: "$0{,}60 / 3$.", en: "$0.2$." },
              solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2$." }
            },
            {
              question: { fr: "Une pile a une capacité $Q_{\\max} = 3600\\text{ C}$ et débite $I = 0{,}2\\text{ A}$. Quelle est sa durée de fonctionnement (en heures) ?", en: "A battery has $Q_{\\max} = 3600\\text{ C}$ and delivers $0.2\\text{ A}$. Runtime in hours?" },
              answers: ["5"],
              hint: { fr: "$\\Delta t = 3600 / 0{,}2 = 18\\,000\\text{ s} = 5\\text{ h}$.", en: "$5\\text{ h}$." },
              solution: { fr: "$5\\text{ h}$.", en: "$5$." }
            },
            {
              question: { fr: "Dans une pile Daniell, la borne positive ($+$) est-elle la cathode (1) ou l'anode (2) ?", en: "In a Daniell cell, is the positive terminal ($+$) the cathode (1) or anode (2)?" },
              answers: ["1"],
              hint: { fr: "Les électrons arrivent sur la borne $+$ où a lieu la réduction (cathode).", en: "$1$." },
              solution: { fr: "$1$ (cathode).", en: "$1$." }
            },
            {
              question: { fr: "Capacité maximale $Q_{\\max}$ (en $\\text{C}$) d'une pile où $n_{\\max}(e^-) = 0{,}10\\text{ mol}$ ($F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$) ?", en: "Max charge $Q_{\\max}$ ($\\text{C}$) for $n_{\\max}(e^-) = 0.10\\text{ mol}$ ($F = 96\\,500$)?" },
              answers: ["9650"],
              hint: { fr: "$0{,}10 \\times 96\\,500$.", en: "$9650$." },
              solution: { fr: "$9650\\text{ C}$.", en: "$9650$." }
            },
            {
              question: { fr: "Pour $\\text{Cu}_{(s)} + 2\\,\\text{Ag}^+ \\rightleftharpoons \\text{Cu}^{2+} + 2\\,\\text{Ag}_{(s)}$ avec $[\\text{Cu}^{2+}] = 0{,}10$ et $[\\text{Ag}^+] = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$, calculer $Q_r$.", en: "For $\\text{Cu} + 2\\,\\text{Ag}^+ \\rightleftharpoons \\text{Cu}^{2+} + 2\\,\\text{Ag}$ with $[\\text{Cu}^{2+}]=0.10, [\\text{Ag}^+]=0.10$, find $Q_r$." },
              answers: ["10"],
              hint: { fr: "$Q_r = [\\text{Cu}^{2+}] / [\\text{Ag}^+]^2 = 0{,}10 / 0{,}01$.", en: "$10$." },
              solution: { fr: "$Q_r = 10$.", en: "$10$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Si $Q_{r,i} = 50$ et $K = 10$, le système évolue dans le sens direct (1) ou inverse (2) ?", en: "If $Q_{r,i} = 50$ and $K = 10$: forward (1) or backward (2)?" },
          answers: ["2"],
          hint: { fr: "$Q_{r,i} > K \\implies$ sens inverse.", en: "$2$." },
          solution: { fr: "$2$ (sens inverse).", en: "$2$." }
        },
        {
          question: { fr: "Charge $Q$ (en $\\text{C}$) pour $I = 2\\text{ A}$ pendant $5\\text{ min}$ ($300\\text{ s}$) ?", en: "Charge $Q$ ($\\text{C}$) for $2\\text{ A}$ over $5\\text{ min}$?" },
          answers: ["600"],
          hint: { fr: "$2 \\times 300$.", en: "$600$." },
          solution: { fr: "$600\\text{ C}$.", en: "$600$." }
        },
        {
          question: { fr: "Quantité de $\\text{Cu}$ déposée (en $\\text{mol}$) si $n(e^-) = 0{,}40\\text{ mol}$ ($\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$) ?", en: "Moles of $\\text{Cu}$ deposited for $n(e^-) = 0.40\\text{ mol}$?" },
          answers: ["0.2", "1/5"],
          hint: { fr: "$0{,}40 / 2$.", en: "$0.2$." },
          solution: { fr: "$0{,}2\\text{ mol}$.", en: "$0.2$." }
        },
        {
          question: { fr: "Dans un électrolyseur, l'oxydation a-t-elle lieu à l'anode (1) ou à la cathode (2) ?", en: "In electrolysis, does oxidation occur at the anode (1) or cathode (2)?" },
          answers: ["1"],
          hint: { fr: "Toujours à l'anode !", en: "$1$." },
          solution: { fr: "$1$ (anode).", en: "$1$." }
        },
        {
          question: { fr: "Pour $n(e^-) = 0{,}04\\text{ mol}$ et $F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$, calculer $Q$ (en $\\text{C}$).", en: "Charge $Q$ ($\\text{C}$) for $n(e^-) = 0.04\\text{ mol}$ ($F = 96\\,500$)?" },
          answers: ["3860"],
          hint: { fr: "$0{,}04 \\times 96\\,500$.", en: "$3860$." },
          solution: { fr: "$3860\\text{ C}$.", en: "$3860$." }
        }
      ]
    }
  },
  {
    yearId: "terminale",
    themeId: "term-pc-physique",
    chapter: {
      id: "term-pc-orga-photon",
      title: {
        fr: "Synthèse organique, effet photoélectrique et lunette astronomique",
        en: "Organic Synthesis, Photoelectric Effect & Telescope"
      },
      subtitle: {
        fr: "Synthèse multi-étapes, photon $E = h\\nu$, travail d'extraction $W_0$ et grossissement $G = f'_1 / f'_2$",
        en: "Multi-step synthesis, photon energy $E = h\\nu$, work function $W_0$ & telescope magnification"
      },
      diagram: "photoelectrique",
      sections: [
        {
          title: {
            fr: "1. Photon, effet photoélectrique, lunette afocale et synthèse organique",
            en: "1. Photoelectric Effect, Afocal Telescope & Multi-step Synthesis"
          },
          content: {
            fr: "**1. Modèle du photon et effet photoélectrique :**\nUn rayonnement de fréquence $\\nu$ (longueur d'onde $\\lambda = c/\\nu$) est constitué de photons d'énergie :\n$$E = h\\nu = \\frac{h\\,c}{\\lambda} \\quad (h = 6{,}63\\times 10^{-34}\\text{ J}\\cdot\\text{s},\\; 1\\text{ eV} = 1{,}60\\times 10^{-19}\\text{ J}).$$\nL'extraction d'un électron d'un métal de travail d'extraction $W_0$ n'a lieu que si $E \\ge W_0$ (soit $\\nu \\ge \\nu_0 = W_0/h$). L'énergie cinétique maximale de l'électron émis vaut :\n$$E_{c,\\max} = h\\nu - W_0.$$\n\n**2. Lunette astronomique afocale :**\nAssociation d'un **objectif** convergent ($f'_1$ grande) et d'un **oculaire** convergent ($f'_2$ petite) tels que $F'_1$ et $F_2$ soient confondus (distance entre lentilles $L = f'_1 + f'_2$). Un objet à l'infini donne une image finale à l'infini avec un **grossissement** :\n$$G = \\frac{\\theta'}{\\theta} = \\frac{f'_1}{f'_2}.$$\n\n**3. Synthèse organique multi-étapes et chimie verte :**\nPour optimiser une synthèse (polymères, esters, amides), on utilise un excès d'un réactif, un catalyseur, un montage Dean-Stark (élimination d'eau) ou la protection de groupe. Le rendement global d'une synthèse en $n$ étapes est le **produit des rendements** : $\\eta_{\\text{global}} = \\eta_1 \\times \\eta_2 \\times \\dots \\times \\eta_n$.",
            en: "**1. Photoelectric effect:** Photon energy $E = h\\nu = hc/\\lambda$. Electron emission requires $h\\nu \\ge W_0$, giving $E_{c,\\max} = h\\nu - W_0$. **2. Afocal telescope:** Objective ($f'_1$) and eyepiece ($f'_2$) separated by $f'_1 + f'_2$ give angular magnification $G = f'_1 / f'_2$. **3. Multi-step synthesis:** Overall yield is the product $\\eta_{\\text{tot}} = \\eta_1 \\cdot \\eta_2 \\cdots \\eta_n$."
          },
          tip: {
            fr: "Dans l'effet photoélectrique, augmenter l'intensité lumineuse (sans changer $\\nu$) augmente le **nombre** d'électrons émis, mais ne change jamais $E_{c,\\max}$ ! Et pour une synthèse en $2$ étapes à $80\\%$ chacune, le rendement global vaut $0{,}8 \\times 0{,}8 = 64\\%$ (jamais la moyenne).",
            en: "Higher light intensity increases photoelectron count, not $E_{c,\\max}$! And multi-step yields multiply: $0.8 \\times 0.8 = 0.64 = 64\\%$."
          },
          formula: "$$E = h\\nu = \\frac{hc}{\\lambda} \\quad ; \\quad E_{c,\\max} = h\\nu - W_0 \\quad ; \\quad G = \\frac{f'_1}{f'_2} \\quad ; \\quad \\eta_{\\text{global}} = \\prod \\eta_k$$",
          example: {
            problem: {
              fr: "On éclaire une plaque de potassium ($W_0 = 2{,}3\\text{ eV}$) avec des photons d'énergie $E = 3{,}1\\text{ eV}$. Calculer $E_{c,\\max}$ en $\\text{eV}$. Par ailleurs, une lunette afocale a $f'_1 = 900\\text{ mm}$ et $f'_2 = 15\\text{ mm}$ : calculer son grossissement $G$ et son encombrement $L$.",
              en: "Photons of $E = 3.1\\text{ eV}$ strike potassium ($W_0 = 2.3\\text{ eV}$): find $E_{c,\\max}$ ($\\text{eV}$). An afocal telescope has $f'_1 = 900\\text{ mm}, f'_2 = 15\\text{ mm}$: find $G$ and length $L$."
            },
            steps: [
              {
                title: { fr: "Calculer l'énergie cinétique maximale", en: "Compute $E_{c,\\max}$" },
                detail: {
                  fr: "Comme $E = 3{,}1\\text{ eV} > W_0 = 2{,}3\\text{ eV}$, l'effet a lieu et $E_{c,\\max} = 3{,}1 - 2{,}3 = 0{,}8\\text{ eV}$.",
                  en: "$E_{c,\\max} = 3.1 - 2.3 = 0.8\\text{ eV}$."
                }
              },
              {
                title: { fr: "Calculer $G$ et $L$ de la lunette afocale", en: "Compute $G$ and $L$" },
                detail: {
                  fr: "$G = \\frac{f'_1}{f'_2} = \\frac{900}{15} = 60$ et $L = f'_1 + f'_2 = 915\\text{ mm}$.",
                  en: "$G = 900 / 15 = 60$ and $L = 915\\text{ mm}$."
                }
              }
            ],
            conclusion: {
              fr: "$E_{c,\\max} = 0{,}8\\text{ eV}$ ; la lunette a un grossissement $G = 60$ et une longueur $L = 915\\text{ mm}$.",
              en: "$E_{c,\\max} = 0.8\\text{ eV}$, $G = 60$, $L = 915\\text{ mm}$."
            }
          },
          exercises: [
            {
              question: { fr: "Un photon a une énergie $E = 4{,}5\\text{ eV}$ et frappe un métal de travail d'extraction $W_0 = 2{,}1\\text{ eV}$. Calculer $E_{c,\\max}$ (en $\\text{eV}$).", en: "Photon $E = 4.5\\text{ eV}$, metal $W_0 = 2.1\\text{ eV}$. Find $E_{c,\\max}$ ($\\text{eV}$)." },
              answers: ["2.4"],
              hint: { fr: "$4{,}5 - 2{,}1$.", en: "$2.4$." },
              solution: { fr: "$2{,}4\\text{ eV}$.", en: "$2.4$." }
            },
            {
              question: { fr: "Convertir $E = 5\\text{ eV}$ en joules ($10^{-19}\\text{ J}$) : donner la valeur de $a$ dans $E = a \\times 10^{-19}\\text{ J}$ ($1\\text{ eV} = 1{,}6\\times 10^{-19}\\text{ J}$).", en: "Convert $5\\text{ eV}$ to $a \\times 10^{-19}\\text{ J}$. Find $a$." },
              answers: ["8"],
              hint: { fr: "$5 \\times 1{,}6$.", en: "$8$." },
              solution: { fr: "$8 \\times 10^{-19}\\text{ J}$ ($a = 8$).", en: "$8$." }
            },
            {
              question: { fr: "Lunette astronomique afocale avec $f'_1 = 1200\\text{ mm}$ et $f'_2 = 20\\text{ mm}$. Calculer le grossissement $G$.", en: "Afocal telescope with $f'_1 = 1200\\text{ mm}, f'_2 = 20\\text{ mm}$. Find $G$." },
              answers: ["60"],
              hint: { fr: "$G = 1200 / 20$.", en: "$60$." },
              solution: { fr: "$G = 60$.", en: "$60$." }
            },
            {
              question: { fr: "Distance $L$ (en $\\text{cm}$) séparant l'objectif ($f'_1 = 80\\text{ cm}$) et l'oculaire ($f'_2 = 4\\text{ cm}$) d'une lunette afocale ?", en: "Length $L$ ($\\text{cm}$) between objective ($80\\text{ cm}$) and eyepiece ($4\\text{ cm}$)?" },
              answers: ["84"],
              hint: { fr: "$L = f'_1 + f'_2$.", en: "$84$." },
              solution: { fr: "$84\\text{ cm}$.", en: "$84$." }
            },
            {
              question: { fr: "On observe la Lune sous un diamètre apparent $\\theta = 0{,}5^\\circ$ avec une lunette de grossissement $G = 40$. Quel est l'angle $\\theta'$ (en degrés) ?", en: "Moon subtends $\\theta = 0.5^\\circ$, observed with $G = 40$. Find $\\theta'$ (degrees)." },
              answers: ["20"],
              hint: { fr: "$\\theta' = G \\cdot \\theta = 40 \\times 0{,}5$.", en: "$20$." },
              solution: { fr: "$20^\\circ$.", en: "$20$." }
            },
            {
              question: { fr: "Une synthèse organique comporte $2$ étapes de rendements $80\\%$ et $75\\%$. Calculer le rendement global (en $\\%$).", en: "A 2-step synthesis has yields $80\\%$ and $75\\%$. Find overall percentage yield." },
              answers: ["60"],
              hint: { fr: "$0{,}80 \\times 0{,}75 = 0{,}60$.", en: "$60$." },
              solution: { fr: "$60\\%$.", en: "$60$." }
            },
            {
              question: { fr: "Un panneau photovoltaïque de surface $S = 2\\text{ m}^2$ reçoit une puissance surfacique $I = 500\\text{ W}\\cdot\\text{m}^{-2}$ avec un rendement $\\eta = 20\\%$. Puissance électrique fournie (en $\\text{W}$) ?", en: "Solar panel ($S = 2\\text{ m}^2$, irradiance $500\\text{ W/m}^2$, $\\eta = 20\\%$). Electric power ($\\text{W}$)?" },
              answers: ["200"],
              hint: { fr: "$P_{\\text{élec}} = 0{,}20 \\times 500 \\times 2$.", en: "$200$." },
              solution: { fr: "$200\\text{ W}$.", en: "$200$." }
            },
            {
              question: { fr: "Si des photons d'énergie $E = 2{,}0\\text{ eV}$ éclairent du zinc ($W_0 = 4{,}3\\text{ eV}$), combien d'électrons sont extraits ?", en: "If $2.0\\text{ eV}$ photons strike zinc ($W_0 = 4.3\\text{ eV}$), how many electrons are emitted?" },
              answers: ["0"],
              hint: { fr: "$E < W_0$ : aucun effet photoélectrique !", en: "$0$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Quelle est la puissance (en $\\text{mW}$) d'un faisceau laser émettant $10^{16}$ photons par seconde d'énergie $E = 3\\times 10^{-19}\\text{ J}$ chacun ?", en: "Power (in $\\text{mW}$) of a laser emitting $10^{16}$ photons/s each of energy $3\\times 10^{-19}\\text{ J}$?" },
              answers: ["3"],
              hint: { fr: "$10^{16} \\times 3\\times 10^{-19} = 3\\times 10^{-3}\\text{ W} = 3\\text{ mW}$.", en: "$3\\text{ mW}$." },
              solution: { fr: "$3\\text{ mW}$.", en: "$3$." }
            },
            {
              question: { fr: "Une synthèse en $3$ étapes a des rendements de $90\\%$, $80\\%$ et $50\\%$. Rendement global (en $\\%$) ?", en: "3-step synthesis with yields $90\\%, 80\\%, 50\\%$. Overall percentage yield?" },
              answers: ["36"],
              hint: { fr: "$0{,}9 \\times 0{,}8 \\times 0{,}5 = 0{,}36$.", en: "$36$." },
              solution: { fr: "$36\\%$.", en: "$36$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Énergie $E_{c,\\max}$ (en $\\text{eV}$) pour $h\\nu = 5{,}2\\text{ eV}$ et $W_0 = 3{,}7\\text{ eV}$ ?", en: "$E_{c,\\max}$ ($\\text{eV}$) for $h\\nu = 5.2\\text{ eV}$ and $W_0 = 3.7\\text{ eV}$?" },
          answers: ["1.5"],
          hint: { fr: "$5{,}2 - 3{,}7$.", en: "$1.5$." },
          solution: { fr: "$1{,}5\\text{ eV}$.", en: "$1.5$." }
        },
        {
          question: { fr: "Grossissement $G$ d'une lunette afocale ($f'_1 = 1000\\text{ mm}$, $f'_2 = 25\\text{ mm}$) ?", en: "Magnification $G$ for $f'_1 = 1000\\text{ mm}, f'_2 = 25\\text{ mm}$?" },
          answers: ["40"],
          hint: { fr: "$1000 / 25$.", en: "$40$." },
          solution: { fr: "$40$.", en: "$40$." }
        },
        {
          question: { fr: "Rendement global (en $\\%$) de deux étapes successives à $70\\%$ et $80\\%$ ?", en: "Overall percentage yield of two steps at $70\\%$ and $80\\%$?" },
          answers: ["56"],
          hint: { fr: "$0{,}7 \\times 0{,}8$.", en: "$56$." },
          solution: { fr: "$56\\%$.", en: "$56$." }
        },
        {
          question: { fr: "Focale de l'oculaire $f'_2$ (en $\\text{mm}$) pour obtenir $G = 50$ avec un objectif $f'_1 = 750\\text{ mm}$ ?", en: "Eyepiece $f'_2$ ($\\text{mm}$) for $G = 50$ and $f'_1 = 750\\text{ mm}$?" },
          answers: ["15"],
          hint: { fr: "$750 / 50$.", en: "$15$." },
          solution: { fr: "$15\\text{ mm}$.", en: "$15$." }
        },
        {
          question: { fr: "Puissance électrique (en $\\text{W}$) d'une cellule recevant $120\\text{ W}$ lumineux avec un rendement de $25\\%$ ?", en: "Electric power ($\\text{W}$) from $120\\text{ W}$ light at $25\\%$ efficiency?" },
          answers: ["30"],
          hint: { fr: "$120 \\times 0{,}25$.", en: "$30$." },
          solution: { fr: "$30\\text{ W}$.", en: "$30$." }
        }
      ]
    }
  }
];
