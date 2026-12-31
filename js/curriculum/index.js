// Unified Physique-Chimie Curriculum Registry (Lycée 2nde -> Term Spé + Prépa MPSI, PCSI, MP, PC, PSI)
window.CurriculumAPI = (function() {
  const years = [
    ...(window.CurriculumPC_Lycee || []),
    ...(window.CurriculumPC_Prepa || [])
  ];

  // Merge extended Physique-Chimie chapters cleanly into their matching year & theme
  const allExtEntries = [
    ...(window.CurriculumPCExt_Lycee || []),
    ...(window.CurriculumPCExt_PrepaSup || []),
    ...(window.CurriculumPCExt_PrepaSpe || []),
    ...(window.CurriculumPCExt_V13 || []),
    ...(window.CurriculumPCExt_V14 || [])
  ];
  for (const entry of allExtEntries) {
    const targetYear = years.find((y) => y.id === entry.yearId);
    if (!targetYear) continue;
    const targetTheme =
      targetYear.themes.find((t) => t.id === entry.themeId) || targetYear.themes[0];
    if (!targetTheme) continue;
    if (!targetTheme.chapters.some((c) => c.id === entry.chapter.id)) {
      targetTheme.chapters.push(entry.chapter);
    }
  }

  const chaptersById = {};
  const orderedChapters = [];

  for (const year of years) {
    const cycle = year.cycle || "lycee";
    const trackKey = cycle === "lycee" ? "lycee" : year.id;
    year.cycle = cycle;
    year.trackKey = trackKey;
    for (const theme of year.themes) {
      for (const ch of theme.chapters) {
        const enriched = Object.assign({}, ch, {
          cycle,
          trackKey,
          yearId: year.id,
          yearName: year.name,
          yearShort: year.shortName,
          themeId: theme.id,
          themeName: theme.name,
          themeIcon: theme.icon
        });
        chaptersById[ch.id] = enriched;
        orderedChapters.push(enriched);
      }
    }
  }

  function getAllChapters() {
    return orderedChapters;
  }

  function getChapter(id) {
    return chaptersById[id] || orderedChapters[0];
  }

  function getNextChapter(id) {
    const idx = orderedChapters.findIndex((c) => c.id === id);
    if (idx === -1 || idx + 1 >= orderedChapters.length) return null;
    return orderedChapters[idx + 1];
  }

  function getYearsByCycle(cycle) {
    return years.filter((y) => y.cycle === cycle);
  }

  function getTrackChapters(trackKey) {
    return orderedChapters.filter((c) => c.trackKey === trackKey);
  }

  return {
    years,
    getAllChapters,
    getChapter,
    getNextChapter,
    getYearsByCycle,
    getTrackChapters
  };
})();
