// Rank System: Fer -> Légende (I, II, III divisions + Légende apex) using XP
window.RankSystem = (function() {
  const TIERS = [
    {
      key: "fer",
      name: { fr: "Fer", en: "Iron" },
      primary: "#8a8f98",
      secondary: "#4b4f58",
      glow: "#9ca3af",
      accent: "#d1d5db",
      divisions: 3
    },
    {
      key: "bronze",
      name: { fr: "Bronze", en: "Bronze" },
      primary: "#c98549",
      secondary: "#6e421d",
      glow: "#e59d5c",
      accent: "#fbd3a7",
      divisions: 3
    },
    {
      key: "argent",
      name: { fr: "Argent", en: "Silver" },
      primary: "#cbd5e1",
      secondary: "#64748b",
      glow: "#e2e8f0",
      accent: "#ffffff",
      divisions: 3
    },
    {
      key: "or",
      name: { fr: "Or", en: "Gold" },
      primary: "#f5b82e",
      secondary: "#946109",
      glow: "#fcd34d",
      accent: "#fef08a",
      divisions: 3
    },
    {
      key: "platine",
      name: { fr: "Platine", en: "Platinum" },
      primary: "#2ec4d6",
      secondary: "#0f6170",
      glow: "#5eead4",
      accent: "#cffafe",
      divisions: 3
    },
    {
      key: "diamant",
      name: { fr: "Diamant", en: "Diamond" },
      primary: "#b56bff",
      secondary: "#5b21b6",
      glow: "#d8b4fe",
      accent: "#f5d0fe",
      divisions: 3
    },
    {
      key: "emeraude",
      name: { fr: "Émeraude", en: "Emerald" },
      primary: "#1ed487",
      secondary: "#065f46",
      glow: "#4ade80",
      accent: "#bbf7d0",
      divisions: 3
    },
    {
      key: "rubis",
      name: { fr: "Rubis", en: "Ruby" },
      primary: "#f43f6b",
      secondary: "#881337",
      glow: "#fb7185",
      accent: "#fecdd3",
      divisions: 3
    },
    {
      key: "legende",
      name: { fr: "Légende", en: "Legend" },
      primary: "#ffe27a",
      secondary: "#b45309",
      glow: "#fef08a",
      accent: "#ffffff",
      divisions: 1
    }
  ];

  // 25 ranks total: 0..23 (Fer I..Rubis III, 100 XP each) + 24 (Légende at 2400 XP)
  const RANKS = [];
  const ROMAN = ["I", "II", "III"];
  const LEGEND_XP = 2400;
  let idx = 0;
  for (const tier of TIERS) {
    for (let d = 0; d < tier.divisions; d++) {
      const divLabel = tier.divisions > 1 ? ` ${ROMAN[d]}` : "";
      RANKS.push({
        index: idx,
        id: tier.divisions > 1 ? `${tier.key}-${d + 1}` : tier.key,
        tierKey: tier.key,
        division: tier.divisions > 1 ? d + 1 : 0,
        minXP: idx * 100,
        name: {
          fr: `${tier.name.fr}${divLabel}`,
          en: `${tier.name.en}${divLabel}`
        },
        primary: tier.primary,
        secondary: tier.secondary,
        glow: tier.glow,
        accent: tier.accent
      });
      idx++;
    }
  }

  function getRankByXP(totalXP) {
    const safeXP = Math.max(0, Math.round(totalXP || 0));
    const rankIdx = Math.min(RANKS.length - 1, Math.floor(safeXP / 100));
    const rank = RANKS[rankIdx];
    const isMax = rankIdx === RANKS.length - 1;
    const xpInRank = isMax ? safeXP - rank.minXP : safeXP % 100;
    const nextRank = isMax ? null : RANKS[rankIdx + 1];
    return {
      rank,
      nextRank,
      isMax,
      xpInRank,
      totalXP: safeXP
    };
  }

  // Compute exact calibrated XP for each step of a chapter so completing 100% of a track = exactly 2400 XP (Légende)
  function getChapterTotalXP(chapter, trackChapterCount) {
    return Math.round(LEGEND_XP / Math.max(1, trackChapterCount));
  }

  function getStepXP(chapter, stepKey, trackChapterCount) {
    const chTotal = getChapterTotalXP(chapter, trackChapterCount);
    const nSec = chapter.sections.length;
    // Weights: each theory = 1, each 10-ex block = 2.5, conclusion test = 3
    // For nSec=2: total weight = 2*(1+2.5) + 3 = 10 -> T=10%, E=25%, C=30%
    // For nSec=1: total weight = 1*(1+2.5) + 3 = 6.5 -> clean integer split: T=20%, E=40%, C=40%
    if (nSec === 1) {
      if (stepKey === "t0") return Math.round(chTotal * 0.2);
      if (stepKey === "e0") return Math.round(chTotal * 0.4);
      return chTotal - Math.round(chTotal * 0.2) - Math.round(chTotal * 0.4);
    }
    const tXP = Math.round(chTotal * (1 / (nSec * 3.5 + 3)));
    const eXP = Math.round(chTotal * (2.5 / (nSec * 3.5 + 3)));
    if (stepKey.startsWith("t")) return tXP;
    if (stepKey.startsWith("e")) return eXP;
    // Conclusion absorbs any rounding residual so total === chTotal exactly
    return chTotal - nSec * (tXP + eXP);
  }

  function getEmblemSVG(tierKey, division = 1, size = 72) {
    const tier = TIERS.find((t) => t.key === tierKey) || TIERS[0];
    const uid = `rk-${tierKey}-${division}-${Math.random().toString(36).slice(2, 7)}`;

    let divMarks = "";
    if (division === 1) {
      divMarks = `<polygon points="50,83 55,89 50,95 45,89" fill="${tier.accent}" stroke="${tier.secondary}" stroke-width="1.2"/>`;
    } else if (division === 2) {
      divMarks = `
        <polygon points="41,83 46,89 41,95 36,89" fill="${tier.accent}" stroke="${tier.secondary}" stroke-width="1.2"/>
        <polygon points="59,83 64,89 59,95 54,89" fill="${tier.accent}" stroke="${tier.secondary}" stroke-width="1.2"/>`;
    } else if (division === 3) {
      divMarks = `
        <polygon points="34,82 39,88 34,94 29,88" fill="${tier.accent}" stroke="${tier.secondary}" stroke-width="1.2"/>
        <polygon points="50,84 55,90 50,96 45,90" fill="${tier.accent}" stroke="${tier.secondary}" stroke-width="1.2"/>
        <polygon points="66,82 71,88 66,94 61,88" fill="${tier.accent}" stroke="${tier.secondary}" stroke-width="1.2"/>`;
    }

    let crestBody = "";
    switch (tierKey) {
      case "fer":
        crestBody = `
          <polygon points="50,12 80,28 74,66 50,80 26,66 20,28" fill="url(#${uid}-bg)" stroke="${tier.primary}" stroke-width="2.5"/>
          <polygon points="50,20 71,32 67,60 50,71 33,60 29,32" fill="url(#${uid}-inner)" opacity="0.9"/>
          <polygon points="50,27 61,48 50,63 39,48" fill="${tier.accent}" opacity="0.85"/>
          <polygon points="50,27 61,48 50,48" fill="#ffffff" opacity="0.35"/>`;
        break;
      case "bronze":
        crestBody = `
          <polygon points="50,10 82,26 76,64 50,81 24,64 18,26" fill="url(#${uid}-bg)" stroke="${tier.primary}" stroke-width="2.5"/>
          <polygon points="20,28 11,42 23,54" fill="${tier.primary}" opacity="0.85"/>
          <polygon points="80,28 89,42 77,54" fill="${tier.primary}" opacity="0.85"/>
          <polygon points="50,21 71,34 65,61 50,72 35,61 29,34" fill="url(#${uid}-inner)"/>
          <polygon points="50,28 63,46 50,64 37,46" fill="${tier.accent}"/>
          <polygon points="50,35 56,46 50,57 44,46" fill="${tier.secondary}"/>`;
        break;
      case "argent":
        crestBody = `
          <polygon points="50,8 84,26 78,63 50,81 22,63 16,26" fill="url(#${uid}-bg)" stroke="${tier.accent}" stroke-width="2.4"/>
          <polygon points="16,26 7,35 19,56 22,42" fill="${tier.primary}"/>
          <polygon points="84,26 93,35 81,56 78,42" fill="${tier.primary}"/>
          <polygon points="50,19 72,33 67,60 50,72 33,60 28,33" fill="url(#${uid}-inner)"/>
          <polygon points="50,24 64,47 50,66 36,47" fill="${tier.accent}"/>
          <polyline points="36,47 50,36 64,47" fill="none" stroke="${tier.secondary}" stroke-width="2"/>`;
        break;
      case "or":
        crestBody = `
          <polygon points="50,7 60,18 85,22 79,62 50,81 21,62 15,22 40,18" fill="url(#${uid}-bg)" stroke="${tier.accent}" stroke-width="2.5"/>
          <polygon points="15,22 6,36 18,57 22,42" fill="${tier.primary}"/>
          <polygon points="85,22 94,36 82,57 78,42" fill="${tier.primary}"/>
          <polygon points="50,18 72,31 66,59 50,71 34,59 28,31" fill="url(#${uid}-inner)"/>
          <polygon points="50,24 63,45 50,66 37,45" fill="${tier.accent}"/>
          <polygon points="50,31 57,45 50,58 43,45" fill="#fffbeb"/>`;
        break;
      case "platine":
        crestBody = `
          <polygon points="50,6 70,18 88,28 77,64 50,81 23,64 12,28 30,18" fill="url(#${uid}-bg)" stroke="${tier.accent}" stroke-width="2.4"/>
          <polygon points="12,28 5,45 20,62 23,46" fill="${tier.primary}"/>
          <polygon points="88,28 95,45 80,62 77,46" fill="${tier.primary}"/>
          <polygon points="50,16 74,32 67,60 50,72 33,60 26,32" fill="url(#${uid}-inner)"/>
          <polygon points="50,22 65,45 50,67 35,45" fill="${tier.glow}"/>
          <polygon points="50,29 58,45 50,59 42,45" fill="#ffffff"/>`;
        break;
      case "diamant":
        crestBody = `
          <polygon points="50,5 86,28 80,60 50,82 20,60 14,28" fill="url(#${uid}-bg)" stroke="${tier.accent}" stroke-width="2.5"/>
          <polygon points="14,28 5,42 18,62 22,45" fill="${tier.primary}"/>
          <polygon points="86,28 95,42 82,62 78,45" fill="${tier.primary}"/>
          <polygon points="50,14 75,34 50,73 25,34" fill="url(#${uid}-inner)" stroke="${tier.accent}" stroke-width="1.5"/>
          <polygon points="50,14 63,34 50,73 37,34" fill="${tier.glow}" opacity="0.85"/>
          <polygon points="50,24 58,38 50,58 42,38" fill="#ffffff"/>`;
        break;
      case "emeraude":
        crestBody = `
          <polygon points="50,4 66,18 92,24 81,62 50,82 19,62 8,24 34,18" fill="url(#${uid}-bg)" stroke="${tier.accent}" stroke-width="2.4"/>
          <polygon points="8,24 3,42 18,64 22,44" fill="${tier.glow}"/>
          <polygon points="92,24 97,42 82,64 78,44" fill="${tier.glow}"/>
          <polygon points="50,14 73,30 67,60 50,73 33,60 27,30" fill="url(#${uid}-inner)"/>
          <polygon points="50,20 65,45 50,67 35,45" fill="${tier.glow}"/>
          <polygon points="50,28 59,45 50,60 41,45" fill="#ffffff"/>
          <polyline points="28,31 50,46 72,31" fill="none" stroke="${tier.accent}" stroke-width="2.2"/>`;
        break;
      case "rubis":
        crestBody = `
          <polygon points="50,4 64,17 91,18 82,61 50,83 18,61 9,18 36,17" fill="url(#${uid}-bg)" stroke="${tier.accent}" stroke-width="2.5"/>
          <polygon points="9,18 3,39 18,64 23,41" fill="${tier.primary}"/>
          <polygon points="91,18 97,39 82,64 77,41" fill="${tier.primary}"/>
          <polygon points="50,13 74,29 67,61 50,75 33,61 26,29" fill="url(#${uid}-inner)"/>
          <polygon points="50,19 66,44 50,68 34,44" fill="${tier.glow}"/>
          <polygon points="50,28 59,44 50,59 41,44" fill="#fff1f2"/>
          <polygon points="50,9 55,19 50,24 45,19" fill="${tier.accent}"/>`;
        break;
      case "legende":
        crestBody = `
          <polygon points="50,2 62,20 84,12 78,34 97,46 78,58 84,80 62,72 50,92 38,72 16,80 22,58 3,46 22,34 16,12 38,20" fill="url(#${uid}-bg)" stroke="#ffffff" stroke-width="2"/>
          <polygon points="50,12 74,30 68,62 50,80 32,62 26,30" fill="url(#${uid}-inner)" stroke="#fef08a" stroke-width="2"/>
          <polygon points="50,20 66,46 50,70 34,46" fill="#fef08a"/>
          <polygon points="50,29 59,46 50,61 41,46" fill="#ffffff"/>
          <circle cx="50" cy="46" r="6" fill="#c084fc" opacity="0.65"/>`;
        break;
    }

    return `
      <svg class="rank-svg rank-tier-${tierKey}" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="${tier.name.en}">
        <defs>
          <linearGradient id="${uid}-bg" x1="15" y1="8" x2="85" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${tier.accent}"/>
            <stop offset="45%" stop-color="${tier.primary}"/>
            <stop offset="100%" stop-color="${tier.secondary}"/>
          </linearGradient>
          <linearGradient id="${uid}-inner" x1="50" y1="12" x2="50" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${tier.secondary}"/>
            <stop offset="100%" stop-color="#140d24"/>
          </linearGradient>
          <filter id="${uid}-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="${tier.glow}" flood-opacity="0.65"/>
          </filter>
        </defs>
        <g filter="url(#${uid}-glow)">
          ${crestBody}
          ${divMarks}
        </g>
      </svg>`;
  }

  return {
    TIERS,
    RANKS,
    LEGEND_XP,
    getRankByXP,
    getChapterTotalXP,
    getStepXP,
    getEmblemSVG
  };
})();
