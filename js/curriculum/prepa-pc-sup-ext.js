// Prépa Sup Physique-Chimie Curriculum Extension: 10 additional chapters (5 MPSI + 5 PCSI)
// Aligned with Dunod Physique Tout-en-Un PCSI & H-Prépa Chimie PCSI
window.CurriculumPCExt_PrepaSup = [
  // =========================================================================
  // MPSI — 5 chapitres supplémentaires
  // =========================================================================
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-signaux-ondes",
      title: {
        fr: "Signaux, ondes progressives, interférences et ondes stationnaires",
        en: "Signals, Progressive Waves, Interference & Standing Waves"
      },
      subtitle: {
        fr: "Onde $s(x,t) = A\\cos(\\omega t - kx)$, formule de Fresnel, battements et modes propres $f_n = n\\frac{c}{2L}$",
        en: "Wave $s(x,t) = A\\cos(\\omega t - kx)$, interference formula & standing modes $f_n = nc/(2L)$"
      },
      diagram: "corde-stationnaire",
      sections: [
        {
          title: {
            fr: "1. Ondes progressives harmoniques, interférences et modes propres",
            en: "1. Harmonic Waves, Interference & Standing Modes"
          },
          content: {
            fr: "**1. Onde progressive sinusoïdale unidimensionnelle :**\nUne onde se propageant selon $+x$ à la célérité $c$ s'écrit :\n$$s(x,t) = A\\cos(\\omega t - kx + \\varphi_0) \\quad \\text{avec } k = \\frac{\\omega}{c} = \\frac{2\\pi}{\\lambda},\\quad \\lambda = c\\,T.$$\n\n**2. Interférences de deux ondes cohérentes synchrones :**\nL'intensité résultante dépend du déphasage $\\Delta\\varphi = \\frac{2\\pi}{\\lambda}\\delta$ (où $\\delta$ est la différence de marche) :\n$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos(\\Delta\\varphi).$$\n- **Constructives** : $\\Delta\\varphi = 2p\\pi \\iff \\delta = p\\lambda$ ($I_{\\max} = (\\sqrt{I_1}+\\sqrt{I_2})^2$, soit $4I_0$ si $I_1 = I_2 = I_0$).\n- **Destructives** : $\\Delta\\varphi = (2p+1)\\pi \\iff \\delta = (p + \\frac{1}{2})\\lambda$ ($I_{\\min} = (\\sqrt{I_1}-\\sqrt{I_2})^2$, soit $0$ si $I_1 = I_2$).\n\n**3. Ondes stationnaires sur une corde vibrante fixée en $x=0$ et $x=L$ :**\nSuperposition de deux ondes progressives de sens opposés : $s(x,t) = 2A\\sin(kx)\\cos(\\omega t)$. La condition aux limites $s(L,t) = 0$ quantifie les longueurs d'onde et fréquences propres :\n$$L = n\\frac{\\lambda_n}{2} \\iff f_n = n\\frac{c}{2L} = n\\,f_1 \\quad (n \\in \\mathbb{N}^*).$$",
            en: "**1. Progressive harmonic wave:** $s(x,t) = A\\cos(\\omega t - kx + \\varphi_0)$ with $k = \\omega/c = 2\\pi/\\lambda$. **2. Interference:** $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos(\\Delta\\varphi)$ with $\\Delta\\varphi = 2\\pi\\delta/\\lambda$. Constructive when $\\delta = p\\lambda$, destructive when $\\delta = (p+1/2)\\lambda$. **3. Standing waves on a fixed string ($0, L$):** $L = n\\lambda_n/2$ and eigenfrequencies $f_n = n c / (2L)$."
          },
          tip: {
            fr: "La distance entre deux **nœuds** consécutifs (ou deux **ventres** consécutifs) d'une onde stationnaire vaut toujours $\\frac{\\lambda}{2}$ — jamais $\\lambda$ ! Pour le mode $n$, il y a $n$ fuseaux (ventres).",
            en: "Adjacent nodes (or antinodes) are separated by $\\lambda / 2$, not $\\lambda$! Mode $n$ displays $n$ antinodes."
          },
          formula: "$$k = \\frac{\\omega}{c} = \\frac{2\\pi}{\\lambda} \\quad ; \\quad I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\left(\\frac{2\\pi\\delta}{\\lambda}\\right) \\quad ; \\quad f_n = n\\frac{c}{2L}$$",
          example: {
            problem: {
              fr: "Une corde de guitare de longueur $L = 0{,}60\\text{ m}$ et de célérité $c = 240\\text{ m}\\cdot\\text{s}^{-1}$ est fixée à ses deux extrémités. Calculer la fréquence fondamentale $f_1$, l'harmonique $f_3$, et la distance entre deux nœuds consécutifs pour le mode $n = 3$.",
              en: "A guitar string ($L = 0.60\\text{ m}, c = 240\\text{ m/s}$) is fixed at both ends. Find $f_1$, $f_3$, and node spacing for $n = 3$."
            },
            steps: [
              {
                title: { fr: "Calculer le fondamental $f_1$", en: "Compute fundamental $f_1$" },
                detail: {
                  fr: "$f_1 = \\frac{c}{2L} = \\frac{240}{2 \\times 0{,}60} = 200\\text{ Hz}$.",
                  en: "$f_1 = 240 / 1.20 = 200\\text{ Hz}$."
                }
              },
              {
                title: { fr: "Calculer $f_3$ et la distance entre nœuds", en: "Compute $f_3$ and node spacing" },
                detail: {
                  fr: "$f_3 = 3\\,f_1 = 600\\text{ Hz}$. Le mode $n = 3$ présente $3$ fuseaux égaux de longueur $d = \\frac{\\lambda_3}{2} = \\frac{L}{3} = 0{,}20\\text{ m}$.",
                  en: "$f_3 = 600\\text{ Hz}$; node spacing $L/3 = 0.20\\text{ m}$."
                }
              }
            ],
            conclusion: {
              fr: "$f_1 = 200\\text{ Hz}$, $f_3 = 600\\text{ Hz}$ et distance entre nœuds $0{,}20\\text{ m}$.",
              en: "$f_1 = 200\\text{ Hz}$, $f_3 = 600\\text{ Hz}$, node spacing $0.20\\text{ m}$."
            }
          },
          exercises: [
            {
              question: { fr: "Pour une onde $s(x,t) = A\\cos(100\\pi t - 2\\pi x)$ (en SI), quelle est la célérité $c = \\omega / k$ (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "For $s(x,t) = A\\cos(100\\pi t - 2\\pi x)$, find speed $c = \\omega/k$ ($\\text{m/s}$)." },
              answers: ["50"],
              hint: { fr: "$100\\pi / (2\\pi)$.", en: "$50$." },
              solution: { fr: "$50\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$50$." }
            },
            {
              question: { fr: "Pour la même onde ($k = 2\\pi\\text{ m}^{-1}$), quelle est la longueur d'onde $\\lambda$ (en $\\text{m}$) ?", en: "For $k = 2\\pi\\text{ m}^{-1}$, find wavelength $\\lambda$ ($\\text{m}$)." },
              answers: ["1"],
              hint: { fr: "$\\lambda = 2\\pi / k$.", en: "$1$." },
              solution: { fr: "$1\\text{ m}$.", en: "$1$." }
            },
            {
              question: { fr: "Deux ondes cohérentes d'intensité $I_0 = 5$ interfèrent constructivement ($\\Delta\\varphi = 0$). Quelle est l'intensité $I_{\\max}$ ?", en: "Two coherent waves ($I_0 = 5$) interfere constructively. Find $I_{\\max}$." },
              answers: ["20"],
              hint: { fr: "$I_{\\max} = 4 I_0$.", en: "$20$." },
              solution: { fr: "$20$.", en: "$20$." }
            },
            {
              question: { fr: "Deux ondes d'intensités $I_1 = 9$ et $I_2 = 4$ interfèrent destructivement ($\\Delta\\varphi = \\pi$). Calculer $I_{\\min}$.", en: "Waves with $I_1 = 9, I_2 = 4$ interfere destructively. Find $I_{\\min}$." },
              answers: ["1"],
              hint: { fr: "$(\\sqrt{9} - \\sqrt{4})^2 = (3 - 2)^2$.", en: "$1$." },
              solution: { fr: "$1$.", en: "$1$." }
            },
            {
              question: { fr: "Pour $\\delta = 2{,}5\\,\\lambda$, les interférences sont constructives (1) ou destructives (0) ?", en: "For $\\delta = 2.5\\,\\lambda$: constructive (1) or destructive (0)?" },
              answers: ["0"],
              hint: { fr: "Demi-entier de $\\lambda$.", en: "$0$." },
              solution: { fr: "$0$ (destructives).", en: "$0$." }
            },
            {
              question: { fr: "Corde fixée aux extrémités ($L = 1\\text{ m}$, $c = 160\\text{ m}\\cdot\\text{s}^{-1}$). Fréquence fondamentale $f_1$ (en $\\text{Hz}$) ?", en: "Fixed string ($L = 1\\text{ m}, c = 160\\text{ m/s}$). Find $f_1$ ($\\text{Hz}$)." },
              answers: ["80"],
              hint: { fr: "$c / (2L)$.", en: "$80$." },
              solution: { fr: "$80\\text{ Hz}$.", en: "$80$." }
            },
            {
              question: { fr: "Si la fréquence fondamentale vaut $f_1 = 110\\text{ Hz}$, que vaut la fréquence du 4e harmonique $f_4$ (en $\\text{Hz}$) ?", en: "If $f_1 = 110\\text{ Hz}$, find the 4th harmonic $f_4$ ($\\text{Hz}$)." },
              answers: ["440"],
              hint: { fr: "$4 \\times 110$.", en: "$440$." },
              solution: { fr: "$440\\text{ Hz}$.", en: "$440$." }
            },
            {
              question: { fr: "Distance (en $\\text{cm}$) entre deux nœuds consécutifs d'une onde stationnaire de longueur d'onde $\\lambda = 30\\text{ cm}$ ?", en: "Node spacing ($\\text{cm}$) for a standing wave of $\\lambda = 30\\text{ cm}$?" },
              answers: ["15"],
              hint: { fr: "$\\lambda / 2$.", en: "$15$." },
              solution: { fr: "$15\\text{ cm}$.", en: "$15$." }
            },
            {
              question: { fr: "Fréquence de battement $|f_2 - f_1|$ (en $\\text{Hz}$) de deux sons à $440\\text{ Hz}$ et $444\\text{ Hz}$ ?", en: "Beat frequency ($\\text{Hz}$) between $440\\text{ Hz}$ and $444\\text{ Hz}$?" },
              answers: ["4"],
              hint: { fr: "$|444 - 440|$.", en: "$4$." },
              solution: { fr: "$4\\text{ Hz}$.", en: "$4$." }
            },
            {
              question: { fr: "Pour $I_1 = 4$ et $I_2 = 9$ en quadrature ($\\Delta\\varphi = \\pi/2$), que vaut l'intensité résultante $I$ ?", en: "For $I_1 = 4, I_2 = 9$ with $\\Delta\\varphi = \\pi/2$, find $I$." },
              answers: ["13"],
              hint: { fr: "$\\cos(\\pi/2) = 0 \\implies I = I_1 + I_2$.", en: "$13$." },
              solution: { fr: "$13$.", en: "$13$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Célérité $c$ (en $\\text{m}\\cdot\\text{s}^{-1}$) de $s(x,t) = A\\cos(60\\pi t - 3\\pi x)$ ?", en: "Speed $c$ ($\\text{m/s}$) of $A\\cos(60\\pi t - 3\\pi x)$?" },
          answers: ["20"],
          hint: { fr: "$60\\pi / 3\\pi$.", en: "$20$." },
          solution: { fr: "$20\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$20$." }
        },
        {
          question: { fr: "Intensité maximale $I_{\\max}$ pour deux ondes cohérentes d'intensités $I_1 = 16$ et $I_2 = 9$ ?", en: "$I_{\\max}$ for coherent $I_1 = 16$ and $I_2 = 9$?" },
          answers: ["49"],
          hint: { fr: "$(\\sqrt{16}+\\sqrt{9})^2 = 7^2$.", en: "$49$." },
          solution: { fr: "$49$.", en: "$49$." }
        },
        {
          question: { fr: "Fondamental $f_1$ (en $\\text{Hz}$) d'une corde ($L = 0{,}5\\text{ m}$, $c = 150\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "$f_1$ ($\\text{Hz}$) for $L = 0.5\\text{ m}, c = 150\\text{ m/s}$?" },
          answers: ["150"],
          hint: { fr: "$150 / (2 \\times 0{,}5)$.", en: "$150$." },
          solution: { fr: "$150\\text{ Hz}$.", en: "$150$." }
        },
        {
          question: { fr: "Combien de ventres possède le mode propre $n = 5$ sur une corde fixée aux deux bouts ?", en: "How many antinodes are in mode $n = 5$?" },
          answers: ["5"],
          hint: { fr: "$n$ fuseaux $= n$ ventres.", en: "$5$." },
          solution: { fr: "$5$.", en: "$5$." }
        },
        {
          question: { fr: "Longueur d'onde $\\lambda_2$ (en $\\text{m}$) du 2e mode sur une corde de longueur $L = 1{,}2\\text{ m}$ ?", en: "Wavelength $\\lambda_2$ ($\\text{m}$) of the 2nd mode on a $1.2\\text{ m}$ string?" },
          answers: ["1.2"],
          hint: { fr: "$\\lambda_n = 2L / n \\implies \\lambda_2 = L$.", en: "$1.2$." },
          solution: { fr: "$1{,}2\\text{ m}$.", en: "$1.2$." }
        }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-optique",
      title: {
        fr: "Optique géométrique, lentilles minces et instruments",
        en: "Geometric Optics, Thin Lenses & Optical Instruments"
      },
      subtitle: {
        fr: "Lois de Snell-Descartes, réflexion totale, relation de Descartes, Newton et condition de Silbermann",
        en: "Snell's laws, total internal reflection, thin-lens equation, Newton's form & Silbermann condition"
      },
      diagram: "lentille",
      sections: [
        {
          title: {
            fr: "1. Lois de Snell-Descartes, lentilles minces et grandissement",
            en: "1. Snell's Law, Thin Lenses & Magnification"
          },
          content: {
            fr: "**1. Réfraction et réflexion totale :**\n$n_1\\sin i_1 = n_2\\sin i_2$. Lorsque $n_1 > n_2$, il y a **réflexion totale** dès que $i_1 > i_{\\lim}$ avec $\\sin i_{\\lim} = \\frac{n_2}{n_1}$ (principe de la fibre optique à saut d'indice).\n\n**2. Lentilles minces dans les conditions de Gauss :**\nEn mesures algébriques (centre optique $O$, foyers $F, F'$, focale $f' = \\overline{OF'}$, vergence $V = 1/f'$ en dioptries $\\delta$) :\n- **Relation de Descartes :** $\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'}$.\n- **Grandissement transversal :** $\\gamma = \\frac{\\overline{A'B'}}{\\overline{AB}} = \\frac{\\overline{OA'}}{\\overline{OA}}$.\n- **Relation de Newton :** $\\overline{FA}\\cdot\\overline{F'A'} = -f'^2$.\n\n**3. Distance minimale objet-écran (Silbermann) :**\nPour former une image réelle d'un objet réel avec une lentille convergente ($f' > 0$), la distance $D = \\overline{AA'}$ doit vérifier **$D \\ge 4f'$** (l'égalité $D = 4f'$ correspond au montage $2f' - 2f'$ de grandissement $\\gamma = -1$).",
            en: "**1. Refraction & TIR:** $n_1\\sin i_1 = n_2\\sin i_2$; total internal reflection when $n_1 > n_2$ and $\\sin i_1 > n_2/n_1$. **2. Thin lenses (Gauss):** $\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'}$, $\\gamma = \\overline{OA'}/\\overline{OA}$, and Newton's form $\\overline{FA}\\cdot\\overline{F'A'} = -f'^2$. **3. Real image condition:** $D = \\overline{AA'} \\ge 4f'$."
          },
          tip: {
            fr: "Respecte scrupuleusement le **signe algébrique** : pour un objet réel devant la lentille, $\\overline{OA} < 0$ ! Une image réelle a $\\overline{OA'} > 0$ (donc $\\gamma < 0$, image renversée) ; une loupe donne une image virtuelle droite ($\\overline{OA'} < 0$, $\\gamma > 0$).",
            en: "Always watch algebraic signs: a real object has $\\overline{OA} < 0$; a real image has $\\overline{OA'} > 0$ and $\\gamma < 0$ (inverted)."
          },
          formula: "$$n_1\\sin i_1 = n_2\\sin i_2 \\quad ; \\quad \\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'} \\quad ; \\quad \\gamma = \\frac{\\overline{OA'}}{\\overline{OA}} \\quad ; \\quad D_{\\min} = 4f'$$",
          example: {
            problem: {
              fr: "Une lentille mince convergente a une focale $f' = +20\\text{ cm}$. On place un objet réel $AB$ à $\\overline{OA} = -30\\text{ cm}$. Calculer la position $\\overline{OA'}$ et le grandissement $\\gamma$.",
              en: "A converging lens ($f' = +20\\text{ cm}$) has a real object at $\\overline{OA} = -30\\text{ cm}$. Find $\\overline{OA'}$ and $\\gamma$."
            },
            steps: [
              {
                title: { fr: "Appliquer la relation de Descartes", en: "Apply Descartes' equation" },
                detail: {
                  fr: "$\\frac{1}{\\overline{OA'}} = \\frac{1}{f'} + \\frac{1}{\\overline{OA}} = \\frac{1}{20} - \\frac{1}{30} = \\frac{3 - 2}{60} = \\frac{1}{60}\\text{ cm}^{-1}$.",
                  en: "$1/\\overline{OA'} = 1/20 - 1/30 = 1/60\\text{ cm}^{-1}$."
                }
              },
              {
                title: { fr: "Déduire $\\overline{OA'}$ et $\\gamma$", en: "Compute $\\overline{OA'}$ and $\\gamma$" },
                detail: {
                  fr: "$\\overline{OA'} = +60\\text{ cm}$ (image réelle) et $\\gamma = \\frac{60}{-30} = -2$ (renversée, 2 fois plus grande).",
                  en: "$\\overline{OA'} = +60\\text{ cm}$, $\\gamma = -2$."
                }
              }
            ],
            conclusion: {
              fr: "$\\overline{OA'} = +60\\text{ cm}$ et $\\gamma = -2$.",
              en: "$\\overline{OA'} = +60\\text{ cm}$ and $\\gamma = -2$."
            }
          },
          exercises: [
            {
              question: { fr: "Vergence $V$ (en dioptries $\\delta$) d'une lentille convergente de focale $f' = +25\\text{ cm}$ ($0{,}25\\text{ m}$) ?", en: "Optical power $V$ (diopters) of a lens with $f' = +25\\text{ cm}$?" },
              answers: ["4"],
              hint: { fr: "$V = 1 / 0{,}25$.", en: "$4$." },
              solution: { fr: "$+4\\,\\delta$.", en: "$4$." }
            },
            {
              question: { fr: "Lentille de focale $f' = 10\\text{ cm}$, objet en $\\overline{OA} = -20\\text{ cm}$. Calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "Lens $f' = 10\\text{ cm}$, object at $\\overline{OA} = -20\\text{ cm}$. Find $\\overline{OA'}$ ($\\text{cm}$)." },
              answers: ["20"],
              hint: { fr: "Montage $2f' - 2f'$ : $1/10 - 1/20 = 1/20$.", en: "$20$." },
              solution: { fr: "$+20\\text{ cm}$.", en: "$20$." }
            },
            {
              question: { fr: "Pour l'exercice précédent ($\\overline{OA} = -20\\text{ cm}$, $\\overline{OA'} = +20\\text{ cm}$), que vaut le grandissement $\\gamma$ ?", en: "Find magnification $\\gamma$ for $\\overline{OA} = -20\\text{ cm}, \\overline{OA'} = +20\\text{ cm}$." },
              answers: ["-1"],
              hint: { fr: "$20 / (-20)$.", en: "$-1$." },
              solution: { fr: "$\\gamma = -1$.", en: "$-1$." }
            },
            {
              question: { fr: "Distance minimale objet-écran $D_{\\min}$ (en $\\text{cm}$) pour obtenir une image réelle avec $f' = 15\\text{ cm}$ ?", en: "Minimum object-screen distance $D_{\\min}$ ($\\text{cm}$) for $f' = 15\\text{ cm}$?" },
              answers: ["60"],
              hint: { fr: "$D_{\\min} = 4 f'$.", en: "$60$." },
              solution: { fr: "$60\\text{ cm}$.", en: "$60$." }
            },
            {
              question: { fr: "Sinus de l'angle limite $\\sin i_{\\lim}$ à un dioptre verre ($n_1 = 1{,}5$) / air ($n_2 = 1{,}0$) ? (Fraction ou décimal exact à 2 chiffres : $2/3$)", en: "Find $\\sin i_{\\lim}$ for glass ($n_1 = 1.5$) to air ($n_2 = 1.0$) as a fraction." },
              answers: ["2/3", "0.67"],
              hint: { fr: "$n_2 / n_1 = 1 / 1{,}5 = 2/3$.", en: "$2/3$." },
              solution: { fr: "$2/3$.", en: "$2/3$." }
            },
            {
              question: { fr: "Lentille $f' = 12\\text{ cm}$, objet en $\\overline{OA} = -18\\text{ cm}$. Calculer $\\overline{OA'}$ (en $\\text{cm}$).", en: "$f' = 12\\text{ cm}, \\overline{OA} = -18\\text{ cm}$. Find $\\overline{OA'}$ ($\\text{cm}$)." },
              answers: ["36"],
              hint: { fr: "$1/12 - 1/18 = 1/36$.", en: "$36$." },
              solution: { fr: "$+36\\text{ cm}$.", en: "$36$." }
            },
            {
              question: { fr: "Effet loupe : $f' = 10\\text{ cm}$, objet en $\\overline{OA} = -5\\text{ cm}$. Calculer $\\overline{OA'}$ (en $\\text{cm}$, avec signe).", en: "Magnifier $f' = 10\\text{ cm}, \\overline{OA} = -5\\text{ cm}$. Find $\\overline{OA'}$ ($\\text{cm}$)." },
              answers: ["-10"],
              hint: { fr: "$1/10 - 1/5 = -1/10$.", en: "$-10$." },
              solution: { fr: "$-10\\text{ cm}$ (image virtuelle).", en: "$-10$." }
            },
            {
              question: { fr: "Deux lentilles minces accolées ont des vergences $V_1 = +5\\,\\delta$ et $V_2 = -3\\,\\delta$. Vergence équivalente $V$ (en $\\delta$) ?", en: "Two thin lenses in contact: $V_1 = +5\\,\\delta, V_2 = -3\\,\\delta$. Equivalent power $V$?" },
              answers: ["2"],
              hint: { fr: "$V = V_1 + V_2$.", en: "$2$." },
              solution: { fr: "$+2\\,\\delta$.", en: "$2$." }
            },
            {
              question: { fr: "Par la relation de Newton ($\\overline{FA}\\cdot\\overline{F'A'} = -f'^2$), si $f' = 10\\text{ cm}$ et $\\overline{FA} = -5\\text{ cm}$, trouver $\\overline{F'A'}$ (en $\\text{cm}$).", en: "Using Newton's form with $f' = 10\\text{ cm}$ and $\\overline{FA} = -5\\text{ cm}$, find $\\overline{F'A'}$ ($\\text{cm}$)." },
              answers: ["20"],
              hint: { fr: "$-100 / (-5) = +20$.", en: "$20$." },
              solution: { fr: "$+20\\text{ cm}$.", en: "$20$." }
            },
            {
              question: { fr: "Angle limite $i_{\\lim}$ (en degrés) pour $\\sin i_{\\lim} = 1/2$ (dioptre $n_1 = 2$, $n_2 = 1$) ?", en: "Critical angle $i_{\\lim}$ (degrees) if $\\sin i_{\\lim} = 1/2$?" },
              answers: ["30"],
              hint: { fr: "$\\arcsin(0{,}5) = 30^\\circ$.", en: "$30$." },
              solution: { fr: "$30^\\circ$.", en: "$30$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Focale $f'$ (en $\\text{cm}$) d'une lentille de vergence $V = +5\\,\\delta$ ?", en: "Focal length $f'$ ($\\text{cm}$) for $V = +5\\,\\delta$?" },
          answers: ["20"],
          hint: { fr: "$1/5\\text{ m} = 20\\text{ cm}$.", en: "$20$." },
          solution: { fr: "$20\\text{ cm}$.", en: "$20$." }
        },
        {
          question: { fr: "$\\overline{OA'}$ (en $\\text{cm}$) pour $f' = 20\\text{ cm}$ et $\\overline{OA} = -60\\text{ cm}$ ?", en: "$\\overline{OA'}$ ($\\text{cm}$) for $f' = 20\\text{ cm}, \\overline{OA} = -60\\text{ cm}$?" },
          answers: ["30"],
          hint: { fr: "$1/20 - 1/60 = 2/60 = 1/30$.", en: "$30$." },
          solution: { fr: "$+30\\text{ cm}$.", en: "$30$." }
        },
        {
          question: { fr: "Grandissement $\\gamma$ pour $\\overline{OA} = -60\\text{ cm}$ et $\\overline{OA'} = +30\\text{ cm}$ ?", en: "$\\gamma$ for $\\overline{OA} = -60\\text{ cm}, \\overline{OA'} = +30\\text{ cm}$?" },
          answers: ["-0.5", "-1/2"],
          hint: { fr: "$30 / (-60)$.", en: "$-0.5$." },
          solution: { fr: "$-0{,}5$.", en: "$-0.5$." }
        },
        {
          question: { fr: "Distance minimale $D_{\\min}$ (en $\\text{cm}$) pour une lentille de focale $f' = 25\\text{ cm}$ ?", en: "$D_{\\min}$ ($\\text{cm}$) for $f' = 25\\text{ cm}$?" },
          answers: ["100"],
          hint: { fr: "$4 \\times 25$.", en: "$100$." },
          solution: { fr: "$100\\text{ cm}$.", en: "$100$." }
        },
        {
          question: { fr: "Lentille divergente $f' = -10\\text{ cm}$, objet réel en $\\overline{OA} = -10\\text{ cm}$. Trouver $\\overline{OA'}$ (en $\\text{cm}$).", en: "Diverging lens $f' = -10\\text{ cm}, \\overline{OA} = -10\\text{ cm}$. Find $\\overline{OA'}$ ($\\text{cm}$)." },
          answers: ["-5"],
          hint: { fr: "$-1/10 - 1/10 = -2/10$.", en: "$-5$." },
          solution: { fr: "$-5\\text{ cm}$.", en: "$-5$." }
        }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-elec-rsf",
      title: {
        fr: "Électrocinétique ARQS, circuits d'ordre 1 et régime sinusoïdal forcé",
        en: "Electrokinematics (ARQS), 1st-Order Circuits & AC Steady State"
      },
      subtitle: {
        fr: "Kirchhoff, diviseurs, RC/RL ($\\tau = RC, L/R$), impédances complexes $\\underline{Z}$ et résonance",
        en: "Kirchhoff's laws, RC/RL time constants, complex impedances $\\underline{Z}$ & AC resonance"
      },
      diagram: "bode",
      sections: [
        {
          title: {
            fr: "1. Lois de Kirchhoff, régimes transitoires d'ordre 1 et impédances complexes",
            en: "1. Kirchhoff's Laws, 1st-Order Transients & Complex Impedances"
          },
          content: {
            fr: "**1. ARQS et circuits d'ordre 1 (RC et RL) :**\nDans l'Approximation des Régimes Quasi-Stationnaires (taille $\\ell \\ll \\lambda$), l'intensité est uniforme dans une branche. **Continuité :** $u_C(t)$ (condensateur) et $i_L(t)$ (bobine) sont toujours **continues**.\n- **Circuit RC** : $\\tau = RC$, charge à un échelon $E$ : $u_C(t) = E(1 - e^{-t/\\tau})$.\n- **Circuit RL** : $\\tau = L/R$, établissement du courant : $i(t) = \\frac{E}{R}(1 - e^{-t/\\tau})$.\n\n**2. Régime sinusoïdal forcé (RSF) et notation complexe :**\nÀ un signal $s(t) = S_m\\cos(\\omega t + \\varphi)$ on associe l'amplitude complexe $\\underline{S} = S_m e^{j\\varphi}$ (valeur efficace $S_{\\text{eff}} = S_m / \\sqrt{2}$). La dérivation devient une multiplication par $j\\omega$.\n- **Impédances :** $\\underline{Z}_R = R$, $\\underline{Z}_L = jL\\omega$, $\\underline{Z}_C = \\frac{1}{jC\\omega}$.\n- **RLC série :** $\\underline{Z} = R + j\\left(L\\omega - \\frac{1}{C\\omega}\\right)$. À la **résonance en intensité** ($\\omega = \\omega_0 = \\frac{1}{\\sqrt{LC}}$), $\\underline{Z} = R$ (impédance minimale, $i$ et $u$ en phase).\n- **Puissance active moyenne :** $\\mathcal{P} = U_{\\text{eff}} I_{\\text{eff}} \\cos\\varphi$.",
            en: "**1. 1st-order circuits:** $u_C$ and $i_L$ are continuous; $\\tau_{RC} = RC$, $\\tau_{RL} = L/R$. **2. AC steady state:** $\\underline{Z}_R = R$, $\\underline{Z}_L = jL\\omega$, $\\underline{Z}_C = 1/(jC\\omega)$. In series RLC, intensity resonance occurs at $\\omega_0 = 1/\\sqrt{LC}$ where $Z = R$. Average active power is $\\mathcal{P} = U_{\\text{eff}} I_{\\text{eff}} \\cos\\varphi$."
          },
          tip: {
            fr: "En basse fréquence ($\\omega \\to 0$), une bobine idéale se comporte comme un **fil** ($\\underline{Z}_L \\to 0$) et un condensateur comme un **interrupteur ouvert** ($|\\underline{Z}_C| \\to \\infty$). En haute fréquence ($\\omega \\to \\infty$), c'est exactement l'inverse !",
            en: "At $\\omega \\to 0$: inductor = wire, capacitor = open switch. At $\\omega \\to \\infty$: exact opposite!"
          },
          formula: "$$\\tau_{RC} = RC \\quad ; \\quad \\tau_{RL} = \\frac{L}{R} \\quad ; \\quad \\underline{Z}_L = jL\\omega,\\; \\underline{Z}_C = \\frac{1}{jC\\omega} \\quad ; \\quad \\mathcal{P} = U_{\\text{eff}}I_{\\text{eff}}\\cos\\varphi$$",
          example: {
            problem: {
              fr: "Un dipôle RL série ($R = 30\\,\\Omega$, $L = 40\\text{ mH}$) est alimenté sous $U_{\\text{eff}} = 100\\text{ V}$ à la pulsation $\\omega = 1000\\text{ rad}\\cdot\\text{s}^{-1}$. Calculer le module de l'impédance $Z$, le courant efficace $I_{\\text{eff}}$ et la puissance active $\\mathcal{P}$.",
              en: "Series RL ($R = 30\\,\\Omega, L = 40\\text{ mH}$) driven by $U_{\\text{eff}} = 100\\text{ V}$ at $\\omega = 1000\\text{ rad/s}$. Find $Z$, $I_{\\text{eff}}$, and active power $\\mathcal{P}$."
            },
            steps: [
              {
                title: { fr: "Calculer l'impédance complexe et son module", en: "Compute impedance magnitude $Z$" },
                detail: {
                  fr: "$L\\omega = 0{,}040 \\times 1000 = 40\\,\\Omega$, donc $\\underline{Z} = 30 + j40$ et $Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$.",
                  en: "$L\\omega = 40\\,\\Omega \\implies Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$."
                }
              },
              {
                title: { fr: "Calculer $I_{\\text{eff}}$ et la puissance active $\\mathcal{P}$", en: "Compute $I_{\\text{eff}}$ and $\\mathcal{P}$" },
                detail: {
                  fr: "$I_{\\text{eff}} = \\frac{U_{\\text{eff}}}{Z} = \\frac{100}{50} = 2\\text{ A}$, et $\\mathcal{P} = R I_{\\text{eff}}^2 = 30 \\times 4 = 120\\text{ W}$.",
                  en: "$I_{\\text{eff}} = 2\\text{ A}$, $\\mathcal{P} = R I_{\\text{eff}}^2 = 120\\text{ W}$."
                }
              }
            ],
            conclusion: {
              fr: "$Z = 50\\,\\Omega$, $I_{\\text{eff}} = 2\\text{ A}$ et $\\mathcal{P} = 120\\text{ W}$.",
              en: "$Z = 50\\,\\Omega$, $I_{\\text{eff}} = 2\\text{ A}$, $\\mathcal{P} = 120\\text{ W}$."
            }
          },
          exercises: [
            {
              question: { fr: "Constante de temps $\\tau = L/R$ (en $\\text{ms}$) d'un circuit RL avec $L = 0{,}2\\text{ H}$ et $R = 50\\,\\Omega$ ?", en: "Time constant $\\tau = L/R$ ($\\text{ms}$) for $L = 0.2\\text{ H}, R = 50\\,\\Omega$?" },
              answers: ["4"],
              hint: { fr: "$0{,}2 / 50 = 0{,}004\\text{ s} = 4\\text{ ms}$.", en: "$4$." },
              solution: { fr: "$4\\text{ ms}$.", en: "$4$." }
            },
            {
              question: { fr: "Résistance équivalente (en $\\Omega$) de $R_1 = 60\\,\\Omega$ et $R_2 = 30\\,\\Omega$ en parallèle ?", en: "Equivalent resistance ($\\Omega$) of $60\\,\\Omega$ and $30\\,\\Omega$ in parallel?" },
              answers: ["20"],
              hint: { fr: "$R_1 R_2 / (R_1 + R_2) = 1800 / 90$.", en: "$20$." },
              solution: { fr: "$20\\,\\Omega$.", en: "$20$." }
            },
            {
              question: { fr: "Module de l'impédance $|\\underline{Z}_C| = \\frac{1}{C\\omega}$ (en $\\Omega$) pour $C = 50\\,\\mu\\text{F}$ et $\\omega = 1000\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "$|\\underline{Z}_C|$ ($\\Omega$) for $C = 50\\,\\mu\\text{F}$ and $\\omega = 1000\\text{ rad/s}$?" },
              answers: ["20"],
              hint: { fr: "$1 / (50\\times 10^{-6} \\times 10^3) = 1 / 0{,}05$.", en: "$20$." },
              solution: { fr: "$20\\,\\Omega$.", en: "$20$." }
            },
            {
              question: { fr: "Module de l'impédance $Z$ (en $\\Omega$) d'un circuit RC série avec $R = 6\\,\\Omega$ et $\\frac{1}{C\\omega} = 8\\,\\Omega$ ?", en: "Impedance $Z$ ($\\Omega$) of series RC with $R = 6\\,\\Omega$ and $1/(C\\omega) = 8\\,\\Omega$?" },
              answers: ["10"],
              hint: { fr: "$\\sqrt{6^2 + 8^2}$.", en: "$10$." },
              solution: { fr: "$10\\,\\Omega$.", en: "$10$." }
            },
            {
              question: { fr: "Puissance active $\\mathcal{P}$ (en $\\text{W}$) si $U_{\\text{eff}} = 200\\text{ V}$, $I_{\\text{eff}} = 5\\text{ A}$ et $\\cos\\varphi = 0{,}8$ ?", en: "Active power ($\\text{W}$) for $U_{\\text{eff}} = 200\\text{ V}, I_{\\text{eff}} = 5\\text{ A}, \\cos\\varphi = 0.8$?" },
              answers: ["800"],
              hint: { fr: "$200 \\times 5 \\times 0{,}8$.", en: "$800$." },
              solution: { fr: "$800\\text{ W}$.", en: "$800$." }
            },
            {
              question: { fr: "Puissance active moyenne (en $\\text{W}$) dissipée dans un condensateur idéal en RSF ?", en: "Average active power ($\\text{W}$) dissipated in an ideal capacitor?" },
              answers: ["0"],
              hint: { fr: "$\\varphi = -\\pi/2 \\implies \\cos\\varphi = 0$.", en: "$0$." },
              solution: { fr: "$0\\text{ W}$.", en: "$0$." }
            },
            {
              question: { fr: "Diviseur de tension : $E = 12\\text{ V}$, $R_1 = 2\\text{ k}\\Omega$, $R_2 = 4\\text{ k}\\Omega$ en série. Tension $U_2$ (en $\\text{V}$) aux bornes de $R_2$ ?", en: "Voltage divider: $E = 12\\text{ V}, R_1 = 2\\text{ k}\\Omega, R_2 = 4\\text{ k}\\Omega$. Find $U_2$ ($\\text{V}$)." },
              answers: ["8"],
              hint: { fr: "$12 \\times 4 / (2 + 4)$.", en: "$8$." },
              solution: { fr: "$8\\text{ V}$.", en: "$8$." }
            },
            {
              question: { fr: "Un RLC série ($R = 25\\,\\Omega$) est alimenté à la résonance sous $U_{\\text{eff}} = 50\\text{ V}$. Calculer $I_{\\text{eff}}$ (en $\\text{A}$).", en: "Series RLC ($R = 25\\,\\Omega$) at resonance under $U_{\\text{eff}} = 50\\text{ V}$. Find $I_{\\text{eff}}$ ($\\text{A}$)." },
              answers: ["2"],
              hint: { fr: "À la résonance, $Z = R = 25\\,\\Omega$.", en: "$2$." },
              solution: { fr: "$2\\text{ A}$.", en: "$2$." }
            },
            {
              question: { fr: "Valeur maximale $U_m$ (en $\\text{V}$) d'une tension sinusoïdale de valeur efficace $U_{\\text{eff}} = 10\\sqrt{2}\\text{ V}$ ?", en: "Peak voltage $U_m$ ($\\text{V}$) if $U_{\\text{eff}} = 10\\sqrt{2}\\text{ V}$?" },
              answers: ["20"],
              hint: { fr: "$U_m = U_{\\text{eff}}\\sqrt{2}$.", en: "$20$." },
              solution: { fr: "$20\\text{ V}$.", en: "$20$." }
            },
            {
              question: { fr: "Courant permanent $I_\\infty$ (en $\\text{A}$) dans un circuit RL ($E = 24\\text{ V}$, $R = 6\\,\\Omega$) lorsque $t \\to \\infty$ ?", en: "Steady-state current $I_\\infty$ ($\\text{A}$) in RL ($E = 24\\text{ V}, R = 6\\,\\Omega$)?" },
              answers: ["4"],
              hint: { fr: "En continu, la bobine est un fil : $E / R$.", en: "$4$." },
              solution: { fr: "$4\\text{ A}$.", en: "$4$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Constante de temps $\\tau$ (en $\\text{ms}$) d'un circuit RC ($R = 5\\text{ k}\\Omega$, $C = 4\\,\\mu\\text{F}$) ?", en: "$\\tau$ ($\\text{ms}$) for RC ($R = 5\\text{ k}\\Omega, C = 4\\,\\mu\\text{F}$)?" },
          answers: ["20"],
          hint: { fr: "$5\\times 10^3 \\times 4\\times 10^{-6} = 0{,}02\\text{ s}$.", en: "$20$." },
          solution: { fr: "$20\\text{ ms}$.", en: "$20$." }
        },
        {
          question: { fr: "Impédance $Z$ (en $\\Omega$) de $R = 12\\,\\Omega$ en série avec $L\\omega = 5\\,\\Omega$ ?", en: "$Z$ ($\\Omega$) for $R = 12\\,\\Omega$ in series with $L\\omega = 5\\,\\Omega$?" },
          answers: ["13"],
          hint: { fr: "$\\sqrt{12^2 + 5^2}$.", en: "$13$." },
          solution: { fr: "$13\\,\\Omega$.", en: "$13$." }
        },
        {
          question: { fr: "Résistance équivalente (en $\\Omega$) de deux résistances de $100\\,\\Omega$ en parallèle ?", en: "Two $100\\,\\Omega$ resistors in parallel ($\\Omega$)?" },
          answers: ["50"],
          hint: { fr: "$100 / 2$.", en: "$50$." },
          solution: { fr: "$50\\,\\Omega$.", en: "$50$." }
        },
        {
          question: { fr: "Puissance active (en $\\text{W}$) dissipée dans $R = 10\\,\\Omega$ parcourue par $I_{\\text{eff}} = 3\\text{ A}$ ?", en: "Active power ($\\text{W}$) in $R = 10\\,\\Omega$ with $I_{\\text{eff}} = 3\\text{ A}$?" },
          answers: ["90"],
          hint: { fr: "$R I_{\\text{eff}}^2$.", en: "$90$." },
          solution: { fr: "$90\\text{ W}$.", en: "$90$." }
        },
        {
          question: { fr: "Déphasage $\\varphi$ (en degrés) de la tension aux bornes d'une bobine idéale par rapport au courant ?", en: "Phase shift $\\varphi$ (degrees) of voltage across an ideal inductor relative to current?" },
          answers: ["90", "+90"],
          hint: { fr: "$\\underline{Z}_L = jL\\omega$ : avance de $\\pi/2 = +90^\\circ$.", en: "$90$." },
          solution: { fr: "$+90^\\circ$.", en: "$90$." }
        }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-meca-lorentz",
      title: {
        fr: "Cinématique, dynamique newtonienne, force de Lorentz et énergie",
        en: "Kinematics, Newtonian Dynamics, Lorentz Force & Energy"
      },
      subtitle: {
        fr: "Repères polaire/cylindrique, PFD, puissance, énergie mécanique et mouvement cyclotron $R = mv/(|q|B)$",
        en: "Polar/cylindrical coordinates, 2nd law, energy theorems & cyclotron motion $R = mv/(|q|B)$"
      },
      diagram: "lorentz",
      sections: [
        {
          title: {
            fr: "1. Cinématique polaire, théorèmes énergétiques et force de Lorentz",
            en: "1. Polar Kinematics, Energy Theorems & Lorentz Force"
          },
          content: {
            fr: "**1. Cinématique en coordonnées polaires $(r, \\theta)$ :**\n$$\\vec{v} = \\dot{r}\\vec{u}_r + r\\dot{\\theta}\\vec{u}_\\theta \\quad ; \\quad \\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\vec{u}_r + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\vec{u}_\\theta.$$\nPour un mouvement circulaire uniforme de rayon $R$, $v = R\\omega$ et $\\vec{a} = -\\frac{v^2}{R}\\vec{u}_r$ (centripète).\n\n**2. Puissance et énergie :**\nThéorème de la puissance cinétique : $\\frac{dE_c}{dt} = \\sum \\vec{F}\\cdot\\vec{v}$. Pour une force conservative ($\\vec{F} = -\\overrightarrow{\\text{grad}}\\,E_p$), l'énergie mécanique $E_m = E_c + E_p$ se conserve ($\\frac{dE_m}{dt} = \\mathcal{P}_{\\text{nc}}$).\n\n**3. Particule chargée dans un champ électromagnétique (force de Lorentz) :**\n$$\\vec{F} = q(\\vec{E} + \\vec{v} \\wedge \\vec{B}).$$\n- La force magnétique $q\\vec{v}\\wedge\\vec{B}$ est orthogonale à $\\vec{v}$, donc **sa puissance est toujours nulle** : dans un champ $\\vec{B}$ uniforme seul, la norme $v$ reste constante !\n- Si $\\vec{v}_0 \\perp \\vec{B}$ uniforme, le mouvement est **circulaire uniforme** de **rayon cyclotron** $R = \\frac{mv}{|q|B}$ et de **pulsation cyclotron** $\\omega_c = \\frac{|q|B}{m}$.",
            en: "**1. Polar kinematics:** $\\vec{v} = \\dot{r}\\vec{u}_r + r\\dot{\\theta}\\vec{u}_\\theta$, $\\vec{a} = (\\ddot{r}-r\\dot{\\theta}^2)\\vec{u}_r + (r\\ddot{\\theta}+2\\dot{r}\\dot{\\theta})\\vec{u}_\\theta$. **2. Energy:** $dE_c/dt = \\sum \\vec{F}\\cdot\\vec{v}$; $dE_m/dt = \\mathcal{P}_{\\text{nc}}$. **3. Lorentz force:** $\\vec{F} = q(\\vec{E} + \\vec{v}\\wedge\\vec{B})$. Magnetic work is identically zero; for $\\vec{v}_0 \\perp \\vec{B}$, circular orbit with $R = mv/(|q|B)$ and $\\omega_c = |q|B/m$."
          },
          tip: {
            fr: "La pulsation cyclotron $\\omega_c = \\frac{|q|B}{m}$ est **indépendante de la vitesse $v$** (principe de l'accélérateur cyclotron) ! Et retiens que le champ magnétique **dévie** la trajectoire mais ne **fait jamais varier l'énergie cinétique**.",
            en: "Cyclotron frequency $\\omega_c = |q|B/m$ is independent of speed $v$! A magnetic field deflects charges without changing their kinetic energy."
          },
          formula: "$$\\vec{F} = q(\\vec{E} + \\vec{v} \\wedge \\vec{B}) \\quad ; \\quad \\mathcal{P}_{\\text{mag}} = 0 \\quad ; \\quad R = \\frac{mv}{|q|B} \\quad ; \\quad \\omega_c = \\frac{|q|B}{m}$$",
          example: {
            problem: {
              fr: "Une particule de masse $m = 2\\times 10^{-26}\\text{ kg}$ et de charge $q = 1{,}6\\times 10^{-19}\\text{ C}$ entre avec $v_0 = 4\\times 10^5\\text{ m}\\cdot\\text{s}^{-1}$ perpendiculairement à un champ uniforme $B = 0{,}5\\text{ T}$. Calculer la pulsation cyclotron $\\omega_c$ et le rayon de courbure $R$.",
              en: "A particle ($m = 2\\times 10^{-26}\\text{ kg}, q = 1.6\\times 10^{-19}\\text{ C}$) enters at $v_0 = 4\\times 10^5\\text{ m/s}$ perpendicular to $B = 0.5\\text{ T}$. Find $\\omega_c$ and $R$."
            },
            steps: [
              {
                title: { fr: "Calculer $\\omega_c = |q|B / m$", en: "Compute $\\omega_c$" },
                detail: {
                  fr: "$\\omega_c = \\frac{1{,}6\\times 10^{-19} \\times 0{,}5}{2\\times 10^{-26}} = 4 \\times 10^6\\text{ rad}\\cdot\\text{s}^{-1}$.",
                  en: "$\\omega_c = 4 \\times 10^6\\text{ rad/s}$."
                }
              },
              {
                title: { fr: "Déduire le rayon $R = v_0 / \\omega_c$", en: "Compute radius $R$" },
                detail: {
                  fr: "$R = \\frac{v_0}{\\omega_c} = \\frac{4\\times 10^5}{4\\times 10^6} = 0{,}10\\text{ m} = 10\\text{ cm}$.",
                  en: "$R = 0.10\\text{ m} = 10\\text{ cm}$."
                }
              }
            ],
            conclusion: {
              fr: "$\\omega_c = 4\\times 10^6\\text{ rad}\\cdot\\text{s}^{-1}$ et $R = 10\\text{ cm}$.",
              en: "$\\omega_c = 4\\times 10^6\\text{ rad/s}$ and $R = 10\\text{ cm}$."
            }
          },
          exercises: [
            {
              question: { fr: "Accélération centripète $a_n = v^2 / R$ (en $\\text{m}\\cdot\\text{s}^{-2}$) d'un mobile sur un cercle de rayon $R = 2\\text{ m}$ à $v = 6\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Centripetal acceleration $v^2/R$ ($\\text{m/s}^2$) for $R = 2\\text{ m}, v = 6\\text{ m/s}$?" },
              answers: ["18"],
              hint: { fr: "$36 / 2$.", en: "$18$." },
              solution: { fr: "$18\\text{ m}\\cdot\\text{s}^{-2}$.", en: "$18$." }
            },
            {
              question: { fr: "Puissance mécanique (en $\\text{W}$) de la force magnétique $q\\vec{v}\\wedge\\vec{B}$ sur une particule de charge $q$ ?", en: "Mechanical power ($\\text{W}$) of the magnetic Lorentz force?" },
              answers: ["0"],
              hint: { fr: "$(q\\vec{v}\\wedge\\vec{B})\\cdot\\vec{v} = 0$.", en: "$0$." },
              solution: { fr: "$0\\text{ W}$.", en: "$0$." }
            },
            {
              question: { fr: "Vitesse $v$ (en $\\text{m}\\cdot\\text{s}^{-1}$) sélectionnée par un filtre de Wien ($\\vec{E} \\perp \\vec{B}$ tels que $qE = qvB$) avec $E = 6000\\text{ V}\\cdot\\text{m}^{-1}$ et $B = 0{,}2\\text{ T}$ ?", en: "Velocity $v$ ($\\text{m/s}$) selected by a Wien filter ($v = E/B$) for $E = 6000\\text{ V/m}, B = 0.2\\text{ T}$?" },
              answers: ["30000"],
              hint: { fr: "$v = E / B = 6000 / 0{,}2$.", en: "$30000$." },
              solution: { fr: "$30\\,000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$30000$." }
            },
            {
              question: { fr: "Rayon cyclotron $R = v / \\omega_c$ (en $\\text{cm}$) si $v = 2\\times 10^5\\text{ m}\\cdot\\text{s}^{-1}$ et $\\omega_c = 10^6\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Cyclotron radius $R$ ($\\text{cm}$) for $v = 2\\times 10^5\\text{ m/s}$ and $\\omega_c = 10^6\\text{ rad/s}$?" },
              answers: ["20"],
              hint: { fr: "$0{,}2\\text{ m} = 20\\text{ cm}$.", en: "$20$." },
              solution: { fr: "$20\\text{ cm}$.", en: "$20$." }
            },
            {
              question: { fr: "Si on double la vitesse $v$ dans un champ $\\vec{B}$ uniforme, par combien est multiplié le rayon cyclotron $R$ ?", en: "If speed $v$ doubles in uniform $\\vec{B}$, cyclotron radius $R$ multiplies by?" },
              answers: ["2"],
              hint: { fr: "$R = mv/(|q|B) \\propto v$.", en: "$2$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Si on double le champ $B$, par combien est multipliée la pulsation cyclotron $\\omega_c$ ?", en: "If $B$ doubles, cyclotron frequency $\\omega_c$ multiplies by?" },
              answers: ["2"],
              hint: { fr: "$\\omega_c = |q|B/m \\propto B$.", en: "$2$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Un proton ($q = +e$) accéléré depuis le repos sous une tension $U = 500\\text{ V}$ acquiert quelle énergie cinétique (en $\\text{eV}$) ?", en: "Kinetic energy ($\\text{eV}$) of a proton accelerated from rest through $U = 500\\text{ V}$?" },
              answers: ["500"],
              hint: { fr: "$E_c = e U = 500\\text{ eV}$.", en: "$500$." },
              solution: { fr: "$500\\text{ eV}$.", en: "$500$." }
            },
            {
              question: { fr: "Un ion $\\text{He}^{2+}$ ($q = 2e$) est accéléré depuis le repos sous $U = 300\\text{ V}$. Énergie cinétique acquise (en $\\text{eV}$) ?", en: "Kinetic energy ($\\text{eV}$) of $\\text{He}^{2+}$ accelerated from rest through $300\\text{ V}$?" },
              answers: ["600"],
              hint: { fr: "$q U = 2e \\times 300\\text{ V} = 600\\text{ eV}$.", en: "$600$." },
              solution: { fr: "$600\\text{ eV}$.", en: "$600$." }
            },
            {
              question: { fr: "Pour $E_p(x) = 3x^2 - 12x$ (en SI), quelle est la position d'équilibre $x_{\\text{éq}}$ (où $dE_p/dx = 0$) ?", en: "Equilibrium position $x_{\\text{eq}}$ for $E_p(x) = 3x^2 - 12x$?" },
              answers: ["2"],
              hint: { fr: "$6x - 12 = 0$.", en: "$2$." },
              solution: { fr: "$x_{\\text{éq}} = 2\\text{ m}$ (stable car $E''_p = 6 > 0$).", en: "$2$." }
            },
            {
              question: { fr: "Force de frottement fluide $\\vec{f} = -\\alpha\\vec{v}$ : vitesse limite $v_{\\lim} = mg/\\alpha$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $m = 2\\text{ kg}, g = 10, \\alpha = 4\\text{ kg}\\cdot\\text{s}^{-1}$ ?", en: "Terminal speed $mg/\\alpha$ ($\\text{m/s}$) for $m = 2, g = 10, \\alpha = 4$?" },
              answers: ["5"],
              hint: { fr: "$20 / 4$.", en: "$5$." },
              solution: { fr: "$5\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$5$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Vitesse (en $\\text{m}\\cdot\\text{s}^{-1}$) sélectionnée par un filtre de Wien avec $E = 2000\\text{ V}\\cdot\\text{m}^{-1}$ et $B = 0{,}05\\text{ T}$ ?", en: "Wien filter speed ($\\text{m/s}$) for $E = 2000, B = 0.05$?" },
          answers: ["40000"],
          hint: { fr: "$2000 / 0{,}05$.", en: "$40000$." },
          solution: { fr: "$40\\,000\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$40000$." }
        },
        {
          question: { fr: "Position d'équilibre $x_{\\text{éq}}$ pour $E_p(x) = 2x^2 - 20x + 7$ ?", en: "Equilibrium position for $E_p(x) = 2x^2 - 20x + 7$?" },
          answers: ["5"],
          hint: { fr: "$4x - 20 = 0$.", en: "$5$." },
          solution: { fr: "$5$.", en: "$5$." }
        },
        {
          question: { fr: "Accélération radiale $r\\dot{\\theta}^2$ (en $\\text{m}\\cdot\\text{s}^{-2}$) pour $r = 3\\text{ m}$ et $\\dot{\\theta} = 4\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Centripetal acceleration $r\\dot{\\theta}^2$ for $r = 3, \\dot{\\theta} = 4$?" },
          answers: ["48"],
          hint: { fr: "$3 \\times 16$.", en: "$48$." },
          solution: { fr: "$48\\text{ m}\\cdot\\text{s}^{-2}$.", en: "$48$." }
        },
        {
          question: { fr: "Travail (en $\\text{J}$) de la force magnétique sur une particule parcourant un demi-cercle dans $\\vec{B}$ uniforme ?", en: "Work ($\\text{J}$) of magnetic force over a semicircle?" },
          answers: ["0"],
          hint: { fr: "Toujours nul.", en: "$0$." },
          solution: { fr: "$0\\text{ J}$.", en: "$0$." }
        },
        {
          question: { fr: "Rayon $R$ (en $\\text{m}$) si $v = 5\\times 10^4\\text{ m}\\cdot\\text{s}^{-1}$ et $\\omega_c = 2{,}5\\times 10^5\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Radius $R$ ($\\text{m}$) for $v = 5\\times 10^4, \\omega_c = 2.5\\times 10^5$?" },
          answers: ["0.2", "1/5"],
          hint: { fr: "$v / \\omega_c$.", en: "$0.2$." },
          solution: { fr: "$0{,}2\\text{ m}$.", en: "$0.2$." }
        }
      ]
    }
  },
  {
    yearId: "mpsi",
    themeId: "mpsi-pc-meca-elec",
    chapter: {
      id: "mpsi-pc-induction",
      title: {
        fr: "Champ magnétique, induction de Faraday et forces de Laplace",
        en: "Magnetic Fields, Faraday Induction & Laplace Forces"
      },
      subtitle: {
        fr: "Flux magnétique $\\Phi$, loi de Faraday $e = -d\\Phi/dt$, loi de Lenz, force de Laplace et rails de Laplace",
        en: "Magnetic flux $\\Phi$, Faraday's law $e = -d\\Phi/dt$, Lenz's law & Laplace rails"
      },
      diagram: "laplace",
      sections: [
        {
          title: {
            fr: "1. Loi de Faraday, loi de Lenz et conversion électromécanique de Laplace",
            en: "1. Faraday's Law, Lenz's Law & Laplace Forces"
          },
          content: {
            fr: "**1. Flux magnétique et loi de Faraday :**\nLe flux du champ magnétique $\\vec{B}$ à travers une surface orientée $S$ ($N$ spires) vaut $\\Phi = N\\,\\vec{B}\\cdot\\vec{S} = N B S \\cos\\theta$ (en webers $\\text{Wb}$). Toute variation de flux engendre une force électromotrice induite (convention générateur orientée avec le sens de $\\vec{S}$ par la règle de la main droite) :\n$$e = -\\frac{d\\Phi}{dt}.$$\n**Loi de Lenz :** Les phénomènes d'induction s'opposent par leurs effets aux causes qui leur ont donné naissance (freinage par courants de Foucault).\n\n**2. Inductance propre $L$ et mutuelle $M$ :**\n$\\Phi_{\\text{propre}} = L\\,i$, d'où $e = -L\\frac{di}{dt}$. Pour un solénoïde long ($n$ spires/m) : $B = \\mu_0 n I$.\n\n**3. Force de Laplace et rails de Laplace :**\nUn conducteur de longueur $\\vec{\\ell}$ parcouru par $i$ dans $\\vec{B}$ uniforme subit :\n$$\\vec{F}_L = i\\,\\vec{\\ell} \\wedge \\vec{B}.$$\nSur des **rails de Laplace** (tige de longueur $a$ glissant à vitesse $v$ perpendiculairement à $\\vec{B}$), $e = -B a v$ et la puissance de la force de Laplace vérifie le bilan exact de conversion électromécanique : $\\mathcal{P}_{\\text{Laplace}} + e\\,i = 0$.",
            en: "**1. Faraday's law:** Flux $\\Phi = N B S \\cos\\theta$, induced emf $e = -d\\Phi/dt$. Lenz's law: induction opposes its cause. **2. Inductance:** $\\Phi = Li$, $e = -L\\,di/dt$. **3. Laplace force:** $\\vec{F}_L = i\\vec{\\ell}\\wedge\\vec{B}$. On Laplace rails, $e = -Bav$ and $\\mathcal{P}_{\\text{Laplace}} + ei = 0$."
          },
          tip: {
            fr: "Vérifie toujours ton signe dans les rails de Laplace avec la **loi de Lenz** : si la tige avance sans générateur, la force de Laplace doit **freiner** la tige ! Et l'identité $\\mathcal{P}_{\\text{Laplace}} + e\\,i = 0$ est un test infaillible d'orientation.",
            en: "Always check signs with Lenz's law: without a generator, the Laplace force must brake the moving bar, and $\\mathcal{P}_{\\text{Laplace}} + ei = 0$."
          },
          formula: "$$\\Phi = N\\vec{B}\\cdot\\vec{S} \\quad ; \\quad e = -\\frac{d\\Phi}{dt} \\quad ; \\quad \\vec{F}_L = i\\,\\vec{\\ell}\\wedge\\vec{B} \\quad ; \\quad \\mathcal{P}_L + e\\,i = 0$$",
          example: {
            problem: {
              fr: "Une tige conductrice de longueur $a = 0{,}20\\text{ m}$ glisse à vitesse constante $v = 5\\text{ m}\\cdot\\text{s}^{-1}$ sur deux rails parallèles fermés par une résistance $R = 0{,}40\\,\\Omega$, dans un champ uniforme orthogonal $B = 0{,}50\\text{ T}$. Calculer $|e|$, le courant induit $i$ et la norme de la force de freinage de Laplace $F_L$.",
              en: "A conducting bar ($a = 0.20\\text{ m}$) slides at $v = 5\\text{ m/s}$ on rails closed by $R = 0.40\\,\\Omega$ in perpendicular $B = 0.50\\text{ T}$. Find $|e|$, $i$, and Laplace braking force $F_L$."
            },
            steps: [
              {
                title: { fr: "Calculer la f.é.m. induite $|e|$", en: "Compute induced emf $|e|$" },
                detail: {
                  fr: "$|e| = B\\,a\\,v = 0{,}50 \\times 0{,}20 \\times 5 = 0{,}50\\text{ V}$.",
                  en: "$|e| = 0.50\\text{ V}$."
                }
              },
              {
                title: { fr: "Déduire $i$ et la force de Laplace $F_L$", en: "Compute $i$ and $F_L$" },
                detail: {
                  fr: "$i = \\frac{|e|}{R} = \\frac{0{,}50}{0{,}40} = 1{,}25\\text{ A}$, puis $F_L = i\\,a\\,B = 1{,}25 \\times 0{,}20 \\times 0{,}50 = 0{,}125\\text{ N}$.",
                  en: "$i = 1.25\\text{ A}$, $F_L = 0.125\\text{ N}$."
                }
              }
            ],
            conclusion: {
              fr: "$|e| = 0{,}50\\text{ V}$, $i = 1{,}25\\text{ A}$ et $F_L = 0{,}125\\text{ N}$ (force de freinage).",
              en: "$|e| = 0.50\\text{ V}$, $i = 1.25\\text{ A}$, $F_L = 0.125\\text{ N}$."
            }
          },
          exercises: [
            {
              question: { fr: "Flux magnétique $\\Phi$ (en $\\text{Wb}$) à travers $N = 100$ spires de surface $S = 0{,}02\\text{ m}^2$ perpendiculaires à $B = 0{,}5\\text{ T}$ ?", en: "Flux $\\Phi$ ($\\text{Wb}$) through $100$ turns ($S = 0.02\\text{ m}^2$) perpendicular to $B = 0.5\\text{ T}$?" },
              answers: ["1"],
              hint: { fr: "$100 \\times 0{,}02 \\times 0{,}5$.", en: "$1$." },
              solution: { fr: "$1\\text{ Wb}$.", en: "$1$." }
            },
            {
              question: { fr: "Le flux passe linéairement de $0{,}8\\text{ Wb}$ à $0{,}2\\text{ Wb}$ en $\\Delta t = 0{,}1\\text{ s}$. Norme de la f.é.m. induite $|e|$ (en $\\text{V}$) ?", en: "Flux drops linearly from $0.8$ to $0.2\\text{ Wb}$ in $0.1\\text{ s}$. Find $|e|$ ($\\text{V}$)." },
              answers: ["6"],
              hint: { fr: "$|0{,}2 - 0{,}8| / 0{,}1$.", en: "$6$." },
              solution: { fr: "$6\\text{ V}$.", en: "$6$." }
            },
            {
              question: { fr: "Force de Laplace $F_L = i\\ell B$ (en $\\text{N}$) sur un fil de $\\ell = 0{,}5\\text{ m}$ parcouru par $i = 4\\text{ A}$ orthogonal à $B = 0{,}3\\text{ T}$ ?", en: "Laplace force ($\\text{N}$) on $\\ell = 0.5\\text{ m}$, $i = 4\\text{ A}$ perpendicular to $B = 0.3\\text{ T}$?" },
              answers: ["0.6"],
              hint: { fr: "$4 \\times 0{,}5 \\times 0{,}3$.", en: "$0.6$." },
              solution: { fr: "$0{,}6\\text{ N}$.", en: "$0.6$." }
            },
            {
              question: { fr: "Rails de Laplace ($a = 0{,}4\\text{ m}$, $B = 0{,}5\\text{ T}$, $v = 10\\text{ m}\\cdot\\text{s}^{-1}$). F.é.m. induite $|e|$ (en $\\text{V}$) ?", en: "Laplace rails ($a = 0.4\\text{ m}, B = 0.5\\text{ T}, v = 10\\text{ m/s}$). Find $|e|$ ($\\text{V}$)." },
              answers: ["2"],
              hint: { fr: "$B a v = 0{,}5 \\times 0{,}4 \\times 10$.", en: "$2$." },
              solution: { fr: "$2\\text{ V}$.", en: "$2$." }
            },
            {
              question: { fr: "Dans une bobine $L = 0{,}25\\text{ H}$, le courant varie à $\\frac{di}{dt} = 12\\text{ A}\\cdot\\text{s}^{-1}$. Norme de $e = -L\\frac{di}{dt}$ (en $\\text{V}$) ?", en: "Coil $L = 0.25\\text{ H}$ with $di/dt = 12\\text{ A/s}$. Find $|e|$ ($\\text{V}$)." },
              answers: ["3"],
              hint: { fr: "$0{,}25 \\times 12$.", en: "$3$." },
              solution: { fr: "$3\\text{ V}$.", en: "$3$." }
            },
            {
              question: { fr: "Flux propre $\\Phi = L i$ (en $\\text{Wb}$) d'une bobine $L = 0{,}5\\text{ H}$ traversée par $i = 4\\text{ A}$ ?", en: "Self-flux $\\Phi = Li$ ($\\text{Wb}$) for $L = 0.5\\text{ H}, i = 4\\text{ A}$?" },
              answers: ["2"],
              hint: { fr: "$0{,}5 \\times 4$.", en: "$2$." },
              solution: { fr: "$2\\text{ Wb}$.", en: "$2$." }
            },
            {
              question: { fr: "Puissance mécanique fournie à un rail générateur où $|e| = 4\\text{ V}$ et $i = 3\\text{ A}$ (en $\\text{W}$) ?", en: "Mechanical power ($\\text{W}$) supplied to a rail generator with $|e| = 4\\text{ V}, i = 3\\text{ A}$?" },
              answers: ["12"],
              hint: { fr: "$\\mathcal{P} = |e| i = 12\\text{ W}$.", en: "$12$." },
              solution: { fr: "$12\\text{ W}$.", en: "$12$." }
            },
            {
              question: { fr: "Moment magnétique $\\mathcal{M} = N i S$ (en $\\text{A}\\cdot\\text{m}^2$) d'une bobine ($N = 50$, $i = 2\\text{ A}$, $S = 0{,}01\\text{ m}^2$) ?", en: "Magnetic moment $NiS$ ($\\text{A}\\cdot\\text{m}^2$) for $N=50, i=2, S=0.01$?" },
              answers: ["1"],
              hint: { fr: "$50 \\times 2 \\times 0{,}01$.", en: "$1$." },
              solution: { fr: "$1\\text{ A}\\cdot\\text{m}^2$.", en: "$1$." }
            },
            {
              question: { fr: "Couple magnétique maximal $\\Gamma = \\mathcal{M} B$ (en $\\text{N}\\cdot\\text{m}$) subi par un dipôle $\\mathcal{M} = 4\\text{ A}\\cdot\\text{m}^2$ dans $B = 0{,}25\\text{ T}$ ?", en: "Max magnetic torque $\\mathcal{M} B$ ($\\text{N}\\cdot\\text{m}$) for $\\mathcal{M} = 4, B = 0.25\\text{ T}$?" },
              answers: ["1"],
              hint: { fr: "$4 \\times 0{,}25$.", en: "$1$." },
              solution: { fr: "$1\\text{ N}\\cdot\\text{m}$.", en: "$1$." }
            },
            {
              question: { fr: "Une spire tourne à $\\omega = 100\\text{ rad}\\cdot\\text{s}^{-1}$ dans $B$ tel que $\\Phi(t) = 0{,}05\\cos(100 t)\\text{ Wb}$. Amplitude $E_{\\max}$ de la f.é.m. (en $\\text{V}$) ?", en: "Flux $\\Phi(t) = 0.05\\cos(100 t)\\text{ Wb}$. Peak induced emf $E_{\\max}$ ($\\text{V}$)?" },
              answers: ["5"],
              hint: { fr: "$|-\\Phi_0\\omega| = 0{,}05 \\times 100$.", en: "$5$." },
              solution: { fr: "$5\\text{ V}$.", en: "$5$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "F.é.m. induite $|e|$ (en $\\text{V}$) si $\\Phi$ varie de $0{,}4\\text{ Wb}$ en $0{,}05\\text{ s}$ ?", en: "$|e|$ ($\\text{V}$) if $\\Phi$ changes by $0.4\\text{ Wb}$ in $0.05\\text{ s}$?" },
          answers: ["8"],
          hint: { fr: "$0{,}4 / 0{,}05$.", en: "$8$." },
          solution: { fr: "$8\\text{ V}$.", en: "$8$." }
        },
        {
          question: { fr: "Force de Laplace (en $\\text{N}$) sur $\\ell = 0{,}2\\text{ m}$, $i = 5\\text{ A}$, $B = 0{,}4\\text{ T}$ (orthogonaux) ?", en: "Laplace force ($\\text{N}$) for $\\ell=0.2, i=5, B=0.4$?" },
          answers: ["0.4"],
          hint: { fr: "$0{,}2 \\times 5 \\times 0{,}4$.", en: "$0.4$." },
          solution: { fr: "$0{,}4\\text{ N}$.", en: "$0.4$." }
        },
        {
          question: { fr: "Rails de Laplace ($a = 0{,}5\\text{ m}$, $B = 0{,}2\\text{ T}$, $v = 15\\text{ m}\\cdot\\text{s}^{-1}$) : trouver $|e|$ (en $\\text{V}$).", en: "Laplace rails ($a=0.5, B=0.2, v=15$): find $|e|$ ($\\text{V}$)." },
          answers: ["1.5"],
          hint: { fr: "$0{,}2 \\times 0{,}5 \\times 15$.", en: "$1.5$." },
          solution: { fr: "$1{,}5\\text{ V}$.", en: "$1.5$." }
        },
        {
          question: { fr: "Norme de $e$ (en $\\text{V}$) pour $L = 0{,}4\\text{ H}$ et $di/dt = 25\\text{ A}\\cdot\\text{s}^{-1}$ ?", en: "$|e|$ ($\\text{V}$) for $L = 0.4\\text{ H}, di/dt = 25\\text{ A/s}$?" },
          answers: ["10"],
          hint: { fr: "$0{,}4 \\times 25$.", en: "$10$." },
          solution: { fr: "$10\\text{ V}$.", en: "$10$." }
        },
        {
          question: { fr: "Amplitude $E_{\\max}$ (en $\\text{V}$) si $\\Phi(t) = 0{,}02\\sin(200t)\\text{ Wb}$ ?", en: "Peak emf ($\\text{V}$) if $\\Phi(t) = 0.02\\sin(200t)\\text{ Wb}$?" },
          answers: ["4"],
          hint: { fr: "$0{,}02 \\times 200$.", en: "$4$." },
          solution: { fr: "$4\\text{ V}$.", en: "$4$." }
        }
      ]
    }
  },

  // =========================================================================
  // PCSI — 5 chapitres supplémentaires
  // =========================================================================
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-signaux",
      title: {
        fr: "Oscillateur harmonique, signaux, interférences et ondes stationnaires",
        en: "Harmonic Oscillator, Signals, Interference & Standing Waves"
      },
      subtitle: {
        fr: "Équation $\\ddot{x} + \\omega_0^2 x = 0$, spectre de Fourier, propagation, interférences et corde vibrante",
        en: "$\\ddot{x} + \\omega_0^2 x = 0$, Fourier spectrum, wave propagation, interference & standing modes"
      },
      diagram: "corde-stationnaire",
      sections: [
        {
          title: {
            fr: "1. Oscillateur harmonique, spectre et ondes stationnaires",
            en: "1. Harmonic Oscillator, Spectra & Standing Waves"
          },
          content: {
            fr: "**1. Oscillateur harmonique non amorti :**\nUn système conservatif près d'un minimum d'énergie potentielle vérifie $\\ddot{x} + \\omega_0^2 x = 0$, de solution $x(t) = X_m\\cos(\\omega_0 t + \\varphi)$.\n- Ressort horizontal/vertical : $\\omega_0 = \\sqrt{\\frac{k}{m}}$ ; pendule simple (petits angles) : $\\omega_0 = \\sqrt{\\frac{g}{\\ell}}$ ; circuit LC : $\\omega_0 = \\frac{1}{\\sqrt{LC}}$.\n- Énergie mécanique constante : $E_m = \\frac{1}{2}m\\dot{x}^2 + \\frac{1}{2}kx^2 = \\frac{1}{2}k X_m^2$.\n\n**2. Signaux périodiques, propagation et interférences :**\nTout signal périodique de fréquence $f_1$ se décompose en série de Fourier (harmoniques $n f_1$). Une onde progressive $s(x,t) = A\\cos(\\omega t - kx)$ vérifie $c = \\omega/k = \\lambda f$. Deux ondes cohérentes d'égale intensité $I_0$ donnent $I = 2 I_0(1 + \\cos\\Delta\\varphi) = 4 I_0 \\cos^2(\\Delta\\varphi/2)$.\n\n**3. Modes propres d'une corde vibrante (longueur $L$, tension $T_0$, masse linéique $\\mu$) :**\n$$c = \\sqrt{\\frac{T_0}{\\mu}} \\quad ; \\quad f_n = n\\frac{c}{2L} \\quad (n \\ge 1).$$",
            en: "**1. Harmonic oscillator:** $\\ddot{x} + \\omega_0^2 x = 0$ ($\\omega_0 = \\sqrt{k/m}$, $\\sqrt{g/\\ell}$, or $1/\\sqrt{LC}$), $E_m = \\frac{1}{2}kX_m^2$. **2. Waves & interference:** $c = \\omega/k = \\lambda f$, $I = 4I_0\\cos^2(\\Delta\\varphi/2)$. **3. Vibrating string:** $c = \\sqrt{T_0/\\mu}$, eigenfrequencies $f_n = nc/(2L)$."
          },
          tip: {
            fr: "Pour un pendule simple, la période $T_0 = 2\\pi\\sqrt{\\ell/g}$ est **indépendante de la masse $m$** (isochronisme aux petits angles). Sur une corde vibrante, multiplier la tension $T_0$ par $4$ double la célérité $c$ et donc la fréquence $f_1$ !",
            en: "Pendulum period $2\\pi\\sqrt{\\ell/g}$ does not depend on mass! Quadrupling string tension $T_0$ doubles $c$ and $f_1$."
          },
          formula: "$$\\ddot{x} + \\omega_0^2 x = 0 \\quad ; \\quad E_m = \\frac{1}{2}kX_m^2 \\quad ; \\quad I = 4I_0\\cos^2\\left(\\frac{\\Delta\\varphi}{2}\\right) \\quad ; \\quad c = \\sqrt{\\frac{T_0}{\\mu}}$$",
          example: {
            problem: {
              fr: "Une corde de masse linéique $\\mu = 1{,}0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^{-1}$ et de longueur $L = 0{,}50\\text{ m}$ est tendue par $T_0 = 40\\text{ N}$. Calculer la célérité $c$ des ondes transversales et la fréquence fondamentale $f_1$.",
              en: "A string ($\\mu = 1.0\\times 10^{-3}\\text{ kg/m}, L = 0.50\\text{ m}$) is under tension $T_0 = 40\\text{ N}$. Find wave speed $c$ and $f_1$."
            },
            steps: [
              {
                title: { fr: "Calculer la célérité $c = \\sqrt{T_0 / \\mu}$", en: "Compute wave speed $c$" },
                detail: {
                  fr: "$c = \\sqrt{\\frac{40}{10^{-3}}} = \\sqrt{40\\,000} = 200\\text{ m}\\cdot\\text{s}^{-1}$.",
                  en: "$c = \\sqrt{40\\,000} = 200\\text{ m/s}$."
                }
              },
              {
                title: { fr: "Calculer le fondamental $f_1$", en: "Compute fundamental $f_1$" },
                detail: {
                  fr: "$f_1 = \\frac{c}{2L} = \\frac{200}{2 \\times 0{,}50} = 200\\text{ Hz}$.",
                  en: "$f_1 = 200\\text{ Hz}$."
                }
              }
            ],
            conclusion: {
              fr: "$c = 200\\text{ m}\\cdot\\text{s}^{-1}$ et $f_1 = 200\\text{ Hz}$.",
              en: "$c = 200\\text{ m/s}$ and $f_1 = 200\\text{ Hz}$."
            }
          },
          exercises: [
            {
              question: { fr: "Pulsation propre $\\omega_0$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un oscillateur masse-ressort ($k = 80\\text{ N}\\cdot\\text{m}^{-1}$, $m = 5\\text{ kg}$) ?", en: "$\\omega_0$ ($\\text{rad/s}$) for $k = 80\\text{ N/m}, m = 5\\text{ kg}$?" },
              answers: ["4"],
              hint: { fr: "$\\sqrt{80 / 5} = \\sqrt{16}$.", en: "$4$." },
              solution: { fr: "$4\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$4$." }
            },
            {
              question: { fr: "Vitesse maximale $v_{\\max} = \\omega_0 X_m$ (en $\\text{m}\\cdot\\text{s}^{-1}$) si $\\omega_0 = 10\\text{ rad}\\cdot\\text{s}^{-1}$ et $X_m = 0{,}3\\text{ m}$ ?", en: "Max speed $\\omega_0 X_m$ ($\\text{m/s}$) for $\\omega_0 = 10, X_m = 0.3\\text{ m}$?" },
              answers: ["3"],
              hint: { fr: "$10 \\times 0{,}3$.", en: "$3$." },
              solution: { fr: "$3\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$3$." }
            },
            {
              question: { fr: "Pendule simple ($\\ell = 0{,}4\\text{ m}$, $g = 10\\text{ m}\\cdot\\text{s}^{-2}$) : calculer $\\omega_0 = \\sqrt{g/\\ell}$ (en $\\text{rad}\\cdot\\text{s}^{-1}$).", en: "Simple pendulum ($\\ell = 0.4\\text{ m}, g = 10$). Find $\\omega_0$ ($\\text{rad/s}$)." },
              answers: ["5"],
              hint: { fr: "$\\sqrt{10 / 0{,}4} = \\sqrt{25}$.", en: "$5$." },
              solution: { fr: "$5\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$5$." }
            },
            {
              question: { fr: "Célérité $c = \\sqrt{T_0/\\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) sur une corde ($T_0 = 81\\text{ N}$, $\\mu = 0{,}01\\text{ kg}\\cdot\\text{m}^{-1}$) ?", en: "String speed $c$ ($\\text{m/s}$) for $T_0 = 81\\text{ N}, \\mu = 0.01\\text{ kg/m}$?" },
              answers: ["90"],
              hint: { fr: "$\\sqrt{81 / 0{,}01} = \\sqrt{8100} = 90$.", en: "$90$." },
              solution: { fr: "$90\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$90$." }
            },
            {
              question: { fr: "Pour $T_0 = 36\\text{ N}$ et $\\mu = 0{,}0025\\text{ kg}\\cdot\\text{m}^{-1}$, calculer la célérité $c = \\sqrt{T_0/\\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$).", en: "Find $c = \\sqrt{T_0/\\mu}$ ($\\text{m/s}$) for $T_0 = 36\\text{ N}$ and $\\mu = 0.0025\\text{ kg/m}$." },
              answers: ["120"],
              hint: { fr: "$36 / 0{,}0025 = 14\\,400$, dont la racine vaut $120$.", en: "$120$." },
              solution: { fr: "$120\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$120$." }
            },
            {
              question: { fr: "Énergie mécanique $E_m = \\frac{1}{2}kX_m^2$ (en $\\text{J}$) pour $k = 200\\text{ N}\\cdot\\text{m}^{-1}$ et $X_m = 0{,}1\\text{ m}$ ?", en: "$E_m = \\frac{1}{2}kX_m^2$ ($\\text{J}$) for $k = 200, X_m = 0.1\\text{ m}$?" },
              answers: ["1"],
              hint: { fr: "$100 \\times 0{,}01$.", en: "$1$." },
              solution: { fr: "$1\\text{ J}$.", en: "$1$." }
            },
            {
              question: { fr: "Deux sources cohérentes ($I_0 = 10$) ont un déphasage $\\Delta\\varphi = \\frac{2\\pi}{3}$. Calculer $I = 4I_0\\cos^2(\\pi/3)$.", en: "Two coherent sources ($I_0 = 10$) with $\\Delta\\varphi = 2\\pi/3$. Find $I$." },
              answers: ["10"],
              hint: { fr: "$\\cos(\\pi/3) = 1/2 \\implies 4 \\times 10 \\times 1/4 = 10$.", en: "$10$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "Dans le spectre de Fourier d'un signal carré de fondamental $f_1 = 50\\text{ Hz}$, quelle est la fréquence (en $\\text{Hz}$) de l'harmonique de rang $3$ ?", en: "In a $50\\text{ Hz}$ square wave spectrum, find the 3rd harmonic frequency ($\\text{Hz}$)." },
              answers: ["150"],
              hint: { fr: "$3 \\times 50$.", en: "$150$." },
              solution: { fr: "$150\\text{ Hz}$.", en: "$150$." }
            },
            {
              question: { fr: "Si on multiplie par $9$ la tension $T_0$ d'une corde, par combien est multipliée sa fréquence fondamentale $f_1$ ?", en: "If string tension $T_0$ multiplies by $9$, fundamental frequency $f_1$ multiplies by?" },
              answers: ["3"],
              hint: { fr: "$\\sqrt{9} = 3$.", en: "$3$." },
              solution: { fr: "$3$.", en: "$3$." }
            },
            {
              question: { fr: "Distance entre un nœud et le ventre voisin (en $\\text{cm}$) pour une onde stationnaire de $\\lambda = 40\\text{ cm}$ ?", en: "Distance ($\\text{cm}$) between a node and the nearest antinode for $\\lambda = 40\\text{ cm}$?" },
              answers: ["10"],
              hint: { fr: "$\\lambda / 4$.", en: "$10$." },
              solution: { fr: "$10\\text{ cm}$.", en: "$10$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Pulsation $\\omega_0$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un ressort $k = 144\\text{ N}\\cdot\\text{m}^{-1}$, $m = 4\\text{ kg}$ ?", en: "$\\omega_0$ ($\\text{rad/s}$) for $k = 144, m = 4$?" },
          answers: ["6"],
          hint: { fr: "$\\sqrt{36}$.", en: "$6$." },
          solution: { fr: "$6\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$6$." }
        },
        {
          question: { fr: "Célérité $c$ (en $\\text{m}\\cdot\\text{s}^{-1}$) sur une corde ($T_0 = 25\\text{ N}$, $\\mu = 0{,}01\\text{ kg}\\cdot\\text{m}^{-1}$) ?", en: "Wave speed $c$ ($\\text{m/s}$) for $T_0 = 25\\text{ N}, \\mu = 0.01\\text{ kg/m}$?" },
          answers: ["50"],
          hint: { fr: "$\\sqrt{2500}$.", en: "$50$." },
          solution: { fr: "$50\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$50$." }
        },
        {
          question: { fr: "Intensité $I = 4I_0\\cos^2(\\Delta\\varphi/2)$ si $I_0 = 6$ et $\\Delta\\varphi = \\pi/2$ ?", en: "Find $I$ for $I_0 = 6$ and $\\Delta\\varphi = \\pi/2$." },
          answers: ["12"],
          hint: { fr: "$\\cos^2(\\pi/4) = 1/2 \\implies 4 \\times 6 \\times 0{,}5$.", en: "$12$." },
          solution: { fr: "$12$.", en: "$12$." }
        },
        {
          question: { fr: "Accélération maximale $\\omega_0^2 X_m$ (en $\\text{m}\\cdot\\text{s}^{-2}$) pour $\\omega_0 = 5$ et $X_m = 0{,}2\\text{ m}$ ?", en: "Max acceleration $\\omega_0^2 X_m$ for $\\omega_0 = 5, X_m = 0.2$?" },
          answers: ["5"],
          hint: { fr: "$25 \\times 0{,}2$.", en: "$5$." },
          solution: { fr: "$5\\text{ m}\\cdot\\text{s}^{-2}$.", en: "$5$." }
        },
        {
          question: { fr: "Fondamental $f_1$ (en $\\text{Hz}$) d'une corde ($L = 0{,}8\\text{ m}$, $c = 160\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "$f_1$ ($\\text{Hz}$) for $L = 0.8\\text{ m}, c = 160\\text{ m/s}$?" },
          answers: ["100"],
          hint: { fr: "$160 / 1{,}6$.", en: "$100$." },
          solution: { fr: "$100\\text{ Hz}$.", en: "$100$." }
        }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-elec-filtrage",
      title: {
        fr: "Électrocinétique ARQS, circuits RC/RL/RLC, RSF et filtrage de Bode",
        en: "Circuit Analysis, RC/RL/RLC, AC Steady State & Bode Filtering"
      },
      subtitle: {
        fr: "Fonction de transfert $\\underline{H}(j\\omega)$, gain $G_{\\text{dB}} = 20\\log|\\underline{H}|$, coupure à $-3\\text{ dB}$ et pentes asymptotiques",
        en: "Transfer function $\\underline{H}(j\\omega)$, Bode gain $G_{\\text{dB}}$, $-3\\text{ dB}$ cutoff & asymptotic slopes"
      },
      diagram: "bode",
      sections: [
        {
          title: {
            fr: "1. Fonction de transfert, diagramme de Bode et filtrage linéaire",
            en: "1. Transfer Function, Bode Plots & Linear Filtering"
          },
          content: {
            fr: "**1. Fonction de transfert et diagramme de Bode :**\nPour un filtre linéaire en RSF, $\\underline{H}(j\\omega) = \\frac{\\underline{u}_s}{\\underline{u}_e}$. On représente en fonction de $\\log(\\omega/\\omega_0)$ :\n- Le **gain en décibels** : $G_{\\text{dB}}(\\omega) = 20\\log_{10}|\\underline{H}(j\\omega)|$.\n- La **phase** : $\\varphi(\\omega) = \\arg(\\underline{H}(j\\omega))$.\nLa **pulsation de coupure** $\\omega_c$ est définie par $|\\underline{H}(j\\omega_c)| = \\frac{H_{\\max}}{\\sqrt{2}}$, soit une chute de **$-3\\text{ dB}$** par rapport au gain maximal.\n\n**2. Filtres canoniques d'ordre 1 et 2 :**\n- **Passe-bas ordre 1 (RC) :** $\\underline{H} = \\frac{1}{1 + j\\omega/\\omega_0}$ ($\\omega_0 = \\frac{1}{RC}$). Asymptotes : $0\\text{ dB}$ (BF) et **$-20\\text{ dB/décade}$** (HF) ; phase $0 \\to -\\pi/2$ ($-\\pi/4$ en $\\omega_0$).\n- **Passe-haut ordre 1 (CR) :** $\\underline{H} = \\frac{j\\omega/\\omega_0}{1 + j\\omega/\\omega_0}$. Asymptote **$+20\\text{ dB/décade}$** en BF.\n- **Passe-bande ordre 2 (RLC sortie $R$) :** $\\underline{H} = \\frac{1}{1 + jQ\\left(\\frac{\\omega}{\\omega_0} - \\frac{\\omega_0}{\\omega}\\right)}$. Bande passante à $-3\\text{ dB}$ : $\\Delta\\omega = \\frac{\\omega_0}{Q}$.\n- **Passe-bas ordre 2 (RLC sortie $C$) :** pente **$-40\\text{ dB/décade}$** en HF, résonance si $Q > \\frac{1}{\\sqrt{2}}$.",
            en: "**1. Bode plots:** $\\underline{H}(j\\omega) = \\underline{u}_s/\\underline{u}_e$, $G_{\\text{dB}} = 20\\log_{10}|\\underline{H}|$. Cutoff at $-3\\text{ dB}$ ($|\\underline{H}| = H_{\\max}/\\sqrt{2}$). **2. Canonical filters:** 1st-order low-pass $\\frac{1}{1+j\\omega/\\omega_0}$ ($-20\\text{ dB/dec}$); 2nd-order band-pass bandwidth $\\Delta\\omega = \\omega_0 / Q$; 2nd-order low-pass ($-40\\text{ dB/dec}$, resonant for $Q > 1/\\sqrt{2}$)."
          },
          tip: {
            fr: "Un facteur $\\omega^n$ dans $|\\underline{H}|$ donne toujours une pente de **$20n\\text{ dB/décade}$** ! Et retiens la formule magique du passe-bande : $\\Delta\\omega = \\frac{\\omega_0}{Q}$ (plus $Q$ est grand, plus le filtre est sélectif).",
            en: "A factor $\\omega^n$ gives a slope of $20n\\text{ dB/decade}$! And for a band-pass filter, $\\Delta\\omega = \\omega_0 / Q$."
          },
          formula: "$$G_{\\text{dB}} = 20\\log_{10}|\\underline{H}| \\quad ; \\quad \\underline{H}_{\\text{PB1}} = \\frac{1}{1 + j\\frac{\\omega}{\\omega_0}} \\quad ; \\quad \\Delta\\omega = \\frac{\\omega_0}{Q}$$",
          example: {
            problem: {
              fr: "Un filtre passe-bande RLC série ($R = 20\\,\\Omega$, $L = 0{,}10\\text{ H}$, $C = 10\\,\\mu\\text{F}$, sortie aux bornes de $R$) a pour pulsation propre $\\omega_0 = 1000\\text{ rad}\\cdot\\text{s}^{-1}$. Calculer le facteur de qualité $Q$, la bande passante $\\Delta\\omega$, et le gain $G_{\\text{dB}}$ à $\\omega_0$.",
              en: "Series RLC band-pass ($R=20\\,\\Omega, L=0.10\\text{ H}, C=10\\,\\mu\\text{F}, \\omega_0 = 1000\\text{ rad/s}$). Find $Q$, bandwidth $\\Delta\\omega$, and gain at $\\omega_0$."
            },
            steps: [
              {
                title: { fr: "Calculer le facteur de qualité $Q$", en: "Compute quality factor $Q$" },
                detail: {
                  fr: "$Q = \\frac{L\\omega_0}{R} = \\frac{0{,}10 \\times 1000}{20} = 5$.",
                  en: "$Q = 5$."
                }
              },
              {
                title: { fr: "Calculer $\\Delta\\omega$ et $G_{\\text{dB}}(\\omega_0)$", en: "Compute $\\Delta\\omega$ and $G_{\\text{dB}}(\\omega_0)$" },
                detail: {
                  fr: "$\\Delta\\omega = \\frac{\\omega_0}{Q} = \\frac{1000}{5} = 200\\text{ rad}\\cdot\\text{s}^{-1}$. En $\\omega = \\omega_0$, $\\underline{H} = 1$, donc $G_{\\text{dB}}(\\omega_0) = 20\\log(1) = 0\\text{ dB}$.",
                  en: "$\\Delta\\omega = 200\\text{ rad/s}$ and $G_{\\text{dB}}(\\omega_0) = 0\\text{ dB}$."
                }
              }
            ],
            conclusion: {
              fr: "$Q = 5$, $\\Delta\\omega = 200\\text{ rad}\\cdot\\text{s}^{-1}$ et $G_{\\text{dB}}(\\omega_0) = 0\\text{ dB}$.",
              en: "$Q = 5$, $\\Delta\\omega = 200\\text{ rad/s}$, $G_{\\text{dB}}(\\omega_0) = 0\\text{ dB}$."
            }
          },
          exercises: [
            {
              question: { fr: "Calculer $G_{\\text{dB}} = 20\\log_{10}|\\underline{H}|$ (en $\\text{dB}$) si $|\\underline{H}| = 10$.", en: "Find $G_{\\text{dB}}$ if $|\\underline{H}| = 10$." },
              answers: ["20"],
              hint: { fr: "$20\\log(10) = 20$.", en: "$20$." },
              solution: { fr: "$20\\text{ dB}$.", en: "$20$." }
            },
            {
              question: { fr: "Calculer $G_{\\text{dB}}$ (en $\\text{dB}$) si $|\\underline{H}| = 0{,}01$ ($10^{-2}$).", en: "Find $G_{\\text{dB}}$ if $|\\underline{H}| = 0.01$." },
              answers: ["-40"],
              hint: { fr: "$20 \\times (-2)$.", en: "$-40$." },
              solution: { fr: "$-40\\text{ dB}$.", en: "$-40$." }
            },
            {
              question: { fr: "Pulsation de coupure $\\omega_0 = 1/(RC)$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un passe-bas RC avec $R = 1\\text{ k}\\Omega$ et $C = 2\\,\\mu\\text{F}$ ?", en: "Cutoff $\\omega_0 = 1/(RC)$ ($\\text{rad/s}$) for $R = 1\\text{ k}\\Omega, C = 2\\,\\mu\\text{F}$?" },
              answers: ["500"],
              hint: { fr: "$1 / (2\\times 10^{-3})$.", en: "$500$." },
              solution: { fr: "$500\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$500$." }
            },
            {
              question: { fr: "Pente asymptotique haute fréquence (en $\\text{dB/décade}$, avec signe) d'un filtre passe-bas d'ordre $1$ ?", en: "High-frequency Bode slope ($\\text{dB/decade}$) of a 1st-order low-pass filter?" },
              answers: ["-20"],
              hint: { fr: "$|\\underline{H}| \\sim \\omega_0 / \\omega \\propto \\omega^{-1}$.", en: "$-20$." },
              solution: { fr: "$-20\\text{ dB/décade}$.", en: "$-20$." }
            },
            {
              question: { fr: "Pente asymptotique haute fréquence (en $\\text{dB/décade}$, avec signe) d'un filtre passe-bas d'ordre $2$ ?", en: "High-frequency Bode slope ($\\text{dB/decade}$) of a 2nd-order low-pass filter?" },
              answers: ["-40"],
              hint: { fr: "$|\\underline{H}| \\propto \\omega^{-2}$.", en: "$-40$." },
              solution: { fr: "$-40\\text{ dB/décade}$.", en: "$-40$." }
            },
            {
              question: { fr: "Phase $\\varphi(\\omega_0)$ (en degrés, avec signe) d'un passe-bas d'ordre 1 $\\underline{H} = \\frac{1}{1+j\\omega/\\omega_0}$ à $\\omega = \\omega_0$ ?", en: "Phase $\\varphi(\\omega_0)$ (degrees) of 1st-order low-pass at $\\omega = \\omega_0$?" },
              answers: ["-45"],
              hint: { fr: "$-\\arctan(1) = -45^\\circ$.", en: "$-45$." },
              solution: { fr: "$-45^\\circ$.", en: "$-45$." }
            },
            {
              question: { fr: "Bande passante $\\Delta\\omega$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un passe-bande avec $\\omega_0 = 2000\\text{ rad}\\cdot\\text{s}^{-1}$ et $Q = 10$ ?", en: "Bandwidth $\\Delta\\omega$ ($\\text{rad/s}$) of a band-pass filter with $\\omega_0 = 2000, Q = 10$?" },
              answers: ["200"],
              hint: { fr: "$\\Delta\\omega = \\omega_0 / Q$.", en: "$200$." },
              solution: { fr: "$200\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$200$." }
            },
            {
              question: { fr: "Dans un passe-bas d'ordre 1 ($\\omega_0 = 100$), quelle est la valeur de $G_{\\text{dB}}$ asymptotique à $\\omega = 10\\,000$ (soit $2$ décades au-dessus) ?", en: "Asymptotic $G_{\\text{dB}}$ of a 1st-order low-pass $2$ decades above $\\omega_0$?" },
              answers: ["-40"],
              hint: { fr: "$2 \\times (-20\\text{ dB})$.", en: "$-40$." },
              solution: { fr: "$-40\\text{ dB}$.", en: "$-40$." }
            },
            {
              question: { fr: "À la fréquence de coupure d'un passe-bas ($H_{\\max} = 1$), de combien chute le gain par rapport à $0\\text{ dB}$ (en $\\text{dB}$, arrondi à l'entier avec signe) ?", en: "At the cutoff frequency ($H_{\\max} = 1$), what is $G_{\\text{dB}}$ (nearest integer)?" },
              answers: ["-3"],
              hint: { fr: "$20\\log(1/\\sqrt{2}) \\approx -3\\text{ dB}$.", en: "$-3$." },
              solution: { fr: "$-3\\text{ dB}$.", en: "$-3$." }
            },
            {
              question: { fr: "Pour un passe-haut d'ordre 1 $\\underline{H} = \\frac{j\\omega/\\omega_0}{1+j\\omega/\\omega_0}$, quelle est la pente asymptotique en basse fréquence (en $\\text{dB/décade}$) ?", en: "Low-frequency Bode slope ($\\text{dB/decade}$) of a 1st-order high-pass filter?" },
              answers: ["20", "+20"],
              hint: { fr: "$|\\underline{H}| \\sim \\omega/\\omega_0 \\propto \\omega^{+1}$.", en: "$+20$." },
              solution: { fr: "$+20\\text{ dB/décade}$.", en: "$+20$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Gain $G_{\\text{dB}}$ (en $\\text{dB}$) correspondant à $|\\underline{H}| = 100$ ?", en: "$G_{\\text{dB}}$ for $|\\underline{H}| = 100$?" },
          answers: ["40"],
          hint: { fr: "$20\\log(100)$.", en: "$40$." },
          solution: { fr: "$40\\text{ dB}$.", en: "$40$." }
        },
        {
          question: { fr: "Facteur de qualité $Q$ d'un passe-bande de pulsation propre $\\omega_0 = 5000$ et de bande passante $\\Delta\\omega = 250$ ?", en: "Quality factor $Q$ for $\\omega_0 = 5000, \\Delta\\omega = 250$?" },
          answers: ["20"],
          hint: { fr: "$Q = \\omega_0 / \\Delta\\omega$.", en: "$20$." },
          solution: { fr: "$Q = 20$.", en: "$20$." }
        },
        {
          question: { fr: "Pulsation de coupure $\\omega_0$ (en $\\text{rad}\\cdot\\text{s}^{-1}$) d'un filtre RC avec $R = 2\\text{ k}\\Omega$ et $C = 0{,}5\\,\\mu\\text{F}$ ?", en: "$\\omega_0$ ($\\text{rad/s}$) for $R = 2\\text{ k}\\Omega, C = 0.5\\,\\mu\\text{F}$?" },
          answers: ["1000"],
          hint: { fr: "$1 / (2\\times 10^3 \\times 0{,}5\\times 10^{-6})$.", en: "$1000$." },
          solution: { fr: "$1000\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$1000$." }
        },
        {
          question: { fr: "Un filtre d'ordre 2 de fonction $\\underline{H} = \\frac{1}{1 - (\\omega/\\omega_0)^2 + j\\omega/(Q\\omega_0)}$ atténue en HF avec quelle pente (en $\\text{dB/décade}$) ?", en: "High-frequency slope ($\\text{dB/decade}$) of a 2nd-order low-pass filter?" },
          answers: ["-40"],
          hint: { fr: "$-40\\text{ dB/décade}$.", en: "$-40$." },
          solution: { fr: "$-40\\text{ dB/décade}$.", en: "$-40$." }
        },
        {
          question: { fr: "Phase asymptotique en haute fréquence (en degrés, avec signe) d'un passe-bas d'ordre 1 ?", en: "High-frequency asymptotic phase (degrees) of a 1st-order low-pass?" },
          answers: ["-90"],
          hint: { fr: "$\\arg(1/(j\\omega)) = -\\pi/2$.", en: "$-90$." },
          solution: { fr: "$-90^\\circ$.", en: "$-90$." }
        }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-meca",
      title: {
        fr: "Mécanique du point, solide en rotation, force centrale et Lorentz",
        en: "Point Mechanics, Rigid-Body Rotation, Central Force & Lorentz"
      },
      subtitle: {
        fr: "PFD, TMC, moment d'inertie $J_\\Delta$, énergie $E_c = \\frac{1}{2}J_\\Delta\\omega^2$, Kepler et force de Lorentz",
        en: "Newton's laws, torque & moment of inertia $J_\\Delta$, rotational kinetic energy, Kepler & Lorentz"
      },
      diagram: "lorentz",
      sections: [
        {
          title: {
            fr: "1. Dynamique du solide en rotation, force centrale et particule chargée",
            en: "1. Rigid-Body Rotation, Central Forces & Charged Particles"
          },
          content: {
            fr: "**1. Solide en rotation autour d'un axe fixe $\\Delta$ :**\n- Moment cinétique scalaire : $L_\\Delta = J_\\Delta \\dot{\\theta}$, où $J_\\Delta = \\sum m_i r_i^2$ est le **moment d'inertie** (disque/cylindre plein : $J_\\Delta = \\frac{1}{2}MR^2$ ; cerceau : $MR^2$ ; tige autour de son centre : $\\frac{1}{12}ML^2$).\n- **Théorème du moment cinétique scalaire :** $J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta(\\vec{F}_{\\text{ext}})$.\n- **Énergie cinétique de rotation :** $E_c = \\frac{1}{2}J_\\Delta \\omega^2$ et puissance d'un couple $\\mathcal{P} = \\Gamma\\,\\omega$.\n\n**2. Forces centrales conservatives et lois de Kepler :**\nConservation de $\\vec{L}_O \\implies$ mouvement plan et loi des aires $r^2\\dot{\\theta} = C$. Pour un satellite en orbite circulaire de rayon $r$ autour de $M$ : $v = \\sqrt{\\frac{GM}{r}}$ et $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM}$. Vitesse de libération depuis $R$ : $v_{\\text{lib}} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_{\\text{circ}}$.\n\n**3. Force de Lorentz :**\n$\\vec{F} = q(\\vec{E} + \\vec{v}\\wedge\\vec{B})$. Dans $\\vec{B}$ uniforme avec $\\vec{v}_0 \\perp \\vec{B}$ : mouvement circulaire uniforme de rayon $R = \\frac{mv}{|q|B}$ et période $T_c = \\frac{2\\pi m}{|q|B}$.",
            en: "**1. Fixed-axis rotation:** $L_\\Delta = J_\\Delta\\omega$, $J_\\Delta\\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta$, $E_c = \\frac{1}{2}J_\\Delta\\omega^2$, $\\mathcal{P} = \\Gamma\\omega$. **2. Central force & Kepler:** $r^2\\dot{\\theta} = C$, circular orbit $v = \\sqrt{GM/r}$, escape speed $v_{\\text{esc}} = \\sqrt{2GM/R}$. **3. Lorentz force:** $R = mv/(|q|B)$, $T_c = 2\\pi m / (|q|B)$."
          },
          tip: {
            fr: "Retiens l'analogie parfaite translation $\\leftrightarrow$ rotation : $m \\leftrightarrow J_\\Delta$, $v \\leftrightarrow \\omega$, $F \\leftrightarrow \\Gamma$, $E_c = \\frac{1}{2}mv^2 \\leftrightarrow \\frac{1}{2}J_\\Delta\\omega^2$, $\\mathcal{P} = F v \\leftrightarrow \\Gamma\\omega$ !",
            en: "Use the translation-rotation dictionary: $m \\leftrightarrow J_\\Delta$, $v \\leftrightarrow \\omega$, $F \\leftrightarrow \\Gamma$, $E_c = \\frac{1}{2}J_\\Delta\\omega^2$, $\\mathcal{P} = \\Gamma\\omega$!"
          },
          formula: "$$J_\\Delta \\ddot{\\theta} = \\sum \\mathcal{M}_\\Delta \\quad ; \\quad E_c = \\frac{1}{2}J_\\Delta\\omega^2 \\quad ; \\quad v_{\\text{lib}} = \\sqrt{\\frac{2GM}{R}} \\quad ; \\quad R = \\frac{mv}{|q|B}$$",
          example: {
            problem: {
              fr: "Un cylindre homogène de masse $M = 4\\text{ kg}$ et de rayon $R = 0{,}5\\text{ m}$ ($J_\\Delta = \\frac{1}{2}MR^2$) tourne autour de son axe à $\\omega = 10\\text{ rad}\\cdot\\text{s}^{-1}$. Calculer $J_\\Delta$, son moment cinétique $L_\\Delta$ et son énergie cinétique $E_c$.",
              en: "A solid cylinder ($M = 4\\text{ kg}, R = 0.5\\text{ m}, J_\\Delta = \\frac{1}{2}MR^2$) spins at $\\omega = 10\\text{ rad/s}$. Find $J_\\Delta$, $L_\\Delta$, and $E_c$."
            },
            steps: [
              {
                title: { fr: "Calculer le moment d'inertie $J_\\Delta$", en: "Compute $J_\\Delta$" },
                detail: {
                  fr: "$J_\\Delta = \\frac{1}{2} M R^2 = \\frac{1}{2} \\times 4 \\times 0{,}25 = 0{,}5\\text{ kg}\\cdot\\text{m}^2$.",
                  en: "$J_\\Delta = 0.5\\text{ kg}\\cdot\\text{m}^2$."
                }
              },
              {
                title: { fr: "Déduire $L_\\Delta$ et $E_c$", en: "Compute $L_\\Delta$ and $E_c$" },
                detail: {
                  fr: "$L_\\Delta = J_\\Delta \\omega = 0{,}5 \\times 10 = 5\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$ et $E_c = \\frac{1}{2} J_\\Delta \\omega^2 = 0{,}25 \\times 100 = 25\\text{ J}$.",
                  en: "$L_\\Delta = 5\\text{ SI}$, $E_c = 25\\text{ J}$."
                }
              }
            ],
            conclusion: {
              fr: "$J_\\Delta = 0{,}5\\text{ kg}\\cdot\\text{m}^2$, $L_\\Delta = 5\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$ et $E_c = 25\\text{ J}$.",
              en: "$J_\\Delta = 0.5\\text{ kg}\\cdot\\text{m}^2$, $L_\\Delta = 5\\text{ SI}$, $E_c = 25\\text{ J}$."
            }
          },
          exercises: [
            {
              question: { fr: "Moment d'inertie $J_\\Delta = \\frac{1}{2}MR^2$ (en $\\text{kg}\\cdot\\text{m}^2$) d'un disque de masse $M = 8\\text{ kg}$ et de rayon $R = 0{,}5\\text{ m}$ ?", en: "$J_\\Delta = \\frac{1}{2}MR^2$ ($\\text{kg}\\cdot\\text{m}^2$) for a disk with $M = 8\\text{ kg}, R = 0.5\\text{ m}$?" },
              answers: ["1"],
              hint: { fr: "$0{,}5 \\times 8 \\times 0{,}25$.", en: "$1$." },
              solution: { fr: "$1\\text{ kg}\\cdot\\text{m}^2$.", en: "$1$." }
            },
            {
              question: { fr: "Énergie cinétique de rotation $E_c = \\frac{1}{2}J_\\Delta\\omega^2$ (en $\\text{J}$) pour $J_\\Delta = 2\\text{ kg}\\cdot\\text{m}^2$ et $\\omega = 6\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Rotational $E_c$ ($\\text{J}$) for $J_\\Delta = 2, \\omega = 6\\text{ rad/s}$?" },
              answers: ["36"],
              hint: { fr: "$0{,}5 \\times 2 \\times 36$.", en: "$36$." },
              solution: { fr: "$36\\text{ J}$.", en: "$36$." }
            },
            {
              question: { fr: "Accélération angulaire $\\ddot{\\theta}$ (en $\\text{rad}\\cdot\\text{s}^{-2}$) d'un volant ($J_\\Delta = 4\\text{ kg}\\cdot\\text{m}^2$) soumis à un couple moteur $\\Gamma = 20\\text{ N}\\cdot\\text{m}$ ?", en: "Angular acceleration ($\\text{rad/s}^2$) for $J_\\Delta = 4$ and torque $\\Gamma = 20\\text{ N}\\cdot\\text{m}$?" },
              answers: ["5"],
              hint: { fr: "$\\Gamma / J_\\Delta = 20 / 4$.", en: "$5$." },
              solution: { fr: "$5\\text{ rad}\\cdot\\text{s}^{-2}$.", en: "$5$." }
            },
            {
              question: { fr: "Puissance mécanique $\\mathcal{P} = \\Gamma\\omega$ (en $\\text{W}$) d'un moteur délivrant $\\Gamma = 15\\text{ N}\\cdot\\text{m}$ à $\\omega = 40\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Power $\\Gamma\\omega$ ($\\text{W}$) for $\\Gamma = 15\\text{ N}\\cdot\\text{m}, \\omega = 40\\text{ rad/s}$?" },
              answers: ["600"],
              hint: { fr: "$15 \\times 40$.", en: "$600$." },
              solution: { fr: "$600\\text{ W}$.", en: "$600$." }
            },
            {
              question: { fr: "Moment d'une force tangentielle $F = 12\\text{ N}$ appliquée à une distance $R = 0{,}25\\text{ m}$ de l'axe (en $\\text{N}\\cdot\\text{m}$) ?", en: "Torque ($\\text{N}\\cdot\\text{m}$) of a tangential $12\\text{ N}$ force at $R = 0.25\\text{ m}$?" },
              answers: ["3"],
              hint: { fr: "$F \\cdot R = 12 \\times 0{,}25$.", en: "$3$." },
              solution: { fr: "$3\\text{ N}\\cdot\\text{m}$.", en: "$3$." }
            },
            {
              question: { fr: "Un patineur (isolé) divise son moment d'inertie $J_\\Delta$ par $2$ en ramenant ses bras. Par combien est multipliée sa vitesse angulaire $\\omega$ ?", en: "An isolated skater halves $J_\\Delta$. By what factor does $\\omega$ multiply?" },
              answers: ["2"],
              hint: { fr: "Conservation de $L_\\Delta = J_\\Delta\\omega$.", en: "$2$." },
              solution: { fr: "$2$.", en: "$2$." }
            },
            {
              question: { fr: "Par la 3e loi de Kepler ($T^2 \\propto a^3$), si une planète a un demi-grand axe $a = 4\\text{ UA}$ ($T_{\\text{Terre}} = 1\\text{ an}$), trouver sa période $T$ (en années).", en: "By Kepler's 3rd law, find orbital period $T$ (years) for $a = 4\\text{ AU}$." },
              answers: ["8"],
              hint: { fr: "$T = \\sqrt{4^3} = \\sqrt{64}$.", en: "$8$." },
              solution: { fr: "$8\\text{ ans}$.", en: "$8$." }
            },
            {
              question: { fr: "Un satellite circulaire a une énergie cinétique $E_c = 500\\text{ MJ}$. Que vaut son énergie mécanique $E_m$ (en $\\text{MJ}$, avec signe) ?", en: "A circular satellite has $E_c = 500\\text{ MJ}$. Find its mechanical energy $E_m$ ($\\text{MJ}$)." },
              answers: ["-500"],
              hint: { fr: "Pour une orbite circulaire, $E_m = -E_c$.", en: "$-500$." },
              solution: { fr: "$-500\\text{ MJ}$.", en: "$-500$." }
            },
            {
              question: { fr: "Un cerceau de masse $M = 3\\text{ kg}$ et rayon $R = 2\\text{ m}$ ($J_\\Delta = MR^2$). Calculer $J_\\Delta$ (en $\\text{kg}\\cdot\\text{m}^2$).", en: "Moment of inertia $MR^2$ ($\\text{kg}\\cdot\\text{m}^2$) of a hoop ($M = 3\\text{ kg}, R = 2\\text{ m}$)?" },
              answers: ["12"],
              hint: { fr: "$3 \\times 4$.", en: "$12$." },
              solution: { fr: "$12\\text{ kg}\\cdot\\text{m}^2$.", en: "$12$." }
            },
            {
              question: { fr: "Force magnétique maximale $F = |q|vB$ (en $\\text{N}$) sur $q = 10^{-3}\\text{ C}$ à $v = 2000\\text{ m}\\cdot\\text{s}^{-1}$ orthogonal à $B = 0{,}5\\text{ T}$ ?", en: "Max magnetic force ($\\text{N}$) on $q = 10^{-3}\\text{ C}$ at $v = 2000\\text{ m/s}$ in $B = 0.5\\text{ T}$?" },
              answers: ["1"],
              hint: { fr: "$10^{-3} \\times 2000 \\times 0{,}5$.", en: "$1$." },
              solution: { fr: "$1\\text{ N}$.", en: "$1$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Énergie cinétique (en $\\text{J}$) d'un rotor ($J_\\Delta = 0{,}4\\text{ kg}\\cdot\\text{m}^2$) à $\\omega = 10\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Rotational $E_c$ ($\\text{J}$) for $J_\\Delta = 0.4, \\omega = 10$?" },
          answers: ["20"],
          hint: { fr: "$0{,}5 \\times 0{,}4 \\times 100$.", en: "$20$." },
          solution: { fr: "$20\\text{ J}$.", en: "$20$." }
        },
        {
          question: { fr: "Moment cinétique $L_\\Delta$ (en $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-1}$) pour $J_\\Delta = 3$ et $\\omega = 7\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "$L_\\Delta$ for $J_\\Delta = 3, \\omega = 7$?" },
          answers: ["21"],
          hint: { fr: "$3 \\times 7$.", en: "$21$." },
          solution: { fr: "$21$.", en: "$21$." }
        },
        {
          question: { fr: "Couple $\\Gamma$ (en $\\text{N}\\cdot\\text{m}$) nécessaire pour produire $\\ddot{\\theta} = 4\\text{ rad}\\cdot\\text{s}^{-2}$ sur $J_\\Delta = 2{,}5\\text{ kg}\\cdot\\text{m}^2$ ?", en: "Torque ($\\text{N}\\cdot\\text{m}$) for $\\ddot{\\theta} = 4$ on $J_\\Delta = 2.5$?" },
          answers: ["10"],
          hint: { fr: "$2{,}5 \\times 4$.", en: "$10$." },
          solution: { fr: "$10\\text{ N}\\cdot\\text{m}$.", en: "$10$." }
        },
        {
          question: { fr: "Pour un satellite circulaire de $E_c = 200\\text{ MJ}$, que vaut son énergie potentielle $E_p$ (en $\\text{MJ}$, avec signe) ?", en: "Potential energy $E_p$ ($\\text{MJ}$) of a circular satellite with $E_c = 200\\text{ MJ}$?" },
          answers: ["-400"],
          hint: { fr: "$E_p = -2 E_c$.", en: "$-400$." },
          solution: { fr: "$-400\\text{ MJ}$.", en: "$-400$." }
        },
        {
          question: { fr: "Vitesse orbitale circulaire $v = 7\\text{ km}\\cdot\\text{s}^{-1}$ : quelle valeur approche le rapport $v_{\\text{lib}}^2 / v_{\\text{circ}}^2$ ?", en: "What is the exact ratio $v_{\\text{esc}}^2 / v_{\\text{circ}}^2$?" },
          answers: ["2"],
          hint: { fr: "$v_{\\text{lib}} = \\sqrt{2}\\,v_{\\text{circ}}$.", en: "$2$." },
          solution: { fr: "$2$.", en: "$2$." }
        }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-thermo-phys",
      title: {
        fr: "Thermodynamique physique : gaz parfaits, changements d'état, entropie et Carnot",
        en: "Physical Thermodynamics: Ideal Gases, Phase Changes, Entropy & Carnot"
      },
      subtitle: {
        fr: "1er et 2nd principes, Laplace $PV^\\gamma = \\text{cte}$, titre en vapeur $x_v$, bilans d'entropie et rendement de Carnot",
        en: "1st & 2nd laws, adiabatic Laplace law, vapor quality $x_v$, entropy balance & Carnot efficiency"
      },
      diagram: "carnot",
      sections: [
        {
          title: {
            fr: "1. Principes de la thermodynamique, changements d'état et machines thermiques",
            en: "1. Laws of Thermodynamics, Phase Changes & Heat Engines"
          },
          content: {
            fr: "**1. Gaz parfait et 1er principe :**\n$PV = nRT$, énergie interne $U$ et enthalpie $H = U + PV$ ne dépendent que de $T$ (1ère et 2e lois de Joule) :\n$$\\Delta U = C_V \\Delta T \\quad ; \\quad \\Delta H = C_P \\Delta T \\quad ; \\quad C_P - C_V = nR \\quad ; \\quad \\gamma = \\frac{C_P}{C_V}.$$\n- **Gaz monoatomique :** $C_V = \\frac{3}{2}nR$, $\\gamma = \\frac{5}{3}$ ; **diatomique :** $C_V = \\frac{5}{2}nR$, $\\gamma = \\frac{7}{5} = 1{,}4$.\n- **Adiabatique réversible (loi de Laplace) :** $PV^\\gamma = \\text{cte}$, $TV^{\\gamma-1} = \\text{cte}$.\n\n**2. Changements d'état du corps pur (palier liquide-vapeur) :**\nPour un mélange diphasé de titre massique en vapeur $x_v = \\frac{m_v}{m_{\\text{tot}}}$ : $h = (1-x_v)h_\\ell + x_v h_v = h_\\ell + x_v \\Delta_{\\text{vap}}h$, et lors d'une vaporisation réversible à $T_{\\text{éb}}$ : $\\Delta_{\\text{vap}} s = \\frac{\\Delta_{\\text{vap}} h}{T_{\\text{éb}}}$.\n\n**3. Second principe et théorème de Carnot :**\n$\\Delta S = S_{\\text{éch}} + S_{\\text{créée}}$ avec $S_{\\text{créée}} \\ge 0$. Pour un moteur ditherme ($T_C > T_F$), le rendement maximal (réversible de Carnot) vaut :\n$$\\eta_C = 1 - \\frac{T_F}{T_C} \\quad (T_F, T_C \\text{ impérativement en kelvins } \\text{K}).$$",
            en: "**1. Ideal gas & 1st law:** $PV = nRT$, $\\Delta U = C_V\\Delta T$, $\\Delta H = C_P\\Delta T$, Mayer $C_P - C_V = nR$. Reversible adiabatic: $PV^\\gamma = \\text{const}$. **2. Phase change:** $h = h_\\ell + x_v \\Delta_{\\text{vap}}h$, $\\Delta_{\\text{vap}}s = \\Delta_{\\text{vap}}h / T$. **3. 2nd law & Carnot:** $\\Delta S = S_{\\text{exch}} + S_{\\text{gen}}$ ($S_{\\text{gen}} \\ge 0$), max engine efficiency $\\eta_C = 1 - T_F/T_C$ (in kelvins)."
          },
          tip: {
            fr: "Convertis **toujours** les températures en **kelvins** ($T(\\text{K}) = \\theta(^\\circ\\text{C}) + 273$) avant tout calcul de rendement de Carnot, d'entropie ou de loi de Laplace ! Ne laisse jamais de $^\\circ\\text{C}$ dans un rapport $T_F / T_C$.",
            en: "Always convert temperatures to **kelvins** ($T = \\theta + 273$) before computing Carnot efficiency, entropy, or Laplace ratios!"
          },
          formula: "$$\\Delta U = W + Q \\quad ; \\quad C_P - C_V = nR \\quad ; \\quad PV^\\gamma = \\text{cte} \\quad ; \\quad \\eta_{\\max} = 1 - \\frac{T_F}{T_C}$$",
          example: {
            problem: {
              fr: "Un moteur thermique fonctionne entre une source chaude à $T_C = 600\\text{ K}$ et une source froide à $T_F = 300\\text{ K}$. Il reçoit $Q_C = 1000\\text{ J}$ de la source chaude par cycle et son rendement réel vaut $\\eta = 35\\%$. Calculer le rendement de Carnot $\\eta_C$, le travail fourni $|W|$ et la chaleur cédée $|Q_F|$.",
              en: "A heat engine operates between $T_C = 600\\text{ K}$ and $T_F = 300\\text{ K}$, absorbing $Q_C = 1000\\text{ J}$ per cycle with actual efficiency $\\eta = 35\\%$. Find $\\eta_C$, work output $|W|$, and rejected heat $|Q_F|$."
            },
            steps: [
              {
                title: { fr: "Calculer le rendement de Carnot $\\eta_C$", en: "Compute Carnot efficiency $\\eta_C$" },
                detail: {
                  fr: "$\\eta_C = 1 - \\frac{300}{600} = 0{,}50 = 50\\%$ (bien supérieur à $\\eta = 35\\%$).",
                  en: "$\\eta_C = 1 - 300/600 = 50\\%$."
                }
              },
              {
                title: { fr: "Déduire $|W|$ et $|Q_F|$ sur un cycle", en: "Compute $|W|$ and $|Q_F|$" },
                detail: {
                  fr: "$|W| = \\eta \\cdot Q_C = 0{,}35 \\times 1000 = 350\\text{ J}$. Par le 1er principe ($W + Q_C + Q_F = 0$) : $|Q_F| = Q_C - |W| = 650\\text{ J}$.",
                  en: "$|W| = 350\\text{ J}$ and $|Q_F| = 1000 - 350 = 650\\text{ J}$."
                }
              }
            ],
            conclusion: {
              fr: "$\\eta_C = 50\\%$, $|W| = 350\\text{ J}$ et $|Q_F| = 650\\text{ J}$.",
              en: "$\\eta_C = 50\\%$, $|W| = 350\\text{ J}$, $|Q_F| = 650\\text{ J}$."
            }
          },
          exercises: [
            {
              question: { fr: "Rendement de Carnot $\\eta_C$ (en $\\%$) d'un moteur entre $T_C = 800\\text{ K}$ et $T_F = 200\\text{ K}$ ?", en: "Carnot efficiency ($\\text{\\%}$) between $T_C = 800\\text{ K}$ and $T_F = 200\\text{ K}$?" },
              answers: ["75"],
              hint: { fr: "$1 - 200/800 = 0{,}75$.", en: "$75\\%$." },
              solution: { fr: "$75\\%$.", en: "$75$." }
            },
            {
              question: { fr: "Pour un cycle moteur, $Q_C = 500\\text{ J}$ et $Q_F = -300\\text{ J}$. Quel est le travail fourni $|W|$ (en $\\text{J}$) ?", en: "In an engine cycle, $Q_C = 500\\text{ J}, Q_F = -300\\text{ J}$. Work output $|W|$ ($\\text{J}$)?" },
              answers: ["200"],
              hint: { fr: "$500 - 300$.", en: "$200$." },
              solution: { fr: "$200\\text{ J}$.", en: "$200$." }
            },
            {
              question: { fr: "Efficacité maximale (COP) d'une pompe à chaleur de Carnot $e_{\\text{PAC}} = \\frac{T_C}{T_C - T_F}$ entre $T_F = 270\\text{ K}$ et $T_C = 300\\text{ K}$ ?", en: "Carnot heat-pump COP $T_C/(T_C-T_F)$ for $T_F = 270\\text{ K}, T_C = 300\\text{ K}$?" },
              answers: ["10"],
              hint: { fr: "$300 / 30$.", en: "$10$." },
              solution: { fr: "$10$.", en: "$10$." }
            },
            {
              question: { fr: "Efficacité maximale (COP) d'un réfrigérateur de Carnot $e_{\\text{frigo}} = \\frac{T_F}{T_C - T_F}$ entre $T_F = 250\\text{ K}$ et $T_C = 300\\text{ K}$ ?", en: "Carnot refrigerator COP $T_F/(T_C-T_F)$ for $T_F = 250\\text{ K}, T_C = 300\\text{ K}$?" },
              answers: ["5"],
              hint: { fr: "$250 / 50$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            },
            {
              question: { fr: "Un mélange eau-vapeur de masse totale $10\\text{ kg}$ contient $3\\text{ kg}$ de vapeur. Quel est le titre massique en vapeur $x_v$ ?", en: "A $10\\text{ kg}$ liquid-vapor mixture has $3\\text{ kg}$ vapor. Find vapor quality $x_v$." },
              answers: ["0.3"],
              hint: { fr: "$3 / 10$.", en: "$0.3$." },
              solution: { fr: "$x_v = 0{,}3$.", en: "$0.3$." }
            },
            {
              question: { fr: "Variation d'entropie $\\Delta S = \\frac{Q}{T}$ (en $\\text{J}\\cdot\\text{K}^{-1}$) lors de la fusion réversible de glace à $T = 273\\text{ K}$ recevant $Q = 2730\\text{ J}$ ?", en: "Entropy change ($\\text{J/K}$) of melting ice absorbing $2730\\text{ J}$ at $273\\text{ K}$?" },
              answers: ["10"],
              hint: { fr: "$2730 / 273$.", en: "$10$." },
              solution: { fr: "$10\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$10$." }
            },
            {
              question: { fr: "Pour un gaz parfait diatomique ($\\gamma = 1{,}4$), que vaut le rapport $C_P / (nR) = \\frac{\\gamma}{\\gamma - 1}$ ?", en: "For a diatomic ideal gas ($\\gamma = 1.4$), find $C_P / (nR) = \\gamma / (\\gamma - 1)$." },
              answers: ["3.5", "7/2"],
              hint: { fr: "$1{,}4 / 0{,}4 = 7/2 = 3{,}5$.", en: "$3.5$." },
              solution: { fr: "$3{,}5$ (soit $\\frac{7}{2}$).", en: "$3.5$." }
            },
            {
              question: { fr: "Variation d'énergie interne $\\Delta U$ (en $\\text{J}$) d'un système recevant $Q = 400\\text{ J}$ et fournissant un travail $|W| = 150\\text{ J}$ ($W = -150\\text{ J}$) ?", en: "$\\Delta U$ ($\\text{J}$) if $Q = 400\\text{ J}$ and $W = -150\\text{ J}$?" },
              answers: ["250"],
              hint: { fr: "$400 - 150$.", en: "$250$." },
              solution: { fr: "$250\\text{ J}$.", en: "$250$." }
            },
            {
              question: { fr: "Dans une détente isotherme d'un gaz parfait, que vaut la variation d'énergie interne $\\Delta U$ (en $\\text{J}$) ?", en: "In an isothermal expansion of an ideal gas, what is $\\Delta U$ ($\\text{J}$)?" },
              answers: ["0"],
              hint: { fr: "1ère loi de Joule : $U = U(T)$.", en: "$0$." },
              solution: { fr: "$0\\text{ J}$.", en: "$0$." }
            },
            {
              question: { fr: "Pour un système isolé subissant une transformation réversible, que vaut l'entropie créée $S_{\\text{créée}}$ (en $\\text{J}\\cdot\\text{K}^{-1}$) ?", en: "For a reversible process, what is the entropy generated $S_{\\text{gen}}$?" },
              answers: ["0"],
              hint: { fr: "Réversible $\\iff S_{\\text{créée}} = 0$.", en: "$0$." },
              solution: { fr: "$0\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$0$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Rendement de Carnot $\\eta_C$ (en $\\%$) entre $T_C = 500\\text{ K}$ et $T_F = 300\\text{ K}$ ?", en: "Carnot efficiency ($\\%$) between $500\\text{ K}$ and $300\\text{ K}$?" },
          answers: ["40"],
          hint: { fr: "$1 - 300/500 = 0{,}4$.", en: "$40$." },
          solution: { fr: "$40\\%$.", en: "$40$." }
        },
        {
          question: { fr: "Pour un gaz parfait monoatomique, que vaut $C_V / (nR)$ ?", en: "For a monatomic ideal gas, what is $C_V / (nR)$?" },
          answers: ["1.5", "3/2"],
          hint: { fr: "$3/2 = 1{,}5$.", en: "$1.5$." },
          solution: { fr: "$1{,}5$ ($\\frac{3}{2}$).", en: "$1.5$." }
        },
        {
          question: { fr: "Travail $W = -P_{\\text{ext}}\\Delta V$ (en $\\text{J}$) lors d'une compression isobare ($P_{\\text{ext}} = 10^5\\text{ Pa}$) de $V_1 = 5\\text{ L}$ à $V_2 = 2\\text{ L}$ ($\\Delta V = -3\\times 10^{-3}\\text{ m}^3$) ?", en: "Work $W$ ($\\text{J}$) during isobaric compression ($10^5\\text{ Pa}$) from $5\\text{ L}$ to $2\\text{ L}$?" },
          answers: ["300"],
          hint: { fr: "$-10^5 \\times (-0{,}003) = +300\\text{ J}$.", en: "$300$." },
          solution: { fr: "$+300\\text{ J}$.", en: "$300$." }
        },
        {
          question: { fr: "Entropie échangée $S_{\\text{éch}} = Q / T_0$ (en $\\text{J}\\cdot\\text{K}^{-1}$) si un thermostat à $T_0 = 400\\text{ K}$ fournit $Q = 1200\\text{ J}$ au système ?", en: "$S_{\\text{exch}} = Q/T_0$ ($\\text{J/K}$) for $Q = 1200\\text{ J}$ from $T_0 = 400\\text{ K}$?" },
          answers: ["3"],
          hint: { fr: "$1200 / 400$.", en: "$3$." },
          solution: { fr: "$3\\text{ J}\\cdot\\text{K}^{-1}$.", en: "$3$." }
        },
        {
          question: { fr: "COP maximal d'une pompe à chaleur entre $T_F = 280\\text{ K}$ et $T_C = 320\\text{ K}$ ?", en: "Carnot heat pump COP between $280\\text{ K}$ and $320\\text{ K}$?" },
          answers: ["8"],
          hint: { fr: "$320 / (320 - 280) = 320 / 40$.", en: "$8$." },
          solution: { fr: "$8$.", en: "$8$." }
        }
      ]
    }
  },
  {
    yearId: "pcsi",
    themeId: "pcsi-pc-core",
    chapter: {
      id: "pcsi-pc-chimie-struct-cin",
      title: {
        fr: "Chimie PCSI : architecture (Lewis/VSEPR), cinétique (AEQS) et solutions aqueuses",
        en: "PCSI Chemistry: Molecular Geometry (VSEPR), Kinetics (QSSA) & Aqueous Solutions"
      },
      subtitle: {
        fr: "Type $\\text{AX}_p\\text{E}_q$, mésomérie, ordres cinétiques 0/1/2, AEQS, acide-base, $K_s$ et Nernst",
        en: "VSEPR $\\text{AX}_p\\text{E}_q$, resonance, reaction orders 0/1/2, QSSA, acid-base, $K_s$ & Nernst"
      },
      diagram: "vsepr",
      sections: [
        {
          title: {
            fr: "1. Architecture moléculaire VSEPR, cinétique formelle et équilibres en solution",
            en: "1. VSEPR Geometry, Formal Kinetics & Solution Equilibria"
          },
          content: {
            fr: "**1. Architecture moléculaire (Lewis & VSEPR $\\text{AX}_p\\text{E}_q$) :**\nAutour de l'atome central $\\text{A}$ entouré de $p$ voisins $\\text{X}$ et $q$ doublets non liants $\\text{E}$, le nombre stérique $p + q$ fixe la figure de répulsion :\n- $p+q = 2$ : **linéaire** ($\\text{AX}_2$, $180^\\circ$, ex. $\\text{CO}_2$).\n- $p+q = 3$ : **trigonale plane** ($\\text{AX}_3$, $120^\\circ$, ex. $\\text{BF}_3$) ou coudée ($\\text{AX}_2\\text{E}_1$).\n- $p+q = 4$ : **tétraédrique** ($\\text{AX}_4$, $109{,}5^\\circ$), pyramidale ($\\text{AX}_3\\text{E}_1$, $\\text{NH}_3$), coudée ($\\text{AX}_2\\text{E}_2$, $\\text{H}_2\\text{O}$).\n\n**2. Cinétique formelle et mécanismes (AEQS) :**\nPour un réactif $\\text{A}$ seul ($v = k[\\text{A}]^\\alpha$) :\n- **Ordre 0 :** $[\\text{A}] = [\\text{A}]_0 - kt$, $t_{1/2} = \\frac{[\\text{A}]_0}{2k}$.\n- **Ordre 1 :** $[\\text{A}] = [\\text{A}]_0 e^{-kt}$, $t_{1/2} = \\frac{\\ln 2}{k}$ (indépendant de $[\\text{A}]_0$ !).\n- **Ordre 2 :** $\\frac{1}{[\\text{A}]} - \\frac{1}{[\\text{A}]_0} = kt$, $t_{1/2} = \\frac{1}{k[\\text{A}]_0}$.\n**AEQS :** Pour un intermédiaire réactionnel très réactif $\\text{I}^*$, $\\frac{d[\\text{I}^*]}{dt} \\approx 0$.\n\n**3. Solutions aqueuses (acide-base, précipitation, Nernst) :**\n- **Henderson-Hasselbalch :** $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]}$.\n- **Précipitation :** produit de solubilité $K_s = [\\text{Ag}^+][\\text{Cl}^-] = s^2$ (précipitation si $Q_r > K_s$).\n- **Nernst à $298\\text{ K}$ :** $E = E^\\circ + \\frac{0{,}06}{n}\\log\\frac{a(\\text{Ox})}{a(\\text{Red})}$.",
            en: "**1. VSEPR $\\text{AX}_p\\text{E}_q$:** Steric number $p+q$ sets electronic geometry ($2$ linear, $3$ trigonal planar, $4$ tetrahedral). **2. Kinetics & QSSA:** Order 0: $t_{1/2} = [\\text{A}]_0/(2k)$; Order 1: $t_{1/2} = \\ln 2 / k$; Order 2: $t_{1/2} = 1/(k[\\text{A}]_0)$. For reactive intermediates, $d[\\text{I}^*]/dt \\approx 0$. **3. Aqueous equilibria:** $\\text{pH} = \\text{p}K_a + \\log([\\text{A}^-]/[\\text{AH}])$, $K_s = s^2$ (1:1 salt), Nernst $E = E^\\circ + (0.06/n)\\log([\\text{Ox}]/[\\text{Red}])$."
          },
          tip: {
            fr: "Pour reconnaître immédiatement l'ordre d'une réaction avec les temps de demi-réaction : si $t_{1/2}$ est **indépendant** de $[\\text{A}]_0$ $\\implies$ ordre **1** ; si $t_{1/2} \\propto 1/[\\text{A}]_0$ $\\implies$ ordre **2** ; si $t_{1/2} \\propto [\\text{A}]_0$ $\\implies$ ordre **0** !",
            en: "Quick order test via $t_{1/2}$: independent of $[\\text{A}]_0 \\implies$ order 1; $\\propto 1/[\\text{A}]_0 \\implies$ order 2; $\\propto [\\text{A}]_0 \\implies$ order 0!"
          },
          formula: "$$\\text{AX}_p\\text{E}_q \\quad ; \\quad t_{1/2}^{(1)} = \\frac{\\ln 2}{k} \\quad ; \\quad t_{1/2}^{(2)} = \\frac{1}{k[\\text{A}]_0} \\quad ; \\quad E = E^\\circ + \\frac{0{,}06}{n}\\log\\frac{[\\text{Ox}]}{[\\text{Red}]}$$",
          example: {
            problem: {
              fr: "On considère le couple $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($E^\\circ = 0{,}77\\text{ V}$, $n = 1$) avec $[\\text{Fe}^{3+}] = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$ et $[\\text{Fe}^{2+}] = 0{,}01\\text{ mol}\\cdot\\text{L}^{-1}$ à $298\\text{ K}$. Calculer le potentiel d'électrode $E$. Par ailleurs, pour une cinétique d'ordre 2 avec $k = 0{,}5\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$ et $[\\text{A}]_0 = 0{,}20\\text{ mol}\\cdot\\text{L}^{-1}$, trouver $t_{1/2}$.",
              en: "Compute $E$ for $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($E^\\circ = 0.77\\text{ V}, n=1$) with $[\\text{Fe}^{3+}]=0.10, [\\text{Fe}^{2+}]=0.01\\text{ M}$. Also find $t_{1/2}$ for a 2nd-order reaction with $k = 0.5\\text{ M}^{-1}\\text{s}^{-1}, [\\text{A}]_0 = 0.20\\text{ M}$."
            },
            steps: [
              {
                title: { fr: "Appliquer la formule de Nernst", en: "Apply Nernst equation" },
                detail: {
                  fr: "$E = 0{,}77 + \\frac{0{,}06}{1}\\log\\left(\\frac{0{,}10}{0{,}01}\\right) = 0{,}77 + 0{,}06 \\times 1 = 0{,}83\\text{ V}$.",
                  en: "$E = 0.77 + 0.06\\log(10) = 0.83\\text{ V}$."
                }
              },
              {
                title: { fr: "Calculer $t_{1/2}$ d'ordre 2", en: "Compute 2nd-order $t_{1/2}$" },
                detail: {
                  fr: "$t_{1/2} = \\frac{1}{k[\\text{A}]_0} = \\frac{1}{0{,}5 \\times 0{,}20} = \\frac{1}{0{,}10} = 10\\text{ s}$.",
                  en: "$t_{1/2} = 1 / (0.5 \\times 0.20) = 10\\text{ s}$."
                }
              }
            ],
            conclusion: {
              fr: "$E = 0{,}83\\text{ V}$ et $t_{1/2} = 10\\text{ s}$.",
              en: "$E = 0.83\\text{ V}$ and $t_{1/2} = 10\\text{ s}$."
            }
          },
          exercises: [
            {
              question: { fr: "Nombre stérique $p + q$ de l'atome central dans $\\text{H}_2\\text{O}$ (type $\\text{AX}_2\\text{E}_2$) ?", en: "Steric number $p + q$ of oxygen in $\\text{H}_2\\text{O}$ ($\\text{AX}_2\\text{E}_2$)?" },
              answers: ["4"],
              hint: { fr: "$2 + 2 = 4$.", en: "$4$." },
              solution: { fr: "$4$.", en: "$4$." }
            },
            {
              question: { fr: "Angle de liaison théorique (en degrés) d'une molécule $\\text{AX}_3$ trigonale plane (ex. $\\text{BF}_3$) ?", en: "Ideal bond angle (degrees) in trigonal planar $\\text{AX}_3$ ($\\text{BF}_3$)?" },
              answers: ["120"],
              hint: { fr: "$360 / 3$.", en: "$120$." },
              solution: { fr: "$120^\\circ$.", en: "$120$." }
            },
            {
              question: { fr: "Une réaction d'ordre $2$ a $k = 0{,}25\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$ et $[\\text{A}]_0 = 0{,}10\\text{ mol}\\cdot\\text{L}^{-1}$. Calculer $t_{1/2}$ (en $\\text{s}$).", en: "2nd-order reaction: $k = 0.25\\text{ M}^{-1}\\text{s}^{-1}, [\\text{A}]_0 = 0.10\\text{ M}$. Find $t_{1/2}$ ($\\text{s}$)." },
              answers: ["40"],
              hint: { fr: "$1 / (0{,}25 \\times 0{,}10) = 1 / 0{,}025$.", en: "$40$." },
              solution: { fr: "$40\\text{ s}$.", en: "$40$." }
            },
            {
              question: { fr: "Une réaction d'ordre $0$ a $[\\text{A}]_0 = 0{,}60\\text{ mol}\\cdot\\text{L}^{-1}$ et $k = 0{,}02\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$. Calculer $t_{1/2}$ (en $\\text{s}$).", en: "0th-order reaction: $[\\text{A}]_0 = 0.60\\text{ M}, k = 0.02\\text{ M}\\cdot\\text{s}^{-1}$. Find $t_{1/2}$ ($\\text{s}$)." },
              answers: ["15"],
              hint: { fr: "$[\\text{A}]_0 / (2k) = 0{,}60 / 0{,}04$.", en: "$15$." },
              solution: { fr: "$15\\text{ s}$.", en: "$15$." }
            },
            {
              question: { fr: "Si on double $[\\text{A}]_0$ dans une cinétique d'ordre $1$ de demi-vie $t_{1/2} = 20\\text{ s}$, que devient $t_{1/2}$ (en $\\text{s}$) ?", en: "If $[\\text{A}]_0$ doubles in a 1st-order reaction ($t_{1/2} = 20\\text{ s}$), what is the new $t_{1/2}$ ($\\text{s}$)?" },
              answers: ["20"],
              hint: { fr: "En ordre $1$, $t_{1/2}$ ne dépend pas de $[\\text{A}]_0$ !", en: "$20$." },
              solution: { fr: "$20\\text{ s}$.", en: "$20$." }
            },
            {
              question: { fr: "Pour $\\text{AgCl}_{(s)} \\rightleftharpoons \\text{Ag}^+ + \\text{Cl}^-$ avec $K_s = 10^{-10}$, que vaut $-\\log_{10}(s)$ où $s = \\sqrt{K_s}$ est la solubilité ?", en: "For $\\text{AgCl}$ ($K_s = 10^{-10}$), find $-\\log_{10}(s)$ where $s = \\sqrt{K_s}$." },
              answers: ["5"],
              hint: { fr: "$s = 10^{-5}\\text{ mol}\\cdot\\text{L}^{-1} \\implies -\\log(s) = 5$.", en: "$5$." },
              solution: { fr: "$5$ ($s = 10^{-5}\\text{ mol}\\cdot\\text{L}^{-1}$).", en: "$5$." }
            },
            {
              question: { fr: "Calculer le $\\text{pH}$ d'une solution tampon ($\\text{p}K_a = 4{,}8$) contenant $[\\text{A}^-] = 10\\,[\\text{AH}]$.", en: "Find $\\text{pH}$ of a buffer ($\\text{p}K_a = 4.8$) with $[\\text{A}^-] = 10\\,[\\text{AH}]$." },
              answers: ["5.8"],
              hint: { fr: "$4{,}8 + \\log(10) = 4{,}8 + 1$.", en: "$5.8$." },
              solution: { fr: "$\\text{pH} = 5{,}8$.", en: "$5.8$." }
            },
            {
              question: { fr: "Potentiel de Nernst $E$ (en $\\text{V}$) du couple $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ = 0{,}34\\text{ V}$, $n = 2$) pour $[\\text{Cu}^{2+}] = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "Nernst potential $E$ ($\\text{V}$) for $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ = 0.34\\text{ V}, n=2$) at $[\\text{Cu}^{2+}] = 10^{-2}\\text{ M}$?" },
              answers: ["0.28"],
              hint: { fr: "$0{,}34 + 0{,}03 \\times (-2) = 0{,}34 - 0{,}06$.", en: "$0.28$." },
              solution: { fr: "$0{,}28\\text{ V}$.", en: "$0.28$." }
            },
            {
              question: { fr: "Dans un mécanisme par étape cinétiquement déterminante, on applique l'AEQS à un intermédiaire $\\text{I}^*$. Que vaut $d[\\text{I}^*]/dt$ ?", en: "Under the QSSA for a reactive intermediate $\\text{I}^*$, what is $d[\\text{I}^*]/dt$?" },
              answers: ["0"],
              hint: { fr: "Approximation des États Quasi-Stationnaires : dérivée nulle.", en: "$0$." },
              solution: { fr: "$0$.", en: "$0$." }
            },
            {
              question: { fr: "Nombre stérique $p + q$ du phosphore dans $\\text{PCl}_5$ (type $\\text{AX}_5$, bipyramide à base trigonale) ?", en: "Steric number $p + q$ of phosphorus in $\\text{PCl}_5$ ($\\text{AX}_5$)?" },
              answers: ["5"],
              hint: { fr: "$5 + 0 = 5$.", en: "$5$." },
              solution: { fr: "$5$.", en: "$5$." }
            }
          ]
        }
      ],
      conclusionTest: [
        {
          question: { fr: "Angle de liaison (en degrés) dans $\\text{CO}_2$ (type $\\text{AX}_2$) ?", en: "Bond angle (degrees) in $\\text{CO}_2$ ($\\text{AX}_2$)?" },
          answers: ["180"],
          hint: { fr: "Linéaire.", en: "$180$." },
          solution: { fr: "$180^\\circ$.", en: "$180$." }
        },
        {
          question: { fr: "Temps de demi-réaction $t_{1/2}$ (en $\\text{s}$) d'une cinétique d'ordre $2$ avec $k = 0{,}2\\text{ L}\\cdot\\text{mol}^{-1}\\cdot\\text{s}^{-1}$ et $[\\text{A}]_0 = 0{,}25\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "2nd-order $t_{1/2}$ ($\\text{s}$) for $k = 0.2, [\\text{A}]_0 = 0.25$?" },
          answers: ["20"],
          hint: { fr: "$1 / (0{,}2 \\times 0{,}25) = 1 / 0{,}05$.", en: "$20$." },
          solution: { fr: "$20\\text{ s}$.", en: "$20$." }
        },
        {
          question: { fr: "Potentiel $E$ (en $\\text{V}$) de $\\text{Ag}^+/\\text{Ag}$ ($E^\\circ = 0{,}80\\text{ V}$, $n = 1$) pour $[\\text{Ag}^+] = 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "$E$ ($\\text{V}$) for $\\text{Ag}^+/\\text{Ag}$ ($E^\\circ = 0.80\\text{ V}, n=1$) at $[\\text{Ag}^+] = 10^{-3}\\text{ M}$?" },
          answers: ["0.62"],
          hint: { fr: "$0{,}80 + 0{,}06 \\times (-3) = 0{,}80 - 0{,}18$.", en: "$0.62$." },
          solution: { fr: "$0{,}62\\text{ V}$.", en: "$0.62$." }
        },
        {
          question: { fr: "$\\text{pH}$ d'un tampon ($\\text{p}K_a = 9{,}2$) avec $[\\text{AH}] = 10\\,[\\text{A}^-]$ ?", en: "$\\text{pH}$ of a buffer ($\\text{p}K_a = 9.2$) with $[\\text{AH}] = 10\\,[\\text{A}^-]$?" },
          answers: ["8.2"],
          hint: { fr: "$9{,}2 + \\log(0{,}1) = 9{,}2 - 1$.", en: "$8.2$." },
          solution: { fr: "$8{,}2$.", en: "$8.2$." }
        },
        {
          question: { fr: "Pour $\\text{BaSO}_4$ ($K_s = 10^{-10}$), si $[\\text{Ba}^{2+}] = 10^{-4}$ et $[\\text{SO}_4^{2-}] = 10^{-4}$, y a-t-il précipitation (1) ou non (0) ?", en: "For $\\text{BaSO}_4$ ($K_s = 10^{-10}$) with $[\\text{Ba}^{2+}] = [\\text{SO}_4^{2-}] = 10^{-4}$: precipitate (1) or not (0)?" },
          answers: ["1"],
          hint: { fr: "$Q_r = 10^{-8} > K_s = 10^{-10} \\implies$ précipitation.", en: "$1$." },
          solution: { fr: "$1$ (précipitation).", en: "$1$." }
        }
      ]
    }
  }
];
