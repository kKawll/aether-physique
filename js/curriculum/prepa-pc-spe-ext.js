// Prépa Spé Physique-Chimie Extension: 15 chapters (5 MP + 5 PC + 5 PSI)
// Aligned with Dunod Physique Tout-en-Un MP, Physique Méthodes et Exercices PC, and PSI
window.CurriculumPCExt_PrepaSpe = [
  // =========================================================================
  // PRÉPA SPÉ — MP (5 chapitres complémentaires)
  // =========================================================================
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-meca-nongal",
      title: {
        fr: "Mécanique en référentiel non galiléen (Coriolis) et frottement solide",
        en: "Non-Inertial Frames (Coriolis) & Dry Solid Friction"
      },
      subtitle: {
        fr: "Lois de composition, forces d'inertie $\\vec{F}_{ie}, \\vec{F}_{ic}$, lois de Coulomb du frottement solide",
        en: "Velocity/acceleration composition, centrifugal & Coriolis forces, Coulomb friction"
      },
      diagram: "coriolis",
      sections: [
        {
          title: {
            fr: "1. Référentiels non galiléens, forces d'inertie et lois de Coulomb",
            en: "1. Non-Inertial Frames, Inertial Forces & Coulomb Friction"
          },
          content: {
            fr: "**PFD en référentiel non galiléen $\\mathcal{R}'$ :**\nEn notant $\\vec{a}_e$ l'accélération d'entraînement et $\\vec{a}_c = 2\\vec{\\Omega} \\wedge \\vec{v}_r$ l'accélération de Coriolis, le principe fondamental de la dynamique dans $\\mathcal{R}'$ s'écrit :\n$$m\\vec{a}_r = \\vec{F} + \\vec{F}_{ie} + \\vec{F}_{ic} \\quad \\text{avec} \\quad \\vec{F}_{ie} = -m\\vec{a}_e \\quad \\text{et} \\quad \\vec{F}_{ic} = -2m\\vec{\\Omega}\\wedge\\vec{v}_r.$$\n- **Translation rectiligne accélérée** ($\\vec{\\Omega} = \\vec{0}$) : $\\vec{F}_{ie} = -m\\vec{a}(O'/\\mathcal{R})$ et $\\vec{F}_{ic} = \\vec{0}$.\n- **Rotation uniforme autour d'un axe fixe** ($\\vec{\\Omega} = \\text{cte}$) : $\\vec{F}_{ie} = +m\\Omega^2 \\overrightarrow{HM}$ (force centrifuge, dérivant de $E_{p,ie} = -\\frac{1}{2}m\\Omega^2 r^2$) et $\\vec{F}_{ic} = -2m\\vec{\\Omega}\\wedge\\vec{v}_r$ (ne travaille jamais car $\\vec{F}_{ic} \\cdot \\vec{v}_r = 0$).\n\n**Lois de Coulomb du frottement solide ($\\vec{R} = \\vec{N} + \\vec{T}$) :**\n- **Sans glissement ($\\vec{v}_g = \\vec{0}$) :** $\\|\\vec{T}\\| \\le f_s \\|\\vec{N}\\|$ (cône de frottement).\n- **Avec glissement ($\\vec{v}_g \\neq \\vec{0}$) :** $\\vec{T}$ est opposé à $\\vec{v}_g$ et $\\|\\vec{T}\\| = f_d \\|\\vec{N}\\|$ ($f_d \\le f_s$, puissance dissipée $\\mathcal{P} = \\vec{T}\\cdot\\vec{v}_g < 0$).",
            en: "**Newton's 2nd law in a non-inertial frame $\\mathcal{R}'$:**\n$$m\\vec{a}_r = \\vec{F} + \\vec{F}_{ie} + \\vec{F}_{ic}, \\quad \\vec{F}_{ie} = -m\\vec{a}_e, \\quad \\vec{F}_{ic} = -2m\\vec{\\Omega}\\wedge\\vec{v}_r.$$\n- **Uniform rotation about a fixed axis:** centrifugal force $\\vec{F}_{ie} = m\\Omega^2\\overrightarrow{HM}$ (potential energy $E_{p,ie} = -\\frac{1}{2}m\\Omega^2 r^2$) and Coriolis force $\\vec{F}_{ic}$ (zero work since $\\vec{F}_{ic} \\perp \\vec{v}_r$).\n- **Coulomb solid friction ($\\vec{R} = \\vec{N} + \\vec{T}$):** no slip $\\|\\vec{T}\\| \\le f_s \\|\\vec{N}\\|$; slipping $\\vec{T}$ opposes $\\vec{v}_g$ with $\\|\\vec{T}\\| = f_d \\|\\vec{N}\\|$. "
          },
          tip: {
            fr: "La force de Coriolis ne travaille jamais ($\\mathcal{P}(\\vec{F}_{ic}) = 0$) : dans le théorème de l'énergie mécanique en référentiel tournant uniforme, seule l'énergie potentielle centrifuge $-\\frac{1}{2}m\\Omega^2 r^2$ intervient !",
            en: "Coriolis force never does work ($\\mathcal{P}(\\vec{F}_{ic}) = 0$): in rotating-frame energy conservation, only the centrifugal potential $-\\frac{1}{2}m\\Omega^2 r^2$ appears!"
          },
          formula: "$$m\\vec{a}_r = \\vec{F} + m\\Omega^2\\overrightarrow{HM} - 2m\\vec{\\Omega}\\wedge\\vec{v}_r \\quad ; \\quad \\|\\vec{T}\\| \\le f_s\\|\\vec{N}\\| \\; (\\text{adhérence}) \\quad ; \\quad \\|\\vec{T}\\| = f_d\\|\\vec{N}\\| \\; (\\text{glissement})$$",
          example: {
            problem: {
              fr: "Un palet de masse $m = 0{,}5\\text{ kg}$ est posé sur un plateau horizontal tournant à $\\Omega = 4\\text{ rad}\\cdot\\text{s}^{-1}$, à une distance $r = 0{,}25\\text{ m}$ de l'axe. Avec $g = 10\\text{ m}\\cdot\\text{s}^{-2}$, quel coefficient de frottement statique minimal $f_s$ évite le glissement ?",
              en: "A $m = 0.5\\text{ kg}$ puck sits on a horizontal turntable rotating at $\\Omega = 4\\text{ rad}\\cdot\\text{s}^{-1}$ at radius $r = 0.25\\text{ m}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). Find the minimum static friction coefficient $f_s$ to prevent slipping."
            },
            steps: [
              {
                title: { fr: "Écrire l'équilibre dans le référentiel tournant", en: "Write equilibrium in the rotating frame" },
                detail: { fr: "À l'équilibre relatif ($\\vec{v}_r = \\vec{0}$, donc $\\vec{F}_{ic} = \\vec{0}$) : verticalement $N = mg$ ; radialement $T = F_{ie} = m\\Omega^2 r$.", en: "At relative rest ($\\vec{v}_r = \\vec{0} \\implies \\vec{F}_{ic} = \\vec{0}$): vertically $N = mg$, radially $T = F_{ie} = m\\Omega^2 r$." }
              },
              {
                title: { fr: "Appliquer la condition de non-glissement de Coulomb", en: "Apply Coulomb's no-slip condition" },
                detail: { fr: "$T \\le f_s N \\iff m\\Omega^2 r \\le f_s m g \\iff f_s \\ge \\frac{\\Omega^2 r}{g} = \\frac{16 \\times 0{,}25}{10} = 0{,}4$.", en: "$f_s \\ge \\frac{\\Omega^2 r}{g} = \\frac{16 \\times 0.25}{10} = 0.4$." }
              }
            ],
            conclusion: {
              fr: "Le coefficient minimal est $f_{s,\\min} = 0{,}4$.",
              en: "The minimum static friction coefficient is $f_{s,\\min} = 0.4$."
            }
          },
          exercises: [
            { question: { fr: "Norme de la force centrifuge $F_{ie} = m\\Omega^2 r$ (en $\\text{N}$) pour $m = 2\\text{ kg}$, $\\Omega = 3\\text{ rad}\\cdot\\text{s}^{-1}$ et $r = 0{,}5\\text{ m}$ ?", en: "Centrifugal force $F_{ie} = m\\Omega^2 r$ (N) for $m=2\\text{ kg}, \\Omega=3\\text{ rad/s}, r=0.5\\text{ m}$?" }, answers: ["9"], hint: { fr: "$2 \\times 9 \\times 0{,}5$.", en: "$2 \\times 9 \\times 0.5$." }, solution: { fr: "$9\\text{ N}$.", en: "$9\\text{ N}$." } },
            { question: { fr: "Norme de la force de Coriolis $F_{ic} = 2m\\Omega v_r$ (en $\\text{N}$, avec $\\vec{\\Omega} \\perp \\vec{v}_r$) pour $m = 1\\text{ kg}$, $\\Omega = 5\\text{ rad}\\cdot\\text{s}^{-1}$ et $v_r = 4\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Coriolis force $F_{ic} = 2m\\Omega v_r$ (N) for $m=1, \\Omega=5, v_r=4$ ($\\vec{\\Omega}\\perp\\vec{v}_r$)?" }, answers: ["40"], hint: { fr: "$2 \\times 1 \\times 5 \\times 4$.", en: "$2 \\times 1 \\times 5 \\times 4$." }, solution: { fr: "$40\\text{ N}$.", en: "$40\\text{ N}$." } },
            { question: { fr: "Puissance mécanique $\\mathcal{P}(\\vec{F}_{ic}) = \\vec{F}_{ic} \\cdot \\vec{v}_r$ développée par la force de Coriolis (en $\\text{W}$) ?", en: "Mechanical power $\\mathcal{P}(\\vec{F}_{ic})$ of the Coriolis force (W)?" }, answers: ["0"], hint: { fr: "$\\vec{F}_{ic}$ est toujours orthogonale à $\\vec{v}_r$.", en: "$\\vec{F}_{ic} \\perp \\vec{v}_r$ always." }, solution: { fr: "$0\\text{ W}$.", en: "$0\\text{ W}$." } },
            { question: { fr: "Énergie potentielle centrifuge $E_{p,ie} = -\\frac{1}{2}m\\Omega^2 r^2$ (en $\\text{J}$) pour $m = 2\\text{ kg}$, $\\Omega = 2\\text{ rad}\\cdot\\text{s}^{-1}$ et $r = 3\\text{ m}$ ?", en: "Centrifugal potential energy $-\\frac{1}{2}m\\Omega^2 r^2$ (J) for $m=2, \\Omega=2, r=3$?" }, answers: ["-36"], hint: { fr: "$-0{,}5 \\times 2 \\times 4 \\times 9$.", en: "$-0.5 \\times 2 \\times 4 \\times 9$." }, solution: { fr: "$-36\\text{ J}$.", en: "$-36\\text{ J}$." } },
            { question: { fr: "Un train accélère horizontalement à $a_e = 2\\text{ m}\\cdot\\text{s}^{-2}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). Calculer $\\tan\\alpha = a_e / g$ pour un pendule suspendu au plafond à l'équilibre relatif.", en: "A train accelerates at $a_e = 2\\text{ m/s}^2$ ($g = 10$). Find $\\tan\\alpha = a_e/g$ for a hanging pendulum." }, answers: ["0.2", "1/5"], hint: { fr: "$2 / 10$.", en: "$2 / 10$." }, solution: { fr: "$\\tan\\alpha = 0{,}2$.", en: "$0.2$." } },
            { question: { fr: "Un bloc glisse sur un plan horizontal ($m = 4\\text{ kg}, g = 10\\text{ m}\\cdot\\text{s}^{-2}, f_d = 0{,}25$). Quelle est la norme de la force de frottement cinétique $T$ (en $\\text{N}$) ?", en: "A block slides on a flat surface ($m=4, g=10, f_d=0.25$). Find kinetic friction $T$ (N)." }, answers: ["10"], hint: { fr: "$T = f_d m g$.", en: "$T = f_d mg$." }, solution: { fr: "$10\\text{ N}$.", en: "$10\\text{ N}$." } },
            { question: { fr: "Un bloc est posé sur un plan incliné d'angle $\\theta$. À la limite du glissement, $\\tan\\theta_{\\max} = f_s$. Si $f_s = 0{,}5$, que vaut $\\tan\\theta_{\\max}$ ?", en: "Block on an inclined plane at the verge of slipping: if $f_s = 0.5$, what is $\\tan\\theta_{\\max}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$\\tan\\theta_{\\max} = f_s$.", en: "$\\tan\\theta_{\\max} = f_s$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Un bloc lancé à $v_0 = 6\\text{ m}\\cdot\\text{s}^{-1}$ sur un plan horizontal rugueux ($f_d = 0{,}3$, $g = 10\\text{ m}\\cdot\\text{s}^{-2}$) décélère avec $a = -f_d g$. Quelle est sa distance d'arrêt $d = v_0^2 / (2 f_d g)$ (en $\\text{m}$) ?", en: "Stopping distance $d = v_0^2/(2f_d g)$ (m) for $v_0 = 6\\text{ m/s}, f_d = 0.3, g = 10$?" }, answers: ["6"], hint: { fr: "$36 / (2 \\times 3)$.", en: "$36 / 6$." }, solution: { fr: "$6\\text{ m}$.", en: "$6\\text{ m}$." } },
            { question: { fr: "Rayon maximal $r_{\\max} = f_s g / \\Omega^2$ (en $\\text{m}$) sans glissement sur un plateau tournant pour $f_s = 0{,}8$, $g = 10$ et $\\Omega = 2\\text{ rad}\\cdot\\text{s}^{-1}$ ?", en: "Max no-slip radius $r_{\\max} = f_s g/\\Omega^2$ (m) for $f_s = 0.8, g = 10, \\Omega = 2$?" }, answers: ["2"], hint: { fr: "$8 / 4$.", en: "$8 / 4$." }, solution: { fr: "$2\\text{ m}$.", en: "$2\\text{ m}$." } },
            { question: { fr: "Dans un ascenseur accélérant vers le haut à $a_e = 2\\text{ m}\\cdot\\text{s}^{-2}$ ($g = 10$), quel est le poids apparent $m(g + a_e)$ (en $\\text{N}$) d'une masse $m = 5\\text{ kg}$ ?", en: "Apparent weight $m(g + a_e)$ (N) of $m=5\\text{ kg}$ in an elevator accelerating upward at $a_e=2$ ($g=10$)?" }, answers: ["60"], hint: { fr: "$5 \\times (10 + 2)$.", en: "$5 \\times 12$." }, solution: { fr: "$60\\text{ N}$.", en: "$60\\text{ N}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Force centrifuge $F_{ie}$ (en $\\text{N}$) pour $m = 3\\text{ kg}$, $\\Omega = 2\\text{ rad}\\cdot\\text{s}^{-1}$ et $r = 2\\text{ m}$ ?", en: "Centrifugal force (N) for $m=3, \\Omega=2, r=2$?" }, answers: ["24"], hint: { fr: "$m\\Omega^2 r = 3 \\times 4 \\times 2$.", en: "$24$." }, solution: { fr: "$24\\text{ N}$.", en: "$24\\text{ N}$." } },
        { question: { fr: "Force de Coriolis $2m\\Omega v_r$ (en $\\text{N}$, $\\vec{\\Omega}\\perp\\vec{v}_r$) pour $m = 0{,}5\\text{ kg}, \\Omega = 4, v_r = 3$ ?", en: "Coriolis force (N) for $m=0.5, \\Omega=4, v_r=3$?" }, answers: ["12"], hint: { fr: "$2 \\times 0{,}5 \\times 4 \\times 3$.", en: "$12$." }, solution: { fr: "$12\\text{ N}$.", en: "$12\\text{ N}$." } },
        { question: { fr: "Coefficient $f_{s,\\min} = \\Omega^2 r / g$ pour $\\Omega = 5\\text{ rad}\\cdot\\text{s}^{-1}$, $r = 0{,}2\\text{ m}$ et $g = 10$ ?", en: "Minimum $f_s = \\Omega^2 r/g$ for $\\Omega=5, r=0.2, g=10$?" }, answers: ["0.5", "1/2"], hint: { fr: "$25 \\times 0{,}2 / 10$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Distance d'arrêt $v_0^2/(2f_d g)$ (en $\\text{m}$) pour $v_0 = 10\\text{ m}\\cdot\\text{s}^{-1}$, $f_d = 0{,}5$ et $g = 10$ ?", en: "Stopping distance (m) for $v_0=10, f_d=0.5, g=10$?" }, answers: ["10"], hint: { fr: "$100 / 10$.", en: "$10$." }, solution: { fr: "$10\\text{ m}$.", en: "$10\\text{ m}$." } },
        { question: { fr: "Dans l'hémisphère Nord, la force de Coriolis dévie un projectile horizontal vers la droite (1) ou vers la gauche (0) ?", en: "In the Northern hemisphere, Coriolis deflects horizontal motion right (1) or left (0)?" }, answers: ["1"], hint: { fr: "Vers la droite (sens anticyclonique).", en: "To the right (1)." }, solution: { fr: "$1$ (vers la droite).", en: "$1$ (right)." } }
      ]
    }
  },
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-optique-ond",
      title: {
        fr: "Optique ondulatoire : interférences (Young, Michelson) et diffraction",
        en: "Wave Optics: Interference (Young, Michelson) & Diffraction"
      },
      subtitle: {
        fr: "Formule de Fresnel, interfrange $i = \\frac{\\lambda D}{a}$, Michelson $\\delta = 2e\\cos i$, diffraction de Fraunhofer",
        en: "Fresnel intensity formula, fringe spacing, Michelson air slab & Fraunhofer diffraction"
      },
      diagram: "michelson",
      sections: [
        {
          title: {
            fr: "1. Interférences à deux ondes, Michelson et diffraction à l'infini",
            en: "1. Two-Wave Interference, Michelson Interferometer & Far-Field Diffraction"
          },
          content: {
            fr: "**Formule de Fresnel pour deux ondes cohérentes d'intensités $I_1, I_2$ :**\n$$I(M) = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\left(\\frac{2\\pi\\delta}{\\lambda}\\right) \\quad \\text{avec} \\quad \\delta = L_2 - L_1 \\; \\text{(différence de marche)}.$$\nLe contraste vaut $V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}} = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2} \\le 1$. L'ordre d'interférence est $p = \\frac{\\delta}{\\lambda}$ (brillant si $p \\in \\mathbb{Z}$, sombre si $p \\in \\mathbb{Z} + \\frac{1}{2}$).\n\n**Dispositifs canoniques :**\n- **Trous d'Young** (écart $a$, écran à $D \\gg a$) : $\\delta = \\frac{ax}{D}$, interfrange $i = \\frac{\\lambda D}{a}$.\n- **Michelson en lame d'air** (épaisseur $e$) : $\\delta = 2e\\cos i$ (anneaux d'égale inclinaison localisés à l'infini ; au centre $p_0 = 2e/\\lambda$).\n- **Michelson en coin d'air** (angle $\\alpha$) : $\\delta = 2\\alpha x$, franges rectilignes d'interfrange $i = \\frac{\\lambda}{2\\alpha}$.\n- **Diffraction par une fente de largeur $a$ :** $I(\\theta) = I_0\\operatorname{sinc}^2\\left(\\frac{\\pi a\\sin\\theta}{\\lambda}\\right)$, demi-largeur angulaire $\\theta_1 \\approx \\frac{\\lambda}{a}$.",
            en: "**Fresnel interference formula:** $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos(2\\pi\\delta/\\lambda)$ with interference order $p = \\delta/\\lambda$ and visibility $V = \\frac{I_{\\max}-I_{\\min}}{I_{\\max}+I_{\\min}}$.\n- **Young's slits:** $\\delta = ax/D$, fringe spacing $i = \\lambda D/a$.\n- **Michelson (air slab):** $\\delta = 2e\\cos i$ (concentric equal-inclination rings at infinity).\n- **Single-slit Fraunhofer diffraction (width $a$):** $I(\\theta) = I_0\\operatorname{sinc}^2(\\pi a\\sin\\theta/\\lambda)$, first zero at $\\theta_1 \\approx \\lambda/a$."
          },
          tip: {
            fr: "En chariottant un miroir du Michelson d'une distance $\\Delta e$, le chemin optique varie de $2\\Delta e$ : il défile donc $N = \\frac{2\\Delta e}{\\lambda}$ franges au centre !",
            en: "Translating a Michelson mirror by $\\Delta e$ changes path difference by $2\\Delta e$, shifting $N = 2\\Delta e/\\lambda$ fringes at the center!"
          },
          formula: "$$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\left(\\frac{2\\pi\\delta}{\\lambda}\\right) \\quad ; \\quad i_{\\text{Young}} = \\frac{\\lambda D}{a} \\quad ; \\quad \\delta_{\\text{lame}} = 2e\\cos i$$",
          example: {
            problem: {
              fr: "On éclaire un Michelson en lame d'air par une raie monochromatique $\\lambda = 600\\text{ nm}$. De combien faut-il déplacer le miroir mobile $\\Delta e$ (en $\\mu\\text{m}$) pour observer le défilement de $N = 100$ anneaux au centre ?",
              en: "A Michelson interferometer in air-slab mode uses $\\lambda = 600\\text{ nm}$. What mirror displacement $\\Delta e$ (in $\\mu\\text{m}$) shifts $N = 100$ rings at the center?"
            },
            steps: [
              {
                title: { fr: "Relier $N$ à la variation d'ordre au centre", en: "Relate $N$ to central order shift" },
                detail: { fr: "Au centre ($i = 0$), $\\delta_0 = 2e$, donc $\\Delta p_0 = \\frac{2\\Delta e}{\\lambda} = N$.", en: "At the center ($i=0$), $\\delta_0 = 2e$, so $N = 2\\Delta e / \\lambda$." }
              },
              {
                title: { fr: "Calculer $\\Delta e$", en: "Compute $\\Delta e$" },
                detail: { fr: "$\\Delta e = \\frac{N\\lambda}{2} = \\frac{100 \\times 0{,}6\\,\\mu\\text{m}}{2} = 30\\,\\mu\\text{m}$.", en: "$\\Delta e = 100 \\times 0.6 / 2 = 30\\,\\mu\\text{m}$." }
              }
            ],
            conclusion: {
              fr: "Il faut déplacer le miroir de $\\Delta e = 30\\,\\mu\\text{m}$.",
              en: "The mirror must move by $\\Delta e = 30\\,\\mu\\text{m}$."
            }
          },
          exercises: [
            { question: { fr: "Trous d'Young : $\\lambda = 500\\text{ nm}$, $D = 2\\text{ m}$, $a = 1\\text{ mm}$. Calculer l'interfrange $i$ (en $\\text{mm}$).", en: "Young's slits: $\\lambda=500\\text{ nm}, D=2\\text{ m}, a=1\\text{ mm}$. Find fringe spacing $i$ (mm)." }, answers: ["1"], hint: { fr: "$i = \\lambda D / a = (5\\times 10^{-7} \\times 2) / 10^{-3}$.", en: "$1\\text{ mm}$." }, solution: { fr: "$1\\text{ mm}$.", en: "$1\\text{ mm}$." } },
            { question: { fr: "Deux ondes cohérentes d'intensités égales $I_1 = I_2 = I_0$ interfèrent constructivement. Quel est le rapport $I_{\\max} / I_0$ ?", en: "Two equal coherent waves ($I_1 = I_2 = I_0$) interfere constructively. Ratio $I_{\\max}/I_0$?" }, answers: ["4"], hint: { fr: "$I_0 + I_0 + 2I_0 = 4I_0$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Contraste $V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}$ si $I_{\\max} = 9$ et $I_{\\min} = 1$ ?", en: "Visibility $V$ if $I_{\\max} = 9$ and $I_{\\min} = 1$?" }, answers: ["0.8", "4/5"], hint: { fr: "$(9-1)/(9+1) = 8/10$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Ordre d'interférence $p = \\delta / \\lambda$ pour $\\delta = 3\\,\\mu\\text{m}$ et $\\lambda = 600\\text{ nm}$ ?", en: "Interference order $p = \\delta/\\lambda$ for $\\delta = 3\\,\\mu\\text{m}, \\lambda = 600\\text{ nm}$?" }, answers: ["5"], hint: { fr: "$3000 / 600$.", en: "$5$." }, solution: { fr: "$5$ (frange brillante).", en: "$5$." } },
            { question: { fr: "Michelson en lame d'air : $e = 15\\,\\mu\\text{m}$ et $\\lambda = 500\\text{ nm}$. Que vaut l'ordre au centre $p_0 = 2e/\\lambda$ ?", en: "Michelson air slab: $e = 15\\,\\mu\\text{m}, \\lambda = 500\\text{ nm}$. Central order $p_0 = 2e/\\lambda$?" }, answers: ["60"], hint: { fr: "$30\\,\\mu\\text{m} / 0{,}5\\,\\mu\\text{m}$.", en: "$60$." }, solution: { fr: "$60$.", en: "$60$." } },
            { question: { fr: "On déplace un miroir du Michelson de $\\Delta e = 12\\,\\mu\\text{m}$ pour $\\lambda = 600\\text{ nm}$. Combien d'anneaux $N = 2\\Delta e/\\lambda$ défilent au centre ?", en: "Mirror shifts by $\\Delta e = 12\\,\\mu\\text{m}$ at $\\lambda = 600\\text{ nm}$. Number of fringes $N$ shifted?" }, answers: ["40"], hint: { fr: "$24 / 0{,}6$.", en: "$40$." }, solution: { fr: "$40$.", en: "$40$." } },
            { question: { fr: "On insère une lame de verre ($n = 1{,}5$, épaisseur $e = 4\\,\\mu\\text{m}$) devant une fente d'Young. Quelle est la variation de chemin optique $\\Delta L = (n-1)e$ (en $\\mu\\text{m}$) ?", en: "Glass plate ($n=1.5, e=4\\,\\mu\\text{m}$) over one slit: optical path shift $(n-1)e$ ($\\mu\\text{m}$)?" }, answers: ["2"], hint: { fr: "$0{,}5 \\times 4$.", en: "$2$." }, solution: { fr: "$2\\,\\mu\\text{m}$.", en: "$2\\,\\mu\\text{m}$." } },
            { question: { fr: "Diffraction par une fente de largeur $a = 0{,}1\\text{ mm}$ avec $\\lambda = 500\\text{ nm}$ sur un écran à $D = 2\\text{ m}$. Largeur de la tache centrale $L = \\frac{2\\lambda D}{a}$ (en $\\text{mm}$) ?", en: "Central diffraction fringe width $L = 2\\lambda D/a$ (mm) for $a=0.1\\text{ mm}, \\lambda=500\\text{ nm}, D=2\\text{ m}$?" }, answers: ["20"], hint: { fr: "$2 \\times 5\\times 10^{-7} \\times 2 / 10^{-4} = 0{,}02\\text{ m}$.", en: "$20\\text{ mm}$." }, solution: { fr: "$20\\text{ mm}$.", en: "$20\\text{ mm}$." } },
            { question: { fr: "Deux ondes ont $I_1 = 4$ et $I_2 = 1$. Calculer le contraste $V = \\frac{2\\sqrt{I_1 I_2}}{I_1 + I_2}$.", en: "Visibility $V$ for $I_1 = 4, I_2 = 1$?" }, answers: ["0.8", "4/5"], hint: { fr: "$2\\sqrt{4} / (4+1) = 4/5$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Longueur de cohérence $L_c = \\lambda^2 / \\Delta\\lambda$ (en $\\mu\\text{m}$) pour $\\lambda = 600\\text{ nm}$ et $\\Delta\\lambda = 6\\text{ nm}$ ?", en: "Coherence length $L_c = \\lambda^2/\\Delta\\lambda$ ($\\mu\\text{m}$) for $\\lambda=600\\text{ nm}, \\Delta\\lambda=6\\text{ nm}$?" }, answers: ["60"], hint: { fr: "$600 \\times 100\\text{ nm} = 60\\,\\mu\\text{m}$.", en: "$60\\,\\mu\\text{m}$." }, solution: { fr: "$60\\,\\mu\\text{m}$.", en: "$60\\,\\mu\\text{m}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Interfrange d'Young $i = \\lambda D / a$ (en $\\text{mm}$) pour $\\lambda = 600\\text{ nm}$, $D = 1{,}5\\text{ m}$ et $a = 0{,}9\\text{ mm}$ ?", en: "Young fringe spacing (mm) for $\\lambda=600\\text{ nm}, D=1.5\\text{ m}, a=0.9\\text{ mm}$?" }, answers: ["1"], hint: { fr: "$900 / 900$.", en: "$1$." }, solution: { fr: "$1\\text{ mm}$.", en: "$1\\text{ mm}$." } },
        { question: { fr: "Michelson : pour faire défiler $N = 50$ anneaux à $\\lambda = 600\\text{ nm}$, quel déplacement $\\Delta e$ (en $\\mu\\text{m}$) faut-il ?", en: "Mirror shift $\\Delta e$ ($\\mu\\text{m}$) for $N=50$ rings at $\\lambda=600\\text{ nm}$?" }, answers: ["15"], hint: { fr: "$N\\lambda / 2 = 50 \\times 0{,}6 / 2$.", en: "$15$." }, solution: { fr: "$15\\,\\mu\\text{m}$.", en: "$15\\,\\mu\\text{m}$." } },
        { question: { fr: "Contraste $V$ si $I_{\\max} = 5$ et $I_{\\min} = 3$ ?", en: "Visibility $V$ if $I_{\\max}=5, I_{\\min}=3$?" }, answers: ["0.25", "1/4"], hint: { fr: "$(5-3)/(5+3) = 2/8$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Diffraction : demi-largeur $L/2 = \\lambda D / a$ (en $\\text{mm}$) pour $\\lambda = 500\\text{ nm}, D = 1\\text{ m}, a = 0{,}25\\text{ mm}$ ?", en: "Half-width $\\lambda D/a$ (mm) for $\\lambda=500\\text{ nm}, D=1\\text{ m}, a=0.25\\text{ mm}$?" }, answers: ["2"], hint: { fr: "$5\\times 10^{-7} / 2{,}5\\times 10^{-4}$.", en: "$2$." }, solution: { fr: "$2\\text{ mm}$.", en: "$2\\text{ mm}$." } },
        { question: { fr: "En coin d'air d'angle $\\alpha = 10^{-3}\\text{ rad}$ avec $\\lambda = 600\\text{ nm}$, quel est l'interfrange $i = \\lambda/(2\\alpha)$ (en $\\text{mm}$) ?", en: "Air-wedge fringe spacing $i = \\lambda/(2\\alpha)$ (mm) for $\\alpha=10^{-3}\\text{ rad}, \\lambda=600\\text{ nm}$?" }, answers: ["0.3", "3/10"], hint: { fr: "$6\\times 10^{-7} / (2\\times 10^{-3}) = 3\\times 10^{-4}\\text{ m}$.", en: "$0.3\\text{ mm}$." }, solution: { fr: "$0{,}3\\text{ mm}$.", en: "$0.3\\text{ mm}$." } }
      ]
    }
  },
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-electro-magneto",
      title: {
        fr: "Électrostatique (Gauss) et magnétostatique (Ampère)",
        en: "Electrostatics (Gauss's Law) & Magnetostatics (Ampère's Law)"
      },
      subtitle: {
        fr: "Symétries, théorème de Gauss $\\iint_\\Sigma \\vec{E}\\cdot d\\vec{S} = Q_{\\text{int}}/\\varepsilon_0$, Ampère $\\oint_\\Gamma \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enl}}$",
        en: "Symmetries, Gauss's law, Ampère's law, electrostatic & magnetic energy"
      },
      diagram: "gauss",
      sections: [
        {
          title: {
            fr: "1. Symétries, théorème de Gauss et théorème d'Ampère",
            en: "1. Symmetries, Gauss's Law & Ampère's Law"
          },
          content: {
            fr: "**Méthode universelle en 4 étapes (Gauss & Ampère) :**\n1. **Invariances** des sources $\\implies$ variables dont dépend la norme du champ.\n2. **Symétries (principe de Curie) :**\n   - $\\vec{E}$ appartient à tout plan de symétrie $\\Pi_s$ des charges et est $\\perp$ à tout plan d'antisymétrie $\\Pi_a$.\n   - $\\vec{B}$ (vecteur axial) est $\\perp$ à tout plan de symétrie $\\Pi_s$ des courants et appartient à tout plan d'antisymétrie $\\Pi_a$.\n3. **Théorème de Gauss :** $\\iint_\\Sigma \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0}$ (sphère chargée, cylindre infini, plan infini $E = \\frac{\\sigma}{2\\varepsilon_0}$).\n4. **Théorème d'Ampère :** $\\oint_\\Gamma \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enl}}$ (fil infini $B = \\frac{\\mu_0 I}{2\\pi r}$, solénoïde infini $B = \\mu_0 n I$, tore).\n\n**Potentiel et condensateur plan :** $\\vec{E} = -\\vec{\\nabla} V$, capacité d'un condensateur plan $C = \\frac{\\varepsilon_0 S}{e}$, densité d'énergie $u_{em} = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{B^2}{2\\mu_0}$.",
            en: "**Universal 4-step method:**\n1. **Invariances** reduce coordinate dependencies.\n2. **Symmetries:** $\\vec{E}$ lies in charge symmetry planes; $\\vec{B}$ (pseudovector) is perpendicular to current symmetry planes.\n3. **Gauss's law:** $\\iint_\\Sigma \\vec{E}\\cdot d\\vec{S} = Q_{\\text{int}}/\\varepsilon_0$ (infinite plane: $E = \\sigma/(2\\varepsilon_0)$).\n4. **Ampère's law:** $\\oint_\\Gamma \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enc}}$ (infinite wire: $B = \\mu_0 I/(2\\pi r)$; infinite solenoid: $B = \\mu_0 n I$)."
          },
          tip: {
            fr: "Ne confonds jamais $\\vec{E}$ et $\\vec{B}$ par symétrie : un plan de symétrie $\\Pi_s$ **contient** $\\vec{E}$ mais est **orthogonal** à $\\vec{B}$ !",
            en: "Never mix up $\\vec{E}$ and $\\vec{B}$ under reflection: a symmetry plane $\\Pi_s$ **contains** $\\vec{E}$ but is **perpendicular** to $\\vec{B}$!"
          },
          formula: "$$\\iint_\\Sigma \\vec{E}\\cdot d\\vec{S} = \\frac{Q_{\\text{int}}}{\\varepsilon_0} \\quad ; \\quad \\oint_\\Gamma \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 I_{\\text{enl}} \\quad ; \\quad B_{\\text{sol}} = \\mu_0 n I$$",
          example: {
            problem: {
              fr: "Une boule de rayon $R$ porte une densité volumique uniforme $\\rho > 0$. Exprimer $E(r)$ à l'intérieur ($r < R$) par le théorème de Gauss, puis évaluer le rapport $E(R/2) / E(R)$.",
              en: "A sphere of radius $R$ has uniform charge density $\\rho > 0$. Use Gauss's law to find $E(r)$ for $r < R$ and compute $E(R/2)/E(R)$."
            },
            steps: [
              {
                title: { fr: "Symétries et surface de Gauss", en: "Symmetries & Gaussian surface" },
                detail: { fr: "Par symétrie sphérique, $\\vec{E}(M) = E(r)\\,\\vec{u}_r$. On choisit une sphère de Gauss $\\Sigma$ de rayon $r < R$.", en: "By spherical symmetry, $\\vec{E} = E(r)\\,\\vec{u}_r$. Choose a concentric sphere of radius $r < R$." }
              },
              {
                title: { fr: "Appliquer le théorème de Gauss", en: "Apply Gauss's law" },
                detail: { fr: "$4\\pi r^2 E(r) = \\frac{1}{\\varepsilon_0}\\left(\\frac{4}{3}\\pi r^3 \\rho\\right) \\implies E(r) = \\frac{\\rho r}{3\\varepsilon_0}$, donc $\\frac{E(R/2)}{E(R)} = \\frac{1}{2} = 0{,}5$.", en: "$E(r) = \\frac{\\rho r}{3\\varepsilon_0}$, so $E(R/2)/E(R) = 0.5$." }
              }
            ],
            conclusion: {
              fr: "$E(r) = \\frac{\\rho r}{3\\varepsilon_0}$ pour $r \\le R$, d'où $E(R/2)/E(R) = 0{,}5$.",
              en: "$E(r) = \\frac{\\rho r}{3\\varepsilon_0}$ for $r \\le R$, giving $E(R/2)/E(R) = 0.5$."
            }
          },
          exercises: [
            { question: { fr: "Une sphère creuse de rayon $R$ porte une charge surfacique uniforme $Q$. Quel est le champ électrique $E(r)$ à l'intérieur ($r < R$) ?", en: "Uniformly charged hollow sphere: electric field $E(r)$ inside ($r < R$)?" }, answers: ["0"], hint: { fr: "$Q_{\\text{int}} = 0$.", en: "$Q_{\\text{int}} = 0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Pour une boule uniformément chargée de rayon $R$, quel est le rapport $E(2R) / E(R)$ ?", en: "Uniformly charged solid sphere of radius $R$: ratio $E(2R)/E(R)$?" }, answers: ["0.25", "1/4"], hint: { fr: "À l'extérieur, $E(r) \\propto 1/r^2$.", en: "Outside, $E \\propto 1/r^2$." }, solution: { fr: "$1/4 = 0{,}25$.", en: "$0.25$." } },
            { question: { fr: "Champ entre les armatures d'un condensateur plan ($+\\sigma$ et $-\\sigma$) : quel est le rapport $E_{\\text{cond}} / E_{\\text{plan seul}}$ ?", en: "Parallel-plate capacitor field vs single infinite plane field: ratio $E_{\\text{cap}}/E_{\\text{plane}}$?" }, answers: ["2"], hint: { fr: "$(\\sigma/\\varepsilon_0) / (\\sigma/(2\\varepsilon_0))$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Un condensateur plan a $U = 100\\text{ V}$ entre ses plaques distantes de $e = 2\\text{ mm}$. Calculer $E = U/e$ (en $\\text{kV}\\cdot\\text{m}^{-1}$).", en: "Parallel plates with $U=100\\text{ V}, e=2\\text{ mm}$. Find $E$ (kV/m)." }, answers: ["50"], hint: { fr: "$100 / 0{,}002 = 50000\\text{ V/m}$.", en: "$50\\text{ kV/m}$." }, solution: { fr: "$50\\text{ kV}\\cdot\\text{m}^{-1}$.", en: "$50\\text{ kV/m}$." } },
            { question: { fr: "Un solénoïde infini a $n = 1000\\text{ spires}\\cdot\\text{m}^{-1}$ parcourues par $I = 5\\text{ A}$ ($\\mu_0 = 4\\pi\\times 10^{-7}$). Calculer $B / \\pi$ (en $\\text{mT}$).", en: "Infinite solenoid with $n=1000\\text{ m}^{-1}, I=5\\text{ A}$. Compute $B/\\pi$ (in mT)." }, answers: ["2"], hint: { fr: "$\\mu_0 n I = 4\\pi\\times 10^{-7} \\times 5000 = 2\\pi\\times 10^{-3}\\text{ T}$.", en: "$2\\text{ mT}$." }, solution: { fr: "$2\\text{ mT}$.", en: "$2\\text{ mT}$." } },
            { question: { fr: "Un fil rectiligne infini porte $I = 10\\text{ A}$. À $r = 2\\text{ cm}$, calculer $B = \\frac{\\mu_0 I}{2\\pi r}$ (en $\\mu\\text{T}$, avec $\\mu_0/(2\\pi) = 2\\times 10^{-7}$).", en: "Infinite wire with $I=10\\text{ A}$ at $r=2\\text{ cm}$: compute $B$ ($\\mu\\text{T}$)." }, answers: ["100"], hint: { fr: "$2\\times 10^{-7} \\times 10 / 0{,}02 = 10^{-4}\\text{ T}$.", en: "$100\\,\\mu\\text{T}$." }, solution: { fr: "$100\\,\\mu\\text{T}$.", en: "$100\\,\\mu\\text{T}$." } },
            { question: { fr: "Dans un câble coaxial (âme parcourue par $+I$, gaine par $-I$), quel est le champ magnétique $B$ à l'extérieur du câble ?", en: "Coaxial cable ($+I$ inner, $-I$ outer): magnetic field $B$ outside?" }, answers: ["0"], hint: { fr: "$I_{\\text{enl}} = +I - I = 0$.", en: "$I_{\\text{enc}} = 0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Un cylindre conducteur de rayon $R$ porte une densité uniforme $j$. Quel est le rapport $B(R/2) / B(R)$ ?", en: "Uniform current density cylinder of radius $R$: ratio $B(R/2)/B(R)$?" }, answers: ["0.5", "1/2"], hint: { fr: "À l'intérieur, $B(r) = \\mu_0 j r / 2 \\propto r$.", en: "Inside, $B(r) \\propto r$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Si on double l'écart $e$ entre les armatures d'un condensateur plan à surface $S$ constante, par combien est multipliée sa capacité $C = \\varepsilon_0 S / e$ ?", en: "Doubling plate separation $e$ multiplies parallel-plate capacitance $C$ by?" }, answers: ["0.5", "1/2"], hint: { fr: "$C \\propto 1/e$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Flux total $\\Phi_B = \\iint_\\Sigma \\vec{B}\\cdot d\\vec{S}$ du champ magnétique à travers n'importe quelle surface fermée $\\Sigma$ ?", en: "Total magnetic flux through any closed surface $\\Sigma$?" }, answers: ["0"], hint: { fr: "$\\operatorname{div}\\vec{B} = 0$ (conservation du flux magnétique).", en: "$\\nabla\\cdot\\vec{B} = 0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pour un fil infini chargé ($\\lambda$), $E(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$. Si $r$ est triplé, par combien est divisé $E$ ?", en: "Infinite line charge: if $r$ triples, $E$ is divided by?" }, answers: ["3"], hint: { fr: "$E \\propto 1/r$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Fil infini avec $I = 5\\text{ A}$ à $r = 1\\text{ cm}$. Calculer $B$ (en $\\mu\\text{T}$).", en: "Infinite wire ($I=5\\text{ A}$) at $r=1\\text{ cm}$: $B$ ($\\mu\\text{T}$)?" }, answers: ["100"], hint: { fr: "$2\\times 10^{-7} \\times 5 / 0{,}01 = 10^{-4}\\text{ T}$.", en: "$100$." }, solution: { fr: "$100\\,\\mu\\text{T}$.", en: "$100\\,\\mu\\text{T}$." } },
        { question: { fr: "Dans une sphère chargée en volume, rapport $E(R/4)/E(R)$ ?", en: "Uniformly charged sphere: ratio $E(R/4)/E(R)$?" }, answers: ["0.25", "1/4"], hint: { fr: "$E(r) \\propto r$ pour $r \\le R$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Potentiel $V(x) = -20 x + 5$ (en $\\text{V}$). Que vaut la composante $E_x = -dV/dx$ (en $\\text{V}\\cdot\\text{m}^{-1}$) ?", en: "If $V(x) = -20x + 5$, find $E_x = -dV/dx$ (V/m)." }, answers: ["20"], hint: { fr: "$-(-20) = 20$.", en: "$20$." }, solution: { fr: "$20\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$20\\text{ V/m}$." } },
        { question: { fr: "Dans un plan de symétrie $\\Pi_s$ des courants, $\\vec{B}$ est orthogonal au plan (1) ou contenu dans le plan (0) ?", en: "In a current symmetry plane $\\Pi_s$, is $\\vec{B}$ perpendicular (1) or parallel (0)?" }, answers: ["1"], hint: { fr: "$\\vec{B}$ est un pseudovecteur : $\\vec{B} \\perp \\Pi_s$.", en: "$1$." }, solution: { fr: "$1$ (orthogonal).", en: "$1$ (perpendicular)." } }
      ]
    }
  },
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-plasmas-rayonnement",
      title: {
        fr: "Ondes EM dans les plasmas, conducteurs et rayonnement dipolaire",
        en: "EM Waves in Plasmas, Conductors & Dipole Radiation"
      },
      subtitle: {
        fr: "Relation de dispersion $\\omega^2 = \\omega_p^2 + c^2 k^2$, effet de peau $\\delta$, dipôle oscillant (Larmor)",
        en: "Plasma dispersion $\\omega^2 = \\omega_p^2 + c^2 k^2$, skin depth $\\delta$, Hertzian dipole radiation"
      },
      diagram: "effet-peau",
      sections: [
        {
          title: {
            fr: "1. Plasmas dilués, métaux ohmiques et dipôle électrique oscillant",
            en: "1. Dilute Plasmas, Ohmic Metals & Oscillating Electric Dipole"
          },
          content: {
            fr: "**1. Propagation dans un plasma dilué sans collisions :**\nLes électrons libres oscillent sous $\\vec{E}$, donnant une conductivité imaginaire pure $\\underline{\\gamma} = \\frac{n e^2}{i m \\omega}$ et la relation de dispersion de Klein-Gordon :\n$$k^2 = \\frac{\\omega^2 - \\omega_p^2}{c^2} \\quad \\text{avec} \\quad \\omega_p = \\sqrt{\\frac{n e^2}{m \\varepsilon_0}} \\; \\text{(pulsation plasma)}.$$\n- Si $\\omega > \\omega_p$ : propagation dispersive, $v_\\varphi = \\frac{\\omega}{k} > c$, $v_g = \\frac{d\\omega}{dk} < c$ et **$v_\\varphi v_g = c^2$**.\n- Si $\\omega < \\omega_p$ : onde **évanescente** (réflexion totale sur l'ionosphère).\n\n**2. Bon conducteur ohmique ($\\omega \\ll \\gamma/\\varepsilon_0$) :**\nÉquation de diffusion $\\Delta \\vec{E} = \\mu_0 \\gamma \\frac{\\partial \\vec{E}}{\\partial t}$, épaisseur de peau $\\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}}$.\n\n**3. Rayonnement dipolaire (zone de rayonnement $r \\gg \\lambda \\gg d$) :**\nL'onde rayonnée par $\\vec{p}(t) = p_0 \\cos(\\omega t)\\,\\vec{u}_z$ est localement plane, d'amplitude $\\propto \\frac{\\sin\\theta}{r}$, et rayonne la puissance moyenne de Larmor :\n$$\\langle \\mathcal{P} \\rangle = \\frac{\\mu_0 p_0^2 \\omega^4}{12\\pi c} = \\frac{p_0^2 \\omega^4}{12\\pi \\varepsilon_0 c^3} \\propto \\omega^4.$$",
            en: "**1. Collisionless plasma:** dispersion relation $k^2 = (\\omega^2 - \\omega_p^2)/c^2$ with $\\omega_p = \\sqrt{ne^2/(m\\varepsilon_0)}$. For $\\omega > \\omega_p$, $v_\\varphi v_g = c^2$; for $\\omega < \\omega_p$, the wave is evanescent (total reflection).\n**2. Ohmic conductor:** skin depth $\\delta = \\sqrt{2/(\\mu_0 \\gamma \\omega)}$.\n**3. Oscillating electric dipole (far field):** amplitude $\\propto \\sin\\theta / r$, zero radiation along the dipole axis ($\\theta = 0, \\pi$), and average Larmor power $\\langle\\mathcal{P}\\rangle = \\frac{\\mu_0 p_0^2 \\omega^4}{12\\pi c} \\propto \\omega^4$ (explaining the blue sky via Rayleigh scattering)."
          },
          tip: {
            fr: "La loi en $\\omega^4 \\propto 1/\\lambda^4$ du rayonnement dipolaire explique la couleur bleue du ciel (diffusion Rayleigh) et la couleur rouge des couchers de soleil !",
            en: "The $\\omega^4 \\propto 1/\\lambda^4$ scaling of dipole radiation explains both the blue sky (Rayleigh scattering) and red sunsets!"
          },
          formula: "$$\\omega^2 = \\omega_p^2 + c^2 k^2 \\quad ; \\quad v_\\varphi v_g = c^2 \\quad ; \\quad \\delta = \\sqrt{\\frac{2}{\\mu_0 \\gamma \\omega}} \\quad ; \\quad \\langle\\mathcal{P}\\rangle = \\frac{\\mu_0 p_0^2 \\omega^4}{12\\pi c}$$",
          example: {
            problem: {
              fr: "Une onde EM de pulsation $\\omega = 5\\omega_p / 4$ se propage dans un plasma dilué. Calculer l'indice optique $n = c/v_\\varphi$ et le rapport $v_g / c$.",
              en: "An EM wave of frequency $\\omega = 5\\omega_p / 4$ propagates in a plasma. Compute the refractive index $n = c/v_\\varphi$ and $v_g/c$."
            },
            steps: [
              {
                title: { fr: "Utiliser la relation de dispersion", en: "Use the dispersion relation" },
                detail: { fr: "$n = \\frac{ck}{\\omega} = \\sqrt{1 - \\frac{\\omega_p^2}{\\omega^2}} = \\sqrt{1 - \\left(\\frac{4}{5}\\right)^2} = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5} = 0{,}6$.", en: "$n = \\sqrt{1 - (4/5)^2} = 3/5 = 0.6$." }
              },
              {
                title: { fr: "Déduire $v_g / c$ par $v_\\varphi v_g = c^2$", en: "Deduce $v_g/c$ from $v_\\varphi v_g = c^2$" },
                detail: { fr: "Comme $v_\\varphi = c / n$, on a $v_g = n c$, donc $v_g / c = n = 0{,}6$.", en: "Since $v_\\varphi = c/n$, $v_g/c = n = 0.6$." }
              }
            ],
            conclusion: {
              fr: "$n = 0{,}6$ et $v_g = 0{,}6\\,c$ (tandis que $v_\\varphi = c/0{,}6 \\approx 1{,}67\\,c > c$).",
              en: "$n = 0.6$ and $v_g = 0.6\\,c$."
            }
          },
          exercises: [
            { question: { fr: "Dans un plasma, si $v_\\varphi = 2c$, que vaut le rapport $v_g / c$ ?", en: "In a plasma, if $v_\\varphi = 2c$, what is $v_g / c$?" }, answers: ["0.5", "1/2"], hint: { fr: "$v_\\varphi v_g = c^2$.", en: "$v_\\varphi v_g = c^2$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Dans un plasma, si $\\omega = \\frac{13}{5}\\omega_p$, calculer l'indice $n = \\sqrt{1 - \\omega_p^2/\\omega^2}$ (en fraction ou décimal exact).", en: "Plasma index $n = \\sqrt{1 - \\omega_p^2/\\omega^2}$ for $\\omega = (13/5)\\omega_p$?" }, answers: ["12/13", "0.923"], hint: { fr: "$\\sqrt{1 - 25/169} = \\sqrt{144/169}$.", en: "$12/13$." }, solution: { fr: "$12/13 \\approx 0{,}923$.", en: "$12/13$." } },
            { question: { fr: "Si la densité électronique $n$ d'un plasma est multipliée par $9$, par combien est multipliée la pulsation plasma $\\omega_p$ ?", en: "If plasma electron density $n$ increases by $9\\times$, $\\omega_p$ multiplies by?" }, answers: ["3"], hint: { fr: "$\\omega_p \\propto \\sqrt{n}$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Si la fréquence $f$ d'une onde pénétrant dans le cuivre est multipliée par $4$, par combien est divisée l'épaisseur de peau $\\delta$ ?", en: "If frequency $f$ quadruples in copper, skin depth $\\delta$ is divided by?" }, answers: ["2"], hint: { fr: "$\\delta \\propto 1/\\sqrt{\\omega}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si l'amplitude $E(z) = E_0 e^{-z/\\delta}$ parcourt une profondeur $z = 2\\delta$, par combien est multipliée l'intensité ($\\propto E^2$) en termes de $e^{-k}$ ? Donner l'entier $k$.", en: "At depth $z = 2\\delta$, intensity ($\\propto E^2$) scales as $e^{-k}$. Find integer $k$." }, answers: ["4"], hint: { fr: "$(e^{-2})^2 = e^{-4}$.", en: "$4$." }, solution: { fr: "$k = 4$.", en: "$4$." } },
            { question: { fr: "Pour un dipôle oscillant, si on double la pulsation $\\omega$ à $p_0$ constant, par combien est multipliée la puissance rayonnée $\\langle \\mathcal{P} \\rangle$ ?", en: "Doubling $\\omega$ at fixed $p_0$ multiplies dipole radiated power by?" }, answers: ["16"], hint: { fr: "$\\langle \\mathcal{P} \\rangle \\propto \\omega^4$ et $2^4 = 16$.", en: "$2^4 = 16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Quelle est la puissance rayonnée par unité d'angle solide le long de l'axe d'un dipôle oscillant ($\\theta = 0$) ?", en: "Radiated power per solid angle along the dipole axis ($\\theta = 0$)?" }, answers: ["0"], hint: { fr: "Proportionnelle à $\\sin^2\\theta$.", en: "$\\sin^2(0) = 0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Par combien est multipliée l'intensité rayonnée (norme de $\\langle\\vec{\\Pi}\\rangle$) quand on triple la distance $r$ au dipôle (à angle $\\theta$ fixé) ? Donner le facteur diviseur.", en: "Tripling distance $r$ from a dipole divides radiated intensity by?" }, answers: ["9"], hint: { fr: "$\\|\\langle\\vec{\\Pi}\\rangle\\| \\propto 1/r^2$.", en: "$3^2 = 9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Rapport entre la puissance diffusée par Rayleigh pour du bleu ($\\lambda_B = 400\\text{ nm}$) et du rouge ($\\lambda_R = 800\\text{ nm}$) ?", en: "Rayleigh scattering ratio for $\\lambda_B = 400\\text{ nm}$ vs $\\lambda_R = 800\\text{ nm}$?" }, answers: ["16"], hint: { fr: "$(\\lambda_R / \\lambda_B)^4 = 2^4$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Dans un plasma, si $\\omega < \\omega_p$, la puissance moyenne transmise dans le plasma semi-infini vaut-elle $0$ ?", en: "In a semi-infinite plasma with $\\omega < \\omega_p$, what is the average transmitted power?" }, answers: ["0"], hint: { fr: "Onde évanescente : réflexion totale ($R = 1$).", en: "$0$ (total reflection)." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Dans un plasma, si $v_g = 0{,}8\\,c$, que vaut $v_\\varphi / c$ ?", en: "In a plasma, if $v_g = 0.8\\,c$, find $v_\\varphi/c$." }, answers: ["1.25", "5/4"], hint: { fr: "$1 / 0{,}8 = 5/4$.", en: "$1.25$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
        { question: { fr: "Si la conductivité $\\gamma$ d'un métal est multipliée par $16$, par combien est divisée $\\delta$ (à $\\omega$ fixe) ?", en: "If conductivity $\\gamma$ increases $16\\times$, skin depth $\\delta$ is divided by?" }, answers: ["4"], hint: { fr: "$\\delta \\propto 1/\\sqrt{\\gamma}$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
        { question: { fr: "Si on triple $p_0$ à $\\omega$ fixé, par combien est multipliée la puissance rayonnée $\\langle\\mathcal{P}\\rangle$ ?", en: "Tripling $p_0$ at fixed $\\omega$ multiplies radiated power by?" }, answers: ["9"], hint: { fr: "$\\langle\\mathcal{P}\\rangle \\propto p_0^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Pour un dipôle oscillant, à quel angle $\\theta$ (en degrés) le rayonnement est-il maximal ?", en: "At what angle $\\theta$ (degrees) is dipole radiation maximal?" }, answers: ["90"], hint: { fr: "$\\sin^2\\theta$ maximal pour $\\theta = 90^\\circ$ (plan équatorial).", en: "$90^\\circ$." }, solution: { fr: "$90^\\circ$.", en: "$90^\\circ$." } },
        { question: { fr: "Coefficient de réflexion en puissance $R$ sur un conducteur parfait ?", en: "Power reflection coefficient $R$ on a perfect conductor?" }, answers: ["1"], hint: { fr: "Aucune pénétration : réflexion totale.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } }
      ]
    }
  },
  {
    yearId: "mp",
    themeId: "mp-pc-core",
    chapter: {
      id: "mp-pc-thermo-statistique",
      title: {
        fr: "Thermodynamique statistique (facteur de Boltzmann et capacité thermique)",
        en: "Statistical Thermodynamics (Boltzmann Factor & Heat Capacity)"
      },
      subtitle: {
        fr: "Distribution canonique $p_i = \\frac{1}{Z}e^{-\\beta E_i}$, théorème d'équipartition, Dulong-Petit & paramagnétisme",
        en: "Canonical distribution $p_i = e^{-\\beta E_i}/Z$, equipartition theorem & Dulong-Petit law"
      },
      diagram: "tunnel",
      sections: [
        {
          title: {
            fr: "1. Facteur de Boltzmann, fonction de partition et équipartition",
            en: "1. Boltzmann Factor, Partition Function & Equipartition"
          },
          content: {
            fr: "**Distribution canonique (système au contact d'un thermostat à $T$) :**\nLa probabilité d'occuper un micro-état $i$ d'énergie $E_i$ est :\n$$p_i = \\frac{e^{-\\beta E_i}}{Z} \\quad \\text{avec} \\quad \\beta = \\frac{1}{k_B T} \\quad \\text{et} \\quad Z = \\sum_i e^{-\\beta E_i} \\; \\text{(fonction de partition)}.$$\nL'énergie moyenne s'obtient directement par $\\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}$, et la capacité thermique vaut $C_V = \\left(\\frac{\\partial \\langle E \\rangle}{\\partial T}\\right)_V$.\n\n**Théorème d'équipartition de l'énergie (limite classique haute température) :**\nChaque degré de liberté **quadratique** indépendant dans l'hamiltonien contribue à hauteur de $\\frac{1}{2}k_B T$ à l'énergie moyenne par particule (soit $\\frac{1}{2}R$ à $C_{V,m}$) :\n- **Gaz parfait monoatomique** ($3$ translations) : $C_{V,m} = \\frac{3}{2}R$, $\\gamma = \\frac{5}{3}$.\n- **Gaz parfait diatomique** ($3$ trans. + $2$ rot. à $300\\text{ K}$) : $C_{V,m} = \\frac{5}{2}R$, $\\gamma = \\frac{7}{5} = 1{,}4$ ; avec vibration à haute $T$ : $\\frac{7}{2}R$.\n- **Solide cristallin (Dulong-Petit)** ($3$ cinétiques + $3$ potentielles harmoniques) : $C_{V,m} = 3R \\approx 25\\text{ J}\\cdot\\text{K}^{-1}\\cdot\\text{mol}^{-1}$.",
            en: "**Canonical Boltzmann distribution (at temperature $T$, $\\beta = 1/(k_B T)$):**\n$$p_i = \\frac{e^{-\\beta E_i}}{Z}, \\quad Z = \\sum_i e^{-\\beta E_i}, \\quad \\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}.$$\n**Equipartition theorem:** each independent quadratic degree of freedom contributes $\\frac{1}{2}k_B T$ to mean energy ($\\frac{1}{2}R$ to molar $C_{V,m}$):\n- Monoatomic ideal gas: $C_{V,m} = \\frac{3}{2}R$.\n- Diatomic gas (room $T$): $C_{V,m} = \\frac{5}{2}R$ (with vibration: $\\frac{7}{2}R$).\n- Crystalline solid (Dulong-Petit): $C_{V,m} = 3R$."
          },
          tip: {
            fr: "À très haute température ($k_B T \\gg \\Delta E$), tous les niveaux accessibles deviennent équiprobables ; à très basse température ($k_B T \\ll \\Delta E$), le système se fige dans son état fondamental (gel des degrés de liberté quantiques) !",
            en: "At high $T$ ($k_B T \\gg \\Delta E$), levels become equiprobable; at low $T$ ($k_B T \\ll \\Delta E$), degrees of freedom freeze out into the ground state!"
          },
          formula: "$$p_i = \\frac{e^{-E_i / (k_B T)}}{Z} \\quad ; \\quad \\langle E \\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta} \\quad ; \\quad C_{V,m}^{\\text{solide}} = 3R$$",
          example: {
            problem: {
              fr: "Un système à deux niveaux non dégénérés a pour énergies $E_0 = 0$ et $E_1 = \\varepsilon > 0$. À une température telle que $\\beta\\varepsilon = \\ln 3$, calculer $Z$, la probabilité $p_1$ d'être dans l'état excité et $\\langle E \\rangle / \\varepsilon$.",
              en: "A two-level system has energies $E_0 = 0$ and $E_1 = \\varepsilon > 0$. When $\\beta\\varepsilon = \\ln 3$, compute $Z$, excited-state probability $p_1$, and $\\langle E \\rangle / \\varepsilon$."
            },
            steps: [
              {
                title: { fr: "Calculer la fonction de partition $Z$", en: "Compute partition function $Z$" },
                detail: { fr: "$Z = e^0 + e^{-\\beta\\varepsilon} = 1 + e^{-\\ln 3} = 1 + \\frac{1}{3} = \\frac{4}{3}$.", en: "$Z = 1 + e^{-\\ln 3} = 1 + 1/3 = 4/3$." }
              },
              {
                title: { fr: "Déduire $p_1$ et $\\langle E \\rangle / \\varepsilon$", en: "Deduce $p_1$ and $\\langle E \\rangle / \\varepsilon$" },
                detail: { fr: "$p_1 = \\frac{1/3}{4/3} = \\frac{1}{4} = 0{,}25$, et $\\langle E \\rangle = p_0 \\cdot 0 + p_1 \\varepsilon = 0{,}25\\,\\varepsilon$.", en: "$p_1 = (1/3)/(4/3) = 0.25$ and $\\langle E \\rangle / \\varepsilon = 0.25$." }
              }
            ],
            conclusion: {
              fr: "$Z = 4/3$ et $p_1 = \\langle E \\rangle / \\varepsilon = 0{,}25$.",
              en: "$Z = 4/3$ and $p_1 = \\langle E \\rangle / \\varepsilon = 0.25$."
            }
          },
          exercises: [
            { question: { fr: "Système à 2 niveaux ($0$ et $\\varepsilon$) avec $\\beta\\varepsilon = \\ln 4$. Quelle est la probabilité $p_1$ d'occuper l'état excité ?", en: "Two-level system ($0, \\varepsilon$) with $\\beta\\varepsilon = \\ln 4$. Find $p_1$." }, answers: ["0.2", "1/5"], hint: { fr: "$(1/4) / (1 + 1/4) = 1/5$.", en: "$0.2$." }, solution: { fr: "$0{,}2$.", en: "$0.2$." } },
            { question: { fr: "Dans un système à 2 niveaux ($0$ et $\\varepsilon$), quelle est la limite de $p_1$ quand $T \\to +\\infty$ ?", en: "In a two-level system, limit of $p_1$ as $T \\to +\\infty$?" }, answers: ["0.5", "1/2"], hint: { fr: "Équiprobabilité : $1 / (1+1)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Système à 2 niveaux avec dégénérescences $g_0 = 1$ et $g_1 = 3$. Quelle est la limite de $p_1$ quand $T \\to +\\infty$ ?", en: "Two-level system with degeneracies $g_0=1, g_1=3$. Limit of $p_1$ as $T \\to +\\infty$?" }, answers: ["0.75", "3/4"], hint: { fr: "$g_1 / (g_0 + g_1) = 3/4$.", en: "$0.75$." }, solution: { fr: "$0{,}75$.", en: "$0.75$." } },
            { question: { fr: "Équipartition : pour un gaz parfait monoatomique, que vaut le rapport $C_{V,m} / R$ ?", en: "Monoatomic ideal gas: ratio $C_{V,m}/R$?" }, answers: ["1.5", "3/2"], hint: { fr: "$3$ degrés de liberté quadratiques de translation.", en: "$3/2$." }, solution: { fr: "$1{,}5$.", en: "$1.5$." } },
            { question: { fr: "Pour un gaz parfait diatomique à température ambiante (translation + rotation), que vaut $C_{V,m} / R$ ?", en: "Diatomic ideal gas at room $T$: ratio $C_{V,m}/R$?" }, answers: ["2.5", "5/2"], hint: { fr: "$3 + 2 = 5$ degrés quadratiques.", en: "$5/2$." }, solution: { fr: "$2{,}5$.", en: "$2.5$." } },
            { question: { fr: "Pour un gaz parfait diatomique à très haute température (translation + rotation + vibration), que vaut $C_{V,m} / R$ ?", en: "Diatomic ideal gas at high $T$ (with vibration): $C_{V,m}/R$?" }, answers: ["3.5", "7/2"], hint: { fr: "$5/2 + 2/2 = 7/2$.", en: "$3.5$." }, solution: { fr: "$3{,}5$.", en: "$3.5$." } },
            { question: { fr: "Loi de Dulong et Petit pour un solide cristallin : que vaut $C_{V,m} / R$ ?", en: "Dulong-Petit law for a crystalline solid: $C_{V,m}/R$?" }, answers: ["3"], hint: { fr: "$3$ cinétiques + $3$ potentielles = $6 \\times (1/2) R$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
            { question: { fr: "Atmosphère isotherme : $P(z) = P_0 e^{-z/H}$. Si $H = 8\\text{ km}$, à quelle altitude $z$ (en $\\text{km}$) la pression vaut-elle $P_0 / e^2$ ?", en: "Isothermal atmosphere ($H = 8\\text{ km}$): at what altitude $z$ (km) is $P = P_0/e^2$?" }, answers: ["16"], hint: { fr: "$z / H = 2$.", en: "$16\\text{ km}$." }, solution: { fr: "$16\\text{ km}$.", en: "$16\\text{ km}$." } },
            { question: { fr: "Vitesse quadratique moyenne $v_{\\text{qm}} = \\sqrt{3 k_B T / m}$ : si la température $T$ est multipliée par $4$, par combien est multipliée $v_{\\text{qm}}$ ?", en: "If $T$ quadruples, root-mean-square speed $v_{\\text{rms}}$ multiplies by?" }, answers: ["2"], hint: { fr: "$v_{\\text{qm}} \\propto \\sqrt{T}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Un gaz parfait diatomique à $300\\text{ K}$ a $C_{V,m} = \\frac{5}{2}R$ et $C_{P,m} = \\frac{7}{2}R$. Que vaut son indice adiabatique $\\gamma = C_{P,m}/C_{V,m}$ ?", en: "Diatomic ideal gas at $300\\text{ K}$: adiabatic index $\\gamma = C_{P,m}/C_{V,m}$?" }, answers: ["1.4", "7/5"], hint: { fr: "$7 / 5$.", en: "$1.4$." }, solution: { fr: "$1{,}4$.", en: "$1.4$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Système à 2 niveaux ($0, \\varepsilon$) avec $\\beta\\varepsilon = \\ln 9$. Que vaut $p_1$ ?", en: "Two-level system with $\\beta\\varepsilon = \\ln 9$: find $p_1$." }, answers: ["0.1", "1/10"], hint: { fr: "$(1/9)/(1 + 1/9) = 1/10$.", en: "$0.1$." }, solution: { fr: "$0{,}1$.", en: "$0.1$." } },
        { question: { fr: "Pour un gaz parfait monoatomique, que vaut $\\gamma = C_{P,m} / C_{V,m}$ (en fraction) ?", en: "Monoatomic ideal gas: $\\gamma = C_{P,m}/C_{V,m}$?" }, answers: ["5/3", "1.667"], hint: { fr: "$(5/2)/(3/2)$.", en: "$5/3$." }, solution: { fr: "$5/3$.", en: "$5/3$." } },
        { question: { fr: "Loi de Dulong-Petit avec $R = 8{,}3\\text{ J}\\cdot\\text{K}^{-1}\\cdot\\text{mol}^{-1}$ : valeur de $C_{V,m} = 3R$ (en $\\text{J}\\cdot\\text{K}^{-1}\\cdot\\text{mol}^{-1}$) ?", en: "Dulong-Petit $C_{V,m} = 3R$ with $R = 8.3$?" }, answers: ["24.9"], hint: { fr: "$3 \\times 8{,}3$.", en: "$24.9$." }, solution: { fr: "$24{,}9\\text{ J}\\cdot\\text{K}^{-1}\\cdot\\text{mol}^{-1}$.", en: "$24.9$." } },
        { question: { fr: "Si la température $T$ est divisée par $9$, par combien est divisée la vitesse quadratique moyenne $v_{\\text{qm}}$ ?", en: "If $T$ is divided by $9$, $v_{\\text{rms}}$ is divided by?" }, answers: ["3"], hint: { fr: "$\\sqrt{9} = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } },
        { question: { fr: "Système paramagnétique de spins $\\pm \\mu B$ : pour $Z = 2\\cosh(\\beta \\mu B)$, quelle est la limite de l'aimantation moyenne quand $T \\to +\\infty$ ?", en: "Paramagnetic spins $\\pm\\mu B$: limit of mean magnetization as $T \\to +\\infty$?" }, answers: ["0"], hint: { fr: "L'agitation thermique désoriente totalement les spins.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
      ]
    }
  },
  // =========================================================================
  // PRÉPA SPÉ — PC (5 chapitres complémentaires)
  // =========================================================================
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-optique-ond",
      title: {
        fr: "Optique ondulatoire : interférences, Michelson et réseaux",
        en: "Wave Optics: Interference, Michelson & Diffraction Gratings"
      },
      subtitle: {
        fr: "Cohérence temporelle et spatiale, Michelson (lame & coin d'air), formule des réseaux $\\sin\\theta - \\sin\\theta_0 = p\\lambda/a$",
        en: "Temporal/spatial coherence, Michelson modes & diffraction grating equation"
      },
      diagram: "michelson",
      sections: [
        {
          title: {
            fr: "1. Cohérence, interféromètre de Michelson et réseaux de diffraction",
            en: "1. Coherence, Michelson Interferometer & Diffraction Gratings"
          },
          content: {
            fr: "**1. Interférences et cohérence :**\nPour un doublet spectral $(\\lambda_1, \\lambda_2)$ proche de $\\lambda_m$ (écart $\\Delta\\lambda$), le brouillage des franges (contraste nul) survient pour $\\delta = \\left(k + \\frac{1}{2}\\right)\\frac{\\lambda_m^2}{\\Delta\\lambda}$ (première annulation à $\\delta_1 = \\frac{\\lambda_m^2}{2\\Delta\\lambda}$). Pour une source étendue (fente de largeur $b$ à distance $d$ des fentes d'Young), la cohérence spatiale s'annule dès que $\\frac{ab}{d} = \\lambda$.\n\n**2. Réseau de diffraction (pas $a = 1/N$, $N$ traits par unité de longueur) :**\nLes maxima principaux d'ordre $p \\in \\mathbb{Z}$ vérifient la **formule des réseaux** :\n$$\\sin\\theta - \\sin\\theta_0 = p\\frac{\\lambda}{a} = p N \\lambda.$$\n- Pouvoir de résolution d'un réseau éclairé sur $M$ traits à l'ordre $p$ : $\\mathcal{R} = \\frac{\\lambda}{\\Delta\\lambda_{\\min}} = |p| M$ (critère de Rayleigh).\n- En incidence normale ($\\theta_0 = 0$), l'ordre maximal observable vérifie $|p_{\\max}| = \\lfloor a/\\lambda \\rfloor$.",
            en: "**1. Coherence & Michelson:** For a spectral doublet separated by $\\Delta\\lambda$, fringe contrast vanishes first at $\\delta_1 = \\lambda_m^2/(2\\Delta\\lambda)$ (beat period $\\Delta\\delta = \\lambda_m^2/\\Delta\\lambda$).\n**2. Diffraction grating (period $a = 1/N$):** principal maxima of order $p \\in \\mathbb{Z}$ satisfy\n$$\\sin\\theta - \\sin\\theta_0 = p\\frac{\\lambda}{a} = p N \\lambda.$$\nResolving power for $M$ illuminated grooves at order $p$: $\\mathcal{R} = \\lambda / \\Delta\\lambda_{\\min} = |p| M$."
          },
          tip: {
            fr: "Un réseau dévie d'autant plus que $\\lambda$ est **grande** (le rouge est plus dévié que le violet), contrairement à un prisme !",
            en: "A diffraction grating deflects **longer** wavelengths more strongly (red bends more than violet), opposite to a glass prism!"
          },
          formula: "$$\\sin\\theta - \\sin\\theta_0 = p N \\lambda \\quad ; \\quad \\mathcal{R} = \\frac{\\lambda}{\\Delta\\lambda_{\\min}} = |p| M \\quad ; \\quad \\Delta\\delta_{\\text{batt}} = \\frac{\\lambda_m^2}{\\Delta\\lambda}$$",
          example: {
            problem: {
              fr: "Un réseau de $N = 500\\text{ traits}\\cdot\\text{mm}^{-1}$ est éclairé en incidence normale ($\\theta_0 = 0$) par une lumière $\\lambda = 500\\text{ nm}$. Calculer le pas $a$ (en $\\mu\\text{m}$), $\\sin\\theta_1$ à l'ordre $p = 1$ et l'ordre maximal observable $p_{\\max}$.",
              en: "A grating with $N = 500\\text{ lines/mm}$ is illuminated at normal incidence by $\\lambda = 500\\text{ nm}$. Find period $a$ ($\\mu\\text{m}$), $\\sin\\theta_1$ ($p=1$), and max order $p_{\\max}$."
            },
            steps: [
              {
                title: { fr: "Calculer le pas $a = 1/N$", en: "Compute grating period $a = 1/N$" },
                detail: { fr: "$a = \\frac{1\\text{ mm}}{500} = 2\\,\\mu\\text{m}$.", en: "$a = 1\\text{ mm}/500 = 2\\,\\mu\\text{m}$." }
              },
              {
                title: { fr: "Appliquer $\\sin\\theta_p = p\\lambda/a$", en: "Apply $\\sin\\theta_p = p\\lambda/a$" },
                detail: { fr: "À $p = 1$ : $\\sin\\theta_1 = \\frac{0{,}5}{2} = 0{,}25$. Condition $|\\sin\\theta_p| \\le 1 \\implies p \\le \\frac{2}{0{,}5} = 4$ (ou $p_{\\max} = 3$ si strictement $< 90^\\circ$, borne $a/\\lambda = 4$).", en: "At $p=1$: $\\sin\\theta_1 = 0.25$. Since $a/\\lambda = 4$, $p \\le 4$ ($p = 4$ at grazing $90^\\circ$)." }
              }
            ],
            conclusion: {
              fr: "$a = 2\\,\\mu\\text{m}$, $\\sin\\theta_1 = 0{,}25$ et $a/\\lambda = 4$.",
              en: "$a = 2\\,\\mu\\text{m}$, $\\sin\\theta_1 = 0.25$, and $a/\\lambda = 4$."
            }
          },
          exercises: [
            { question: { fr: "Pas $a$ (en $\\mu\\text{m}$) d'un réseau comportant $N = 250\\text{ traits}\\cdot\\text{mm}^{-1}$ ?", en: "Grating period $a$ ($\\mu\\text{m}$) for $N = 250\\text{ lines/mm}$?" }, answers: ["4"], hint: { fr: "$1000\\,\\mu\\text{m} / 250$.", en: "$4\\,\\mu\\text{m}$." }, solution: { fr: "$4\\,\\mu\\text{m}$.", en: "$4\\,\\mu\\text{m}$." } },
            { question: { fr: "Réseau de pas $a = 2\\,\\mu\\text{m}$ en incidence normale avec $\\lambda = 600\\text{ nm}$. Calculer $\\sin\\theta_1$ à l'ordre $p = 1$.", en: "Grating $a = 2\\,\\mu\\text{m}$, normal incidence, $\\lambda = 600\\text{ nm}$. Find $\\sin\\theta_1$ ($p=1$)." }, answers: ["0.3", "3/10"], hint: { fr: "$\\lambda / a = 0{,}6 / 2$.", en: "$0.3$." }, solution: { fr: "$0{,}3$.", en: "$0.3$." } },
            { question: { fr: "Réseau de pas $a = 1\\,\\mu\\text{m}$ éclairé en incidence normale par $\\lambda = 500\\text{ nm}$. Angle $\\theta_1$ (en degrés) à l'ordre $p = 1$ ?", en: "Grating $a=1\\,\\mu\\text{m}$, normal incidence, $\\lambda=500\\text{ nm}$: angle $\\theta_1$ (degrees) for $p=1$?" }, answers: ["30"], hint: { fr: "$\\sin\\theta_1 = 0{,}5 \\implies 30^\\circ$.", en: "$30^\\circ$." }, solution: { fr: "$30^\\circ$.", en: "$30^\\circ$." } },
            { question: { fr: "Pouvoir de résolution $\\mathcal{R} = |p| M$ d'un réseau éclairé sur $M = 2000$ traits à l'ordre $p = 2$ ?", en: "Resolving power $\\mathcal{R} = |p|M$ for $M = 2000$ grooves at order $p = 2$?" }, answers: ["4000"], hint: { fr: "$2 \\times 2000$.", en: "$4000$." }, solution: { fr: "$4000$.", en: "$4000$." } },
            { question: { fr: "Pour séparer le doublet du sodium ($\\lambda = 600\\text{ nm}$, $\\Delta\\lambda = 0{,}6\\text{ nm}$) à l'ordre $p = 1$, combien de traits $M$ au minimum faut-il éclairer ?", en: "Minimum illuminated grooves $M$ at $p=1$ to resolve $\\lambda=600\\text{ nm}, \\Delta\\lambda=0.6\\text{ nm}$?" }, answers: ["1000"], hint: { fr: "$M = \\lambda / (p \\Delta\\lambda) = 600 / 0{,}6$.", en: "$1000$." }, solution: { fr: "$1000$ traits.", en: "$1000$." } },
            { question: { fr: "Michelson éclairé par le doublet sodium ($\\lambda_m = 600\\text{ nm}$, $\\Delta\\lambda = 0{,}6\\text{ nm}$). Quelle est la période spatiale des battements $\\Delta e_{\\text{batt}} = \\frac{\\lambda_m^2}{2\\Delta\\lambda}$ (en $\\mu\\text{m}$) ?", en: "Michelson mirror shift between successive contrast zeroes $\\Delta e = \\lambda_m^2/(2\\Delta\\lambda)$ ($\\mu\\text{m}$) for $\\lambda_m=600\\text{ nm}, \\Delta\\lambda=0.6\\text{ nm}$?" }, answers: ["300"], hint: { fr: "$0{,}36 / (2 \\times 0{,}0006) = 300\\,\\mu\\text{m}$.", en: "$300\\,\\mu\\text{m}$." }, solution: { fr: "$300\\,\\mu\\text{m}$.", en: "$300\\,\\mu\\text{m}$." } },
            { question: { fr: "En incidence normale sur un réseau de pas $a = 2{,}2\\,\\mu\\text{m}$ avec $\\lambda = 500\\text{ nm}$, quel est l'ordre maximal entier $p_{\\max} = \\lfloor a/\\lambda \\rfloor$ ?", en: "Max integer order $p_{\\max} = \\lfloor a/\\lambda \\rfloor$ for $a=2.2\\,\\mu\\text{m}, \\lambda=500\\text{ nm}$?" }, answers: ["4"], hint: { fr: "$\\lfloor 2{,}2 / 0{,}5 \\rfloor = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "À l'ordre $p = 0$ d'un réseau en incidence normale, quelle est la déviation angulaire $\\theta_0$ (en degrés) pour toutes les longueurs d'onde ?", en: "Angular deviation (degrees) at order $p=0$ in normal incidence?" }, answers: ["0"], hint: { fr: "$\\sin\\theta = 0$ : l'ordre $0$ est achromatique.", en: "$0^\\circ$." }, solution: { fr: "$0^\\circ$.", en: "$0^\\circ$." } },
            { question: { fr: "Dans un Michelson en lame d'air ($e = 1\\text{ mm}$, $f' = 1\\text{ m}$), le rayon du $k$-ième anneau vérifie $r_k \\approx f'\\sqrt{k\\lambda/e}$. Si $e$ est multiplié par $4$, par combien est divisé $r_1$ ?", en: "In Michelson air-slab mode, if thickness $e$ quadruples, first ring radius $r_1$ is divided by?" }, answers: ["2"], hint: { fr: "$r_1 \\propto 1/\\sqrt{e}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Si on éclaire un réseau avec $N = 1000\\text{ traits}\\cdot\\text{mm}^{-1}$ en incidence $\\sin\\theta_0 = 0{,}2$ par $\\lambda = 500\\text{ nm}$, que vaut $\\sin\\theta_1$ à l'ordre $p = +1$ ?", en: "Grating $N=1000\\text{ mm}^{-1}$, $\\sin\\theta_0 = 0.2$, $\\lambda=500\\text{ nm}$: find $\\sin\\theta_1$ for $p=+1$." }, answers: ["0.7", "7/10"], hint: { fr: "$\\sin\\theta_0 + N\\lambda = 0{,}2 + 0{,}5$.", en: "$0.7$." }, solution: { fr: "$0{,}7$.", en: "$0.7$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Pas $a$ (en $\\mu\\text{m}$) d'un réseau à $500\\text{ traits}\\cdot\\text{mm}^{-1}$ ?", en: "Period $a$ ($\\mu\\text{m}$) of a $500\\text{ lines/mm}$ grating?" }, answers: ["2"], hint: { fr: "$1000 / 500$.", en: "$2$." }, solution: { fr: "$2\\,\\mu\\text{m}$.", en: "$2\\,\\mu\\text{m}$." } },
        { question: { fr: "Réseau $a = 2\\,\\mu\\text{m}$, incidence normale, $\\lambda = 500\\text{ nm}$. Calculer $\\sin\\theta_2$ à l'ordre $p = 2$.", en: "Grating $a=2\\,\\mu\\text{m}$, normal incidence, $\\lambda=500\\text{ nm}$: $\\sin\\theta_2$ for $p=2$?" }, answers: ["0.5", "1/2"], hint: { fr: "$2 \\times 0{,}5 / 2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Pouvoir de résolution $\\mathcal{R}$ pour $M = 1500$ traits à l'ordre $p = 2$ ?", en: "Resolving power for $M=1500$ grooves at $p=2$?" }, answers: ["3000"], hint: { fr: "$2 \\times 1500$.", en: "$3000$." }, solution: { fr: "$3000$.", en: "$3000$." } },
        { question: { fr: "Première annulation de contraste $\\delta_1 = \\lambda_m^2 / (2\\Delta\\lambda)$ (en $\\mu\\text{m}$) pour $\\lambda_m = 500\\text{ nm}$ et $\\Delta\\lambda = 0{,}5\\text{ nm}$ ?", en: "First contrast zero $\\delta_1$ ($\\mu\\text{m}$) for $\\lambda_m=500\\text{ nm}, \\Delta\\lambda=0.5\\text{ nm}$?" }, answers: ["250"], hint: { fr: "$0{,}25 / 0{,}001$.", en: "$250$." }, solution: { fr: "$250\\,\\mu\\text{m}$.", en: "$250\\,\\mu\\text{m}$." } },
        { question: { fr: "Un réseau dévie-t-il davantage le rouge (1) ou le violet (0) ?", en: "Does a diffraction grating deflect red (1) or violet (0) more?" }, answers: ["1"], hint: { fr: "$\\sin\\theta \\propto \\lambda$ et $\\lambda_{\\text{rouge}} > \\lambda_{\\text{violet}}$.", en: "$1$ (red)." }, solution: { fr: "$1$ (rouge).", en: "$1$ (red)." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-maxwell-em",
      title: {
        fr: "Électromagnétisme : Gauss, Ampère, Maxwell et rayonnement dipolaire",
        en: "Electromagnetism: Gauss, Ampère, Maxwell & Dipole Radiation"
      },
      subtitle: {
        fr: "Les 4 équations de Maxwell, vecteur de Poynting $\\vec{\\Pi} = \\frac{\\vec{E}\\wedge\\vec{B}}{\\mu_0}$, potentiels retardés et dipôle",
        en: "Maxwell's equations, Poynting theorem, electromagnetic energy & dipole radiation"
      },
      diagram: "gauss",
      sections: [
        {
          title: {
            fr: "1. Équations de Maxwell, bilan de Poynting et rayonnement dipolaire",
            en: "1. Maxwell's Equations, Poynting's Theorem & Dipole Radiation"
          },
          content: {
            fr: "**Les 4 équations de Maxwell (forme locale dans le vide) :**\n$$\\operatorname{div}\\vec{E} = \\frac{\\rho}{\\varepsilon_0} \\; (\\text{MG}), \\quad \\operatorname{div}\\vec{B} = 0 \\; (\\text{M}\\Phi), \\quad \\overrightarrow{\\operatorname{rot}}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t} \\; (\\text{MF}), \\quad \\overrightarrow{\\operatorname{rot}}\\,\\vec{B} = \\mu_0\\vec{j} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t} \\; (\\text{MA}).$$\nLe terme $\\vec{j}_D = \\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}$ est le **courant de déplacement**, indispensable pour garantir la conservation de la charge ($\\operatorname{div}\\vec{j} + \\frac{\\partial\\rho}{\\partial t} = 0$) et l'existence des ondes électromagnétiques ($c = 1/\\sqrt{\\varepsilon_0\\mu_0}$).\n\n**Théorème de Poynting (bilan d'énergie électromagnétique) :**\n$$\\frac{\\partial u_{em}}{\\partial t} + \\operatorname{div}\\vec{\\Pi} = -\\vec{j}\\cdot\\vec{E} \\quad \\text{avec} \\quad u_{em} = \\frac{\\varepsilon_0 E^2}{2} + \\frac{B^2}{2\\mu_0} \\quad \\text{et} \\quad \\vec{\\Pi} = \\frac{\\vec{E}\\wedge\\vec{B}}{\\mu_0}.$$\nPour une OPPM dans le vide : $B = E/c$, $u_e = u_m$, $\\langle\\Pi\\rangle = \\frac{E_0^2}{2\\mu_0 c} = \\langle u_{em}\\rangle c$, et pression de radiation $P_{\\text{rad}} = \\langle\\Pi\\rangle/c$ (absorption) ou $2\\langle\\Pi\\rangle/c$ (réflexion totale).\n\n**Rayonnement dipolaire :** un dipôle oscillant $\\vec{p}(t) = p_0\\cos(\\omega t)\\vec{u}_z$ rayonne une puissance moyenne $\\langle\\mathcal{P}\\rangle = \\frac{\\mu_0 p_0^2\\omega^4}{12\\pi c}$ avec un diagramme en $\\sin^2\\theta$.",
            en: "**Maxwell's equations in vacuum:**\n$$\\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}, \\quad \\nabla\\cdot\\vec{B} = 0, \\quad \\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}, \\quad \\nabla\\times\\vec{B} = \\mu_0\\vec{j} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}.$$\n**Poynting's theorem:** $\\frac{\\partial u_{em}}{\\partial t} + \\nabla\\cdot\\vec{\\Pi} = -\\vec{j}\\cdot\\vec{E}$ where $u_{em} = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{B^2}{2\\mu_0}$ and $\\vec{\\Pi} = \\frac{\\vec{E}\\times\\vec{B}}{\\mu_0}$.\nFor a vacuum plane wave: $B = E/c$, $u_e = u_m$, radiation pressure $P_{\\text{rad}} = \\langle\\Pi\\rangle/c$ (absorbed) or $2\\langle\\Pi\\rangle/c$ (reflected)."
          },
          tip: {
            fr: "Retiens l'impédance caractéristique du vide $Z_0 = \\mu_0 c = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\,\\Omega \\approx 120\\pi\\,\\Omega$ : elle relie immédiatement $\\langle\\Pi\\rangle = \\frac{E_0^2}{2 Z_0}$ !",
            en: "Remember the impedance of free space $Z_0 = \\mu_0 c \\approx 377\\,\\Omega$: it gives $\\langle\\Pi\\rangle = E_0^2/(2 Z_0)$ immediately!"
          },
          formula: "$$\\frac{\\partial u_{em}}{\\partial t} + \\operatorname{div}\\vec{\\Pi} = -\\vec{j}\\cdot\\vec{E} \\quad ; \\quad \\vec{\\Pi} = \\frac{\\vec{E}\\wedge\\vec{B}}{\\mu_0} \\quad ; \\quad \\langle\\Pi\\rangle_{\\text{OPPM}} = \\frac{E_0^2}{2\\mu_0 c}$$",
          example: {
            problem: {
              fr: "Une onde plane progressive monochromatique dans le vide a une amplitude électrique $E_0 = 60\\text{ V}\\cdot\\text{m}^{-1}$. Avec $c = 3\\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$ et $Z_0 = \\mu_0 c \\approx 375\\,\\Omega$, calculer l'amplitude magnétique $B_0$ (en $\\text{nT}$) et l'éclairement moyen $\\langle\\Pi\\rangle$ (en $\\text{W}\\cdot\\text{m}^{-2}$).",
              en: "A plane EM wave in vacuum has $E_0 = 60\\text{ V/m}$. With $c = 3\\times 10^8\\text{ m/s}$ and $Z_0 = 375\\,\\Omega$, find $B_0$ (nT) and average irradiance $\\langle\\Pi\\rangle$ ($\\text{W/m}^2$)."
            },
            steps: [
              {
                title: { fr: "Calculer $B_0 = E_0 / c$", en: "Compute $B_0 = E_0/c$" },
                detail: { fr: "$B_0 = \\frac{60}{3\\times 10^8} = 2\\times 10^{-7}\\text{ T} = 200\\text{ nT}$.", en: "$B_0 = 2\\times 10^{-7}\\text{ T} = 200\\text{ nT}$." }
              },
              {
                title: { fr: "Calculer $\\langle\\Pi\\rangle = E_0^2 / (2 Z_0)$", en: "Compute $\\langle\\Pi\\rangle = E_0^2/(2Z_0)$" },
                detail: { fr: "$\\langle\\Pi\\rangle = \\frac{3600}{2 \\times 375} = \\frac{3600}{750} = 4{,}8\\text{ W}\\cdot\\text{m}^{-2}$.", en: "$\\langle\\Pi\\rangle = 3600/750 = 4.8\\text{ W/m}^2$." }
              }
            ],
            conclusion: {
              fr: "$B_0 = 200\\text{ nT}$ et $\\langle\\Pi\\rangle = 4{,}8\\text{ W}\\cdot\\text{m}^{-2}$.",
              en: "$B_0 = 200\\text{ nT}$ and $\\langle\\Pi\\rangle = 4.8\\text{ W/m}^2$."
            }
          },
          exercises: [
            { question: { fr: "Pour une OPPM dans le vide de champ $E_0 = 300\\text{ V}\\cdot\\text{m}^{-1}$ ($c = 3\\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$), calculer $B_0$ (en $\\mu\\text{T}$).", en: "Vacuum plane wave with $E_0 = 300\\text{ V/m}$: find $B_0$ ($\\mu\\text{T}$)." }, answers: ["1"], hint: { fr: "$300 / (3\\times 10^8) = 10^{-6}\\text{ T}$.", en: "$1\\,\\mu\\text{T}$." }, solution: { fr: "$1\\,\\mu\\text{T}$.", en: "$1\\,\\mu\\text{T}$." } },
            { question: { fr: "Dans une OPPM dans le vide, que vaut le rapport $u_e / u_m$ entre densité d'énergie électrique et magnétique ?", en: "In a vacuum plane EM wave, ratio $u_e / u_m$ of electric to magnetic energy density?" }, answers: ["1"], hint: { fr: "Équipartition : $u_e = u_m$.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Si on prend $Z_0 = 375\\,\\Omega$, calculer $\\langle\\Pi\\rangle = E_0^2/(2Z_0)$ (en $\\text{W}\\cdot\\text{m}^{-2}$) pour $E_0 = 30\\text{ V}\\cdot\\text{m}^{-1}$.", en: "With $Z_0 = 375\\,\\Omega$, find $\\langle\\Pi\\rangle$ ($\\text{W/m}^2$) for $E_0 = 30\\text{ V/m}$." }, answers: ["1.2", "6/5"], hint: { fr: "$900 / 750$.", en: "$1.2$." }, solution: { fr: "$1{,}2\\text{ W}\\cdot\\text{m}^{-2}$.", en: "$1.2\\text{ W/m}^2$." } },
            { question: { fr: "Un faisceau laser d'intensité $\\langle\\Pi\\rangle = 600\\text{ W}\\cdot\\text{m}^{-2}$ est totalement réfléchi par un miroir ($c = 3\\times 10^8$). Calculer la pression de radiation $P_{\\text{rad}} = 2\\langle\\Pi\\rangle/c$ (en $\\mu\\text{Pa}$).", en: "Laser beam ($\\langle\\Pi\\rangle = 600\\text{ W/m}^2$) totally reflected by a mirror: radiation pressure ($\\mu\\text{Pa}$)?" }, answers: ["4"], hint: { fr: "$1200 / (3\\times 10^8) = 4\\times 10^{-6}\\text{ Pa}$.", en: "$4\\,\\mu\\text{Pa}$." }, solution: { fr: "$4\\,\\mu\\text{Pa}$.", en: "$4\\,\\mu\\text{Pa}$." } },
            { question: { fr: "Dans un condensateur plan à vide parcouru par un courant $I(t) = 2\\text{ A}$, que vaut le flux du courant de déplacement $I_D = \\iint \\vec{j}_D \\cdot d\\vec{S}$ (en $\\text{A}$) entre les armatures ?", en: "In a vacuum capacitor carrying $I = 2\\text{ A}$, what is the displacement current $I_D$ (A) between the plates?" }, answers: ["2"], hint: { fr: "$I_D = I$ par conservation du courant total.", en: "$2\\text{ A}$." }, solution: { fr: "$2\\text{ A}$.", en: "$2\\text{ A}$." } },
            { question: { fr: "Si $\\vec{E} = E_0 \\cos(\\omega t - k z)\\,\\vec{u}_x$, quelle est la direction de $\\vec{B}$ : $+\\vec{u}_y$ (1) ou $-\\vec{u}_y$ (0) ?", en: "If $\\vec{E} = E_0\\cos(\\omega t - kz)\\vec{u}_x$, is $\\vec{B}$ along $+\\vec{u}_y$ (1) or $-\\vec{u}_y$ (0)?" }, answers: ["1"], hint: { fr: "$\\vec{B} = (\\vec{u}_z \\wedge \\vec{E})/c$ et $\\vec{u}_z \\wedge \\vec{u}_x = +\\vec{u}_y$.", en: "$1$ ($+\\vec{u}_y$)." }, solution: { fr: "$1$ ($+\\vec{u}_y$).", en: "$1$." } },
            { question: { fr: "Puissance volumique dissipée par effet Joule $\\vec{j}\\cdot\\vec{E} = \\gamma E^2$ (en $\\text{W}\\cdot\\text{m}^{-3}$) pour $\\gamma = 5\\text{ S}\\cdot\\text{m}^{-1}$ et $E = 2\\text{ V}\\cdot\\text{m}^{-1}$ ?", en: "Joule power density $\\gamma E^2$ ($\\text{W/m}^3$) for $\\gamma=5\\text{ S/m}, E=2\\text{ V/m}$?" }, answers: ["20"], hint: { fr: "$5 \\times 4$.", en: "$20$." }, solution: { fr: "$20\\text{ W}\\cdot\\text{m}^{-3}$.", en: "$20$." } },
            { question: { fr: "Un dipôle rayonne $10\\text{ W}$ à la fréquence $f$. Si on double $f$ à moment dipolaire $p_0$ constant, quelle est la nouvelle puissance rayonnée (en $\\text{W}$) ?", en: "A dipole radiates $10\\text{ W}$ at frequency $f$. If $f$ doubles at fixed $p_0$, new power (W)?" }, answers: ["160"], hint: { fr: "$10 \\times 2^4 = 160$.", en: "$160$." }, solution: { fr: "$160\\text{ W}$.", en: "$160\\text{ W}$." } },
            { question: { fr: "Un condensateur plan porte $\\pm\\sigma$. Si on double $\\sigma$, par combien est multipliée la densité d'énergie électrostatique $u_e = \\frac{1}{2}\\varepsilon_0 E^2$ ?", en: "Doubling surface charge $\\sigma$ multiplies electrostatic energy density $u_e$ by?" }, answers: ["4"], hint: { fr: "$u_e \\propto E^2 \\propto \\sigma^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Dans un fil conducteur de résistance $R = 5\\,\\Omega$ parcouru par $I = 2\\text{ A}$, le flux rentrant du vecteur de Poynting sur la surface latérale vaut $R I^2$ (en $\\text{W}$). Calculer sa valeur.", en: "Inward Poynting flux into a wire ($R=5\\,\\Omega, I=2\\text{ A}$) equals $RI^2$ (W). Value?" }, answers: ["20"], hint: { fr: "$5 \\times 4 = 20\\text{ W}$.", en: "$20$." }, solution: { fr: "$20\\text{ W}$.", en: "$20\\text{ W}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "OPPM dans le vide avec $B_0 = 500\\text{ nT}$ ($c = 3\\times 10^8$). Calculer $E_0 = c B_0$ (en $\\text{V}\\cdot\\text{m}^{-1}$).", en: "Vacuum plane wave with $B_0 = 500\\text{ nT}$: find $E_0$ (V/m)." }, answers: ["150"], hint: { fr: "$3\\times 10^8 \\times 5\\times 10^{-7}$.", en: "$150$." }, solution: { fr: "$150\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$150\\text{ V/m}$." } },
        { question: { fr: "Pression de radiation sur un corps noir absorbant ($P = \\langle\\Pi\\rangle/c$, en $\\mu\\text{Pa}$) pour $\\langle\\Pi\\rangle = 900\\text{ W}\\cdot\\text{m}^{-2}$ ?", en: "Radiation pressure on blackbody absorber ($\\mu\\text{Pa}$) for $\\langle\\Pi\\rangle = 900\\text{ W/m}^2$?" }, answers: ["3"], hint: { fr: "$900 / (3\\times 10^8) = 3\\times 10^{-6}\\text{ Pa}$.", en: "$3$." }, solution: { fr: "$3\\,\\mu\\text{Pa}$.", en: "$3\\,\\mu\\text{Pa}$." } },
        { question: { fr: "Que vaut $\\operatorname{div}(\\overrightarrow{\\operatorname{rot}}\\,\\vec{B})$ pour tout champ $\\vec{B}$ régulier ?", en: "Value of $\\nabla\\cdot(\\nabla\\times\\vec{B})$ for any smooth field $\\vec{B}$?" }, answers: ["0"], hint: { fr: "Identité vectorielle fondamentale.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
        { question: { fr: "Si on triple l'amplitude $E_0$ d'une OPPM, par combien est multipliée la norme moyenne $\\langle\\Pi\\rangle$ ?", en: "Tripling $E_0$ multiplies average Poynting flux $\\langle\\Pi\\rangle$ by?" }, answers: ["9"], hint: { fr: "$\\langle\\Pi\\rangle \\propto E_0^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
        { question: { fr: "Dans un solénoïde où $B = 2\\text{ T}$ est doublé à $4\\text{ T}$, par combien est multipliée l'énergie magnétique volumique $u_m = B^2/(2\\mu_0)$ ?", en: "Doubling $B$ multiplies magnetic energy density $u_m$ by?" }, answers: ["4"], hint: { fr: "$u_m \\propto B^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-transferts-thermo",
      title: {
        fr: "Transferts thermiques (Fourier, convection, rayonnement) et machines",
        en: "Heat Transfer (Fourier, Convection, Radiation) & Thermal Machines"
      },
      subtitle: {
        fr: "Équation de la chaleur, loi de Newton $h$, Stefan-Boltzmann $\\sigma T^4$, résistances thermiques et Carnot",
        en: "Heat equation, Newton's cooling law, Stefan-Boltzmann radiation & Carnot cycles"
      },
      diagram: "fourier",
      sections: [
        {
          title: {
            fr: "1. Conduction, convection, rayonnement thermique et machines",
            en: "1. Conduction, Convection, Thermal Radiation & Heat Engines"
          },
          content: {
            fr: "**Les 3 modes de transfert thermique :**\n1. **Conduction (loi de Fourier) :** $\\vec{j}_{th} = -\\lambda\\vec{\\nabla} T$. Sans source interne, le bilan local donne l'**équation de la chaleur** :\n$$\\frac{\\partial T}{\\partial t} = D\\,\\Delta T \\quad \\text{avec} \\quad D = \\frac{\\lambda}{\\rho c} \\; (\\text{diffusivité thermique, temps caractéristique } \\tau \\sim \\frac{L^2}{D}).$$\nEn régime permanent 1D : $\\Phi = \\frac{T_1 - T_2}{R_{th}}$ avec $R_{\\text{cond}} = \\frac{e}{\\lambda S}$.\n2. **Convection (loi de Newton) :** $\\Phi = h S (T_{\\text{paroi}} - T_{\\text{fluide}})$, soit $R_{\\text{conv}} = \\frac{1}{h S}$.\n3. **Rayonnement (loi de Stefan-Boltzmann) :** un corps noir à $T$ rayonne une émittance $M = \\sigma T^4$ ($\\sigma \\approx 5{,}67\\times 10^{-8}\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$) et un pic spectral $\\lambda_{\\max} T = 2{,}9\\times 10^{-3}\\text{ m}\\cdot\\text{K}$ (Wien).\n\n**Machines thermiques dithermes :**\n- **Moteur :** $\\eta \\le 1 - \\frac{T_F}{T_C}$ · **Réfrigérateur :** $e_f = \\frac{Q_F}{W} \\le \\frac{T_F}{T_C - T_F}$ · **Pompe à chaleur :** $\\text{COP} = \\frac{-Q_C}{W} \\le \\frac{T_C}{T_C - T_F}$.",
            en: "**Three heat-transfer modes:**\n1. **Conduction (Fourier):** $\\vec{j}_{th} = -\\lambda\\nabla T$, heat equation $\\partial_t T = D\\Delta T$ with $D = \\lambda/(\\rho c)$ and diffusion time $\\tau \\sim L^2/D$; slab thermal resistance $R_{\\text{cond}} = e/(\\lambda S)$.\n2. **Convection (Newton):** $\\Phi = h S (T_w - T_f)$, $R_{\\text{conv}} = 1/(hS)$.\n3. **Radiation (Stefan-Boltzmann & Wien):** $M = \\sigma T^4$, $\\lambda_{\\max} T \\approx 2.9\\times 10^{-3}\\text{ m}\\cdot\\text{K}$.\n**Thermal machines:** Engine $\\eta \\le 1 - T_F/T_C$; Fridge $e_f \\le T_F/(T_C - T_F)$; Heat pump $\\text{COP} \\le T_C/(T_C - T_F)$."
          },
          tip: {
            fr: "Retiens toujours $\\text{COP}_{\\text{PAC}} = e_{f,\\text{frigo}} + 1$ (par le 1er principe $-Q_C = Q_F + W$) et que la diffusion thermique obéit à $L \\sim \\sqrt{D\\,t}$ !",
            en: "Always remember $\\text{COP}_{\\text{HP}} = e_{f,\\text{fridge}} + 1$ and diffusive scaling $L \\sim \\sqrt{D\\,t}$!"
          },
          formula: "$$\\frac{\\partial T}{\\partial t} = D\\,\\Delta T \\quad ; \\quad R_{\\text{cond}} = \\frac{e}{\\lambda S} \\quad ; \\quad R_{\\text{conv}} = \\frac{1}{h S} \\quad ; \\quad M = \\sigma T^4$$",
          example: {
            problem: {
              fr: "Un mur d'épaisseur $e = 0{,}2\\text{ m}$, de surface $S = 10\\text{ m}^2$ et de conductivité $\\lambda = 0{,}5\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$ sépare deux pièces à $20^\\circ\\text{C}$ et $0^\\circ\\text{C}$ (convection négligée). Calculer $R_{th}$ et le flux thermique $\\Phi$.",
              en: "A wall ($e = 0.2\\text{ m}, S = 10\\text{ m}^2, \\lambda = 0.5\\text{ W/(m}\\cdot\\text{K)}$) separates $20^\\circ\\text{C}$ and $0^\\circ\\text{C}$. Compute $R_{th}$ and heat flux $\\Phi$."
            },
            steps: [
              {
                title: { fr: "Calculer la résistance thermique $R_{th} = e / (\\lambda S)$", en: "Compute thermal resistance $R_{th}$" },
                detail: { fr: "$R_{th} = \\frac{0{,}2}{0{,}5 \\times 10} = 0{,}04\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$R_{th} = 0.2 / 5 = 0.04\\text{ K/W}$." }
              },
              {
                title: { fr: "Calculer le flux $\\Phi = \\Delta T / R_{th}$", en: "Compute heat flux $\\Phi$" },
                detail: { fr: "$\\Phi = \\frac{20 - 0}{0{,}04} = 500\\text{ W}$.", en: "$\\Phi = 20 / 0.04 = 500\\text{ W}$." }
              }
            ],
            conclusion: {
              fr: "$R_{th} = 0{,}04\\text{ K}\\cdot\\text{W}^{-1}$ et $\\Phi = 500\\text{ W}$.",
              en: "$R_{th} = 0.04\\text{ K/W}$ and $\\Phi = 500\\text{ W}$."
            }
          },
          exercises: [
            { question: { fr: "Résistance thermique conductive $R_{\\text{cond}} = e/(\\lambda S)$ (en $\\text{K}\\cdot\\text{W}^{-1}$) pour $e = 0{,}1\\text{ m}$, $\\lambda = 2\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$ et $S = 0{,}5\\text{ m}^2$ ?", en: "Thermal resistance $e/(\\lambda S)$ (K/W) for $e=0.1, \\lambda=2, S=0.5$?" }, answers: ["0.1", "1/10"], hint: { fr: "$0{,}1 / (2 \\times 0{,}5)$.", en: "$0.1$." }, solution: { fr: "$0{,}1\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.1$." } },
            { question: { fr: "Résistance convective $R_{\\text{conv}} = 1/(hS)$ (en $\\text{K}\\cdot\\text{W}^{-1}$) pour $h = 10\\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-1}$ et $S = 2\\text{ m}^2$ ?", en: "Convective resistance $1/(hS)$ (K/W) for $h=10, S=2$?" }, answers: ["0.05", "1/20"], hint: { fr: "$1 / 20$.", en: "$0.05$." }, solution: { fr: "$0{,}05\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.05$." } },
            { question: { fr: "Deux murs en série de résistances $R_1 = 0{,}2$ et $R_2 = 0{,}3\\text{ K}\\cdot\\text{W}^{-1}$ avec $\\Delta T = 25\\text{ K}$. Calculer le flux thermique $\\Phi$ (en $\\text{W}$).", en: "Two walls in series ($R_1=0.2, R_2=0.3\\text{ K/W}$) with $\\Delta T = 25\\text{ K}$. Find flux $\\Phi$ (W)." }, answers: ["50"], hint: { fr: "$R_{\\text{eq}} = 0{,}5$ et $\\Phi = 25 / 0{,}5$.", en: "$50\\text{ W}$." }, solution: { fr: "$50\\text{ W}$.", en: "$50\\text{ W}$." } },
            { question: { fr: "Temps caractéristique de diffusion thermique $\\tau = L^2/D$ : si on triple l'épaisseur $L$ d'une plaque, par combien est multiplié $\\tau$ ?", en: "Thermal diffusion time $\\tau = L^2/D$: tripling thickness $L$ multiplies $\\tau$ by?" }, answers: ["9"], hint: { fr: "$\\tau \\propto L^2$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Loi de Stefan-Boltzmann $M = \\sigma T^4$ : si la température absolue $T$ d'un corps noir double, par combien est multipliée sa puissance rayonnée ?", en: "Stefan-Boltzmann law: doubling absolute $T$ multiplies radiated power by?" }, answers: ["16"], hint: { fr: "$2^4 = 16$.", en: "$16$." }, solution: { fr: "$16$.", en: "$16$." } },
            { question: { fr: "Loi de Wien $\\lambda_{\\max} T \\approx 2{,}9\\times 10^{-3}\\text{ m}\\cdot\\text{K}$ : pour une étoile à $T = 5800\\text{ K}$, calculer $\\lambda_{\\max}$ (en $\\text{nm}$).", en: "Wien's law ($\\lambda_{\\max} T = 2.9\\times 10^{-3}\\text{ m}\\cdot\\text{K}$): find $\\lambda_{\\max}$ (nm) for $T = 5800\\text{ K}$." }, answers: ["500"], hint: { fr: "$2{,}9\\times 10^{-3} / 5800 = 5\\times 10^{-7}\\text{ m}$.", en: "$500\\text{ nm}$." }, solution: { fr: "$500\\text{ nm}$.", en: "$500\\text{ nm}$." } },
            { question: { fr: "Rendement de Carnot $\\eta_C = 1 - T_F/T_C$ d'un moteur entre $T_F = 300\\text{ K}$ et $T_C = 600\\text{ K}$ ?", en: "Carnot efficiency between $T_F = 300\\text{ K}$ and $T_C = 600\\text{ K}$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1 - 300/600$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Efficacité maximale (Carnot) d'un réfrigérateur $e_{f,C} = \\frac{T_F}{T_C - T_F}$ entre $T_F = 250\\text{ K}$ et $T_C = 300\\text{ K}$ ?", en: "Carnot refrigerator COP $T_F/(T_C - T_F)$ between $250\\text{ K}$ and $300\\text{ K}$?" }, answers: ["5"], hint: { fr: "$250 / 50$.", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
            { question: { fr: "Pour la même machine utilisée en pompe à chaleur ($T_F = 250\\text{ K}, T_C = 300\\text{ K}$), que vaut le $\\text{COP}_{\\text{PAC},C} = \\frac{T_C}{T_C - T_F}$ ?", en: "Carnot heat pump COP $T_C/(T_C - T_F)$ between $250\\text{ K}$ and $300\\text{ K}$?" }, answers: ["6"], hint: { fr: "$300 / 50 = e_{f,C} + 1$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Profondeur de pénétration thermique $\\delta = \\sqrt{2D/\\omega}$ dans le sol : entre cycle journalier et cycle annuel ($T_{\\text{an}} \\approx 365\\,T_{\\text{jour}}$), $\\delta$ varie comme $\\sqrt{T}$. Si $T$ est multipliée par $100$, par combien est multipliée $\\delta$ ?", en: "Thermal skin depth $\\delta = \\sqrt{2D/\\omega}$: if period $T$ increases $100\\times$, $\\delta$ multiplies by?" }, answers: ["10"], hint: { fr: "$\\delta \\propto \\sqrt{T}$ et $\\sqrt{100} = 10$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Flux thermique $\\Phi$ (en $\\text{W}$) à travers $R_{th} = 0{,}25\\text{ K}\\cdot\\text{W}^{-1}$ pour $\\Delta T = 20\\text{ K}$ ?", en: "Heat flux $\\Phi$ (W) for $R_{th}=0.25\\text{ K/W}, \\Delta T=20\\text{ K}$?" }, answers: ["80"], hint: { fr: "$20 / 0{,}25$.", en: "$80$." }, solution: { fr: "$80\\text{ W}$.", en: "$80\\text{ W}$." } },
        { question: { fr: "Deux murs en parallèle de résistance $R = 0{,}4\\text{ K}\\cdot\\text{W}^{-1}$ chacun : résistance équivalente $R_{\\text{eq}}$ ?", en: "Two identical parallel walls ($R=0.4\\text{ K/W}$ each): equivalent $R_{\\text{eq}}$?" }, answers: ["0.2", "1/5"], hint: { fr: "$R / 2$.", en: "$0.2$." }, solution: { fr: "$0{,}2\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.2$." } },
        { question: { fr: "Rendement de Carnot entre $T_F = 300\\text{ K}$ et $T_C = 750\\text{ K}$ ?", en: "Carnot efficiency between $300\\text{ K}$ and $750\\text{ K}$?" }, answers: ["0.6", "3/5"], hint: { fr: "$1 - 300/750 = 1 - 0{,}4$.", en: "$0.6$." }, solution: { fr: "$0{,}6$.", en: "$0.6$." } },
        { question: { fr: "Si la température $T$ d'un corps noir est multipliée par $3$, par combien est multipliée sa puissance rayonnée $M = \\sigma T^4$ ?", en: "Tripling $T$ multiplies blackbody power $\\sigma T^4$ by?" }, answers: ["81"], hint: { fr: "$3^4 = 81$.", en: "$81$." }, solution: { fr: "$81$.", en: "$81$." } },
        { question: { fr: "Une pompe à chaleur a un $\\text{COP} = 4$ et consomme $W = 500\\text{ W}$ électriques. Quelle puissance thermique $-Q_C$ (en $\\text{W}$) fournit-elle à la maison ?", en: "Heat pump with $\\text{COP}=4$ draws $500\\text{ W}$ electrical power. Heating power delivered (W)?" }, answers: ["2000"], hint: { fr: "$4 \\times 500$.", en: "$2000$." }, solution: { fr: "$2000\\text{ W}$.", en: "$2000\\text{ W}$." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-quantique",
      title: {
        fr: "Mécanique quantique : Schrödinger, puits, effet tunnel et orbitales",
        en: "Quantum Mechanics: Schrödinger Equation, Wells, Tunneling & Orbitals"
      },
      subtitle: {
        fr: "Équation de Schrödinger stationnaire, puits infini $E_n = \\frac{n^2 h^2}{8mL^2}$, barrière tunnel et nombres quantiques",
        en: "Stationary Schrödinger equation, infinite well, quantum tunneling & atomic orbitals"
      },
      diagram: "tunnel",
      sections: [
        {
          title: {
            fr: "1. Équation de Schrödinger, confinement, effet tunnel et orbitales",
            en: "1. Schrödinger Equation, Confinement, Tunneling & Atomic Orbitals"
          },
          content: {
            fr: "**1. Équation de Schrödinger 1D indépendante du temps :**\n$$-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + V(x)\\psi(x) = E\\,\\psi(x), \\qquad \\int_{-\\infty}^{+\\infty} |\\psi(x)|^2\\,dx = 1 \\; \\text{(probabilité de présence)}.$$\n- **Puits de potentiel infini** de largeur $L$ : $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$ et énergies quantifiées :\n$$E_n = \\frac{n^2 h^2}{8 m L^2} = n^2 E_1 \\quad (n \\in \\mathbb{N}^*).$$\n- **Effet tunnel ($E < V_0$ sur une barrière de largeur $L$) :** dans la zone classiquement interdite, $\\psi(x) \\propto e^{-\\kappa x}$ avec $\\kappa = \\frac{\\sqrt{2m(V_0 - E)}}{\\hbar}$, et le coefficient de transmission en barrière épaisse vaut $T \\propto e^{-2\\kappa L}$ (microscope STM, radioactivité $\\alpha$).\n\n**2. Orbitales atomiques et nombres quantiques ($n, \\ell, m_\\ell, m_s$) :**\n- $n \\ge 1$, $0 \\le \\ell \\le n-1$ ($s, p, d, f$), $-\\ell \\le m_\\ell \\le +\\ell$, $m_s = \\pm \\frac{1}{2}$.\n- **Principe d'exclusion de Pauli :** une couche $n$ contient $n^2$ orbitales et au plus **$2n^2$ électrons**. Pour l'hydrogène : $E_n = -\\frac{13{,}6\\text{ eV}}{n^2}$.",
            en: "**1. Time-independent 1D Schrödinger equation:** $-\\frac{\\hbar^2}{2m}\\psi'' + V\\psi = E\\psi$ with $\\int |\\psi|^2 dx = 1$.\n- **Infinite square well (width $L$):** $E_n = n^2 \\frac{h^2}{8mL^2} = n^2 E_1$ ($n \\ge 1$).\n- **Quantum tunneling ($E < V_0$, width $L$):** evanescent decay $\\kappa = \\sqrt{2m(V_0-E)}/\\hbar$ and thick-barrier transmission $T \\propto e^{-2\\kappa L}$.\n**2. Atomic orbitals:** $n \\ge 1$, $0 \\le \\ell \\le n-1$, $-\\ell \\le m_\\ell \\le \\ell$, $m_s = \\pm 1/2$; max $2n^2$ electrons per shell $n$; hydrogen levels $E_n = -13.6/n^2\\text{ eV}$."
          },
          tip: {
            fr: "Dans un puits infini, l'état fondamental $E_1 > 0$ est strictement non nul (énergie de point zéro), conséquence directe de l'inégalité de Heisenberg $\\Delta x \\cdot \\Delta p \\ge \\hbar/2$ !",
            en: "In an infinite well, the ground-state energy $E_1 > 0$ is strictly nonzero (zero-point energy), a direct consequence of Heisenberg's uncertainty principle!"
          },
          formula: "$$-\\frac{\\hbar^2}{2m}\\psi'' + V\\psi = E\\psi \\quad ; \\quad E_n^{\\text{puits}} = n^2\\frac{h^2}{8mL^2} \\quad ; \\quad T \\propto e^{-2\\kappa L}, \\; \\kappa = \\frac{\\sqrt{2m(V_0-E)}}{\\hbar}$$",
          example: {
            problem: {
              fr: "Un électron confiné dans un puits infini de largeur $L$ a pour énergie fondamentale $E_1 = 2\\text{ eV}$. Calculer l'énergie $E_3$ du niveau $n = 3$ et l'énergie du photon émis lors de la transition $3 \\to 1$.",
              en: "An electron in an infinite well has ground-state energy $E_1 = 2\\text{ eV}$. Find $E_3$ and the photon energy emitted during the $3 \\to 1$ transition."
            },
            steps: [
              {
                title: { fr: "Utiliser $E_n = n^2 E_1$", en: "Use $E_n = n^2 E_1$" },
                detail: { fr: "$E_3 = 3^2 E_1 = 9 \\times 2 = 18\\text{ eV}$.", en: "$E_3 = 9 \\times 2 = 18\\text{ eV}$." }
              },
              {
                title: { fr: "Calculer l'énergie du photon émis", en: "Compute emitted photon energy" },
                detail: { fr: "$h\\nu = E_3 - E_1 = 18 - 2 = 16\\text{ eV}$.", en: "$h\\nu = 18 - 2 = 16\\text{ eV}$." }
              }
            ],
            conclusion: {
              fr: "$E_3 = 18\\text{ eV}$ et le photon émis a pour énergie $16\\text{ eV}$.",
              en: "$E_3 = 18\\text{ eV}$ and the emitted photon energy is $16\\text{ eV}$."
            }
          },
          exercises: [
            { question: { fr: "Puits infini : si $E_1 = 3\\text{ eV}$, que vaut $E_2$ (en $\\text{eV}$) ?", en: "Infinite well: if $E_1 = 3\\text{ eV}$, find $E_2$ (eV)." }, answers: ["12"], hint: { fr: "$2^2 \\times 3$.", en: "$12$." }, solution: { fr: "$12\\text{ eV}$.", en: "$12\\text{ eV}$." } },
            { question: { fr: "Dans un puits infini, si on double la largeur $L$, par combien est divisée l'énergie fondamentale $E_1$ ?", en: "Doubling infinite-well width $L$ divides ground energy $E_1$ by?" }, answers: ["4"], hint: { fr: "$E_1 \\propto 1/L^2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Combien de nœuds internes (strictement entre $0$ et $L$) possède la fonction d'onde $\\psi_3(x)$ du puits infini ?", en: "How many interior nodes (strictly inside $(0,L)$) does $\\psi_3(x)$ have?" }, answers: ["2"], hint: { fr: "$n - 1$ nœuds internes.", en: "$2$." }, solution: { fr: "$2$ (en $L/3$ et $2L/3$).", en: "$2$." } },
            { question: { fr: "Pour un électron dans un puits infini dans l'état $n = 1$, quelle est la probabilité de le trouver dans la moitié gauche $[0, L/2]$ ?", en: "Probability of finding a ground-state infinite-well particle in $[0, L/2]$?" }, answers: ["0.5", "1/2"], hint: { fr: "Par symétrie de $|\\psi_1(x)|^2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
            { question: { fr: "Effet tunnel : pour $\\kappa = 5\\text{ nm}^{-1}$ et une barrière $L = 0{,}6\\text{ nm}$, que vaut l'exposant $2\\kappa L$ dans $e^{-2\\kappa L}$ ?", en: "Tunneling exponent $2\\kappa L$ for $\\kappa = 5\\text{ nm}^{-1}$ and $L = 0.6\\text{ nm}$?" }, answers: ["6"], hint: { fr: "$2 \\times 5 \\times 0{,}6$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
            { question: { fr: "Si la hauteur $(V_0 - E)$ d'une barrière tunnel est multipliée par $4$, par combien est multipliée la constante d'atténuation $\\kappa$ ?", en: "Quadrupling $(V_0 - E)$ multiplies decay constant $\\kappa$ by?" }, answers: ["2"], hint: { fr: "$\\kappa \\propto \\sqrt{V_0 - E}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Nombre maximal d'électrons dans une sous-couche $d$ ($\\ell = 2$) ?", en: "Maximum number of electrons in a $d$ subshell ($\\ell = 2$)?" }, answers: ["10"], hint: { fr: "$2(2\\ell + 1) = 2 \\times 5$.", en: "$10$." }, solution: { fr: "$10$.", en: "$10$." } },
            { question: { fr: "Nombre total d'orbitales atomiques $n^2$ dans la couche $n = 3$ ?", en: "Total number of atomic orbitals $n^2$ in shell $n = 3$?" }, answers: ["9"], hint: { fr: "$1(3s) + 3(3p) + 5(3d) = 9$.", en: "$9$." }, solution: { fr: "$9$.", en: "$9$." } },
            { question: { fr: "Atome d'hydrogène ($E_n = -13{,}6/n^2\\text{ eV}$) : énergie $E_2$ du premier état excité (en $\\text{eV}$) ?", en: "Hydrogen atom ($E_n = -13.6/n^2\\text{ eV}$): energy $E_2$ (eV)?" }, answers: ["-3.4"], hint: { fr: "$-13{,}6 / 4$.", en: "$-3.4$." }, solution: { fr: "$-3{,}4\\text{ eV}$.", en: "$-3.4\\text{ eV}$." } },
            { question: { fr: "Atome d'hydrogène : énergie d'un photon émis lors de la transition $n = 2 \\to n = 1$ (en $\\text{eV}$) ?", en: "Photon energy (eV) emitted in hydrogen transition $2 \\to 1$?" }, answers: ["10.2"], hint: { fr: "$-3{,}4 - (-13{,}6)$.", en: "$10.2$." }, solution: { fr: "$10{,}2\\text{ eV}$.", en: "$10.2\\text{ eV}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Puits infini : si $E_1 = 1{,}5\\text{ eV}$, calculer $E_4$ (en $\\text{eV}$).", en: "Infinite well ($E_1=1.5\\text{ eV}$): find $E_4$ (eV)." }, answers: ["24"], hint: { fr: "$16 \\times 1{,}5$.", en: "$24$." }, solution: { fr: "$24\\text{ eV}$.", en: "$24\\text{ eV}$." } },
        { question: { fr: "Nombre maximal d'électrons $2n^2$ dans la couche $n = 3$ ?", en: "Max electrons $2n^2$ in shell $n = 3$?" }, answers: ["18"], hint: { fr: "$2 \\times 9$.", en: "$18$." }, solution: { fr: "$18$.", en: "$18$." } },
        { question: { fr: "Effet tunnel : si $T = R = ?$ Non, pour une barrière sans absorption, que vaut la somme $R + T$ ?", en: "For a lossless potential barrier, what is the sum $R + T$?" }, answers: ["1"], hint: { fr: "Conservation du courant de probabilité.", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
        { question: { fr: "Nombre de valeurs possibles du nombre quantique magnétique $m_\\ell$ pour une orbitale $f$ ($\\ell = 3$) ?", en: "Number of $m_\\ell$ values for an $f$ orbital ($\\ell = 3$)?" }, answers: ["7"], hint: { fr: "$2\\ell + 1 = 7$.", en: "$7$." }, solution: { fr: "$7$.", en: "$7$." } },
        { question: { fr: "Dans l'oscillateur harmonique quantique $E_n = (n + \\frac{1}{2})\\hbar\\omega$, quel est le rapport $E_1 / E_0$ ?", en: "Quantum harmonic oscillator $E_n = (n+1/2)\\hbar\\omega$: ratio $E_1/E_0$?" }, answers: ["3"], hint: { fr: "$(3/2) / (1/2) = 3$.", en: "$3$." }, solution: { fr: "$3$.", en: "$3$." } }
      ]
    }
  },
  {
    yearId: "pc",
    themeId: "pc-pc-core",
    chapter: {
      id: "pc-pc-orga-synthese",
      title: {
        fr: "Chimie organique PC : mécanismes, carbonyles, alcènes et synthèses",
        en: "PC Organic Chemistry: Mechanisms, Carbonyls, Alkenes & Synthesis"
      },
      subtitle: {
        fr: "Activation, protection, additions sur alcènes (Markovnikov, hydroboration), aldolisation, organomagnésiens et RMN",
        en: "Activation/protection, alkene additions, aldol condensation, Grignard reagents & NMR"
      },
      diagram: "vsepr",
      sections: [
        {
          title: {
            fr: "1. Stratégie de synthèse, réactivité des alcènes et des dérivés carbonylés",
            en: "1. Synthesis Strategy, Alkene & Carbonyl Reactivity"
          },
          content: {
            fr: "**1. Alcènes ($\\text{C=C}$, nucléophiles riches en électrons $\\pi$) :**\n- **Addition électrophile ($\\text{HBr}, \\text{H}_2\\text{O}/\\text{H}^+$) :** régiosélective selon **Markovnikov** (passage par le carbocation le plus substitué et donc le plus stable).\n- **Hydroboration-oxydation ($\\text{BH}_3$, puis $\\text{H}_2\\text{O}_2/\\text{HO}^-$) :** syn-addition **anti-Markovnikov**.\n- **Dihydroxylation ($\\text{OsO}_4$ ou $\\text{KMnO}_4$ dilué à froid) :** syn-addition donnant un diol-1,2.\n\n**2. Dérivés carbonylés ($\\text{C=O}$, électrophiles en C, acides en $\\alpha$) :**\n- **Addition nucléophile** d'organomagnésiens $\\text{RMgX}$ (milieu anhydre !), d'hydrures ($\\text{NaBH}_4$, $\\text{LiAlH}_4$) ou d'alcools (acétalisation = **protection** du carbonyle, réversible en milieu acide aqueux).\n- **Énolates et aldolisation / crotonisation :** déprotonation en $\\alpha$ d'un carbonyle ($\\text{p}K_a \\approx 20$), attaque sur un second carbonyle pour former une liaison $\\text{C-C}$ ($\\beta$-hydroxycarbonyle puis $\\alpha,\\beta$-énone par déshydratation).\n\n**3. Bilans et stratégie :** rendement global d'une synthèse en $k$ étapes $r_{\\text{glob}} = \\prod_{i=1}^k r_i$, nombre d'insaturations $I = \\frac{2n_C + 2 + n_N - n_H - n_X}{2}$.",
            en: "**1. Alkenes:** electrophilic addition follows **Markovnikov's rule** (most stable carbocation); hydroboration-oxidation gives **anti-Markovnikov** syn-addition.\n**2. Carbonyls:** nucleophilic addition of Grignard reagents $\\text{RMgX}$ (anhydrous!), hydrides ($\\text{NaBH}_4, \\text{LiAlH}_4$), acetalization (carbonyl protection), and $\\alpha$-enolate aldol/crotonization $\\text{C-C}$ bond formation.\n**3. Synthesis metrics:** overall yield $r_{\\text{tot}} = \\prod r_i$; degree of unsaturation $I = (2n_C + 2 + n_N - n_H - n_X)/2$."
          },
          tip: {
            fr: "Un organomagnésien $\\text{RMgX}$ est une base très forte ($\\text{p}K_a \\approx 50$) : toute trace d'eau ou de fonction alcool/acide libre le détruit immédiatement — pense toujours à **protéger** les groupes $\\text{-OH}$ avant d'utiliser $\\text{RMgX}$ !",
            en: "Grignard reagents $\\text{RMgX}$ are very strong bases ($\\text{p}K_a \\approx 50$): protect any protic $\\text{-OH}$ group and keep solvents strictly anhydrous!"
          },
          formula: "$$I = \\frac{2n_C + 2 + n_N - n_H - n_X}{2} \\quad ; \\quad r_{\\text{glob}} = r_1 \\cdot r_2 \\cdots r_k \\quad ; \\quad \\text{R-CHO} + \\text{R'MgX} \\xrightarrow{\\text{H}_3\\text{O}^+} \\text{R-CH(OH)-R'}$$",
          example: {
            problem: {
              fr: "Une synthèse organique comporte 3 étapes successives de rendements $r_1 = 80\\%$, $r_2 = 50\\%$ et $r_3 = 75\\%$. Calculer le rendement global $r_{\\text{glob}}$ (en $\\%$) ainsi que le degré d'insaturation $I$ d'une cétone $\\alpha,\\beta$-insaturée de formule $\\text{C}_6\\text{H}_{10}\\text{O}$.",
              en: "A 3-step synthesis has step yields $80\\%, 50\\%, 75\\%$. Compute overall yield ($\\%$) and degree of unsaturation $I$ of $\\text{C}_6\\text{H}_{10}\\text{O}$."
            },
            steps: [
              {
                title: { fr: "Calculer le rendement global $r_{\\text{glob}} = r_1 r_2 r_3$", en: "Compute overall yield" },
                detail: { fr: "$r_{\\text{glob}} = 0{,}8 \\times 0{,}5 \\times 0{,}75 = 0{,}30 = 30\\%$.", en: "$0.8 \\times 0.5 \\times 0.75 = 0.30 = 30\\%$." }
              },
              {
                title: { fr: "Calculer le degré d'insaturation $I$ de $\\text{C}_6\\text{H}_{10}\\text{O}$", en: "Compute unsaturation index $I$" },
                detail: { fr: "$I = \\frac{2(6) + 2 - 10}{2} = \\frac{4}{2} = 2$ (une liaison $\\text{C=O}$ + une liaison $\\text{C=C}$).", en: "$I = (12 + 2 - 10)/2 = 2$ (one $\\text{C=O}$ + one $\\text{C=C}$)." }
              }
            ],
            conclusion: {
              fr: "$r_{\\text{glob}} = 30\\%$ et $I = 2$.",
              en: "$r_{\\text{glob}} = 30\\%$ and $I = 2$."
            }
          },
          exercises: [
            { question: { fr: "Degré d'insaturation $I$ du benzène $\\text{C}_6\\text{H}_6$ ?", en: "Degree of unsaturation $I$ of benzene $\\text{C}_6\\text{H}_6$?" }, answers: ["4"], hint: { fr: "$(12 + 2 - 6)/2 = 4$ (1 cycle + 3 doubles liaisons).", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "Degré d'insaturation $I$ de la propanone $\\text{C}_3\\text{H}_6\\text{O}$ ?", en: "Unsaturation index $I$ of acetone $\\text{C}_3\\text{H}_6\\text{O}$?" }, answers: ["1"], hint: { fr: "$(6 + 2 - 6)/2 = 1$ (le carbonyle).", en: "$1$." }, solution: { fr: "$1$.", en: "$1$." } },
            { question: { fr: "Degré d'insaturation $I$ d'une molécule $\\text{C}_5\\text{H}_9\\text{N}$ ?", en: "Unsaturation index $I$ of $\\text{C}_5\\text{H}_9\\text{N}$?" }, answers: ["2"], hint: { fr: "$(10 + 2 + 1 - 9)/2 = 4/2$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Rendement global (en $\\%$) d'une synthèse en 2 étapes de rendements $80\\%$ et $75\\%$ ?", en: "Overall yield ($\\%$) of 2 steps with yields $80\\%$ and $75\\%$?" }, answers: ["60"], hint: { fr: "$0{,}8 \\times 0{,}75 = 0{,}60$.", en: "$60\\%$." }, solution: { fr: "$60\\%$.", en: "$60\\%$." } },
            { question: { fr: "L'addition d'un organomagnésien $\\text{RMgX}$ sur une cétone suivie d'hydrolyse acide donne un alcool de quelle classe (1 = primaire, 2 = secondaire, 3 = tertiaire) ?", en: "Grignard addition to a ketone followed by workup gives what alcohol class (1, 2, or 3)?" }, answers: ["3"], hint: { fr: "Le carbone porte déjà 2 groupes R + 1 nouveau R'.", en: "$3$ (tertiary)." }, solution: { fr: "$3$ (alcool tertiaire).", en: "$3$ (tertiary)." } },
            { question: { fr: "L'addition d'un organomagnésien sur un aldéhyde ($\\text{R-CHO}$, $\\text{R}\\neq\\text{H}$) donne un alcool de quelle classe (1, 2 ou 3) ?", en: "Grignard addition to an aldehyde ($\\text{R}\\neq\\text{H}$) gives what alcohol class (1, 2, or 3)?" }, answers: ["2"], hint: { fr: "Un H reste lié au carbone fonctionnel.", en: "$2$ (secondary)." }, solution: { fr: "$2$ (alcool secondaire).", en: "$2$ (secondary)." } },
            { question: { fr: "Combien de stéréoisomères au maximum possède une molécule chirale contenant $2$ carbones asymétriques (sans plan de symétrie méso) ?", en: "Max stereoisomers for a molecule with $2$ stereocenters (no meso plane)?" }, answers: ["4"], hint: { fr: "$2^2 = 4$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } },
            { question: { fr: "En spectroscopie RMN ${}^1\\text{H}$, combien de raies possède le multiplet d'un proton couplé à $3$ protons voisins équivalents (règle des $n+1$ raies) ?", en: "In ${}^1\\text{H}$ NMR, how many lines in a signal coupled to $3$ equivalent neighbor protons?" }, answers: ["4"], hint: { fr: "$n + 1 = 3 + 1 = 4$ (quadruplet).", en: "$4$ (quartet)." }, solution: { fr: "$4$ (quadruplet).", en: "$4$." } },
            { question: { fr: "Lors de l'aldolisation de l'éthanal ($\\text{CH}_3\\text{CHO}$, 2 carbones) sur lui-même, combien d'atomes de carbone possède l'aldol formé ?", en: "Self-aldol reaction of ethanal (2 carbons): how many carbons in the aldol product?" }, answers: ["4"], hint: { fr: "$2 + 2 = 4$ (3-hydroxybutanal).", en: "$4$." }, solution: { fr: "$4$ carbones.", en: "$4$." } },
            { question: { fr: "L'hydroboration-oxydation d'un alcène terminal $\\text{R-CH=CH}_2$ donne-t-elle majoritairement l'alcool primaire (1) ou secondaire (2) ?", en: "Hydroboration-oxidation of a terminal alkene $\\text{R-CH=CH}_2$ yields mainly primary (1) or secondary (2) alcohol?" }, answers: ["1"], hint: { fr: "Régiosélectivité anti-Markovnikov : $\\text{-OH}$ en bout de chaîne.", en: "$1$ (primary)." }, solution: { fr: "$1$ (alcool primaire).", en: "$1$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Degré d'insaturation $I$ de l'acide benzoïque $\\text{C}_7\\text{H}_6\\text{O}_2$ ?", en: "Unsaturation index $I$ of benzoic acid $\\text{C}_7\\text{H}_6\\text{O}_2$?" }, answers: ["5"], hint: { fr: "$(14 + 2 - 6)/2 = 5$ (4 du cycle benzénique + 1 du $\\text{C=O}$).", en: "$5$." }, solution: { fr: "$5$.", en: "$5$." } },
        { question: { fr: "Rendement global (en $\\%$) de 3 étapes à $50\\%$, $80\\%$ et $50\\%$ ?", en: "Overall yield ($\\%$) of 3 steps at $50\\%, 80\\%, 50\\%$?" }, answers: ["20"], hint: { fr: "$0{,}5 \\times 0{,}8 \\times 0{,}5 = 0{,}20$.", en: "$20\\%$." }, solution: { fr: "$20\\%$.", en: "$20\\%$." } },
        { question: { fr: "RMN ${}^1\\text{H}$ : combien de raies pour un groupement $\\text{-CH}_3$ couplé à un $\\text{-CH}_2\\text{-}$ voisin ?", en: "NMR ${}^1\\text{H}$: number of lines for $\\text{-CH}_3$ coupled to an adjacent $\\text{-CH}_2\\text{-}$?" }, answers: ["3"], hint: { fr: "$2 + 1 = 3$ (triplet).", en: "$3$." }, solution: { fr: "$3$ (triplet).", en: "$3$." } },
        { question: { fr: "L'addition de $\\text{RMgX}$ sur le méthanal $\\text{HCHO}$ suivie d'hydrolyse donne un alcool de classe 1, 2 ou 3 ?", en: "Grignard addition to formaldehyde $\\text{HCHO}$ gives alcohol class 1, 2, or 3?" }, answers: ["1"], hint: { fr: "Forme $\\text{R-CH}_2\\text{OH}$ (primaire).", en: "$1$." }, solution: { fr: "$1$ (primaire).", en: "$1$." } },
        { question: { fr: "Dans une $\\text{S}_\\text{N}2$ (mécanisme concerté), y a-t-il inversion de Walden (1) ou racémisation (0) ?", en: "Does an $\\text{S}_\\text{N}2$ reaction proceed with Walden inversion (1) or racemization (0)?" }, answers: ["1"], hint: { fr: "Attaque dorsale concertée : inversion de Walden.", en: "$1$." }, solution: { fr: "$1$ (inversion de Walden).", en: "$1$." } }
      ]
    }
  },
  // =========================================================================
  // PRÉPA SPÉ — PSI (5 chapitres complémentaires)
  // =========================================================================
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-maxwell",
      title: {
        fr: "Électromagnétisme : Gauss, Ampère, Maxwell et ondes EM",
        en: "Electromagnetism: Gauss, Ampère, Maxwell & EM Waves"
      },
      subtitle: {
        fr: "Équations de Maxwell, ARQS, équation de d'Alembert, guide d'ondes et réflexion sur métal parfait",
        en: "Maxwell's equations, quasi-statics, wave equation, waveguides & perfect conductor reflection"
      },
      diagram: "gauss",
      sections: [
        {
          title: {
            fr: "1. Maxwell, ARQS, ondes planes et réflexion sur conducteur parfait",
            en: "1. Maxwell, Quasi-Statics, Plane Waves & Reflection on a Perfect Conductor"
          },
          content: {
            fr: "**1. Équations de Maxwell et ARQS magnétique :**\nEn régime variable, $\\overrightarrow{\\operatorname{rot}}\\,\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}$ et $\\overrightarrow{\\operatorname{rot}}\\,\\vec{B} = \\mu_0\\vec{j} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}$.\n- En **ARQS magnétique** (fréquences industrielles, dimension $L \\ll \\lambda = c/f$), on néglige le courant de déplacement devant $\\vec{j}$ : $\\overrightarrow{\\operatorname{rot}}\\,\\vec{B} \\approx \\mu_0\\vec{j}$ et l'intensité est uniforme le long d'une branche.\n- Dans le vide sans sources, $\\vec{E}$ et $\\vec{B}$ obéissent à l'**équation de d'Alembert** $\\Delta\\vec{E} - \\frac{1}{c^2}\\frac{\\partial^2\\vec{E}}{\\partial t^2} = \\vec{0}$.\n\n**2. Réflexion sur un conducteur parfait (plan $z = 0$) et guide d'ondes :**\n- À l'interface d'un conducteur parfait ($\\vec{E}_{\\text{int}} = \\vec{0}$), la continuité de la composante tangentielle impose $\\vec{E}_t(z=0) = \\vec{0}$, d'où une **onde stationnaire** devant le miroir avec des nœuds de $\\vec{E}$ espacés de $\\lambda/2$ et un courant surfacique $\\vec{j}_s$ à la surface.\n- Dans un **guide d'ondes rectangulaire** de largeur $a$, le mode fondamental $\\text{TE}_{10}$ a pour pulsation de coupure $\\omega_c = \\frac{\\pi c}{a}$ ($f_c = \\frac{c}{2a}$) et obéit à $\\omega^2 = \\omega_c^2 + c^2 k_z^2$.",
            en: "**1. Maxwell & magnetic quasi-statics (ARQS):** When $L \\ll \\lambda = c/f$, displacement current is neglected ($\\nabla\\times\\vec{B} \\approx \\mu_0\\vec{j}$). In source-free vacuum, $\\vec{E}$ and $\\vec{B}$ satisfy d'Alembert's wave equation at speed $c = 1/\\sqrt{\\varepsilon_0\\mu_0}$.\n**2. Perfect conductor reflection & waveguide:** Tangential $\\vec{E}$ vanishes at $z=0$, producing a standing wave with nodes spaced by $\\lambda/2$. In a rectangular waveguide of width $a$, the $\\text{TE}_{10}$ cutoff frequency is $f_c = c/(2a)$ with dispersion $\\omega^2 = \\omega_c^2 + c^2 k_z^2$."
          },
          tip: {
            fr: "En guide d'ondes $\\text{TE}_{10}$, retiens que la dispersion $\\omega^2 = \\omega_c^2 + c^2 k_z^2$ a exactement la même forme mathématique qu'un plasma ($v_\\varphi v_g = c^2$), avec $f_c = c/(2a)$ !",
            en: "In a $\\text{TE}_{10}$ waveguide, the dispersion $\\omega^2 = \\omega_c^2 + c^2 k_z^2$ matches a plasma ($v_\\varphi v_g = c^2$) with cutoff $f_c = c/(2a)$!"
          },
          formula: "$$\\Delta\\vec{E} - \\frac{1}{c^2}\\frac{\\partial^2\\vec{E}}{\\partial t^2} = \\vec{0} \\quad ; \\quad f_c(\\text{TE}_{10}) = \\frac{c}{2a} \\quad ; \\quad \\omega^2 = \\omega_c^2 + c^2 k_z^2$$",
          example: {
            problem: {
              fr: "Un guide d'ondes métallique de largeur $a = 3\\text{ cm}$ transporte des micro-ondes ($c = 3\\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$). Calculer la fréquence de coupure $f_c$ du mode $\\text{TE}_{10}$ (en $\\text{GHz}$) et le rapport $v_g / c$ à $f = 10\\text{ GHz}$.",
              en: "A rectangular waveguide of width $a = 3\\text{ cm}$ ($c = 3\\times 10^8\\text{ m/s}$). Find $\\text{TE}_{10}$ cutoff frequency $f_c$ (GHz) and $v_g/c$ at $f = 10\\text{ GHz}$."
            },
            steps: [
              {
                title: { fr: "Calculer la fréquence de coupure $f_c = c/(2a)$", en: "Compute cutoff frequency $f_c$" },
                detail: { fr: "$f_c = \\frac{3\\times 10^8}{2 \\times 0{,}03} = 5\\times 10^9\\text{ Hz} = 5\\text{ GHz}$.", en: "$f_c = 5\\text{ GHz}$." }
              },
              {
                title: { fr: "Calculer $v_g / c = \\sqrt{1 - (f_c/f)^2}$", en: "Compute $v_g/c$" },
                detail: { fr: "Pour $f = 10\\text{ GHz}$, $f_c / f = 0{,}5$, d'où $v_g / c = \\sqrt{1 - 0{,}25} = \\frac{\\sqrt{3}}{2} \\approx 0{,}866$.", en: "$v_g/c = \\sqrt{1 - 0.25} = \\sqrt{3}/2 \\approx 0.866$." }
              }
            ],
            conclusion: {
              fr: "$f_c = 5\\text{ GHz}$ et $v_g = \\frac{\\sqrt{3}}{2}c \\approx 0{,}866\\,c$.",
              en: "$f_c = 5\\text{ GHz}$ and $v_g \\approx 0.866\\,c$."
            }
          },
          exercises: [
            { question: { fr: "Longueur d'onde $\\lambda = c/f$ (en $\\text{m}$) d'une onde radio à $f = 100\\text{ MHz}$ ($c = 3\\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$) ?", en: "Wavelength $\\lambda$ (m) of a $100\\text{ MHz}$ radio wave?" }, answers: ["3"], hint: { fr: "$3\\times 10^8 / 10^8$.", en: "$3\\text{ m}$." }, solution: { fr: "$3\\text{ m}$.", en: "$3\\text{ m}$." } },
            { question: { fr: "Pour un circuit de taille $L = 10\\text{ cm}$ à $f = 50\\text{ Hz}$, la longueur d'onde vaut $\\lambda = c/f$ (en $\\text{km}$). Calculer $\\lambda$ (en $\\text{km}$, ARQS largement vérifiée).", en: "Wavelength $\\lambda$ (km) at $f = 50\\text{ Hz}$ ($c = 3\\times 10^8\\text{ m/s}$)?" }, answers: ["6000"], hint: { fr: "$3\\times 10^8 / 50 = 6\\times 10^6\\text{ m} = 6000\\text{ km}$.", en: "$6000\\text{ km}$." }, solution: { fr: "$6000\\text{ km}$.", en: "$6000\\text{ km}$." } },
            { question: { fr: "Distance entre deux nœuds consécutifs de $\\vec{E}$ devant un miroir conducteur parfait pour une onde de longueur d'onde $\\lambda = 6\\text{ cm}$ (en $\\text{cm}$) ?", en: "Spacing between adjacent $\\vec{E}$-nodes in front of a perfect mirror for $\\lambda = 6\\text{ cm}$ (cm)?" }, answers: ["3"], hint: { fr: "$\\lambda / 2$.", en: "$3\\text{ cm}$." }, solution: { fr: "$3\\text{ cm}$.", en: "$3\\text{ cm}$." } },
            { question: { fr: "Guide d'ondes de largeur $a = 1{,}5\\text{ cm}$ ($c = 3\\times 10^8$). Calculer la fréquence de coupure $f_c = c/(2a)$ (en $\\text{GHz}$).", en: "Waveguide width $a = 1.5\\text{ cm}$: cutoff frequency $f_c$ (GHz)?" }, answers: ["10"], hint: { fr: "$3\\times 10^8 / 0{,}03 = 10^{10}\\text{ Hz}$.", en: "$10\\text{ GHz}$." }, solution: { fr: "$10\\text{ GHz}$.", en: "$10\\text{ GHz}$." } },
            { question: { fr: "Dans un guide d'ondes avec $f_c = 6\\text{ GHz}$ et $f = 10\\text{ GHz}$, calculer $v_g / c = \\sqrt{1 - (f_c/f)^2}$.", en: "Waveguide with $f_c = 6\\text{ GHz}$ and $f = 10\\text{ GHz}$: compute $v_g/c$." }, answers: ["0.8", "4/5"], hint: { fr: "$\\sqrt{1 - 0{,}36} = \\sqrt{0{,}64}$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Dans le même guide ($v_g = 0{,}8\\,c$), calculer $v_\\varphi / c = c / v_g$.", en: "For the same waveguide ($v_g = 0.8\\,c$), find $v_\\varphi / c$." }, answers: ["1.25", "5/4"], hint: { fr: "$1 / 0{,}8$.", en: "$1.25$." }, solution: { fr: "$1{,}25$.", en: "$1.25$." } },
            { question: { fr: "Dans une cavité résonante 1D parfaite de longueur $L = 15\\text{ cm}$, quelle est la fréquence fondamentale $f_1 = c/(2L)$ (en $\\text{GHz}$) ?", en: "1D perfect resonant cavity ($L = 15\\text{ cm}$): fundamental frequency $f_1$ (GHz)?" }, answers: ["1"], hint: { fr: "$3\\times 10^8 / 0{,}30 = 10^9\\text{ Hz}$.", en: "$1\\text{ GHz}$." }, solution: { fr: "$1\\text{ GHz}$.", en: "$1\\text{ GHz}$." } },
            { question: { fr: "Relation de passage sur un conducteur parfait : que vaut le champ électrique tangentiel $E_t$ juste à la surface ?", en: "Boundary condition on a perfect conductor: tangential electric field $E_t$ at the surface?" }, answers: ["0"], hint: { fr: "Continuité de $\\vec{E}_t$ avec $\\vec{E}_{\\text{int}} = \\vec{0}$.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Une onde plane incidente d'amplitude $E_0 = 10\\text{ V}\\cdot\\text{m}^{-1}$ se réfléchit en incidence normale sur un conducteur parfait. Quelle est l'amplitude maximale aux ventres de l'onde stationnaire (en $\\text{V}\\cdot\\text{m}^{-1}$) ?", en: "Normal-incidence wave ($E_0 = 10\\text{ V/m}$) reflects off a perfect conductor: max antinode amplitude (V/m)?" }, answers: ["20"], hint: { fr: "$2 E_0$ aux ventres.", en: "$20$." }, solution: { fr: "$20\\text{ V}\\cdot\\text{m}^{-1}$.", en: "$20\\text{ V/m}$." } },
            { question: { fr: "Valeur moyenne temporelle du vecteur de Poynting $\\langle\\vec{\\Pi}\\rangle$ d'une onde purement stationnaire devant un conducteur parfait ?", en: "Time-averaged Poynting flux $\\langle\\vec{\\Pi}\\rangle$ of a pure standing EM wave?" }, answers: ["0"], hint: { fr: "Pas de transport net d'énergie.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Fréquence de coupure $f_c = c/(2a)$ (en $\\text{GHz}$) pour un guide de largeur $a = 5\\text{ cm}$ ?", en: "Cutoff frequency $f_c$ (GHz) for waveguide width $a = 5\\text{ cm}$?" }, answers: ["3"], hint: { fr: "$3\\times 10^8 / 0{,}10 = 3\\times 10^9\\text{ Hz}$.", en: "$3$." }, solution: { fr: "$3\\text{ GHz}$.", en: "$3\\text{ GHz}$." } },
        { question: { fr: "Si $f_c = 3\\text{ GHz}$ et $f = 5\\text{ GHz}$, calculer $v_g / c$.", en: "If $f_c = 3\\text{ GHz}$ and $f = 5\\text{ GHz}$, compute $v_g/c$." }, answers: ["0.8", "4/5"], hint: { fr: "$\\sqrt{1 - (3/5)^2}$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
        { question: { fr: "À $f = 1{,}5\\text{ GHz}$ ($c = 3\\times 10^8$), quelle est la longueur d'onde $\\lambda$ dans le vide (en $\\text{cm}$) ?", en: "Vacuum wavelength $\\lambda$ (cm) at $f = 1.5\\text{ GHz}$?" }, answers: ["20"], hint: { fr: "$0{,}2\\text{ m} = 20\\text{ cm}$.", en: "$20$." }, solution: { fr: "$20\\text{ cm}$.", en: "$20\\text{ cm}$." } },
        { question: { fr: "Espacement entre deux ventres consécutifs de $E$ devant un miroir parfait pour $\\lambda = 20\\text{ cm}$ (en $\\text{cm}$) ?", en: "Spacing between consecutive $\\vec{E}$ antinodes for $\\lambda = 20\\text{ cm}$ (cm)?" }, answers: ["10"], hint: { fr: "$\\lambda / 2$.", en: "$10$." }, solution: { fr: "$10\\text{ cm}$.", en: "$10\\text{ cm}$." } },
        { question: { fr: "Dans un guide d'ondes à $f < f_c$, l'onde est-elle propagative (1) ou évanescente (0) ?", en: "In a waveguide with $f < f_c$, is the wave propagating (1) or evanescent (0)?" }, answers: ["0"], hint: { fr: "$k_z^2 < 0 \\implies$ onde évanescente.", en: "$0$ (evanescent)." }, solution: { fr: "$0$ (évanescente).", en: "$0$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-conversion",
      title: {
        fr: "Conversion de puissance : machines électriques et hacheurs",
        en: "Power Conversion: Electric Machines & DC-DC Choppers"
      },
      subtitle: {
        fr: "Machine à courant continu ($E = K\\Omega$, $\\Gamma = K I$), transformateur parfait, hacheur série $\\langle u_s \\rangle = \\alpha E$ et rendement",
        en: "DC motor ($E = K\\Omega, \\Gamma = K I$), ideal transformer, buck chopper & efficiency"
      },
      diagram: "laplace",
      sections: [
        {
          title: {
            fr: "1. Conversion électromécanique, transformateur et électronique de puissance",
            en: "1. Electromechanical Conversion, Ideal Transformer & Power Electronics"
          },
          content: {
            fr: "**1. Machine à courant continu (MCC à flux constant) :**\n- Couplage électromécanique parfait : $E = K\\Omega$ (f.é.m.) et $\\Gamma_{\\text{em}} = K I$ (couple électromagnétique), d'où la conservation de la puissance électromécanique $\\mathcal{P}_{\\text{em}} = E I = \\Gamma_{\\text{em}} \\Omega$.\n- Équation électrique de l'induit (résistance $R$) en mode moteur : $U = E + R I = K\\Omega + R I$.\n- Rendement (hors pertes fer/mécaniques) : $\\eta = \\frac{\\mathcal{P}_{\\text{em}}}{U I} = \\frac{E}{U}$.\n\n**2. Transformateur parfait (rapport de transformation $m = N_2/N_1$) :**\n$$\\frac{u_2}{u_1} = m = \\frac{N_2}{N_1}, \\qquad \\frac{i_2}{i_1} = \\frac{1}{m}, \\qquad Z_{\\text{ramenée}} = \\frac{Z_2}{m^2}.$$\n\n**3. Hacheur série (abaisseur / Buck) commandé au rapport cyclique $\\alpha \\in [0, 1]$ :**\nUn interrupteur commandé (fermé pendant $\\alpha T$) et une diode de roue libre hachent une source continue $E$ devant une charge inductive ($L$ de lissage) :\n$$\\langle u_s \\rangle = \\alpha E \\quad ; \\quad \\text{ondulation de courant} \\; \\Delta i = \\frac{\\alpha(1-\\alpha) E}{L f}.$$",
            en: "**1. DC Machine (constant flux):** $E = K\\Omega$, $\\Gamma_{\\text{em}} = K I$, $\\mathcal{P}_{\\text{em}} = E I = \\Gamma_{\\text{em}}\\Omega$. Armature equation: $U = K\\Omega + RI$, efficiency $\\eta = E/U$.\n**2. Ideal transformer ($m = N_2/N_1$):** $u_2/u_1 = m$, $i_2/i_1 = 1/m$, reflected impedance $Z_1 = Z_2/m^2$.\n**3. Buck (step-down) DC-DC chopper (duty cycle $\\alpha$):** average output voltage $\\langle u_s \\rangle = \\alpha E$, current ripple $\\Delta i = \\frac{\\alpha(1-\\alpha)E}{L f}$."
          },
          tip: {
            fr: "Dans un hacheur série, l'ondulation de courant $\\Delta i = \\frac{\\alpha(1-\\alpha)E}{L f}$ est **maximale** pour $\\alpha = 0{,}5$ et vaut alors $\\Delta i_{\\max} = \\frac{E}{4 L f}$ !",
            en: "In a buck converter, current ripple $\\Delta i = \\alpha(1-\\alpha)E/(Lf)$ peaks at $\\alpha = 0.5$ with $\\Delta i_{\\max} = E/(4Lf)$!"
          },
          formula: "$$E = K\\Omega, \\; \\Gamma = K I \\quad ; \\quad \\frac{U_2}{U_1} = \\frac{I_1}{I_2} = m \\quad ; \\quad \\langle u_s \\rangle = \\alpha E, \\; \\Delta i = \\frac{\\alpha(1-\\alpha)E}{L f}$$",
          example: {
            problem: {
              fr: "Un moteur à courant continu ($K = 0{,}5\\text{ V}\\cdot\\text{s}\\cdot\\text{rad}^{-1}$, $R = 1\\,\\Omega$) est alimenté sous $U = 24\\text{ V}$ et absorbe $I = 4\\text{ A}$ en régime permanent. Calculer sa f.é.m. $E$, sa vitesse $\\Omega$, son couple $\\Gamma$ et son rendement $\\eta$.",
              en: "A DC motor ($K = 0.5\\text{ V}\\cdot\\text{s/rad}, R = 1\\,\\Omega$) runs at $U = 24\\text{ V}, I = 4\\text{ A}$. Find $E$, speed $\\Omega$, torque $\\Gamma$, and efficiency $\\eta$."
            },
            steps: [
              {
                title: { fr: "Calculer $E$ et la vitesse angulaire $\\Omega$", en: "Compute $E$ and angular speed $\\Omega$" },
                detail: { fr: "$E = U - R I = 24 - 1 \\times 4 = 20\\text{ V}$, donc $\\Omega = \\frac{E}{K} = \\frac{20}{0{,}5} = 40\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$E = 24 - 4 = 20\\text{ V}$ and $\\Omega = 20/0.5 = 40\\text{ rad/s}$." }
              },
              {
                title: { fr: "Calculer le couple $\\Gamma$ et le rendement $\\eta$", en: "Compute torque $\\Gamma$ and efficiency $\\eta$" },
                detail: { fr: "$\\Gamma = K I = 0{,}5 \\times 4 = 2\\text{ N}\\cdot\\text{m}$ et $\\eta = \\frac{E}{U} = \\frac{20}{24} = \\frac{5}{6} \\approx 83{,}3\\%$.", en: "$\\Gamma = 2\\text{ N}\\cdot\\text{m}$ and $\\eta = 20/24 = 5/6 \\approx 83.3\\%$." }
              }
            ],
            conclusion: {
              fr: "$E = 20\\text{ V}$, $\\Omega = 40\\text{ rad}\\cdot\\text{s}^{-1}$, $\\Gamma = 2\\text{ N}\\cdot\\text{m}$ et $\\eta = 5/6$.",
              en: "$E = 20\\text{ V}$, $\\Omega = 40\\text{ rad/s}$, $\\Gamma = 2\\text{ N}\\cdot\\text{m}$, $\\eta = 5/6$."
            }
          },
          exercises: [
            { question: { fr: "MCC avec $K = 0{,}2\\text{ N}\\cdot\\text{m}\\cdot\\text{A}^{-1}$ parcourue par $I = 15\\text{ A}$. Calculer le couple $\\Gamma$ (en $\\text{N}\\cdot\\text{m}$).", en: "DC motor with $K = 0.2$ and $I = 15\\text{ A}$: torque $\\Gamma$ ($\\text{N}\\cdot\\text{m}$)?" }, answers: ["3"], hint: { fr: "$\\Gamma = K I$.", en: "$3$." }, solution: { fr: "$3\\text{ N}\\cdot\\text{m}$.", en: "$3\\text{ N}\\cdot\\text{m}$." } },
            { question: { fr: "MCC alimentée sous $U = 100\\text{ V}$ avec $R = 2\\,\\Omega$ et $I = 5\\text{ A}$. Calculer la f.é.m. $E = U - RI$ (en $\\text{V}$).", en: "DC motor at $U=100\\text{ V}, R=2\\,\\Omega, I=5\\text{ A}$: back-emf $E$ (V)?" }, answers: ["90"], hint: { fr: "$100 - 10$.", en: "$90$." }, solution: { fr: "$90\\text{ V}$.", en: "$90\\text{ V}$." } },
            { question: { fr: "Pour la MCC précédente ($U = 100\\text{ V}, E = 90\\text{ V}$), quel est le rendement $\\eta = E/U$ ?", en: "For the motor above ($U=100\\text{ V}, E=90\\text{ V}$), efficiency $\\eta = E/U$?" }, answers: ["0.9", "9/10"], hint: { fr: "$90 / 100$.", en: "$0.9$." }, solution: { fr: "$0{,}9$ ($90\\%$).", en: "$0.9$." } },
            { question: { fr: "Courant de démarrage $I_d = U/R$ (en $\\text{A}$, à $\\Omega = 0$) d'une MCC avec $U = 48\\text{ V}$ et $R = 0{,}8\\,\\Omega$ ?", en: "Starting current $I_d = U/R$ (A) for $U=48\\text{ V}, R=0.8\\,\\Omega$?" }, answers: ["60"], hint: { fr: "$48 / 0{,}8$.", en: "$60$." }, solution: { fr: "$60\\text{ A}$.", en: "$60\\text{ A}$." } },
            { question: { fr: "Transformateur parfait : $N_1 = 500$ spires, $N_2 = 100$ spires, $U_1 = 230\\text{ V}$. Calculer $U_2$ (en $\\text{V}$).", en: "Ideal transformer ($N_1=500, N_2=100, U_1=230\\text{ V}$): find $U_2$ (V)." }, answers: ["46"], hint: { fr: "$m = 100/500 = 0{,}2$, $U_2 = 0{,}2 \\times 230$.", en: "$46$." }, solution: { fr: "$46\\text{ V}$.", en: "$46\\text{ V}$." } },
            { question: { fr: "Dans le transformateur précédent ($m = 0{,}2$), si le secondaire débite $I_2 = 10\\text{ A}$, quel courant $I_1 = m I_2$ (en $\\text{A}$) circule au primaire ?", en: "Above ($m = 0.2$), if $I_2 = 10\\text{ A}$, find primary current $I_1$ (A)." }, answers: ["2"], hint: { fr: "$0{,}2 \\times 10$.", en: "$2$." }, solution: { fr: "$2\\text{ A}$.", en: "$2\\text{ A}$." } },
            { question: { fr: "Hacheur série (Buck) avec $E = 200\\text{ V}$ et rapport cyclique $\\alpha = 0{,}35$. Calculer la tension moyenne de sortie $\\langle u_s \\rangle$ (en $\\text{V}$).", en: "Buck chopper ($E = 200\\text{ V}, \\alpha = 0.35$): average output voltage $\\langle u_s \\rangle$ (V)?" }, answers: ["70"], hint: { fr: "$\\alpha E = 0{,}35 \\times 200$.", en: "$70$." }, solution: { fr: "$70\\text{ V}$.", en: "$70\\text{ V}$." } },
            { question: { fr: "Hacheur série avec $E = 100\\text{ V}$, $L = 5\\text{ mH}$, $f = 10\\text{ kHz}$ et $\\alpha = 0{,}5$. Calculer l'ondulation de courant $\\Delta i = \\frac{E}{4 L f}$ (en $\\text{A}$).", en: "Buck chopper ($E=100\\text{ V}, L=5\\text{ mH}, f=10\\text{ kHz}, \\alpha=0.5$): current ripple $\\Delta i$ (A)?" }, answers: ["0.5", "1/2"], hint: { fr: "$100 / (4 \\times 5\\times 10^{-3} \\times 10^4) = 100 / 200$.", en: "$0.5$." }, solution: { fr: "$0{,}5\\text{ A}$.", en: "$0.5\\text{ A}$." } },
            { question: { fr: "Machine synchrone à $p = 2$ paires de pôles alimentée par un réseau $f = 50\\text{ Hz}$. Vitesse de synchronisme $N_s = 60 f / p$ (en $\\text{tr}\\cdot\\text{min}^{-1}$) ?", en: "Synchronous motor ($p=2$ pole pairs, $f=50\\text{ Hz}$): synchronous speed $N_s$ (rpm)?" }, answers: ["1500"], hint: { fr: "$60 \\times 50 / 2$.", en: "$1500$." }, solution: { fr: "$1500\\text{ tr}\\cdot\\text{min}^{-1}$.", en: "$1500\\text{ rpm}$." } },
            { question: { fr: "Facteur de puissance $\\cos\\varphi$ pour une puissance active $P = 800\\text{ W}$ et une puissance apparente $S = 1000\\text{ VA}$ ?", en: "Power factor $\\cos\\varphi$ for active power $P=800\\text{ W}$ and apparent power $S=1000\\text{ VA}$?" }, answers: ["0.8", "4/5"], hint: { fr: "$P / S = 800 / 1000$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "MCC ($K = 0{,}4$, $R = 0{,}5\\,\\Omega$) sous $U = 22\\text{ V}$ avec $I = 4\\text{ A}$. Calculer $\\Omega = (U - RI)/K$ (en $\\text{rad}\\cdot\\text{s}^{-1}$).", en: "DC motor ($K=0.4, R=0.5\\,\\Omega, U=22\\text{ V}, I=4\\text{ A}$): speed $\\Omega$ (rad/s)?" }, answers: ["50"], hint: { fr: "$(22 - 2) / 0{,}4 = 20 / 0{,}4$.", en: "$50$." }, solution: { fr: "$50\\text{ rad}\\cdot\\text{s}^{-1}$.", en: "$50\\text{ rad/s}$." } },
        { question: { fr: "Transformateur parfait de rapport $m = 0{,}5$ alimentant une charge $R_2 = 10\\,\\Omega$. Quelle est la résistance ramenée au primaire $R_1 = R_2 / m^2$ (en $\\Omega$) ?", en: "Ideal transformer ($m=0.5$) loaded by $R_2 = 10\\,\\Omega$: primary reflected resistance $R_2/m^2$ ($\\Omega$)?" }, answers: ["40"], hint: { fr: "$10 / 0{,}25$.", en: "$40$." }, solution: { fr: "$40\\,\\Omega$.", en: "$40\\,\\Omega$." } },
        { question: { fr: "Hacheur série avec $E = 48\\text{ V}$ et $\\langle u_s \\rangle = 12\\text{ V}$. Que vaut le rapport cyclique $\\alpha$ ?", en: "Buck converter ($E=48\\text{ V}, \\langle u_s \\rangle = 12\\text{ V}$): duty cycle $\\alpha$?" }, answers: ["0.25", "1/4"], hint: { fr: "$12 / 48$.", en: "$0.25$." }, solution: { fr: "$0{,}25$.", en: "$0.25$." } },
        { question: { fr: "Pour quelle valeur du rapport cyclique $\\alpha$ l'ondulation de courant $\\Delta i$ d'un hacheur série est-elle maximale ?", en: "At what duty cycle $\\alpha$ is buck-converter current ripple $\\Delta i$ maximal?" }, answers: ["0.5", "1/2"], hint: { fr: "Maximum de $\\alpha(1-\\alpha)$.", en: "$0.5$." }, solution: { fr: "$0{,}5$.", en: "$0.5$." } },
        { question: { fr: "Machine synchrone à $p = 1$ paire de pôles sur le réseau $50\\text{ Hz}$ : vitesse $N_s$ (en $\\text{tr}\\cdot\\text{min}^{-1}$) ?", en: "Synchronous speed $N_s$ (rpm) for $p=1$ pole pair at $50\\text{ Hz}$?" }, answers: ["3000"], hint: { fr: "$60 \\times 50 / 1$.", en: "$3000$." }, solution: { fr: "$3000\\text{ tr}\\cdot\\text{min}^{-1}$.", en: "$3000\\text{ rpm}$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-ondes-acoustique",
      title: {
        fr: "Ondes mécaniques : corde vibrante, acoustique et impédance",
        en: "Mechanical Waves: Vibrating String, Acoustics & Impedance"
      },
      subtitle: {
        fr: "Équation de d'Alembert, célérité $c = \\sqrt{T_0/\\mu}$ et $c_s = \\sqrt{\\gamma R T / M}$, impédance acoustique $Z = \\rho_0 c_s$, décibels",
        en: "Wave equation, string & sound speeds, acoustic impedance $Z = \\rho_0 c_s$, reflection & dB"
      },
      diagram: "corde-stationnaire",
      sections: [
        {
          title: {
            fr: "1. Corde vibrante, ondes acoustiques dans les fluides et impédance",
            en: "1. Vibrating String, Fluid Acoustic Waves & Acoustic Impedance"
          },
          content: {
            fr: "**1. Corde vibrante (tension $T_0$, masse linéique $\\mu$) :**\nLes petits déplacements transverses $y(x,t)$ obéissent à l'équation de d'Alembert avec la célérité :\n$$c = \\sqrt{\\frac{T_0}{\\mu}}.$$\nPour une corde de longueur $L$ fixée aux deux extrémités, les modes propres ont pour fréquences $f_n = n\\frac{c}{2L}$ ($n \\in \\mathbb{N}^*$). À une jonction de deux cordes d'impédances $Z_i = \\mu_i c_i = \\sqrt{\\mu_i T_0}$, le coefficient de réflexion en amplitude vaut $r = \\frac{Z_1 - Z_2}{Z_1 + Z_2}$.\n\n**2. Ondes acoustiques dans un fluide (surpression $p_1$, vitesse $v$) :**\n- **Célérité du son** (gaz parfait adiabatique) : $c_s = \\sqrt{\\frac{1}{\\rho_0 \\chi_S}} = \\sqrt{\\frac{\\gamma R T}{M}} \\approx 340\\text{ m}\\cdot\\text{s}^{-1}$ dans l'air à $20^\\circ\\text{C}$.\n- **Impédance acoustique** d'une onde plane progressive : $Z = \\frac{p_1}{v} = \\rho_0 c_s$.\n- **Réflexion/transmission énergétique** à une interface $(Z_1, Z_2)$ en incidence normale : $R = \\left(\\frac{Z_1 - Z_2}{Z_1 + Z_2}\\right)^2$ et $T = 1 - R = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$.\n- **Niveau sonore (dB) :** $L = 10\\log_{10}(I / I_0)$ avec $I_0 = 10^{-12}\\text{ W}\\cdot\\text{m}^{-2}$ et $I = \\frac{p_{1,\\max}^2}{2 Z}$.",
            en: "**1. Vibrating string:** transverse wave speed $c = \\sqrt{T_0/\\mu}$, fixed-end eigenfrequencies $f_n = n c/(2L)$, string impedance $Z = \\mu c$.\n**2. Acoustic waves in fluids:** sound speed $c_s = \\sqrt{1/(\\rho_0\\chi_S)} = \\sqrt{\\gamma R T / M}$, plane-wave acoustic impedance $Z = p_1/v = \\rho_0 c_s$.\nNormal-incidence energy reflection/transmission: $R = \\left(\\frac{Z_1 - Z_2}{Z_1 + Z_2}\\right)^2$, $T = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$. Sound level $L = 10\\log_{10}(I/I_0)$ ($I_0 = 10^{-12}\\text{ W/m}^2$)."
          },
          tip: {
            fr: "L'adaptation d'impédance ($Z_1 = Z_2$) annule toute réflexion ($R = 0, T = 1$). À l'inverse, entre l'air ($Z_1 \\approx 400$) et l'eau ($Z_2 \\approx 1{,}5\\times 10^6$), $Z_2 \\gg Z_1$, donc $R \\approx 99{,}9\\%$ : voilà pourquoi il faut du gel en échographie !",
            en: "Impedance matching ($Z_1 = Z_2$) gives zero reflection ($T = 1$). Between air and water/tissue, $Z_2 \\gg Z_1$ reflects $99.9\\%$—that's why ultrasound imaging needs coupling gel!"
          },
          formula: "$$c = \\sqrt{\\frac{T_0}{\\mu}} \\quad ; \\quad Z_{\\text{ac}} = \\rho_0 c_s \\quad ; \\quad R = \\left(\\frac{Z_1 - Z_2}{Z_1 + Z_2}\\right)^2 \\quad ; \\quad T = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}$$",
          example: {
            problem: {
              fr: "Une onde acoustique plane passe d'un milieu d'impédance $Z_1$ à un milieu d'impédance $Z_2 = 3 Z_1$ en incidence normale. Calculer les coefficients énergétiques de réflexion $R$ et de transmission $T$.",
              en: "A plane acoustic wave crosses from impedance $Z_1$ to $Z_2 = 3 Z_1$ at normal incidence. Compute energy reflectance $R$ and transmittance $T$."
            },
            steps: [
              {
                title: { fr: "Calculer le coefficient de réflexion $R$", en: "Compute reflectance $R$" },
                detail: { fr: "$R = \\left(\\frac{Z_1 - 3 Z_1}{Z_1 + 3 Z_1}\\right)^2 = \\left(\\frac{-2}{4}\\right)^2 = \\frac{1}{4} = 0{,}25$.", en: "$R = (-2/4)^2 = 0.25$." }
              },
              {
                title: { fr: "Déduire la transmission $T = 1 - R$", en: "Deduce transmittance $T = 1 - R$" },
                detail: { fr: "$T = 1 - 0{,}25 = 0{,}75$ (soit $75\\%$ de la puissance transmise).", en: "$T = 1 - 0.25 = 0.75$ ($75\\%$ transmitted)." }
              }
            ],
            conclusion: {
              fr: "$R = 0{,}25$ ($25\\%$) et $T = 0{,}75$ ($75\\%$).",
              en: "$R = 0.25$ and $T = 0.75$."
            }
          },
          exercises: [
            { question: { fr: "Célérité $c = \\sqrt{T_0/\\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) sur une corde tendue à $T_0 = 36\\text{ N}$ de masse linéique $\\mu = 0{,}01\\text{ kg}\\cdot\\text{m}^{-1}$ ?", en: "Wave speed $c = \\sqrt{T_0/\\mu}$ (m/s) for $T_0 = 36\\text{ N}, \\mu = 0.01\\text{ kg/m}$?" }, answers: ["60"], hint: { fr: "$\\sqrt{3600} = 60$.", en: "$\\sqrt{3600} = 60$." }, solution: { fr: "$60\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$60\\text{ m/s}$." } },
            { question: { fr: "Célérité $c = \\sqrt{T_0/\\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $T_0 = 100\\text{ N}$ et $\\mu = 0{,}01\\text{ kg}\\cdot\\text{m}^{-1}$ ?", en: "Wave speed (m/s) for $T_0 = 100\\text{ N}$ and $\\mu = 0.01\\text{ kg/m}$?" }, answers: ["100"], hint: { fr: "$\\sqrt{10000} = 100$.", en: "$100$." }, solution: { fr: "$100\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$100\\text{ m/s}$." } },
            { question: { fr: "Une corde de longueur $L = 0{,}5\\text{ m}$ où $c = 200\\text{ m}\\cdot\\text{s}^{-1}$ vibre entre deux points fixes. Fréquence fondamentale $f_1 = c/(2L)$ (en $\\text{Hz}$) ?", en: "Fixed string ($L = 0.5\\text{ m}, c = 200\\text{ m/s}$): fundamental frequency $f_1$ (Hz)?" }, answers: ["200"], hint: { fr: "$200 / (2 \\times 0{,}5)$.", en: "$200$." }, solution: { fr: "$200\\text{ Hz}$.", en: "$200\\text{ Hz}$." } },
            { question: { fr: "Pour la corde précédente ($f_1 = 200\\text{ Hz}$), quelle est la fréquence du 3ème harmonique $f_3$ (en $\\text{Hz}$) ?", en: "For the same string ($f_1 = 200\\text{ Hz}$), 3rd harmonic $f_3$ (Hz)?" }, answers: ["600"], hint: { fr: "$3 \\times 200$.", en: "$600$." }, solution: { fr: "$600\\text{ Hz}$.", en: "$600\\text{ Hz}$." } },
            { question: { fr: "Impédance acoustique $Z = \\rho_0 c_s$ (en $\\text{Pa}\\cdot\\text{s}\\cdot\\text{m}^{-1}$) pour $\\rho_0 = 1{,}2\\text{ kg}\\cdot\\text{m}^{-3}$ et $c_s = 350\\text{ m}\\cdot\\text{s}^{-1}$ ?", en: "Acoustic impedance $Z = \\rho_0 c_s$ for $\\rho_0 = 1.2\\text{ kg/m}^3, c_s = 350\\text{ m/s}$?" }, answers: ["420"], hint: { fr: "$1{,}2 \\times 350$.", en: "$420$." }, solution: { fr: "$420\\text{ Pa}\\cdot\\text{s}\\cdot\\text{m}^{-1}$.", en: "$420$." } },
            { question: { fr: "Réflexion acoustique entre $Z_1$ et $Z_2 = 2 Z_1$ : calculer le coefficient de réflexion énergétique $R = \\left(\\frac{Z_1 - Z_2}{Z_1 + Z_2}\\right)^2$ (fraction).", en: "Energy reflectance $R$ between $Z_1$ and $Z_2 = 2 Z_1$?" }, answers: ["1/9", "0.111"], hint: { fr: "$(-1/3)^2 = 1/9$.", en: "$1/9$." }, solution: { fr: "$1/9 \\approx 0{,}111$.", en: "$1/9$." } },
            { question: { fr: "Si la température absolue $T$ d'un gaz parfait est multipliée par $4$, par combien est multipliée la célérité du son $c_s = \\sqrt{\\gamma R T / M}$ ?", en: "Quadrupling absolute temperature $T$ of an ideal gas multiplies sound speed $c_s$ by?" }, answers: ["2"], hint: { fr: "$c_s \\propto \\sqrt{T}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } },
            { question: { fr: "Niveau sonore $L = 10\\log_{10}(I/I_0)$ (en $\\text{dB}$) pour $I = 10^{-5}\\text{ W}\\cdot\\text{m}^{-2}$ ($I_0 = 10^{-12}\\text{ W}\\cdot\\text{m}^{-2}$) ?", en: "Sound level $L$ (dB) for $I = 10^{-5}\\text{ W/m}^2$ ($I_0 = 10^{-12}$)?" }, answers: ["70"], hint: { fr: "$10\\log_{10}(10^7)$.", en: "$70$." }, solution: { fr: "$70\\text{ dB}$.", en: "$70\\text{ dB}$." } },
            { question: { fr: "De combien de décibels augmente le niveau sonore lorsqu'on multiplie l'intensité acoustique $I$ par $100$ ?", en: "By how many dB does sound level increase when intensity $I$ increases $100\\times$?" }, answers: ["20"], hint: { fr: "$10\\log_{10}(100) = 20\\text{ dB}$.", en: "$20$." }, solution: { fr: "$+20\\text{ dB}$.", en: "$20\\text{ dB}$." } },
            { question: { fr: "Une onde plane progressive a une surpression $p_1 = 2\\text{ Pa}$ dans un milieu d'impédance $Z = 400\\text{ SI}$. Calculer la vitesse particulaire $v = p_1/Z$ (en $\\text{mm}\\cdot\\text{s}^{-1}$).", en: "Plane acoustic wave ($p_1 = 2\\text{ Pa}, Z = 400\\text{ SI}$): particle velocity $v = p_1/Z$ (mm/s)?" }, answers: ["5"], hint: { fr: "$2 / 400 = 0{,}005\\text{ m/s} = 5\\text{ mm/s}$.", en: "$5$." }, solution: { fr: "$5\\text{ mm}\\cdot\\text{s}^{-1}$.", en: "$5\\text{ mm/s}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Célérité $c = \\sqrt{T_0/\\mu}$ (en $\\text{m}\\cdot\\text{s}^{-1}$) pour $T_0 = 144\\text{ N}$ et $\\mu = 0{,}04\\text{ kg}\\cdot\\text{m}^{-1}$ ?", en: "String wave speed (m/s) for $T_0=144\\text{ N}, \\mu=0.04\\text{ kg/m}$?" }, answers: ["60"], hint: { fr: "$144/0{,}04 = 3600 \\implies \\sqrt{3600} = 60$.", en: "$60$." }, solution: { fr: "$60\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$60\\text{ m/s}$." } },
        { question: { fr: "Corde de longueur $L = 1\\text{ m}$, célérité $c = 100\\text{ m}\\cdot\\text{s}^{-1}$ : fréquence fondamentale $f_1$ (en $\\text{Hz}$) ?", en: "Fixed string ($L=1\\text{ m}, c=100\\text{ m/s}$): fundamental $f_1$ (Hz)?" }, answers: ["50"], hint: { fr: "$100 / 2$.", en: "$50$." }, solution: { fr: "$50\\text{ Hz}$.", en: "$50\\text{ Hz}$." } },
        { question: { fr: "Réflexion acoustique avec $Z_2 = 5 Z_1$ : calculer $R = \\left(\\frac{Z_1 - Z_2}{Z_1 + Z_2}\\right)^2$ (en fraction).", en: "Acoustic reflectance $R$ for $Z_2 = 5 Z_1$?" }, answers: ["4/9", "0.444"], hint: { fr: "$(-4/6)^2 = (2/3)^2 = 4/9$.", en: "$4/9$." }, solution: { fr: "$4/9$.", en: "$4/9$." } },
        { question: { fr: "Intensité $I = 10^{-4}\\text{ W}\\cdot\\text{m}^{-2}$ ($I_0 = 10^{-12}$) : niveau sonore $L$ (en $\\text{dB}$) ?", en: "Sound level (dB) for $I = 10^{-4}\\text{ W/m}^2$?" }, answers: ["80"], hint: { fr: "$10\\log_{10}(10^8)$.", en: "$80$." }, solution: { fr: "$80\\text{ dB}$.", en: "$80\\text{ dB}$." } },
        { question: { fr: "Si on quadruple la tension $T_0$ d'une corde vibrante, par combien est multipliée sa fréquence fondamentale $f_1$ ?", en: "Quadrupling string tension $T_0$ multiplies fundamental frequency $f_1$ by?" }, answers: ["2"], hint: { fr: "$f_1 \\propto c \\propto \\sqrt{T_0}$.", en: "$2$." }, solution: { fr: "$2$.", en: "$2$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-thermo-indus",
      title: {
        fr: "Transferts thermiques (Fourier) et thermodynamique industrielle",
        en: "Heat Transfer (Fourier) & Industrial Thermodynamics"
      },
      subtitle: {
        fr: "1er principe industriel $\\Delta h = w_u + q$, tuyères, turbines, compresseurs, échangeurs et cycles de Rankine / Beau de Rochas",
        en: "Steady-flow energy equation $\\Delta h = w_u + q$, turbines, compressors, heat exchangers & power cycles"
      },
      diagram: "carnot",
      sections: [
        {
          title: {
            fr: "1. Premier principe en écoulement permanent et machines industrielles",
            en: "1. Steady-Flow First Law & Industrial Thermal Systems"
          },
          content: {
            fr: "**1. Premier principe industriel (système ouvert en régime permanent, débit massique $D_m$) :**\nEntre l'entrée $1$ et la sortie $2$, le bilan massique d'enthalpie $h = u + Pv$ s'écrit :\n$$\\Delta\\left(h + \\frac{1}{2}c^2 + g z\\right) = w_u + q \\qquad (\\mathcal{P}_u = D_m\\,w_u, \\quad \\Phi = D_m\\,q).$$\n- **Détente de Joule-Thomson (vanne/détendeur adiabatique, $w_u = 0, q = 0$) :** $\\Delta h = 0$ (isenthalpique).\n- **Turbine / compresseur adiabatique :** $w_u = \\Delta h = c_p(T_2 - T_1)$ (pour un GP). En détente adiabatique réversible (isentropique), $T_2 / T_1 = (P_2 / P_1)^{(\\gamma - 1)/\\gamma}$.\n- **Tuyère adiabatique ($w_u = 0, q = 0$) :** $\\Delta\\left(h + \\frac{1}{2}c^2\\right) = 0$ (conversion d'enthalpie en énergie cinétique).\n\n**2. Cycles moteurs industriels & échangeurs :**\n- **Moteur essence (Beau de Rochas / Otto)** de taux de compression volumétrique $\\tau = V_{\\max}/V_{\\min}$ : $\\eta_{\\text{Otto}} = 1 - \\frac{1}{\\tau^{\\gamma - 1}}$.\n- **Échangeur thermique et conduction (Fourier) :** $\\Phi = D_m c_p \\Delta T = \\frac{\\Delta T}{R_{th}}$ ; les échangeurs à **contre-courant** maximisent l'efficacité.",
            en: "**1. Steady-flow energy equation (open system, mass flow $D_m$):**\n$$\\Delta\\left(h + \\frac{1}{2}c^2 + gz\\right) = w_u + q, \\quad \\mathcal{P}_u = D_m w_u.$$\n- **Throttling valve (Joule-Thomson):** isenthalpic ($\\Delta h = 0$).\n- **Adiabatic turbine/compressor (ideal gas):** $w_u = c_p(T_2 - T_1)$.\n- **Adiabatic nozzle:** $\\Delta(h + \\frac{1}{2}c^2) = 0$.\n**2. Otto cycle efficiency:** $\\eta = 1 - \\tau^{1-\\gamma}$ (compression ratio $\\tau = V_{\\max}/V_{\\min}$). Heat exchangers follow $\\Phi = D_m c_p \\Delta T$."
          },
          tip: {
            fr: "Dans une machine ouverte (turbine, compresseur, chaudière), c'est l'**enthalpie** $\\Delta h$ (et jamais $\\Delta u$ !) qui apparaît dans le premier principe, car le travail de transvasement $P_1 v_1 - P_2 v_2$ est déjà intégré dans $h = u + Pv$ !",
            en: "In open steady-flow devices (turbines, compressors, boilers), always use **enthalpy** $\\Delta h$ (not $\\Delta u$), since flow work $P_1 v_1 - P_2 v_2$ is built into $h = u + Pv$!"
          },
          formula: "$$\\Delta\\left(h + \\frac{1}{2}c^2 + g z\\right) = w_u + q \\quad ; \\quad \\mathcal{P}_u = D_m w_u \\quad ; \\quad \\eta_{\\text{Otto}} = 1 - \\frac{1}{\\tau^{\\gamma - 1}}$$",
          example: {
            problem: {
              fr: "Une turbine à gaz adiabatique reçoit un débit $D_m = 5\\text{ kg}\\cdot\\text{s}^{-1}$ d'air ($c_p = 1000\\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) entrant à $T_1 = 900\\text{ K}$ et sortant à $T_2 = 600\\text{ K}$ (variations de $c^2$ et $z$ négligées). Calculer le travail utile massique $w_u$ et la puissance mécanique fournie $|\\mathcal{P}_u|$.",
              en: "An adiabatic gas turbine takes $D_m = 5\\text{ kg/s}$ of air ($c_p = 1000\\text{ J/(kg}\\cdot\\text{K)}$) from $T_1 = 900\\text{ K}$ to $T_2 = 600\\text{ K}$. Find specific work $w_u$ and output power $|\\mathcal{P}_u|$."
            },
            steps: [
              {
                title: { fr: "Appliquer le 1er principe industriel ($q = 0$)", en: "Apply steady-flow 1st law ($q = 0$)" },
                detail: { fr: "$w_u = \\Delta h = c_p(T_2 - T_1) = 1000 \\times (600 - 900) = -300\\text{ kJ}\\cdot\\text{kg}^{-1}$ (négatif car fourni par le fluide).", en: "$w_u = 1000(600 - 900) = -300\\text{ kJ/kg}$." }
              },
              {
                title: { fr: "Calculer la puissance mécanique fournie $|\\mathcal{P}_u|$", en: "Compute mechanical power output" },
                detail: { fr: "$|\\mathcal{P}_u| = D_m |w_u| = 5 \\times 300\\text{ kW} = 1500\\text{ kW} = 1{,}5\\text{ MW}$.", en: "$|\\mathcal{P}_u| = 5 \\times 300 = 1500\\text{ kW} = 1.5\\text{ MW}$." }
              }
            ],
            conclusion: {
              fr: "$w_u = -300\\text{ kJ}\\cdot\\text{kg}^{-1}$ et la turbine délivre $1{,}5\\text{ MW}$.",
              en: "$w_u = -300\\text{ kJ/kg}$ and power output is $1.5\\text{ MW}$."
            }
          },
          exercises: [
            { question: { fr: "Lors d'une détente de Joule-Thomson (vanne adiabatique, $w_u = 0, q = 0$), que vaut la variation d'enthalpie massique $\\Delta h$ ?", en: "In an adiabatic Joule-Thomson throttling valve, what is $\\Delta h$?" }, answers: ["0"], hint: { fr: "Détente isenthalpique.", en: "$0$." }, solution: { fr: "$0$.", en: "$0$." } },
            { question: { fr: "Un compresseur adiabatique comprime $D_m = 2\\text{ kg}\\cdot\\text{s}^{-1}$ d'air ($c_p = 1000\\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) de $300\\text{ K}$ à $450\\text{ K}$. Puissance mécanique reçue $\\mathcal{P}_u$ (en $\\text{kW}$) ?", en: "Adiabatic compressor ($D_m = 2\\text{ kg/s}, c_p = 1000$) heats air from $300\\text{ K}$ to $450\\text{ K}$: input power (kW)?" }, answers: ["300"], hint: { fr: "$2 \\times 1000 \\times 150 = 300\\,000\\text{ W}$.", en: "$300\\text{ kW}$." }, solution: { fr: "$300\\text{ kW}$.", en: "$300\\text{ kW}$." } },
            { question: { fr: "Une chaudière chauffe $D_m = 4\\text{ kg}\\cdot\\text{s}^{-1}$ d'eau ($c = 4000\\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) de $\\Delta T = 50\\text{ K}$ sans travail utile. Puissance thermique $\\Phi$ (en $\\text{kW}$) ?", en: "Boiler heats $D_m = 4\\text{ kg/s}$ of water ($c = 4000$) by $\\Delta T = 50\\text{ K}$: heat power $\\Phi$ (kW)?" }, answers: ["800"], hint: { fr: "$4 \\times 4000 \\times 50 = 800\\,000\\text{ W}$.", en: "$800\\text{ kW}$." }, solution: { fr: "$800\\text{ kW}$.", en: "$800\\text{ kW}$." } },
            { question: { fr: "Tuyère adiabatique : un gaz entre à vitesse négligeable et sa variation d'enthalpie vaut $\\Delta h = -20\\text{ kJ}\\cdot\\text{kg}^{-1}$. Calculer la vitesse de sortie $c_2 = \\sqrt{-2\\Delta h}$ (en $\\text{m}\\cdot\\text{s}^{-1}$).", en: "Adiabatic nozzle ($\\Delta h = -20\\text{ kJ/kg}$, $c_1 \\approx 0$): exit speed $c_2$ (m/s)?" }, answers: ["200"], hint: { fr: "$\\sqrt{2 \\times 20000} = \\sqrt{40000}$.", en: "$200$." }, solution: { fr: "$200\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$200\\text{ m/s}$." } },
            { question: { fr: "Rendement de Beau de Rochas (Otto) $\\eta = 1 - \\tau^{1-\\gamma}$ pour $\\tau = 4$ et $\\gamma = 1{,}5$ ?", en: "Otto cycle efficiency $\\eta = 1 - \\tau^{1-\\gamma}$ for $\\tau = 4$ and $\\gamma = 1.5$?" }, answers: ["0.5", "1/2"], hint: { fr: "$1 - 4^{-0.5} = 1 - 1/2$.", en: "$0.5$." }, solution: { fr: "$0{,}5$ ($50\\%$).", en: "$0.5$." } },
            { question: { fr: "Rendement isentropique d'une turbine : si la détente réelle fournit $w_{\\text{réel}} = -240\\text{ kJ}\\cdot\\text{kg}^{-1}$ et la détente isentropique $w_{\\text{is}} = -300\\text{ kJ}\\cdot\\text{kg}^{-1}$, que vaut $\\eta_{\\text{is}} = w_{\\text{réel}} / w_{\\text{is}}$ ?", en: "Isentropic turbine efficiency $w_{\\text{real}}/w_{\\text{is}}$ for $-240$ vs $-300\\text{ kJ/kg}$?" }, answers: ["0.8", "4/5"], hint: { fr: "$240 / 300$.", en: "$0.8$." }, solution: { fr: "$0{,}8$.", en: "$0.8$." } },
            { question: { fr: "Une conduite cylindrique perd $\\Phi = 400\\text{ W}$ pour $\\Delta T = 80\\text{ K}$. Calculer sa résistance thermique $R_{th}$ (en $\\text{K}\\cdot\\text{W}^{-1}$).", en: "Pipe loses $\\Phi = 400\\text{ W}$ for $\\Delta T = 80\\text{ K}$: thermal resistance $R_{th}$ (K/W)?" }, answers: ["0.2", "1/5"], hint: { fr: "$80 / 400$.", en: "$0.2$." }, solution: { fr: "$0{,}2\\text{ K}\\cdot\\text{W}^{-1}$.", en: "$0.2$." } },
            { question: { fr: "Dans un condenseur de centrale, de la vapeur saturée ($L_v = 2200\\text{ kJ}\\cdot\\text{kg}^{-1}$) se condense au débit $D_m = 2\\text{ kg}\\cdot\\text{s}^{-1}$. Puissance thermique cédée $|\\Phi|$ (en $\\text{kW}$) ?", en: "Condenser condenses $2\\text{ kg/s}$ of steam ($L_v = 2200\\text{ kJ/kg}$): rejected heat power (kW)?" }, answers: ["4400"], hint: { fr: "$2 \\times 2200$.", en: "$4400$." }, solution: { fr: "$4400\\text{ kW}$.", en: "$4400\\text{ kW}$." } },
            { question: { fr: "Moteur ditherme de centrale recevant $1000\\text{ MW}$ thermiques et rejetant $650\\text{ MW}$ à la rivière. Calculer son rendement réel $\\eta$.", en: "Power plant absorbs $1000\\text{ MW}$ heat and rejects $650\\text{ MW}$: thermal efficiency $\\eta$?" }, answers: ["0.35", "7/20"], hint: { fr: "$(1000 - 650) / 1000$.", en: "$0.35$." }, solution: { fr: "$0{,}35$ ($35\\%$).", en: "$0.35$." } },
            { question: { fr: "Dans un cycle frigorifique de puissance frigorifique $\\Phi_F = 12\\text{ kW}$ et de puissance compresseur $\\mathcal{P}_u = 3\\text{ kW}$, calculer la puissance rejetée au condenseur $|\\Phi_C|$ (en $\\text{kW}$).", en: "Refrigeration cycle absorbs $12\\text{ kW}$ cold heat with $3\\text{ kW}$ compressor power: condenser heat rejected (kW)?" }, answers: ["15"], hint: { fr: "$|\\Phi_C| = \\Phi_F + \\mathcal{P}_u$.", en: "$15$." }, solution: { fr: "$15\\text{ kW}$.", en: "$15\\text{ kW}$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Turbine adiabatique : $D_m = 3\\text{ kg}\\cdot\\text{s}^{-1}$, $c_p = 1000$, $T_1 = 800\\text{ K}, T_2 = 600\\text{ K}$. Puissance fournie $|\\mathcal{P}_u|$ (en $\\text{kW}$) ?", en: "Adiabatic turbine ($D_m=3, c_p=1000, T_1=800, T_2=600$): power output (kW)?" }, answers: ["600"], hint: { fr: "$3 \\times 1000 \\times 200$.", en: "$600$." }, solution: { fr: "$600\\text{ kW}$.", en: "$600\\text{ kW}$." } },
        { question: { fr: "Tuyère adiabatique : $\\Delta h = -80\\text{ kJ}\\cdot\\text{kg}^{-1}$, $c_1 = 0$. Vitesse de sortie $c_2$ (en $\\text{m}\\cdot\\text{s}^{-1}$) ?", en: "Nozzle ($\\Delta h = -80\\text{ kJ/kg}, c_1 = 0$): exit speed $c_2$ (m/s)?" }, answers: ["400"], hint: { fr: "$\\sqrt{160000} = 400$.", en: "$400$." }, solution: { fr: "$400\\text{ m}\\cdot\\text{s}^{-1}$.", en: "$400\\text{ m/s}$." } },
        { question: { fr: "Rendement Otto $1 - \\tau^{1-\\gamma}$ pour $\\tau = 9$ et $\\gamma = 1{,}5$ (en fraction ou décimal) ?", en: "Otto efficiency for $\\tau = 9$ and $\\gamma = 1.5$?" }, answers: ["2/3", "0.667"], hint: { fr: "$1 - 9^{-0.5} = 1 - 1/3$.", en: "$2/3$." }, solution: { fr: "$2/3 \\approx 66{,}7\\%$.", en: "$2/3$." } },
        { question: { fr: "Dans un détendeur adiabatique ($w_u = 0, q = 0$) d'un gaz parfait ($h = c_p T$), quelle est la variation de température $\\Delta T$ ?", en: "Temperature change $\\Delta T$ of an ideal gas across a Joule-Thomson throttling valve?" }, answers: ["0"], hint: { fr: "$\\Delta h = c_p \\Delta T = 0$.", en: "$0$." }, solution: { fr: "$0\\text{ K}$.", en: "$0\\text{ K}$." } },
        { question: { fr: "Une pompe à chaleur prélève $\\Phi_F = 6\\text{ kW}$ à l'extérieur et consomme $\\mathcal{P}_u = 2\\text{ kW}$. Quel est son $\\text{COP} = |\\Phi_C|/\\mathcal{P}_u$ ?", en: "Heat pump extracts $6\\text{ kW}$ outside using $2\\text{ kW}$ work: find its COP." }, answers: ["4"], hint: { fr: "$|\\Phi_C| = 6 + 2 = 8\\text{ kW}$, $\\text{COP} = 8/2$.", en: "$4$." }, solution: { fr: "$4$.", en: "$4$." } }
      ]
    }
  },
  {
    yearId: "psi",
    themeId: "psi-pc-core",
    chapter: {
      id: "psi-pc-chimie-corrosion",
      title: {
        fr: "Chimie PSI : cinétique, corrosion, piles Nernst et diagrammes E-pH",
        en: "PSI Chemistry: Kinetics, Corrosion, Nernst Cells & Pourbaix Diagrams"
      },
      subtitle: {
        fr: "Loi de Nernst, diagrammes potentiel-pH (immunité, corrosion, passivation), courbes intensité-potentiel et protection",
        en: "Nernst equation, E-pH Pourbaix domains, current-potential curves & cathodic protection"
      },
      diagram: "diagramme-eph",
      sections: [
        {
          title: {
            fr: "1. Loi de Nernst, diagrammes E-pH et corrosion électrochimique des métaux",
            en: "1. Nernst Equation, Pourbaix Diagrams & Electrochemical Corrosion"
          },
          content: {
            fr: "**1. Loi de Nernst (à $298\\text{ K}$, $\\frac{RT}{F}\\ln 10 \\approx 0{,}06\\text{ V}$) :**\nPour un couple $\\alpha\\,\\text{Ox} + n\\,\\text{e}^- + m\\,\\text{H}^+ = \\beta\\,\\text{Red} + p\\,\\text{H}_2\\text{O}$ :\n$$E = E^\\circ + \\frac{0{,}06}{n}\\log_{10}\\left(\\frac{a(\\text{Ox})^\\alpha\\,a(\\text{H}^+)^m}{a(\\text{Red})^\\beta}\\right) = E^\\circ - 0{,}06\\frac{m}{n}\\,\\text{pH} + \\frac{0{,}06}{n}\\log_{10}\\left(\\frac{a(\\text{Ox})^\\alpha}{a(\\text{Red})^\\beta}\\right).$$\n- Une pile débite tant que $e = E_+ - E_- > 0$ ; la quantité d'électricité maximale vaut $Q_{\\max} = n(\\text{e}^-)\\mathcal{F}$ ($\\mathcal{F} \\approx 96500\\text{ C}\\cdot\\text{mol}^{-1}$).\n\n**2. Diagramme potentiel-pH ($E$-pH, Pourbaix) et corrosion :**\n- **Immunité :** le métal $\\text{M(s)}$ est thermodynamiquement stable ($E$ bas).\n- **Corrosion :** ions dissous ($\\text{Fe}^{2+}, \\text{Fe}^{3+}$) stables (milieu acide et oxydant).\n- **Passivation :** couche solide protectrice d'oxyde/hydroxyde ($\\text{Fe(OH)}_3$, $\\text{Al}_2\\text{O}_3$).\n- **Protection contre la corrosion :** revêtement isolant, **anode sacrificielle** (ex. zinc $E^\\circ = -0{,}76\\text{ V}$ protégeant le fer $E^\\circ = -0{,}44\\text{ V}$), ou protection cathodique par courant imposé.\n- **Cinétique électrochimique :** les courbes $i(E)$ (courant-potentiel) déterminent le potentiel mixte $E_{\\text{corr}}$ et le courant de corrosion $I_{\\text{corr}}$ (vitesse de corrosion).",
            en: "**1. Nernst equation at $298\\text{ K}$ ($0.06\\text{ V}$ per decade):**\n$$E = E^\\circ - 0.06\\frac{m}{n}\\,\\text{pH} + \\frac{0.06}{n}\\log_{10}\\left(\\frac{a(\\text{Ox})^\\alpha}{a(\\text{Red})^\\beta}\\right).$$\n**2. Pourbaix ($E$-pH) diagrams & corrosion:**\n- **Immunity:** solid metal $\\text{M(s)}$ is stable.\n- **Corrosion:** dissolved cations ($\\text{Fe}^{2+}, \\text{Fe}^{3+}$) dominate.\n- **Passivation:** protective solid oxide/hydroxide layer.\n- **Protection:** sacrificial anode (more negative $E^\\circ$, e.g. Zn protecting Fe) or impressed-current cathodic protection; $i(E)$ curves give $E_{\\text{corr}}$ and corrosion current $I_{\\text{corr}}$."
          },
          tip: {
            fr: "Sur un diagramme $E$-pH, les deux droites de stabilité de l'eau ($\\text{O}_2/\\text{H}_2\\text{O}$ à $1{,}23 - 0{,}06\\,\\text{pH}$ et $\\text{H}^+/\\text{H}_2$ à $-0{,}06\\,\\text{pH}$) ont toutes les deux une pente de **$-0{,}06\\text{ V/pH}$** !",
            en: "On any $E$-pH diagram, both water stability lines ($\\text{O}_2/\\text{H}_2\\text{O}$ and $\\text{H}^+/\\text{H}_2$) share the exact same slope of **$-0.06\\text{ V/pH}$**!"
          },
          formula: "$$E = E^\\circ + \\frac{0{,}06}{n}\\log_{10}\\left(\\frac{\\text{Ox}}{\\text{Red}}\\right) \\quad ; \\quad \\text{Pente} = -0{,}06\\frac{m}{n}\\text{ V/pH} \\quad ; \\quad \\Delta_r G^\\circ = -n\\mathcal{F}\\Delta E^\\circ$$",
          example: {
            problem: {
              fr: "Pour le couple $\\text{Fe}^{2+}/\\text{Fe}$ ($E^\\circ = -0{,}44\\text{ V}$, $n = 2$), calculer le potentiel $E$ pour une concentration de tracé $C_{\\text{tr}} = 10^{-6}\\text{ mol}\\cdot\\text{L}^{-1}$, puis déterminer la pente (en $\\text{V/pH}$) de la frontière $\\text{Fe(OH)}_3(\\text{s}) / \\text{Fe}^{2+}$ ($\\text{Fe(OH)}_3 + 3\\text{H}^+ + \\text{e}^- = \\text{Fe}^{2+} + 3\\text{H}_2\\text{O}$).",
              en: "For $\\text{Fe}^{2+}/\\text{Fe}$ ($E^\\circ = -0.44\\text{ V}, n = 2$), find $E$ at $C_{\\text{tr}} = 10^{-6}\\text{ mol/L}$, and the slope (V/pH) of the $\\text{Fe(OH)}_3/\\text{Fe}^{2+}$ boundary ($m=3, n=1$)."
            },
            steps: [
              {
                title: { fr: "Appliquer la loi de Nernst à $\\text{Fe}^{2+}/\\text{Fe}$", en: "Apply Nernst to $\\text{Fe}^{2+}/\\text{Fe}$" },
                detail: { fr: "$E = -0{,}44 + \\frac{0{,}06}{2}\\log_{10}(10^{-6}) = -0{,}44 - 0{,}18 = -0{,}62\\text{ V}$.", en: "$E = -0.44 + 0.03(-6) = -0.62\\text{ V}$." }
              },
              {
                title: { fr: "Calculer la pente de la frontière $\\text{Fe(OH)}_3 / \\text{Fe}^{2+}$", en: "Compute boundary slope" },
                detail: { fr: "Avec $m = 3$ protons et $n = 1$ électron : pente $= -0{,}06 \\times \\frac{3}{1} = -0{,}18\\text{ V/pH}$.", en: "With $m=3, n=1$: slope $= -0.06 \\times 3/1 = -0.18\\text{ V/pH}$." }
              }
            ],
            conclusion: {
              fr: "$E = -0{,}62\\text{ V}$ et la pente vaut $-0{,}18\\text{ V/pH}$.",
              en: "$E = -0.62\\text{ V}$ and slope $= -0.18\\text{ V/pH}$."
            }
          },
          exercises: [
            { question: { fr: "Potentiel $E$ (en $\\text{V}$) du couple $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ = 0{,}34\\text{ V}, n = 2$) pour $[\\text{Cu}^{2+}] = 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$ ?", en: "Potential $E$ (V) of $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ=0.34\\text{ V}, n=2$) at $[\\text{Cu}^{2+}] = 10^{-2}$?" }, answers: ["0.28"], hint: { fr: "$0{,}34 + 0{,}03 \\times (-2)$.", en: "$0.28$." }, solution: { fr: "$0{,}28\\text{ V}$.", en: "$0.28\\text{ V}$." } },
            { question: { fr: "F.é.m. standard $e^\\circ = E^\\circ_+ - E^\\circ_-$ (en $\\text{V}$) de la pile Daniell ($E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = 0{,}34\\text{ V}$, $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0{,}76\\text{ V}$) ?", en: "Standard emf (V) of Daniell cell ($0.34\\text{ V}$ vs $-0.76\\text{ V}$)?" }, answers: ["1.1", "1.10"], hint: { fr: "$0{,}34 - (-0{,}76)$.", en: "$1.1\\text{ V}$." }, solution: { fr: "$1{,}10\\text{ V}$.", en: "$1.10\\text{ V}$." } },
            { question: { fr: "Pente (en $\\text{V/pH}$) de la droite $\\text{H}^+/\\text{H}_2$ ($2\\text{H}^+ + 2\\text{e}^- = \\text{H}_2$) sur un diagramme $E$-pH à $298\\text{ K}$ ?", en: "Slope (V/pH) of the $\\text{H}^+/\\text{H}_2$ line on an $E$-pH diagram at $298\\text{ K}$?" }, answers: ["-0.06"], hint: { fr: "$-0{,}06 \\times (2/2)$.", en: "$-0.06$." }, solution: { fr: "$-0{,}06\\text{ V/pH}$.", en: "$-0.06\\text{ V/pH}$." } },
            { question: { fr: "Potentiel de la droite $\\text{H}^+/\\text{H}_2$ ($E = -0{,}06\\,\\text{pH}$, en $\\text{V}$) à $\\text{pH} = 7$ ?", en: "Potential of $\\text{H}^+/\\text{H}_2$ ($E = -0.06\\,\\text{pH}$, in V) at $\\text{pH} = 7$?" }, answers: ["-0.42"], hint: { fr: "$-0{,}06 \\times 7$.", en: "$-0.42$." }, solution: { fr: "$-0{,}42\\text{ V}$.", en: "$-0.42\\text{ V}$." } },
            { question: { fr: "Constante d'équilibre $\\log_{10} K^\\circ = \\frac{n\\Delta E^\\circ}{0{,}06}$ pour $n = 2$ et $\\Delta E^\\circ = 0{,}30\\text{ V}$ ?", en: "Compute $\\log_{10} K^\\circ = n\\Delta E^\\circ / 0.06$ for $n=2, \\Delta E^\\circ = 0.30\\text{ V}$." }, answers: ["10"], hint: { fr: "$2 \\times 0{,}30 / 0{,}06 = 10$.", en: "$10$." }, solution: { fr: "$10$ (soit $K^\\circ = 10^{10}$).", en: "$10$." } },
            { question: { fr: "Quelle est la pente (en $\\text{V/pH}$) d'une frontière acide-base sans échange d'électrons (ex. $\\text{Fe}^{3+}/\\text{Fe(OH)}_3$) : droite verticale (1) ou horizontale (0) ?", en: "Is a pure acid-base/precipitation boundary (no electrons, e.g. $\\text{Fe}^{3+}/\\text{Fe(OH)}_3$) vertical (1) or horizontal (0)?" }, answers: ["1"], hint: { fr: "Dépend uniquement du pH : droite verticale.", en: "$1$ (vertical)." }, solution: { fr: "$1$ (droite verticale).", en: "$1$." } },
            { question: { fr: "Précipitation de $\\text{Fe(OH)}_2$ ($K_s = 10^{-15}$) à $C_{\\text{tr}} = 10^{-1}\\text{ mol}\\cdot\\text{L}^{-1}$ : à quel pH débute la précipitation ($[\\text{HO}^-] = \\sqrt{K_s/C_{\\text{tr}}}$) ?", en: "At what pH does $\\text{Fe(OH)}_2$ ($K_s = 10^{-15}$) precipitate for $[\\text{Fe}^{2+}] = 10^{-1}\\text{ mol/L}$?" }, answers: ["7"], hint: { fr: "$[\\text{HO}^-] = \\sqrt{10^{-14}} = 10^{-7} \\implies \\text{pH} = 7$.", en: "$7$." }, solution: { fr: "$\\text{pH} = 7$.", en: "$7$." } },
            { question: { fr: "Pour protéger une coque en acier ($E^\\circ = -0{,}44\\text{ V}$) par anode sacrificielle, choisit-on du zinc ($-0{,}76\\text{ V}$, répondre 1) ou du cuivre ($+0{,}34\\text{ V}$, répondre 0) ?", en: "To protect steel ($-0.44\\text{ V}$) via sacrificial anode, choose zinc ($-0.76\\text{ V}$, answer 1) or copper ($+0.34\\text{ V}$, answer 0)?" }, answers: ["1"], hint: { fr: "Il faut un métal plus réducteur ($E^\\circ$ plus bas) qui s'oxyde à la place du fer.", en: "$1$ (zinc)." }, solution: { fr: "$1$ (zinc).", en: "$1$ (zinc)." } },
            { question: { fr: "Un courant de corrosion $I_{\\text{corr}} = 0{,}2\\text{ A}$ oxyde du fer ($\\text{Fe} \\to \\text{Fe}^{2+} + 2\\text{e}^-$) pendant $t = 965\\text{ s}$ ($\\mathcal{F} = 96500\\text{ C}\\cdot\\text{mol}^{-1}$). Quantité de fer oxydé $n = \\frac{I t}{2\\mathcal{F}}$ (en $\\text{mmol}$) ?", en: "Corrosion current $I = 0.2\\text{ A}$ for $965\\text{ s}$ ($\\text{Fe} \\to \\text{Fe}^{2+} + 2\\text{e}^-$, $\\mathcal{F}=96500$): oxidized Fe (mmol)?" }, answers: ["1"], hint: { fr: "$(0{,}2 \\times 965) / (2 \\times 96500) = 10^{-3}\\text{ mol}$.", en: "$1\\text{ mmol}$." }, solution: { fr: "$1\\text{ mmol}$.", en: "$1\\text{ mmol}$." } },
            { question: { fr: "Dans une cinétique d'ordre 1 ($[\\text{A}](t) = [\\text{A}]_0 e^{-kt}$) de temps de demi-réaction $t_{1/2} = 10\\text{ min}$, quelle fraction de $[\\text{A}]_0$ reste-t-il après $20\\text{ min}$ ?", en: "First-order reaction with $t_{1/2} = 10\\text{ min}$: fraction of reactant remaining after $20\\text{ min}$?" }, answers: ["0.25", "1/4"], hint: { fr: "$20\\text{ min} = 2 t_{1/2} \\implies (1/2)^2$.", en: "$0.25$." }, solution: { fr: "$0{,}25$ ($1/4$).", en: "$0.25$." } }
          ]
        }
      ],
      conclusionTest: [
        { question: { fr: "Potentiel $E$ (en $\\text{V}$) de $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($E^\\circ = 0{,}77\\text{ V}, n = 1$) si $[\\text{Fe}^{3+}] / [\\text{Fe}^{2+}] = 100$ ?", en: "Potential $E$ (V) of $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ ($E^\\circ=0.77\\text{ V}, n=1$) when $[\\text{Fe}^{3+}]/[\\text{Fe}^{2+}] = 100$?" }, answers: ["0.89"], hint: { fr: "$0{,}77 + 0{,}06 \\times 2$.", en: "$0.89$." }, solution: { fr: "$0{,}89\\text{ V}$.", en: "$0.89\\text{ V}$." } },
        { question: { fr: "Potentiel de la droite $\\text{O}_2/\\text{H}_2\\text{O}$ ($E = 1{,}23 - 0{,}06\\,\\text{pH}$, en $\\text{V}$) à $\\text{pH} = 5$ ?", en: "Potential of $\\text{O}_2/\\text{H}_2\\text{O}$ ($1.23 - 0.06\\,\\text{pH}$, in V) at $\\text{pH} = 5$?" }, answers: ["0.93"], hint: { fr: "$1{,}23 - 0{,}30$.", en: "$0.93$." }, solution: { fr: "$0{,}93\\text{ V}$.", en: "$0.93\\text{ V}$." } },
        { question: { fr: "Pente (en $\\text{V/pH}$) du couple $\\text{MnO}_4^-/\\text{Mn}^{2+}$ ($m = 8\\text{ H}^+, n = 5\\text{ e}^-$) à $298\\text{ K}$ ?", en: "Slope (V/pH) of $\\text{MnO}_4^-/\\text{Mn}^{2+}$ ($m=8, n=5$) at $298\\text{ K}$?" }, answers: ["-0.096"], hint: { fr: "$-0{,}06 \\times 8 / 5 = -0{,}096$.", en: "$-0.096$." }, solution: { fr: "$-0{,}096\\text{ V/pH}$.", en: "$-0.096$." } },
        { question: { fr: "Pour $\\Delta E^\\circ = 0{,}18\\text{ V}$ et $n = 2$, que vaut $\\log_{10} K^\\circ = n\\Delta E^\\circ / 0{,}06$ ?", en: "Compute $\\log_{10} K^\\circ$ for $\\Delta E^\\circ = 0.18\\text{ V}, n = 2$." }, answers: ["6"], hint: { fr: "$2 \\times 0{,}18 / 0{,}06$.", en: "$6$." }, solution: { fr: "$6$.", en: "$6$." } },
        { question: { fr: "Dans un diagramme $E$-pH, le domaine où le métal solide $\\text{Fe(s)}$ est stable s'appelle : immunité (1) ou passivation (0) ?", en: "On an $E$-pH diagram, the domain where solid metal $\\text{Fe(s)}$ is stable is immunity (1) or passivation (0)?" }, answers: ["1"], hint: { fr: "Immunité = métal pur stable ; passivation = oxyde/hydroxyde protecteur.", en: "$1$ (immunity)." }, solution: { fr: "$1$ (immunité).", en: "$1$ (immunity)." } }
      ]
    }
  }
];
