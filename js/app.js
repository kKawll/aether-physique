// Main Application Engine — AetherPhysique (Physique-Chimie · Lycée & Prépa, Blue Theme + Scientific Diagrams)
(function() {
  const STORAGE_KEY = "aetherphysique_state_v1";

  function detectDefaultLayout() {
    return window.innerWidth <= 768 ? "phone" : "pc";
  }

  const DEFAULT_STATE = {
    settings: {
      lang: "fr",
      theme: "dark",
      sound: true,
      layout: detectDefaultLayout(),
      ranksEnabled: true,
      accentColor: "blue"
    },
    view: "dashboard", // 'dashboard' | 'chapter' | 'revision' | 'ranks'
    selectedCycle: "lycee", // 'lycee' | 'prepa'
    selectedYearId: "seconde",
    currentChapterId: "2nde-pc-solutions",
    prepaFiliereSup: "mpsi", // 'mpsi' | 'pcsi'
    prepaFiliereSpe: "mp",   // 'mp' | 'pc' | 'psi'
    // Independent XP per track: lycee + each Prépa filière (2400 XP = Légende!)
    xpByTrack: {
      lycee: 0,
      mpsi: 0,
      pcsi: 0,
      mp: 0,
      pc: 0,
      psi: 0
    },
    activeRankTrackView: "lycee",
    chapterProgress: {},
    collapsedThemes: {},
    revision: {
      cycle: "lycee",
      tab: "flashcards", // 'flashcards' | 'mcq' | 'mindmap' | 'fiche' | 'redaction' | 'demonstrations'
      yearId: "seconde",
      chapterId: "2nde-pc-solutions",
      masteredCards: {}
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: {
          ...DEFAULT_STATE.settings,
          ...(parsed.settings || {}),
          layout: (parsed.settings && parsed.settings.layout) || detectDefaultLayout()
        },
        xpByTrack: {
          ...DEFAULT_STATE.xpByTrack,
          ...(parsed.xpByTrack || {})
        },
        revision: {
          ...DEFAULT_STATE.revision,
          ...(parsed.revision || {}),
          masteredCards: (parsed.revision && parsed.revision.masteredCards) || {}
        },
        chapterProgress: parsed.chapterProgress || {},
        collapsedThemes: parsed.collapsedThemes || {}
      };
    } catch (_) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.AppState));
    } catch (_) {}
  }

  window.AppState = loadState();

  const UIState = {
    activeStepKey: null,
    answers: {},
    results: {},
    openHints: {},
    exampleStepProgress: {},
    demoStepProgress: {},
    courseDemoOpen: {},
    deferredInstallPrompt: null,
    isInstalledPWA: window.matchMedia && window.matchMedia("(display-mode: standalone)").matches,
    showInstallHint: false,
    lastFocusedInput: null,
    mobileSidebarOpen: false,
    settingsOpen: false,
    fcIndex: 0,
    fcFlipped: false,
    fcOrder: null,
    fcDeckKey: null,
    mcqDeckKey: null,
    mcqQuestions: [],
    mcqIdx: 0,
    mcqSelected: null,
    mcqScore: 0,
    mcqStreak: 0,
    mcqFinished: false,
    mmFocusedBranch: null
  };

  // =========================================================================
  // Track & Chapter Helpers
  // =========================================================================
  function getTrackLabel(trackKey) {
    if (trackKey === "lycee") return window.t("cycleLycee");
    return trackKey.toUpperCase();
  }

  function getActiveTopbarTrack() {
    if (window.AppState.view === "chapter") {
      const ch = window.CurriculumAPI.getChapter(window.AppState.currentChapterId);
      return ch.trackKey;
    }
    if (window.AppState.view === "ranks") {
      return window.AppState.activeRankTrackView || "lycee";
    }
    if (window.AppState.selectedCycle === "prepa") {
      return window.AppState.selectedYearId || window.AppState.prepaFiliereSup;
    }
    return "lycee";
  }

  function getChapterSteps(chapter) {
    const steps = [];
    chapter.sections.forEach((sec, idx) => {
      steps.push({
        key: `t${idx}`,
        type: "theory",
        sectionIndex: idx,
        label: { fr: `Cours ${idx + 1}`, en: `Theory ${idx + 1}` }
      });
      steps.push({
        key: `e${idx}`,
        type: "exercises",
        sectionIndex: idx,
        label: { fr: `Exos ${idx + 1} (10)`, en: `Ex. ${idx + 1} (10)` }
      });
    });
    steps.push({
      key: "conclusion",
      type: "conclusion",
      label: { fr: "Test final", en: "Conclusion Test" }
    });
    return steps;
  }

  function getChapterRecord(chapterId) {
    if (!window.AppState.chapterProgress[chapterId]) {
      window.AppState.chapterProgress[chapterId] = { completedSteps: [], validated: false };
    }
    return window.AppState.chapterProgress[chapterId];
  }

  function getChapterPercent(chapterId) {
    const ch = window.CurriculumAPI.getChapter(chapterId);
    const steps = getChapterSteps(ch);
    const rec = window.AppState.chapterProgress[chapterId];
    if (!rec) return 0;
    if (rec.validated) return 100;
    const count = steps.filter((s) => rec.completedSteps.includes(s.key)).length;
    return Math.round((count / steps.length) * 100);
  }

  function getNextUnfinishedStepKey(chapter) {
    const steps = getChapterSteps(chapter);
    const rec = getChapterRecord(chapter.id);
    for (const st of steps) {
      if (!rec.completedSteps.includes(st.key)) return st.key;
    }
    return steps[steps.length - 1].key;
  }

  function isStepUnlocked(chapter, stepKey) {
    const steps = getChapterSteps(chapter);
    const idx = steps.findIndex((s) => s.key === stepKey);
    if (idx <= 0) return true;
    const rec = getChapterRecord(chapter.id);
    const prevKey = steps[idx - 1].key;
    return rec.completedSteps.includes(prevKey) || rec.completedSteps.includes(stepKey);
  }

  function scrollViewTop() {
    const mainView = document.getElementById("main-view");
    if (window.AppState.settings.layout === "phone" && mainView) {
      mainView.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function isRanksEnabled() {
    return window.AppState.settings.ranksEnabled !== false;
  }

  const ACCENT_PALETTES = [
    { key: "blue", labelKey: "colorBlue", swatch: "#3b82f6" },
    { key: "cyan", labelKey: "colorCyan", swatch: "#06b6d4" },
    { key: "indigo", labelKey: "colorIndigo", swatch: "#6366f1" },
    { key: "purple", labelKey: "colorPurple", swatch: "#a855f7" },
    { key: "emerald", labelKey: "colorEmerald", swatch: "#10b981" },
    { key: "rose", labelKey: "colorRose", swatch: "#f43f5e" },
    { key: "amber", labelKey: "colorAmber", swatch: "#f59e0b" },
    { key: "crimson", labelKey: "colorCrimson", swatch: "#ef4444" }
  ];

  // =========================================================================
  // Calibrated XP Awarding per Independent Track & Rank-Up Cinematic
  // =========================================================================
  function awardTrackXP(trackKey, amount) {
    if (!amount || amount <= 0) return;
    const currentXP = window.AppState.xpByTrack[trackKey] || 0;
    const before = window.RankSystem.getRankByXP(currentXP);
    window.AppState.xpByTrack[trackKey] = currentXP + amount;
    const after = window.RankSystem.getRankByXP(window.AppState.xpByTrack[trackKey]);
    saveState();

    if (!isRanksEnabled()) return;

    showToast(`+${amount} ${window.t("xpUnit")} (${getTrackLabel(trackKey)}) — ${window.t("xpEarned")}`);

    if (after.rank.index > before.rank.index) {
      setTimeout(() => {
        showRankUpAnimation(before.rank, after.rank, getTrackLabel(trackKey));
      }, 360);
    }
  }

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span style="color:var(--accent-bright)">✦</span> <span>${msg}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }

  function showRankUpAnimation(oldRank, newRank, trackLabel = "") {
    const overlay = document.getElementById("rankup-overlay");
    if (!overlay) return;

    window.SoundFX.playRankUp();

    let sparksHTML = "";
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const dist = 120 + (i % 3) * 45;
      const tx = Math.round(Math.cos(angle) * dist);
      const ty = Math.round(Math.sin(angle) * dist);
      sparksHTML += `<div class="rankup-spark" style="--tx:${tx}px;--ty:${ty}px;"></div>`;
    }

    overlay.style.setProperty("--rankup-color", newRank.glow || newRank.primary);
    overlay.innerHTML = `
      <div class="rankup-stage">
        <div class="rankup-rays"></div>
        <div class="rankup-shockwave"></div>
        <div class="rankup-shockwave wave-2"></div>
        ${sparksHTML}

        <div class="rankup-emblem-arena">
          <div class="rankup-flash"></div>
          <div class="rankup-old-wrap">
            ${window.RankSystem.getEmblemSVG(oldRank.tierKey, oldRank.division, 150)}
          </div>
          <div class="rankup-new-wrap">
            ${window.RankSystem.getEmblemSVG(newRank.tierKey, newRank.division, 185)}
          </div>
        </div>

        <div class="rankup-kicker">${window.t("rankUpTitle")}${trackLabel ? " · " + trackLabel : ""}</div>
        <h2 class="rankup-title">${window.bi(newRank.name)}</h2>
        <div class="rankup-sub">${window.t("rankUpSubtitle")} · ${window.bi(oldRank.name)} → ${window.bi(newRank.name)}</div>
        <button class="btn btn-primary rankup-cta" id="rankup-close-btn">
          ${window.t("rankUpContinue")}
        </button>
      </div>
    `;
    overlay.classList.remove("hidden");

    const closeBtn = document.getElementById("rankup-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        overlay.classList.add("hidden");
      });
    }
  }

  // =========================================================================
  // Theme, Layout & Navigation Helpers
  // =========================================================================
  function applyTheme() {
    const accent = window.AppState.settings.accentColor || "blue";
    document.documentElement.setAttribute("data-theme", window.AppState.settings.theme);
    document.documentElement.setAttribute("lang", window.AppState.settings.lang);
    document.documentElement.setAttribute("data-layout", window.AppState.settings.layout || "pc");
    document.documentElement.setAttribute("data-accent", accent);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const found = ACCENT_PALETTES.find((p) => p.key === accent);
    if (metaTheme && found) metaTheme.setAttribute("content", found.swatch);
  }

  function setLayout(newLayout) {
    window.AppState.settings.layout = newLayout;
    UIState.mobileSidebarOpen = false;
    window.SoundFX.playPop();
    applyTheme();
    saveState();
    renderAll();
    if (UIState.settingsOpen) renderSettingsModal();
  }

  function openChapter(chapterId, stepKey = null) {
    const ch = window.CurriculumAPI.getChapter(chapterId);
    window.AppState.currentChapterId = ch.id;
    window.AppState.selectedCycle = ch.cycle;
    window.AppState.selectedYearId = ch.yearId;
    window.AppState.view = "chapter";
    UIState.activeStepKey = stepKey || getNextUnfinishedStepKey(ch);
    UIState.mobileSidebarOpen = false;
    saveState();
    renderAll();
    scrollViewTop();
  }

  function openRevisionForChapter(chapterId, tab = "flashcards") {
    const ch = window.CurriculumAPI.getChapter(chapterId);
    window.AppState.revision.cycle = ch.cycle;
    window.AppState.revision.yearId = ch.yearId;
    window.AppState.revision.chapterId = ch.id;
    window.AppState.revision.tab = tab;
    window.AppState.view = "revision";
    UIState.mobileSidebarOpen = false;
    UIState.fcDeckKey = null;
    UIState.mcqDeckKey = null;
    UIState.mmFocusedBranch = null;
    saveState();
    renderAll();
    scrollViewTop();
  }

  // =========================================================================
  // Render Sidebar (Lycée & Prépa Cycles + Filières)
  // =========================================================================
  function renderSidebar() {
    const el = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    el.classList.toggle("open", UIState.mobileSidebarOpen);
    backdrop.classList.toggle("open", UIState.mobileSidebarOpen);

    const cycle = window.AppState.selectedCycle || "lycee";
    const cycleYears = window.CurriculumAPI.getYearsByCycle(cycle);
    const activeYear =
      cycleYears.find((y) => y.id === window.AppState.selectedYearId) || cycleYears[0];
    window.AppState.selectedYearId = activeYear.id;

    const yearTabsHTML = cycleYears
      .map((y) => {
        const isUserTrack =
          cycle === "prepa" &&
          (y.id === window.AppState.prepaFiliereSup || y.id === window.AppState.prepaFiliereSpe);
        return `
          <button class="year-tab ${y.id === activeYear.id ? "active" : ""} ${isUserTrack ? "is-user-track" : ""}" data-year-id="${y.id}">
            ${window.bi(y.shortName)}
          </button>`;
      })
      .join("");

    const themesHTML = activeYear.themes
      .map((theme) => {
        const isCollapsed = !!window.AppState.collapsedThemes[theme.id];
        const chaptersHTML = theme.chapters
          .map((ch) => {
            const pct = getChapterPercent(ch.id);
            const isActive = window.AppState.view === "chapter" && window.AppState.currentChapterId === ch.id;
            return `
              <button class="chapter-item ${isActive ? "active" : ""}" data-chapter-id="${ch.id}">
                <div class="chapter-item-top">
                  <span>${window.MathUtils.renderMathHTML(window.bi(ch.title))}</span>
                  <span class="chapter-item-pct ${pct === 100 ? "done" : ""}">${pct === 100 ? "✓ 100%" : pct + "%"}</span>
                </div>
                <div class="mini-progress-track">
                  <div class="mini-progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div>
                </div>
              </button>`;
          })
          .join("");

        return `
          <div class="theme-group ${isCollapsed ? "collapsed" : ""}">
            <button class="theme-header" data-theme-toggle="${theme.id}">
              <span class="theme-header-left">
                <span class="theme-icon">${theme.icon}</span>
                <span>${window.bi(theme.name)}</span>
              </span>
              <span class="theme-chevron">▾</span>
            </button>
            <div class="chapter-list">${chaptersHTML}</div>
          </div>`;
      })
      .join("");

    const { lang, theme, sound } = window.AppState.settings;

    el.innerHTML = `
      <div class="sidebar-brand">
        <div class="brand-logo">⚛</div>
        <div class="brand-text">
          <h1>${window.t("appTitle")}</h1>
          <span>${window.t("appTagline")}</span>
        </div>
        <button class="sidebar-close-btn" id="sidebar-close-btn" aria-label="${window.t("closeBtn")}">✕</button>
      </div>

      <div class="sidebar-nav-primary ${isRanksEnabled() ? "" : "two-cols"}">
        <button class="nav-pill ${window.AppState.view === "dashboard" ? "active" : ""}" data-nav="dashboard">
          <span>⌂</span><span>${window.t("navDashboardShort")}</span>
        </button>
        <button class="nav-pill ${window.AppState.view === "revision" ? "active" : ""}" data-nav="revision">
          <span>⚡</span><span>${window.t("navRevisionShort")}</span>
        </button>
        ${
          isRanksEnabled()
            ? `<button class="nav-pill ${window.AppState.view === "ranks" ? "active" : ""}" data-nav="ranks">
                 <span>◈</span><span>${window.t("navRanks")}</span>
               </button>`
            : ""
        }
      </div>

      <div class="sidebar-section-label">${window.t("yearsLabel")}</div>
      <div class="cycle-switcher">
        <button class="cycle-btn ${cycle === "lycee" ? "active" : ""}" data-cycle="lycee">🎓 ${window.t("cycleLycee")}</button>
        <button class="cycle-btn ${cycle === "prepa" ? "active" : ""}" data-cycle="prepa">🏛 ${window.t("cyclePrepa")}</button>
      </div>

      <div class="year-tabs ${cycle === "prepa" ? "five-cols" : ""}">${yearTabsHTML}</div>

      <div class="sidebar-tree">${themesHTML}</div>

      <div class="sidebar-footer">
        <button class="quick-btn" id="quick-lang-btn" title="${window.t("settingLang")}">${lang.toUpperCase()}</button>
        <button class="quick-btn" id="quick-theme-btn" title="${window.t("settingTheme")}">${theme === "dark" ? "☾" : "☀"}</button>
        <button class="quick-btn" id="quick-sound-btn" title="${window.t("settingSound")}">${sound ? "🔊" : "🔇"}</button>
        <button class="quick-btn" id="open-settings-btn" title="${window.t("navSettings")}">⚙</button>
      </div>
    `;

    el.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playClick();
        window.AppState.view = btn.dataset.nav;
        UIState.mobileSidebarOpen = false;
        saveState();
        renderAll();
        scrollViewTop();
      });
    });

    el.querySelectorAll("[data-cycle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const nextCycle = btn.dataset.cycle;
        window.AppState.selectedCycle = nextCycle;
        window.AppState.selectedYearId =
          nextCycle === "prepa" ? window.AppState.prepaFiliereSup : "seconde";
        saveState();
        renderAll();
      });
    });

    el.querySelectorAll("[data-year-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        window.AppState.selectedYearId = btn.dataset.yearId;
        saveState();
        renderAll();
      });
    });

    el.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playClick();
        const tid = btn.dataset.themeToggle;
        window.AppState.collapsedThemes[tid] = !window.AppState.collapsedThemes[tid];
        saveState();
        renderSidebar();
      });
    });

    el.querySelectorAll("[data-chapter-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playClick();
        openChapter(btn.dataset.chapterId);
      });
    });

    el.querySelector("#quick-lang-btn").addEventListener("click", () => {
      window.AppState.settings.lang = lang === "fr" ? "en" : "fr";
      window.SoundFX.playPop();
      applyTheme();
      saveState();
      renderAll();
    });

    el.querySelector("#quick-theme-btn").addEventListener("click", () => {
      window.AppState.settings.theme = theme === "dark" ? "light" : "dark";
      window.SoundFX.playPop();
      applyTheme();
      saveState();
      renderAll();
    });

    el.querySelector("#quick-sound-btn").addEventListener("click", () => {
      window.AppState.settings.sound = !sound;
      if (window.AppState.settings.sound) window.SoundFX.playPop();
      saveState();
      renderSidebar();
    });

    el.querySelector("#sidebar-close-btn").addEventListener("click", () => {
      window.SoundFX.playClick();
      UIState.mobileSidebarOpen = false;
      renderSidebar();
      renderBottomNav();
    });

    el.querySelector("#open-settings-btn").addEventListener("click", () => {
      window.SoundFX.playPop();
      UIState.mobileSidebarOpen = false;
      UIState.settingsOpen = true;
      renderSidebar();
      renderSettingsModal();
    });
  }

  // =========================================================================
  // Render Topbar
  // =========================================================================
  function renderTopbar() {
    const el = document.getElementById("topbar");
    const activeTrack = getActiveTopbarTrack();
    const rankInfo = window.RankSystem.getRankByXP(window.AppState.xpByTrack[activeTrack] || 0);
    const layout = window.AppState.settings.layout || "pc";

    let crumb = window.t("navDashboard");
    if (window.AppState.view === "ranks") {
      crumb = window.t("ranksTitle");
    } else if (window.AppState.view === "revision") {
      crumb = window.t("revisionTitle");
    } else if (window.AppState.view === "chapter") {
      const ch = window.CurriculumAPI.getChapter(window.AppState.currentChapterId);
      const renderedTitle = window.MathUtils.renderMathHTML(window.bi(ch.title));
      crumb =
        layout === "phone"
          ? `${window.bi(ch.yearShort)} · ${renderedTitle}`
          : `${window.bi(ch.yearShort)} · ${window.bi(ch.themeName)} · ${renderedTitle}`;
    }

    el.innerHTML = `
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="${window.t("menuToggle")}">☰</button>
        <div class="topbar-breadcrumb">${crumb}</div>
      </div>
      <div class="topbar-right">
        <div class="format-switcher" role="group" aria-label="${window.t("settingLayout")}">
          <button class="format-btn ${layout === "pc" ? "active" : ""}" data-switch-layout="pc" title="${window.t("layoutPC")}">
            🖥 <span class="fmt-text">${window.t("layoutPC")}</span>
          </button>
          <button class="format-btn ${layout === "phone" ? "active" : ""}" data-switch-layout="phone" title="${window.t("layoutPhone")}">
            📱 <span class="fmt-text">${window.t("layoutPhone")}</span>
          </button>
        </div>
        ${
          isRanksEnabled()
            ? `<button class="topbar-rank-chip" id="topbar-rank-btn" title="${getTrackLabel(activeTrack)}">
                 ${window.RankSystem.getEmblemSVG(rankInfo.rank.tierKey, rankInfo.rank.division, 26)}
                 <span class="topbar-rank-name">${getTrackLabel(activeTrack)} · ${window.bi(rankInfo.rank.name)}</span>
                 <span class="topbar-rank-rr">${rankInfo.isMax ? rankInfo.totalXP : rankInfo.xpInRank + "/100"} ${window.t("xpUnit")}</span>
               </button>`
            : ""
        }
      </div>
    `;

    el.querySelector("#mobile-menu-btn").addEventListener("click", () => {
      window.SoundFX.playClick();
      UIState.mobileSidebarOpen = !UIState.mobileSidebarOpen;
      renderSidebar();
    });

    el.querySelectorAll("[data-switch-layout]").forEach((btn) => {
      btn.addEventListener("click", () => setLayout(btn.dataset.switchLayout));
    });

    const topRankBtn = el.querySelector("#topbar-rank-btn");
    if (topRankBtn) {
      topRankBtn.addEventListener("click", () => {
        window.SoundFX.playClick();
        window.AppState.activeRankTrackView = activeTrack;
        window.AppState.view = "ranks";
        UIState.mobileSidebarOpen = false;
        saveState();
        renderAll();
      });
    }
  }

  // =========================================================================
  // Render Mobile Bottom Navigation Bar
  // =========================================================================
  function renderBottomNav() {
    const el = document.getElementById("bottom-nav");
    if (!el) return;
    const v = window.AppState.view;

    el.innerHTML = `
      <button class="bottom-nav-btn ${v === "dashboard" && !UIState.mobileSidebarOpen ? "active" : ""}" data-bnav="dashboard">
        <span class="bnav-icon">⌂</span>
        <span>${window.t("navDashboardShort")}</span>
      </button>
      <button class="bottom-nav-btn ${v === "chapter" || UIState.mobileSidebarOpen ? "active" : ""}" data-bnav="courses">
        <span class="bnav-icon">📚</span>
        <span>${window.t("navChaptersShort")}</span>
      </button>
      <button class="bottom-nav-btn ${v === "revision" && !UIState.mobileSidebarOpen ? "active" : ""}" data-bnav="revision">
        <span class="bnav-icon">⚡</span>
        <span>${window.t("navRevisionShort")}</span>
      </button>
      ${
        isRanksEnabled()
          ? `<button class="bottom-nav-btn ${v === "ranks" && !UIState.mobileSidebarOpen ? "active" : ""}" data-bnav="ranks">
               <span class="bnav-icon">◈</span>
               <span>${window.t("navRanks")}</span>
             </button>`
          : ""
      }
      <button class="bottom-nav-btn" data-bnav="settings">
        <span class="bnav-icon">⚙</span>
        <span>${window.t("navSettingsShort")}</span>
      </button>
    `;

    el.querySelectorAll("[data-bnav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.bnav;
        window.SoundFX.playClick();
        if (target === "courses") {
          UIState.mobileSidebarOpen = !UIState.mobileSidebarOpen;
          renderSidebar();
          renderBottomNav();
        } else if (target === "settings") {
          UIState.mobileSidebarOpen = false;
          UIState.settingsOpen = true;
          renderSidebar();
          renderSettingsModal();
        } else {
          window.AppState.view = target;
          UIState.mobileSidebarOpen = false;
          saveState();
          renderAll();
          scrollViewTop();
        }
      });
    });
  }

  // =========================================================================
  // Render Dashboard (Current Chapter + Dual Independent Lycée & Prépa Ranks)
  // =========================================================================
  function renderDashboard(container) {
    const ch = window.CurriculumAPI.getChapter(window.AppState.currentChapterId);
    const pct = getChapterPercent(ch.id);

    const lyceeRank = window.RankSystem.getRankByXP(window.AppState.xpByTrack.lycee || 0);
    const supId = window.AppState.prepaFiliereSup || "mpsi";
    const speId = window.AppState.prepaFiliereSpe || "mp";
    const supRank = window.RankSystem.getRankByXP(window.AppState.xpByTrack[supId] || 0);
    const speRank = window.RankSystem.getRankByXP(window.AppState.xpByTrack[speId] || 0);

    const allChapters = window.CurriculumAPI.getAllChapters();
    const completedChapters = allChapters.filter((c) => getChapterPercent(c.id) === 100).length;
    const totalExerciseSetsCleared = allChapters.reduce((acc, c) => {
      const rec = window.AppState.chapterProgress[c.id];
      if (!rec) return acc;
      return acc + rec.completedSteps.filter((k) => k.startsWith("e") || k === "conclusion").length;
    }, 0);
    const globalPct = Math.round(
      allChapters.reduce((acc, c) => acc + getChapterPercent(c.id), 0) / allChapters.length
    );

    const nextStepKey = getNextUnfinishedStepKey(ch);
    const steps = getChapterSteps(ch);
    const nextStepObj = steps.find((s) => s.key === nextStepKey) || steps[0];

    const ctaLabel =
      pct === 0 ? window.t("startBtn") : pct === 100 ? window.t("reviewBtn") : window.t("continueBtn");

    const selectedYear =
      window.CurriculumAPI.years.find((y) => y.id === window.AppState.selectedYearId) ||
      window.CurriculumAPI.years[0];
    const yearChapters = allChapters.filter((c) => c.yearId === selectedYear.id);

    const yearCardsHTML = yearChapters
      .map((item) => {
        const p = getChapterPercent(item.id);
        return `
          <div class="chapter-preview-card" data-open-chapter="${item.id}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span class="badge">${item.themeIcon} ${window.bi(item.themeName)}</span>
                <span class="chapter-item-pct ${p === 100 ? "done" : ""}">${p}%</span>
              </div>
              <div class="chapter-preview-title">${window.MathUtils.renderMathHTML(window.bi(item.title))}</div>
              <div class="chapter-preview-sub">${window.MathUtils.renderMathHTML(window.bi(item.subtitle))}</div>
            </div>
            <div class="mini-progress-track">
              <div class="mini-progress-fill ${p === 100 ? "done" : ""}" style="width:${p}%"></div>
            </div>
          </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="dashboard-welcome">
        <h2>${window.t("welcomeBack")}</h2>
        <p>${window.t("welcomeSubtitle")}</p>
      </div>

      <div class="dashboard-hero-grid ${isRanksEnabled() ? "" : "no-ranks"}">
        <section class="hero-chapter-card">
          <div>
            <div class="hero-meta-row">
              <span class="badge">${window.t("currentChapter")}</span>
              <span class="badge">${window.bi(ch.yearShort)} · ${window.bi(ch.themeName)}</span>
              ${pct === 100 ? `<span class="badge badge-success">✓ ${window.t("chapterCompletedBadge")}</span>` : ""}
            </div>
            <h3 class="hero-chapter-title">${window.MathUtils.renderMathHTML(window.bi(ch.title))}</h3>
            <p class="hero-chapter-sub">${window.MathUtils.renderMathHTML(window.bi(ch.subtitle))}</p>

            <div class="progress-block">
              <div class="progress-header">
                <span class="progress-label">${window.t("progressLabel")} · ${window.bi(nextStepObj.label)}</span>
                <span class="progress-big-pct">${pct}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div>
              </div>
            </div>
          </div>

          <div class="hero-actions">
            <button class="btn btn-primary" id="dashboard-continue-btn">
              <span>▶</span> ${ctaLabel}
            </button>
            <button class="btn btn-secondary" id="dashboard-revise-btn">
              <span>⚡</span> ${window.t("navRevision")}
            </button>
          </div>
        </section>

        ${
          isRanksEnabled()
            ? `<!-- Dual Independent Rank Cards: Lycée & Prépa (by Filière) -->
        <section class="dual-ranks-stack">
          <div class="rank-mini-card" id="dash-lycee-rank-card">
            <div style="flex-shrink:0;">
              ${window.RankSystem.getEmblemSVG(lyceeRank.rank.tierKey, lyceeRank.rank.division, 70)}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                <span class="badge">🎓 ${window.t("rankLyceeLabel")}</span>
                <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);">${lyceeRank.totalXP} / 2400 ${window.t("xpUnit")}</span>
              </div>
              <div style="font-family:var(--font-display);font-size:1.22rem;font-weight:800;color:${lyceeRank.rank.glow};margin-bottom:6px;">
                ${window.bi(lyceeRank.rank.name)}
              </div>
              <div class="hero-rank-rr-row" style="margin-bottom:4px;">
                <span>${lyceeRank.isMax ? window.t("maxRankReached") : window.t("nextRank") + ": " + window.bi(lyceeRank.nextRank.name)}</span>
                <span>${lyceeRank.isMax ? lyceeRank.totalXP : lyceeRank.xpInRank + "/100"} ${window.t("xpUnit")}</span>
              </div>
              <div class="progress-track" style="height:7px;">
                <div class="progress-fill" style="width:${lyceeRank.isMax ? 100 : lyceeRank.xpInRank}%;background:linear-gradient(90deg,${lyceeRank.rank.secondary},${lyceeRank.rank.primary},${lyceeRank.rank.glow});"></div>
              </div>
            </div>
          </div>

          <div class="rank-mini-card prepa-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="badge">🏛 ${window.t("rankPrepaLabel")}</span>
              <span style="font-size:0.74rem;color:var(--text-muted);font-weight:600;">${window.t("prepaPathLabel")}</span>
            </div>
            <div class="prepa-tracks-row">
              <!-- Sup Filière -->
              <div class="prepa-track-box">
                <div class="prepa-track-head">
                  <span style="font-size:0.7rem;color:var(--text-muted);font-weight:700;">${window.t("prepaSupLabel")}</span>
                  <select class="prepa-mini-select" id="dash-sup-select">
                    <option value="mpsi" ${supId === "mpsi" ? "selected" : ""}>MPSI</option>
                    <option value="pcsi" ${supId === "pcsi" ? "selected" : ""}>PCSI</option>
                  </select>
                </div>
                <div class="prepa-rank-inline" data-open-rank-track="${supId}">
                  ${window.RankSystem.getEmblemSVG(supRank.rank.tierKey, supRank.rank.division, 44)}
                  <div style="min-width:0;flex:1;">
                    <div style="font-family:var(--font-display);font-weight:800;font-size:0.94rem;color:${supRank.rank.glow};">${window.bi(supRank.rank.name)}</div>
                    <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);">${supRank.totalXP} / 2400 ${window.t("xpUnit")}</div>
                  </div>
                </div>
              </div>

              <!-- Spé Filière -->
              <div class="prepa-track-box">
                <div class="prepa-track-head">
                  <span style="font-size:0.7rem;color:var(--text-muted);font-weight:700;">${window.t("prepaSpeLabel")}</span>
                  <select class="prepa-mini-select" id="dash-spe-select">
                    <option value="mp" ${speId === "mp" ? "selected" : ""}>MP</option>
                    <option value="pc" ${speId === "pc" ? "selected" : ""}>PC</option>
                    <option value="psi" ${speId === "psi" ? "selected" : ""}>PSI</option>
                  </select>
                </div>
                <div class="prepa-rank-inline" data-open-rank-track="${speId}">
                  ${window.RankSystem.getEmblemSVG(speRank.rank.tierKey, speRank.rank.division, 44)}
                  <div style="min-width:0;flex:1;">
                    <div style="font-family:var(--font-display);font-weight:800;font-size:0.94rem;color:${speRank.rank.glow};">${window.bi(speRank.rank.name)}</div>
                    <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);">${speRank.totalXP} / 2400 ${window.t("xpUnit")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>`
            : ""
        }
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">✓</div>
          <div>
            <div class="stat-val">${completedChapters} / ${allChapters.length}</div>
            <div class="stat-label">${window.t("statsChapters")}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">⚡</div>
          <div>
            <div class="stat-val">${totalExerciseSetsCleared}</div>
            <div class="stat-label">${window.t("statsExercises")}</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">◎</div>
          <div>
            <div class="stat-val">${globalPct}%</div>
            <div class="stat-label">${window.t("statsGlobal")}</div>
          </div>
        </div>
      </div>

      <div class="section-heading">
        <span>${window.t("allChaptersInYear")} — ${window.bi(selectedYear.name)}</span>
      </div>
      <div class="chapters-grid">${yearCardsHTML}</div>
    `;

    container.querySelector("#dashboard-continue-btn").addEventListener("click", () => {
      window.SoundFX.playPop();
      openChapter(ch.id);
    });

    container.querySelector("#dashboard-revise-btn").addEventListener("click", () => {
      window.SoundFX.playPop();
      openRevisionForChapter(ch.id, "flashcards");
    });

    const dashLyceeCard = container.querySelector("#dash-lycee-rank-card");
    if (dashLyceeCard) {
      dashLyceeCard.addEventListener("click", () => {
        window.SoundFX.playClick();
        window.AppState.activeRankTrackView = "lycee";
        window.AppState.view = "ranks";
        saveState();
        renderAll();
      });
    }

    const dashSupSelect = container.querySelector("#dash-sup-select");
    if (dashSupSelect) {
      dashSupSelect.addEventListener("change", (e) => {
        window.SoundFX.playPop();
        window.AppState.prepaFiliereSup = e.target.value;
        saveState();
        renderAll();
      });
    }

    const dashSpeSelect = container.querySelector("#dash-spe-select");
    if (dashSpeSelect) {
      dashSpeSelect.addEventListener("change", (e) => {
        window.SoundFX.playPop();
        window.AppState.prepaFiliereSpe = e.target.value;
        saveState();
        renderAll();
      });
    }

    container.querySelectorAll("[data-open-rank-track]").forEach((el) => {
      el.addEventListener("click", () => {
        window.SoundFX.playClick();
        window.AppState.activeRankTrackView = el.dataset.openRankTrack;
        window.AppState.view = "ranks";
        saveState();
        renderAll();
      });
    });

    container.querySelectorAll("[data-open-chapter]").forEach((card) => {
      card.addEventListener("click", () => {
        window.SoundFX.playClick();
        openChapter(card.dataset.openChapter);
      });
    });
  }

  // =========================================================================
  // Render Chapter Study View
  // =========================================================================
  function renderChapterView(container) {
    const ch = window.CurriculumAPI.getChapter(window.AppState.currentChapterId);
    const steps = getChapterSteps(ch);
    const rec = getChapterRecord(ch.id);
    const pct = getChapterPercent(ch.id);
    const trackCount = window.CurriculumAPI.getTrackChapters(ch.trackKey).length;
    const chTotalXP = window.RankSystem.getChapterTotalXP(ch, trackCount);

    if (!UIState.activeStepKey || !steps.some((s) => s.key === UIState.activeStepKey)) {
      UIState.activeStepKey = getNextUnfinishedStepKey(ch);
    }
    const activeStep = steps.find((s) => s.key === UIState.activeStepKey) || steps[0];

    const stepperHTML = steps
      .map((st) => {
        const isDone = rec.completedSteps.includes(st.key);
        const unlocked = isStepUnlocked(ch, st.key);
        const isActive = st.key === activeStep.key;
        const icon = isDone ? "✓" : unlocked ? (st.type === "theory" ? "📖" : st.type === "exercises" ? "✎" : "★") : "🔒";
        return `
          <button class="step-chip ${isActive ? "active" : ""} ${isDone ? "completed" : ""}"
            data-step-key="${st.key}" ${unlocked ? "" : "disabled"}
            title="${unlocked ? window.MathUtils.toPlainText(window.bi(st.label)) : window.t("lockedStep")}">
            <span>${icon}</span>
            <span>${window.bi(st.label)}</span>
          </button>`;
      })
      .join("");

    const bodyHTML =
      activeStep.type === "theory" ? buildTheoryHTML(ch, activeStep, rec) : buildQuizHTML(ch, activeStep, rec);

    container.innerHTML = `
      <div class="chapter-header-card">
        <div class="chapter-header-top">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <span class="badge">${ch.cycle === "prepa" ? "🏛 " : "🎓 "}${window.bi(ch.yearShort)}</span>
              <span class="badge">${ch.themeIcon} ${window.bi(ch.themeName)}</span>
              ${isRanksEnabled() ? `<span class="badge">+${chTotalXP} ${window.t("xpUnit")} (${getTrackLabel(ch.trackKey)})</span>` : ""}
              ${rec.validated ? `<span class="badge badge-success">✓ ${window.t("chapterCompletedBadge")}</span>` : ""}
            </div>
            <h2 class="chapter-header-title">${window.MathUtils.renderMathHTML(window.bi(ch.title))}</h2>
            <p class="chapter-header-sub">${window.MathUtils.renderMathHTML(window.bi(ch.subtitle))}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${
              window.DemonstrationsAPI && window.DemonstrationsAPI.hasDemonstrations(ch.id)
                ? `<button class="btn btn-secondary btn-sm" id="chapter-demos-btn">📐 ${window.t("demoBtnShort")}</button>`
                : ""
            }
            <button class="btn btn-secondary btn-sm" id="chapter-revise-btn">⚡ ${window.t("openRevisionBtn")}</button>
            <button class="btn btn-ghost btn-sm" id="back-dash-btn">← ${window.t("backToDashboard")}</button>
          </div>
        </div>

        <div class="progress-block" style="margin-bottom:0;">
          <div class="progress-header">
            <span class="progress-label">${window.t("progressLabel")}</span>
            <span class="progress-big-pct">${pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      <div class="stepper-bar">${stepperHTML}</div>

      <div id="chapter-step-body">${bodyHTML}</div>
    `;

    container.querySelector("#back-dash-btn").addEventListener("click", () => {
      window.SoundFX.playClick();
      window.AppState.view = "dashboard";
      saveState();
      renderAll();
    });

    container.querySelector("#chapter-revise-btn").addEventListener("click", () => {
      window.SoundFX.playPop();
      openRevisionForChapter(ch.id, "flashcards");
    });

    const demosHeaderBtn = container.querySelector("#chapter-demos-btn");
    if (demosHeaderBtn) {
      demosHeaderBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        openRevisionForChapter(ch.id, "demonstrations");
      });
    }

    container.querySelectorAll("[data-step-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        window.SoundFX.playClick();
        UIState.activeStepKey = btn.dataset.stepKey;
        renderChapterView(container);
      });
    });

    if (activeStep.type === "theory") {
      bindTheoryHandlers(container, ch, activeStep, rec);
    } else {
      bindQuizHandlers(container, ch, activeStep, rec, steps);
    }
  }

  function buildStepByStepExampleHTML(ch, activeStep, example) {
    if (!example) return "";
    if (!example.steps) {
      return `
        <div class="example-box">
          <div class="box-kicker">${window.t("exampleTitle")}</div>
          <div>${window.MathUtils.renderMathHTML(window.bi(example))}</div>
        </div>`;
    }

    const exKey = `${ch.id}:${activeStep.key}`;
    const totalSteps = example.steps.length;
    if (typeof UIState.exampleStepProgress[exKey] !== "number") {
      UIState.exampleStepProgress[exKey] = 1;
    }
    const revealed = Math.min(totalSteps + 1, Math.max(1, UIState.exampleStepProgress[exKey]));
    const allShown = revealed > totalSteps;

    const visibleStepsHTML = example.steps
      .slice(0, Math.min(revealed, totalSteps))
      .map(
        (st, idx) => `
        <div class="example-step-card">
          <div class="example-step-badge">${idx + 1}</div>
          <div class="example-step-body">
            <div class="example-step-title">${window.t("exampleStep")} ${idx + 1} — ${window.MathUtils.renderMathHTML(window.bi(st.title))}</div>
            <div class="example-step-detail">${window.MathUtils.renderMathHTML(window.bi(st.detail))}</div>
          </div>
        </div>`
      )
      .join("");

    const conclusionHTML =
      allShown && example.conclusion
        ? `<div class="example-conclusion-card">
             <div class="box-kicker" style="color:var(--success);margin-bottom:4px;">✓ ${window.t("exampleConclusion")}</div>
             <div>${window.MathUtils.renderMathHTML(window.bi(example.conclusion))}</div>
           </div>`
        : "";

    const nextStepLabel =
      revealed < totalSteps
        ? `${window.t("revealNextStep")} (${revealed + 1}/${totalSteps}) →`
        : `${window.t("exampleConclusion")} →`;

    return `
      <div class="example-box">
        <div class="example-box-header">
          <div class="box-kicker" style="margin-bottom:0;">✦ ${window.t("exampleTitle")}</div>
          <button type="button" class="btn btn-ghost btn-sm" id="example-toggle-all-btn">
            ${allShown ? window.t("collapseSteps") : window.t("revealAllSteps")}
          </button>
        </div>

        <div class="example-problem-banner">
          <span class="badge" style="margin-right:8px;">${window.t("exampleProblem")}</span>
          ${window.MathUtils.renderMathHTML(window.bi(example.problem))}
        </div>

        <div class="example-timeline">${visibleStepsHTML}</div>

        ${conclusionHTML}

        ${
          !allShown
            ? `<div class="example-controls">
                 <button type="button" class="btn btn-secondary btn-sm" id="example-next-step-btn">${nextStepLabel}</button>
               </div>`
            : ""
        }
      </div>`;
  }

  function buildTheoryHTML(ch, activeStep, rec) {
    const sec = ch.sections[activeStep.sectionIndex];
    const isDone = rec.completedSteps.includes(activeStep.key);
    const totalSections = ch.sections.length;

    return `
      <div class="theory-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <span class="badge">${window.t("stepTheory")} · ${window.t("partLabel")} ${activeStep.sectionIndex + 1} ${window.t("ofLabel")} ${totalSections}</span>
          ${isDone ? `<span class="badge badge-success">✓ ${window.t("theoryValidatedBadge")}</span>` : ""}
        </div>

        <h3 class="theory-title">${window.MathUtils.renderMathHTML(window.bi(sec.title))}</h3>
        <div class="theory-prose">${window.MathUtils.renderMathHTML(window.bi(sec.content))}</div>

        ${
          window.DiagramAPI && (sec.diagram || ch.diagram)
            ? window.DiagramAPI.renderDiagramCard(sec.diagram || ch.diagram)
            : ""
        }

        ${
          sec.tip
            ? `<div class="tip-box">
                 <div class="box-kicker">💡 ${window.t("tipTitle")}</div>
                 <div>${window.MathUtils.renderMathHTML(window.bi(sec.tip))}</div>
               </div>`
            : ""
        }

        ${
          sec.formula
            ? `<div class="formula-box">
                 <div class="box-kicker">${window.t("keyFormulaTitle")}</div>
                 <div>${window.MathUtils.renderMathHTML(sec.formula)}</div>
               </div>`
            : ""
        }

        ${buildStepByStepExampleHTML(ch, activeStep, sec.example)}

        ${buildCourseDemonstrationsHTML(ch)}

        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
          <button class="btn btn-primary" id="validate-theory-btn">
            ${window.t("validateTheoryBtn")} →
          </button>
        </div>
      </div>
    `;
  }

  function buildSingleProofCardHTML(chapterId, demo, idx, compact) {
    const demoKey = `${chapterId}:demo:${idx}`;
    const totalSteps = (demo.steps || []).length;
    if (typeof UIState.demoStepProgress[demoKey] !== "number") {
      UIState.demoStepProgress[demoKey] = 1;
    }
    const revealed = Math.min(totalSteps + 1, Math.max(1, UIState.demoStepProgress[demoKey]));
    const allShown = revealed > totalSteps;
    const isExpanded = !compact || !!UIState.courseDemoOpen[demoKey];

    const visibleStepsHTML = (demo.steps || [])
      .slice(0, Math.min(revealed, totalSteps))
      .map(
        (st, sIdx) => `
        <div class="example-step-card">
          <div class="example-step-badge">${sIdx + 1}</div>
          <div class="example-step-body">
            <div class="example-step-title">${window.t("exampleStep")} ${sIdx + 1} — ${window.MathUtils.renderMathHTML(window.bi(st.title))}</div>
            <div class="example-step-detail">${window.MathUtils.renderMathHTML(window.bi(st.detail))}</div>
          </div>
        </div>`
      )
      .join("");

    const qedHTML =
      allShown && demo.qed
        ? `<div class="demo-qed-box">
             <div class="box-kicker" style="color:var(--success);margin-bottom:4px;">✓ ${window.t("demoConclusionLabel")}</div>
             <div>${window.MathUtils.renderMathHTML(window.bi(demo.qed))}</div>
           </div>`
        : "";

    const nextLabel =
      revealed < totalSteps
        ? `${window.t("demoRevealNext")} (${revealed + 1}/${totalSteps}) →`
        : `${window.t("demoConclusionLabel")} →`;

    return `
      <div class="${compact ? "demo-card-compact" : "demo-card"}">
        <div class="demo-card-top">
          <div>
            <span class="badge">📐 ${window.bi(demo.tag)}</span>
            <h4 class="demo-card-title">${window.MathUtils.renderMathHTML(window.bi(demo.title))}</h4>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              compact
                ? `<button type="button" class="btn btn-secondary btn-sm" data-demo-toggle-open="${demoKey}">
                     ${isExpanded ? window.t("demoToggleHide") : window.t("demoToggleShow")}
                   </button>`
                : `<button type="button" class="btn btn-ghost btn-sm" data-demo-toggle-all="${demoKey}" data-demo-total="${totalSteps}">
                     ${allShown ? window.t("demoStepMode") : window.t("demoShowAll")}
                   </button>`
            }
          </div>
        </div>

        <div class="demo-theorem-box">
          <div class="box-kicker">${window.t("demoTheoremLabel")}</div>
          <div>${window.MathUtils.renderMathHTML(window.bi(demo.statement))}</div>
        </div>

        ${
          isExpanded
            ? `
              <div class="demo-idea-box">
                <div class="box-kicker" style="margin-bottom:4px;">💡 ${window.t("demoKeyIdeaLabel")}</div>
                <div>${window.MathUtils.renderMathHTML(window.bi(demo.keyIdea))}</div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                  <div class="box-kicker" style="margin-bottom:0;">✦ ${window.t("demoProofStepsLabel")}</div>
                  ${
                    compact
                      ? `<button type="button" class="btn btn-ghost btn-sm" data-demo-toggle-all="${demoKey}" data-demo-total="${totalSteps}">
                           ${allShown ? window.t("demoStepMode") : window.t("demoShowAll")}
                         </button>`
                      : ""
                  }
                </div>
                <div class="example-timeline">${visibleStepsHTML}</div>
              </div>

              ${qedHTML}

              ${
                !allShown
                  ? `<div class="example-controls">
                       <button type="button" class="btn btn-secondary btn-sm" data-demo-next="${demoKey}" data-demo-total="${totalSteps}">${nextLabel}</button>
                     </div>`
                  : ""
              }
            `
            : ""
        }
      </div>`;
  }

  function buildCourseDemonstrationsHTML(ch) {
    if (!window.DemonstrationsAPI || !window.DemonstrationsAPI.hasDemonstrations(ch.id)) {
      return "";
    }
    const demos = window.DemonstrationsAPI.getChapterDemonstrations(ch.id);
    const cardsHTML = demos.map((d, idx) => buildSingleProofCardHTML(ch.id, d, idx, true)).join("");

    return `
      <div class="demo-course-section">
        <div class="demo-course-header">
          <div>
            <div class="box-kicker" style="margin-bottom:4px;">📐 ${window.t("demoCourseTitle")} (${demos.length})</div>
            <div style="font-size:0.86rem;color:var(--text-secondary);">${window.t("demoCourseSubtitle")}</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="course-open-demos-rev-btn">
            ⚡ ${window.t("demoOpenInRevision")} →
          </button>
        </div>
        ${cardsHTML}
      </div>
    `;
  }

  function bindProofInteractiveHandlers(container, rerenderFn) {
    container.querySelectorAll("[data-demo-toggle-open]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const k = btn.dataset.demoToggleOpen;
        UIState.courseDemoOpen[k] = !UIState.courseDemoOpen[k];
        rerenderFn();
      });
    });

    container.querySelectorAll("[data-demo-next]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const k = btn.dataset.demoNext;
        const total = Number(btn.dataset.demoTotal) || 1;
        const cur = UIState.demoStepProgress[k] || 1;
        UIState.demoStepProgress[k] = Math.min(total + 1, cur + 1);
        rerenderFn();
      });
    });

    container.querySelectorAll("[data-demo-toggle-all]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playClick();
        const k = btn.dataset.demoToggleAll;
        const total = Number(btn.dataset.demoTotal) || 1;
        const cur = UIState.demoStepProgress[k] || 1;
        UIState.demoStepProgress[k] = cur > total ? 1 : total + 1;
        rerenderFn();
      });
    });
  }

  function bindTheoryHandlers(container, ch, activeStep, rec) {
    const sec = ch.sections[activeStep.sectionIndex];
    const exKey = `${ch.id}:${activeStep.key}`;

    const nextExStepBtn = container.querySelector("#example-next-step-btn");
    if (nextExStepBtn && sec.example && sec.example.steps) {
      nextExStepBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const cur = UIState.exampleStepProgress[exKey] || 1;
        UIState.exampleStepProgress[exKey] = Math.min(sec.example.steps.length + 1, cur + 1);
        renderChapterView(container);
      });
    }

    const toggleAllBtn = container.querySelector("#example-toggle-all-btn");
    if (toggleAllBtn && sec.example && sec.example.steps) {
      toggleAllBtn.addEventListener("click", () => {
        window.SoundFX.playClick();
        const total = sec.example.steps.length;
        const cur = UIState.exampleStepProgress[exKey] || 1;
        UIState.exampleStepProgress[exKey] = cur > total ? 1 : total + 1;
        renderChapterView(container);
      });
    }

    bindProofInteractiveHandlers(container, () => renderChapterView(container));

    const openDemoRevBtn = container.querySelector("#course-open-demos-rev-btn");
    if (openDemoRevBtn) {
      openDemoRevBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        openRevisionForChapter(ch.id, "demonstrations");
      });
    }

    const btn = container.querySelector("#validate-theory-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const alreadyDone = rec.completedSteps.includes(activeStep.key);
      if (!alreadyDone) {
        rec.completedSteps.push(activeStep.key);
        saveState();
        window.SoundFX.playSuccess();
        const trackCount = window.CurriculumAPI.getTrackChapters(ch.trackKey).length;
        const xp = window.RankSystem.getStepXP(ch, activeStep.key, trackCount);
        awardTrackXP(ch.trackKey, xp);
      } else {
        window.SoundFX.playPop();
      }
      UIState.activeStepKey = `e${activeStep.sectionIndex}`;
      renderAll();
      scrollViewTop();
    });
  }

  // =========================================================================
  // 10 Exercises & Conclusion Test
  // =========================================================================
  function buildQuizHTML(ch, activeStep, rec) {
    const isConclusion = activeStep.type === "conclusion";
    const items = isConclusion ? ch.conclusionTest : ch.sections[activeStep.sectionIndex].exercises;
    const stateKey = `${ch.id}:${activeStep.key}`;
    const savedAnswers = UIState.answers[stateKey] || items.map(() => "");
    const res = UIState.results[stateKey] || null;
    const alreadyDone = rec.completedSteps.includes(activeStep.key);
    const filledCount = savedAnswers.filter((s) => String(s || "").trim().length > 0).length;

    const keypadSymbols = ["-", "/", "e", "π", "²", "³", "0.5", "√()", "."];
    const keypadHTML = keypadSymbols
      .map((sym) => `<button type="button" class="key-btn" data-insert-sym="${sym}">${sym}</button>`)
      .join("");

    const questionsHTML = items
      .map((item, idx) => {
        const val = savedAnswers[idx] || "";
        const hintOpen = !!UIState.openHints[`${stateKey}:${idx}`];
        let cardClass = "";
        let statusBadge = "";
        if (res && res.checked) {
          if (res.perItem[idx]) {
            cardClass = "is-correct";
            statusBadge = `<span class="badge badge-success">✓ ${window.t("correctLabel")}</span>`;
          } else {
            cardClass = "is-wrong";
            statusBadge = `<span class="badge" style="background:var(--danger-bg);color:var(--danger);border-color:rgba(244,63,94,0.35);">✕ ${window.t("incorrectLabel")}</span>`;
          }
        }

        const itemLabel = isConclusion
          ? `${window.t("questionLabel")} ${idx + 1} / ${items.length}`
          : `${window.t("exerciseLabel")} ${idx + 1} / ${items.length}`;

        return `
          <div class="exercise-card ${cardClass}">
            <div class="exercise-card-head">
              <span class="exercise-num">${itemLabel}</span>
              ${statusBadge}
            </div>
            <div class="exercise-question">${window.MathUtils.renderMathHTML(window.bi(item.question))}</div>
            <div class="answer-row">
              <input
                type="text"
                class="answer-input"
                data-answer-idx="${idx}"
                value="${String(val).replace(/"/g, "&quot;")}"
                placeholder="${window.t("answerPlaceholder")}"
                autocomplete="off"
                inputmode="text"
              />
              ${
                item.hint
                  ? `<button type="button" class="btn btn-ghost btn-sm" data-hint-idx="${idx}">💡 ${window.t("hintBtn")}</button>`
                  : ""
              }
            </div>
            ${hintOpen && item.hint ? `<div class="hint-box">${window.MathUtils.renderMathHTML(window.bi(item.hint))}</div>` : ""}
            ${
              res && res.checked && (res.passed || res.perItem[idx])
                ? `<div class="solution-box"><strong>${window.t("solutionLabel")} :</strong> ${window.MathUtils.renderMathHTML(window.bi(item.solution))}</div>`
                : ""
            }
          </div>`;
      })
      .join("");

    let bannerHTML = "";
    if (res && res.checked) {
      bannerHTML = `
        <div class="result-banner ${res.passed ? "passed" : "failed"}">
          <div>
            ${res.passed ? (isConclusion ? window.t("conclusionPassed") : window.t("passedMsg")) : window.t("failedMsg")}
          </div>
          <div class="result-score-pill">
            ${window.t("scoreLabel")}: ${res.scorePct}% (${res.correctCount}/${res.total})
          </div>
        </div>`;
    }

    let nextBtnHTML = "";
    if ((res && res.passed) || alreadyDone) {
      if (isConclusion) {
        const nextCh = window.CurriculumAPI.getNextChapter(ch.id);
        nextBtnHTML = nextCh
          ? `<button class="btn btn-primary" id="go-next-chapter-btn">${window.t("nextChapterBtn")} →</button>`
          : `<button class="btn btn-primary" id="finish-back-dash-btn">${window.t("backToDashboard")}</button>`;
      } else {
        const hasNextSection = activeStep.sectionIndex + 1 < ch.sections.length;
        nextBtnHTML = `<button class="btn btn-primary" id="go-next-step-btn">${
          hasNextSection ? window.t("nextTheoryBtn") : window.t("goToConclusionBtn")
        } →</button>`;
      }
    }

    return `
      <div class="theory-card">
        <div class="exercise-intro">
          <div>
            <span class="badge">${isConclusion ? "★ " + window.t("stepConclusion") : "✎ " + window.t("exercisesTitle")}</span>
            <h3 class="theory-title" style="margin-top:10px;margin-bottom:6px;">
              ${isConclusion ? window.t("conclusionTitle") : window.t("exercisesTitle")}
            </h3>
            <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">
              ${isConclusion ? window.t("conclusionDesc") : window.t("exercisesRule")}
            </p>
          </div>
          ${alreadyDone ? `<span class="badge badge-success">✓ 80%+</span>` : ""}
        </div>

        <div class="keypad-bar">
          <div class="keypad-keys">
            <span class="keypad-label">${window.t("keypadTitle")} :</span>
            ${keypadHTML}
          </div>
          <span class="answered-pill" id="answered-counter">${filledCount} / ${items.length}</span>
        </div>

        <div class="exercise-list">${questionsHTML}</div>

        ${bannerHTML}

        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
          <button class="btn ${nextBtnHTML ? "btn-secondary" : "btn-primary"}" id="check-answers-btn">
            ${res && res.checked && !res.passed ? window.t("retryBtn") : window.t("checkAnswersBtn")}
          </button>
          ${nextBtnHTML}
        </div>
      </div>
    `;
  }

  function bindQuizHandlers(container, ch, activeStep, rec, steps) {
    const isConclusion = activeStep.type === "conclusion";
    const items = isConclusion ? ch.conclusionTest : ch.sections[activeStep.sectionIndex].exercises;
    const stateKey = `${ch.id}:${activeStep.key}`;

    if (!UIState.answers[stateKey] || UIState.answers[stateKey].length !== items.length) {
      UIState.answers[stateKey] = items.map((_, i) => (UIState.answers[stateKey] && UIState.answers[stateKey][i]) || "");
    }

    const inputs = Array.from(container.querySelectorAll(".answer-input"));
    const counterEl = container.querySelector("#answered-counter");

    function updateCounter() {
      if (!counterEl) return;
      const filled = UIState.answers[stateKey].filter((s) => String(s || "").trim().length > 0).length;
      counterEl.textContent = `${filled} / ${items.length}`;
    }

    inputs.forEach((inp, arrIdx) => {
      const idx = Number(inp.dataset.answerIdx);
      inp.addEventListener("focus", () => {
        UIState.lastFocusedInput = inp;
      });
      inp.addEventListener("input", () => {
        UIState.answers[stateKey][idx] = inp.value;
        updateCounter();
      });
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (arrIdx + 1 < inputs.length) {
            inputs[arrIdx + 1].focus();
          } else {
            const checkBtn = container.querySelector("#check-answers-btn");
            if (checkBtn) checkBtn.click();
          }
        }
      });
    });

    container.querySelectorAll("[data-insert-sym]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const target = UIState.lastFocusedInput || inputs[0];
        if (!target) return;
        const sym = btn.dataset.insertSym;
        const start = target.selectionStart ?? target.value.length;
        const end = target.selectionEnd ?? target.value.length;
        target.value = target.value.slice(0, start) + sym + target.value.slice(end);
        const idx = Number(target.dataset.answerIdx);
        UIState.answers[stateKey][idx] = target.value;
        updateCounter();
        target.focus();
        const cursorPos = sym.endsWith("()") ? start + sym.length - 1 : start + sym.length;
        target.setSelectionRange(cursorPos, cursorPos);
      });
    });

    container.querySelectorAll("[data-hint-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const hKey = `${stateKey}:${btn.dataset.hintIdx}`;
        UIState.openHints[hKey] = !UIState.openHints[hKey];
        renderChapterView(container);
      });
    });

    const checkBtn = container.querySelector("#check-answers-btn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const vals = UIState.answers[stateKey] || [];
        const perItem = items.map((item, idx) =>
          window.MathUtils.checkAnswer(vals[idx] || "", item.answers)
        );
        const correctCount = perItem.filter(Boolean).length;
        const scorePct = Math.round((correctCount / items.length) * 100);
        const passed = scorePct >= 80;

        UIState.results[stateKey] = {
          checked: true,
          passed,
          scorePct,
          correctCount,
          total: items.length,
          perItem
        };

        if (passed) {
          const alreadyDone = rec.completedSteps.includes(activeStep.key);
          if (!alreadyDone) {
            rec.completedSteps.push(activeStep.key);
            if (isConclusion) rec.validated = true;
            saveState();
            window.SoundFX.playComplete();
            const trackCount = window.CurriculumAPI.getTrackChapters(ch.trackKey).length;
            const xp = window.RankSystem.getStepXP(ch, activeStep.key, trackCount);
            awardTrackXP(ch.trackKey, xp);
          } else {
            window.SoundFX.playSuccess();
          }
        } else {
          window.SoundFX.playError();
        }

        renderAll();
      });
    }

    const nextStepBtn = container.querySelector("#go-next-step-btn");
    if (nextStepBtn) {
      nextStepBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const curIdx = steps.findIndex((s) => s.key === activeStep.key);
        if (curIdx >= 0 && curIdx + 1 < steps.length) {
          UIState.activeStepKey = steps[curIdx + 1].key;
          renderChapterView(container);
          scrollViewTop();
        }
      });
    }

    const nextChapterBtn = container.querySelector("#go-next-chapter-btn");
    if (nextChapterBtn) {
      nextChapterBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        const nextCh = window.CurriculumAPI.getNextChapter(ch.id);
        if (nextCh) openChapter(nextCh.id);
      });
    }

    const backDash = container.querySelector("#finish-back-dash-btn");
    if (backDash) {
      backDash.addEventListener("click", () => {
        window.SoundFX.playClick();
        window.AppState.view = "dashboard";
        saveState();
        renderAll();
      });
    }
  }

  // =========================================================================
  // 5-TAB REVISION SPACE: Flashcards, Flash MCQ, Mind Map, Fiche, Rédaction DS
  // =========================================================================
  function renderRevisionView(container) {
    const rev = window.AppState.revision;
    if (!rev.cycle) rev.cycle = "lycee";
    const cycleYears = window.CurriculumAPI.getYearsByCycle(rev.cycle);
    if (!cycleYears.some((y) => y.id === rev.yearId)) {
      rev.yearId = cycleYears[0].id;
    }
    const yearChapters = window.CurriculumAPI.getAllChapters().filter((c) => c.yearId === rev.yearId);

    const showDemoTab = !!(window.DemonstrationsAPI && window.DemonstrationsAPI.isProofEligibleYear(rev.yearId));
    if (!showDemoTab && rev.tab === "demonstrations") {
      rev.tab = "flashcards";
    }

    const allowMix = rev.tab === "flashcards" || rev.tab === "mcq";
    if (!allowMix && rev.chapterId === "__all__") {
      rev.chapterId = yearChapters[0].id;
    } else if (rev.chapterId !== "__all__" && !yearChapters.some((c) => c.id === rev.chapterId)) {
      rev.chapterId = yearChapters[0].id;
    }

    const yearPillsHTML = cycleYears
      .map(
        (y) => `
        <button class="year-tab ${y.id === rev.yearId ? "active" : ""}" style="padding:7px 11px;" data-rev-year="${y.id}">
          ${window.bi(y.shortName)}
        </button>`
      )
      .join("");

    const chapterOptionsHTML =
      (allowMix
        ? `<option value="__all__" ${rev.chapterId === "__all__" ? "selected" : ""}>✦ ${window.t("revAllYearOption")}</option>`
        : "") +
      yearChapters
        .map((c) => {
          const plainTitle = window.MathUtils.toPlainText(window.bi(c.title));
          return `<option value="${c.id}" ${rev.chapterId === c.id ? "selected" : ""}>${c.themeIcon} ${plainTitle}</option>`;
        })
        .join("");

    let contentHTML = "";
    if (rev.tab === "flashcards") contentHTML = buildFlashcardsHTML(rev);
    else if (rev.tab === "mcq") contentHTML = buildFlashMCQHTML(rev);
    else if (rev.tab === "mindmap") contentHTML = buildMindMapHTML(rev);
    else if (rev.tab === "fiche") contentHTML = buildFicheHTML(rev);
    else if (rev.tab === "demonstrations") contentHTML = buildDemonstrationsHTML(rev);
    else contentHTML = buildRedactionHTML(rev);

    container.innerHTML = `
      <div class="dashboard-welcome">
        <h2>⚡ ${window.t("revisionTitle")}</h2>
        <p>${window.t("revisionSubtitle")}</p>
      </div>

      <div class="rev-controls-card">
        <div class="rev-top-row">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <button class="cycle-btn ${rev.cycle === "lycee" ? "active" : ""}" data-rev-cycle="lycee">🎓 ${window.t("cycleLycee")}</button>
            <button class="cycle-btn ${rev.cycle === "prepa" ? "active" : ""}" data-rev-cycle="prepa">🏛 ${window.t("cyclePrepa")}</button>
            <div class="rev-year-pills">${yearPillsHTML}</div>
          </div>
          <div class="rev-select-wrap">
            <label for="rev-chapter-select" style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">${window.t("revChapterSelectLabel")}:</label>
            <select id="rev-chapter-select" class="rev-select">${chapterOptionsHTML}</select>
          </div>
        </div>

        <div class="rev-mode-tabs ${showDemoTab ? "six-tabs" : "five-tabs"}">
          <button class="rev-mode-tab ${rev.tab === "flashcards" ? "active" : ""}" data-rev-tab="flashcards">🃏 ${window.t("revTabFlashcards")}</button>
          <button class="rev-mode-tab ${rev.tab === "mcq" ? "active" : ""}" data-rev-tab="mcq">⚡ ${window.t("revTabMCQ")}</button>
          <button class="rev-mode-tab ${rev.tab === "mindmap" ? "active" : ""}" data-rev-tab="mindmap">🧠 ${window.t("revTabMindmap")}</button>
          <button class="rev-mode-tab ${rev.tab === "fiche" ? "active" : ""}" data-rev-tab="fiche">📄 ${window.t("revTabFiche")}</button>
          <button class="rev-mode-tab ${rev.tab === "redaction" ? "active" : ""}" data-rev-tab="redaction">✍️ ${window.t("revTabRedaction")}</button>
          ${
            showDemoTab
              ? `<button class="rev-mode-tab ${rev.tab === "demonstrations" ? "active" : ""}" data-rev-tab="demonstrations">📐 ${window.t("revTabDemo")}</button>`
              : ""
          }
        </div>
      </div>

      <div id="rev-mode-body">${contentHTML}</div>
    `;

    container.querySelectorAll("[data-rev-cycle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        rev.cycle = btn.dataset.revCycle;
        const firstYear = window.CurriculumAPI.getYearsByCycle(rev.cycle)[0];
        rev.yearId = rev.cycle === "prepa" ? window.AppState.prepaFiliereSup : firstYear.id;
        const firstCh = window.CurriculumAPI.getAllChapters().find((c) => c.yearId === rev.yearId);
        rev.chapterId = firstCh.id;
        UIState.fcDeckKey = null;
        UIState.mcqDeckKey = null;
        UIState.mmFocusedBranch = null;
        saveState();
        renderRevisionView(container);
      });
    });

    container.querySelectorAll("[data-rev-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        rev.yearId = btn.dataset.revYear;
        const firstCh = window.CurriculumAPI.getAllChapters().find((c) => c.yearId === rev.yearId);
        rev.chapterId = firstCh.id;
        UIState.fcDeckKey = null;
        UIState.mcqDeckKey = null;
        UIState.mmFocusedBranch = null;
        saveState();
        renderRevisionView(container);
      });
    });

    container.querySelector("#rev-chapter-select").addEventListener("change", (e) => {
      window.SoundFX.playClick();
      rev.chapterId = e.target.value;
      UIState.fcDeckKey = null;
      UIState.mcqDeckKey = null;
      UIState.mmFocusedBranch = null;
      saveState();
      renderRevisionView(container);
    });

    container.querySelectorAll("[data-rev-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        rev.tab = btn.dataset.revTab;
        if (rev.tab !== "flashcards" && rev.tab !== "mcq" && rev.chapterId === "__all__") {
          const firstCh = window.CurriculumAPI.getAllChapters().find((c) => c.yearId === rev.yearId);
          rev.chapterId = firstCh.id;
        }
        UIState.mmFocusedBranch = null;
        saveState();
        renderRevisionView(container);
      });
    });

    if (rev.tab === "flashcards") bindFlashcardsHandlers(container, rev);
    else if (rev.tab === "mcq") bindFlashMCQHandlers(container, rev);
    else if (rev.tab === "mindmap") bindMindMapHandlers(container);
    else if (rev.tab === "demonstrations") bindProofInteractiveHandlers(container, () => renderRevisionView(container));
  }

  // --- Mode 1: Flashcards ---
  function getActiveFlashcardDeck(rev) {
    const deckKey = `${rev.yearId}:${rev.chapterId}`;
    const rawCards =
      rev.chapterId === "__all__"
        ? window.RevisionAPI.getYearFlashcards(rev.yearId)
        : window.RevisionAPI.getChapterRevision(rev.chapterId).flashcards.map((fc, i) =>
            Object.assign({}, fc, { chapterId: rev.chapterId, origIdx: i })
          );

    if (UIState.fcDeckKey !== deckKey || !UIState.fcOrder || UIState.fcOrder.length !== rawCards.length) {
      UIState.fcDeckKey = deckKey;
      UIState.fcOrder = rawCards.map((_, i) => i);
      UIState.fcIndex = 0;
      UIState.fcFlipped = false;
    }

    return UIState.fcOrder.map((origI) => ({
      ...rawCards[origI],
      cardKey: `${rawCards[origI].chapterId}:${origI}`
    }));
  }

  function buildFlashcardsHTML(rev) {
    const deck = getActiveFlashcardDeck(rev);
    const card = deck[UIState.fcIndex] || deck[0];
    const masteredCount = deck.filter((c) => !!rev.masteredCards[c.cardKey]).length;
    const isMastered = !!rev.masteredCards[card.cardKey];

    return `
      <div class="flashcard-stage">
        <div class="flashcard-meta">
          <span>${UIState.fcIndex + 1} / ${deck.length}</span>
          <span class="badge ${masteredCount === deck.length ? "badge-success" : ""}">
            ✓ ${masteredCount} / ${deck.length} ${window.t("fcMasteredCount")}
          </span>
        </div>

        <div class="flashcard-scene ${UIState.fcFlipped ? "flipped" : ""}" id="flashcard-scene">
          <div class="flashcard-inner">
            <div class="flashcard-face flashcard-front">
              <div style="display:flex;gap:8px;align-items:center;">
                <span class="badge">${window.t("fcFrontLabel")}</span>
                ${isMastered ? `<span class="badge badge-success">✓ ${window.t("fcMastered")}</span>` : ""}
              </div>
              <div class="flashcard-body">${window.MathUtils.renderMathHTML(window.bi(card.q))}</div>
              <div class="flashcard-hint">↻ ${window.t("fcTapToFlip")}</div>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="badge badge-success">${window.t("fcBackLabel")}</span>
              <div class="flashcard-body">${window.MathUtils.renderMathHTML(window.bi(card.a))}</div>
              <div class="flashcard-hint">↻ ${window.t("fcTapToFlip")}</div>
            </div>
          </div>
        </div>

        <div class="flashcard-actions">
          <button class="btn btn-secondary btn-sm" id="fc-prev-btn">← ${window.t("fcPrev")}</button>
          <button class="btn btn-ghost btn-sm" id="fc-review-btn">↻ ${window.t("fcReviewAgain")}</button>
          <button class="btn btn-primary btn-sm" id="fc-master-btn">✓ ${window.t("fcMastered")}</button>
          <button class="btn btn-secondary btn-sm" id="fc-next-btn">${window.t("fcNext")} →</button>
          <button class="btn btn-ghost btn-sm" id="fc-shuffle-btn">🔀 ${window.t("fcShuffle")}</button>
        </div>
      </div>
    `;
  }

  function bindFlashcardsHandlers(container, rev) {
    const deck = getActiveFlashcardDeck(rev);
    const card = deck[UIState.fcIndex] || deck[0];

    container.querySelector("#flashcard-scene").addEventListener("click", () => {
      window.SoundFX.playPop();
      UIState.fcFlipped = !UIState.fcFlipped;
      renderRevisionView(container);
    });

    container.querySelector("#fc-prev-btn").addEventListener("click", () => {
      window.SoundFX.playClick();
      UIState.fcIndex = (UIState.fcIndex - 1 + deck.length) % deck.length;
      UIState.fcFlipped = false;
      renderRevisionView(container);
    });

    container.querySelector("#fc-next-btn").addEventListener("click", () => {
      window.SoundFX.playClick();
      UIState.fcIndex = (UIState.fcIndex + 1) % deck.length;
      UIState.fcFlipped = false;
      renderRevisionView(container);
    });

    container.querySelector("#fc-review-btn").addEventListener("click", () => {
      window.SoundFX.playClick();
      delete rev.masteredCards[card.cardKey];
      saveState();
      UIState.fcIndex = (UIState.fcIndex + 1) % deck.length;
      UIState.fcFlipped = false;
      renderRevisionView(container);
    });

    container.querySelector("#fc-master-btn").addEventListener("click", () => {
      rev.masteredCards[card.cardKey] = true;
      saveState();
      const nowAll = deck.every((c) => !!rev.masteredCards[c.cardKey]);
      if (nowAll) window.SoundFX.playComplete();
      else window.SoundFX.playSuccess();
      UIState.fcIndex = (UIState.fcIndex + 1) % deck.length;
      UIState.fcFlipped = false;
      renderRevisionView(container);
    });

    container.querySelector("#fc-shuffle-btn").addEventListener("click", () => {
      window.SoundFX.playPop();
      for (let i = UIState.fcOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [UIState.fcOrder[i], UIState.fcOrder[j]] = [UIState.fcOrder[j], UIState.fcOrder[i]];
      }
      UIState.fcIndex = 0;
      UIState.fcFlipped = false;
      renderRevisionView(container);
    });
  }

  // --- Mode 2: Flash MCQ ---
  function ensureMCQDeck(rev, forceReset = false) {
    const deckKey = `${rev.yearId}:${rev.chapterId}`;
    if (!forceReset && UIState.mcqDeckKey === deckKey && UIState.mcqQuestions.length > 0) return;
    const raw =
      rev.chapterId === "__all__"
        ? window.RevisionAPI.getYearMCQs(rev.yearId)
        : window.RevisionAPI.getChapterRevision(rev.chapterId).mcqs;

    const copy = raw.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    UIState.mcqDeckKey = deckKey;
    UIState.mcqQuestions = copy.slice(0, 8);
    UIState.mcqIdx = 0;
    UIState.mcqSelected = null;
    UIState.mcqScore = 0;
    UIState.mcqStreak = 0;
    UIState.mcqFinished = false;
  }

  function buildFlashMCQHTML(rev) {
    ensureMCQDeck(rev, false);
    const qs = UIState.mcqQuestions;

    if (UIState.mcqFinished) {
      const pct = Math.round((UIState.mcqScore / qs.length) * 100);
      const passed = pct >= 80;
      return `
        <div class="mcq-card" style="text-align:center;">
          <span class="badge ${passed ? "badge-success" : ""}">⚡ ${window.t("revTabMCQ")}</span>
          <h3 class="theory-title" style="margin:14px 0 8px;">${window.t("mcqDoneTitle")}</h3>
          <div style="font-family:var(--font-display);font-size:2.6rem;font-weight:800;color:${passed ? "var(--success)" : "var(--accent-bright)"};margin:8px 0;">
            ${pct}% (${UIState.mcqScore}/${qs.length})
          </div>
          <p style="color:var(--text-secondary);margin-bottom:22px;">
            ${passed ? window.t("mcqPassedBonus") : window.t("mcqKeepGoing")}
          </p>
          <button class="btn btn-primary" id="mcq-restart-btn">↻ ${window.t("mcqRestartBtn")}</button>
        </div>`;
    }

    const qObj = qs[UIState.mcqIdx];
    const letters = ["A", "B", "C", "D"];
    const answered = UIState.mcqSelected !== null;
    const progressPct = Math.round((UIState.mcqIdx / qs.length) * 100);

    const optsHTML = qObj.options
      .map((opt, idx) => {
        let cls = "";
        if (answered) {
          if (idx === qObj.correct) cls = "opt-correct";
          else if (idx === UIState.mcqSelected) cls = "opt-wrong";
        }
        return `
          <button type="button" class="mcq-opt-btn ${cls}" data-mcq-opt="${idx}" ${answered ? "disabled" : ""}>
            <span class="mcq-letter">${letters[idx]}</span>
            <span>${window.MathUtils.renderMathHTML(window.bi(opt))}</span>
          </button>`;
      })
      .join("");

    return `
      <div class="mcq-card">
        <div class="mcq-header">
          <span class="badge">${window.t("questionLabel")} ${UIState.mcqIdx + 1} / ${qs.length}</span>
          <span class="badge">🔥 ${window.t("mcqStreakLabel")}: ${UIState.mcqStreak}</span>
        </div>

        <div class="mini-progress-track" style="height:6px;margin-top:0;">
          <div class="mini-progress-fill" style="width:${progressPct}%"></div>
        </div>

        <div class="mcq-question">${window.MathUtils.renderMathHTML(window.bi(qObj.q))}</div>

        <div class="mcq-options">${optsHTML}</div>

        ${
          answered
            ? `<div class="solution-box" style="margin-bottom:16px;">
                 <strong>${window.t("solutionLabel")} :</strong> ${window.MathUtils.renderMathHTML(window.bi(qObj.exp))}
               </div>
               <div style="display:flex;justify-content:flex-end;">
                 <button class="btn btn-primary" id="mcq-next-btn">
                   ${UIState.mcqIdx + 1 < qs.length ? window.t("mcqNextBtn") + " →" : window.t("mcqFinishBtn")}
                 </button>
               </div>`
            : ""
        }
      </div>
    `;
  }

  function bindFlashMCQHandlers(container, rev) {
    const qs = UIState.mcqQuestions;
    const restartBtn = container.querySelector("#mcq-restart-btn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        window.SoundFX.playPop();
        ensureMCQDeck(rev, true);
        renderRevisionView(container);
      });
      return;
    }

    container.querySelectorAll("[data-mcq-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (UIState.mcqSelected !== null) return;
        const choice = Number(btn.dataset.mcqOpt);
        const qObj = qs[UIState.mcqIdx];
        UIState.mcqSelected = choice;
        if (choice === qObj.correct) {
          UIState.mcqScore += 1;
          UIState.mcqStreak += 1;
          window.SoundFX.playSuccess();
        } else {
          UIState.mcqStreak = 0;
          window.SoundFX.playError();
        }
        renderRevisionView(container);
      });
    });

    const nextBtn = container.querySelector("#mcq-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        window.SoundFX.playClick();
        if (UIState.mcqIdx + 1 < qs.length) {
          UIState.mcqIdx += 1;
          UIState.mcqSelected = null;
        } else {
          UIState.mcqFinished = true;
          const pct = Math.round((UIState.mcqScore / qs.length) * 100);
          if (pct >= 80) window.SoundFX.playComplete();
        }
        renderRevisionView(container);
      });
    }
  }

  // --- Mode 3: Mind Map ---
  function buildMindMapHTML(rev) {
    const ch = window.CurriculumAPI.getChapter(rev.chapterId);
    const mm = window.RevisionAPI.getChapterRevision(ch.id).mindmap;
    const focused = UIState.mmFocusedBranch;

    const branchesHTML = mm.branches
      .map((br, idx) => {
        const isFocused = focused === idx;
        const isDimmed = focused !== null && focused !== idx;
        const leavesHTML = br.nodes
          .map((n) => `<div class="mm-leaf">${window.MathUtils.renderMathHTML(window.bi(n))}</div>`)
          .join("");
        return `
          <div class="mm-branch-card ${isFocused ? "focused" : ""} ${isDimmed ? "dimmed" : ""}"
               style="--mm-color:${br.color}" data-mm-branch="${idx}">
            <div class="mm-branch-title">
              <span class="mm-dot"></span>
              <span>${window.MathUtils.renderMathHTML(window.bi(br.title))}</span>
            </div>
            <div class="mm-leaf-list">${leavesHTML}</div>
          </div>`;
      })
      .join("");

    return `
      <div class="mindmap-wrapper">
        <div class="mindmap-canvas">
          <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">${window.t("mmHint")}</div>
          <div class="mm-center-node">${window.MathUtils.renderMathHTML(window.bi(mm.center))}</div>
          <div class="mm-trunk"></div>
          <div class="mm-branches-grid">${branchesHTML}</div>
        </div>
      </div>
    `;
  }

  function bindMindMapHandlers(container) {
    container.querySelectorAll("[data-mm-branch]").forEach((card) => {
      card.addEventListener("click", () => {
        window.SoundFX.playPop();
        const idx = Number(card.dataset.mmBranch);
        UIState.mmFocusedBranch = UIState.mmFocusedBranch === idx ? null : idx;
        renderRevisionView(container);
      });
    });
  }

  // --- Mode 4: NEW Fiche de révision ---
  function buildFicheHTML(rev) {
    const fiche = window.RevisionAPI.getChapterFiche(rev.chapterId);

    const formulasHTML = fiche.formulas
      .map((f) => `<div class="formula-box" style="margin-bottom:10px;">${window.MathUtils.renderMathHTML(f)}</div>`)
      .join("");

    const pointsHTML = fiche.keyPoints
      .map(
        (pt) => `
        <div class="fiche-point-card">
          <div class="fiche-point-q">${window.MathUtils.renderMathHTML(window.bi(pt.title))}</div>
          <div class="fiche-point-a">${window.MathUtils.renderMathHTML(window.bi(pt.body))}</div>
        </div>`
      )
      .join("");

    const tipsHTML = fiche.tips
      .map(
        (tp) => `
        <div class="tip-box" style="margin-bottom:10px;">
          <div>${window.MathUtils.renderMathHTML(window.bi(tp))}</div>
        </div>`
      )
      .join("");

    return `
      <div class="fiche-sheet">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <span class="badge">📄 ${window.t("ficheTitle")} · ${window.bi(fiche.yearShort)}</span>
            <h3 class="theory-title" style="margin:10px 0 0;">${window.MathUtils.renderMathHTML(window.bi(fiche.title))}</h3>
          </div>
          <span class="badge">${window.bi(fiche.themeName)}</span>
        </div>

        ${
          formulasHTML
            ? `<div>
                 <div class="box-kicker">✦ ${window.t("ficheFormulas")}</div>
                 ${formulasHTML}
               </div>`
            : ""
        }

        <div>
          <div class="box-kicker">✦ ${window.t("ficheEssentials")}</div>
          <div class="fiche-grid">${pointsHTML}</div>
        </div>

        ${
          tipsHTML
            ? `<div>
                 <div class="box-kicker" style="color:var(--warning);">💡 ${window.t("ficheTraps")}</div>
                 ${tipsHTML}
               </div>`
            : ""
        }
      </div>
    `;
  }

  // --- Mode 5: NEW Rédaction DS / Concours ---
  function buildRedactionHTML(rev) {
    const redac = window.RevisionAPI.getChapterRedaction(rev.chapterId);

    const blocksHTML = redac.lines
      .map(
        (ln) => `
        <div class="redac-block">
          <div class="redac-prose">${window.MathUtils.renderMathHTML(window.bi(ln.text))}</div>
          <div class="redac-grader-box">
            <div class="redac-grader-kicker">🎯 ${window.t("redacGraderNote")}</div>
            <div>${window.MathUtils.renderMathHTML(window.bi(ln.note))}</div>
          </div>
        </div>`
      )
      .join("");

    return `
      <div class="redac-card">
        <div>
          <span class="badge">✍️ ${window.t("revTabRedaction")}</span>
          <h3 class="theory-title" style="margin:10px 0 0;">${window.MathUtils.renderMathHTML(window.bi(redac.title))}</h3>
        </div>

        <div class="example-problem-banner" style="margin-bottom:0;">
          <div class="box-kicker">${window.t("redacStatement")}</div>
          <div>${window.MathUtils.renderMathHTML(window.bi(redac.statement))}</div>
        </div>

        <div>
          <div class="box-kicker" style="margin-bottom:10px;">✦ ${window.t("redacExpected")}</div>
          <div class="redac-paper">${blocksHTML}</div>
        </div>
      </div>
    `;
  }

  // --- Mode 6: Démonstrations (Maths Expertes & Prépa) ---
  function buildDemonstrationsHTML(rev) {
    const ch = window.CurriculumAPI.getChapter(rev.chapterId);
    const demos = (window.DemonstrationsAPI && window.DemonstrationsAPI.getChapterDemonstrations(ch.id)) || [];
    const cardsHTML = demos.map((d, idx) => buildSingleProofCardHTML(ch.id, d, idx, false)).join("");

    return `
      <div class="demo-stack">
        <div class="fiche-sheet" style="padding:20px 24px;gap:8px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <span class="badge">📐 ${window.t("revTabDemo")} · ${window.bi(ch.yearShort)}</span>
              <h3 class="theory-title" style="margin:8px 0 0;">${window.MathUtils.renderMathHTML(window.bi(ch.title))}</h3>
            </div>
            <span class="badge">${demos.length} ${demos.length > 1 ? window.t("revTabDemo").toLowerCase() : window.t("revTabDemo").toLowerCase().replace(/s$/, "")}</span>
          </div>
          <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${window.t("demoCourseSubtitle")}</p>
        </div>
        ${cardsHTML}
      </div>
    `;
  }

  // =========================================================================
  // Render Ranks Ladder View (Independent Lycée & Prépa Filières · Fer -> Légende)
  // =========================================================================
  function renderRanksView(container) {
    const tracks = [
      { key: "lycee", label: `🎓 ${window.t("cycleLycee")}` },
      { key: "mpsi", label: "🏛 MPSI" },
      { key: "pcsi", label: "🏛 PCSI" },
      { key: "mp", label: "🏛 MP" },
      { key: "pc", label: "🏛 PC" },
      { key: "psi", label: "🏛 PSI" }
    ];

    const activeTrack = window.AppState.activeRankTrackView || "lycee";
    const trackXP = window.AppState.xpByTrack[activeTrack] || 0;
    const rankInfo = window.RankSystem.getRankByXP(trackXP);

    const trackTabsHTML = tracks
      .map(
        (tr) => `
        <button class="rank-track-pill ${tr.key === activeTrack ? "active" : ""}" data-rank-track="${tr.key}">
          ${tr.label} · ${window.AppState.xpByTrack[tr.key] || 0} ${window.t("xpUnit")}
        </button>`
      )
      .join("");

    const tiersHTML = window.RankSystem.TIERS.map((tier, tIdx) => {
      const isCurrentTier = rankInfo.rank.tierKey === tier.key;
      const tierRanks = window.RankSystem.RANKS.filter((r) => r.tierKey === tier.key);
      const minXP = tierRanks[0].minXP;
      const maxXP = tier.divisions > 1 ? tierRanks[tierRanks.length - 1].minXP + 99 : "2400+";
      const displayDiv = isCurrentTier ? rankInfo.rank.division : tier.divisions > 1 ? 3 : 0;

      return `
        <div class="rank-tier-card ${isCurrentTier ? "current" : ""}">
          ${isCurrentTier ? `<span class="badge">${window.t("currentRank")}</span>` : `<span style="height:26px;"></span>`}
          <div>${window.RankSystem.getEmblemSVG(tier.key, displayDiv, 92)}</div>
          <div class="rank-tier-name" style="color:${tier.glow}">${window.bi(tier.name)}</div>
          <div class="rank-tier-range">${minXP} – ${maxXP} ${window.t("xpUnit")}</div>
          <button class="btn btn-ghost btn-sm" data-preview-tier="${tIdx}">
            ✦ ${window.t("previewAnimBtn")}
          </button>
        </div>`;
    }).join("");

    container.innerHTML = `
      <div class="dashboard-welcome" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;">
        <div>
          <h2>${window.t("ranksTitle")}</h2>
          <p>${window.t("ranksSubtitle")}</p>
        </div>
        <div class="badge" style="font-size:0.86rem;padding:8px 14px;">
          ${getTrackLabel(activeTrack)} · ${window.bi(rankInfo.rank.name)} · ${rankInfo.totalXP} / 2400 ${window.t("xpUnit")}
        </div>
      </div>

      <div class="rank-track-tabs">${trackTabsHTML}</div>

      <div class="ranks-grid">${tiersHTML}</div>
    `;

    container.querySelectorAll("[data-rank-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.SoundFX.playPop();
        window.AppState.activeRankTrackView = btn.dataset.rankTrack;
        saveState();
        renderAll();
      });
    });

    container.querySelectorAll("[data-preview-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tierIdx = Number(btn.dataset.previewTier);
        const targetTier = window.RankSystem.TIERS[tierIdx];
        const prevTier = window.RankSystem.TIERS[Math.max(0, tierIdx - 1)];
        const newRankObj =
          window.RankSystem.RANKS.find((r) => r.tierKey === targetTier.key) || window.RankSystem.RANKS[0];
        const oldRankObj =
          tierIdx === 0
            ? window.RankSystem.RANKS[0]
            : window.RankSystem.RANKS.filter((r) => r.tierKey === prevTier.key).slice(-1)[0];
        showRankUpAnimation(oldRankObj, newRankObj, getTrackLabel(activeTrack));
      });
    });
  }

  // =========================================================================
  // Render Settings Modal (includes Prépa Sup & Spé Filières)
  // =========================================================================
  function renderSettingsModal() {
    const modal = document.getElementById("settings-modal");
    if (!UIState.settingsOpen) {
      modal.classList.add("hidden");
      return;
    }

    const { lang, theme, sound, layout, accentColor } = window.AppState.settings;
    const ranksOn = isRanksEnabled();
    const activeAccent = accentColor || "blue";
    const sup = window.AppState.prepaFiliereSup || "mpsi";
    const spe = window.AppState.prepaFiliereSpe || "mp";

    const paletteHTML = ACCENT_PALETTES.map(
      (p) => `
      <button type="button" class="color-swatch-btn ${activeAccent === p.key ? "active" : ""}" data-set-accent="${p.key}">
        <span class="color-swatch-dot" style="background:${p.swatch};"></span>
        <span>${window.t(p.labelKey)}</span>
      </button>`
    ).join("");

    modal.innerHTML = `
      <div class="modal-card">
        <div class="modal-head">
          <h3>⚙ ${window.t("settingsTitle")}</h3>
          <button class="btn btn-ghost btn-sm" id="close-settings-btn">✕</button>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingLayout")}</span>
          <div class="segmented">
            <button class="seg-btn ${layout === "pc" ? "active" : ""}" data-set-layout="pc">🖥 ${window.t("layoutPC")}</button>
            <button class="seg-btn ${layout === "phone" ? "active" : ""}" data-set-layout="phone">📱 ${window.t("layoutPhone")}</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingRanks")}</span>
          <div class="segmented">
            <button class="seg-btn ${ranksOn ? "active" : ""}" data-set-ranks="true">◈ ${window.t("ranksOn")}</button>
            <button class="seg-btn ${!ranksOn ? "active" : ""}" data-set-ranks="false">○ ${window.t("ranksOff")}</button>
          </div>
        </div>

        <div class="setting-row setting-row-stack">
          <span class="setting-label">🎨 ${window.t("settingAccent")}</span>
          <div class="color-palette-grid">${paletteHTML}</div>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingPrepaSup")}</span>
          <div class="segmented">
            <button class="seg-btn ${sup === "mpsi" ? "active" : ""}" data-set-sup="mpsi">MPSI</button>
            <button class="seg-btn ${sup === "pcsi" ? "active" : ""}" data-set-sup="pcsi">PCSI</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingPrepaSpe")}</span>
          <div class="segmented">
            <button class="seg-btn ${spe === "mp" ? "active" : ""}" data-set-spe="mp">MP</button>
            <button class="seg-btn ${spe === "pc" ? "active" : ""}" data-set-spe="pc">PC</button>
            <button class="seg-btn ${spe === "psi" ? "active" : ""}" data-set-spe="psi">PSI</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingLang")}</span>
          <div class="segmented">
            <button class="seg-btn ${lang === "fr" ? "active" : ""}" data-set-lang="fr">Français</button>
            <button class="seg-btn ${lang === "en" ? "active" : ""}" data-set-lang="en">English</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingTheme")}</span>
          <div class="segmented">
            <button class="seg-btn ${theme === "dark" ? "active" : ""}" data-set-theme="dark">☾ ${window.t("themeDark")}</button>
            <button class="seg-btn ${theme === "light" ? "active" : ""}" data-set-theme="light">☀ ${window.t("themeLight")}</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">${window.t("settingSound")}</span>
          <div class="segmented">
            <button class="seg-btn ${sound ? "active" : ""}" data-set-sound="true">🔊 ${window.t("soundOn")}</button>
            <button class="seg-btn ${!sound ? "active" : ""}" data-set-sound="false">🔇 ${window.t("soundOff")}</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">📲 ${window.t("settingInstall")}</span>
          ${
            UIState.isInstalledPWA
              ? `<span class="badge badge-success">✓ ${window.t("installAppInstalled")}</span>`
              : `<button class="btn btn-secondary btn-sm" id="install-pwa-btn">📲 ${window.t("installAppBtn")}</button>`
          }
        </div>
        ${
          UIState.showInstallHint && !UIState.isInstalledPWA
            ? `<div class="tip-box" style="margin:6px 0 10px;font-size:0.82rem;">${window.t("installAppHint")}</div>`
            : ""
        }

        <div class="setting-row">
          <span class="setting-label">${window.t("settingReset")}</span>
          <button class="btn btn-danger btn-sm" id="reset-progress-btn">${window.t("settingResetBtn")}</button>
        </div>

        <div style="margin-top:20px;display:flex;justify-content:flex-end;">
          <button class="btn btn-primary btn-sm" id="done-settings-btn">${window.t("closeBtn")}</button>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");

    const close = () => {
      window.SoundFX.playClick();
      UIState.settingsOpen = false;
      modal.classList.add("hidden");
    };

    modal.querySelector("#close-settings-btn").addEventListener("click", close);
    modal.querySelector("#done-settings-btn").addEventListener("click", close);
    modal.onclick = (e) => {
      if (e.target === modal) close();
    };

    modal.querySelectorAll("[data-set-layout]").forEach((btn) => {
      btn.addEventListener("click", () => setLayout(btn.dataset.setLayout));
    });

    modal.querySelectorAll("[data-set-ranks]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.settings.ranksEnabled = btn.dataset.setRanks === "true";
        if (!isRanksEnabled() && window.AppState.view === "ranks") {
          window.AppState.view = "dashboard";
        }
        window.SoundFX.playPop();
        saveState();
        renderAll();
        renderSettingsModal();
      });
    });

    modal.querySelectorAll("[data-set-accent]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.settings.accentColor = btn.dataset.setAccent;
        window.SoundFX.playPop();
        applyTheme();
        saveState();
        renderAll();
        renderSettingsModal();
      });
    });

    modal.querySelectorAll("[data-set-sup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.prepaFiliereSup = btn.dataset.setSup;
        window.SoundFX.playPop();
        saveState();
        renderAll();
        renderSettingsModal();
      });
    });

    modal.querySelectorAll("[data-set-spe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.prepaFiliereSpe = btn.dataset.setSpe;
        window.SoundFX.playPop();
        saveState();
        renderAll();
        renderSettingsModal();
      });
    });

    modal.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.settings.lang = btn.dataset.setLang;
        window.SoundFX.playPop();
        applyTheme();
        saveState();
        renderAll();
        renderSettingsModal();
      });
    });

    modal.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.settings.theme = btn.dataset.setTheme;
        window.SoundFX.playPop();
        applyTheme();
        saveState();
        renderAll();
        renderSettingsModal();
      });
    });

    modal.querySelectorAll("[data-set-sound]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.AppState.settings.sound = btn.dataset.setSound === "true";
        if (window.AppState.settings.sound) window.SoundFX.playPop();
        saveState();
        renderSidebar();
        renderSettingsModal();
      });
    });

    const installBtn = modal.querySelector("#install-pwa-btn");
    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        window.SoundFX.playPop();
        if (UIState.deferredInstallPrompt) {
          UIState.deferredInstallPrompt.prompt();
          try {
            const choice = await UIState.deferredInstallPrompt.userChoice;
            if (choice && choice.outcome === "accepted") {
              UIState.isInstalledPWA = true;
            }
          } catch (_) {}
          UIState.deferredInstallPrompt = null;
          renderSettingsModal();
        } else {
          UIState.showInstallHint = !UIState.showInstallHint;
          renderSettingsModal();
        }
      });
    }

    modal.querySelector("#reset-progress-btn").addEventListener("click", () => {
      if (window.confirm(window.t("settingResetConfirm"))) {
        const keepSettings = { ...window.AppState.settings };
        window.AppState = {
          ...structuredClone(DEFAULT_STATE),
          settings: keepSettings
        };
        UIState.answers = {};
        UIState.results = {};
        UIState.openHints = {};
        UIState.exampleStepProgress = {};
        UIState.activeStepKey = null;
        UIState.fcDeckKey = null;
        UIState.mcqDeckKey = null;
        saveState();
        window.SoundFX.playPop();
        UIState.settingsOpen = false;
        modal.classList.add("hidden");
        renderAll();
      }
    });
  }

  // =========================================================================
  // Master Render
  // =========================================================================
  function renderMainView() {
    const container = document.getElementById("main-view");
    if (window.AppState.view === "chapter") {
      renderChapterView(container);
    } else if (window.AppState.view === "revision") {
      renderRevisionView(container);
    } else if (window.AppState.view === "ranks" && isRanksEnabled()) {
      renderRanksView(container);
    } else {
      renderDashboard(container);
    }
  }

  function renderAll() {
    applyTheme();
    renderSidebar();
    renderTopbar();
    renderMainView();
    renderBottomNav();
  }

  window.onKatexReady = function() {
    renderAll();
  };

  document.getElementById("sidebar-backdrop").addEventListener("click", () => {
    UIState.mobileSidebarOpen = false;
    renderSidebar();
    renderBottomNav();
  });

  function boot() {
    if (window.location.search && window.history && window.history.replaceState) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    applyTheme();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(boot, 0));
  } else {
    setTimeout(boot, 0);
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    UIState.deferredInstallPrompt = e;
    if (UIState.settingsOpen) renderSettingsModal();
  });

  window.addEventListener("appinstalled", () => {
    UIState.deferredInstallPrompt = null;
    UIState.isInstalledPWA = true;
    UIState.showInstallHint = false;
    if (UIState.settingsOpen) renderSettingsModal();
  });

  window.addEventListener("load", () => {
    renderAll();
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
