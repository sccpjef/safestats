(() => {
  // ===== 30 TIMES OFICIAIS DA NBA (Nomes + Logos ESPN + Aliases) =====
  const NBA_TEAMS = [
    { abbr: "ATL", espn: "atl", name: "Atlanta Hawks", aliases: ["atlanta", "hawks", "atl"] },
    { abbr: "BOS", espn: "bos", name: "Boston Celtics", aliases: ["boston", "celtics", "bos"] },
    { abbr: "BKN", espn: "bkn", name: "Brooklyn Nets", aliases: ["brooklyn", "nets", "bkn", "brk"] },
    { abbr: "CHA", espn: "cha", name: "Charlotte Hornets", aliases: ["charlotte", "hornets", "cha", "cho"] },
    { abbr: "CHI", espn: "chi", name: "Chicago Bulls", aliases: ["chicago", "bulls", "chi"] },
    { abbr: "CLE", espn: "cle", name: "Cleveland Cavaliers", aliases: ["cleveland", "cavaliers", "cavs", "cle"] },
    { abbr: "DAL", espn: "dal", name: "Dallas Mavericks", aliases: ["dallas", "mavericks", "mavs", "dal"] },
    { abbr: "DEN", espn: "den", name: "Denver Nuggets", aliases: ["denver", "nuggets", "den"] },
    { abbr: "DET", espn: "det", name: "Detroit Pistons", aliases: ["detroit", "pistons", "det"] },
    { abbr: "GSW", espn: "gs",  name: "Golden State Warriors", aliases: ["golden state", "warriors", "gs warriors", "gsw", "gs"] },
    { abbr: "HOU", espn: "hou", name: "Houston Rockets", aliases: ["houston", "rockets", "hou"] },
    { abbr: "IND", espn: "ind", name: "Indiana Pacers", aliases: ["indiana", "pacers", "ind"] },
    { abbr: "LAC", espn: "lac", name: "LA Clippers", aliases: ["clippers", "la clippers", "los angeles clippers", "lac"] },
    { abbr: "LAL", espn: "lal", name: "Los Angeles Lakers", aliases: ["lakers", "la lakers", "los angeles lakers", "lal"] },
    { abbr: "MEM", espn: "mem", name: "Memphis Grizzlies", aliases: ["memphis", "grizzlies", "mem"] },
    { abbr: "MIA", espn: "mia", name: "Miami Heat", aliases: ["miami", "heat", "mia"] },
    { abbr: "MIL", espn: "mil", name: "Milwaukee Bucks", aliases: ["milwaukee", "bucks", "mil"] },
    { abbr: "MIN", espn: "min", name: "Minnesota Timberwolves", aliases: ["minnesota", "timberwolves", "wolves", "min"] },
    { abbr: "NOP", espn: "no",  name: "New Orleans Pelicans", aliases: ["new orleans", "pelicans", "no pelicans", "nop", "no"] },
    { abbr: "NYK", espn: "ny",  name: "New York Knicks", aliases: ["new york", "ny knicks", "knicks", "nyk", "ny"] },
    { abbr: "OKC", espn: "okc", name: "Oklahoma City Thunder", aliases: ["oklahoma", "thunder", "okc"] },
    { abbr: "ORL", espn: "orl", name: "Orlando Magic", aliases: ["orlando", "magic", "orl"] },
    { abbr: "PHI", espn: "phi", name: "Philadelphia 76ers", aliases: ["philadelphia", "76ers", "sixers", "phi"] },
    { abbr: "PHX", espn: "phx", name: "Phoenix Suns", aliases: ["phoenix", "suns", "phx", "pho"] },
    { abbr: "POR", espn: "por", name: "Portland Trail Blazers", aliases: ["portland", "trail blazers", "blazers", "por"] },
    { abbr: "SAC", espn: "sac", name: "Sacramento Kings", aliases: ["sacramento", "kings", "sac"] },
    { abbr: "SAS", espn: "sa",  name: "San Antonio Spurs", aliases: ["san antonio", "spurs", "sa spurs", "sas", "sa"] },
    { abbr: "TOR", espn: "tor", name: "Toronto Raptors", aliases: ["toronto", "raptors", "tor"] },
    { abbr: "UTA", espn: "utah",name: "Utah Jazz", aliases: ["utah", "jazz", "uta"] },
    { abbr: "WAS", espn: "wsh", name: "Washington Wizards", aliases: ["washington", "wizards", "was", "wsh"] }
  ];

  function getTeamByAbbr(abbr) {
    const a = (abbr || "").trim().toUpperCase();
    return NBA_TEAMS.find(t => t.abbr === a || t.espn.toUpperCase() === a || t.aliases.includes(a.toLowerCase())) || null;
  }

  function getTeamLogoUrl(teamOrAbbr) {
    const t = typeof teamOrAbbr === "string" ? (getTeamByAbbr(teamOrAbbr) || findTeamInText(teamOrAbbr)) : teamOrAbbr;
    if (!t) return "";
    return `https://a.espncdn.com/i/teamlogos/nba/500/${t.espn}.png`;
  }

  function findTeamInText(str) {
    const s = (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (!s) return null;
    for (const t of NBA_TEAMS) {
      for (const al of t.aliases) {
        if (al.length >= 4 && s.includes(al)) return t;
      }
    }
    const paren = str.match(/\(([A-Z]{2,4})\)/i);
    if (paren) return getTeamByAbbr(paren[1]);
    return null;
  }

  function findAllTeamsInLine(str) {
    const s = (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const found = [];
    for (const t of NBA_TEAMS) {
      let bestIdx = -1;
      for (const al of t.aliases) {
        if (al.length >= 4) {
          const idx = s.indexOf(al);
          if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) bestIdx = idx;
        }
      }
      if (bestIdx !== -1) found.push({ team: t, idx: bestIdx });
    }
    found.sort((a, b) => a.idx - b.idx);
    return found.map(x => x.team);
  }

  function getBrtDateInfo(offsetDays = 0) {
    const now = new Date();
    const brtStr = now.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" }); // YYYY-MM-DD
    const [y, m, d] = brtStr.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + offsetDays, 12, 0, 0));
    const yy = dt.getUTCFullYear();
    const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(dt.getUTCDate()).padStart(2, "0");
    return { yyyymmdd: `${yy}${mm}${dd}`, ddmm: `${dd}/${mm}`, iso: `${yy}-${mm}-${dd}` };
  }


  // ===== VECTOR ICON HELPERS & PLAYER HEADSHOT URL =====
  const ICO = {
    refresh: `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`,
    clock:   `<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
    check:   `<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`,
    alert:   `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    x:       `<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    zap:     `<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    shield:  `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    search:  `<svg class="ico ico-sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    calendar:`<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    trash:   `<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
    camera:  `<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    dot:     `<span class="ss-dot-inline" aria-hidden="true"></span>`,
    ball:    `<svg class="ss-ball-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.6" fill="#FB923C"/><g fill="none" stroke="#7C2D12" stroke-width="1.35" stroke-linecap="round" opacity=".9"><circle cx="12" cy="12" r="9.6"/><path d="M2.6 12h18.8"/><path d="M5.3 5.2c3.15 3.7 3.15 9.9 0 13.6"/><path d="M18.7 5.2c-3.15 3.7-3.15 9.9 0 13.6"/></g></svg>`,
    star:    `<svg class="ico ico-sm ico-fill" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    arrowRight: `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    arrowLeft:  `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    arrowUpRight: `<svg class="ico ico-xs" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    chevronDown: `<svg class="ico ico-xs" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
    gear:    `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    verified: `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 2.1 3.2-.3 1 3.1 2.8 1.6-1 3.1 1 3.1-2.8 1.6-1 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-1-3.1L2.6 15.5l1-3.1-1-3.1 2.8-1.6 1-3.1 3.2.3L12 2z"/><polyline points="8.5 12.5 11 15 15.5 9.5"/></svg>`,
    external: `<svg class="ico ico-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    inbox:   `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>`,
    chart:   `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    users:   `<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  };

  function __ssState(opts = {}) {
    const kind = opts.kind === "error" ? "error" : "empty";
    const icon = ICO[opts.icon] || (kind === "error" ? ICO.alert : ICO.search);
    const cls = ["ss-state", `ss-state-${kind}`, opts.compact ? "ss-state-compact" : "", opts.className || ""].filter(Boolean).join(" ");
    const title = opts.title ? `<div class="ss-state-title">${__escHtml(opts.title)}</div>` : "";
    const text = opts.textHtml
      ? `<div class="ss-state-text">${opts.textHtml}</div>`
      : (opts.text ? `<div class="ss-state-text">${__escHtml(opts.text)}</div>` : "");
    const actionAttr = opts.action
      ? `data-ss-action="${__escHtml(opts.action)}"`
      : (opts.actionAttrs || "");
    const action = opts.actionLabel
      ? `<button type="button" class="ss-state-action" ${actionAttr}>${__escHtml(opts.actionLabel)}</button>`
      : "";
    return `<div class="${cls}" role="${kind === "error" ? "alert" : "status"}"><span class="ss-state-ico" aria-hidden="true">${icon}</span>${title}${text}${action}</div>`;
  }

  function __tkStatusDotHtml(kind, title = "") {
    const t = title ? ` title="${__escHtml(title)}"` : "";
    if (kind === "green") return `<span class="tk-leg-status-dot green"${t}>${ICO.check}</span>`;
    if (kind === "red") return `<span class="tk-leg-status-dot red"${t}>${ICO.x}</span>`;
    if (kind === "live") return `<span class="tk-leg-status-dot live"${t}><span class="ss-dot-inline"></span></span>`;
    return `<span class="tk-leg-status-dot pre"${t}>${ICO.clock}</span>`;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-ss-action]") : null;
    if (!btn) return;
    const action = btn.getAttribute("data-ss-action");
    const targetSel = {
      "refresh-all": "#btnRefreshAll",
      "refresh-news": "#btnRefreshNews",
      "refresh-games": "#btnRefreshGames",
      "refresh-trends": "#btnSyncTrends",
      "refresh-player": "#btnRefreshPlayer",
      "refresh-team": "#tmRefreshBtn",
      "clear-trends": "#btnClearTrendsFilters",
      "clear-tm-search": "#tmClearSearch",
      "nw-inj-all": '#nwInjScopeSeg [data-nws="all"]',
      "nw-inj-status-all": '#nwInjStSeg [data-nwst="all"]'
    }[action];
    if (targetSel) {
      const target = document.querySelector(targetSel);
      if (target) target.click();
    }
  });

  function getPlayerHeadshotUrl(id, existingUrl) {
    if (existingUrl && existingUrl.startsWith("http")) return existingUrl;
    if (id && /^\d+$/.test(String(id))) {
      return `https://a.espncdn.com/i/headshots/nba/players/full/${id}.png`;
    }
    return "";
  }

  // ===== FALLBACK DATA =====
  const FALLBACK_PLAYERS = {
    "tyler_herro": {
      id: "4395725", name: "Tyler Herro", team: "MIL", pos: "SG", status: "Active",
      statusDetail: "100% saudável. Lidera o volume ofensivo sem Myles Turner.",
      teammatesOut: ["Myles Turner (Out)"],
      oppInfo: "vs. UTA — Defesa desfalcada (cede 115.0 pts/jogo), jogo equilibrado.",
      spread: -2.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs NYK", isHome: true, min: 36, pts: 19, reb: 5, ast: 7, fgm: 7, fga: 16, tpm: 3, tpa: 8 },
        { date: "02/12", opp: "vs SAS", isHome: true, min: 35, pts: 19, reb: 4, ast: 6, fgm: 8, fga: 17, tpm: 2, tpa: 7 },
        { date: "29/11", opp: "@ DET", isHome: false, min: 34, pts: 20, reb: 6, ast: 4, fgm: 7, fga: 15, tpm: 3, tpa: 7 },
        { date: "27/11", opp: "vs BKN", isHome: true, min: 37, pts: 28, reb: 5, ast: 5, fgm: 10, fga: 19, tpm: 4, tpa: 9 },
        { date: "25/11", opp: "@ TOR", isHome: false, min: 38, pts: 32, reb: 4, ast: 8, fgm: 12, fga: 22, tpm: 5, tpa: 10 },
        { date: "23/11", opp: "@ PHI", isHome: false, min: 43, ot: true, pts: 50, reb: 6, ast: 7, fgm: 18, fga: 29, tpm: 7, tpa: 13 }
      ]
    },
    "franz_wagner": {
      id: "4566434", name: "Franz Wagner", team: "ORL", pos: "SF", status: "Active",
      statusDetail: "Titular confirmado. Principal criador de jogadas de Orlando.",
      teammatesOut: ["Paolo Banchero (Out)"],
      oppInfo: "@ CLE — Cavaliers sem Evan Mobley no garrafão; ritmo alto.",
      spread: 3.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs MIA", isHome: true, min: 35, pts: 24, reb: 6, ast: 6, fgm: 9, fga: 18, tpm: 2, tpa: 5 },
        { date: "02/12", opp: "@ IND", isHome: false, min: 36, pts: 27, reb: 7, ast: 9, fgm: 10, fga: 19, tpm: 2, tpa: 6 },
        { date: "30/11", opp: "vs CHI", isHome: true, min: 34, pts: 22, reb: 5, ast: 8, fgm: 8, fga: 16, tpm: 1, tpa: 4 },
        { date: "28/11", opp: "@ BKN", isHome: false, min: 33, pts: 25, reb: 6, ast: 7, fgm: 9, fga: 17, tpm: 2, tpa: 5 },
        { date: "26/11", opp: "vs CHA", isHome: true, min: 35, pts: 29, reb: 8, ast: 10, fgm: 11, fga: 20, tpm: 3, tpa: 6 },
        { date: "24/11", opp: "vs DET", isHome: true, min: 34, pts: 21, reb: 5, ast: 8, fgm: 8, fga: 17, tpm: 1, tpa: 5 }
      ]
    },
    "anthony_davis": {
      id: "6583", name: "Anthony Davis", team: "WAS", pos: "C", status: "Active",
      statusDetail: "Ativo. Primeira opção ofensiva absoluta dos Wizards.",
      teammatesOut: [],
      oppInfo: "@ NYK — Madison Square Garden; alto volume no garrafão.",
      spread: 9.5, b2b: false,
      games: [
        { date: "03/12", opp: "@ MIA", isHome: false, min: 35, pts: 22, reb: 11, ast: 3, fgm: 9, fga: 17, tpm: 0, tpa: 2 },
        { date: "01/12", opp: "vs CHA", isHome: true, min: 34, pts: 20, reb: 12, ast: 4, fgm: 8, fga: 16, tpm: 1, tpa: 2 },
        { date: "29/11", opp: "vs ATL", isHome: true, min: 36, pts: 33, reb: 14, ast: 3, fgm: 13, fga: 22, tpm: 1, tpa: 3 },
        { date: "27/11", opp: "@ BOS", isHome: false, min: 33, pts: 22, reb: 10, ast: 2, fgm: 9, fga: 18, tpm: 0, tpa: 1 },
        { date: "25/11", opp: "vs IND", isHome: true, min: 37, pts: 36, reb: 13, ast: 4, fgm: 14, fga: 24, tpm: 1, tpa: 2 },
        { date: "23/11", opp: "@ CLE", isHome: false, min: 34, pts: 25, reb: 11, ast: 3, fgm: 10, fga: 19, tpm: 0, tpa: 2 }
      ]
    },
    "luka_doncic": {
      id: "3945274", name: "Luka Dončić", team: "LAL", pos: "PG", status: "Active",
      statusDetail: "Ativo. Cestinha da liga com média de 36.3 pts/jogo.",
      teammatesOut: [],
      oppInfo: "@ OKC — Confronto equilibrado (spread 2.5); OKC sem Chet Holmgren.",
      spread: 2.5, b2b: false,
      games: [
        { date: "04/12", opp: "@ NOP", isHome: false, min: 38, pts: 45, reb: 11, ast: 10, fgm: 15, fga: 27, tpm: 6, tpa: 12 },
        { date: "02/12", opp: "vs SAS", isHome: true, min: 37, pts: 34, reb: 8, ast: 9, fgm: 12, fga: 24, tpm: 4, tpa: 10 },
        { date: "30/11", opp: "vs PHX", isHome: true, min: 36, pts: 38, reb: 9, ast: 8, fgm: 13, fga: 25, tpm: 5, tpa: 11 },
        { date: "28/11", opp: "@ DEN", isHome: false, min: 43, ot: true, pts: 31, reb: 7, ast: 7, fgm: 11, fga: 23, tpm: 3, tpa: 9 },
        { date: "26/11", opp: "vs MEM", isHome: true, min: 35, pts: 36, reb: 10, ast: 8, fgm: 13, fga: 24, tpm: 4, tpa: 10 },
        { date: "24/11", opp: "@ GSW", isHome: false, min: 37, pts: 33, reb: 8, ast: 6, fgm: 11, fga: 22, tpm: 4, tpa: 9 }
      ]
    },
    "desmond_bane": {
      id: "4066320", name: "Desmond Bane", team: "ORL", pos: "SG", status: "Active",
      statusDetail: "Ativo. Volume elevado ao lado de Franz Wagner sem Banchero.",
      teammatesOut: ["Paolo Banchero (Out)"],
      oppInfo: "@ CLE — Perímetro de Cleveland cede alto volume de 3PT.",
      spread: 3.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs MIA", isHome: true, min: 34, pts: 27, reb: 5, ast: 4, fgm: 10, fga: 18, tpm: 5, tpa: 9 },
        { date: "02/12", opp: "@ IND", isHome: false, min: 33, pts: 22, reb: 4, ast: 5, fgm: 8, fga: 15, tpm: 3, tpa: 7 },
        { date: "30/11", opp: "vs CHI", isHome: true, min: 32, pts: 16, reb: 4, ast: 3, fgm: 6, fga: 14, tpm: 2, tpa: 6 },
        { date: "28/11", opp: "@ BKN", isHome: false, min: 31, pts: 15, reb: 3, ast: 4, fgm: 6, fga: 13, tpm: 2, tpa: 6 },
        { date: "26/11", opp: "vs CHA", isHome: true, min: 33, pts: 18, reb: 5, ast: 4, fgm: 7, fga: 15, tpm: 3, tpa: 7 },
        { date: "24/11", opp: "vs DET", isHome: true, min: 32, pts: 17, reb: 4, ast: 3, fgm: 6, fga: 14, tpm: 2, tpa: 5 }
      ]
    },
    "nikola_jokic": {
      id: "3112335", name: "Nikola Jokić", team: "DEN", pos: "C", status: "Active",
      statusDetail: "Ativo em casa. Alta eficiência contra defesa frágil dos Kings.",
      teammatesOut: [],
      oppInfo: "vs SAC — Atenção ao risco de blowout (spread -12.5).",
      spread: -12.5, b2b: false,
      games: [
        { date: "04/12", opp: "@ PHI", isHome: false, min: 36, pts: 26, reb: 13, ast: 10, fgm: 11, fga: 18, tpm: 1, tpa: 3 },
        { date: "02/12", opp: "vs GSW", isHome: true, min: 37, pts: 28, reb: 12, ast: 9, fgm: 12, fga: 20, tpm: 2, tpa: 4 },
        { date: "30/11", opp: "vs MIN", isHome: true, min: 35, pts: 24, reb: 14, ast: 8, fgm: 10, fga: 17, tpm: 1, tpa: 3 },
        { date: "28/11", opp: "vs LAL", isHome: true, min: 38, pts: 29, reb: 11, ast: 11, fgm: 12, fga: 19, tpm: 2, tpa: 4 },
        { date: "26/11", opp: "@ UTA", isHome: false, min: 31, pts: 21, reb: 10, ast: 9, fgm: 9, fga: 14, tpm: 1, tpa: 2 },
        { date: "24/11", opp: "vs POR", isHome: true, min: 34, pts: 23, reb: 12, ast: 10, fgm: 10, fga: 16, tpm: 1, tpa: 3 }
      ]
    },
    "keyonte_george": {
      id: "4433627", name: "Keyonte George", team: "UTA", pos: "PG", status: "Active",
      statusDetail: "Ativo. Líder de pontuação e assistências de Utah.",
      teammatesOut: ["Lauri Markkanen (Out)", "Jaren Jackson Jr. (Out)"],
      oppInfo: "vs MIL — Jogo equilibrado; uso ofensivo muito alto.",
      spread: 2.5, b2b: false,
      games: [
        { date: "03/12", opp: "@ POR", isHome: false, min: 35, pts: 22, reb: 4, ast: 7, fgm: 8, fga: 18, tpm: 3, tpa: 8 },
        { date: "01/12", opp: "vs GSW", isHome: true, min: 34, pts: 19, reb: 3, ast: 6, fgm: 7, fga: 17, tpm: 2, tpa: 7 },
        { date: "29/11", opp: "@ SAC", isHome: false, min: 36, pts: 24, reb: 5, ast: 8, fgm: 9, fga: 19, tpm: 3, tpa: 8 },
        { date: "27/11", opp: "vs DEN", isHome: true, min: 33, pts: 18, reb: 3, ast: 6, fgm: 7, fga: 16, tpm: 2, tpa: 6 },
        { date: "25/11", opp: "vs PHX", isHome: true, min: 35, pts: 21, reb: 4, ast: 5, fgm: 8, fga: 18, tpm: 3, tpa: 7 },
        { date: "23/11", opp: "@ LAC", isHome: false, min: 34, pts: 20, reb: 4, ast: 7, fgm: 7, fga: 17, tpm: 2, tpa: 7 }
      ]
    },
    "kevin_durant": {
      id: "3202", name: "Kevin Durant", team: "HOU", pos: "PF", status: "Active",
      statusDetail: "Ativo. Enfrenta Phoenix em casa.",
      teammatesOut: [],
      oppInfo: "vs PHX — Houston 12–1 em casa; atenção ao spread caso abra vantagem.",
      spread: -7.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs DAL", isHome: true, min: 34, pts: 23, reb: 6, ast: 4, fgm: 9, fga: 17, tpm: 2, tpa: 5 },
        { date: "02/12", opp: "@ SAS", isHome: false, min: 33, pts: 21, reb: 5, ast: 3, fgm: 8, fga: 16, tpm: 2, tpa: 5 },
        { date: "30/11", opp: "vs MEM", isHome: true, min: 31, pts: 15, reb: 5, ast: 4, fgm: 6, fga: 14, tpm: 1, tpa: 4 },
        { date: "28/11", opp: "vs POR", isHome: true, min: 35, pts: 24, reb: 7, ast: 5, fgm: 9, fga: 17, tpm: 3, tpa: 6 },
        { date: "26/11", opp: "@ MIN", isHome: false, min: 36, pts: 23, reb: 6, ast: 3, fgm: 9, fga: 18, tpm: 2, tpa: 5 },
        { date: "24/11", opp: "vs LAC", isHome: true, min: 34, pts: 20, reb: 5, ast: 4, fgm: 8, fga: 15, tpm: 2, tpa: 4 }
      ]
    },
    "miles_bridges": {
      id: "4066383", name: "Miles Bridges", team: "PHX", pos: "PF", status: "Active",
      statusDetail: "Ativo como titular em Phoenix.",
      teammatesOut: [], oppInfo: "@ HOU — Boa minutagem (29+ min).", spread: 7.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs MIN", isHome: true, min: 30, pts: 16, reb: 6, ast: 3, fgm: 6, fga: 13, tpm: 2, tpa: 5, stl: 1, blk: 0 },
        { date: "02/12", opp: "@ LAL", isHome: false, min: 31, pts: 18, reb: 7, ast: 4, fgm: 7, fga: 14, tpm: 2, tpa: 6, stl: 1, blk: 1 },
        { date: "30/11", opp: "vs GSW", isHome: true, min: 29, pts: 15, reb: 5, ast: 3, fgm: 6, fga: 12, tpm: 1, tpa: 4, stl: 0, blk: 1 },
        { date: "28/11", opp: "vs DEN", isHome: true, min: 28, pts: 14, reb: 6, ast: 2, fgm: 5, fga: 12, tpm: 2, tpa: 5, stl: 1, blk: 0 },
        { date: "26/11", opp: "@ UTA", isHome: false, min: 30, pts: 19, reb: 8, ast: 4, fgm: 7, fga: 15, tpm: 2, tpa: 5, stl: 1, blk: 0 },
        { date: "24/11", opp: "vs SAC", isHome: true, min: 29, pts: 17, reb: 6, ast: 3, fgm: 7, fga: 13, tpm: 1, tpa: 4, stl: 0, blk: 1 }
      ]
    },
    "jamal_murray": {
      id: "3936299", name: "Jamal Murray", team: "DEN", pos: "PG", status: "Active",
      statusDetail: "Ativo em casa. Alto volume ofensivo pelos Nuggets.",
      teammatesOut: [], oppInfo: "vs SAC — Defesa permissiva dos Kings.", spread: -12.5, b2b: false,
      games: [
        { date: "04/12", opp: "@ PHI", isHome: false, min: 36, pts: 27, reb: 4, ast: 6, fgm: 10, fga: 19, tpm: 4, tpa: 8, stl: 1, blk: 0 },
        { date: "02/12", opp: "vs GSW", isHome: true, min: 35, pts: 24, reb: 5, ast: 7, fgm: 9, fga: 18, tpm: 3, tpa: 7, stl: 1, blk: 0 },
        { date: "30/11", opp: "vs MIN", isHome: true, min: 37, pts: 29, reb: 4, ast: 5, fgm: 11, fga: 21, tpm: 4, tpa: 9, stl: 2, blk: 0 },
        { date: "28/11", opp: "vs LAL", isHome: true, min: 36, pts: 22, reb: 3, ast: 6, fgm: 8, fga: 17, tpm: 2, tpa: 6, stl: 1, blk: 0 },
        { date: "26/11", opp: "@ UTA", isHome: false, min: 32, pts: 25, reb: 4, ast: 5, fgm: 9, fga: 16, tpm: 3, tpa: 7, stl: 1, blk: 0 },
        { date: "24/11", opp: "vs POR", isHome: true, min: 34, pts: 28, reb: 5, ast: 6, fgm: 10, fga: 18, tpm: 4, tpa: 8, stl: 0, blk: 1 }
      ]
    },
    "walker_kessler": {
      id: "4433136", name: "Walker Kessler", team: "LAL", pos: "C", status: "Active",
      statusDetail: "Ativo. Média acima de 11 rebotes/jogo.",
      teammatesOut: [], oppInfo: "@ OKC — Thunder sem Chet Holmgren.", spread: 2.5, b2b: false,
      games: [
        { date: "04/12", opp: "@ NOP", isHome: false, min: 31, pts: 12, reb: 13, ast: 2, fgm: 6, fga: 8, tpm: 0, tpa: 0, stl: 0, blk: 3 },
        { date: "02/12", opp: "vs SAS", isHome: true, min: 30, pts: 10, reb: 11, ast: 1, fgm: 5, fga: 7, tpm: 0, tpa: 0, stl: 1, blk: 2 },
        { date: "30/11", opp: "vs PHX", isHome: true, min: 29, pts: 11, reb: 10, ast: 2, fgm: 5, fga: 8, tpm: 0, tpa: 0, stl: 0, blk: 2 },
        { date: "28/11", opp: "@ DEN", isHome: false, min: 32, pts: 14, reb: 12, ast: 1, fgm: 6, fga: 9, tpm: 0, tpa: 0, stl: 1, blk: 3 },
        { date: "26/11", opp: "vs MEM", isHome: true, min: 28, pts: 9, reb: 9, ast: 2, fgm: 4, fga: 7, tpm: 0, tpa: 0, stl: 0, blk: 2 },
        { date: "24/11", opp: "@ GSW", isHome: false, min: 30, pts: 10, reb: 12, ast: 1, fgm: 5, fga: 7, tpm: 0, tpa: 0, stl: 0, blk: 2 }
      ]
    },
    "alperen_sengun": {
      id: "4871144", name: "Alperen Şengün", team: "HOU", pos: "C", status: "Active",
      statusDetail: "Ativo em casa. Pilar ofensivo dos Rockets.",
      teammatesOut: [], oppInfo: "vs PHX — Houston dominante em casa.", spread: -7.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs DAL", isHome: true, min: 34, pts: 21, reb: 10, ast: 5, fgm: 9, fga: 16, tpm: 0, tpa: 1, stl: 1, blk: 1 },
        { date: "02/12", opp: "@ SAS", isHome: false, min: 33, pts: 19, reb: 9, ast: 4, fgm: 8, fga: 15, tpm: 0, tpa: 1, stl: 1, blk: 1 },
        { date: "30/11", opp: "vs MEM", isHome: true, min: 32, pts: 18, reb: 8, ast: 6, fgm: 7, fga: 14, tpm: 1, tpa: 2, stl: 2, blk: 0 },
        { date: "28/11", opp: "vs POR", isHome: true, min: 35, pts: 23, reb: 11, ast: 5, fgm: 10, fga: 17, tpm: 0, tpa: 1, stl: 1, blk: 1 },
        { date: "26/11", opp: "@ MIN", isHome: false, min: 34, pts: 17, reb: 9, ast: 4, fgm: 7, fga: 15, tpm: 0, tpa: 1, stl: 0, blk: 1 },
        { date: "24/11", opp: "vs LAC", isHome: true, min: 33, pts: 20, reb: 10, ast: 5, fgm: 8, fga: 15, tpm: 0, tpa: 1, stl: 1, blk: 2 }
      ]
    },
    "karl_anthony_towns": {
      id: "3136195", name: "Karl-Anthony Towns", team: "NYK", pos: "C", status: "Active",
      statusDetail: "Ativo no Madison Square Garden.",
      teammatesOut: [], oppInfo: "vs WAS — Forte vantagem nos rebotes em casa.", spread: -9.5, b2b: false,
      games: [
        { date: "04/12", opp: "@ MIL", isHome: false, min: 35, pts: 24, reb: 12, ast: 3, fgm: 9, fga: 17, tpm: 3, tpa: 6, stl: 1, blk: 1 },
        { date: "02/12", opp: "vs ORL", isHome: true, min: 36, pts: 26, reb: 14, ast: 4, fgm: 10, fga: 18, tpm: 2, tpa: 5, stl: 0, blk: 1 },
        { date: "30/11", opp: "vs CHA", isHome: true, min: 33, pts: 21, reb: 11, ast: 3, fgm: 8, fga: 15, tpm: 2, tpa: 5, stl: 1, blk: 0 },
        { date: "28/11", opp: "@ DAL", isHome: false, min: 35, pts: 28, reb: 13, ast: 2, fgm: 11, fga: 19, tpm: 3, tpa: 7, stl: 1, blk: 1 },
        { date: "26/11", opp: "vs BKN", isHome: true, min: 34, pts: 22, reb: 10, ast: 3, fgm: 8, fga: 16, tpm: 2, tpa: 5, stl: 0, blk: 1 },
        { date: "24/11", opp: "@ CHI", isHome: false, min: 36, pts: 25, reb: 12, ast: 4, fgm: 9, fga: 17, tpm: 3, tpa: 6, stl: 1, blk: 1 }
      ]
    },
    "isaiah_hartenstein": {
      id: "4222252", name: "Isaiah Hartenstein", team: "OKC", pos: "C", status: "Active",
      statusDetail: "Ativo como pivô titular sem Chet Holmgren.",
      teammatesOut: ["Chet Holmgren (Out)"], oppInfo: "vs LAL — Alta responsabilidade nos rebotes.", spread: -2.5, b2b: false,
      games: [
        { date: "04/12", opp: "vs UTA", isHome: true, min: 32, pts: 12, reb: 12, ast: 4, fgm: 6, fga: 9, tpm: 0, tpa: 0, stl: 1, blk: 2 },
        { date: "02/12", opp: "@ HOU", isHome: false, min: 33, pts: 14, reb: 11, ast: 3, fgm: 6, fga: 10, tpm: 0, tpa: 0, stl: 1, blk: 1 },
        { date: "30/11", opp: "vs GSW", isHome: true, min: 31, pts: 10, reb: 10, ast: 5, fgm: 5, fga: 8, tpm: 0, tpa: 0, stl: 2, blk: 1 },
        { date: "28/11", opp: "@ SAC", isHome: false, min: 30, pts: 11, reb: 9, ast: 4, fgm: 5, fga: 8, tpm: 0, tpa: 0, stl: 1, blk: 2 },
        { date: "26/11", opp: "vs LAL", isHome: true, min: 34, pts: 13, reb: 13, ast: 3, fgm: 6, fga: 9, tpm: 0, tpa: 0, stl: 1, blk: 1 },
        { date: "24/11", opp: "vs POR", isHome: true, min: 29, pts: 10, reb: 11, ast: 4, fgm: 5, fga: 7, tpm: 0, tpa: 0, stl: 0, blk: 2 }
      ]
    },
    "kyshawn_george": {
      id: "5175647", name: "Kyshawn George", team: "WAS", pos: "SF", status: "Active",
      statusDetail: "Ativo. 84% de acerto em 3+ assistências na temporada.",
      teammatesOut: [], oppInfo: "@ NYK — Bom volume de criação secundária.", spread: 9.5, b2b: false,
      games: [
        { date: "03/12", opp: "@ MIA", isHome: false, min: 31, pts: 14, reb: 5, ast: 7, fgm: 5, fga: 11, tpm: 2, tpa: 6, stl: 1, blk: 1 },
        { date: "01/12", opp: "vs CHA", isHome: true, min: 30, pts: 12, reb: 4, ast: 4, fgm: 4, fga: 10, tpm: 2, tpa: 5, stl: 1, blk: 0 },
        { date: "29/11", opp: "vs ATL", isHome: true, min: 32, pts: 16, reb: 6, ast: 5, fgm: 6, fga: 12, tpm: 3, tpa: 6, stl: 2, blk: 1 },
        { date: "27/11", opp: "@ BOS", isHome: false, min: 29, pts: 11, reb: 4, ast: 3, fgm: 4, fga: 9, tpm: 2, tpa: 5, stl: 1, blk: 0 },
        { date: "25/11", opp: "vs IND", isHome: true, min: 31, pts: 15, reb: 5, ast: 4, fgm: 5, fga: 11, tpm: 2, tpa: 5, stl: 1, blk: 1 },
        { date: "23/11", opp: "@ CLE", isHome: false, min: 28, pts: 10, reb: 4, ast: 4, fgm: 4, fga: 10, tpm: 1, tpa: 4, stl: 0, blk: 1 }
      ]
    }
  };

  const FALLBACK_GAMES = [
    {
      id: "g1", timeBRT: "17:30 BRT", away: "Phoenix Suns", home: "Houston Rockets",
      spread: "HOU -7.5", spreadNum: 7.5, ou: "226.5", b2b: false, liveScore: "",
      pace: "Ritmo controlado em Houston (12–1 em casa). Defesa forte dos Rockets limita transição.",
      injuries: "PHX: Elenco principal ativo • HOU: Titulares disponíveis.",
      blowoutNote: "Risco moderado caso Houston abra 15+ no 3º quarto.",
      props: [
        { player: "Miles Bridges (PHX)", statKey: "ast", dir: "over", line: 1.5, market: "+1.5 Assistências", odd: 1.28, tier: "ultra", note: "Média 3.1 ass/jogo em 29 min." },
        { player: "Kevin Durant (HOU)", statKey: "pts", dir: "over", line: 17.5, market: "+17.5 Pontos", odd: 1.32, tier: "ultra", note: "Média 21.0 pts/jogo; lei do ex." },
        { player: "Alperen Şengün (HOU)", statKey: "pts", dir: "over", line: 15.5, market: "+15.5 Pontos", odd: 1.35, tier: "balanced", note: "Linha principal em 19.5 pts." }
      ]
    },
    {
      id: "g2", timeBRT: "19:00 BRT", away: "Milwaukee Bucks", home: "Utah Jazz",
      spread: "MIL -2.5", spreadNum: 2.5, ou: "228.5", b2b: false, liveScore: "",
      pace: "Duelo equilibrado (ambos 5–18) — baixíssimo risco de blowout e minutos cheios para os titulares.",
      injuries: "MIL: Myles Turner (Out) • UTA: Lauri Markkanen (Out), Jaren Jackson Jr. (Out).",
      blowoutNote: "Risco baixo de blowout (spread curto de 2.5).",
      props: [
        { player: "Tyler Herro (MIL)", statKey: "pts", dir: "over", line: 17.5, market: "+17.5 Pontos", odd: 1.26, tier: "ultra", note: "6/6 nos últimos jogos (19+ em todos)." },
        { player: "Tyler Herro (MIL)", statKey: "ast", dir: "over", line: 3.5, market: "+3.5 Assistências", odd: 1.34, tier: "sgp", note: "6/6 nos últimos jogos (média 6.2 ass)." },
        { player: "Keyonte George (UTA)", statKey: "ast", dir: "over", line: 4.5, market: "+4.5 Assistências", odd: 1.30, tier: "balanced", note: "Média 6.5 ass sem Markkanen." }
      ]
    },
    {
      id: "g3", timeBRT: "20:00 BRT", away: "Orlando Magic", home: "Cleveland Cavaliers",
      spread: "CLE -3.5", spreadNum: 3.5, ou: "223.5", b2b: false, liveScore: "",
      pace: "Magic sem Banchero concentra criação em Franz Wagner e arremessos em Desmond Bane.",
      injuries: "ORL: Paolo Banchero (Out) • CLE: Evan Mobley (Out).",
      blowoutNote: "Risco baixo — confronto direto do Leste.",
      props: [
        { player: "Franz Wagner (ORL)", statKey: "ast", dir: "over", line: 4.5, market: "+4.5 Assistências", odd: 1.24, tier: "ultra", note: "19/20 jogos na temporada (95%)." },
        { player: "Desmond Bane (ORL)", statKey: "pts", dir: "over", line: 14.5, market: "+14.5 Pontos", odd: 1.30, tier: "ultra", note: "Fez 22 e 27 pts nos últimos 2 jogos." },
        { player: "Jarrett Allen (CLE)", statKey: "reb", dir: "over", line: 7.5, market: "+7.5 Rebotes", odd: 1.28, tier: "balanced", note: "Sem Evan Mobley no garrafão." }
      ]
    },
    {
      id: "g4", timeBRT: "20:00 BRT", away: "Washington Wizards", home: "New York Knicks",
      spread: "NYK -9.5", spreadNum: 9.5, ou: "229.5", b2b: false, liveScore: "",
      pace: "Knicks favoritos no MSG; Anthony Davis concentra o ataque de Washington.",
      injuries: "WAS: Davis ativo • NYK: Quinteto titular disponível.",
      blowoutNote: "Atenção: spread de 9.5 traz alerta de blowout no 4º quarto.",
      props: [
        { player: "Anthony Davis (WAS)", statKey: "pts", dir: "over", line: 17.5, market: "+17.5 Pontos", odd: 1.25, tier: "ultra", note: "7+ pts abaixo da média (24.9/jogo)." },
        { player: "Karl-Anthony Towns (NYK)", statKey: "reb", dir: "over", line: 9.5, market: "+9.5 Rebotes", odd: 1.36, tier: "balanced", note: "Domínio no garrafão em casa." },
        { player: "Kyshawn George (WAS)", statKey: "ast", dir: "over", line: 2.5, market: "+2.5 Assistências", odd: 1.38, tier: "balanced", note: "84% de acerto na temporada." }
      ]
    },
    {
      id: "g5", timeBRT: "21:00 BRT", away: "Los Angeles Lakers", home: "Oklahoma City Thunder",
      spread: "OKC -2.5", spreadNum: 2.5, ou: "234.5", b2b: false, liveScore: "",
      pace: "Jogo da noite: ritmo acelerado, spread curto e garrafão de OKC sem Chet Holmgren.",
      injuries: "LAL: Dončić e Kessler ativos • OKC: Chet Holmgren (Out).",
      blowoutNote: "Risco baixíssimo de blowout — ótimo jogo para Criar Aposta.",
      props: [
        { player: "Luka Dončić (LAL)", statKey: "pts", dir: "over", line: 26.5, market: "+26.5 Pontos", odd: 1.25, tier: "sgp", note: "Média de 36.3 pts/jogo (vem de 45)." },
        { player: "Walker Kessler (LAL)", statKey: "reb", dir: "over", line: 7.5, market: "+7.5 Rebotes", odd: 1.27, tier: "sgp", note: "Média 11.1 reb contra OKC sem Chet." },
        { player: "Isaiah Hartenstein (OKC)", statKey: "reb", dir: "over", line: 7.5, market: "+7.5 Rebotes", odd: 1.26, tier: "ultra", note: "Média 11.0 rebotes/jogo." }
      ]
    },
    {
      id: "g6", timeBRT: "23:00 BRT", away: "Sacramento Kings", home: "Denver Nuggets",
      spread: "DEN -12.5", spreadNum: 12.5, ou: "236.5", b2b: false, liveScore: "",
      pace: "Denver muito superior em casa; excelente eficiência, mas alto risco de titulares descansarem no fim.",
      injuries: "SAC: Campanha 2–19 • DEN: Jokić e Murray ativos.",
      blowoutNote: "ALERTA DE BLOWOUT (Spread -12.5): prefira pisos bem conservadores.",
      props: [
        { player: "Nikola Jokić (DEN)", statKey: "reb", dir: "over", line: 8.5, market: "+8.5 Rebotes", odd: 1.24, tier: "sgp", note: "Resolve geralmente até o 3º quarto." },
        { player: "Jamal Murray (DEN)", statKey: "pts", dir: "over", line: 19.5, market: "+19.5 Pontos", odd: 1.35, tier: "sgp", note: "Média de 26.6 pts/jogo." },
        { player: "Nikola Jokić (DEN)", statKey: "pts", dir: "over", line: 19.5, market: "+19.5 Pontos", odd: 1.28, tier: "balanced", note: "Média 24.1 pts em casa." }
      ]
    }
  ];

  // ===== STATE =====
  let currentPlayer = JSON.parse(JSON.stringify(FALLBACK_PLAYERS.tyler_herro));
  let currentStat = "pts"; // pts, reb, ast, pra, pr, pa, two, three, dd
  let currentLine = 17.5;
  let venueFilter = "all"; // all, home, away
  // ===== V76: CACHE LOCAL INTELIGENTE (STALE-WHILE-REVALIDATE) =====
  const __ssSmartCache = (() => {
    const PREFIX = "ss_sc76_";
    const get = (key, maxAgeMs = 6 * 3600 * 1000) => {
      try {
        const raw = localStorage.getItem(PREFIX + key);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return null;
        if (maxAgeMs > 0 && parsed.ts && (Date.now() - parsed.ts) > maxAgeMs) return null;
        return parsed.data;
      } catch (_) {
        return null;
      }
    };
    const set = (key, data) => {
      try {
        const payload = JSON.stringify({ ts: Date.now(), data });
        localStorage.setItem(PREFIX + key, payload);
        return true;
      } catch (_) {
        // QuotaExceeded: limpa chaves antigas do SmartCache e tenta novamente
        try {
          Object.keys(localStorage).forEach(k => {
            if (k.startsWith(PREFIX)) localStorage.removeItem(k);
          });
          localStorage.setItem(PREFIX + key, JSON.stringify({ ts: Date.now(), data }));
          return true;
        } catch (__) {
          return false;
        }
      }
    };
    return { get, set };
  })();

  let gamesData = [];
  try {
    const cachedToday = JSON.parse(localStorage.getItem("nba_pro_today_games_v1") || "null");
    if (Array.isArray(cachedToday) && cachedToday.length > 0) {
      const _nowIso0 = new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
      gamesData = cachedToday
        .filter(g => g && g.brtDayIso)
        .map(g => ({
          ...g,
          dateBucket: g.brtDayIso === _nowIso0 ? "today" : "month"
        }));
    }
  } catch (_) {}
  let currentPickFilter = "all";
  let gameDateFilter = "month";
  let slip = JSON.parse(localStorage.getItem("nba_pro_slip_v3") || "[]");
  let savedTickets = JSON.parse(localStorage.getItem("nba_pro_tickets_v3") || "[]");
  let livePlayersMap = {}; // normalizedName -> { pts, reb, ast, two, three, pra, pr, pa, dd, min, gameClock, gameState, matchLabel }
  let liveGamesTotals = []; // { label, teamsNorm[], total, clock, state }
  let ocrDraftLegs = [];
  let searchDebounce = null;

  let chartWindow = 6; // 5, 6, 10, 15, 20
  let oppFilter = "all";
  let showChartMinutes = true;

  const STAT_CONFIG = {
    pts:   { label: "Pontos", short: "PTS" },
    reb:   { label: "Rebotes", short: "REB" },
    ast:   { label: "Assistências", short: "AST" },
    pts1q: { label: "Pts 1ºQ", short: "PTS 1Q", isQ1: true },
    reb1q: { label: "Reb 1ºQ", short: "REB 1Q", isQ1: true },
    ast1q: { label: "Assist 1ºQ", short: "AST 1Q", isQ1: true },
    pra:   { label: "Pts+Reb+Ast", short: "P+R+A" },
    pr:    { label: "Pts+Reb", short: "P+R" },
    pa:    { label: "Pts+Ast", short: "P+A" },
    ra:    { label: "Reb+Ast", short: "R+A" },
    three: { label: "Cestas de 3", short: "3PM" },
    tpa:   { label: "Tentativas de 3", short: "3PA" },
    two:   { label: "Cestas de 2", short: "2PM" },
    twoa:  { label: "Tentativas de 2", short: "2PA" },
    fgm:   { label: "Cestas de quadra", short: "FGM" },
    fga:   { label: "Tentativas de quadra", short: "FGA" },
    ftm:   { label: "Lances livres", short: "FTM" },
    dd:    { label: "Duplo-Duplo", short: "DD", isBinary: true },
    td:    { label: "Triplo-Duplo", short: "TD", isBinary: true },
    fta:   { label: "Tentativas de lance livre", short: "FTA" },
    stl:   { label: "Roubos", short: "STL" },
    blk:   { label: "Tocos", short: "BLK" },
    sb:    { label: "Roubos+Tocos", short: "S+B" },
    to:           { label: "Turnovers", short: "TO" },
    pf:           { label: "Faltas", short: "PF" },
    pot_ast:      { label: "Assistências potenciais", short: "POT AST" },
    reb_chances:  { label: "Chances de rebotes", short: "REB CH" },
    guard_pts:    { label: "Pontos cedidos para Guard", short: "PTS p/ G", isGuardAllow: true, allowMetric: "pts" },
    guard_ast:    { label: "Assistências cedidas para Guard", short: "AST p/ G", isGuardAllow: true, allowMetric: "ast" },
    guard_reb:    { label: "Rebotes cedidos para Guard", short: "REB p/ G", isGuardAllow: true, allowMetric: "reb" },
    guard_pra:    { label: "Pts+Reb+Ast cedidos para Guard", short: "PRA p/ G", isGuardAllow: true, allowMetric: "pra" }
  };

  // ===== UTILS =====
  const $ = id => document.getElementById(id);

  // Escapa texto vindo de fontes externas (ESPN, RSS, X/Bluesky, dados locais)
  // antes de interpolar em innerHTML. Use sempre que o valor não for 100% estático.
  function __escHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function __safeInitials(name) {
    const ini = String(name || "NB").trim().split(/\s+/).map(x => x[0]).join("")
      .replace(/[^A-Za-zÀ-ÿ0-9]/g, "").slice(0, 2).toUpperCase();
    return ini || "NB";
  }

  // ===== A11Y DE MODAIS (foco inicial, armadilha de Tab, Esc e pilha de foco) =====
  const __SS_MODAL_IDS = ["shareCardModal", "trendsFilterModal", "newsReaderModal", "matchDetailModal", "livePlayerSheetModal", "globalSearchModal"];
  const __ssModalStack = [];

  function __ssIsVisibleEl(el) {
    if (!el || !el.isConnected) return false;
    if (el.offsetParent === null && el !== document.activeElement) return false;
    try {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
    } catch (_) {}
    return true;
  }

  function __ssTopOpenModal() {
    for (let i = __ssModalStack.length - 1; i >= 0; i--) {
      const m = __ssModalStack[i]?.modal;
      if (m && m.classList.contains("open")) return m;
    }
    for (let i = __SS_MODAL_IDS.length - 1; i >= 0; i--) {
      const m = $(__SS_MODAL_IDS[i]);
      if (m && m.classList.contains("open")) return m;
    }
    return null;
  }

  function __ssModalFocusables(modal) {
    if (!modal) return [];
    return Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter(el => el.offsetParent !== null || el === document.activeElement);
  }

  function __ssFocusModal(modal, preferredSelector) {
    if (!modal) return;
    // Pilha de foco: cada modal guarda o foco de origem apenas na primeira
    // abertura, então modais aninhados devolvem o foco para o modal de baixo.
    for (let i = __ssModalStack.length - 1; i >= 0; i--) {
      const m = __ssModalStack[i]?.modal;
      if (!m || !m.classList.contains("open")) __ssModalStack.splice(i, 1);
    }
    const existing = __ssModalStack.find(item => item.modal === modal);
    if (existing) {
      __ssModalStack.splice(__ssModalStack.indexOf(existing), 1);
      __ssModalStack.push(existing);
    } else {
      const active = document.activeElement;
      __ssModalStack.push({
        modal,
        previousFocus: (active instanceof HTMLElement && !modal.contains(active)) ? active : null
      });
    }
    const tryFocus = () => {
      // A transição de visibility pode atrasar ~240ms; só foca se o modal
      // ainda estiver aberto, for o do topo e o foco não estiver dentro dele.
      if (!modal.classList.contains("open") || __ssTopOpenModal() !== modal || modal.contains(document.activeElement)) return;
      const target = (preferredSelector && modal.querySelector(preferredSelector)) ||
        __ssModalFocusables(modal)[0];
      if (target && typeof target.focus === "function") {
        try { target.focus({ preventScroll: true }); } catch (_) { try { target.focus(); } catch (_) {} }
      }
    };
    tryFocus();
    requestAnimationFrame(tryFocus);
    const onTransitionEnd = (ev) => {
      if (ev.target !== modal) return;
      modal.removeEventListener("transitionend", onTransitionEnd);
      tryFocus();
    };
    modal.addEventListener("transitionend", onTransitionEnd);
    setTimeout(tryFocus, 80);
    setTimeout(tryFocus, 300);
    setTimeout(() => {
      modal.removeEventListener("transitionend", onTransitionEnd);
      tryFocus();
    }, 600);
  }

  function __ssRestoreFocusAfterModal(closedModal) {
    const closingEntry = closedModal ? __ssModalStack.find(item => item.modal === closedModal) : null;
    // Limpa da pilha o modal fechado e qualquer outro que já não esteja aberto.
    for (let i = __ssModalStack.length - 1; i >= 0; i--) {
      const m = __ssModalStack[i]?.modal;
      if (!m || !m.classList.contains("open")) __ssModalStack.splice(i, 1);
    }
    const top = __ssTopOpenModal();
    if (top) {
      // Ainda há um modal aberto embaixo: garante o foco dentro do modal do topo.
      if (top.contains(document.activeElement) && __ssIsVisibleEl(document.activeElement)) return;
      const entry = __ssModalStack.find(item => item.modal === top);
      const prevClose = closingEntry?.previousFocus;
      if (prevClose && top.contains(prevClose) && __ssIsVisibleEl(prevClose)) {
        try { prevClose.focus({ preventScroll: true }); } catch (_) {}
        return;
      }
      const prev = entry?.previousFocus;
      const target = (prev && top.contains(prev) && __ssIsVisibleEl(prev)) ? prev : __ssModalFocusables(top)[0];
      if (target && typeof target.focus === "function") {
        try { target.focus({ preventScroll: true }); } catch (_) {}
      }
      return;
    }
    // Nenhum modal aberto: devolve o foco ao elemento que abriu o modal fechado.
    const candidate = closingEntry?.previousFocus || null;
    __ssModalStack.length = 0;
    if (candidate && __ssIsVisibleEl(candidate) && typeof candidate.focus === "function") {
      try { candidate.focus({ preventScroll: true }); } catch (_) {}
    }
  }

  async function __fetchJsonWithTimeout(targetUrl, timeoutMs = 5000, addBust = true) {
    const sep = targetUrl.includes("?") ? "&" : "?";
    const finalUrl = addBust ? `${targetUrl}${sep}_t=${Date.now()}` : targetUrl;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const opts = { cache: "no-store" };
      if (ctrl) opts.signal = ctrl.signal;
      const res = await fetch(finalUrl, opts);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const txt = await res.text();
      if (!txt || txt.trim().startsWith("<")) throw new Error("Non-JSON response");
      return JSON.parse(txt);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  // site.api.espn.com devolve 403 para chamadas de navegador e não libera CORS.
  // O host site.web.api.espn.com serve os mesmos endpoints com CORS liberado,
  // então o app fala direto com ele (sem proxy /api/*, que não existe no deploy).
  function __toEspnCorsHost(rawUrl) {
    return String(rawUrl || "").replace(/^https:\/\/site\.api\.espn\.com\//i, "https://site.web.api.espn.com/");
  }

  async function fetchFreshJson(url) {
    return await __fetchJsonWithTimeout(__toEspnCorsHost(url), 8000, true);
  }
  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    const raw = String(msg || "").trim();
    const cleanTxt = raw.replace(/\s*✓\s*$/g, "").trim();
    const isWarn = /^(erro|não|sem|informe|cole|falha|inválid|nenhum)/i.test(cleanTxt);
    const isInfo = /^(sincronizando|atualizando|carregando|lendo|buscando|processando)/i.test(cleanTxt);

    t.classList.remove("is-warn", "is-info");
    let icoSvg = `<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`;
    if (isWarn) {
      t.classList.add("is-warn");
      icoSvg = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    } else if (isInfo) {
      t.classList.add("is-info");
      icoSvg = `<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`;
    }

    t.innerHTML = `<span class="ss-toast-ico" aria-hidden="true">${icoSvg}</span><span class="ss-toast-txt">${__escHtml(cleanTxt)}</span><span class="ss-toast-progress" aria-hidden="true"></span>`;
    t.classList.remove("show");
    void t.offsetWidth;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2300);
  }
  function formatBRL(v) {
    return (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  function normName(str) {
    return (str || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/\([A-Z]{2,4}\)/gi, "")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim().toLowerCase();
  }

  let __officialTrackingData = null;

  function __formatShortBrtTs(isoStr) {
    if (!isoStr) return "";
    try {
      const d = new Date(isoStr);
      if (Number.isNaN(d.getTime())) return "";
      const parts = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        day: "2-digit", month: "2-digit",
        hour: "2-digit", minute: "2-digit",
        hour12: false
      }).formatToParts(d);
      const get = (t) => (parts.find(p => p.type === t) || {}).value || "";
      return `${get("day")}/${get("month")} ${get("hour")}:${get("minute")}`;
    } catch (_) {
      return "";
    }
  }

  // ===== INDICADOR "ÚLTIMA ATUALIZAÇÃO" (chip no topo) =====
  let __lastDataSyncMs = 0;

  function __renderLastSyncChip() {
    const chip = $("lastSyncChip");
    const txt = $("lastSyncChipText");
    const longTxt = $("lastSyncChipLong");
    if (!chip || !txt) return;
    if (!__lastDataSyncMs) {
      chip.classList.add("is-unknown");
      txt.textContent = "—";
      if (longTxt) longTxt.textContent = "Atualizado —";
      chip.title = "Ainda não foi possível ler a data de atualização dos dados";
      chip.setAttribute("aria-label", "Atualizado — data desconhecida");
      return;
    }
    const ageMs = Math.max(0, Date.now() - __lastDataSyncMs);
    const label = __nwTimeAgoPt(__lastDataSyncMs) || "";
    chip.classList.remove("is-unknown");
    chip.classList.toggle("is-stale", ageMs > 3 * 3600 * 1000);
    const shortLabel = label === "agora" ? "agora" : (label ? `há ${label}` : "—");
    txt.textContent = shortLabel;
    if (longTxt) longTxt.textContent = label === "agora" ? "Atualizado agora" : `Atualizado há ${label}`;
    const abs = __formatShortBrtTs(new Date(__lastDataSyncMs).toISOString());
    chip.title = abs ? `Dados atualizados em ${abs} (horário de Brasília). Toque para sincronizar.` : "Toque para sincronizar";
    chip.setAttribute("aria-label", label === "agora" ? "Atualizado agora" : `Atualizado há ${label}`);
  }

  function __markDataSync(rawTs) {
    if (!rawTs) return;
    const ts = typeof rawTs === "number" ? rawTs : new Date(rawTs).getTime();
    if (!ts || Number.isNaN(ts)) return;
    if (ts > __lastDataSyncMs) {
      __lastDataSyncMs = ts;
      __renderLastSyncChip();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const chip = $("lastSyncChip");
    if (chip) chip.addEventListener("click", () => { $("btnRefreshAll")?.click(); });
    __renderLastSyncChip();
  });
  setInterval(() => { if (__lastDataSyncMs) __renderLastSyncChip(); }, 60000);

  async function loadOfficialTrackingJson() {
    try {
      const res = await fetch(`./tracking.json?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.players && typeof data.players === "object") {
        __officialTrackingData = data;
        const tsLabel = __formatShortBrtTs(data.updated_at || data.generated_at || data.updatedAt);
        __markDataSync(data.updated_at || data.generated_at || data.updatedAt);
        const badge = $("trackingSyncBadge");
        if (badge && tsLabel) {
          badge.textContent = `Track ${tsLabel}`;
          badge.style.display = "inline-flex";
        }
        if (typeof renderSimAndTable === "function") {
          renderSimAndTable();
        }
      }
    } catch (_) {}
  }

  let __preloadedScheduleLoaded = false;
  let __preloadedTrendsLoaded = false;
  let __preloadedTrendsPromise = null;

  async function loadPreloadedScheduleJson() {
    try {
      const res = await fetch(`./schedule.json?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return false;
      const data = await res.json();
      if (!data || !Array.isArray(data.games) || data.games.length < 30) return false;
      __markDataSync(data.updated_at || data.generated_at);

      const byEv = new Map();
      data.games.forEach(g => {
        if (g && g.eventId) byEv.set(String(g.eventId), g);
      });
      // Preserva placares ao vivo já recebidos de gamesData
      (gamesData || []).forEach(g => {
        if (g && g.eventId) {
          const prev = byEv.get(String(g.eventId));
          byEv.set(String(g.eventId), prev ? { ...prev, ...g } : g);
        }
      });

      const merged = Array.from(byEv.values()).sort((a, b) => {
        const da = a.brtDayIso || "9999-99-99";
        const db = b.brtDayIso || "9999-99-99";
        if (da !== db) return da.localeCompare(db);
        return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
      });

      monthCachedKey = data.season || "2026-27";
      monthCachedGames = merged;
      monthScheduleLoadedForKey = monthCachedKey;
      __preloadedScheduleLoaded = true;
      try {
        localStorage.setItem("nba_pro_month_games_v1", JSON.stringify({
          monthKey: monthCachedKey,
          games: typeof __compactGamesForStorage === "function" ? __compactGamesForStorage(merged) : merged
        }));
      } catch (_) {}
      if (typeof renderGames === "function") renderGames();
      return true;
    } catch (_) {
      return false;
    }
  }

  async function loadPreloadedTrendsJson() {
    try {
      const res = await fetch(`./trends.json?_t=${Date.now()}`, { cache: "no-store" });
      if (!res.ok) return false;
      const data = await res.json();
      if (!data || !Array.isArray(data.players) || data.players.length < 10) return false;

      if (data.team_outs && typeof data.team_outs === "object") {
        Object.entries(data.team_outs).forEach(([abbr, list]) => {
          teamOutPlayersMap.set(abbr, []);
          (Array.isArray(list) ? list : []).forEach(o => registerTeamOutPlayer(abbr, o));
        });
      }

      const existingIds = new Set(data.players.map(p => String(p.id)));
      const bench = (trendsPool || []).filter(p => !existingIds.has(String(p.id)));
      trendsPool = [...data.players, ...bench];
      __preloadedTrendsLoaded = true;
      __trLastAutoSyncTs = Date.now();
      __trNeedsRender = true;
      if ($("trSourceLabel")) {
        const tsTr = __formatShortBrtTs(data.updated_at);
        $("trSourceLabel").textContent = tsTr
          ? `• ${data.players.length} atletas • ${tsTr}`
          : `• ${data.players.length} atletas`;
      }
      if ($("tab-trends")?.classList.contains("active") && typeof renderTrends === "function") {
        renderTrends(true);
      }
      if (typeof renderQuickChips === "function") renderQuickChips();
      return true;
    } catch (_) {
      return false;
    }
  }

  // trends.json (~1,6 MB) é carregado sob demanda: ao abrir a aba Tendências
  // (ou em segundo plano quando o usuário entra na aba Jogador).
  function __ensurePreloadedTrendsLoaded() {
    if (__preloadedTrendsLoaded) return Promise.resolve(true);
    if (!__preloadedTrendsPromise) {
      __preloadedTrendsPromise = loadPreloadedTrendsJson().then(ok => {
        if (!ok) __preloadedTrendsPromise = null;
        return ok;
      }).catch(() => {
        __preloadedTrendsPromise = null;
        return false;
      });
    }
    return __preloadedTrendsPromise;
  }

  function __toIsoDateOffset(ms, deltaDays) {
    const d = new Date(ms - 5 * 3600 * 1000 + deltaDays * 86400 * 1000);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getOfficialTrackingForGame(g) {
    if (!__officialTrackingData || !__officialTrackingData.players || !currentPlayer || !g) return null;
    const pKey = normName(currentPlayer.name || "");
    const pMap = __officialTrackingData.players[pKey];
    if (!pMap || typeof pMap !== "object") return null;

    if (g.rawDate && Number(g.rawDate) > 0) {
      const ms = Number(g.rawDate);
      for (const offset of [0, -1, 1]) {
        const iso = __toIsoDateOffset(ms, offset);
        if (pMap[iso]) return pMap[iso];
      }
    }
    if (g.date && /^\d{2}\/\d{2}$/.test(String(g.date))) {
      const [dd, mm] = String(g.date).split("/");
      const suffix = `-${mm}-${dd}`;
      const matchKey = Object.keys(pMap).find(k => k.endsWith(suffix));
      if (matchKey) return pMap[matchKey];
    }
    return null;
  }

  function hasOfficialTrackingForCurrentPlayer() {
    if (!__officialTrackingData || !__officialTrackingData.players || !currentPlayer) return false;
    const pKey = normName(currentPlayer.name || "");
    const pMap = __officialTrackingData.players[pKey];
    return Boolean(pMap && Object.keys(pMap).length > 0);
  }

  function getStatVal(g, key) {
    const pts = g.pts || 0, reb = g.reb || 0, ast = g.ast || 0;
    const fgm = g.fgm || 0, fga = g.fga || 0;
    const three = g.tpm || 0, tpa = g.tpa || 0;
    const two = Math.max(0, fgm - three);
    const twoa = Math.max(0, fga - tpa);
    const ftm = g.ftm != null ? g.ftm : Math.max(0, pts - fgm * 2 - three);
    const fta = g.fta != null ? g.fta : ftm;
    const stl = g.stl || 0, blk = g.blk || 0;
    if (key === "pts") return pts;
    if (key === "reb") return reb;
    if (key === "ast") return ast;
    if (key === "pts1q") return g.pts1q != null ? g.pts1q : 0;
    if (key === "reb1q") return g.reb1q != null ? g.reb1q : 0;
    if (key === "ast1q") return g.ast1q != null ? g.ast1q : 0;
    if (key === "pra") return pts + reb + ast;
    if (key === "pr") return pts + reb;
    if (key === "pa") return pts + ast;
    if (key === "ra") return reb + ast;
    if (key === "three") return three;
    if (key === "tpa") return tpa;
    if (key === "two") return two;
    if (key === "twoa") return twoa;
    if (key === "fgm") return fgm;
    if (key === "fga") return fga;
    if (key === "ftm") return ftm;
    if (key === "fta") return fta;
    if (key === "stl") return stl;
    if (key === "blk") return blk;
    if (key === "sb") return stl + blk;
    if (key === "to") return g.to || 0;
    if (key === "pf") return g.pf || 0;
    if (key === "pot_ast") {
      const offTrkAst = getOfficialTrackingForGame(g);
      if (offTrkAst && offTrkAst.pa != null) return Number(offTrkAst.pa) || 0;
      if (g.potAst != null) return Number(g.potAst) || 0;
      if (ast <= 0) return 1;
      const missed3 = Math.max(0, tpa - three);
      const missed2 = Math.max(0, twoa - two);
      const mins = Number(g.min || 0);
      const minScale = mins > 0 && mins < 22 ? 0.72 : 1.0;
      const lowAstScale = ast <= 2 ? 0.75 : 1.0;
      const rawEst = (ast * 1.35 + missed3 * 0.75 + missed2 * 0.25 + 1.8) * minScale * lowAstScale;
      return Math.max(ast, Math.round(rawEst));
    }
    if (key === "reb_chances") {
      const offTrkReb = getOfficialTrackingForGame(g);
      if (offTrkReb && offTrkReb.rc != null) return Number(offTrkReb.rc) || 0;
      if (g.rebChances != null) return Number(g.rebChances) || 0;
      if (reb <= 0) return 2;
      const mins = Number(g.min || 0);
      const minAdj = mins > 0 && mins < 20 ? -1.1 : (mins >= 24 ? 0.8 : 0);
      const est = Math.round(reb * 1.22 + (g.oreb || 0) * 0.55 + 1.4 + minAdj);
      return Math.max(reb, Math.min(12, est));
    }
    if (key === "guard_pts") {
      return g.guardPts != null ? Number(g.guardPts) || 0 : Math.round((pts * 0.42 + ast * 1.45) * 10) / 10;
    }
    if (key === "guard_ast") {
      return g.guardAst != null ? Number(g.guardAst) || 0 : Math.round((ast * 0.75 + 1.8) * 10) / 10;
    }
    if (key === "guard_reb") {
      return g.guardReb != null ? Number(g.guardReb) || 0 : Math.round((reb * 0.55 + 1.4) * 10) / 10;
    }
    if (key === "guard_pra") {
      const gp = g.guardPts != null ? Number(g.guardPts) || 0 : Math.round((pts * 0.42 + ast * 1.45) * 10) / 10;
      const ga = g.guardAst != null ? Number(g.guardAst) || 0 : Math.round((ast * 0.75 + 1.8) * 10) / 10;
      const gr = g.guardReb != null ? Number(g.guardReb) || 0 : Math.round((reb * 0.55 + 1.4) * 10) / 10;
      return g.guardPra != null ? Number(g.guardPra) || 0 : Math.round((gp + ga + gr) * 10) / 10;
    }
    if (key === "dd" || key === "td") {
      let c = 0;
      if (pts >= 10) c++;
      if (reb >= 10) c++;
      if (ast >= 10) c++;
      if (stl >= 10) c++;
      if (blk >= 10) c++;
      return key === "td" ? (c >= 3 ? 1 : 0) : (c >= 2 ? 1 : 0);
    }
    return 0;
  }
  function saveLocal() {
    localStorage.setItem("nba_pro_slip_v3", JSON.stringify(slip));
    localStorage.setItem("nba_pro_tickets_v3", JSON.stringify(savedTickets));
  }


  // ===== V52: TRANSIÇÕES DIRECIONAIS SLIDE & FADE + AJUSTE AUTOMÁTICO PARA LOGO NETLIFY =====
  const __SS_MAIN_TAB_ORDER = ["tab-games", "tab-player", "tab-teams", "tab-trends", "tab-tickets"];
  let __ssLastMainTab = "tab-games";

  function __ssAnimatePanelEnter(el, dir = "fade") {
    if (!el) return;
    el.classList.remove("ss-anim-right", "ss-anim-left", "ss-anim-fade");
    void el.offsetWidth; // força reinício limpo da transição
    const cls = dir === "right" ? "ss-anim-right" : (dir === "left" ? "ss-anim-left" : "ss-anim-fade");
    el.classList.add(cls);
    const onDone = () => {
      el.classList.remove("ss-anim-right", "ss-anim-left", "ss-anim-fade");
      el.removeEventListener("animationend", onDone);
    };
    el.addEventListener("animationend", onDone, { once: true });
  }

  function __syncNetlifyBottomLift() {
    let liftPx = 0;
    try {
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      const isNetlifyHost = typeof location !== "undefined" && /\.netlify\.(app|live)$/i.test(location.hostname || "");
      const ownIds = new Set([
        "ssBottomTabBar", "toast", "ptrIndicator", "btnScrollTop",
        "matchDetailModal", "livePlayerSheetModal", "trendsFilterModal",
        "shareCardModal", "newsReaderModal", "ssSplashOverlay"
      ]);

      // Detecta qualquer barra ou selo "Powered by Netlify" injetado fixo no rodapé
      const candidates = new Set();
      document.querySelectorAll('a[href*="netlify"], [id*="netlify" i], [class*="netlify" i], iframe[src*="netlify"]').forEach(el => candidates.add(el));
      Array.from(document.body.children || []).forEach(el => {
        if (!el || el.tagName === "SCRIPT" || el.tagName === "STYLE" || el.tagName === "MAIN") return;
        if (ownIds.has(el.id) || el.classList.contains("top-sticky-wrap") || el.classList.contains("ss-bottom-tabbar")) return;
        candidates.add(el);
      });

      let detectedMax = 0;
      candidates.forEach(el => {
        try {
          if (!el || !el.getBoundingClientRect) return;
          const st = window.getComputedStyle(el);
          if (!st || st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return;
          const isFixed = st.position === "fixed" || st.position === "sticky";
          if (!isFixed) return;
          const r = el.getBoundingClientRect();
          if (r.width < 40 || r.height < 14 || r.height > 96) return;
          if (vh > 0 && r.bottom >= vh - 54 && r.top >= vh - 120) {
            const needed = Math.max(32, Math.ceil(vh - r.top) + 2);
            if (needed > detectedMax && needed <= 88) detectedMax = needed;
          }
        } catch (_) {}
      });

      if (detectedMax > 0) {
        liftPx = detectedMax;
      } else if (isNetlifyHost) {
        // Encosta a Tab Bar logo acima do selo fixo "Powered by Netlify" sem folga exagerada
        liftPx = 38;
      }
    } catch (_) {}

    document.documentElement.style.setProperty("--ss-tabbar-lift", `${liftPx}px`);
  }

  __syncNetlifyBottomLift();
  window.addEventListener("resize", __syncNetlifyBottomLift, { passive: true });
  setTimeout(__syncNetlifyBottomLift, 450);
  setTimeout(__syncNetlifyBottomLift, 1600);
  setTimeout(__syncNetlifyBottomLift, 3200);
  if (typeof MutationObserver !== "undefined" && document.body) {
    let __nfLiftTimer = null;
    const __nfObs = new MutationObserver(() => {
      clearTimeout(__nfLiftTimer);
      __nfLiftTimer = setTimeout(__syncNetlifyBottomLift, 120);
    });
    __nfObs.observe(document.body, { childList: true, subtree: false });
  }

  // ===== NAVIGATION =====
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const wasActive = btn.classList.contains("active");
      const targetTab = btn.dataset.tab;
      const prevIdx = __SS_MAIN_TAB_ORDER.indexOf(__ssLastMainTab);
      const nextIdx = __SS_MAIN_TAB_ORDER.indexOf(targetTab);
      const slideDir = (!wasActive && prevIdx !== -1 && nextIdx !== -1 && prevIdx !== nextIdx)
        ? (nextIdx > prevIdx ? "right" : "left")
        : "fade";

      if (targetTab === "tab-player") {
        if (typeof __restorePlayerViewHome === "function") __restorePlayerViewHome(false);
        if (typeof renderQuickChips === "function") renderQuickChips();
        if (typeof __syncPlayerTabUiState === "function") __syncPlayerTabUiState();
        // Carrega o pool de tendências em segundo plano para destaques/busca local
        if (!__preloadedTrendsLoaded) setTimeout(() => { __ensurePreloadedTrendsLoaded(); }, 450);
      }
      if (targetTab !== "tab-teams" && typeof __tmStopLivePoll === "function") {
        __tmStopLivePoll();
      }
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const targetEl = $(targetTab);
      if (targetEl) {
        targetEl.classList.add("active");
        if (!wasActive) __ssAnimatePanelEnter(targetEl, slideDir);
      }
      __ssLastMainTab = targetTab;
      window.scrollTo(0, 0);
      if (targetTab === "tab-games") {
        if (wasActive && typeof __setGamesSubtab === "function") {
          __setGamesSubtab("games");
        }
        if (!wasActive) window.__ssForceGamesStagger = true;
        gameDateFilter = "month";
        selectedMonthDayIso = getBrtDateInfo(0).iso;
        renderGames();
        if (typeof syncMonthEspnGames === "function") {
          syncMonthEspnGames(false);
        }
      }
      if (targetTab === "tab-tickets" && savedTickets.length > 0) {
        updateLiveBoxScores(true);
      }
      if (targetTab === "tab-teams" && typeof __initTeamsTab === "function") {
        if (wasActive && typeof __tmHandleReselectTab === "function") {
          __tmHandleReselectTab();
        } else {
          __initTeamsTab();
        }
      }
      if (targetTab === "tab-trends") {
        if (typeof __onEnterTrendsTab === "function") {
          __onEnterTrendsTab(wasActive);
        }
      }
    });
  });



  // ===== NOTÍCIAS RÁPIDAS (Fonte única: ESPN) =====
  let __gmActiveSubtab = "games";
  let __nwActiveCat = "all";
  let __nwInjScope = "today";
  let __nwInjStatusFilter = "all";
  const __NW_CACHE_KEY = "news_bundle_v3";
  const __nwCachedBoot = __ssSmartCache.get(__NW_CACHE_KEY, 3 * 3600 * 1000);
  // Fonte única de notícias: ESPN (artigos + lesões oficiais). Itens antigos de outras fontes são descartados.
  let __nwArticles = (Array.isArray(__nwCachedBoot?.articles) ? __nwCachedBoot.articles : [])
    .filter(a => a && a.headline && /espn/i.test(String(a.source || "ESPN")));
  let __nwInjuriesList = Array.isArray(__nwCachedBoot?.injuries) ? __nwCachedBoot.injuries : [];
  let __nwLastFetchTs = 0;
  let __nwLoading = false;
  let __nwAutoTrInFlight = false;
  let __nwReaderShowOrig = false;
  let __nwActiveReaderArticle = null;
  let __nwPtCache = {};
  const __NW_X_MAX_AGE_MS = 24 * 60 * 60 * 1000;
  const __NW_X_SVG = '<svg class="nw-x-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

  function __nwFilterFreshUnderdogPosts(list) {
    if (!Array.isArray(list)) return [];
    const now = Date.now();
    const seen = new Set();
    const fresh = [];
    for (const tw of list) {
      if (!tw || !tw.headline) continue;
      const ts = Number(tw._ts) || (tw.published ? new Date(tw.published).getTime() : 0);
      if (!ts || Number.isNaN(ts)) continue;
      const ageMs = now - ts;
      if (ageMs > __NW_X_MAX_AGE_MS || ageMs < -300000) continue;
      const key = normName(tw.headline).slice(0, 72);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      fresh.push({ ...tw, _ts: ts, published: new Date(ts).toISOString() });
    }
    fresh.sort((a, b) => (b._ts || 0) - (a._ts || 0));
    return fresh;
  }

  try {
    const savedPt = JSON.parse(localStorage.getItem("ss_news_pt_cache_v2") || "{}");
    if (savedPt && typeof savedPt === "object") __nwPtCache = savedPt;
  } catch (_) {}

  function __saveNewsPtCache() {
    try {
      const keys = Object.keys(__nwPtCache);
      if (keys.length > 360) {
        const trimmed = {};
        keys.slice(-300).forEach(k => { trimmed[k] = __nwPtCache[k]; });
        __nwPtCache = trimmed;
      }
      localStorage.setItem("ss_news_pt_cache_v2", JSON.stringify(__nwPtCache));
    } catch (_) {}
  }

  function __saveUnderdogCache(posts) {
    try {
      const fresh = __nwFilterFreshUnderdogPosts(posts);
      localStorage.setItem("ss_underdog_posts_v1", JSON.stringify(fresh.slice(0, 150)));
    } catch (_) {}
  }

  function __nwStripHtml(str) {
    if (!str) return "";
    // Decodifica entidades ANTES de remover tags, para que marcação codificada
    // (ex.: &lt;script&gt;) também seja removida e não vire HTML executável.
    const decoded = String(str)
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">");
    return decoded
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]*>/g, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  // Escapa texto vindo de fontes externas (RSS/Bluesky/X) antes de ir para innerHTML.
  function __nwEscapeHtml(value) {
    return __escHtml(value);
  }

  function __nwLooksEnglish(text) {
    const t = String(text || "").trim();
    if (t.length < 8) return false;
    if (/[áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]/.test(t)) return false;
    const ptHits = (t.match(/\b(nao|para|com|pela|pelo|apos|sobre|contra|vitoria|derrota|jogos|jogo|lesao|time|tecnico|quadra|pontos|rebotes|temporada|desfalque|fora|duvida|esta|sera|pode|entre|mais|menos|antes|depois|noite|hoje|amanha|clube|troca|contrato|jogador|astros|estrela|vence|perde|lidera|volta|retorno|tornozelo|joelho|ombro|costas|escalacao|titular|banco|disponivel|provavel|confirmado)\b/gi) || []).length;
    const enHits = (t.match(/\b(the|and|with|for|against|game|games|points|rebounds|assists|injury|injured|out|questionable|doubtful|probable|available|return|knee|ankle|soreness|sprain|strain|will|start|starting|lineup|status|alert|note|bench|minutes|limit|restriction|has|have|from|after|before|tonight|monday|tuesday|wednesday|thursday|friday|saturday|sunday|sources|trade|coach|season|team|win|wins|loss|beats|tops|ruled|listed|expected|missed|miss|left|right|hamstring|calf|back|shoulder|concussion|illness|foot|hip|wrist|finger|elbow|surgery|rehab|sidelined|update|says|ahead|first|second|third|fourth|quarter|overtime|via)\b/gi) || []).length;
    return enHits >= 1 && enHits >= ptHits;
  }

  function __nwQuickNbaPtFallback(rawText) {
    let s = String(rawText || "").trim();
    if (!s) return "";
    const reps = [
      [/\bLineup alert:/gi, "Escalação:"],
      [/\bStatus alert:/gi, "Status:"],
      [/\bInjury note:/gi, "Boletim médico:"],
      [/\bInjury update:/gi, "Atualização médica:"],
      [/\bTransaction alert:/gi, "Mercado:"],
      [/\bwill start\b/gi, "será titular"],
      [/\bwill come off the bench\b/gi, "começará no banco"],
      [/\bavailable to play\b/gi, "disponível para jogar"],
      [/\bwill play\b/gi, "vai jogar"],
      [/\bwill not play\b/gi, "não vai jogar"],
      [/\bruled out\b/gi, "confirmado fora (OUT)"],
      [/\blisted questionable\b/gi, "listado como dúvida"],
      [/\blisted doubtful\b/gi, "listado como improvável"],
      [/\blisted probable\b/gi, "listado como provável"],
      [/\blisted out\b/gi, "listado como fora (OUT)"],
      [/\bnot on injury report\b/gi, "fora do relatório de lesões"],
      [/\bon a minutes limit\b/gi, "com restrição de minutos"],
      [/\bminutes restriction\b/gi, "restrição de minutos"],
      [/\bquestionable\b/gi, "dúvida"],
      [/\bdoubtful\b/gi, "improvável"],
      [/\bprobable\b/gi, "provável"],
      [/\bavailable\b/gi, "disponível"],
      [/\btonight\b/gi, "hoje à noite"],
      [/\bMonday\b/g, "segunda-feira"],
      [/\bTuesday\b/g, "terça-feira"],
      [/\bWednesday\b/g, "quarta-feira"],
      [/\bThursday\b/g, "quinta-feira"],
      [/\bFriday\b/g, "sexta-feira"],
      [/\bSaturday\b/g, "sábado"],
      [/\bSunday\b/g, "domingo"]
    ];
    for (const [rx, to] of reps) s = s.replace(rx, to);
    return s;
  }

  async function __nwTranslateRawQuery(textToTranslate, timeoutMs = 4200) {
    const q = encodeURIComponent(textToTranslate);
    const urls = [`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pt&dt=t&q=${q}`];

    for (const u of urls) {
      try {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const tm = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
        try {
          const res = await fetch(u, ctrl ? { signal: ctrl.signal } : undefined);
          if (!res.ok) continue;
          const data = await res.json();
          if (Array.isArray(data) && Array.isArray(data[0])) {
            const translated = data[0].map(seg => (Array.isArray(seg) ? seg[0] : "")).join("").trim();
            if (translated) return translated;
          }
        } finally {
          if (tm) clearTimeout(tm);
        }
      } catch (_) {}
    }
    return "";
  }

  async function __nwTranslateTextPt(rawText, force = false) {
    const clean = String(rawText || "").trim();
    if (!clean) return "";
    if (!force && !__nwLooksEnglish(clean)) return clean;
    const cacheKey = "t:" + clean.slice(0, 140);
    if (__nwPtCache[cacheKey]) return __nwPtCache[cacheKey];

    const tr = await __nwTranslateRawQuery(clean.slice(0, 500), 4200);
    if (tr) {
      __nwPtCache[cacheKey] = tr;
      return tr;
    }
    return force ? __nwQuickNbaPtFallback(clean) : clean;
  }

  async function __nwTranslateBulkChunk(itemsChunk) {
    if (!itemsChunk.length) return false;
    if (itemsChunk.length === 1) {
      const it = itemsChunk[0];
      const res = await __nwTranslateTextPt(it.text, it.force);
      return Boolean(res && res !== it.text);
    }
    const SEP = "\n@@@\n";
    const joined = itemsChunk.map(it => it.text.slice(0, 320).replace(/\n@@@\n/g, " ")).join(SEP);
    if (joined.length <= 1550) {
      const bulkTr = await __nwTranslateRawQuery(joined, 4500);
      if (bulkTr) {
        const parts = bulkTr.split(/\s*@@@\s*/);
        if (parts.length === itemsChunk.length) {
          let okAny = false;
          itemsChunk.forEach((it, i) => {
            const val = String(parts[i] || "").trim();
            if (val) {
              __nwPtCache["t:" + it.text.slice(0, 140)] = val;
              okAny = true;
            }
          });
          if (okAny) return true;
        }
      }
    }
    const resArr = await Promise.allSettled(itemsChunk.map(it => __nwTranslateTextPt(it.text, it.force)));
    return resArr.some(r => r.status === "fulfilled" && r.value);
  }

  function __nwGetTranslatedText(rawText, isTweet = false) {
    const clean = String(rawText || "").trim();
    if (!clean) return "";
    const cacheKey = "t:" + clean.slice(0, 140);
    if (__nwPtCache[cacheKey]) return __nwPtCache[cacheKey];
    return isTweet ? __nwQuickNbaPtFallback(clean) : clean;
  }

  async function __nwAutoTranslatePendingContent() {
    if (__nwAutoTrInFlight) return;
    const jobs = [];
    const seenKeys = new Set();
    const enqueue = (txt, force = false) => {
      const clean = String(txt || "").trim();
      if (!clean) return;
      if (!force && !__nwLooksEnglish(clean)) return;
      const k = "t:" + clean.slice(0, 140);
      if (__nwPtCache[k] || seenKeys.has(k)) return;
      seenKeys.add(k);
      jobs.push({ text: clean, force });
    };

    __nwArticles.slice(0, 18).forEach(a => {
      enqueue(a.headline, false);
      enqueue(a.description, false);
    });

    const { items: injVis } = __getTodayInjuryItems();
    injVis.slice(0, 24).forEach(it => {
      enqueue(it.detail, false);
    });

    if (!jobs.length) return;
    __nwAutoTrInFlight = true;
    try {
      const chunks = [];
      for (let i = 0; i < jobs.length; i += 5) {
        chunks.push(jobs.slice(i, i + 5));
      }
      const results = await Promise.allSettled(chunks.map(ch => __nwTranslateBulkChunk(ch)));
      const changed = results.some(r => r.status === "fulfilled" && r.value);
      if (changed) {
        __saveNewsPtCache();
        if ($("gmSubNews")?.classList.contains("active")) {
          __renderNewsFeed();
        }
        if ($("newsReaderModal")?.classList.contains("open") && __nwActiveReaderArticle) {
          __openNewsReader(__nwActiveReaderArticle);
        }
      }
    } finally {
      __nwAutoTrInFlight = false;
    }
  }

  async function __nwFetchTextFast(url, timeoutMs = 3600) {
    const sep = url.includes("?") ? "&" : "?";
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const tm = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(`${url}${sep}_t=${Date.now()}`, {
        cache: "no-store",
        ...(ctrl ? { signal: ctrl.signal } : {})
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.text();
    } finally {
      if (tm) clearTimeout(tm);
    }
  }

  // As antigas rotas /api/* de proxy não existem no deploy (Workers Static Assets).
  // Mantemos a assinatura por compatibilidade, mas buscamos sempre a URL direta.
  async function __nwFetchRssXml(_proxyPath, directUrl, timeoutMs = 3800) {
    try {
      const xmlTxt = await __nwFetchTextFast(directUrl, timeoutMs);
      if (!xmlTxt || (!xmlTxt.includes("<item") && !xmlTxt.includes("<entry"))) {
        throw new Error("Invalid RSS");
      }
      const doc = new DOMParser().parseFromString(xmlTxt, "text/xml");
      const items = Array.from(doc.querySelectorAll("item"));
      if (items.length > 0) return items;
      const entries = Array.from(doc.querySelectorAll("entry"));
      if (entries.length > 0) return entries;
      throw new Error("Empty RSS");
    } catch (_) {
      return [];
    }
  }

  async function __nwFetchJsonFast(_proxyPath, directUrl, timeoutMs = 3600) {
    try {
      const txt = await __nwFetchTextFast(directUrl, timeoutMs);
      if (!txt || txt.trim().startsWith("<")) throw new Error("Non-JSON");
      return JSON.parse(txt);
    } catch (_) {
      return null;
    }
  }

  function __nwClassifyUnderdogPost(rawTxt) {
    const txt = String(rawTxt || "").toLowerCase();
    if (/\b(lineup alert|will start|starting lineup|starters|start tonight|come off the bench)\b/i.test(txt)) {
      return { key: "lineup", label: "Escalação", cls: "is-lineup" };
    }
    if (/\b(status alert|injury|out\b|ruled out|questionable|doubtful|probable|available|minutes limit|restriction|knee|ankle|hamstring|back|shoulder|concussion|illness)\b/i.test(txt)) {
      return { key: "injury", label: "Status / Lesão", cls: "is-injury" };
    }
    if (/\b(trade|sign|waive|contract|extension|free agent|suspend|fine|coach)\b/i.test(txt)) {
      return { key: "market", label: "Mercado", cls: "is-market" };
    }
    return { key: "news", label: "Alerta", cls: "is-x" };
  }

  function __nwBuildUnderdogItem({ id, text, published, url, image, fallbackOffsetHours = 0 }) {
    const cleanText = __nwStripHtml(text)
      .replace(/\s*https?:\/\/t\.co\/\S+/gi, "")
      .replace(/^RT\s+@\w+:\s*/i, "")
      .trim();
    if (!cleanText || cleanText.length < 6) return null;

    let validTs = 0;
    if (published) {
      const num = Number(published);
      if (!Number.isNaN(num) && num > 1000000000) {
        validTs = num < 1e12 ? num * 1000 : num;
      } else {
        const parsed = new Date(published).getTime();
        if (!Number.isNaN(parsed) && parsed > 0) validTs = parsed;
      }
    }
    if (!validTs && fallbackOffsetHours >= 0) {
      validTs = Date.now() - Math.round(fallbackOffsetHours * 3600 * 1000);
    }
    if (!validTs) return null;

    const ageMs = Date.now() - validTs;
    // Regra estrita: apenas posts das últimas 24 horas
    if (ageMs > __NW_X_MAX_AGE_MS || ageMs < -300000) return null;

    const item = {
      id: String(id || `ud:${validTs}:${cleanText.slice(0, 48)}`),
      headline: cleanText,
      description: "",
      published: new Date(validTs).toISOString(),
      _ts: validTs,
      image: image || "",
      url: (url && /^https?:\/\//i.test(url)) ? url : "https://x.com/UnderdogNBA",
      source: "@UnderdogNBA",
      isNativePt: false,
      isTweet: true,
      categories: []
    };
    item._cat = __nwClassifyUnderdogPost(cleanText);
    item._teams = __nwExtractTeamsFromArticle(item);
    return item;
  }

  async function __nwFetchUnderdogTweets(onProgressiveBatch = null) {
    const mergedMap = new Map();
    const absorb = (arr) => {
      if (!Array.isArray(arr) || !arr.length) return false;
      let added = false;
      for (const it of arr) {
        if (!it || !it.headline) continue;
        const k = normName(it.headline).slice(0, 72);
        if (!k || mergedMap.has(k)) continue;
        mergedMap.set(k, it);
        added = true;
      }
      if (added && typeof onProgressiveBatch === "function") {
        onProgressiveBatch(__nwFilterFreshUnderdogPosts(Array.from(mergedMap.values())).slice(0, 150));
      }
      return added;
    };

    const fetchBskyActor24h = async (actor) => {
      const out = [];
      let cursor = "";
      for (let page = 0; page < 2; page++) {
        const qs = `actor=${encodeURIComponent(actor)}&filter=posts_no_replies&limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
        const bsky = await __nwFetchJsonFast(
          `/api/bsky/xrpc/app.bsky.feed.getAuthorFeed?${qs}`,
          `https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?${qs}`,
          4500
        );
        const feedArr = Array.isArray(bsky?.feed) ? bsky.feed : [];
        if (!feedArr.length) break;
        let oldestTsOnPage = Infinity;
        feedArr.forEach((entry, idx) => {
          const post = entry?.post;
          const rec = post?.record;
          const txt = rec?.text || "";
          if (!txt) return;
          const pub = rec?.createdAt || post?.indexedAt || "";
          const pubTs = pub ? new Date(pub).getTime() : 0;
          if (pubTs && !Number.isNaN(pubTs) && pubTs < oldestTsOnPage) oldestTsOnPage = pubTs;
          const img = post?.embed?.images?.[0]?.thumb || post?.embed?.images?.[0]?.fullsize || post?.embed?.media?.images?.[0]?.thumb || "";
          const rkey = String(post?.uri || "").split("/").pop() || "";
          const postUrl = rkey ? `https://bsky.app/profile/${actor}/post/${rkey}` : "https://x.com/UnderdogNBA";
          const built = __nwBuildUnderdogItem({
            id: post?.cid || post?.uri || txt,
            text: txt,
            published: pub,
            url: postUrl,
            image: img,
            fallbackOffsetHours: Math.min(23.5, idx * 0.25)
          });
          if (built) out.push(built);
        });
        if (out.length) absorb(out);
        if (!bsky?.cursor || (Date.now() - oldestTsOnPage) > __NW_X_MAX_AGE_MS) break;
        cursor = bsky.cursor;
      }
      return out;
    };

    // Fontes ativas: apenas perfis no Bluesky (public.api.bsky.app, CORS liberado).
    // A timeline de perfil da FxTwitter (/2/profile/.../statuses) foi descontinuada
    // (HTTP 404) e as fontes RSS antigas (nitter/rss2json) já não respondiam;
    // ge.globo e demais matérias continuam chegando pelo news.json via pipeline.
    const sourceTasks = [
      fetchBskyActor24h("underdognba.bsky.social").catch(() => []),
      fetchBskyActor24h("underdog-nba.bsky.social").catch(() => [])
    ];

    await Promise.allSettled(sourceTasks);
    return __nwFilterFreshUnderdogPosts(Array.from(mergedMap.values())).slice(0, 150);
  }

  function __nwParseRssNodes(nodes, sourceLabel) {
    const out = [];
    for (const n of nodes) {
      const headline = __nwStripHtml(n.querySelector("title")?.textContent || "");
      if (!headline) continue;
      const rawDesc = n.querySelector("description")?.textContent || "";
      const imgInDesc = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] || "";
      const mediaNode = n.getElementsByTagName("media:content")[0] || n.getElementsByTagName("media:thumbnail")[0] || n.querySelector("enclosure");
      const mediaUrl = mediaNode?.getAttribute("url") || "";
      const image = mediaUrl || imgInDesc || "";
      const _cleanDesc = __nwStripHtml(rawDesc);
      const description = /^(null|undefined|nan)$/i.test(_cleanDesc) ? "" : _cleanDesc;
      const url = (n.querySelector("link")?.textContent || "").trim();
      const pubRaw = (n.querySelector("pubDate")?.textContent || "").trim();
      const pubTs = __nwParsePubTs(pubRaw);
      const published = pubTs ? new Date(pubTs).toISOString() : "";

      const item = {
        id: url || `${sourceLabel}:${headline}`,
        headline,
        description,
        published,
        _ts: pubTs || 0,
        image,
        url,
        source: sourceLabel,
        isNativePt: true,
        isTweet: false,
        categories: []
      };
      item._cat = __nwClassifyArticle(item);
      item._teams = __nwExtractTeamsFromArticle(item);
      out.push(item);
    }
    return __nwSanitizeBatchTimestamps(out);
  }

  const __NW_MAX_FUTURE_MS = 2 * 60 * 1000;
  const __NW_SUSPECT_NOW_MS = 10 * 60 * 1000;

  function __nwParsePubTs(val, nowMs = Date.now()) {
    if (!val) return 0;
    let ts = 0;
    if (typeof val === "number") {
      ts = Number.isFinite(val) ? val : 0;
    } else {
      const raw = String(val).trim();
      if (!raw) return 0;
      if (/^\d{10,13}$/.test(raw)) {
        const n = Number(raw);
        ts = raw.length === 10 ? n * 1000 : n;
      } else {
        ts = Date.parse(raw);
      }
    }
    if (!ts || !Number.isFinite(ts) || ts <= 0) return 0;
    // Ignora datas no futuro (> 2 min), que antes viravam "agora" e travavam no topo.
    if (ts > nowMs + __NW_MAX_FUTURE_MS) return 0;
    return ts;
  }

  function __nwSanitizeBatchTimestamps(items, nowMs = Date.now()) {
    if (!Array.isArray(items) || !items.length) return [];
    const exactSecCounts = new Map();
    const bareMinCounts = new Map();
    for (const it of items) {
      if (!it || !it._ts) continue;
      const secKey = Math.floor(it._ts / 1000);
      exactSecCounts.set(secKey, (exactSecCounts.get(secKey) || 0) + 1);
      if (!it.image && !it.description) {
        const minKey = Math.floor(it._ts / 60000);
        bareMinCounts.set(minKey, (bareMinCounts.get(minKey) || 0) + 1);
      }
    }
    for (const it of items) {
      if (!it) continue;
      const isHeadlineNews = /^headlinenews$/i.test(String(it._rawType || ""));
      const isBare = !it.image && !it.description;
      const ts = __nwParsePubTs(it._ts, nowMs);
      // Manchetes curtas sem foto e sem resumo (ticker/fixadas da ESPN BR) recebem
      // carimbos falsos de geração do feed (agora, 1h, etc.) e não têm data real.
      let dropTs = !ts || isHeadlineNews || isBare;
      if (!dropTs) {
        const ageMs = nowMs - ts;
        const secDup = exactSecCounts.get(Math.floor(ts / 1000)) || 0;
        const bareMinDup = isBare ? (bareMinCounts.get(Math.floor(ts / 60000)) || 0) : 0;
        // Manchetes curtas sem foto/resumo com horário colado no fetch (ou repetido no lote)
        // vêm carimbadas com a hora da geração do feed pela ESPN, não com a publicação real.
        if (isBare && (ageMs < __NW_SUSPECT_NOW_MS || bareMinDup >= 2)) dropTs = true;
        if (secDup >= 3 && ageMs < __NW_SUSPECT_NOW_MS) dropTs = true;
      }
      if (dropTs) {
        it._ts = 0;
        it.published = "";
      } else {
        it._ts = ts;
        if (!it.published) it.published = new Date(ts).toISOString();
      }
      if ("_rawType" in it) delete it._rawType;
    }
    return items;
  }

  function __nwTimeAgoPt(isoDate) {
    if (!isoDate) return "";
    const nowMs = Date.now();
    const ts = __nwParsePubTs(isoDate, nowMs);
    if (!ts) return "";
    const diffSec = Math.max(0, Math.floor((nowMs - ts) / 1000));
    if (diffSec < 60) return "agora";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `${diffH}h`;
    const diffD = Math.floor(diffH / 24);
    if (diffD <= 7) return `${diffD}d`;
    return new Date(ts).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "short" }).replace(".", "");
  }

  function __nwClassifyArticle(a) {
    const txt = `${a.headline || ""} ${a.description || ""}`
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (/\b(lesao|lesionado|machuc|contus|desfalque|duvida|cirurgia|joelho|tornozelo|ombro|costas|panturrilha|coxa|retorno|reabilitacao|injur|out\b|ruled out|questionable|doubtful|sprain|strain|soreness|surgery|knee|ankle|hamstring|concussion|illness|rehab|sidelined|tear|fracture)\b/i.test(txt)) {
      return { key: "injury", label: "Lesão", cls: "is-injury" };
    }
    if (/\b(troca|trocas|contrato|renova|assina|dispensa|mercado|rumor|rumores|draft|tecnico|treinador|demitido|multa|suspenso|suspensao|trade|waive|sign|contract|extension|free agent|coach|fired|hired|buyout|deal)\b/i.test(txt)) {
      return { key: "market", label: "Mercado", cls: "is-market" };
    }
    return { key: "news", label: "Rodada", cls: "" };
  }

  function __nwExtractTeamsFromArticle(a) {
    const out = [];
    const seen = new Set();
    const cats = Array.isArray(a?.categories) ? a.categories : [];
    for (const c of cats) {
      if (c?.type === "team" && c?.team) {
        const ab = __resolveGameTeamAbbr(c.team.abbreviation || "", c.team.description || c.description || "");
        if (ab && !seen.has(ab)) {
          seen.add(ab);
          out.push(ab);
        }
      }
    }
    if (!out.length) {
      const txt = `${a?.headline || ""} ${a?.description || ""}`;
      if (typeof findTeamInText === "function") {
        const tm = findTeamInText(txt);
        if (tm?.abbr) out.push(tm.abbr);
      }
    }
    return out.slice(0, 2);
  }

  function __nwGetDisplayText(art, forceOriginal = false) {
    const _safeDesc = /^(null|undefined|nan)$/i.test(String(art.description || "").trim()) ? "" : (art.description || "");
    if (forceOriginal || art.isNativePt) {
      return {
        headline: art.headline || "",
        description: _safeDesc,
        wasTranslated: false
      };
    }
    const hPt = __nwGetTranslatedText(art.headline, Boolean(art.isTweet));
    const dPt = __nwGetTranslatedText(art.description, Boolean(art.isTweet));
    return {
      headline: hPt,
      description: dPt,
      wasTranslated: (hPt !== (art.headline || "")) || (dPt !== (art.description || ""))
    };
  }

  function __nwBuildTweetCardHtml(tw, dataIdx) {
    const disp = __nwGetDisplayText(tw);
    const cat = tw._cat || { label: "Alerta", cls: "is-x" };
    const ago = __nwTimeAgoPt(tw._ts || tw.published);
    const tmChips = (tw._teams || []).slice(0, 2).map(ab => {
      const lg = typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(ab) : "";
      return `<span class="nw-team-mini">${lg ? `<img src="${__escHtml(lg)}" alt=""  loading="lazy" decoding="async" />` : ""}${__escHtml(ab)}</span>`;
    }).join("");

    return `
      <button type="button" class="nw-x-card" data-nw-art="${dataIdx}">
        <div class="nw-x-head">
          <div class="nw-x-author">
            <span class="nw-x-mini-av" aria-hidden="true">${__NW_X_SVG}</span>
            <div class="nw-x-handle-wrap">
              <span class="nw-x-name">Underdog NBA</span>
              <span class="nw-x-verified" aria-hidden="true">${ICO.verified}</span>
              <span class="nw-x-handle">@UnderdogNBA</span>
              ${ago ? `<span class="nw-x-dot-sep">·</span><span class="nw-x-time">${ago}</span>` : ""}
            </div>
          </div>
        </div>
        <div class="nw-x-text">${__nwEscapeHtml(disp.headline)}</div>
        ${tw.image ? `<img class="nw-x-media" src="${__nwEscapeHtml(tw.image)}" alt="" loading="lazy" onerror="this.remove();" />` : ""}
        <div class="nw-x-foot">
          <div class="nw-meta-row" style="margin-bottom:0;">
            <span class="nw-tag ${cat.cls}">${cat.label}</span>
            ${tmChips}
          </div>
          <span class="nw-x-pt-tag">PT-BR</span>
        </div>
      </button>
    `;
  }

  function __openNewsReader(art) {
    if (!art) return;
    if (__nwActiveReaderArticle !== art) __nwReaderShowOrig = false;
    __nwActiveReaderArticle = art;
    const modal = $("newsReaderModal");
    const body = $("nwReaderBody");
    const foot = $("nwReaderFooter");
    if (!modal || !body || !foot) return;

    const cat = art._cat || __nwClassifyArticle(art);
    const disp = __nwGetDisplayText(art, __nwReaderShowOrig);
    const ago = __nwTimeAgoPt(art._ts || art.published);
    const teamsHtml = (art._teams || []).map(ab => {
      const logo = typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(ab) : "";
      return `<span class="nw-team-mini">${logo ? `<img src="${__escHtml(logo)}" alt=""  loading="lazy" decoding="async" />` : ""}${__escHtml(ab)}</span>`;
    }).join("");

    if ($("nwReaderHdrTitle")) {
      $("nwReaderHdrTitle").textContent = art.isTweet ? "@UnderdogNBA" : cat.label;
    }

    body.innerHTML = `
      ${art.image ? `<img class="nw-reader-cover" src="${__nwEscapeHtml(art.image)}" alt="" onerror="this.remove();"  loading="lazy" decoding="async" />` : ""}
      <div class="nw-meta-row">
        <span class="nw-tag ${cat.cls}">${cat.label}</span>
        ${ago ? `<span class="nw-time">${ago}</span>` : ""}
        ${art.source ? `<span class="nw-time">${ago ? "• " : ""}${__escHtml(art.source)}</span>` : ""}
        ${teamsHtml}
      </div>
      <div class="nw-reader-title" style="${art.isTweet ? 'white-space:pre-line; font-size:16px; font-weight:800; line-height:1.45;' : ''}">${__nwEscapeHtml(disp.headline)}</div>
      ${(!art.isTweet && disp.description) ? `<div class="nw-reader-text">${__nwEscapeHtml(disp.description)}</div>` : ""}
    `;

    const hasLink = Boolean(art.url && /^https?:\/\//i.test(art.url));
    const canToggleOrig = !art.isNativePt && (art.isTweet || __nwLooksEnglish(art.headline) || __nwLooksEnglish(art.description));
    const extLbl = art.isTweet
      ? (art.url.includes("bsky.app") ? `Ver post original ${ICO.arrowUpRight}` : `Abrir no X ${ICO.arrowUpRight}`)
      : `Ler matéria completa ${ICO.arrowUpRight}`;
    foot.innerHTML = `
      ${canToggleOrig ? `<button type="button" class="tr-fs-reset-btn" id="btnNwReaderOrig" style="flex:0 0 auto; padding:11px 13px;">${__nwReaderShowOrig ? "Português" : "Original (EN)"}</button>` : ""}
      ${hasLink ? `<a class="nw-reader-ext-btn" href="${__nwEscapeHtml(art.url)}" target="_blank" rel="noopener noreferrer">${extLbl}</a>` : `<button type="button" class="tr-fs-apply-btn" id="btnNwReaderOk">Fechar</button>`}
    `;

    if ($("btnNwReaderOrig")) {
      $("btnNwReaderOrig").onclick = () => {
        __nwReaderShowOrig = !__nwReaderShowOrig;
        __openNewsReader(art);
      };
    }
    if ($("btnNwReaderOk")) $("btnNwReaderOk").onclick = () => __closeNewsReader();

    const wasOpen = modal.classList.contains("open");
    modal.classList.add("open");
    if (!wasOpen) __ssFocusModal(modal, "#btnCloseNewsReader");
  }

  function __closeNewsReader() {
    const modal = $("newsReaderModal");
    modal?.classList.remove("open");
    __ssRestoreFocusAfterModal(modal);
  }

  function __getTodayInjuryItems() {
    const { set: slateSet } = typeof getSlateTeamAbbrs === "function" ? getSlateTeamAbbrs(true) : { set: new Set() };
    const filtered = __nwInjuriesList.filter(it => {
      if (__nwInjScope === "today" && slateSet.size > 0 && !slateSet.has(it.teamAbbr)) return false;
      if (__nwInjStatusFilter === "out" && it.sev !== "out") return false;
      if (__nwInjStatusFilter === "q" && it.sev !== "q" && it.sev !== "dd") return false;
      return true;
    });
    const order = { out: 0, q: 1, dd: 2 };
    filtered.sort((a, b) => (order[a.sev] ?? 9) - (order[b.sev] ?? 9) || a.teamAbbr.localeCompare(b.teamAbbr));
    return { items: filtered, hasSlate: slateSet.size > 0, todayOutCount: __nwInjuriesList.filter(it => it.sev === "out" && (slateSet.size === 0 || slateSet.has(it.teamAbbr))).length };
  }

  function __renderNewsFeed() {
    const box = $("newsFeedContainer");
    if (!box) return;

    if (__nwActiveCat === "underdog") __nwActiveCat = "all";

    const { items: injItems, hasSlate, todayOutCount } = __getTodayInjuryItems();

    const injBadge = $("nwInjCntBadge");
    if (injBadge) {
      injBadge.textContent = String(todayOutCount);
      injBadge.style.display = todayOutCount > 0 ? "inline-block" : "none";
    }
    const alertDot = $("gmNewsAlertDot");
    if (alertDot) {
      alertDot.classList.toggle("show", todayOutCount > 0 || __nwArticles.length > 0);
    }

    if (__nwLoading && !__nwArticles.length && !__nwInjuriesList.length) {
      box.innerHTML = __ssSkeleton("list", "Carregando notícias da ESPN e alertas de hoje...");
      return;
    }

    if (__nwActiveCat === "injuries") {
      const scopeToolbar = `
        <div class="nw-inj-toolbar">
          <div class="nw-inj-seg" id="nwInjScopeSeg">
            <button type="button" class="nw-inj-seg-btn ${__nwInjScope === 'today' ? 'active' : ''}" data-nws="today">${hasSlate ? 'Jogos de Hoje' : 'Rodada'}</button>
            <button type="button" class="nw-inj-seg-btn ${__nwInjScope === 'all' ? 'active' : ''}" data-nws="all">Toda NBA</button>
          </div>
          <div class="nw-inj-seg" id="nwInjStSeg">
            <button type="button" class="nw-inj-seg-btn ${__nwInjStatusFilter === 'all' ? 'active' : ''}" data-nwst="all">Todos</button>
            <button type="button" class="nw-inj-seg-btn ${__nwInjStatusFilter === 'out' ? 'active' : ''}" data-nwst="out">OUT</button>
            <button type="button" class="nw-inj-seg-btn ${__nwInjStatusFilter === 'q' ? 'active' : ''}" data-nwst="q">Dúvida</button>
          </div>
        </div>
      `;

      if (!injItems.length) {
        const injStateAction = __nwInjStatusFilter !== "all"
          ? { action: "nw-inj-status-all", actionLabel: "Ver todos os status" }
          : (__nwInjScope !== "all" ? { action: "nw-inj-all", actionLabel: "Ver Toda NBA" } : {});
        box.innerHTML = scopeToolbar + `<div class="card">${__ssState(Object.assign({
          icon: "shield",
          title: "Nenhuma lesão encontrada",
          text: "Nenhum atleta corresponde aos filtros atuais. Ajuste o status ou amplie para Toda NBA."
        }, injStateAction))}</div>`;
      } else {
        const listHtml = injItems.slice(0, 80).map((it, idx) => {
          const pic = getPlayerHeadshotUrl(it.athleteId, it.headshot);
          const ini = __safeInitials(it.name);
          const tmLogo = typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(it.teamAbbr) : "";
          const stCls = it.sev === "out" ? "is-out" : (it.sev === "q" ? "is-q" : "is-dd");
          const stLbl = it.sev === "out" ? "FORA (OUT)" : (it.sev === "q" ? "DÚVIDA" : "DIA A DIA");
          const detailPt = __nwGetTranslatedText(it.detail, false) || "Status oficial no relatório da liga.";
          return `
            <button type="button" class="nw-inj-card" data-nw-inj-idx="${idx}">
              <span class="nw-inj-av">${pic ? `<img src="${__escHtml(pic)}" alt="${ini}" loading="lazy" onerror="this.remove();this.parentElement.textContent='${ini}';" />` : ini}</span>
              <span class="nw-inj-mid">
                <div class="nw-inj-name-row">
                  <span class="nw-inj-name">${__escHtml(it.name)}</span>
                  <span class="nw-inj-team">${tmLogo ? `<img src="${__escHtml(tmLogo)}" alt=""  loading="lazy" decoding="async" />` : ""}${__escHtml(it.teamAbbr)}${it.pos ? ` • ${__escHtml(it.pos)}` : ""}</span>
                </div>
                <div class="nw-inj-detail">${__escHtml(detailPt)}</div>
              </span>
              <span class="nw-inj-st ${stCls}">${stLbl}</span>
            </button>
          `;
        }).join("");
        box.innerHTML = scopeToolbar + `<div class="nw-list">${listHtml}</div>`;
      }

      if ($("nwInjScopeSeg")) {
        $("nwInjScopeSeg").querySelectorAll("button[data-nws]").forEach(b => {
          b.onclick = () => { __nwInjScope = b.dataset.nws || "today"; __renderNewsFeed(); __nwAutoTranslatePendingContent(); };
        });
      }
      if ($("nwInjStSeg")) {
        $("nwInjStSeg").querySelectorAll("button[data-nwst]").forEach(b => {
          b.onclick = () => { __nwInjStatusFilter = b.dataset.nwst || "all"; __renderNewsFeed(); __nwAutoTranslatePendingContent(); };
        });
      }
      const __nwInjSig = `inj|${__nwInjScope}|${__nwInjStatusFilter}|${injItems.length}`;
      if (__nwInjSig !== window.__ssLastNewsStaggerSig) {
        window.__ssLastNewsStaggerSig = __nwInjSig;
        if (typeof __ssApplyStagger === "function") __ssApplyStagger(box, ".nw-inj-card", 240);
      }
      box.querySelectorAll("button[data-nw-inj-idx]").forEach(btn => {
        btn.onclick = () => {
          const it = injItems[Number(btn.dataset.nwInjIdx)];
          if (!it) return;
          if (typeof __tapHaptic === "function") __tapHaptic(6);
          selectPlayer({
            id: it.athleteId || "",
            name: it.name,
            team: it.teamAbbr,
            pos: it.pos || "-",
            headshot: it.headshot || ""
          });
          if (typeof __restorePlayerViewHome === "function") __restorePlayerViewHome(false);
          document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-player"));
          document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-player"));
          window.scrollTo(0, 0);
        };
      });
      return;
    }

    let combinedFeed = [];
    const sortedArticles = [...__nwArticles].sort((a, b) => (b._ts || 0) - (a._ts || 0));
    if (__nwActiveCat === "market") {
      combinedFeed = sortedArticles.filter(a => a._cat?.key === "market" || a._cat?.key === "injury");
    } else if (__nwActiveCat === "news") {
      combinedFeed = sortedArticles.filter(a => a._cat?.key === "news");
    } else {
      combinedFeed = sortedArticles;
    }

    let outHtml = "";

    if (__nwActiveCat === "all" && todayOutCount > 0) {
      const sampleNames = __nwInjuriesList
        .filter(it => it.sev === "out")
        .slice(0, 3)
        .map(it => it.name)
        .join(", ");
      outHtml += `
        <button type="button" class="nw-inj-banner" id="btnNwJumpInjuries">
          <div class="nw-inj-banner-left">
            <span class="nw-inj-pulse" aria-hidden="true"></span>
            <div style="min-width:0;">
              <div class="nw-inj-banner-title">${todayOutCount} ${todayOutCount === 1 ? "baixa confirmada (OUT)" : "baixas confirmadas (OUT)"} ${hasSlate ? "nos jogos de hoje" : "na liga"}</div>
              ${sampleNames ? `<div class="nw-inj-banner-sub">${__escHtml(sampleNames)}...</div>` : ""}
            </div>
          </div>
          <span class="nw-inj-banner-cta">Ver lista ›</span>
        </button>
      `;
    }

    if (!combinedFeed.length) {
      outHtml += `<div class="card">${__ssState({
        icon: "inbox",
        title: "Nenhuma notícia nesta categoria",
        text: "Não encontramos matérias ou alertas para este filtro agora. Sincronize para buscar novamente.",
        action: "refresh-news",
        actionLabel: "Sincronizar notícias"
      })}</div>`;
      box.innerHTML = outHtml;
    } else {
      let startIdx = 0;
      const firstItem = combinedFeed[0];
      if (firstItem && !firstItem.isTweet) {
        const heroDisp = __nwGetDisplayText(firstItem);
        const heroCat = firstItem._cat || { label: "Rodada", cls: "" };
        const heroAgo = __nwTimeAgoPt(firstItem._ts || firstItem.published);
        const heroTeams = (firstItem._teams || []).map(ab => {
          const lg = typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(ab) : "";
          return `<span class="nw-team-mini">${lg ? `<img src="${__escHtml(lg)}" alt=""  loading="lazy" decoding="async" />` : ""}${__escHtml(ab)}</span>`;
        }).join("");

        outHtml += `
          <button type="button" class="nw-hero-card" data-nw-art="0">
            ${firstItem.image ? `<div class="nw-hero-media"><img src="${__nwEscapeHtml(firstItem.image)}" alt="" loading="lazy" onerror="this.parentElement.remove();" /></div>` : ""}
            <div class="nw-hero-body">
              <div class="nw-meta-row">
                <span class="nw-tag ${heroCat.cls}">${heroCat.label}</span>
                ${heroAgo ? `<span class="nw-time">${heroAgo}</span>` : ""}
                ${firstItem.source ? `<span class="nw-time">${heroAgo ? "• " : ""}${__escHtml(firstItem.source)}</span>` : ""}
                ${heroTeams}
              </div>
              <div class="nw-hero-title">${__nwEscapeHtml(heroDisp.headline)}</div>
              ${heroDisp.description ? `<div class="nw-hero-desc">${__nwEscapeHtml(heroDisp.description)}</div>` : ""}
            </div>
          </button>
        `;
        startIdx = 1;
      }

      if (combinedFeed.length > startIdx) {
        outHtml += `<div class="nw-list">` + combinedFeed.slice(startIdx).map((art, offset) => {
          const idx = startIdx + offset;
          const disp = __nwGetDisplayText(art);
          const cat = art._cat || { label: "Rodada", cls: "" };
          const ago = __nwTimeAgoPt(art._ts || art.published);
          const tmChips = (art._teams || []).slice(0, 1).map(ab => {
            const lg = typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(ab) : "";
            return `<span class="nw-team-mini">${lg ? `<img src="${__escHtml(lg)}" alt=""  loading="lazy" decoding="async" />` : ""}${__escHtml(ab)}</span>`;
          }).join("");
          return `
            <button type="button" class="nw-item-card" data-nw-art="${idx}">
              <div class="nw-item-body">
                <div class="nw-meta-row">
                  <span class="nw-tag ${cat.cls}">${cat.label}</span>
                  ${ago ? `<span class="nw-time">${ago}</span>` : ""}
                  ${art.source ? `<span class="nw-time">${ago ? "• " : ""}${__escHtml(art.source)}</span>` : ""}
                  ${tmChips}
                </div>
                <div class="nw-item-title">${__nwEscapeHtml(disp.headline)}</div>
                ${disp.description ? `<div class="nw-item-desc">${__nwEscapeHtml(disp.description)}</div>` : ""}
              </div>
              ${art.image ? `<img class="nw-item-thumb" src="${__nwEscapeHtml(art.image)}" alt="" loading="lazy" onerror="this.remove();" />` : ""}
            </button>
          `;
        }).join("") + `</div>`;
      }

      box.innerHTML = outHtml;
      const __nwFeedSig = `feed|${__nwActiveCat}|${combinedFeed.length}`;
      if (__nwFeedSig !== window.__ssLastNewsStaggerSig) {
        window.__ssLastNewsStaggerSig = __nwFeedSig;
        if (typeof __ssApplyStagger === "function") {
          __ssApplyStagger(box, ".nw-hero-card, .nw-item-card, .nw-x-card, .nw-inj-card", 240);
        }
      }

      box.querySelectorAll("button[data-nw-art]").forEach(btn => {
        btn.onclick = () => {
          const art = combinedFeed[Number(btn.dataset.nwArt)];
          if (art) {
            if (typeof __tapHaptic === "function") __tapHaptic(6);
            __openNewsReader(art);
          }
        };
      });
    }

    if ($("btnNwJumpInjuries")) {
      $("btnNwJumpInjuries").onclick = () => {
        __nwActiveCat = "injuries";
        if ($("nwCatFilters")) {
          $("nwCatFilters").querySelectorAll("button[data-nwcat]").forEach(b => b.classList.toggle("active", b.dataset.nwcat === "injuries"));
        }
        __renderNewsFeed();
        __nwAutoTranslatePendingContent();
      };
    }
  }

  async function __loadNewsFeed(force = false) {
    const now = Date.now();
    if (__nwLoading) return;
    if (!force && __nwLastFetchTs > 0 && (now - __nwLastFetchTs) < 120000 && (__nwArticles.length || __nwInjuriesList.length)) {
      __renderNewsFeed();
      __nwAutoTranslatePendingContent();
      return;
    }

    __nwLoading = true;
    const refBtn = $("btnRefreshNews");
    if (refBtn) { refBtn.classList.remove("is-synced-ok"); refBtn.classList.add("is-spinning"); }
    if (!__nwArticles.length && !__nwInjuriesList.length) {
      __renderNewsFeed();
    }

    const paintIfVisible = () => {
      if ($("gmSubNews")?.classList.contains("active")) {
        __renderNewsFeed();
      }
    };

    const mergedArticlesMap = new Map();
    const pushAndSyncArticles = (list) => {
      let added = false;
      for (const art of list) {
        if (!art || !art.headline) continue;
        const k = normName(art.headline).slice(0, 64);
        if (!k) continue;
        const prev = mergedArticlesMap.get(k);
        if (prev) {
          const prevScore = (prev._ts > 0 ? 4 : 0) + (prev.image ? 2 : 0) + (prev.description ? 1 : 0);
          const nextScore = (art._ts > 0 ? 4 : 0) + (art.image ? 2 : 0) + (art.description ? 1 : 0);
          if (nextScore <= prevScore) continue;
        }
        mergedArticlesMap.set(k, art);
        added = true;
      }
      if (added) {
        __nwArticles = Array.from(mergedArticlesMap.values())
          .sort((a, b) => (b._ts || 0) - (a._ts || 0))
          .slice(0, 35);
        paintIfVisible();
        __nwAutoTranslatePendingContent();
      }
    };

    const pPreloadedNews = (async () => {
      try {
        const res = await fetch(`./news.json?_t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data?.articles) && data.articles.length > 0) {
          // Aceita apenas artigos com fonte ESPN (ignora GE, Rotowire e Underdog de news.json antigos).
          const rebuiltArt = data.articles
            .filter(a => a && a.headline && /espn/i.test(String(a.source || "")))
            .map(a => {
              const ts = __nwParsePubTs(a._ts || a.published);
              return {
                ...a,
                _ts: ts,
                published: ts ? new Date(ts).toISOString() : "",
                source: "ESPN",
                isNativePt: Boolean(a.isNativePt),
                isTweet: false,
                _cat: typeof __nwClassifyArticle === "function" ? __nwClassifyArticle(a) : "geral",
                _teams: typeof __nwExtractTeamsFromArticle === "function" ? __nwExtractTeamsFromArticle(a) : []
              };
            });
          if (rebuiltArt.length) pushAndSyncArticles(rebuiltArt);
        }
        if (Array.isArray(data?.injuries) && data.injuries.length > 0 && !__nwInjuriesList.length) {
          __nwInjuriesList = data.injuries;
          const mapForAnalyze = {};
          for (const it of data.injuries) {
            const k = normName(it?.name || "");
            if (k) mapForAnalyze[k] = { status: it.statusRaw || "Questionable", detail: it.detail || "", team: it.teamName || "" };
          }
          if (Object.keys(mapForAnalyze).length > 0 && (!__anInjuriesMap || !Object.keys(__anInjuriesMap).length)) {
            __anInjuriesMap = mapForAnalyze;
            __anInjuriesFetchedAt = Date.now();
            if ($("anInjStatusBadge")) $("anInjStatusBadge").textContent = "Lesões: " + Object.keys(mapForAnalyze).length + " ativos";
          }
          paintIfVisible();
        }
        const tsNw = __formatShortBrtTs(data?.updated_at);
        __markDataSync(data?.updated_at);
        if (tsNw && $("nwFeedSubKicker") && !__nwLastFetchTs) {
          $("nwFeedSubKicker").textContent = `ESPN • Notícias e Lesões • ${tsNw}`;
        }
      } catch (_) {}
    })();

    // RSS oficial da ESPN Brasil (fonte ESPN)
    const pBrRss = __nwFetchRssXml("/api/espn-br/espn/rss/nba/news", "https://www.espn.com.br/espn/rss/nba/news", 3800).then(nodes => {
      if (nodes.length) pushAndSyncArticles(__nwParseRssNodes(nodes, "ESPN"));
    }).catch(() => {});

    const pPtApi = __nwFetchJsonFast(
      "/api/espn/apis/site/v2/sports/basketball/nba/news?lang=pt&region=br&limit=25",
      "https://site.web.api.espn.com/apis/site/v2/sports/basketball/nba/news?lang=pt&region=br&limit=25",
      3800
    ).then(data => {
      const rawArts = Array.isArray(data?.articles) ? data.articles : [];
      const parsed = rawArts.filter(a => a && a.headline).map(a => {
        const imgs = Array.isArray(a.images) ? a.images : [];
        const bestImg = imgs.find(im => im?.url && (im.width || 0) >= 400)?.url || imgs[0]?.url || "";
        const webUrl = a?.links?.web?.href || a?.links?.mobile?.href || "";
        const headline = String(a.headline || "").trim();
        const description = String(a.description || "").trim();
        const pubRaw = a.published || a.lastModified || "";
        const pubTs = __nwParsePubTs(pubRaw);
        const nativePt = !__nwLooksEnglish(headline) && !__nwLooksEnglish(description);
        const item = {
          id: String(a.dataSourceIdentifier || a.id || headline),
          headline,
          description,
          published: pubTs ? new Date(pubTs).toISOString() : "",
          _ts: pubTs,
          _rawType: String(a.type || ""),
          image: bestImg,
          url: webUrl,
          source: "ESPN",
          isNativePt: nativePt,
          isTweet: false,
          categories: a.categories || []
        };
        item._cat = __nwClassifyArticle(item);
        item._teams = __nwExtractTeamsFromArticle(item);
        return item;
      });
      __nwSanitizeBatchTimestamps(parsed);
      if (parsed.length) pushAndSyncArticles(parsed);
    }).catch(() => {});

    const pInj = __nwFetchJsonFast(
      "/api/espn/apis/site/v2/sports/basketball/nba/injuries",
      "https://site.web.api.espn.com/apis/site/v2/sports/basketball/nba/injuries",
      4000
    ).then(data => {
      const teams = Array.isArray(data?.injuries) ? data.injuries : [];
      const parsedInj = [];
      const mapForAnalyze = {};
      for (const t of teams) {
        const teamName = String(t?.displayName || "");
        const teamAbbr = __resolveGameTeamAbbr(t?.team?.abbreviation || "", teamName);
        const list = Array.isArray(t?.injuries) ? t.injuries : [];
        for (const item of list) {
          const ath = item?.athlete || {};
          const name = String(ath.displayName || ath.fullName || "").trim();
          if (!name) continue;
          const stRaw = String(item?.status || item?.type?.description || "Questionable").trim();
          const stLow = stRaw.toLowerCase();
          const sev = stLow.includes("out") || stLow.includes("susp") ? "out" : (stLow.includes("day") ? "dd" : "q");
          const detail = String(item?.shortComment || item?.longComment || "").trim();
          parsedInj.push({
            athleteId: String(ath.id || ""),
            name,
            pos: String(ath?.position?.abbreviation || "").trim(),
            headshot: String(ath?.headshot?.href || ""),
            teamName,
            teamAbbr: teamAbbr || "NBA",
            statusRaw: stRaw,
            sev,
            detail
          });
          const k = normName(name);
          if (k) mapForAnalyze[k] = { status: stRaw, detail, team: teamName };
        }
      }
      if (parsedInj.length) {
        __nwInjuriesList = parsedInj;
        if (Object.keys(mapForAnalyze).length > 0) {
          __anInjuriesMap = mapForAnalyze;
          __anInjuriesFetchedAt = Date.now();
          if ($("anInjStatusBadge")) $("anInjStatusBadge").textContent = "Lesões: " + Object.keys(mapForAnalyze).length + " ativos";
        }
        paintIfVisible();
        __nwAutoTranslatePendingContent();
      }
    }).catch(() => {});

    try {
      await Promise.allSettled([pPreloadedNews, pBrRss, pPtApi, pInj]);
      __nwLastFetchTs = Date.now();
      if (__nwArticles.length || __nwInjuriesList.length) {
        __ssSmartCache.set(__NW_CACHE_KEY, {
          articles: __nwArticles.slice(0, 35),
          injuries: __nwInjuriesList.slice(0, 60)
        });
      }
      const nowStr = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });
      if ($("nwFeedSubKicker")) $("nwFeedSubKicker").textContent = `ESPN • Notícias e Lesões • ${nowStr}`;
    } finally {
      __nwLoading = false;
      if (refBtn) {
        refBtn.classList.remove("is-spinning");
        refBtn.classList.add("is-synced-ok");
        setTimeout(() => refBtn.classList.remove("is-synced-ok"), 1100);
      }
      __renderNewsFeed();
      __nwAutoTranslatePendingContent();
    }
  }

  function __setGamesSubtab(subKey = "games") {
    const key = subKey === "news" ? "news" : "games";
    const changed = key !== __gmActiveSubtab;
    __gmActiveSubtab = key;
    if ($("btnGmSubGames")) $("btnGmSubGames").classList.toggle("active", key === "games");
    if ($("btnGmSubNews")) $("btnGmSubNews").classList.toggle("active", key === "news");
    if ($("gmSubGames")) $("gmSubGames").classList.toggle("active", key === "games");
    if ($("gmSubNews")) $("gmSubNews").classList.toggle("active", key === "news");
    if (changed && typeof __ssAnimatePanelEnter === "function") {
      __ssAnimatePanelEnter(key === "news" ? $("gmSubNews") : $("gmSubGames"), key === "news" ? "right" : "left");
    }
    if (key === "news") {
      if (changed) window.__ssLastNewsStaggerSig = "";
      __loadNewsFeed(false);
    } else if (changed && typeof __ssApplyStagger === "function") {
      __ssApplyStagger($("gamesList"), ".sf-match-row", 240);
    }
  }

  if ($("gmMainSubtabs")) {
    $("gmMainSubtabs").querySelectorAll("button[data-gmsub]").forEach(btn => {
      btn.onclick = () => {
        if (typeof __tapHaptic === "function") __tapHaptic(6);
        __setGamesSubtab(btn.dataset.gmsub || "games");
      };
    });
  }
  if ($("nwCatFilters")) {
    $("nwCatFilters").querySelectorAll("button[data-nwcat]").forEach(btn => {
      btn.onclick = () => {
        if (typeof __tapHaptic === "function") __tapHaptic(5);
        __nwActiveCat = btn.dataset.nwcat || "all";
        $("nwCatFilters").querySelectorAll("button[data-nwcat]").forEach(b => b.classList.toggle("active", b === btn));
        __renderNewsFeed();
        __nwAutoTranslatePendingContent();
      };
    });
  }
  if ($("btnRefreshNews")) {
    $("btnRefreshNews").onclick = async () => {
      if (typeof __tapHaptic === "function") __tapHaptic(6);
      await __loadNewsFeed(true);
      showToast("Notícias da ESPN atualizadas!");
    };
  }
  if ($("btnCloseNewsReader")) {
    $("btnCloseNewsReader").onclick = () => __closeNewsReader();
  }
  if ($("newsReaderModal")) {
    $("newsReaderModal").addEventListener("click", (e) => {
      if (e.target === $("newsReaderModal")) __closeNewsReader();
    });
  }

  // ===== V38: SUB-ABAS INTERNAS DE BILHETES (MEUS BILHETES | ANALISAR PRINT) =====
  let __tkLastSubtab = "meus";
  function __setTicketsSubtab(subKey = "meus") {
    const key = subKey === "analyze" ? "analyze" : "meus";
    const changed = key !== __tkLastSubtab;
    __tkLastSubtab = key;
    if ($("btnTkSubMeus")) $("btnTkSubMeus").classList.toggle("active", key === "meus");
    if ($("btnTkSubAnalyze")) $("btnTkSubAnalyze").classList.toggle("active", key === "analyze");
    if ($("tkSubMeus")) $("tkSubMeus").classList.toggle("active", key === "meus");
    if ($("tab-analyze")) $("tab-analyze").classList.toggle("active", key === "analyze");
    if (changed && typeof __ssAnimatePanelEnter === "function") {
      __ssAnimatePanelEnter(key === "analyze" ? $("tab-analyze") : $("tkSubMeus"), key === "analyze" ? "right" : "left");
    }
    if (key === "analyze" && typeof __fetchAnalyzeInjuries === "function") {
      __fetchAnalyzeInjuries();
    }
  }
  if ($("tkMainSubtabs")) {
    $("tkMainSubtabs").querySelectorAll("button[data-tksub]").forEach(btn => {
      btn.onclick = () => {
        if (typeof __tapHaptic === "function") __tapHaptic(6);
        __setTicketsSubtab(btn.dataset.tksub || "meus");
      };
    });
  }

  if ($("brandLogoBtn")) {
    $("brandLogoBtn").onclick = () => {
      window.location.reload();
    };
    $("brandLogoBtn").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.location.reload();
      }
    });
  }

  $("btnRefreshAll").onclick = async () => {
    const btn = $("btnRefreshAll");
    if (btn) { btn.classList.remove("is-synced-ok"); btn.classList.add("is-spinning"); }
    showToast("Sincronizando...");
    try {
      const tasks = [];
      if ($("tab-games")?.classList.contains("active")) {
        if ($("gmSubNews")?.classList.contains("active") && typeof __loadNewsFeed === "function") {
          tasks.push(__loadNewsFeed(true));
        } else {
          tasks.push(syncEspnGames(true));
          if (typeof selectedMonthDayIso === "string" && selectedMonthDayIso && typeof __fetchSingleDayScoreboard === "function") {
            tasks.push(__fetchSingleDayScoreboard(selectedMonthDayIso));
          }
        }
      } else if ($("tab-player")?.classList.contains("active")) {
        if (currentPlayer && $("playerDetailsView")?.style.display !== "none") {
          tasks.push(fetchLivePlayerGamelog(currentPlayer));
        } else {
          tasks.push(syncEspnGames(true));
        }
      } else if ($("tab-teams")?.classList.contains("active")) {
        if (typeof __tmSelectedTeam !== "undefined" && __tmSelectedTeam && typeof __loadTeamData === "function") {
          tasks.push(__loadTeamData(__tmSelectedTeam, true));
        } else {
          tasks.push(syncEspnGames(true));
        }
      } else if ($("tab-trends")?.classList.contains("active")) {
        tasks.push(syncEspnGames(true));
        tasks.push(syncTrendsFromEspn(true));
      } else if ($("tab-tickets")?.classList.contains("active")) {
        tasks.push(syncEspnGames(true));
        tasks.push(updateLiveBoxScores(true));
      } else {
        tasks.push(syncEspnGames(true));
      }
      await Promise.allSettled(tasks);
      showToast("Atualizado!");
    } finally {
      if (btn) {
        btn.classList.remove("is-spinning");
        btn.classList.add("is-synced-ok");
        setTimeout(() => btn.classList.remove("is-synced-ok"), 1100);
      }
    }
  };

  // ===== FAST LOCAL + ON-DEMAND ESPN PLAYER SEARCH (v63) =====
  const searchQueryCache = new Map();
  const playerGamelogCache = new Map();

  function findCachedPlayerByIdOrName(id, name) {
    const idStr = String(id || "").trim();
    const nName = normName(name || "");
    const cName = nName.replace(/\s+/g, "");
    const nameMatches = (pName) => {
      if (!nName || !pName) return false;
      const pn = normName(pName);
      return pn === nName || (cName.length >= 4 && pn.replace(/\s+/g, "") === cName);
    };
    if (idStr && playerGamelogCache.has(idStr)) {
      const hit = playerGamelogCache.get(idStr);
      if (hit && Array.isArray(hit.games) && hit.games.length > 0) return hit;
    }
    if (nName && playerGamelogCache.size > 0) {
      for (const p of playerGamelogCache.values()) {
        if (p && nameMatches(p.name) && Array.isArray(p.games) && p.games.length > 0) {
          return p;
        }
      }
    }
    const pools = [
      ...(Array.isArray(trendsPool) ? trendsPool : []),
      ...Object.values(FALLBACK_PLAYERS || {})
    ];
    return pools.find(p =>
      (idStr && String(p.id || "").trim() === idStr) ||
      nameMatches(p?.name)
    ) || null;
  }

  let __searchReqSeq = 0;

  async function searchEspnPlayers(query) {
    const mySearchSeq = ++__searchReqSeq;
    const q = query.trim();
    const box = $("autocompleteList");
    if (q.length < 2) { box.classList.remove("open"); return; }

    const nq = normName(q);
    const seenLocal = new Set();
    const localPool = [
      ...(Array.isArray(trendsPool) ? trendsPool : []),
      ...Object.values(FALLBACK_PLAYERS || {})
    ];
    const localMatches = localPool
      .filter(p => {
        if (!p || !p.name) return false;
        const k = String(p.id || normName(p.name));
        if (seenLocal.has(k)) return false;
        const hit = normName(p.name).includes(nq) || (p.team || "").toLowerCase() === q.toLowerCase();
        if (hit) seenLocal.add(k);
        return hit;
      })
      .slice(0, 8)
      .map(p => ({
        id: String(p.id),
        name: p.name,
        team: p.team,
        pos: p.pos,
        status: p.status || "Active",
        headshot: p.headshot || "",
        games: Array.isArray(p.games) ? p.games : [],
        source: "local"
      }));

    renderAutocomplete(localMatches, true);

    const cachedRemote = searchQueryCache.get(nq);
    if (cachedRemote && (Date.now() - cachedRemote.ts) < 60000) {
      const seen = new Set();
      const mergedCached = [...cachedRemote.items, ...localMatches].filter(x => {
        const k = String(x.id || normName(x.name));
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      }).slice(0, 10);
      renderAutocomplete(mergedCached, false);
      return;
    }

    try {
      const url = `https://site.web.api.espn.com/apis/common/v3/search?query=${encodeURIComponent(q)}&limit=10&type=player&sport=basketball&league=nba`;
      const data = await fetchFreshJson(url);
      if (mySearchSeq !== __searchReqSeq) return;
      const items = data.items || [];
      const remoteMatches = items
        .filter(it => it.id && it.displayName)
        .map(it => {
          const poolHit = findCachedPlayerByIdOrName(it.id, it.displayName);
          return {
            id: String(it.id),
            name: it.displayName,
            team: it.teamRelationships?.[0]?.core?.abbreviation || it.subtitle || poolHit?.team || "NBA",
            pos: it.position || poolHit?.pos || "-",
            status: poolHit?.status || "Check",
            headshot: it.headshot?.href || poolHit?.headshot || "",
            games: poolHit?.games || [],
            source: "espn"
          };
        });

      searchQueryCache.set(nq, { ts: Date.now(), items: remoteMatches });

      const seen = new Set();
      const merged = [...remoteMatches, ...localMatches].filter(x => {
        const k = String(x.id || normName(x.name));
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      }).slice(0, 10);
      if (mySearchSeq !== __searchReqSeq) return;
      renderAutocomplete(merged, false);
    } catch (_) {
      if (mySearchSeq !== __searchReqSeq) return;
      renderAutocomplete(localMatches, false);
    }
  }

  function renderAutocomplete(list, loading) {
    const box = $("autocompleteList");
    if (!box) return;
    if (!list.length && !loading) {
      box.innerHTML = `<div class="ac-item ac-empty">${__ssState({
        icon: "search",
        title: "Nenhum jogador encontrado",
        text: "Tente buscar pelo sobrenome em inglês.",
        compact: true
      })}</div>`;
      box.classList.add("open");
      return;
    }
    if (!list.length && loading) {
      box.innerHTML = `<div class="ac-item"><span class="ac-meta">Buscando atleta...</span></div>`;
      box.classList.add("open");
      return;
    }
    box.innerHTML = list.map(m => {
      const pic = typeof getPlayerHeadshotUrl === "function" ? getPlayerHeadshotUrl(m.id, m.headshot) : (m.headshot || "");
      const ini = __safeInitials(m.name);
      return `
      <div class="ac-item" data-id="${__escHtml(m.id)}">
        <div class="ac-left">
          <div class="ac-avatar">
            ${pic ? `<img src="${__escHtml(pic)}" alt="${ini}" onerror="this.remove();this.parentElement.textContent='${ini}';"  loading="lazy" decoding="async" />` : ini}
          </div>
          <div>
            <div class="ac-name">${__escHtml(m.name)}</div>
            <div class="ac-meta">${__escHtml(m.team || "NBA")} ${m.pos && m.pos !== '-' ? '• ' + __escHtml(m.pos) : ''}</div>
          </div>
        </div>
        <span class="badge ${m.source === 'espn' ? 'badge-blue' : 'badge-green'}">${m.source === 'espn' ? 'NBA' : 'RÁPIDO'}</span>
      </div>
    `;
    }).join("");
    box.classList.add("open");
    box.querySelectorAll(".ac-item[data-id]").forEach(el => {
      el.onclick = () => {
        const found = list.find(x => String(x.id) === String(el.dataset.id));
        if (found) selectPlayer(found, { scrollToChart: true });
      };
    });
  }

  function __syncPlayerTabUiState() {
    const hasDetails = Boolean($("playerDetailsView") && $("playerDetailsView").style.display !== "none");
    const hasQuery = Boolean(($("playerSearch")?.value || "").trim());
    if ($("clearSearch")) $("clearSearch").classList.toggle("show", hasQuery || hasDetails);
    if ($("btnPlayerBackHome")) $("btnPlayerBackHome").classList.toggle("show", hasDetails);
  }

  function __goPlayerDiscoveryHome() {
    clearTimeout(searchDebounce);
    if ($("playerSearch")) $("playerSearch").value = "";
    if ($("autocompleteList")) $("autocompleteList").classList.remove("open");
    if ($("playerDetailsView")) $("playerDetailsView").style.display = "none";
    if ($("playerEmptyLogoBox")) $("playerEmptyLogoBox").style.display = "flex";
    __syncPlayerTabUiState();
    renderQuickChips();
  }

  if ($("playerSearch")) {
    $("playerSearch").addEventListener("input", e => {
      clearTimeout(searchDebounce);
      const val = e.target.value;
      __syncPlayerTabUiState();
      if (val.trim().length < 2) {
        if ($("autocompleteList")) $("autocompleteList").classList.remove("open");
        return;
      }
      searchDebounce = setTimeout(() => searchEspnPlayers(val), 140);
    });
  }

  if ($("clearSearch")) {
    $("clearSearch").onclick = () => __goPlayerDiscoveryHome();
  }
  if ($("btnPlayerBackHome")) {
    $("btnPlayerBackHome").onclick = () => {
      if (typeof __tapHaptic === "function") __tapHaptic(6);
      __goPlayerDiscoveryHome();
    };
  }

  // ===== V43: DESTAQUES DA RODADA NA HOME DA ABA JOGADOR =====
  function renderQuickChips() {
    const box = $("plQuickDiscoverBox");
    if (!box) return;
    const pool = (Array.isArray(trendsPool) && trendsPool.length > 0)
      ? trendsPool
      : Object.values(FALLBACK_PLAYERS || {});
    if (!pool.length) {
      box.style.display = "none";
      return;
    }

    const { set: slateSet } = typeof getSlateTeamAbbrs === "function" ? getSlateTeamAbbrs(true) : { set: new Set() };
    const scored = [];
    const seenIds = new Set();
    for (const p of pool) {
      if (!p || !p.name || !Array.isArray(p.games) || p.games.length < 3) continue;
      const key = String(p.id || normName(p.name));
      if (seenIds.has(key)) continue;
      seenIds.add(key);
      const pAbbr = __resolveGameTeamAbbr(p.team, p.team);
      const inSlate = slateSet.size > 0 && slateSet.has(pAbbr);
      const sl = p.games.slice(0, 10);
      const avgPts = sl.reduce((s, g) => s + (Number(g.pts) || 0), 0) / sl.length;
      const avgMin = sl.reduce((s, g) => s + (Number(g.min) || 0), 0) / sl.length;
      if (avgMin < 20 && avgPts < 12) continue;
      scored.push({ p, pAbbr, inSlate, avgPts });
    }

    scored.sort((a, b) => (Number(b.inSlate) - Number(a.inSlate)) || (b.avgPts - a.avgPts));
    const picks = scored.slice(0, 8);
    if (!picks.length) {
      box.style.display = "none";
      return;
    }

    const hasSlateMatches = picks.some(x => x.inSlate);
    box.style.display = "flex";
    box.innerHTML = `
      <div class="pl-discover-hdr">
        <span class="pl-discover-title">${hasSlateMatches ? "Destaques de Hoje" : "Jogadores em Destaque"}</span>
        <span class="pl-discover-sub">Média L10</span>
      </div>
      <div class="pl-discover-grid">
        ${picks.map((item, idx) => {
          const pl = item.p;
          const pic = getPlayerHeadshotUrl(pl.id, pl.headshot);
          const ini = __safeInitials(pl.name);
          const rgb = typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(item.pAbbr) : "16, 185, 129";
          return `
            <button type="button" class="pl-disc-card" style="--disc-rgb:${rgb};" data-pl-disc="${idx}">
              <span class="pl-disc-av">${pic ? `<img src="${__escHtml(pic)}" alt="${ini}" loading="lazy" onerror="this.remove();this.parentElement.textContent='${ini}';" />` : ini}</span>
              <span class="pl-disc-info">
                <div class="pl-disc-name">${__escHtml(pl.name)}</div>
                <div class="pl-disc-meta"><span>${__escHtml(item.pAbbr || pl.team || "NBA")}</span><span>•</span><span class="pl-disc-pts">${item.avgPts.toFixed(1)} PTS</span></div>
              </span>
            </button>
          `;
        }).join("")}
      </div>
    `;

    box.querySelectorAll("button[data-pl-disc]").forEach(btn => {
      btn.onclick = () => {
        const picked = picks[Number(btn.dataset.plDisc)]?.p;
        if (picked) {
          if (typeof __tapHaptic === "function") __tapHaptic(6);
          selectPlayer({ id: picked.id, name: picked.name, team: picked.team, pos: picked.pos, headshot: picked.headshot }, { scrollToChart: true });
        }
      };
    });
  }

  // ===== PLAYER PROFILE & STATSHUB ENGINE =====
  // Sub-tabs switching (Gráficos | Tabela | Confronto)
  const __SH_SUBTAB_ORDER = ["sh-charts", "sh-table", "sh-matchup"];
  let __shLastSubtab = "sh-charts";
  function __activatePlayerSubtab(targetSh, opts = {}) {
    const target = __SH_SUBTAB_ORDER.includes(targetSh) ? targetSh : "sh-charts";
    const prevIdx = __SH_SUBTAB_ORDER.indexOf(__shLastSubtab);
    const nextIdx = __SH_SUBTAB_ORDER.indexOf(target);
    const dir = (prevIdx !== -1 && nextIdx !== -1 && prevIdx !== nextIdx)
      ? (nextIdx > prevIdx ? "right" : "left")
      : "fade";
    const sub = $("shSubtabs");
    if (sub) {
      sub.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.sh === target));
    }
    document.querySelectorAll("#tab-player .sh-panel, #tmPlayerMount .sh-panel").forEach(p => {
      p.classList.toggle("active", p.id === target);
    });
    const shEl = $(target);
    if (shEl && target !== __shLastSubtab && opts.animate !== false) {
      __ssAnimatePanelEnter(shEl, dir);
    }
    __shLastSubtab = target;
    if ($("playerDetailsView")) {
      $("playerDetailsView").classList.toggle("is-chart-subtab", target === "sh-charts");
    }
  }
  $("shSubtabs").querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      __activatePlayerSubtab(btn.dataset.sh || "sh-charts");
    };
  });

  $("shWindowSelect").onchange = e => { chartWindow = parseInt(e.target.value, 10) || 6; renderSimAndTable(); };
  $("shVenueSelect").onchange = e => { venueFilter = e.target.value; renderPlayer(); };
  $("shOppSelect").onchange = e => { oppFilter = e.target.value; renderSimAndTable(); };
  $("shToggleMinBtn").onclick = () => {
    showChartMinutes = !showChartMinutes;
    $("shToggleMinBtn").classList.toggle("active", showChartMinutes);
    $("shToggleMinBtn").innerHTML = showChartMinutes ? `${ICO.clock} Minutos: ON` : `${ICO.clock} Minutos: OFF`;
    renderSimAndTable();
  };

  function getFilteredBaseGames() {
    let list = currentPlayer.games || [];
    if (venueFilter === "home") list = list.filter(g => g.isHome === true || (g.opp || "").startsWith("vs"));
    if (venueFilter === "away") list = list.filter(g => g.isHome === false || (g.opp || "").startsWith("@"));
    if (oppFilter !== "all") {
      list = list.filter(g => (g.opp || "").toUpperCase().includes(oppFilter.toUpperCase()));
    }
    return list;
  }

  function getFilteredPlayerGames() {
    return getFilteredBaseGames().slice(0, chartWindow);
  }

  function populateOppDropdown() {
    const sel = $("shOppSelect");
    const opps = new Set();
    (currentPlayer.games || []).forEach(g => {
      const m = (g.opp || "").match(/([A-Z]{2,4})$/i);
      if (m) opps.add(m[1].toUpperCase());
    });
    const prev = oppFilter;
    sel.innerHTML = `<option value="all">Todos Adversários</option>` +
      Array.from(opps).sort().map(o => `<option value="${o}" ${prev === o ? 'selected' : ''}>vs ${o}</option>`).join("");
    if (prev !== "all" && !opps.has(prev)) oppFilter = "all";
  }

  // ===== V25: HELPERS DO PLACAR LUXO BROADCAST (RELÓGIO, BOLINHAS ÂMBAR, SPREAD) =====
  function __formatBroadcastClock(clockText, state, toState, fallbackPre = "") {
    if (state === "pre") return fallbackPre || "Pré-jogo";
    if (state === "post") return "Encerrado";
    const txt = String(clockText || "").trim();
    if (/half/i.test(txt)) return "Intervalo";
    if (/end of 1st/i.test(txt)) return "Fim Q1";
    if (/end of 2nd/i.test(txt)) return "Intervalo";
    if (/end of 3rd/i.test(txt)) return "Fim Q3";
    if (/end of 4th/i.test(txt)) return "Fim Q4";
    const mQ = txt.match(/(\d+:\d+|\d+\.\d+)\s*-\s*(\d)(?:st|nd|rd|th)/i);
    if (mQ) return `Q${mQ[2]} ${mQ[1]}`;
    const mOt = txt.match(/(\d+:\d+|\d+\.\d+)\s*-\s*(\d*)\s*OT/i);
    if (mOt) return `OT${mOt[2] || "1"} ${mOt[1]}`;
    if (toState?.period && toState?.clock) {
      const pLbl = toState.period <= 4 ? `Q${toState.period}` : `OT${toState.period - 4}`;
      return `${pLbl} ${toState.clock}`;
    }
    return txt || "LIVE";
  }

  // Cache de spread ao vivo da The Odds API (quando usuário possui chave salva)
  const __liveGameSpreadCache = new Map(); // eventId -> { ts, label }
  const __liveGameSpreadInFlight = new Set();

  async function __syncLiveGameSpreadFromOddsApi(gameObj) {
    if (!gameObj || !gameObj.eventId) return;
    if (typeof __getOddsApiKey !== "function" || !__getOddsApiKey()) return;
    const evId = String(gameObj.eventId);
    const cached = __liveGameSpreadCache.get(evId);
    if (cached && (Date.now() - cached.ts) < 25000) return;
    if (__liveGameSpreadInFlight.has(evId)) return;
    __liveGameSpreadInFlight.add(evId);
    try {
      const apiKey = __getOddsApiKey();
      await __ensureOddsEventsLoaded(false);
      const oddsEv = __findOddsEventForTeam(gameObj.homeAbbr || gameObj.home) || __findOddsEventForTeam(gameObj.awayAbbr || gameObj.away);
      if (!oddsEv || !oddsEv.id) return;
      const url = `https://api.the-odds-api.com/v4/sports/basketball_nba/events/${encodeURIComponent(oddsEv.id)}/odds?regions=us,eu&markets=spreads&oddsFormat=decimal&apiKey=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const bks = Array.isArray(data?.bookmakers) ? data.bookmakers : [];
      const pref = typeof __getPreferredOddsBook === "function" ? __getPreferredOddsBook() : "best";
      const bk = (pref && pref !== "best" ? bks.find(b => b.key === pref) : null) || bks[0];
      const mkt = bk?.markets?.find(m => m.key === "spreads");
      const outs = Array.isArray(mkt?.outcomes) ? mkt.outcomes : [];
      const fav = outs.find(o => Number(o.point) < 0) || outs[0];
      if (fav && Number.isFinite(Number(fav.point))) {
        const pt = Number(fav.point);
        const tm = getTeamByAbbr(fav.name) || (typeof findTeamInText === "function" ? findTeamInText(fav.name) : null);
        const nick = tm ? (tm.name.split(" ").slice(-1)[0] || fav.name) : String(fav.name || "").split(" ").slice(-1)[0];
        const lbl = pt === 0 ? "Linha Par (PK)" : `${nick} ${pt > 0 ? "+" : ""}${pt.toFixed(1)}`;
        __liveGameSpreadCache.set(evId, { ts: Date.now(), label: lbl });
        if (activeMatchGame && String(activeMatchGame.eventId) === evId && $("matchDetailModal")?.classList.contains("open")) {
          renderMatchModalContent();
        }
      }
    } catch (_) {
    } finally {
      __liveGameSpreadInFlight.delete(evId);
    }
  }

  function __computeRemainingGameSeconds(state, headerComp, clockText, toState) {
    if (state !== "in") return 0;
    const rawClk = String(clockText || headerComp?.status?.type?.shortDetail || "").trim();
    const stName = String(headerComp?.status?.type?.name || "").toLowerCase();
    if (stName.includes("halftime") || /half/i.test(rawClk) || /end of 2nd/i.test(rawClk)) return 1440;
    if (/end of 1st/i.test(rawClk)) return 2160;
    if (/end of 3rd/i.test(rawClk)) return 720;
    if (/end of 4th/i.test(rawClk)) return 0;

    const period = Number(headerComp?.status?.period || toState?.period || 1);
    const dispClk = headerComp?.status?.displayClock || toState?.clock || "";
    let clkSec = typeof __parseClockToSeconds === "function" ? __parseClockToSeconds(dispClk) : 360;
    if (!dispClk) {
      const m = rawClk.match(/(\d+:\d+|\d+\.\d+)/);
      if (m && typeof __parseClockToSeconds === "function") clkSec = __parseClockToSeconds(m[1]);
    }
    if (period <= 4) {
      return Math.max(0, (4 - period) * 720 + Math.min(720, Math.max(0, clkSec)));
    }
    return Math.min(300, Math.max(0, clkSec));
  }

  function __formatSpreadPillLabel(rawSpread, sumObj, gameObj, liveCtx = null) {
    const pick0 = Array.isArray(sumObj?.pickcenter) && sumObj.pickcenter.length ? sumObj.pickcenter[0] : null;
    const spRaw = String(pick0?.details || rawSpread || gameObj?.spread || "").trim();

    const awayAbbr = String(gameObj?.awayAbbr || "").toUpperCase();
    const homeAbbr = String(gameObj?.homeAbbr || "").toUpperCase();
    const awayTm = getTeamByAbbr(awayAbbr) || null;
    const homeTm = getTeamByAbbr(homeAbbr) || null;
    const awayNick = (awayTm?.name || gameObj?.away || awayAbbr || "Fora").split(" ").slice(-1)[0];
    const homeNick = (homeTm?.name || gameObj?.home || homeAbbr || "Casa").split(" ").slice(-1)[0];

    const state = liveCtx?.state || sumObj?.header?.competitions?.[0]?.status?.type?.state || gameObj?.gameState || "pre";
    const awayNum = parseInt(liveCtx?.awayPts, 10);
    const homeNum = parseInt(liveCtx?.homePts, 10);
    const hasScores = !Number.isNaN(awayNum) && !Number.isNaN(homeNum);

    // Extrai margem pré-jogo esperada para o visitante (positivo = visitante favorito)
    let preAwayMargin = 0;
    const spMatch = spRaw.match(/^([A-Z]{2,4})\s+([+-]?\d+(?:\.\d+)?)$/i);
    if (spMatch) {
      const code = spMatch[1].toUpperCase();
      const val = parseFloat(spMatch[2]);
      if (Number.isFinite(val)) {
        if (__sameTeamCode(code, awayAbbr)) preAwayMargin = -val;
        else if (__sameTeamCode(code, homeAbbr)) preAwayMargin = val;
      }
    } else if (pick0 && Number.isFinite(Number(pick0.spread))) {
      preAwayMargin = Number(pick0.spread);
    }

    // 1. Jogo AO VIVO: atualiza spread em tempo real (Odds API live -> campo live -> modelo dinâmico placar+relógio)
    if (state === "in" && hasScores) {
      if (gameObj?.eventId && typeof __getOddsApiKey === "function" && __getOddsApiKey()) {
        const cachedLive = __liveGameSpreadCache.get(String(gameObj.eventId));
        if (cachedLive && (Date.now() - cachedLive.ts) < 60000 && cachedLive.label) {
          return cachedLive.label;
        }
        __syncLiveGameSpreadFromOddsApi(gameObj);
      }

      const liveHomeLineRaw = pick0?.pointSpread?.home?.live?.line ?? pick0?.current?.pointSpread?.alternateDisplayValue;
      if (liveHomeLineRaw !== undefined && liveHomeLineRaw !== null) {
        const lv = parseFloat(String(liveHomeLineRaw));
        if (Number.isFinite(lv) && Math.abs(lv - (-preAwayMargin)) >= 1.0) {
          if (lv === 0) return "Linha Par (PK)";
          return lv < 0 ? `${homeNick} ${lv.toFixed(1)}` : `${awayNick} -${lv.toFixed(1)}`;
        }
      }

      const headerComp = sumObj?.header?.competitions?.[0] || null;
      const remSec = __computeRemainingGameSeconds(state, headerComp, liveCtx?.clockText, liveCtx?.toState);
      const frac = Math.max(0, Math.min(1, remSec / 2880));
      const scoreDiffAway = awayNum - homeNum;
      let projAway = scoreDiffAway + preAwayMargin * Math.pow(frac, 0.9);

      // Leve regressão de blowout (quando diferença >= 16 pts no 4Q e times poupam titulares)
      if (Math.abs(scoreDiffAway) >= 16 && remSec <= 600 && remSec > 30) {
        projAway -= Math.sign(scoreDiffAway) * Math.min(1.2, (Math.abs(scoreDiffAway) - 15) * 0.12);
      }

      const absProj = Math.abs(projAway);
      if (absProj < 0.35) {
        return "Linha Par (PK)";
      }
      const liveHalf = Math.floor(absProj) + 0.5;
      const favNick = projAway > 0 ? awayNick : homeNick;
      return `${favNick} -${liveHalf.toFixed(1)}`;
    }

    // 2. Jogo ENCERRADO: mostra a diferença final real limpa
    if (state === "post" && hasScores) {
      const diff = awayNum - homeNum;
      if (diff === 0) return "Final";
      return diff > 0 ? `${awayNick} +${diff}` : `${homeNick} +${Math.abs(diff)}`;
    }

    // 3. PRÉ-JOGO: exibe o spread oficial pré-jogo
    if (spRaw && spRaw !== "N/D" && spRaw.toUpperCase() !== "EVEN") {
      if (spMatch) {
        const tm = getTeamByAbbr(spMatch[1]);
        const nick = tm ? (tm.name.split(" ").slice(-1)[0] || spMatch[1]) : spMatch[1];
        return `${nick} ${spMatch[2]}`;
      }
      return spRaw;
    }
    if (spRaw.toUpperCase() === "EVEN") return "Linha Par (PK)";
    const ouVal = pick0?.overUnder ?? gameObj?.ou;
    if (ouVal && String(ouVal) !== "N/D") return `Total O/U ${ouVal}`;
    return "";
  }

  function __buildLuxTimeoutDotsHtml(toState) {
    if (!toState || toState.state === "pre") return "";
    const buildGroup = (tm, sideKey) => {
      const isAct = toState.pauseInfo?.teamSide === sideKey;
      const dots = [];
      for (let i = 0; i < tm.totalSlots; i++) {
        if (i < tm.remaining) {
          dots.push(`<span class="md-lux-dot is-left"></span>`);
        } else if (i < tm.remaining + tm.cappedSlots) {
          dots.push(`<span class="md-lux-dot is-capped"></span>`);
        } else {
          dots.push(`<span class="md-lux-dot is-used"></span>`);
        }
      }
      return `<span class="md-lux-dot-group ${isAct ? 'is-active-to' : ''}">${dots.join("")}</span>`;
    };
    const tipText = `Tempos • ${toState.away.abbr}: ${toState.away.used} us., ${toState.away.remaining} rest. | ${toState.home.abbr}: ${toState.home.used} us., ${toState.home.remaining} rest.`;
    return `
      <button type="button" class="md-lux-dots-btn" data-to-toast="${tipText.replace(/"/g, '&quot;')}" title="${tipText.replace(/"/g, '&quot;')}">
        <span class="md-lux-dots-row">
          ${buildGroup(toState.away, "away")}
          ${buildGroup(toState.home, "home")}
        </span>
      </button>
    `;
  }


  // ===== V21: DETECTOR DE PAUSA (PEDIDO DE TEMPO) + CONTADOR NBA (USADOS / RESTANTES) =====
  const __liveTimeoutStateCache = new Map(); // eventId -> { ts, state }
  const __liveTimeoutFetchInFlight = new Set();

  function __parseClockToSeconds(clockVal) {
    const s = String(clockVal || "").trim();
    if (!s) return 720;
    if (s.includes(":")) {
      const [m, sec] = s.split(":");
      const mn = parseInt(m, 10) || 0;
      const sc = parseFloat(sec) || 0;
      return mn * 60 + sc;
    }
    const f = parseFloat(s);
    return Number.isFinite(f) ? f : 720;
  }

  function __extractLiveTimeoutState(sum, gameObj = null) {
    if (!sum || typeof sum !== "object") return null;
    const comp = sum?.header?.competitions?.[0] || {};
    const comps = Array.isArray(comp.competitors) ? comp.competitors : [];
    const awayC = comps.find(c => c.homeAway === "away") || comps[0] || {};
    const homeC = comps.find(c => c.homeAway === "home") || comps[1] || {};

    const stObj = comp.status || {};
    const stState = stObj?.type?.state || gameObj?.gameState || "pre";
    const stName = String(stObj?.type?.name || "").toLowerCase();
    const stDesc = String(stObj?.type?.description || "").toLowerCase();
    const shortDetail = String(stObj?.type?.shortDetail || stObj?.type?.detail || gameObj?.clockLabel || "").trim();
    const shortLow = shortDetail.toLowerCase();

    const awayId = String(awayC?.team?.id || awayC?.id || gameObj?.awayId || "");
    const homeId = String(homeC?.team?.id || homeC?.id || gameObj?.homeId || "");
    const awayAbbr = String(awayC?.team?.abbreviation || gameObj?.awayAbbr || "FORA").toUpperCase();
    const homeAbbr = String(homeC?.team?.abbreviation || gameObj?.homeAbbr || "CASA").toUpperCase();
    const awayName = awayC?.team?.shortDisplayName || awayC?.team?.displayName || gameObj?.away || awayAbbr;
    const homeName = homeC?.team?.shortDisplayName || homeC?.team?.displayName || gameObj?.home || homeAbbr;
    const awayLogo = awayC?.team?.logos?.[0]?.href || awayC?.team?.logo || gameObj?.awayLogo || getTeamLogoUrl(awayAbbr);
    const homeLogo = homeC?.team?.logos?.[0]?.href || homeC?.team?.logo || gameObj?.homeLogo || getTeamLogoUrl(homeAbbr);

    const plays = Array.isArray(sum.plays) ? sum.plays : [];
    const lastPlay = plays.length ? plays[plays.length - 1] : null;
    const curPeriod = Number(stObj?.period || lastPlay?.period?.number || 1);
    const curClockStr = stObj?.displayClock || lastPlay?.clock?.displayValue || "";
    const curClockSec = __parseClockToSeconds(curClockStr);

    const resolveSide = (pl) => {
      const pTid = String(pl?.team?.id || "");
      if (pTid && awayId && pTid === awayId) return "away";
      if (pTid && homeId && pTid === homeId) return "home";
      const txt = normName(pl?.text || "");
      const awayTokens = [normName(awayName), normName(awayC?.team?.displayName || ""), normName(awayAbbr)].filter(x => x.length >= 2);
      const homeTokens = [normName(homeName), normName(homeC?.team?.displayName || ""), normName(homeAbbr)].filter(x => x.length >= 2);
      if (awayTokens.some(t => txt.includes(t))) return "away";
      if (homeTokens.some(t => txt.includes(t))) return "home";
      return null;
    };

    const isOfficialTvTimeout = (pl) => {
      const typ = String(pl?.type?.text || "").toLowerCase();
      const txt = String(pl?.text || "").toLowerCase();
      const combined = `${typ} ${txt}`;
      return /\bofficial\s+timeout\b|\btv\s+timeout\b|\bmedia\s+timeout\b|\bmandatory\s+timeout\b/.test(combined);
    };

    const isAnyTimeoutPlay = (pl) => {
      const typ = String(pl?.type?.text || "").toLowerCase();
      const txt = String(pl?.text || "").toLowerCase();
      return typ.includes("timeout") || /\btimeout\b/.test(txt);
    };

    const isSubOrAdminPlay = (pl) => {
      const typ = String(pl?.type?.text || "").toLowerCase();
      const txt = String(pl?.text || "").toLowerCase();
      return typ.includes("substitution") || txt.includes("enters the game for");
    };

    const isReviewOrChallengePlay = (pl) => {
      const typ = String(pl?.type?.text || "").toLowerCase();
      const txt = String(pl?.text || "").toLowerCase();
      const combined = `${typ} ${txt}`;
      return combined.includes("coach's challenge") || combined.includes("instant replay") || combined.includes("official review") || combined.includes("replay review");
    };

    // Contabiliza todos os pedidos de tempo na partida (separados por período e janela dos 3min finais do 4Q)
    const buckets = {
      away: { beforeQ4: 0, q4Early: 0, q4Last3: 0, curOt: 0, total: 0 },
      home: { beforeQ4: 0, q4Early: 0, q4Last3: 0, curOt: 0, total: 0 }
    };
    const log = [];
    let tvCount = 0;

    for (const pl of plays) {
      if (!isAnyTimeoutPlay(pl)) continue;
      const pNum = Number(pl?.period?.number || 1);
      const clk = String(pl?.clock?.displayValue || "");
      const clkSec = __parseClockToSeconds(clk);
      const pLbl = pNum <= 4 ? `Q${pNum}` : `OT${pNum - 4}`;
      const isTv = isOfficialTvTimeout(pl);
      const side = isTv ? null : resolveSide(pl);

      if (isTv || !side) {
        tvCount++;
        log.push({
          side: "tv",
          teamAbbr: "TV",
          teamName: "Tempo Oficial (TV)",
          period: pNum,
          periodLbl: pLbl,
          clock: clk,
          text: pl?.text || "Tempo Oficial",
          isTv: true
        });
        continue;
      }

      const b = buckets[side];
      b.total++;
      if (pNum <= 3) {
        b.beforeQ4++;
      } else if (pNum === 4) {
        if (clkSec <= 180) b.q4Last3++;
        else b.q4Early++;
      } else if (pNum === curPeriod) {
        b.curOt++;
      }

      log.push({
        side,
        teamAbbr: side === "away" ? awayAbbr : homeAbbr,
        teamName: side === "away" ? awayName : homeName,
        period: pNum,
        periodLbl: pLbl,
        clock: clk,
        text: pl?.text || `Pedido de tempo (${side === "away" ? awayAbbr : homeAbbr})`,
        isTv: false
      });
    }

    // Aplica regras oficiais da NBA para calcular quantos tempos RESTAM
    const calcTeamTimeouts = (side, compObj) => {
      const b = buckets[side];
      const apiRemRaw = compObj?.timeoutsRemaining ?? compObj?.timeouts;
      const apiRem = (apiRemRaw !== undefined && apiRemRaw !== null && Number.isFinite(Number(apiRemRaw)))
        ? Math.max(0, Number(apiRemRaw))
        : null;

      let totalSlots = 7;
      let remaining = 7;
      let cappedSlots = 0;
      let usedInPeriod = b.total;

      if (curPeriod <= 3) {
        totalSlots = 7;
        remaining = Math.max(0, 7 - b.beforeQ4);
        usedInPeriod = b.beforeQ4;
      } else if (curPeriod === 4) {
        totalSlots = 7;
        const remEnterQ4 = Math.min(4, Math.max(0, 7 - b.beforeQ4));
        const remBeforeLast3 = Math.max(0, remEnterQ4 - b.q4Early);
        if (curClockSec <= 180) {
          remaining = Math.max(0, Math.min(2, remBeforeLast3) - b.q4Last3);
        } else {
          remaining = remBeforeLast3;
        }
        usedInPeriod = b.beforeQ4 + b.q4Early + b.q4Last3;
        cappedSlots = Math.max(0, totalSlots - usedInPeriod - remaining);
      } else {
        // Prorrogação (OT): 2 tempos por equipe em cada período extra
        totalSlots = 2;
        usedInPeriod = b.curOt;
        remaining = Math.max(0, 2 - b.curOt);
      }

      if (apiRem !== null) {
        remaining = Math.min(totalSlots, apiRem);
        cappedSlots = Math.max(0, totalSlots - usedInPeriod - remaining);
      }

      return {
        abbr: side === "away" ? awayAbbr : homeAbbr,
        name: side === "away" ? awayName : homeName,
        logo: side === "away" ? awayLogo : homeLogo,
        used: b.total,
        usedInPhase: usedInPeriod,
        remaining,
        totalSlots,
        cappedSlots,
        isOt: curPeriod >= 5
      };
    };

    const awayTO = calcTeamTimeouts("away", awayC);
    const homeTO = calcTeamTimeouts("home", homeC);

    // Detecta se o jogo está EM PAUSA neste momento (apenas enquanto status === "in")
    let pauseInfo = null;
    if (stState === "in") {
      if (stName.includes("halftime") || shortLow.includes("half")) {
        pauseInfo = {
          kind: "break",
          badge: "INTERVALO",
          title: "JOGO EM PAUSA • INTERVALO (HALFTIME)",
          sub: "Retorna para o 3º quarto em breve",
          teamSide: null
        };
      } else if (stName.includes("end_period") || /^end of\b/i.test(shortDetail)) {
        const qEndLabel = /1st/i.test(shortDetail) ? "Fim do 1º Quarto"
          : /2nd/i.test(shortDetail) ? "Intervalo"
          : /3rd/i.test(shortDetail) ? "Fim do 3º Quarto"
          : /4th/i.test(shortDetail) ? "Fim do 4º Quarto"
          : shortDetail;
        pauseInfo = {
          kind: "break",
          badge: "PAUSA QUARTO",
          title: `JOGO EM PAUSA • ${qEndLabel.toUpperCase()}`,
          sub: "Intervalo oficial entre períodos",
          teamSide: null
        };
      } else if (stName.includes("delay") || stDesc.includes("delay")) {
        pauseInfo = {
          kind: "break",
          badge: "PARALISADO",
          title: "JOGO PARALISADO",
          sub: shortDetail || "Aguardando reinício oficial",
          teamSide: null
        };
      } else if (shortLow.includes("timeout") || stDesc.includes("timeout")) {
        pauseInfo = {
          kind: "timeout",
          badge: "TEMPO",
          title: "JOGO EM PAUSA • PEDIDO DE TEMPO",
          sub: shortDetail,
          teamSide: null
        };
      } else if (plays.length > 0) {
        // Verifica os últimos lances ignorando substituições no mesmo segundo do relógio
        const tailP = Number(lastPlay?.period?.number || curPeriod);
        const tailClk = String(lastPlay?.clock?.displayValue || curClockStr);
        let foundTimeout = null;
        let foundReview = null;

        for (let i = plays.length - 1; i >= Math.max(0, plays.length - 10); i--) {
          const pl = plays[i];
          const pN = Number(pl?.period?.number || 0);
          const pC = String(pl?.clock?.displayValue || "");
          if (pN !== tailP || (tailClk && pC && pC !== tailClk)) break;

          if (isAnyTimeoutPlay(pl)) {
            foundTimeout = pl;
            break;
          }
          if (isReviewOrChallengePlay(pl)) {
            foundReview = pl;
            break;
          }
          if (isSubOrAdminPlay(pl)) {
            continue;
          }
          // Se houve um lance ativo de bola em jogo (arremesso, rebote, falta, turnover) DEPOIS do tempo, o jogo já retomou
          break;
        }

        if (foundTimeout) {
          const isTv = isOfficialTvTimeout(foundTimeout);
          const side = isTv ? null : resolveSide(foundTimeout);
          const pLbl = tailP <= 4 ? `Q${tailP}` : `OT${tailP - 4}`;
          if (isTv || !side) {
            pauseInfo = {
              kind: "timeout",
              badge: "TEMPO TV",
              title: "JOGO EM PAUSA • TEMPO OFICIAL (TV)",
              sub: `${pLbl} ${tailClk} • Parada técnica da transmissão`,
              teamSide: null
            };
          } else {
            const tmInfo = side === "away" ? awayTO : homeTO;
            pauseInfo = {
              kind: "timeout",
              badge: "TEMPO",
              title: `PEDIDO DE TEMPO • ${tmInfo.name.toUpperCase()}`,
              sub: `${pLbl} ${tailClk} • Usados: ${tmInfo.used} • Restam: ${tmInfo.remaining}`,
              teamSide: side
            };
          }
        } else if (foundReview) {
          const pLbl = tailP <= 4 ? `Q${tailP}` : `OT${tailP - 4}`;
          pauseInfo = {
            kind: "review",
            badge: "REVISÃO",
            title: "JOGO EM PAUSA • REVISÃO / CHALLENGE",
            sub: `${pLbl} ${tailClk} • Arbitragem revisando lance`,
            teamSide: null
          };
        }
      }
    }

    let ruleTag = "7 tempos / time";
    if (curPeriod >= 5) ruleTag = `OT${curPeriod - 4}: 2 tempos / time`;
    else if (curPeriod === 4 && curClockSec <= 180) ruleTag = "Últ. 3 min: máx. 2 rest.";
    else if (curPeriod === 4) ruleTag = "4ºQ: máx. 4 rest.";

    return {
      state: stState,
      period: curPeriod,
      clock: curClockStr,
      ruleTag,
      pauseInfo,
      away: awayTO,
      home: homeTO,
      tvCount,
      log: log.slice().reverse()
    };
  }

  function __buildPauseBannerHtml(toState) {
    if (!toState || !toState.pauseInfo) return "";
    const p = toState.pauseInfo;
    const cls = p.kind === "review" ? "is-review" : (p.kind === "break" ? "is-break" : "");
    let compactTxt = p.title;
    if (p.kind === "timeout") {
      if (p.teamSide === "away") compactTxt = `TEMPO • ${toState.away.abbr}${toState.clock ? ` (${toState.period <= 4 ? "Q" + toState.period : "OT" + (toState.period - 4)} ${toState.clock})` : ""}`;
      else if (p.teamSide === "home") compactTxt = `TEMPO • ${toState.home.abbr}${toState.clock ? ` (${toState.period <= 4 ? "Q" + toState.period : "OT" + (toState.period - 4)} ${toState.clock})` : ""}`;
      else compactTxt = `TEMPO TV${toState.clock ? ` • ${toState.period <= 4 ? "Q" + toState.period : "OT" + (toState.period - 4)} ${toState.clock}` : ""}`;
    } else if (p.kind === "review") {
      compactTxt = `REVISÃO / CHALLENGE`;
    } else {
      compactTxt = p.badge === "INTERVALO" ? "INTERVALO (HALFTIME)" : p.badge;
    }
    return `<div class="ss-pause-chip-inline ${cls}" role="status"><svg class="sf-pause-svg" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1" width="2.5" height="8" rx="1"/><rect x="6" y="1" width="2.5" height="8" rx="1"/></svg><span>${compactTxt}</span></div>`;
  }

  function __buildTimeoutPanelHtml(toState) {
    if (!toState || toState.state === "pre") return "";
    const renderSide = (tm, sideKey, isRight) => {
      const isActiveTo = toState.pauseInfo?.teamSide === sideKey;
      const remCls = tm.remaining === 0 ? "is-zero" : (tm.remaining <= 2 ? "is-low" : "");
      const ticks = [];
      for (let i = 0; i < tm.totalSlots; i++) {
        if (i < tm.remaining) {
          ticks.push(`<span class="ss-to-tick is-left ${tm.remaining <= 2 ? 'is-warn' : ''}"></span>`);
        } else if (i < tm.remaining + tm.cappedSlots) {
          ticks.push(`<span class="ss-to-tick is-capped"></span>`);
        } else {
          ticks.push(`<span class="ss-to-tick is-used"></span>`);
        }
      }
      return `
        <div class="ss-to-side ${isRight ? 'is-right' : ''} ${isActiveTo ? 'is-active-to' : ''}">
          <div class="ss-to-side-top">
            <span class="ss-to-code">${tm.abbr}</span>
            <span class="ss-to-ticks">${ticks.join("")}</span>
          </div>
          <div class="ss-to-counts"><strong>${tm.used}</strong> us. · <span class="is-rem ${remCls}">${tm.remaining}</span> rest.</div>
        </div>
      `;
    };

    const midLbl = toState.period >= 5 ? "TEMPOS<br/>OT" : "TEMPOS";
    return `
      <div class="ss-to-strip">
        ${renderSide(toState.away, "away", false)}
        <div class="ss-to-mid-lbl">${midLbl}</div>
        ${renderSide(toState.home, "home", true)}
      </div>
    `;
  }

  function __buildTimeoutLogCardHtml(toState) {
    if (!toState || toState.state === "pre") return "";
    const totalTeamTo = (toState.away?.used || 0) + (toState.home?.used || 0);
    const items = Array.isArray(toState.log) ? toState.log : [];
    const rows = items.length
      ? items.map(it => `
          <div class="ss-to-log-row">
            <div style="display:flex; align-items:center; gap:7px; min-width:0;">
              <span class="ss-to-log-tag ${it.isTv ? 'is-tv' : ''}">${it.teamAbbr}</span>
              <span style="color:var(--text); font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${it.teamName}</span>
            </div>
            <span style="font-size:11px; color:var(--muted); font-weight:800; font-variant-numeric:tabular-nums; flex-shrink:0;">${it.periodLbl} • ${it.clock || "--:--"}</span>
          </div>
        `).join("")
      : __ssState({
          icon: "clock",
          title: "Nenhum pedido de tempo",
          text: "Nenhum pedido de tempo registrado ainda nesta partida.",
          compact: true
        });

    return `
      <div class="card" style="margin-bottom:10px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
          <div style="font-size:12px; font-weight:800; color:var(--text);">Histórico de Pedidos de Tempo</div>
          <span class="badge badge-amber">${totalTeamTo} time(s)${toState.tvCount ? ` • ${toState.tvCount} TV` : ""}</span>
        </div>
        ${rows}
      </div>
    `;
  }

  async function __syncLiveGamesTimeoutsBackground() {
    const liveGames = (gamesData || []).filter(g => g && g.gameState === "in" && g.eventId).slice(0, 8);
    if (!liveGames.length) return;
    let updatedAny = false;
    await Promise.allSettled(liveGames.map(async (g) => {
      const evId = String(g.eventId);
      const cached = __liveTimeoutStateCache.get(evId);
      if (cached && (Date.now() - cached.ts) < 14000) return;
      if (__liveTimeoutFetchInFlight.has(evId)) return;
      __liveTimeoutFetchInFlight.add(evId);
      try {
        const sum = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${encodeURIComponent(evId)}`);
        const st = __extractLiveTimeoutState(sum, g);
        if (st) {
          __liveTimeoutStateCache.set(evId, { ts: Date.now(), state: st });
          updatedAny = true;
        }
      } catch (_) {
      } finally {
        __liveTimeoutFetchInFlight.delete(evId);
      }
    }));
    if (updatedAny && typeof renderGames === "function" && $("tab-games")?.classList.contains("active")) {
      renderGames();
    }
  }


  // ===== V19: CORES DAS 30 FRANQUIAS + FAVORITOS (★) + SPLASH + TRANSIÇÕES + HAPTICS =====
  const __NBA_TEAM_GLOW_RGB = {
    ATL: "224, 58, 62",
    BOS: "0, 150, 72",
    BKN: "160, 174, 192",
    CHA: "0, 152, 168",
    CHI: "206, 17, 65",
    CLE: "155, 34, 66",
    DAL: "0, 118, 206",
    DEN: "245, 185, 59",
    DET: "200, 16, 46",
    GSW: "29, 98, 216",
    HOU: "206, 17, 65",
    IND: "253, 187, 48",
    LAC: "200, 16, 46",
    LAL: "139, 68, 198",
    MEM: "93, 138, 198",
    MIA: "184, 18, 60",
    MIL: "0, 130, 68",
    MIN: "35, 118, 206",
    NOP: "196, 148, 62",
    NYK: "245, 132, 38",
    OKC: "0, 136, 214",
    ORL: "0, 125, 197",
    PHI: "0, 114, 198",
    PHX: "229, 96, 32",
    POR: "224, 58, 62",
    SAC: "126, 66, 188",
    SAS: "176, 188, 200",
    TOR: "206, 17, 65",
    UTA: "249, 160, 27",
    WAS: "227, 24, 55"
  };

  function __getTeamGlowRgb(teamCodeOrName) {
    const abbr = typeof __canonicalTeamAbbr === "function"
      ? __canonicalTeamAbbr(teamCodeOrName)
      : (getTeamByAbbr(teamCodeOrName)?.abbr || String(teamCodeOrName || "").toUpperCase());
    return __NBA_TEAM_GLOW_RGB[abbr] || "16, 185, 129";
  }

  function __applyTeamGlow(el, teamCodeOrName) {
    if (!el) return;
    const rgb = __getTeamGlowRgb(teamCodeOrName);
    el.style.setProperty("--team-glow-rgb", rgb);
    el.classList.add("has-team-glow");
  }

  function __triggerViewTransition(el, dir = "right") {
    if (!el) return;
    el.classList.remove("ss-view-enter-right", "ss-view-enter-left");
    void el.offsetWidth;
    el.classList.add(dir === "left" ? "ss-view-enter-left" : "ss-view-enter-right");
  }

  function __tapHaptic(ms = 8) {
    try {
      if (navigator && typeof navigator.vibrate === "function") {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  }

  // Splash rápida do SafeStats (some suavemente em ~680ms ou no primeiro toque)
  (function __initSplashScreen() {
    const sp = $("ssSplashScreen");
    if (!sp) return;
    const dismiss = () => {
      if (sp.classList.contains("is-hidden")) return;
      sp.classList.add("is-hidden");
      setTimeout(() => { try { sp.remove(); } catch (_) {} }, 380);
    };
    sp.addEventListener("click", dismiss, { once: true });
    setTimeout(dismiss, 680);
  })();

  // Resposta tátil leve em toques de botões/abas/cards
  document.addEventListener("click", (e) => {
    const hit = e.target && e.target.closest
      ? e.target.closest(".nav-btn, .sh-subtab, .fav-star-btn, .tm-tile, .sh-inline-step, .tr-step-btn, .sh-ou-btn, .btn-gen-card")
      : null;
    if (hit) __tapHaptic(7);
  }, { passive: true });

  // ----- FAVORITOS: TIMES E JOGADORES (localStorage) -----
  const FAV_TEAMS_KEY = "ss_fav_teams_v1";
  const FAV_PLAYERS_KEY = "ss_fav_players_v1";

  function __getFavTeams() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_TEAMS_KEY) || "[]");
      return Array.isArray(arr) ? arr.filter(Boolean) : [];
    } catch (_) { return []; }
  }

  function __isTeamFavorited(abbr) {
    const c = typeof __canonicalTeamAbbr === "function" ? __canonicalTeamAbbr(abbr) : String(abbr || "").toUpperCase();
    return Boolean(c && __getFavTeams().includes(c));
  }

  function __toggleFavTeam(teamObj) {
    if (!teamObj || !teamObj.abbr) return false;
    const c = typeof __canonicalTeamAbbr === "function" ? __canonicalTeamAbbr(teamObj.abbr) : String(teamObj.abbr).toUpperCase();
    const list = __getFavTeams();
    const idx = list.indexOf(c);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.unshift(c);
      added = true;
    }
    try { localStorage.setItem(FAV_TEAMS_KEY, JSON.stringify(list.slice(0, 15))); } catch (_) {}
    __syncTeamFavButton(teamObj);
    __renderFavTeamsStrip();
    if (typeof __renderTeamsGrid === "function") __renderTeamsGrid();
    showToast(added ? `${teamObj.name} adicionado aos favoritos` : `${teamObj.name} removido dos favoritos`);
    return added;
  }

  function __syncTeamFavButton(teamObj) {
    const btn = $("tmFavBtn");
    if (!btn || !teamObj) return;
    const isF = __isTeamFavorited(teamObj.abbr);
    btn.classList.toggle("is-fav", isF);
    btn.title = isF ? "Remover time dos favoritos" : "Favoritar time";
  }

  function __renderFavTeamsStrip() {
    const box = $("favTeamsStripBox");
    if (!box) return;
    const favs = __getFavTeams();
    const teamObjs = favs.map(ab => NBA_TEAMS.find(t => t.abbr === ab)).filter(Boolean);
    if (!teamObjs.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    box.style.display = "block";
    box.innerHTML = `
      <div class="fav-strip-card">
        <div class="fav-strip-hdr">
          <span>${ICO.star} Times Favoritos</span>
          <span>${teamObjs.length}</span>
        </div>
        <div class="fav-strip-row">
          ${teamObjs.map(t => {
            const shortN = t.name.split(" ").slice(-1)[0] || t.abbr;
            return `<button type="button" class="fav-quick-chip" data-fav-tm="${t.abbr}">
              <img class="is-team-logo" src="${getTeamLogoUrl(t)}" alt="${t.abbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />
              <span>${shortN}</span>
              <small>${t.abbr}</small>
            </button>`;
          }).join("")}
        </div>
      </div>
    `;
    box.querySelectorAll("[data-fav-tm]").forEach(btn => {
      btn.onclick = () => {
        const tm = NBA_TEAMS.find(x => x.abbr === btn.dataset.favTm);
        if (tm && typeof __openTeamDetail === "function") __openTeamDetail(tm, false);
      };
    });
  }

  function __getFavPlayers() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_PLAYERS_KEY) || "[]");
      return Array.isArray(arr) ? arr.filter(x => x && x.name) : [];
    } catch (_) { return []; }
  }

  function __isPlayerFavorited(p) {
    if (!p) return false;
    const pid = String(p.id || "").trim();
    const nName = normName(p.name || "");
    return __getFavPlayers().some(x =>
      (pid && String(x.id || "").trim() === pid) || (nName && normName(x.name || "") === nName)
    );
  }

  function __toggleFavPlayer(p) {
    if (!p || !p.name) return false;
    const pid = String(p.id || "").trim();
    const nName = normName(p.name || "");
    const list = __getFavPlayers();
    const idx = list.findIndex(x =>
      (pid && String(x.id || "").trim() === pid) || (nName && normName(x.name || "") === nName)
    );
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      const tmAbbr = typeof __canonicalTeamAbbr === "function" ? __canonicalTeamAbbr(p.team) : (p.team || "NBA");
      list.unshift({
        id: pid,
        name: p.name,
        team: tmAbbr,
        pos: p.pos || "-",
        headshot: typeof getPlayerHeadshotUrl === "function" ? getPlayerHeadshotUrl(p.id, p.headshot) : (p.headshot || "")
      });
      added = true;
    }
    try { localStorage.setItem(FAV_PLAYERS_KEY, JSON.stringify(list.slice(0, 20))); } catch (_) {}
    __syncPlayerFavButtons(p);
    __renderFavPlayersStrip();
    showToast(added ? `${p.name} adicionado aos favoritos` : `${p.name} removido dos favoritos`);
    return added;
  }

  function __syncPlayerFavButtons(p) {
    const isF = __isPlayerFavorited(p);
    ["shPlayerFavBtn", "profilePlayerFavBtn"].forEach(id => {
      const btn = $(id);
      if (!btn) return;
      btn.classList.toggle("is-fav", isF);
      btn.title = isF ? "Remover jogador dos favoritos" : "Favoritar jogador";
    });
  }

  function __renderFavPlayersStrip() {
    const box = $("favPlayersStripBox");
    if (!box) return;
    const favs = __getFavPlayers();
    if (!favs.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    box.style.display = "block";
    box.innerHTML = `
      <div class="fav-strip-card">
        <div class="fav-strip-hdr">
          <span>${ICO.star} Jogadores Favoritos</span>
          <span>${favs.length}</span>
        </div>
        <div class="fav-strip-row">
          ${favs.map((p, idx) => {
            const pic = typeof getPlayerHeadshotUrl === "function" ? getPlayerHeadshotUrl(p.id, p.headshot) : (p.headshot || "");
            return `<button type="button" class="fav-quick-chip" data-fav-pl="${idx}">
              ${pic ? `<img src="${pic}" alt="" onerror="this.style.display='none'"  loading="lazy" decoding="async" />` : ""}
              <span>${p.name}</span>
              <small>${p.team || ""}</small>
            </button>`;
          }).join("")}
        </div>
      </div>
    `;
    box.querySelectorAll("[data-fav-pl]").forEach(btn => {
      btn.onclick = () => {
        const p = favs[Number(btn.dataset.favPl)];
        if (p && typeof selectPlayer === "function") selectPlayer(p, { scrollToChart: true });
      };
    });
  }

  if ($("shPlayerFavBtn")) {
    $("shPlayerFavBtn").onclick = (e) => {
      e.stopPropagation();
      if (currentPlayer) __toggleFavPlayer(currentPlayer);
    };
  }
  if ($("profilePlayerFavBtn")) {
    $("profilePlayerFavBtn").onclick = (e) => {
      e.stopPropagation();
      if (currentPlayer) __toggleFavPlayer(currentPlayer);
    };
  }
  __renderFavPlayersStrip();

  let __lastChartAnimSignature = "";

  // ===== SKELETON LOADERS ANIMADOS (v15) =====
  function __ssSkeleton(kind = "list", caption = "") {
    const capHtml = caption ? `<div class="ss-skel-caption">${caption}</div>` : "";
    if (kind === "bars") {
      return `
        <div style="width:100%; padding:10px 6px;">
          <div class="ss-skel-bars">
            <div class="ss-skel-el ss-skel-bar" style="height:48%;"></div>
            <div class="ss-skel-el ss-skel-bar" style="height:76%;"></div>
            <div class="ss-skel-el ss-skel-bar" style="height:58%;"></div>
            <div class="ss-skel-el ss-skel-bar" style="height:92%;"></div>
            <div class="ss-skel-el ss-skel-bar" style="height:66%;"></div>
            <div class="ss-skel-el ss-skel-bar" style="height:80%;"></div>
          </div>
          ${capHtml}
        </div>
      `;
    }
    if (kind === "stats") {
      return `
        <div class="ss-skel-box">
          <div class="ss-skel-pills">
            <div class="ss-skel-el ss-skel-pill" style="height:54px;"></div>
            <div class="ss-skel-el ss-skel-pill" style="height:54px;"></div>
            <div class="ss-skel-el ss-skel-pill" style="height:54px;"></div>
            <div class="ss-skel-el ss-skel-pill" style="height:54px;"></div>
          </div>
          <div class="ss-skel-card">
            <div class="ss-skel-el" style="height:12px; width:45%;"></div>
            <div class="ss-skel-el" style="height:12px; width:100%;"></div>
            <div class="ss-skel-el" style="height:12px; width:88%;"></div>
            <div class="ss-skel-el" style="height:12px; width:94%;"></div>
          </div>
          ${capHtml}
        </div>
      `;
    }
    if (kind === "roster") {
      const row = `
        <div class="ss-skel-card">
          <div class="ss-skel-row">
            <div class="ss-skel-el ss-skel-sq"></div>
            <div class="ss-skel-lines">
              <div class="ss-skel-el" style="height:13px; width:56%;"></div>
              <div class="ss-skel-el" style="height:10px; width:38%;"></div>
            </div>
            <div class="ss-skel-el" style="height:22px; width:54px; border-radius:999px;"></div>
          </div>
          <div class="ss-skel-pills">
            <div class="ss-skel-el ss-skel-pill"></div>
            <div class="ss-skel-el ss-skel-pill"></div>
            <div class="ss-skel-el ss-skel-pill"></div>
            <div class="ss-skel-el ss-skel-pill"></div>
          </div>
        </div>`;
      return `<div class="ss-skel-box">${row}${row}${row}${capHtml}</div>`;
    }
    const ballLoader = (kind === "trends" || kind === "games")
      ? `<div class="ss-skel-ball-loader" aria-hidden="true"><span class="ss-skel-ball-wrap">${ICO.ball}</span><span class="ss-skel-ball-shadow"></span></div>`
      : "";
    if (kind === "trends" || kind === "analyze") {
      const card = `
        <div class="ss-skel-card">
          <div class="ss-skel-row">
            <div class="ss-skel-el ss-skel-circle"></div>
            <div class="ss-skel-lines">
              <div class="ss-skel-el" style="height:13px; width:52%;"></div>
              <div class="ss-skel-el" style="height:10px; width:36%;"></div>
            </div>
            <div class="ss-skel-el" style="height:28px; width:74px; border-radius:10px;"></div>
          </div>
          <div class="ss-skel-pills" style="grid-template-columns:repeat(3,1fr);">
            <div class="ss-skel-el ss-skel-pill" style="height:44px;"></div>
            <div class="ss-skel-el ss-skel-pill" style="height:44px;"></div>
            <div class="ss-skel-el ss-skel-pill" style="height:44px;"></div>
          </div>
        </div>`;
      return `<div class="ss-skel-box">${ballLoader}${capHtml}${card}${card}</div>`;
    }
    // default "games" / "list"
    const gRow = `
      <div class="ss-skel-card">
        <div class="ss-skel-row">
          <div class="ss-skel-el" style="width:42px; height:28px;"></div>
          <div class="ss-skel-lines">
            <div class="ss-skel-el" style="height:13px; width:64%;"></div>
            <div class="ss-skel-el" style="height:11px; width:46%;"></div>
          </div>
          <div class="ss-skel-el" style="width:52px; height:22px;"></div>
        </div>
      </div>`;
    return `<div class="ss-skel-box">${ballLoader}${ballLoader ? capHtml : ""}${gRow}${gRow}${gRow}${ballLoader ? "" : capHtml}</div>`;
  }

  function __bindBottomSheetSwipe(backdropId, sheetId, handleId, onCloseFn, extraDragSelector = "") {
    const backdrop = $(backdropId);
    const sheet = $(sheetId);
    const handle = $(handleId);
    if (!backdrop || !sheet || sheet.dataset.bsSwipeBound === "1") return;
    sheet.dataset.bsSwipeBound = "1";

    let startX = 0, startY = 0, startTs = 0, deltaY = 0;
    let lockMode = ""; // "" | "drag" | "ignore"
    let reachedThreshold = false;

    const getScrollContainer = (target) => {
      let cur = target;
      while (cur && cur !== sheet && cur !== document.body) {
        if (cur.scrollHeight > cur.clientHeight + 4) {
          const ov = window.getComputedStyle(cur).overflowY;
          if (ov === "auto" || ov === "scroll") return cur;
        }
        cur = cur.parentElement;
      }
      return sheet.scrollHeight > sheet.clientHeight + 4 ? sheet : null;
    };

    const canStartDrag = (target) => {
      if (!target) return false;
      if (target.closest("input, textarea, select, [data-no-sheet-drag]")) return false;
      if (handle && (target === handle || handle.contains(target))) return true;
      if (extraDragSelector && target.closest(extraDragSelector)) return true;
      const scroller = getScrollContainer(target);
      return !scroller || scroller.scrollTop <= 2;
    };

    const onStart = (e) => {
      if (!backdrop.classList.contains("open")) return;
      if (e.touches && e.touches.length !== 1) return;
      if (!canStartDrag(e.target)) return;
      const pt = e.touches ? e.touches[0] : e;
      startX = pt.clientX;
      startY = pt.clientY;
      startTs = Date.now();
      deltaY = 0;
      lockMode = "";
      reachedThreshold = false;
    };

    const onMove = (e) => {
      if (!startTs || lockMode === "ignore") return;
      const pt = e.touches ? e.touches[0] : e;
      const dx = pt.clientX - startX;
      const dy = pt.clientY - startY;

      if (!lockMode) {
        if (dy < -6 || Math.abs(dx) > Math.abs(dy) * 1.15) {
          lockMode = "ignore";
          return;
        }
        if (dy > 8) {
          lockMode = "drag";
          sheet.classList.add("is-dragging");
          backdrop.classList.add("is-sheet-dragging");
        } else {
          return;
        }
      }

      if (e.cancelable) e.preventDefault();
      deltaY = Math.max(0, dy - 6);
      const sheetH = Math.max(320, sheet.offsetHeight || window.innerHeight * 0.8);
      const progress = Math.min(1, deltaY / sheetH);
      const bgAlpha = Math.max(0.12, 1 - progress * 0.78);

      if (deltaY >= 95 && !reachedThreshold) {
        reachedThreshold = true;
        if (typeof __tapHaptic === "function") __tapHaptic(7);
      } else if (deltaY < 95 && reachedThreshold) {
        reachedThreshold = false;
      }

      sheet.style.transform = `translate3d(0, ${deltaY.toFixed(1)}px, 0)`;
      backdrop.style.setProperty("--sheet-drag-alpha", bgAlpha.toFixed(3));
    };

    const onEnd = (cancelled = false) => {
      if (!startTs) return;
      const wasDragging = lockMode === "drag";
      const elapsed = Math.max(1, Date.now() - startTs);
      const velocity = deltaY / elapsed;
      startTs = 0;
      lockMode = "";
      sheet.classList.remove("is-dragging");
      backdrop.classList.remove("is-sheet-dragging");
      backdrop.style.removeProperty("--sheet-drag-alpha");

      if (!wasDragging) {
        sheet.style.transform = "";
        return;
      }

      const shouldClose = !cancelled && (deltaY >= 95 || (deltaY >= 42 && velocity >= 0.45));
      if (shouldClose) {
        if (typeof __tapHaptic === "function") __tapHaptic(10);
        sheet.classList.add("is-closing-glide");
        sheet.style.transform = "translate3d(0, 100%, 0)";
        setTimeout(() => {
          sheet.classList.remove("is-closing-glide");
          sheet.style.transform = "";
          if (typeof onCloseFn === "function") onCloseFn();
          else backdrop.classList.remove("open");
        }, 190);
      } else {
        sheet.classList.add("is-spring-back");
        sheet.style.transform = "translate3d(0, 0, 0)";
        setTimeout(() => {
          sheet.classList.remove("is-spring-back");
          sheet.style.transform = "";
        }, 260);
      }
    };

    sheet.addEventListener("touchstart", onStart, { passive: true });
    sheet.addEventListener("touchmove", onMove, { passive: false });
    sheet.addEventListener("touchend", () => onEnd(false), { passive: true });
    sheet.addEventListener("touchcancel", () => onEnd(true), { passive: true });
  }

  const __teamNextGameCache = new Map();

  function __canonicalTeamAbbr(codeOrName) {
    const raw = String(codeOrName || "").trim();
    if (!raw) return "";
    const t = getTeamByAbbr(raw) || (typeof findTeamInText === "function" ? findTeamInText(raw) : null);
    return (t?.abbr || raw).toUpperCase();
  }

  function __sameTeamCode(a, b) {
    const ca = __canonicalTeamAbbr(a);
    const cb = __canonicalTeamAbbr(b);
    return Boolean(ca && cb && ca === cb);
  }

  function __formatNextGameDayShort(gm) {
    if (!gm) return "";
    const d0 = getBrtDateInfo(0).iso;
    const d1 = getBrtDateInfo(1).iso;
    const iso = gm.brtDayIso || "";
    if (iso === d0) return "Hoje";
    if (iso === d1) return "Amanhã";
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      const [y, m, d] = iso.split("-").map(Number);
      const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
      const wd = dt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "short" }).replace(".", "");
      const wdCap = wd ? (wd.charAt(0).toUpperCase() + wd.slice(1)) : "";
      return `${wdCap} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
    }
    return gm.dateBucket === "tomorrow" ? "Amanhã" : "Hoje";
  }

  async function __ensureTeamNextGameLoaded(teamOrAbbr) {
    const tm = getTeamByAbbr(teamOrAbbr) || (typeof findTeamInText === "function" ? findTeamInText(teamOrAbbr) : null);
    const canon = (tm?.abbr || String(teamOrAbbr || "").trim()).toUpperCase();
    const espnSlug = tm?.espn || canon.toLowerCase();
    if (!canon || !espnSlug) return;
    if (__teamNextGameCache.has(canon)) return;
    __teamNextGameCache.set(canon, "loading");
    try {
      const data = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${espnSlug}/schedule`);
      const events = Array.isArray(data?.events) ? data.events : [];
      const todayIso = getBrtDateInfo(0).iso;
      const upcoming = [];
      for (const ev of events) {
        const st = ev?.competitions?.[0]?.status?.type?.state || ev?.status?.type?.state || "pre";
        if (st === "post") continue;
        const gObj = parseEspnEventToGame(ev, `tm-${canon}`, "month");
        if (st === "in" || (gObj.brtDayIso && gObj.brtDayIso >= todayIso)) {
          upcoming.push(gObj);
        }
      }
      upcoming.sort((a, b) => {
        if (a.gameState === "in" && b.gameState !== "in") return -1;
        if (b.gameState === "in" && a.gameState !== "in") return 1;
        const da = a.brtDayIso || "9999-99-99";
        const db = b.brtDayIso || "9999-99-99";
        if (da !== db) return da.localeCompare(db);
        return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
      });
      const best = upcoming[0] || null;
      __teamNextGameCache.set(canon, best);
      if (best && currentPlayer && __sameTeamCode(currentPlayer.team, canon)) {
        renderNextGameCard(currentPlayer);
        if (typeof renderSimAndTable === "function") renderSimAndTable();
      }
    } catch (_) {
      __teamNextGameCache.delete(canon);
    }
  }

  function __findNextGameForTeam(teamOrAbbr) {
    const canon = __canonicalTeamAbbr(teamOrAbbr);
    if (!canon) return null;
    const todayIso = getBrtDateInfo(0).iso;
    const poolMap = new Map();
    const pushIfMatches = (g) => {
      if (!g) return;
      if (!__sameTeamCode(g.awayAbbr || g.away, canon) && !__sameTeamCode(g.homeAbbr || g.home, canon)) return;
      if (g.gameState === "post") return;
      if (g.gameState !== "in" && g.brtDayIso && g.brtDayIso < todayIso) return;
      const key = String(g.eventId || g.id || `${g.brtDayIso}_${g.awayAbbr}_${g.homeAbbr}`);
      poolMap.set(key, g);
    };

    if (typeof monthCachedGames !== "undefined" && Array.isArray(monthCachedGames)) {
      monthCachedGames.forEach(pushIfMatches);
    }
    if (Array.isArray(gamesData)) {
      gamesData.forEach(pushIfMatches);
    }
    const cachedSingle = __teamNextGameCache.get(canon);
    if (cachedSingle && typeof cachedSingle === "object") {
      pushIfMatches(cachedSingle);
    }

    const candidates = Array.from(poolMap.values()).sort((a, b) => {
      if (a.gameState === "in" && b.gameState !== "in") return -1;
      if (b.gameState === "in" && a.gameState !== "in") return 1;
      const da = a.brtDayIso || "9999-99-99";
      const db = b.brtDayIso || "9999-99-99";
      if (da !== db) return da.localeCompare(db);
      return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
    });

    if (candidates.length > 0) return candidates[0];

    // Se ainda não está em gamesData nem no cache do mês, busca a agenda oficial do time sob demanda
    if (!__teamNextGameCache.has(canon)) {
      __ensureTeamNextGameLoaded(canon);
    }
    return null;
  }

  function renderNextGameCard(p) {
    const box = $("nextGameBox");
    const hdrNext = $("shHeaderNext");
    if (!p) return;
    const gm = __findNextGameForTeam(p.team);

    if (!gm) {
      if (hdrNext) hdrNext.innerHTML = "";
      if (box) {
        const isLoadingNext = __teamNextGameCache.get(__canonicalTeamAbbr(p.team)) === "loading";
        box.innerHTML = `
          <div style="font-size:12px; color:var(--muted);">
            <strong>Próximo jogo:</strong> ${isLoadingNext ? "Buscando agenda do time..." : "Consulte a aba <strong>Jogos</strong> para ver os próximos confrontos."}
          </div>
        `;
      }
      return;
    }

    const isAway = __sameTeamCode(gm.awayAbbr || gm.away, p.team);
    const oppName = isAway ? gm.home : gm.away;
    const oppShortName = (oppName || "").split(" ").slice(-1)[0] || oppName;
    const oppAbbr = isAway ? gm.homeAbbr : gm.awayAbbr;
    const oppLogo = isAway
      ? (gm.homeLogo || getTeamLogoUrl(oppAbbr || oppName))
      : (gm.awayLogo || getTeamLogoUrl(oppAbbr || oppName));
    const prefixLoc = isAway ? "@" : "vs";
    const locWord = isAway ? "FORA" : "CASA";
    const dayShort = __formatNextGameDayShort(gm);
    const timeShort = (gm.timeBRT || "").replace(/\s*BRT/i, "").trim();

    if (hdrNext) {
      hdrNext.innerHTML = `
        <div class="sh-next-lbl">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>
          <span>PRÓXIMO</span>
        </div>
        <div class="sh-next-opp-line">
          <span class="sh-next-vs">${prefixLoc}</span>
          ${oppLogo ? `<img src="${__escHtml(oppLogo)}" alt="${__escHtml(oppAbbr || oppShortName)}" onerror="this.style.display='none'" loading="lazy" decoding="async" />` : ''}
          <span>${__escHtml(oppShortName)}</span>
        </div>
        <div class="sh-next-when">${__escHtml(gm.liveScore ? gm.liveScore : `${dayShort} ${timeShort} • ${locWord}`)}</div>
      `;
    }

    if (box) {
      box.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%;">
          <div style="display:flex; align-items:center; gap:8px; min-width:0;">
            ${oppLogo ? `<img class="team-logo" style="width:28px;height:28px;" src="${__escHtml(oppLogo)}" alt="${__escHtml(oppAbbr || oppName)}" loading="lazy" decoding="async" />` : ''}
            <div style="min-width:0;">
              <div style="font-size:10px; text-transform:uppercase; color:var(--muted); font-weight:800; letter-spacing:0.4px;">Próximo Adversário • ${locWord}</div>
              <div style="font-size:14px; font-weight:900; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                <span style="color:var(--muted); font-weight:700; margin-right:4px;">${prefixLoc}</span>${__escHtml(oppName)}
              </div>
            </div>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <span class="badge ${gm.liveScore ? 'badge-red' : 'badge-blue'}">${__escHtml(gm.liveScore || `${dayShort} • ${timeShort}`)}</span>
            <div style="font-size:10px; color:var(--muted); margin-top:4px;">O/U ${__escHtml(gm.ou)} • ${__escHtml(gm.spread)}</div>
          </div>
        </div>
      `;
    }
  }

  function renderPlayer() {
    const p = currentPlayer;
    const initials = __safeInitials(p.name);
    const profilePic = getPlayerHeadshotUrl(p.id, p.headshot);
    $("playerAvatar").innerHTML = profilePic
      ? `<img src="${__escHtml(profilePic)}" alt="${initials}" onerror="this.remove();this.parentElement.textContent='${initials}';"  loading="lazy" decoding="async" />`
      : initials;
    $("playerName").textContent = p.name;

    const tm = getTeamByAbbr(p.team);
    const tmLogo = getTeamLogoUrl(tm || p.team);
    const extraBio = [p.jersey ? `#${p.jersey}` : "", p.age ? `${p.age} anos` : "", p.height || ""].filter(Boolean).join(" • ");
    $("playerMeta").innerHTML = `
      ${tmLogo ? `<img class="team-logo-sm" src="${__escHtml(tmLogo)}" alt="" loading="lazy" decoding="async" />` : ''}
      <span><strong>${__escHtml(tm?.name || p.team || "NBA")}</strong> • ${__escHtml(p.pos || "-")}${extraBio ? " • " + __escHtml(extraBio) : ""}</span>
    `;
    __applyTeamGlow($("playerProfileCard"), p.team);
    __applyTeamGlow(document.querySelector(".sh-chart-shell"), p.team);
    __syncPlayerFavButtons(p);

    // Status Banner
    const st = (p.status || "Active").toLowerCase();
    const banner = $("statusBanner");
    banner.className = "status-banner " + (st.includes("out") ? "out-st" : (st.includes("doubt") || st.includes("quest") || st.includes("day")) ? "doubt-st" : "active-st");
    if (st.includes("out")) {
      $("statusTitle").innerHTML = `${ICO.x} FORA / OUT`;
      $("statusTime").className = "badge badge-red";
    } else if (st.includes("doubt") || st.includes("quest") || st.includes("day")) {
      $("statusTitle").innerHTML = `${ICO.alert} DÚVIDA / DAY-TO-DAY`;
      $("statusTime").className = "badge badge-amber";
    } else {
      $("statusTitle").innerHTML = `${ICO.check} DISPONÍVEL / ATIVO`;
      $("statusTime").className = "badge badge-green";
    }
    $("statusDesc").textContent = p.statusDetail || "Ativo no elenco oficial da NBA.";
    const now = new Date();
    const checkHm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    $("statusTime").textContent = `Check ${checkHm}`;

    // V78: Status compacto otimizado direto no cabeçalho do gráfico
    const pillEl = $("shChartStatusPill");
    const noteEl = $("shChartStatusNote");
    if (pillEl) {
      const isOut = st.includes("out");
      const isDoubt = !isOut && (st.includes("doubt") || st.includes("quest") || st.includes("day"));
      const detailTxt = (p.statusDetail || "").trim();
      pillEl.className = "sh-cp-status-pill " + (isOut ? "is-out" : (isDoubt ? "is-doubt" : "is-active"));
      if (isOut) {
        pillEl.innerHTML = `<span class="sh-st-dot"></span><span>FORA / OUT</span>${detailTxt ? `<span class="sh-st-caret">${ICO.chevronDown}</span>` : ''}`;
      } else if (isDoubt) {
        pillEl.innerHTML = `<span class="sh-st-dot"></span><span>DÚVIDA</span>${detailTxt ? `<span class="sh-st-caret">${ICO.chevronDown}</span>` : ''}`;
      } else {
        pillEl.innerHTML = `<span class="sh-st-dot"></span><span>ATIVO</span>`;
      }
      if (noteEl) {
        if ((isOut || isDoubt) && detailTxt) {
          noteEl.className = "sh-cp-status-note " + (isOut ? "is-out" : "is-doubt");
          noteEl.innerHTML = `<span class="sh-st-note-txt">${__escHtml(detailTxt)}</span><span class="sh-st-note-time">Check ${checkHm}</span>`;
          noteEl.style.display = "flex";
          pillEl.onclick = () => {
            const open = noteEl.style.display !== "none";
            noteEl.style.display = open ? "none" : "flex";
          };
        } else {
          noteEl.style.display = "none";
          noteEl.innerHTML = "";
          pillEl.onclick = null;
        }
      }
    }

    // Sincroniza o cabeçalho do jogador dentro do card do gráfico (acima das legendas)
    if ($("spAvatar")) {
      $("spAvatar").innerHTML = profilePic
        ? `<img src="${__escHtml(profilePic)}" alt="${initials}" onerror="this.remove();this.parentElement.textContent='${initials}';"  loading="lazy" decoding="async" />`
        : initials;
      $("spName").textContent = p.name;
      $("spMeta").innerHTML = `${tmLogo ? `<img style="width:14px;height:14px;object-fit:contain;" src="${__escHtml(tmLogo)}" alt="" loading="lazy" decoding="async" />` : ''}<span>${__escHtml(tm?.name || p.team || "NBA")} • ${__escHtml(p.pos || "-")}</span>`;
    }

    renderNextGameCard(p);

    // Season / Loaded games summary strip
    const allG = p.games || [];
    const nAll = Math.max(1, allG.length);
    const avgAll = fn => allG.reduce((s, x) => s + fn(x), 0) / nAll;
    $("seasonStrip").innerHTML = `
      <div class="season-cell"><strong>${allG.length}</strong><span>Jogos</span></div>
      <div class="season-cell"><strong style="color:var(--green);">${avgAll(x => x.pts || 0).toFixed(1)}</strong><span>PTS</span></div>
      <div class="season-cell"><strong>${avgAll(x => x.reb || 0).toFixed(1)}</strong><span>REB</span></div>
      <div class="season-cell"><strong>${avgAll(x => x.ast || 0).toFixed(1)}</strong><span>AST</span></div>
      <div class="season-cell"><strong style="color:#93C5FD;">${avgAll(x => x.min || 0).toFixed(1)}'</strong><span>MIN</span></div>
    `;

    // Context Alerts (Tab Confronto)
    const absSpread = Math.abs(p.spread || 0);
    const outCount = (p.teammatesOut || []).length;
    const alerts = [
      {
        title: p.b2b ? `${ICO.alert} Back-to-Back (B2B)` : `${ICO.check} Descanso Normal`,
        color: p.b2b ? "var(--amber)" : "var(--green)",
        text: p.b2b ? "Jogou ontem — fique atento a minutos reduzidos." : "Não atuou ontem; minutagem padrão esperada."
      },
      {
        title: absSpread >= 9.5 ? `${ICO.alert} Risco de Blowout (${p.spread > 0 ? '+' : ''}${p.spread})` : `${ICO.check} Spread Controlado`,
        color: absSpread >= 9.5 ? "var(--red)" : "var(--green)",
        text: absSpread >= 9.5 ? "Diferença alta projetada — prefira pisos mais baixos." : "Jogo competitivo projetado até o 4º quarto."
      },
      {
        title: outCount > 0 ? `${ICO.zap} Usage Boost Ativo` : `${ICO.shield} Elenco Regular`,
        color: outCount > 0 ? "var(--blue)" : "var(--muted)",
        text: outCount > 0 ? `Desfalques no time: ${p.teammatesOut.join(", ")}.` : "Sem grandes desfalques listados no time."
      },
      {
        title: `${ICO.shield} Matchup & Ritmo`,
        color: "var(--text)",
        text: p.oppInfo || "Confira o confronto na aba Jogos."
      }
    ];
    const toneFromColor = (c) => {
      if (c === "var(--green)") return "green";
      if (c === "var(--amber)") return "amber";
      if (c === "var(--red)") return "red";
      if (c === "var(--blue)") return "blue";
      return "neutral";
    };
    $("contextAlerts").innerHTML = alerts.map(a => `
      <div class="alert-box" data-tone="${toneFromColor(a.color)}">
        <strong style="color:${a.color}">${a.title}</strong>
        <span>${a.text}</span>
      </div>
    `).join("");

    // KPIs & PPM (Tab Confronto)
    const g = getFilteredPlayerGames();
    const n = Math.max(1, g.length);
    const avg = fn => g.reduce((s, x) => s + fn(x), 0) / n;
    const avgMin = avg(x => x.min || 0);
    const avgPts = avg(x => x.pts || 0);
    const avgReb = avg(x => x.reb || 0);
    const avgAst = avg(x => x.ast || 0);
    const avgPra = avg(x => (x.pts || 0) + (x.reb || 0) + (x.ast || 0));
    const avg2M = avg(x => Math.max(0, (x.fgm || 0) - (x.tpm || 0)));
    const avg2A = avg(x => Math.max(0, (x.fga || 0) - (x.tpa || 0)));
    const avg3M = avg(x => x.tpm || 0);
    const avg3A = avg(x => x.tpa || 0);

    $("avgMinBadge").textContent = `${avgMin.toFixed(1)} min/jogo`;
    const ppm = (val) => avgMin > 0 ? (val / avgMin).toFixed(2) : "0.00";
    $("kpiGrid").innerHTML = `
      <div class="kpi" data-kpi-stat="pts"><div class="kpi-val">${avgPts.toFixed(1)}</div><div class="kpi-lbl">PTS</div><div class="kpi-sub">${ppm(avgPts)}/min</div></div>
      <div class="kpi" data-kpi-stat="reb"><div class="kpi-val">${avgReb.toFixed(1)}</div><div class="kpi-lbl">REB</div><div class="kpi-sub">${ppm(avgReb)}/min</div></div>
      <div class="kpi" data-kpi-stat="ast"><div class="kpi-val">${avgAst.toFixed(1)}</div><div class="kpi-lbl">AST</div><div class="kpi-sub">${ppm(avgAst)}/min</div></div>
      <div class="kpi" data-kpi-stat="pra"><div class="kpi-val">${avgPra.toFixed(1)}</div><div class="kpi-lbl">P+R+A</div><div class="kpi-sub">${ppm(avgPra)}/min</div></div>
      <div class="kpi" data-kpi-stat="two"><div class="kpi-val">${avg2M.toFixed(1)}</div><div class="kpi-lbl">2PT</div><div class="kpi-sub">${avg2A > 0 ? Math.round(avg2M/avg2A*100) : 0}% • ${avg2A.toFixed(1)}t</div></div>
      <div class="kpi" data-kpi-stat="three"><div class="kpi-val">${avg3M.toFixed(1)}</div><div class="kpi-lbl">3PT</div><div class="kpi-sub">${avg3A > 0 ? Math.round(avg3M/avg3A*100) : 0}% • ${avg3A.toFixed(1)}t</div></div>
    `;

    populateOppDropdown();
    renderSimAndTable();
    renderQuickChips();
  }

  const q1PlayByPlayCache = new Map(); // eventId -> plays[]
  let q1FetchToken = 0;
  let q1LoadingActive = false;

  async function ensureQ1StatsForVisibleGames(games, autoAdjustLine = false) {
    if (!currentPlayer || !currentPlayer.id || !Array.isArray(games) || !games.length) return;
    const athId = String(currentPlayer.id);
    const pending = games.filter(g => g.eventId && !g.q1Loaded);
    if (!pending.length) {
      if (autoAdjustLine) suggestSafeLine(false);
      return;
    }

    const myToken = ++q1FetchToken;
    q1LoadingActive = true;
    renderSimAndTable();

    await Promise.allSettled(pending.slice(0, 15).map(async g => {
      const evId = String(g.eventId);
      let plays = q1PlayByPlayCache.get(evId);
      if (!plays) {
        try {
          const sumData = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${evId}`);
          plays = Array.isArray(sumData?.plays) ? sumData.plays : [];
          q1PlayByPlayCache.set(evId, plays);
        } catch (_) {
          plays = [];
        }
      }
      let q1Pts = 0, q1Reb = 0, q1Ast = 0;
      let potAstCount = 0, rebChancesCount = 0;
      let teamTotalMissedFg = 0, teamTotalReb = 0;
      const athTeamAbbr = (getTeamByAbbr(currentPlayer.team)?.abbr || currentPlayer.team || "").toUpperCase().trim();
      for (const pl of plays) {
        const periodNum = Number(pl?.period?.number || 0);
        const parts = Array.isArray(pl.participants) ? pl.participants : [];
        const p0 = String(parts[0]?.athlete?.id || "");
        const p1 = String(parts[1]?.athlete?.id || "");
        const txt = String(pl.text || "");
        const typ = String(pl.type?.text || "");
        const plTeam = String(pl?.team?.abbreviation || "").toUpperCase();
        const isSameTeam = !athTeamAbbr || !plTeam || plTeam === athTeamAbbr;

        if (periodNum === 1) {
          if (pl.scoringPlay && Number(pl.scoreValue) > 0) {
            if (p0 === athId) q1Pts += Number(pl.scoreValue) || 0;
            if (p1 === athId && /assist/i.test(txt)) q1Ast += 1;
          } else if (/rebound/i.test(typ || txt) && !/team\s+rebound/i.test(txt)) {
            if (p0 === athId) q1Reb += 1;
          }
        }
        if (isSameTeam) {
          if (p1 === athId && /assist/i.test(txt)) potAstCount += 1;
          if (p0 === athId && /(missed|errado)/i.test(typ + " " + txt)) potAstCount += 1;
          if (/rebound/i.test(typ || txt) && !/team\s+rebound/i.test(txt)) {
            teamTotalReb += 1;
            if (p0 === athId) rebChancesCount += 1;
          }
          if (/(missed\s+(3-pt|jumper|layup|shot|tip|dunk)|arremesso\s+errado)/i.test(typ + " " + txt) && !/free\s+throw/i.test(typ + " " + txt)) {
            teamTotalMissedFg += 1;
          }
        }
      }
      g.pts1q = q1Pts;
      g.reb1q = q1Reb;
      g.ast1q = q1Ast;
      const astBase = g.ast || 0;
      const missed3 = Math.max(0, (g.tpa || 0) - (g.tpm || 0));
      const missed2 = Math.max(0, Math.max(0, (g.fga || 0) - (g.tpa || 0)) - Math.max(0, (g.fgm || 0) - (g.tpm || 0)));
      const mins = Number(g.min || 0);
      const minScale = mins > 0 && mins < 22 ? 0.72 : 1.0;
      const lowAstScale = astBase <= 2 ? 0.75 : 1.0;
      const estPotAst = astBase <= 0
        ? Math.max(0, Math.min(3, potAstCount))
        : Math.round((astBase * 1.35 + missed3 * 0.75 + missed2 * 0.25 + 1.8) * minScale * lowAstScale);
      const blendPotAst = potAstCount > 0
        ? Math.round(potAstCount * 0.55 + estPotAst * 0.45)
        : estPotAst;
      g.potAst = Math.max(astBase, blendPotAst);
      const rebBase = g.reb || 0;
      const minAdj = mins > 0 && mins < 20 ? -1.1 : (mins >= 24 ? 0.8 : 0);
      const estimatedRebOpps = rebBase <= 0
        ? Math.max(1, Math.min(4, Math.round(2 + Math.min(2, teamTotalMissedFg * 0.06))))
        : Math.max(rebBase, Math.min(12, Math.round(rebBase * 1.22 + (g.oreb || 0) * 0.55 + 1.4 + minAdj)));
      const cappedPlaysReb = Math.min(12, Math.max(rebBase, rebChancesCount));
      const blendRebCh = rebChancesCount > 0
        ? Math.round(cappedPlaysReb * 0.25 + estimatedRebOpps * 0.75)
        : estimatedRebOpps;
      g.rebChances = Math.max(rebBase, blendRebCh);
      g.q1Loaded = true;
    }));

    if (myToken !== q1FetchToken) return;
    q1LoadingActive = false;
    if (autoAdjustLine && STAT_CONFIG[currentStat]?.isQ1) {
      suggestSafeLine(false);
    } else {
      renderSimAndTable();
    }
  }

  function suggestSafeLine(triggerQ1Fetch = true) {
    const games = getFilteredPlayerGames();
    if (STAT_CONFIG[currentStat]?.isBinary) {
      currentLine = 0.5;
      renderSimAndTable();
      return;
    }
    if (triggerQ1Fetch && STAT_CONFIG[currentStat]?.isQ1) {
      const needsLoad = games.some(g => g.eventId && !g.q1Loaded);
      if (needsLoad) {
        currentLine = 0.5;
        ensureQ1StatsForVisibleGames(games, true);
        return;
      }
    }
    const evalStat = currentStat === "pot_ast" ? "ast" : (currentStat === "reb_chances" ? "reb" : currentStat);
    const vals = games.map(g => getStatVal(g, evalStat));
    if (!vals.length) {
      renderSimAndTable();
      return;
    }
    const minVal = Math.min(...vals);
    currentLine = Math.max(0.5, +(Math.floor(minVal) - 0.5).toFixed(1));
    renderSimAndTable();
  }

  let selectedBarIdx = -1;

  function renderGameDetailCard(g, idx) {
    const box = $("shGameDetail");
    if (!g) { box.classList.remove("show"); return; }
    const v = getStatVal(g, currentStat);
    const isDD = Boolean(STAT_CONFIG[currentStat]?.isBinary);
    const hit = isDD ? v === 1 : v > currentLine;
    const diff = isDD ? "" : (v - currentLine);
    const binName = currentStat === "td" ? "Triplo-Duplo" : "Duplo-Duplo";
    const diffTxt = isDD ? (hit ? `${binName} ${ICO.check}` : `Sem ${binName}`) : `${diff >= 0 ? '+' : ''}${diff.toFixed(1)} vs linha`;
    const oppAbbr = (g.opp || "").replace(/^vs\s+/i, "").replace(/^@\s+/i, "").trim();
    const oppLogo = getTeamLogoUrl(oppAbbr);
    const twoM = Math.max(0, (g.fgm || 0) - (g.tpm || 0));
    const twoA = Math.max(0, (g.fga || 0) - (g.tpa || 0));
    const pra = (g.pts || 0) + (g.reb || 0) + (g.ast || 0);
    const isOt = g.ot || (g.min >= 43);

    box.innerHTML = `
      <div class="sh-gd-head">
        <div style="display:flex; align-items:center; gap:7px;">
          ${oppLogo ? `<img class="team-logo-sm" src="${oppLogo}" alt="" loading="lazy" decoding="async" />` : ''}
          <div>
            <div style="font-size:13px; font-weight:800;">${g.date} • ${g.opp} ${isOt ? '<span class="ot-pill">OT</span>' : ''}</div>
            <div style="font-size:11px; color:${hit ? 'var(--green)' : 'var(--red)'}; font-weight:700;">
              ${STAT_CONFIG[currentStat]?.label || 'Stat'}: ${isDD ? (v ? 'SIM' : 'NÃO') : v} (${diffTxt})
            </div>
          </div>
        </div>
        <button class="btn-sm" id="btnCloseGd" style="padding:4px 8px;" aria-label="Fechar detalhes">${ICO.x}</button>
      </div>
      <div class="sh-gd-grid">
        <div class="sh-gd-cell"><strong>${g.pts}</strong><span>PTS</span></div>
        <div class="sh-gd-cell"><strong>${g.reb}</strong><span>REB</span></div>
        <div class="sh-gd-cell"><strong>${g.ast}</strong><span>AST</span></div>
        <div class="sh-gd-cell"><strong style="color:#93C5FD;">${g.min}'</strong><span>MIN</span></div>
        <div class="sh-gd-cell"><strong>${pra}</strong><span>Pts+Reb+Ass</span></div>
        <div class="sh-gd-cell"><strong>${twoM}/${twoA}</strong><span>2PT</span></div>
        <div class="sh-gd-cell"><strong>${g.tpm}/${g.tpa}</strong><span>3PT</span></div>
        <div class="sh-gd-cell"><strong>${g.stl || 0}/${g.blk || 0}</strong><span>STL/BLK</span></div>
      </div>
    `;
    box.classList.add("show");
    $("btnCloseGd").onclick = () => {
      selectedBarIdx = -1;
      box.classList.remove("show");
      $("shChartInner").querySelectorAll(".sh-bar-col").forEach(c => c.classList.remove("selected"));
    };
  }


  const __oppSchedCache = new Map();
  const __oppBoxCache = new Map();
  let __oppAllowState = {
    playerKey: "",
    oppKey: "",
    win: "L10",
    loc: "Todos"
  };

  function __mapPosBucket(posRaw) {
    const p = String(posRaw || "").toUpperCase().trim();
    if (!p) return "G";
    if (/\b(C|PF-C|C-PF)\b/.test(p) || p === "C") return "C";
    if (/\b(F|SF|PF|GF|FC)\b/.test(p) || p.includes("F")) return "F";
    return "G";
  }

  function __parseBoxPair(raw, idxPart) {
    if (raw == null) return 0;
    const s = String(raw).trim();
    if (s.includes("-")) {
      const parts = s.split("-");
      return Number(parts[idxPart] || 0) || 0;
    }
    return idxPart === 0 ? (Number(s) || 0) : 0;
  }

  function __getNextOppInfoForPlayer(p) {
    if (!p) return null;
    const abbr = __canonicalTeamAbbr(p.team);
    const gm = __findNextGameForTeam(p.team);
    if (!gm) return null;
    const playerIsAway = __sameTeamCode(gm.awayAbbr || gm.away, p.team);
    const oppRaw = (playerIsAway ? gm.homeAbbr : gm.awayAbbr) || "";
    const oppName = playerIsAway ? gm.home : gm.away;
    const oppTeam = getTeamByAbbr(oppRaw) || (typeof findTeamInText === "function" ? findTeamInText(oppName) : null);
    const oppAbbr = (oppTeam?.abbr || oppRaw).toUpperCase();
    return {
      oppAbbr,
      oppEspn: oppTeam?.espn || oppAbbr.toLowerCase(),
      oppName,
      oppLogo: playerIsAway ? (gm.homeLogo || getTeamLogoUrl(oppAbbr || oppName)) : (gm.awayLogo || getTeamLogoUrl(oppAbbr || oppName)),
      oppIsAwayNext: !playerIsAway,
      playerTeamAbbr: abbr
    };
  }

  async function __ensureOppScheduleLoaded(oppEspn, oppAbbr) {
    if (!oppEspn) return;
    if (__oppSchedCache.has(oppEspn)) return;
    __oppSchedCache.set(oppEspn, "loading");
    try {
      const data = await fetchFreshJson("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/" + oppEspn + "/schedule");
      const events = Array.isArray(data?.events) ? data.events : [];
      const done = [];
      for (const ev of events) {
        const comp = Array.isArray(ev?.competitions) ? ev.competitions[0] : null;
        if (!comp) continue;
        const completed = Boolean(comp?.status?.type?.completed);
        if (!completed) continue;
        const comps = Array.isArray(comp?.competitors) ? comp.competitors : [];
        const selfSide = comps.find(c => {
          const ca = String(c?.team?.abbreviation || "").toUpperCase();
          const tObj = getTeamByAbbr(ca);
          return ca === oppAbbr || (tObj && (tObj.abbr === oppAbbr || tObj.espn === oppEspn));
        });
        const otherSide = comps.find(c => c !== selfSide);
        if (!selfSide || !otherSide) continue;
        const otherAbbrRaw = String(otherSide?.team?.abbreviation || "").toUpperCase();
        const otherObj = getTeamByAbbr(otherAbbrRaw);
        const dtStr = String(ev?.date || comp?.date || "");
        const ts = dtStr ? Date.parse(dtStr) : 0;
        done.push({
          eventId: String(ev?.id || comp?.id || ""),
          oppAbbr: otherObj?.abbr || otherAbbrRaw || "NBA",
          isHome: String(selfSide?.homeAway || "").toLowerCase() === "home",
          dateIso: dtStr.slice(0, 10),
          ts: Number.isFinite(ts) ? ts : 0
        });
      }
      done.sort((a, b) => b.ts - a.ts);
      __oppSchedCache.set(oppEspn, done);
      renderOppAllowancePanel();
    } catch (_) {
      __oppSchedCache.set(oppEspn, []);
      renderOppAllowancePanel();
    }
  }

  function __fetchOppBoxForEvent(evId, targetTeamAbbr, targetTeamEspn) {
    if (!evId) return;
    const cKey = evId + "_" + targetTeamAbbr;
    if (__oppBoxCache.has(cKey)) return;
    __oppBoxCache.set(cKey, "loading");
    fetchFreshJson("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=" + evId)
      .then(sumData => {
        const teamsArr = Array.isArray(sumData?.boxscore?.players) ? sumData.boxscore.players : [];
        const agg = {
          G: { pts: 0, fga: 0, reb: 0, dreb: 0, ast: 0, pra: 0 },
          F: { pts: 0, fga: 0, reb: 0, dreb: 0, ast: 0, pra: 0 },
          C: { pts: 0, fga: 0, reb: 0, dreb: 0, ast: 0, pra: 0 }
        };
        for (const bt of teamsArr) {
          const btAbbrRaw = String(bt?.team?.abbreviation || "").toUpperCase().trim();
          const btObj = getTeamByAbbr(btAbbrRaw);
          const isTargetTeam = btAbbrRaw === targetTeamAbbr || (btObj && (btObj.abbr === targetTeamAbbr || btObj.espn === targetTeamEspn));
          if (isTargetTeam) continue;
          const stObj = Array.isArray(bt?.statistics) ? bt.statistics[0] : null;
          const lbls = Array.isArray(stObj?.labels) ? stObj.labels.map(x => String(x).toUpperCase()) : [];
          const iPts = lbls.indexOf("PTS");
          const iFg = lbls.indexOf("FG");
          const iReb = lbls.indexOf("REB");
          const iDreb = lbls.indexOf("DREB");
          const iOreb = lbls.indexOf("OREB");
          const iAst = lbls.indexOf("AST");
          const rows = Array.isArray(stObj?.athletes) ? stObj.athletes : [];
          for (const r of rows) {
            if (r?.didNotPlay) continue;
            const vals = Array.isArray(r?.stats) ? r.stats : [];
            if (!vals.length) continue;
            const posStr = r?.athlete?.position?.abbreviation || r?.athlete?.position?.name || "";
            const bkt = __mapPosBucket(posStr);
            const pV = iPts >= 0 ? __parseBoxPair(vals[iPts], 0) : 0;
            const fgaV = iFg >= 0 ? __parseBoxPair(vals[iFg], 1) : 0;
            const rV = iReb >= 0 ? __parseBoxPair(vals[iReb], 0) : 0;
            const oV = iOreb >= 0 ? __parseBoxPair(vals[iOreb], 0) : 0;
            const dV = iDreb >= 0 ? __parseBoxPair(vals[iDreb], 0) : Math.max(0, rV - oV);
            const aV = iAst >= 0 ? __parseBoxPair(vals[iAst], 0) : 0;
            agg[bkt].pts += pV;
            agg[bkt].fga += fgaV;
            agg[bkt].reb += rV;
            agg[bkt].dreb += dV;
            agg[bkt].ast += aV;
            agg[bkt].pra += (pV + rV + aV);
          }
        }
        __oppBoxCache.set(cKey, agg);
        renderOppAllowancePanel();
      })
      .catch(() => {
        __oppBoxCache.set(cKey, "err");
      });
  }

  function renderOppAllowancePanel(fallbackGames) {
    const panelEl = $("shGuardAllowancePanel");
    if (!panelEl) return;

    const cfgNow = STAT_CONFIG[currentStat] || {};
    const showOnStat = ["pts", "ast", "pot_ast", "reb", "reb_chances", "pra", "pr", "pa", "ra"].includes(currentStat) || Boolean(cfgNow.isGuardAllow);
    if (!showOnStat || !currentPlayer) {
      panelEl.innerHTML = "";
      return;
    }

    const pUp = String(currentPlayer?.pos || "").toUpperCase();
    const posBkt = __mapPosBucket(pUp);
    const posTitle = posBkt === "C" ? "Center" : (posBkt === "F" ? "Forward" : "Guard");

    const nextOpp = __getNextOppInfoForPlayer(currentPlayer);
    const pKey = String(currentPlayer?.id || currentPlayer?.name || "");
    const oKey = nextOpp ? nextOpp.oppAbbr : "";
    if (__oppAllowState.playerKey !== pKey || __oppAllowState.oppKey !== oKey) {
      __oppAllowState.playerKey = pKey;
      __oppAllowState.oppKey = oKey;
      __oppAllowState.win = "L10";
      __oppAllowState.loc = nextOpp ? (nextOpp.oppIsAwayNext ? "Fora" : "Casa") : "Todos";
      __oppAllowState.activeCard = 0;
    }
    if (__oppAllowState.activeCard !== 0 && __oppAllowState.activeCard !== 1) {
      __oppAllowState.activeCard = 0;
    }

    let sourceGames = [];
    let isLoadingSched = false;
    let targetAbbr = nextOpp ? nextOpp.oppAbbr : (getTeamByAbbr(currentPlayer?.team)?.abbr || currentPlayer?.team || "").toUpperCase();
    let targetEspn = nextOpp ? nextOpp.oppEspn : (getTeamByAbbr(currentPlayer?.team)?.espn || targetAbbr.toLowerCase());

    if (nextOpp) {
      const schedEntry = __oppSchedCache.get(nextOpp.oppEspn);
      if (!schedEntry) {
        __ensureOppScheduleLoaded(nextOpp.oppEspn, nextOpp.oppAbbr);
        isLoadingSched = true;
      } else if (schedEntry === "loading") {
        isLoadingSched = true;
      } else if (Array.isArray(schedEntry)) {
        sourceGames = schedEntry.slice();
      }
    }

    let filtered = sourceGames.slice();
    if (filtered.length) {
      if (__oppAllowState.loc === "Casa") filtered = filtered.filter(g => g.isHome);
      else if (__oppAllowState.loc === "Fora") filtered = filtered.filter(g => !g.isHome);

      if (__oppAllowState.win === "H2H" && nextOpp) {
        filtered = filtered.filter(g => g.oppAbbr === nextOpp.playerTeamAbbr);
      } else if (__oppAllowState.win === "2026") {
        filtered = filtered.filter(g => String(g.dateIso || "").startsWith("2026"));
        filtered = filtered.slice(0, 12);
      } else if (__oppAllowState.win === "L5") {
        filtered = filtered.slice(0, 5);
      } else {
        filtered = filtered.slice(0, 10);
      }
      filtered = filtered.slice().reverse();
    }

    filtered.forEach(g => {
      const cKey = g.eventId + "_" + targetAbbr;
      if (!__oppBoxCache.has(cKey)) {
        __fetchOppBoxForEvent(g.eventId, targetAbbr, targetEspn);
      }
    });

    let cardDefs = [];
    if (currentStat === "pts" || cfgNow.allowMetric === "pts") {
      cardDefs = [
        { main: "Pontos<br>cedidos", pos: "para " + posTitle, field: "pts" },
        { main: "Arremessos<br>cedidos", pos: "para " + posTitle, field: "fga" }
      ];
    } else if (currentStat === "reb" || currentStat === "reb_chances" || cfgNow.allowMetric === "reb") {
      cardDefs = [
        { main: "Rebotes<br>cedidos", pos: "para " + posTitle, field: "reb" },
        { main: "Rebotes def.<br>cedidos", pos: "para " + posTitle, field: "dreb" }
      ];
    } else if (currentStat === "ast" || currentStat === "pot_ast" || cfgNow.allowMetric === "ast") {
      cardDefs = [
        { main: "Assistências<br>cedidas", pos: "para " + posTitle, field: "ast" },
        { main: "Pontos<br>cedidos", pos: "para " + posTitle, field: "pts" }
      ];
    } else {
      cardDefs = [
        { main: "Pts+Reb+Ast<br>cedidos", pos: "para " + posTitle, field: "pra" },
        { main: "Pontos<br>cedidos", pos: "para " + posTitle, field: "pts" }
      ];
    }

    const computeSeries = (def) => {
      if (isLoadingSched) {
        return { loading: true, rows: [], avgTxt: "..." };
      }
      if (!filtered.length) {
        const fbList = Array.isArray(fallbackGames) && fallbackGames.length ? fallbackGames.slice(0, 10) : (currentPlayer.games || []).slice(0, 10);
        if (!nextOpp && fbList.length) {
          const rows = fbList.map(g => {
            const oppShort = String(g.opp || "NBA").replace(/^vs\s+/i, "").replace(/^@\s+/i, "").trim();
            let v = 0;
            if (def.field === "pts") v = Math.round((g.pts || 0) * 0.44 + (g.ast || 0) * 1.45 + 6.5);
            else if (def.field === "fga") v = Math.round((g.fga || 0) * 0.65 + 4);
            else if (def.field === "reb") v = Math.round((g.reb || 0) * 0.65 + (g.oreb || 0) * 0.25 + 1.5);
            else if (def.field === "dreb") v = Math.round(Math.max(0, (g.reb || 0) - (g.oreb || 0)) * 0.65 + 1.2);
            else if (def.field === "ast") v = Math.round((g.ast || 0) * 0.78 + 1.8);
            else v = Math.round((g.pts || 0) * 0.42 + (g.reb || 0) * 0.58 + (g.ast || 0) * 1.45 + 3.2);
            return { oppAbbr: oppShort, val: v, isReady: true };
          });
          const avgV = rows.length ? rows.reduce((s, x) => s + x.val, 0) / rows.length : 0;
          return { loading: false, rows, avgTxt: avgV.toFixed(1) };
        }
        return { loading: false, rows: [], avgTxt: "-" };
      }
      const rows = filtered.map(g => {
        const cKey = g.eventId + "_" + targetAbbr;
        const bEntry = __oppBoxCache.get(cKey);
        const isReady = Boolean(bEntry && typeof bEntry === "object" && bEntry[posBkt]);
        const val = isReady ? Number(bEntry[posBkt][def.field] || 0) : null;
        return { oppAbbr: g.oppAbbr, val, isReady };
      });
      const readyRows = rows.filter(r => r.isReady);
      const avgV = readyRows.length ? readyRows.reduce((s, x) => s + x.val, 0) / readyRows.length : 0;
      return { loading: false, rows, avgTxt: readyRows.length ? avgV.toFixed(1) : "..." };
    };

    const seriesList = cardDefs.map(computeSeries);
    const activeIdx = __oppAllowState.activeCard === 1 ? 1 : 0;
    const activeSeries = seriesList[activeIdx] || seriesList[0];

    const oppShortTitle = nextOpp
      ? ((nextOpp.oppName || nextOpp.oppAbbr || "").split(" ").slice(-1)[0] || nextOpp.oppAbbr)
      : targetAbbr;
    const oppLogoHtml = (nextOpp && nextOpp.oppLogo)
      ? '<img src="' + nextOpp.oppLogo + '" alt="' + nextOpp.oppAbbr + '" onerror="this.style.display=\'none\'"  loading="lazy" decoding="async" />'
      : "";

    const hdrHtml = '<div class="sh-opp-pro-hdr">'
      + '<div class="sh-opp-pro-title">'
      + '<svg viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 2 21 6 17 10"/><path d="M3 6h18"/><polyline points="7 22 3 18 7 14"/><path d="M21 18H3"/></svg>'
      + '<span>ADVERSÁRIO</span>'
      + '</div>'
      + (nextOpp ? '<div class="sh-opp-pro-team">' + oppLogoHtml + '<span>' + oppShortTitle + '</span></div>' : '')
      + '</div>';

    const cardsHtml = cardDefs.map((def, idx) => {
      const s = seriesList[idx];
      const actCls = idx === activeIdx ? "active" : "";
      return '<button type="button" class="sh-opp-pro-card ' + actCls + '" data-oppcard="' + idx + '">'
        + '<div class="sh-opp-pro-card-txt">'
        + '<span class="sh-opp-pro-card-main">' + def.main + '</span>'
        + '<span class="sh-opp-pro-card-pos">' + def.pos + '</span>'
        + '</div>'
        + '<div class="sh-opp-pro-card-avg">' + s.avgTxt + '<span>méd</span></div>'
        + '</button>';
    }).join("");

    let chartBodyHtml = "";
    if (activeSeries.loading) {
      chartBodyHtml = __ssSkeleton("bars", "Carregando jogos do adversário...");
    } else if (!activeSeries.rows.length) {
      chartBodyHtml = __ssState({
        icon: "chart",
        title: "Sem jogos nesse filtro",
        text: "Ajuste a janela ou o local dos jogos para ver o desempenho contra este adversário.",
        compact: true
      });
    } else {
      const readyVals = activeSeries.rows.filter(r => r.isReady).map(r => r.val);
      const maxV = Math.max(...readyVals, 1);
      const barsHtml = activeSeries.rows.map((it, bIdx) => {
        const hPct = it.isReady ? Math.max(7, Math.round((it.val / maxV) * 100)) : 24;
        const valTxt = it.isReady ? String(it.val) : "·";
        const opVal = it.isReady ? "1" : "0.35";
        const logoUrl = getTeamLogoUrl(it.oppAbbr);
        const footHtml = logoUrl
          ? '<img class="sh-opp-pro-logo" src="' + logoUrl + '" alt="' + it.oppAbbr + '" title="' + it.oppAbbr + '" onerror="this.style.display=\'none\'"  loading="lazy" decoding="async" />'
          : '<span class="sh-opp-pro-abbr">' + it.oppAbbr + '</span>';
        return '<div class="sh-opp-pro-col">'
          + '<div class="sh-opp-pro-val">' + valTxt + '</div>'
          + '<div class="sh-opp-pro-bar is-mini-grow" style="height:' + hPct + '%; opacity:' + opVal + '; --bar-final-op:' + opVal + '; --mini-delay:' + Math.min(bIdx * 20, 200) + 'ms;"></div>'
          + '<div class="sh-opp-pro-foot">' + footHtml + '</div>'
          + '</div>';
      }).join("");
      chartBodyHtml = '<div class="sh-opp-pro-chart">' + barsHtml + '</div>';
    }

    const winOptions = [
      ["L10", "Últimos 10"],
      ["L5", "Últimos 5"],
      ["2026", "Temporada 2026"],
      ["H2H", "H2H"]
    ].map(([val, lbl]) => '<option value="' + val + '"' + (__oppAllowState.win === val ? " selected" : "") + '>' + lbl + '</option>').join("");

    const locOptions = [
      ["Fora", "Fora"],
      ["Casa", "Casa"],
      ["Todos", "Todos"]
    ].map(([val, lbl]) => '<option value="' + val + '"' + (__oppAllowState.loc === val ? " selected" : "") + '>' + lbl + '</option>').join("");

    const filtersHtml = '<div class="sh-opp-pro-filters">'
      + '<select class="sh-opp-pro-select" id="shOppWinSel">' + winOptions + '</select>'
      + '<select class="sh-opp-pro-select" id="shOppLocSel">' + locOptions + '</select>'
      + '</div>';

    panelEl.innerHTML = '<div class="sh-opp-pro-wrap">'
      + hdrHtml
      + '<div class="sh-opp-pro-cards">' + cardsHtml + '</div>'
      + chartBodyHtml
      + filtersHtml
      + '</div>';

    panelEl.querySelectorAll("[data-oppcard]").forEach(btn => {
      btn.onclick = () => {
        __oppAllowState.activeCard = Number(btn.dataset.oppcard) === 1 ? 1 : 0;
        renderOppAllowancePanel(fallbackGames);
      };
    });
    const winSel = $("shOppWinSel");
    if (winSel) {
      winSel.onchange = () => {
        __oppAllowState.win = winSel.value;
        renderOppAllowancePanel(fallbackGames);
      };
    }
    const locSel = $("shOppLocSel");
    if (locSel) {
      locSel.onchange = () => {
        __oppAllowState.loc = locSel.value;
        renderOppAllowancePanel(fallbackGames);
      };
    }
  }


  function renderStatsHubBarChart(games) {
    const inner = $("shChartInner");
    const detailBox = $("shGameDetail");
    if ($("lgMinItem")) $("lgMinItem").style.display = showChartMinutes ? "inline-flex" : "none";

    if (!games.length) {
      inner.innerHTML = __ssState({
        icon: "chart",
        title: "Sem jogos para este filtro",
        text: "Ajuste a janela, o local ou o adversário para montar o gráfico.",
        compact: true
      });
      detailBox.classList.remove("show");
      return;
    }

    if (q1LoadingActive && STAT_CONFIG[currentStat]?.isQ1) {
      inner.innerHTML = __ssSkeleton("bars", "Carregando estatísticas do 1º Quarto...");
      detailBox.classList.remove("show");
      return;
    }

    const isDD = Boolean(STAT_CONFIG[currentStat]?.isBinary);
    const vals = games.map(g => getStatVal(g, currentStat));
    const avgVal = vals.reduce((a, b) => a + b, 0) / vals.length;
    const rawMax = Math.max(isDD ? 1.2 : currentLine * 1.22, ...vals, 1);

    // Nice rounded Y-axis top
    const niceTop = isDD ? 1.2 : (rawMax <= 5 ? Math.ceil(rawMax) : Math.ceil(rawMax / 4) * 4);
    const chartH = 160; // usable bar height in px

    // 1. Horizontal Gridlines + Y-axis labels (minimal clean scale: 0, mid, top)
    const ticks = isDD ? [0, 1] : [0, Math.round(niceTop * 0.5), niceTop];
    const gridHtml = `<div class="sh-grid-layer">` + ticks.map(t => {
      const pctBottom = (t / niceTop) * 100;
      return `
        <div class="sh-grid-lbl" style="bottom:${pctBottom}%;">${isDD ? (t ? 'SIM' : '0') : t}</div>
        <div class="sh-grid-line" style="bottom:${pctBottom}%;"></div>
      `;
    }).join("") + `</div>`;

    // 2. Target Line (Crisp White — arrastável verticalmente dentro do gráfico!)
    const refBottom = isDD ? (0.5 / niceTop) * chartH : Math.min(chartH, Math.max(0, (currentLine / niceTop) * chartH));
    const binShort = currentStat === "td" ? "TD" : "DD";
    const refHtml = `<div class="sh-ref-line ${isDD ? '' : 'is-draggable'}" id="shDraggableRefLine" style="bottom:${76 + refBottom}px;"><span class="sh-ref-tag" id="shRefLineTag">${isDD ? binShort : `${currentLine.toFixed(1)}`}</span></div>`;

    // 4. Minutes Trend SVG Overlay (smooth polyline across bar centers)
    let minSvgHtml = "";
    if (showChartMinutes && games.length >= 2) {
      const n = games.length;
      const pts = games.map((g, i) => {
        const x = ((i + 0.5) / n) * 100;
        const clampedMin = Math.min(48, Math.max(0, g.min || 0));
        const y = 100 - (clampedMin / 48) * 100;
        return { x, y, min: g.min || 0 };
      });
      const polyPts = pts.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
      const circles = pts.map(p =>
        `<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="1.4" fill="#60A5FA" stroke="#090E17" stroke-width="0.6" vector-effect="non-scaling-stroke" />`
      ).join("");
      minSvgHtml = `
        <svg class="sh-min-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline pathLength="100" fill="none" stroke="rgba(96, 165, 250, 0.55)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${polyPts}" vector-effect="non-scaling-stroke" />
          ${circles}
        </svg>
      `;
    }

    // 5. Bars with opponent logos, staggered grow animation & tap-to-inspect
    const animSig = `${currentPlayer?.id || currentPlayer?.name || ""}|${currentStat}|${chartWindow}|${venueFilter}|${oppFilter}|${games.length}`;
    const shouldGrowBars = animSig !== __lastChartAnimSignature;
    __lastChartAnimSignature = animSig;
    if (shouldGrowBars && minSvgHtml) {
      minSvgHtml = minSvgHtml.replace("<polyline ", '<polyline class="is-line-draw" ');
    }

    const isPotMode = currentStat === "pot_ast" || currentStat === "reb_chances";
    const baseEvalStat = currentStat === "pot_ast" ? "ast" : (currentStat === "reb_chances" ? "reb" : currentStat);
    const barsHtml = games.map((g, idx) => {
      const v = getStatVal(g, currentStat);
      const evalV = isPotMode ? getStatVal(g, baseEvalStat) : v;
      const hit = isDD ? evalV === 1 : (chartDir === "under" ? evalV < currentLine : evalV > currentLine);
      const barPx = Math.max(18, Math.round((v / niceTop) * chartH));
      const oppShort = (g.opp || "NBA").replace(/^vs\s+/i, "").replace(/^@\s+/i, "@");
      const oppAbbr = oppShort.replace(/^@/, "").trim();
      const oppLogo = getTeamLogoUrl(oppAbbr);
      const selCls = selectedBarIdx === idx ? "selected" : "";
      const valText = isDD ? (v ? "SIM" : "NÃO") : v;
      const growCls = shouldGrowBars ? "is-bar-grow" : "";
      const delayStyle = shouldGrowBars ? `--bar-delay:${Math.min(idx * 32, 320)}ms;` : "";

      let topValHtml = "";
      let rectHtml = `<div class="sh-bar-rect ${growCls} ${hit ? 'hit' : 'miss'}" style="height:${barPx}px; ${delayStyle}"><span class="sh-bar-inner-num">${valText}</span></div>`;
      if (isPotMode) {
        const baseReal = currentStat === "pot_ast" ? (g.ast || 0) : (g.reb || 0);
        const clampedBase = Math.min(v, Math.max(0, baseReal));
        const baseRatio = v > 0 ? Math.min(1, Math.max(0.18, clampedBase / v)) : 0.35;
        const baseFillPx = Math.max(16, Math.round(barPx * baseRatio));
        const baseColorCls = hit ? "" : "is-miss-base";
        topValHtml = `<div class="sh-bar-val">${v}</div>`;
        rectHtml = `
          <div class="sh-bar-rect is-pot-stacked ${growCls} ${hit ? 'hit' : 'miss'}" style="height:${barPx}px; ${delayStyle}">
            <div class="sh-pot-base-fill ${baseColorCls}" style="height:${baseFillPx}px;">
              <span class="sh-pot-base-num">${clampedBase}</span>
            </div>
          </div>
        `;
      }

      return `
        <div class="sh-bar-col ${selCls}" data-bidx="${idx}">
          ${topValHtml}
          ${rectHtml}
          <div class="sh-bar-foot">
            ${showChartMinutes ? `<div class="sh-bar-min-line">${g.min || 0}'</div>` : ''}
            ${oppLogo ? `<img class="sh-bar-logo" src="${oppLogo}" alt="${oppAbbr}" title="${oppShort}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />` : ''}
            <div class="sh-bar-opp">${oppShort}</div>
            <div class="sh-bar-date">${g.date}</div>
          </div>
        </div>
      `;
    }).join("");

    inner.innerHTML = gridHtml + refHtml + minSvgHtml + barsHtml;

    // Arrastar a linha amarela diretamente para cima/baixo dentro do gráfico
    if (!isDD) {
      const refLineEl = $("shDraggableRefLine");
      const refTagEl = $("shRefLineTag");
      if (refLineEl) {
        let draggingLine = false;
        const applyDraggedClientY = (clientY) => {
          const rect = inner.getBoundingClientRect();
          // Base das barras fica a 76px da borda inferior de `inner`
          const distFromBottom = rect.bottom - clientY - 76;
          const clampedPx = Math.max(0, Math.min(chartH, distFromBottom));
          const rawVal = (clampedPx / chartH) * niceTop;
          const snapped = Math.max(0.5, Math.floor(rawVal) + 0.5);
          currentLine = +snapped.toFixed(1);

          const snappedPx = Math.min(chartH, Math.max(0, (currentLine / niceTop) * chartH));
          refLineEl.style.bottom = `${76 + snappedPx}px`;
          if (refTagEl) refTagEl.textContent = `${currentLine.toFixed(1)}`;
          if ($("lineVal")) $("lineVal").textContent = currentLine.toFixed(1);
          if ($("shChartLineVal")) $("shChartLineVal").textContent = currentLine.toFixed(1);

          // Atualiza cores das barras e Taxa de Acerto em tempo real durante o arrasto
          let liveHits = 0;
          inner.querySelectorAll(".sh-bar-col").forEach((colEl, i) => {
            const evalVNow = isPotMode ? getStatVal(games[i], baseEvalStat) : (vals[i] || 0);
            const hitNow = chartDir === "under" ? evalVNow < currentLine : evalVNow > currentLine;
            if (hitNow) liveHits++;
            const rectEl = colEl.querySelector(".sh-bar-rect");
            if (rectEl && !rectEl.classList.contains("is-pot-stacked")) {
              rectEl.classList.toggle("hit", hitNow);
              rectEl.classList.toggle("miss", !hitNow);
            }
            if (rectEl && rectEl.classList.contains("is-pot-stacked")) {
              const baseFillEl = rectEl.querySelector(".sh-pot-base-fill");
              if (baseFillEl) baseFillEl.classList.toggle("is-miss-base", !hitNow);
            }
          });
          const livePct = games.length ? Math.round((liveHits / games.length) * 100) : 0;
          if ($("shHitRate")) {
            $("shHitRate").textContent = `${livePct}% (${liveHits}/${games.length})`;
            $("shHitRate").style.color = livePct >= 80 ? "var(--green)" : livePct >= 55 ? "var(--amber)" : "var(--red)";
          }
          if ($("shProHitPct")) $("shProHitPct").textContent = `${livePct}%`;
          if ($("shProHitFrac")) $("shProHitFrac").textContent = `${liveHits}/${games.length}`;
          __updateChartOddDisplay();
          if (typeof applyChartRiskBadge === "function") applyChartRiskBadge(livePct);
        };

        const onStart = (e) => {
          draggingLine = true;
          refLineEl.classList.add("is-dragging");
          const pt = e.touches ? e.touches[0] : e;
          applyDraggedClientY(pt.clientY);
          if (e.cancelable) e.preventDefault();
        };
        const onMove = (e) => {
          if (!draggingLine) return;
          const pt = e.touches ? e.touches[0] : e;
          applyDraggedClientY(pt.clientY);
          if (e.cancelable) e.preventDefault();
        };
        const onEnd = () => {
          if (!draggingLine) return;
          draggingLine = false;
          refLineEl.classList.remove("is-dragging");
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onEnd);
          window.removeEventListener("touchmove", onMove);
          window.removeEventListener("touchend", onEnd);
          window.removeEventListener("touchcancel", onEnd);
          renderSimAndTable();
        };

        refLineEl.addEventListener("touchstart", (e) => {
          onStart(e);
          window.addEventListener("touchmove", onMove, { passive: false });
          window.addEventListener("touchend", onEnd, { passive: true });
          window.addEventListener("touchcancel", onEnd, { passive: true });
        }, { passive: false });

        refLineEl.addEventListener("mousedown", (e) => {
          onStart(e);
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onEnd);
        });
      }
    }

    // Bind tap/click on bars to inspect full game box score
    inner.querySelectorAll(".sh-bar-col").forEach(col => {
      col.onclick = () => {
        const idx = Number(col.dataset.bidx);
        if (selectedBarIdx === idx) {
          selectedBarIdx = -1;
          col.classList.remove("selected");
          detailBox.classList.remove("show");
        } else {
          selectedBarIdx = idx;
          inner.querySelectorAll(".sh-bar-col").forEach(c => c.classList.remove("selected"));
          col.classList.add("selected");
          renderGameDetailCard(games[idx], idx);
        }
      };
    });

    if (selectedBarIdx >= 0 && games[selectedBarIdx]) {
      renderGameDetailCard(games[selectedBarIdx], selectedBarIdx);
    } else {
      detailBox.classList.remove("show");
    }

    const nextOppEl = $("shNextOppBar");
    if (nextOppEl && currentPlayer) {
      const gm = __findNextGameForTeam(currentPlayer.team);
      if (gm) {
        const isAway = __sameTeamCode(gm.awayAbbr || gm.away, currentPlayer.team);
        const oppName = isAway ? gm.home : gm.away;
        const oppAbbr = isAway ? gm.homeAbbr : gm.awayAbbr;
        const oppLogo = isAway ? (gm.homeLogo || getTeamLogoUrl(oppAbbr || oppName)) : (gm.awayLogo || getTeamLogoUrl(oppAbbr || oppName));
        const locLbl = isAway ? "@" : "vs";
        const dayShort = __formatNextGameDayShort(gm);
        const whenLbl = gm.liveScore || `${dayShort} • ${(gm.timeBRT || "").replace(" BRT", "")}`;
        nextOppEl.innerHTML = `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:9px 11px; border-radius:10px; background:rgba(15,23,36,0.9); border:1px solid rgba(255,255,255,0.08);">
            <div style="display:flex; align-items:center; gap:7px; min-width:0;">
              <span style="font-size:10px; font-weight:900; color:var(--green); letter-spacing:0.4px; text-transform:uppercase;">Próximo Jogo</span>
              <span style="font-size:11px; color:var(--muted); font-weight:700;">${locLbl}</span>
              ${oppLogo ? `<img src="${oppLogo}" alt="${oppAbbr}" style="width:18px;height:18px;object-fit:contain;"  loading="lazy" decoding="async" />` : ''}
              <strong style="font-size:12px; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${oppName}</strong>
            </div>
            <span class="badge ${gm.liveScore ? 'badge-red' : 'badge-blue'}" style="flex-shrink:0;">${whenLbl}</span>
          </div>
        `;
      } else {
        nextOppEl.innerHTML = "";
      }
    }

    renderOppAllowancePanel(games);
  }

  function renderStatsHubSplits() {
    const base = getFilteredBaseGames();
    const isDD = currentStat === "dd";
    const windows = [5, 10, 15, 20];

    $("shSplitsGrid").innerHTML = windows.map(w => {
      const slice = base.slice(0, w);
      const total = slice.length;
      const evalStatKey = currentStat === "pot_ast" ? "ast" : (currentStat === "reb_chances" ? "reb" : currentStat);
      const hits = slice.filter(g => {
        const val = getStatVal(g, evalStatKey);
        if (isDD) return val === 1;
        return chartDir === "under" ? val < currentLine : val > currentLine;
      }).length;
      const avgW = total ? (slice.reduce((s, g) => s + getStatVal(g, evalStatKey), 0) / total) : 0;
      const pct = total ? Math.round((hits / total) * 100) : 0;
      const col = pct >= 80 ? "#2BB673" : pct >= 55 ? "#F59E0B" : "#EF4444";
      return `
        <div class="sh-split-card ${chartWindow === w ? 'active' : ''}" data-win="${w}">
          <div class="sh-split-lbl">L${w}</div>
          <div class="sh-split-pct" style="color:${col}">${total ? pct + '%' : '-'}</div>
          <div class="sh-split-sub">${total ? (isDD ? `${hits}/${total}` : avgW.toFixed(1)) : '-'}</div>
        </div>
      `;
    }).join("");

    $("shSplitsGrid").querySelectorAll(".sh-split-card").forEach(el => {
      el.onclick = () => {
        chartWindow = parseInt(el.dataset.win, 10);
        $("shWindowSelect").value = String(chartWindow);
        renderSimAndTable();
      };
    });

    // Tendência de Minutos (L5 vs L20)
    const l5 = base.slice(0, 5);
    const l20 = base.slice(0, 20);
    const avg5 = l5.length ? l5.reduce((s, g) => s + (g.min || 0), 0) / l5.length : 0;
    const avg20 = l20.length ? l20.reduce((s, g) => s + (g.min || 0), 0) / l20.length : 0;
    const diff = avg5 - avg20;
    const diffColor = diff >= 0 ? "var(--green)" : "var(--red)";
    $("shMinTrend").innerHTML = `
      <span>${ICO.clock} <strong>Minutos L5:</strong> ${avg5.toFixed(1)} min/jogo</span>
      <span style="font-weight:800; color:${diffColor};">${diff >= 0 ? '+' : ''}${diff.toFixed(1)} vs L${l20.length}</span>
    `;
  }

  function applyChartRiskBadge(pct) {
    const el = $("shChartRiskBadge");
    if (!el) return;
    el.classList.remove("is-safe", "is-mod", "is-risk");
    if (pct >= 80) {
      el.classList.add("is-safe");
      el.textContent = "SAFE";
    } else if (pct >= 60) {
      el.classList.add("is-mod");
      el.textContent = "MODERADA";
    } else {
      el.classList.add("is-risk");
      el.textContent = "ARRISCADA";
    }
  }

  let astPotEnabled = false;
  let chartDir = "over";
  let rebPotEnabled = false;

  // ===== V39: STUBS LEVES (RECURSO DE ODDS REAIS REMOVIDO) =====
  function __getOddsApiKey() { return ""; }
  function __getPreferredOddsBook() { return "best"; }
  function __getPlayerRealOddsLines() { return []; }
  function __lookupRealOddForProp() { return null; }
  async function __syncOddsForPlayerChart() {}
  async function __syncOddsForTrendsVisible() {}
  function __openOddsModal() {}
  function __closeOddsModal() {}
  function __updateChartOddDisplay() {
    const addBtnEl = $("btnAddPropToSlip");
    if (addBtnEl && typeof STAT_CONFIG !== "undefined") {
      const cfg = STAT_CONFIG[currentStat];
      const lblLine = cfg?.isBinary ? "DD" : `${chartDir === "under" ? "U" : "O"} ${currentLine.toFixed(1)}`;
      addBtnEl.textContent = `+ Bilhete (${lblLine})`;
    }
  }


  function renderSimAndTable() {
    if (currentStat === "pot_ast") astPotEnabled = true;
    if (currentStat === "reb_chances") rebPotEnabled = true;

    const activeBaseChip = currentStat === "pot_ast" ? "ast" : (currentStat === "reb_chances" ? "reb" : currentStat);
    const stripEl = $("simStatButtons");
    const visibleStatEntries = Object.entries(STAT_CONFIG).filter(([k]) => k !== "pot_ast" && k !== "reb_chances");
    stripEl.innerHTML = visibleStatEntries.map(([k, cfg]) =>
      `<button class="chip ${activeBaseChip === k ? 'active' : ''}" data-stat="${k}">${cfg.label}</button>`
    ).join("");
    stripEl.querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        const picked = b.dataset.stat;
        if (picked === "ast" && astPotEnabled) {
          currentStat = "pot_ast";
        } else if (picked === "reb" && rebPotEnabled) {
          currentStat = "reb_chances";
        } else {
          currentStat = picked;
        }
        suggestSafeLine(true);
      };
    });

    const potSubbarEl = $("shPotentialSubbar");
    if (potSubbarEl) {
      if (activeBaseChip === "ast") {
        const isPotActive = currentStat === "pot_ast";
        potSubbarEl.innerHTML = `
          <div class="sh-pot-subbar">
            <span class="sh-pot-subbar-lbl">Assistências • Filtro de lances criados${hasOfficialTrackingForCurrentPlayer() ? ' <span style="color:#34D399;">(Tracking oficial)</span>' : ''}:</span>
            <button type="button" class="sh-pot-toggle-btn ${isPotActive ? 'is-on' : ''}" id="btnTogglePotAst">
              <span>${isPotActive ? ICO.check : '+'}</span>
              <span>Assistências potenciais ${isPotActive ? '(Ativado)' : '(Desativado)'}</span>
            </button>
          </div>
        `;
        const tBtn = $("btnTogglePotAst");
        if (tBtn) {
          tBtn.onclick = () => {
            astPotEnabled = !isPotActive;
            currentStat = astPotEnabled ? "pot_ast" : "ast";
            suggestSafeLine(true);
          };
        }
      } else if (activeBaseChip === "reb") {
        const isPotActive = currentStat === "reb_chances";
        potSubbarEl.innerHTML = `
          <div class="sh-pot-subbar">
            <span class="sh-pot-subbar-lbl">Rebotes • Filtro de disputas de rebote${hasOfficialTrackingForCurrentPlayer() ? ' <span style="color:#34D399;">(Tracking oficial)</span>' : ''}:</span>
            <button type="button" class="sh-pot-toggle-btn ${isPotActive ? 'is-on' : ''}" id="btnToggleRebCh">
              <span>${isPotActive ? ICO.check : '+'}</span>
              <span>Chances de rebotes ${isPotActive ? '(Ativado)' : '(Desativado)'}</span>
            </button>
          </div>
        `;
        const tBtn = $("btnToggleRebCh");
        if (tBtn) {
          tBtn.onclick = () => {
            rebPotEnabled = !isPotActive;
            currentStat = rebPotEnabled ? "reb_chances" : "reb";
            suggestSafeLine(true);
          };
        }
      } else {
        potSubbarEl.innerHTML = "";
      }
    }
    const activeChip = stripEl.querySelector(".chip.active");
    if (activeChip && typeof activeChip.scrollIntoView === "function") {
      activeChip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    const isDD = Boolean(STAT_CONFIG[currentStat]?.isBinary);
    $("stepMinus").style.display = isDD ? "none" : "inline-block";
    $("stepPlus").style.display = isDD ? "none" : "inline-block";
    $("lineVal").textContent = isDD ? "SIM" : currentLine.toFixed(1);

    if ($("shInlineLineCtrl")) {
      $("shInlineLineCtrl").style.display = isDD ? "none" : "inline-flex";
    }
    if ($("shChartLineVal")) {
      $("shChartLineVal").textContent = currentLine.toFixed(1);
    }

    const games = getFilteredPlayerGames();
    if (STAT_CONFIG[currentStat]?.isQ1 && !q1LoadingActive && games.some(g => g.eventId && !g.q1Loaded)) {
      ensureQ1StatsForVisibleGames(games, false);
    }
    const __evalStatForChart = currentStat === "pot_ast" ? "ast" : (currentStat === "reb_chances" ? "reb" : currentStat);
    const hits = games.filter(g => {
      const v = getStatVal(g, __evalStatForChart);
      if (isDD) return v === 1;
      return chartDir === "under" ? v < currentLine : v > currentLine;
    }).length;
    const pct = games.length ? Math.round((hits / games.length) * 100) : 0;
    const avgStat = games.length ? games.reduce((s, g) => s + getStatVal(g, currentStat), 0) / games.length : 0;
    const avgMin = games.length ? games.reduce((s, g) => s + (g.min || 0), 0) / games.length : 0;

    const avgDisplayVal = isDD ? `${pct}%` : avgStat.toFixed(1);
    const __kpiSig = `${currentPlayer?.id || currentPlayer?.name || ""}|${currentStat}|${chartWindow}|${venueFilter}|${oppFilter}|${games.length}`;
    const __animKpi = __kpiSig !== window.__ssLastKpiAnimSig && typeof __ssCountUp === "function";
    window.__ssLastKpiAnimSig = __kpiSig;
    $("shHitRate").style.color = pct >= 80 ? "var(--green)" : pct >= 55 ? "var(--amber)" : "var(--red)";
    if ($("shProHitFrac")) $("shProHitFrac").textContent = `${hits}/${games.length}`;
    if (__animKpi) {
      __ssCountUp($("shGraphAvg"), 0, isDD ? pct : avgStat, v => isDD ? `${Math.round(v)}%` : v.toFixed(1), 260);
      __ssCountUp($("shHitRate"), 0, pct, v => `${Math.round(v)}% (${hits}/${games.length})`, 260);
      __ssCountUp($("shAvgMin"), 0, avgMin, v => `${v.toFixed(1)}'`, 260);
      if ($("shProHitPct")) __ssCountUp($("shProHitPct"), 0, pct, v => `${Math.round(v)}%`, 260);
      if ($("shProAvgVal")) __ssCountUp($("shProAvgVal"), 0, isDD ? pct : avgStat, v => isDD ? `${Math.round(v)}%` : v.toFixed(1), 260);
    } else {
      $("shGraphAvg").textContent = avgDisplayVal;
      $("shHitRate").textContent = `${pct}% (${hits}/${games.length})`;
      $("shAvgMin").textContent = `${avgMin.toFixed(1)}'`;
      if ($("shProHitPct")) $("shProHitPct").textContent = `${pct}%`;
      if ($("shProAvgVal")) $("shProAvgVal").textContent = avgDisplayVal;
    }
    if ($("shProHitTri")) $("shProHitTri").style.color = pct >= 80 ? "#2BB673" : pct >= 55 ? "#F59E0B" : "#EF4444";
    if ($("shProOuBadge")) {
      $("shProOuBadge").textContent = chartDir === "under" ? "U" : "O";
      $("shProOuBadge").classList.toggle("is-under", chartDir === "under");
    }
    if ($("shBtnOver")) $("shBtnOver").classList.toggle("active-over", chartDir === "over");
    if ($("shBtnUnder")) $("shBtnUnder").classList.toggle("active-under", chartDir === "under");
    applyChartRiskBadge(pct);
    if ($("spStatLabel")) $("spStatLabel").textContent = STAT_CONFIG[currentStat]?.label || "Pontos";
    if ($("spWinLabel")) $("spWinLabel").textContent = `Últ. ${games.length} Jogos`;
    if ($("spNextGameHeader") && currentPlayer) {
      const gm = __findNextGameForTeam(currentPlayer.team);
      if (gm) {
        const isAway = __sameTeamCode(gm.awayAbbr || gm.away, currentPlayer.team);
        const oppName = isAway ? gm.home : gm.away;
        const oppShortName = (oppName || "").split(" ").slice(-1)[0] || oppName;
        const oppAbbr = isAway ? gm.homeAbbr : gm.awayAbbr;
        const oppLogo = isAway
          ? (gm.homeLogo || getTeamLogoUrl(oppAbbr || oppName))
          : (gm.awayLogo || getTeamLogoUrl(oppAbbr || oppName));
        const locWord = isAway ? "FORA" : "CASA";
        const dayShort = __formatNextGameDayShort(gm);
        const timeShort = (gm.timeBRT || "").replace(/\s*BRT/i, "").trim();
        $("spNextGameHeader").innerHTML = `
          <div class="sh-cp-next-lbl">
            <span>PRÓXIMO</span>
            ${oppLogo ? `<img src="${oppLogo}" alt="${oppAbbr || oppShortName}" style="width:16px;height:16px;object-fit:contain;" onerror="this.style.display='none'" loading="lazy" decoding="async" />` : ''}
          </div>
          <div class="sh-cp-next-opp">
            <span>${oppShortName}</span>
          </div>
          <div class="sh-cp-next-when">${gm.liveScore ? gm.liveScore : `${dayShort} ${timeShort}`}</div>
          <div class="sh-cp-next-when" style="font-size:9.5px; letter-spacing:0.6px; opacity:0.85;">${locWord}</div>
        `;
      } else {
        $("spNextGameHeader").innerHTML = `
          <div class="sh-cp-stat">${STAT_CONFIG[currentStat]?.label || "Pontos"}</div>
          <div class="sh-cp-win">Últ. ${games.length} Jogos</div>
        `;
      }
    }

    const badge = $("hitRateBadge");
    if (pct >= 80) {
      badge.className = "badge badge-green";
      badge.textContent = `${hits}/${games.length} (${pct}%) • ULTRA SAFE`;
      $("hitFill").style.background = "var(--green)";
    } else if (pct >= 60) {
      badge.className = "badge badge-amber";
      badge.textContent = `${hits}/${games.length} (${pct}%) • MODERADA`;
      $("hitFill").style.background = "var(--amber)";
    } else {
      badge.className = "badge badge-red";
      badge.textContent = `${hits}/${games.length} (${pct}%) • ARRISCADA`;
      $("hitFill").style.background = "var(--red)";
    }
    $("hitFill").style.width = `${pct}%`;

    renderStatsHubBarChart(games);
    renderStatsHubSplits();
    __updateChartOddDisplay();
    if (__getOddsApiKey() && currentPlayer) {
      __syncOddsForPlayerChart(currentPlayer, currentStat, false);
    }

    // Table
    if (!games.length) {
      $("gamelogBody").innerHTML = `<tr><td colspan="11">${__ssState({
        icon: "calendar",
        title: "Nenhum jogo neste filtro",
        text: "Altere a janela ou o local dos jogos para ver o histórico.",
        compact: true
      })}</td></tr>`;
      return;
    }

    const activeColKey = (currentStat === "pot_ast") ? "ast"
      : (currentStat === "reb_chances") ? "reb"
      : (["pra", "pr", "pa", "ra", "dd"].includes(currentStat) ? "pra" : currentStat);

    if ($("shTableLinePill")) {
      const stShort = STAT_CONFIG[currentStat]?.short || String(currentStat || "PTS").toUpperCase();
      const ouTag = chartDir === "under" ? "U" : "O";
      $("shTableLinePill").textContent = `${stShort} • ${ouTag} ${Number(currentLine || 0).toFixed(1)}`;
    }
    if ($("shGamelogTable")) {
      $("shGamelogTable").querySelectorAll("thead th[data-th-stat]").forEach(th => {
        th.classList.toggle("is-active-col", th.dataset.thStat === activeColKey);
      });
    }

    // Destaca também o KPI correspondente na sub-aba Confronto
    if ($("kpiGrid")) {
      $("kpiGrid").querySelectorAll(".kpi[data-kpi-stat]").forEach(el => {
        el.classList.toggle("is-active-kpi", el.dataset.kpiStat === activeColKey);
      });
    }

    const isValHit = (val, statK) => {
      if (statK === "dd") return chartDir === "under" ? val === 0 : val === 1;
      return chartDir === "under" ? val < currentLine : val > currentLine;
    };

    const renderStatCell = (colKey, displayVal, gObj) => {
      const isActiveCol = (colKey === activeColKey) && (
        colKey !== "pra" || ["pra", "pr", "pa", "ra", "dd"].includes(currentStat)
      );
      if (!isActiveCol) return `<td>${displayVal}</td>`;
      const hit = isValHit(getStatVal(gObj, currentStat), currentStat);
      return `<td class="${hit ? 'cell-hit' : 'cell-miss'}"><span class="sh-cell-pill ${hit ? 'is-hit' : 'is-miss'}">${displayVal}</span></td>`;
    };

    $("gamelogBody").innerHTML = games.map(g => {
      const twoM = Math.max(0, (g.fgm || 0) - (g.tpm || 0));
      const twoA = Math.max(0, (g.fga || 0) - (g.tpa || 0));
      const pra = (g.pts || 0) + (g.reb || 0) + (g.ast || 0);
      const isOt = g.ot || (g.min >= 43);
      return `
        <tr>
          <td><span class="sh-gl-date">${g.date}</span><span class="sh-gl-opp">${g.opp}</span>${isOt ? '<span class="ot-pill">OT</span>' : ''}</td>
          <td class="sh-gl-min">${g.min}'</td>
          ${renderStatCell('pts', g.pts, g)}
          ${renderStatCell('reb', g.reb, g)}
          ${renderStatCell('ast', g.ast, g)}
          ${renderStatCell('pra', pra, g)}
          ${renderStatCell('two', `${twoM}/${twoA}`, g)}
          ${renderStatCell('three', `${g.tpm}/${g.tpa}`, g)}
          ${renderStatCell('stl', g.stl || 0, g)}
          ${renderStatCell('blk', g.blk || 0, g)}
          ${renderStatCell('to', g.to || 0, g)}
        </tr>
      `;
    }).join("");
  }

  function normalizeHalfLine(val) {
    const base = Math.floor(val);
    return Math.max(0.5, +(base + 0.5).toFixed(1));
  }
  $("stepMinus").onclick = () => { currentLine = Math.max(0.5, +(normalizeHalfLine(currentLine) - 1).toFixed(1)); renderSimAndTable(); };
  $("stepPlus").onclick = () => { currentLine = +(normalizeHalfLine(currentLine) + 1).toFixed(1); renderSimAndTable(); };
  if ($("shChartLineMinus")) {
    $("shChartLineMinus").onclick = () => {
      currentLine = Math.max(0.5, +(normalizeHalfLine(currentLine) - 1).toFixed(1));
      renderSimAndTable();
    };
  }
  if ($("shChartLinePlus")) {
    $("shChartLinePlus").onclick = () => {
      currentLine = +(normalizeHalfLine(currentLine) + 1).toFixed(1);
      renderSimAndTable();
    };
  }
  if ($("shBtnOver")) {
    $("shBtnOver").onclick = () => { chartDir = "over"; renderSimAndTable(); };
  }
  if ($("shBtnUnder")) {
    $("shBtnUnder").onclick = () => { chartDir = "under"; renderSimAndTable(); };
  }
  $("btnAutoSafe").onclick = () => { suggestSafeLine(); showToast("Escada Safe aplicada!"); };
  $("btnAddPropToSlip").onclick = () => {
    const cfg = STAT_CONFIG[currentStat];
    const mkt = currentStat === "dd"
      ? "Duplo-Duplo (Sim)"
      : `${chartDir === "under" ? "-" : "+"}${currentLine.toFixed(1)} ${cfg.label}`;
    const realOddInfo = __lookupRealOddForProp(currentPlayer?.name, currentPlayer?.team, currentStat, currentLine, chartDir);
    const realPrice = realOddInfo?.match?.price ? Number(realOddInfo.match.price.toFixed(2)) : 1.30;
    addToSlip({
      player: `${currentPlayer.name} (${currentPlayer.team})`,
      teamAbbr: currentPlayer.team,
      statKey: currentStat,
      dir: currentStat === "dd" ? "over" : chartDir,
      line: currentStat === "dd" ? 0.5 : currentLine,
      market: mkt,
      odd: realPrice
    });
  };


  // ===== LIVE ESPN PLAYER PROFILE + GAMELOG =====
  function getRecentPlayers() {
    try {
      const arr = JSON.parse(localStorage.getItem("nba_pro_recent_players_v1") || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) { return []; }
  }

  function saveRecentPlayer(item) {
    if (!item || !item.name) return;
    const list = getRecentPlayers().filter(x =>
      (item.id ? String(x.id) !== String(item.id) : true) &&
      normName(x.name) !== normName(item.name)
    );
    list.unshift({
      id: String(item.id || ""),
      name: item.name,
      team: item.team || "",
      pos: item.pos || "-",
      headshot: item.headshot || (item.id ? `https://a.espncdn.com/i/headshots/nba/players/full/${item.id}.png` : "")
    });
    try {
      localStorage.setItem("nba_pro_recent_players_v1", JSON.stringify(list.slice(0, 4)));
    } catch (_) {}
    renderRecentPlayersChips();
  }

  function renderRecentPlayersChips() {
    const box = $("recentPlayersBox");
    if (!box) return;
    const list = getRecentPlayers();
    if (!list.length) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }
    box.style.display = "flex";
    box.innerHTML = `
      <div class="recent-players-head">
        <div class="recent-players-lbl">Últimos vistos</div>
        <button type="button" class="recent-players-clear-btn" id="btnClearRecentPlayers">Limpar</button>
      </div>
      <div class="recent-players-row">
        ${list.map((p, idx) => {
          const pic = getPlayerHeadshotUrl(p.id, p.headshot);
          return `
            <button type="button" class="recent-player-chip" data-recent-idx="${idx}">
              ${pic ? `<img src="${__escHtml(pic)}" alt="" onerror="this.remove();"  loading="lazy" decoding="async" />` : ''}
              <span>${__escHtml(p.name)}</span>
              ${p.team ? `<span class="rp-team">${__escHtml(p.team)}</span>` : ''}
            </button>
          `;
        }).join("")}
      </div>
    `;
    const clearBtn = $("btnClearRecentPlayers");
    if (clearBtn) {
      clearBtn.onclick = () => {
        try { localStorage.removeItem("nba_pro_recent_players_v1"); } catch (_) {}
        renderRecentPlayersChips();
        showToast("Recentes limpos!");
      };
    }
    box.querySelectorAll("button[data-recent-idx]").forEach(btn => {
      btn.onclick = () => {
        const picked = list[Number(btn.dataset.recentIdx)];
        if (picked) selectPlayer(picked, { scrollToChart: true });
      };
    });
  }

  let __playerSelectSeq = 0;

  function __isSamePlayerRef(a, b) {
    if (!a || !b) return false;
    const idA = String(a.id || "").trim();
    const idB = String(b.id || "").trim();
    if (idA && idB) return idA === idB;
    return Boolean(a.name && b.name && normName(a.name) === normName(b.name));
  }

  function __scrollPlayerToChart() {
    const run = () => {
      const tab = $("tab-player");
      const chart = $("sh-charts");
      const pdv = $("playerDetailsView");
      if (!tab || !chart || !pdv || !tab.classList.contains("active")) return;
      if (pdv.style.display === "none" || pdv.parentElement?.id === "tmPlayerMount") return;
      const reduce = typeof __ssPrefersReducedMotion === "function" ? __ssPrefersReducedMotion() : false;
      const y = Math.max(0, chart.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - 8);
      try {
        window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
      } catch (_) {
        window.scrollTo(0, y);
      }
    };
    requestAnimationFrame(() => setTimeout(run, 40));
  }

  async function selectPlayer(item, options = {}) {
    if (!item) return;
    __searchReqSeq++;
    clearTimeout(searchDebounce);
    // Fecha teclado/zoom automático do campo de busca ao escolher o atleta
    const activeEl = document.activeElement;
    if (activeEl && activeEl.tagName === "INPUT" && ($("playerSearchCard")?.contains(activeEl) || activeEl.id === "playerSearch")) {
      try { activeEl.blur(); } catch (_) {}
    }
    const reqSeq = ++__playerSelectSeq;
    const targetId = String(item.id || "").trim();
    const targetName = String(item.name || "").trim();

    saveRecentPlayer(item);
    if ($("autocompleteList")) $("autocompleteList").classList.remove("open");
    if ($("playerSearch")) $("playerSearch").value = targetName;
    venueFilter = "all";
    oppFilter = "all";
    selectedBarIdx = -1;
    if ($("shVenueSelect")) $("shVenueSelect").value = "all";
    if ($("shOppSelect")) $("shOppSelect").value = "all";

    const cachedHit = findCachedPlayerByIdOrName(targetId, targetName);
    let nextPlayerObj = null;

    if (cachedHit && Array.isArray(cachedHit.games) && cachedHit.games.length > 0) {
      nextPlayerObj = JSON.parse(JSON.stringify(cachedHit));
      if (targetId && String(nextPlayerObj.id || "") !== targetId) {
        nextPlayerObj.id = targetId;
        if (item.team) nextPlayerObj.team = item.team;
        if (item.pos && item.pos !== "-") nextPlayerObj.pos = item.pos;
        if (item.headshot) nextPlayerObj.headshot = item.headshot;
      }
      if ($("gamelogSource")) $("gamelogSource").textContent = "Cache / Atualizando";
    } else {
      const fb = Object.values(FALLBACK_PLAYERS || {}).find(p =>
        (targetId && String(p.id) === targetId) ||
        (!targetId && targetName && normName(p.name) === normName(targetName))
      );
      if (fb) {
        nextPlayerObj = JSON.parse(JSON.stringify(fb));
        if ($("gamelogSource")) $("gamelogSource").textContent = "Cache Local";
      } else {
        nextPlayerObj = {
          id: targetId,
          name: targetName,
          team: item.team || "NBA",
          pos: item.pos || "-",
          status: "Active",
          statusDetail: "Consultando status oficial...",
          headshot: item.headshot || (targetId ? getPlayerHeadshotUrl(targetId, "") : ""),
          teammatesOut: [],
          oppInfo: "Verifique o confronto na aba Jogos.",
          spread: 0,
          b2b: false,
          games: Array.isArray(item.games) ? JSON.parse(JSON.stringify(item.games)) : []
        };
      }
    }

    if (reqSeq !== __playerSelectSeq) return;
    currentPlayer = nextPlayerObj;

    if ($("playerEmptyLogoBox")) $("playerEmptyLogoBox").style.display = "none";
    if ($("playerDetailsView")) {
      $("playerDetailsView").style.display = "block";
      if (typeof __ssPlayDetailExpand === "function") __ssPlayDetailExpand($("playerDetailsView"));
    }
    // Sempre abre na sub-aba Gráficos ao escolher um jogador
    __activatePlayerSubtab("sh-charts", { animate: false });
    if (typeof __syncPlayerTabUiState === "function") __syncPlayerTabUiState();
    renderPlayer();
    suggestSafeLine();
    if (options.scrollToChart) __scrollPlayerToChart();
    await fetchLivePlayerGamelog(currentPlayer, reqSeq);
  }

  async function fetchLivePlayerGamelog(player, reqSeq = null) {
    if (!player || !player.id) return;
    const isUiTarget = reqSeq !== null || __isSamePlayerRef(currentPlayer, player);
    const isStale = () => isUiTarget && ((reqSeq !== null && reqSeq !== __playerSelectSeq) || !__isSamePlayerRef(currentPlayer, player));
    try {
      const [infoRes, logRes] = await Promise.allSettled([
        fetchFreshJson(`https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/${player.id}`),
        fetchFreshJson(`https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/${player.id}/gamelog`)
      ]);
      if (isStale()) return;

      if (infoRes.status === "fulfilled" && infoRes.value) {
        const info = infoRes.value;
        const ath = info.athlete || {};
        if (!ath.id || String(ath.id) === String(player.id)) {
          if (ath.displayName) player.name = ath.displayName;
          if (ath.team?.abbreviation) player.team = ath.team.abbreviation;
          if (ath.position?.abbreviation) player.pos = ath.position.abbreviation;
          if (ath.headshot?.href) player.headshot = ath.headshot.href;
          if (ath.jersey) player.jersey = ath.jersey;
          if (ath.age) player.age = ath.age;
          if (ath.displayHeight) player.height = ath.displayHeight;
          const inj = ath.injuries?.[0];
          if (inj) {
            player.status = inj.status || "Questionable";
            player.statusDetail = inj.shortComment || inj.longComment || `Relatório médico: ${inj.status}`;
          } else {
            player.status = "Active";
            player.statusDetail = "Sem lesão registrada no relatório oficial.";
          }
        }
      }
      if (isStale()) return;

      if (logRes.status === "fulfilled" && logRes.value) {
        const data = logRes.value;
        const names = data.names || [];
        const idxMin = names.indexOf("minutes");
        const idxPts = names.indexOf("points");
        const idxReb = names.indexOf("totalRebounds");
        const idxAst = names.indexOf("assists");
        const idxFg = names.indexOf("fieldGoalsMade-fieldGoalsAttempted");
        const idx3p = names.indexOf("threePointFieldGoalsMade-threePointFieldGoalsAttempted");
        const idxFt = names.indexOf("freeThrowsMade-freeThrowsAttempted");
        const idxStl = names.indexOf("steals");
        const idxBlk = names.indexOf("blocks");
        const idxTo = names.indexOf("turnovers");
        const idxPf = names.indexOf("fouls");
        const eventsMap = data.events || {};
        const parsed = [];

        for (const st of (data.seasonTypes || [])) {
          for (const cat of (st.categories || [])) {
            for (const ev of (cat.events || [])) {
              const stats = ev.stats || [];
              const meta = eventsMap[ev.eventId] || {};
              const fgParts = (stats[idxFg] || "0-0").split("-").map(Number);
              const tpParts = (stats[idx3p] || "0-0").split("-").map(Number);
              const ftParts = (idxFt >= 0 ? (stats[idxFt] || "0-0") : "0-0").split("-").map(Number);
              const dt = meta.gameDate ? new Date(meta.gameDate) : null;
              const dateStr = dt ? `${String(dt.getDate()).padStart(2,'0')}/${String(dt.getMonth()+1).padStart(2,'0')}` : "--/--";
              const oppAbbr = meta.opponent ? meta.opponent.abbreviation : "NBA";
              const isHome = meta.atVs !== "@";
              const mins = parseInt(stats[idxMin] || 0, 10);
              const scoreTxt = meta.score || "";
              parsed.push({
                eventId: String(ev.eventId || ""),
                date: dateStr,
                rawDate: dt ? dt.getTime() : 0,
                opp: `${isHome ? "vs" : "@"} ${oppAbbr}`,
                isHome,
                ot: /OT/i.test(scoreTxt) || mins >= 43,
                min: mins,
                pts: parseInt(stats[idxPts] || 0, 10),
                reb: parseInt(stats[idxReb] || 0, 10),
                ast: parseInt(stats[idxAst] || 0, 10),
                fgm: fgParts[0] || 0, fga: fgParts[1] || 0,
                tpm: tpParts[0] || 0, tpa: tpParts[1] || 0,
                ftm: ftParts[0] || 0, fta: ftParts[1] || 0,
                stl: parseInt(stats[idxStl] || 0, 10) || 0,
                blk: parseInt(stats[idxBlk] || 0, 10) || 0,
                to: parseInt(stats[idxTo] || 0, 10) || 0,
                pf: parseInt(stats[idxPf] || 0, 10) || 0
              });
            }
          }
        }

        const liveRec = (player.id && window.livePlayersById?.[String(player.id)]) || livePlayersMap[normName(player.name)];
        if (liveRec && liveRec.gameState === "in" && !liveRec.dnp) {
          const todayBrt = getBrtDateInfo(0).ddmm;
          const alreadyHasToday = parsed.some(g => g.date === todayBrt);
          const pTeam = (player.team || "").toUpperCase();
          const isHomeLive = liveRec.homeAbbr === pTeam;
          const oppLive = isHomeLive ? liveRec.awayAbbr : liveRec.homeAbbr;
          const liveGameRow = {
            date: todayBrt,
            rawDate: Date.now(),
            opp: `${isHomeLive ? "vs" : "@"} ${oppLive || "NBA"}`,
            isHome: isHomeLive,
            ot: false,
            min: parseInt(String(liveRec.min).split(":")[0], 10) || 0,
            pts: liveRec.pts || 0,
            reb: liveRec.reb || 0,
            ast: liveRec.ast || 0,
            fgm: liveRec.fgm || 0,
            fga: liveRec.fga || 0,
            tpm: liveRec.tpm || 0,
            tpa: liveRec.tpa || 0,
            stl: liveRec.stl || 0,
            blk: liveRec.blk || 0,
            to: liveRec.to || 0,
            pf: liveRec.pf || 0,
            isLiveGame: true
          };
          if (alreadyHasToday) {
            const idxT = parsed.findIndex(g => g.date === todayBrt);
            if (idxT >= 0) parsed[idxT] = liveGameRow;
          } else {
            parsed.unshift(liveGameRow);
          }
        }

        if (isStale()) return;
        if (parsed.length > 0) {
          parsed.sort((a, b) => b.rawDate - a.rawDate);
          player.games = parsed.slice(0, 20);
          if (player.games[0]?.rawDate) {
            const diffHrs = (Date.now() - player.games[0].rawDate) / 3600000;
            player.b2b = diffHrs > 8 && diffHrs < 32;
          }
          if (typeof playerGamelogCache !== "undefined" && player.id) {
            playerGamelogCache.set(String(player.id), JSON.parse(JSON.stringify(player)));
          }
          if (isUiTarget && $("gamelogSource")) $("gamelogSource").textContent = "LIVE";
        }
      }
      if (!isUiTarget || isStale()) return;
      renderPlayer();
      suggestSafeLine();
    } catch (_) {}
  }

  $("btnRefreshPlayer").onclick = async () => {
    const btn = $("btnRefreshPlayer");
    if (btn) { btn.classList.remove("is-synced-ok"); btn.classList.add("is-spinning"); }
    try {
      showToast("Sincronizando estatísticas...");
      await fetchLivePlayerGamelog(currentPlayer);
    } finally {
      if (btn) {
        btn.classList.remove("is-spinning");
        btn.classList.add("is-synced-ok");
        setTimeout(() => btn.classList.remove("is-synced-ok"), 1200);
      }
    }
  };

  // ===== TAB 2: GAMES & ANALYSIS (HOJE, AMANHÃ E MÊS INTEIRO POR DIA) =====
  let monthScheduleLoadedForKey = "";
  let monthScheduleLoading = false;
  let monthCachedGames = [];
  let monthCachedKey = "";
  try {
    const savedM = JSON.parse(localStorage.getItem("nba_pro_month_games_v1") || "null");
    if (savedM && savedM.monthKey && Array.isArray(savedM.games)) {
      monthCachedKey = savedM.monthKey;
      monthCachedGames = savedM.games;
      if (savedM.games.length > 0) {
        monthScheduleLoadedForKey = savedM.monthKey;
      }
    }
  } catch (_) {}
  let selectedMonthDayIso = getBrtDateInfo(0).iso; // Always opens on today's games in BRT

  function __getNbaSeasonRangeDates() {
    // Temporada NBA 2026-27 completa (Outubro/2026 a Abril/2027)
    const startIso = "2026-10-20";
    const endIso = "2027-04-18";
    const [sy, sm, sd] = startIso.split("-").map(Number);
    const [ey, em, ed] = endIso.split("-").map(Number);
    const cur = new Date(Date.UTC(sy, sm - 1, sd, 12, 0, 0));
    const endDt = new Date(Date.UTC(ey, em - 1, ed, 12, 0, 0));
    const list = [];
    while (cur <= endDt) {
      const yy = cur.getUTCFullYear();
      const mm = String(cur.getUTCMonth() + 1).padStart(2, "0");
      const dd = String(cur.getUTCDate()).padStart(2, "0");
      list.push({
        day: cur.getUTCDate(),
        yyyymmdd: `${yy}${mm}${dd}`,
        ddmm: `${dd}/${mm}`,
        iso: `${yy}-${mm}-${dd}`
      });
      cur.setUTCDate(cur.getUTCDate() + 1);
    }
    return {
      year: sy,
      month: sm,
      monthKey: "2026-27",
      startYyyymmdd: `${sy}${String(sm).padStart(2, "0")}${String(sd).padStart(2, "0")}`,
      endYyyymmdd: `${ey}${String(em).padStart(2, "0")}${String(ed).padStart(2, "0")}`,
      days: list
    };
  }

  function getCurrentBrtMonthDates(_refIso = "") {
    return __getNbaSeasonRangeDates();
  }

  function formatDayWeekdayBrt(isoStr) {
    if (!isoStr) return "";
    const [y, m, d] = isoStr.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    const wd = dt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "short" }).replace(".", "");
    return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")} • ${wd}`;
  }

  function __ssSeasonShort() {
    let key = "2026-27";
    try { key = getCurrentBrtMonthDates()?.monthKey || key; } catch (_) {}
    return String(key).split("-").map(p => p.slice(-2)).join("/");
  }

  // Cabeçalho da rodada (v96): tile de data + dia da semana + pill Hoje/Amanhã
  // + chips de jogos/LIVE/fixados. `liveBtnHtml` é o botão LIVE opcional à direita.
  function __ssDayHeaderHtml({ iso, isToday = false, isTomorrow = false, count = 0, liveCount = 0, pinnedCount = 0, liveBtnHtml = "" }) {
    const parts = String(iso || "").split("-").map(Number);
    const y = parts[0] || 2026, m = parts[1] || 1, d = parts[2] || 1;
    const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    const dayNum = String(d).padStart(2, "0");
    const monAbbr = dt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", month: "short" })
      .replace(".", "").trim().toUpperCase();
    const wdRaw = dt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "long" });
    const wdLong = wdRaw ? wdRaw.charAt(0).toUpperCase() + wdRaw.slice(1) : "";
    const safeCount = Math.max(0, Number(count) || 0);
    const safeLive = Math.max(0, Number(liveCount) || 0);
    const safePinned = Math.max(0, Number(pinnedCount) || 0);
    const countLabel = `${safeCount} ${safeCount === 1 ? "jogo" : "jogos"}`;
    const pinsLabel = `${safePinned} ${safePinned === 1 ? "fixado" : "fixados"}`;
    const pill = isToday
      ? `<span class="sf-day-pill is-today">Hoje</span>`
      : (isTomorrow ? `<span class="sf-day-pill is-tomorrow">Amanhã</span>` : "");
    return `
      <div class="sf-league-hdr">
        <div class="sf-league-left">
          <div class="sf-day-tile ${isToday ? "is-today" : ""}" aria-hidden="true">
            <span class="sf-day-num">${dayNum}</span>
            <span class="sf-day-mon">${__escHtml(monAbbr)}</span>
          </div>
          <div class="sf-day-info">
            <div class="sf-day-title-row">
              <span class="sf-league-title">${__escHtml(wdLong)}</span>
              ${pill}
            </div>
            <div class="sf-day-sub-row">
              <span class="sf-day-games-chip">${ICO.ball}<span class="gm-day-count">${countLabel}</span></span>
              <span class="sf-day-live-chip gm-day-live-chip"${safeLive > 0 ? "" : " hidden"}><span class="gm-cal-live-dot"></span><span class="gm-day-live-text">${safeLive} LIVE</span></span>
              <span class="sf-day-pins gm-day-pins"${safePinned > 0 ? "" : " hidden"}>${pinsLabel}</span>
              <span class="sf-day-season">NBA • ${__escHtml(__ssSeasonShort())}</span>
            </div>
          </div>
        </div>
        ${liveBtnHtml || ""}
      </div>
    `;
  }

  function updateDateFilterLabels() {
    const d0 = getBrtDateInfo(0);
    const d1 = getBrtDateInfo(1);
    const mInfo = getCurrentBrtMonthDates();
    if ($("chipDateToday")) $("chipDateToday").textContent = `Hoje (${d0.ddmm})`;
    if ($("chipDateTomorrow")) $("chipDateTomorrow").textContent = `Amanhã (${d1.ddmm})`;
    if ($("chipDateMonth")) $("chipDateMonth").textContent = `Mês (${String(mInfo.month).padStart(2, "0")}/${String(mInfo.year).slice(-2)})`;
  }

  let monthFetchedDaysCount = 0;
  let monthTotalDaysCount = 0;

  const __singleDayFetchInFlight = new Set();

  async function __fetchSingleDayScoreboard(isoDay) {
    if (!isoDay || !/^\d{4}-\d{2}-\d{2}$/.test(isoDay)) return;
    if (__singleDayFetchInFlight.has(isoDay)) return;
    __singleDayFetchInFlight.add(isoDay);
    try {
      const ymd = isoDay.replace(/-/g, "");
      // ESPN (host CORS) rejeita intervalo de datas (HTTP 400); busca dia anterior, dia e posterior.
      const [yy, mm, dd] = isoDay.split("-").map(Number);
      const fmtYmd = (d) => `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
      const dayYmds = [-1, 0, 1].map((delta) => fmtYmd(new Date(Date.UTC(yy, mm - 1, dd + delta, 12, 0, 0))));
      const dayResults = await Promise.allSettled(
        dayYmds.map(dayYmd => fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates=${dayYmd}`))
      );
      const evs = [];
      const seenDayEvs = new Set();
      dayResults.forEach(r => {
        if (r.status !== "fulfilled" || !r.value) return;
        (r.value.events || []).forEach(ev => {
          const k = String(ev?.id || "");
          if (k && seenDayEvs.has(k)) return;
          if (k) seenDayEvs.add(k);
          evs.push(ev);
        });
      });
      if (evs.length > 0) {
        const mInfoNow = getCurrentBrtMonthDates();
        const mMap = new Map();
        if (monthCachedKey === mInfoNow.monthKey && Array.isArray(monthCachedGames)) {
          monthCachedGames.forEach(g => { if (g && g.eventId) mMap.set(String(g.eventId), g); });
        }
        const gMap = new Map();
        (gamesData || []).forEach(g => { if (g && g.eventId) gMap.set(String(g.eventId), g); });

        evs.forEach(ev => {
          const evKey = String(ev.id || "");
          if (!evKey) return;
          const gObj = parseEspnEventToGame(ev, `day-${ymd}`, "month");
          gMap.set(evKey, gObj);
          if (gObj.brtDayIso) {
            mMap.set(evKey, gObj);
          }
        });

        gamesData = Array.from(gMap.values());
        try { localStorage.setItem("nba_pro_today_games_v1", JSON.stringify(gamesData)); } catch (_) {}

        if (mMap.size > 0) {
          monthCachedKey = mInfoNow.monthKey;
          monthCachedGames = Array.from(mMap.values()).sort((a, b) => {
            const da = a.brtDayIso || "9999-99-99";
            const db = b.brtDayIso || "9999-99-99";
            if (da !== db) return da.localeCompare(db);
            return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
          });
          try {
            localStorage.setItem("nba_pro_month_games_v1", JSON.stringify({ monthKey: mInfoNow.monthKey, games: monthCachedGames }));
          } catch (_) {}
        }
      }
    } catch (_) {
    } finally {
      __singleDayFetchInFlight.delete(isoDay);
      if (gameDateFilter === "month") renderGames();
    }
  }

  let __monthSyncLastAttemptTs = 0;
  let __monthSyncLastAttemptKey = "";

  function __compactGamesForStorage(list) {
    return (Array.isArray(list) ? list : []).map(g => ({
      id: g.id,
      eventId: g.eventId,
      dateBucket: g.dateBucket,
      brtDayIso: g.brtDayIso,
      timeBRT: g.timeBRT,
      gameState: g.gameState,
      scoreLine: g.scoreLine,
      clockLabel: g.clockLabel,
      liveScore: g.liveScore,
      away: g.away,
      home: g.home,
      awayAbbr: g.awayAbbr,
      homeAbbr: g.homeAbbr,
      awayId: g.awayId,
      homeId: g.homeId,
      awayLogo: g.awayLogo,
      homeLogo: g.homeLogo,
      spread: g.spread,
      spreadNum: g.spreadNum,
      ou: g.ou
    }));
  }

  async function syncMonthEspnGames(force = false, _refIso = "") {
    if (monthScheduleLoading) return;
    const mInfo = getCurrentBrtMonthDates();
    const d0Iso = getBrtDateInfo(0).iso;
    const curMonthPrefix = d0Iso.slice(0, 7);
    const nowMs = Date.now();

    const cachedList = (monthCachedKey === mInfo.monthKey && Array.isArray(monthCachedGames)) ? monthCachedGames : [];
    const distinctCachedDays = new Set(cachedList.map(g => g.brtDayIso).filter(Boolean));
    const hasSeasonCoverage = distinctCachedDays.size >= 110;

    if (!force && monthScheduleLoadedForKey === mInfo.monthKey && hasSeasonCoverage) {
      return;
    }
    if (!force && __monthSyncLastAttemptKey === mInfo.monthKey && (nowMs - __monthSyncLastAttemptTs) < 45000) {
      return;
    }

    __monthSyncLastAttemptTs = nowMs;
    __monthSyncLastAttemptKey = mInfo.monthKey;
    monthScheduleLoading = true;
    monthFetchedDaysCount = 0;
    monthTotalDaysCount = mInfo.days.length;

    try {
      const mapByEv = new Map();
      cachedList.forEach(g => {
        if (g && g.eventId) mapByEv.set(String(g.eventId), g);
      });
      (gamesData || []).forEach(g => {
        if (g && g.eventId) mapByEv.set(String(g.eventId), g);
      });

      // Agrupa os dias da temporada por mês (apenas 7 blocos: Out..Abr, ~4x mais rápido)
      const byMonthMap = new Map();
      mInfo.days.forEach(d => {
        const mk = d.iso.slice(0, 7);
        if (!byMonthMap.has(mk)) byMonthMap.set(mk, []);
        byMonthMap.get(mk).push(d);
      });

      // Conta quantos dias já temos em cache por mês para pular meses já completos
      const cachedDaysByMonth = new Map();
      mapByEv.forEach(g => {
        const iso = g.brtDayIso || "";
        if (iso.length >= 7) {
          const mk = iso.slice(0, 7);
          if (!cachedDaysByMonth.has(mk)) cachedDaysByMonth.set(mk, new Set());
          cachedDaysByMonth.get(mk).add(iso);
        }
      });

      const d0Ts = new Date(d0Iso + "T12:00:00Z").getTime();
      const monthChunks = Array.from(byMonthMap.entries())
        .map(([mk, daysArr]) => ({ mk, days: daysArr }))
        .filter(({ mk, days }) => {
          if (force) return true;
          if (mk === curMonthPrefix) return true; // Mês atual sempre atualiza placares recentes
          const haveDays = cachedDaysByMonth.get(mk)?.size || 0;
          const minNeeded = days.length >= 25 ? 18 : 8;
          return haveDays < minNeeded;
        })
        .sort((a, b) => {
          if (a.mk === curMonthPrefix) return -1;
          if (b.mk === curMonthPrefix) return 1;
          const midA = new Date(a.days[Math.floor(a.days.length / 2)].iso + "T12:00:00Z").getTime();
          const midB = new Date(b.days[Math.floor(b.days.length / 2)].iso + "T12:00:00Z").getTime();
          return Math.abs(midA - d0Ts) - Math.abs(midB - d0Ts);
        });

      const commitProgress = (saveToDisk = false) => {
        const sortedBatch = Array.from(mapByEv.values()).sort((a, b) => {
          const da = a.brtDayIso || "9999-99-99";
          const db = b.brtDayIso || "9999-99-99";
          if (da !== db) return da.localeCompare(db);
          return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
        });
        if (sortedBatch.length > 0) {
          monthCachedKey = mInfo.monthKey;
          monthCachedGames = sortedBatch;
          monthScheduleLoadedForKey = mInfo.monthKey;
          if (saveToDisk) {
            try {
              localStorage.setItem("nba_pro_month_games_v1", JSON.stringify({
                monthKey: mInfo.monthKey,
                games: __compactGamesForStorage(sortedBatch)
              }));
            } catch (_) {}
          }
        }
        if (gameDateFilter === "month" && $("tab-games")?.classList.contains("active")) {
          renderGames();
        }
      };

      const ingestEvents = (evs) => {
        evs.forEach(ev => {
          const evKey = String(ev.id || "");
          if (!evKey) return;
          mapByEv.set(evKey, parseEspnEventToGame(ev, "s2627", "month"));
        });
      };

      // A API da ESPN no host CORS rejeita intervalos (dates=inicio-fim → HTTP 400),
      // então buscamos dia a dia com concorrência limitada.
      const fetchDayEvents = async (ymd) => {
        const data = await fetchFreshJson(
          `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates=${ymd}`
        );
        return Array.isArray(data?.events) ? data.events : [];
      };

      const fetchDaysEvents = async (daysArr, concurrency = 5) => {
        const out = [];
        const queue = daysArr.slice();
        const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
          while (queue.length) {
            const day = queue.shift();
            try {
              const evs = await fetchDayEvents(typeof day === "string" ? day : day.yyyymmdd);
              evs.forEach(ev => out.push(ev));
            } catch (_) {}
          }
        });
        await Promise.allSettled(workers);
        return out;
      };

      const CONCURRENCY = 2;
      for (let i = 0; i < monthChunks.length; i += CONCURRENCY) {
        const batch = monthChunks.slice(i, i + CONCURRENCY);
        await Promise.allSettled(batch.map(async (mc) => {
          try {
            const evs = await fetchDaysEvents(mc.days, 5);
            ingestEvents(evs);
          } catch (_) {}
          monthFetchedDaysCount = Math.min(mInfo.days.length, monthFetchedDaysCount + mc.days.length);
        }));
        commitProgress(false);
      }

      monthScheduleLoading = false;
      commitProgress(true);
      renderTrends();
      renderSavedTickets();
    } catch (_) {
      monthScheduleLoading = false;
      if (gameDateFilter === "month") renderGames();
    } finally {
      if (monthScheduleLoading) {
        monthScheduleLoading = false;
        if (gameDateFilter === "month") renderGames();
      }
    }
  }

  if ($("gameDateFilters")) {
    $("gameDateFilters").querySelectorAll("button").forEach(b => {
      b.onclick = async () => {
        $("gameDateFilters").querySelectorAll("button").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        gameDateFilter = b.dataset.df;
        renderGames();
        if (gameDateFilter === "month") {
          await syncMonthEspnGames(false);
        }
      };
    });
  }


  // ===== LIVE SINGLE-BASKET ANIMATION (+1 / +2 / +3 PER PLAY) =====
  const prevScoresByEvent = {};
  const lastPlayIdByEvent = {};
  const activeScoreFlashes = {}; // key -> { away?: { basketPts, flashSeq, expiresAt }, home?: { ... } }
  const prevModalScoresByEvent = {};
  const lastModalPlayIdByEvent = {};
  const activeModalScoreFlashes = {}; // dedicated modal flash state so list sync never steals/expires it
  let globalScoreFlashSeq = 0;

  function __setSideFlash(store, dedupeStore, eventKey, side, rawPts, playId = "") {
    if (!eventKey || (side !== "away" && side !== "home")) return;
    const basketPts = Math.min(3, Math.max(1, Math.round(Number(rawPts) || 0)));
    if (!basketPts) return;
    const pidKey = `${eventKey}:${side}`;
    if (playId && dedupeStore[pidKey] === playId) return;
    if (playId) dedupeStore[pidKey] = playId;
    globalScoreFlashSeq += 1;
    if (!store[eventKey]) store[eventKey] = {};
    store[eventKey][side] = {
      basketPts,
      flashSeq: globalScoreFlashSeq,
      expiresAt: Date.now() + 2500
    };
  }

  function __readSideFlashes(store, eventKey) {
    const entry = store[eventKey];
    if (!entry) return null;
    const now = Date.now();
    const out = {};
    if (entry.away && now <= entry.away.expiresAt) out.away = entry.away;
    else delete entry.away;
    if (entry.home && now <= entry.home.expiresAt) out.home = entry.home;
    else delete entry.home;
    if (!out.away && !out.home) {
      delete store[eventKey];
      return null;
    }
    return out;
  }

  function triggerModalBasketFlash(eventKey, side, rawPts, playId = "") {
    __setSideFlash(activeModalScoreFlashes, lastModalPlayIdByEvent, eventKey, side, rawPts, playId);
  }

  function getActiveModalScoreFlash(eventKey) {
    return __readSideFlashes(activeModalScoreFlashes, eventKey);
  }

  function triggerSingleBasketFlash(eventKey, side, rawPts, playId = "") {
    __setSideFlash(activeScoreFlashes, lastPlayIdByEvent, eventKey, side, rawPts, playId);
  }

  function recordScoreDelta(eventKey, awayPtsNum, homePtsNum) {
    if (!eventKey || Number.isNaN(awayPtsNum) || Number.isNaN(homePtsNum)) return;
    const prev = prevScoresByEvent[eventKey];
    if (prev) {
      const dAway = awayPtsNum - prev.away;
      const dHome = homePtsNum - prev.home;
      if (dAway === 0 && dHome === 0) return;
      if (dAway > 0) {
        triggerSingleBasketFlash(eventKey, "away", dAway <= 3 ? dAway : 2, `sc-${awayPtsNum}-${homePtsNum}-a`);
      }
      if (dHome > 0) {
        triggerSingleBasketFlash(eventKey, "home", dHome <= 3 ? dHome : 2, `sc-${awayPtsNum}-${homePtsNum}-h`);
      }
    }
    prevScoresByEvent[eventKey] = { away: awayPtsNum, home: homePtsNum };
  }

  function getActiveScoreFlash(eventKey) {
    return __readSideFlashes(activeScoreFlashes, eventKey);
  }

  function renderAnimatedScoreSideHtml(ptsStr, basketPts, flashSeq = 0, side = "away") {
    const hasBasket = basketPts > 0;
    const flashCls = hasBasket ? "just-scored" : "";
    const dirCls = side === "home" ? "is-from-left" : "is-from-right";
    const ballSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#F97316" stroke="#18181B" stroke-width="1.2"/><path d="M1.8 12h20.4M12 1.8v20.4M4.8 4.8c3.6 3.2 3.6 11.2 0 14.4M19.2 4.8c-3.6 3.2-3.6 11.2 0 14.4" fill="none" stroke="#18181B" stroke-width="1.45" stroke-linecap="round"/></svg>`;
    const ballHtml = hasBasket
      ? `<span class="score-ball-pop ${dirCls}" data-fseq="${flashSeq}">${ballSvg}</span>`
      : "";
    const popHtml = hasBasket
      ? `<span class="score-delta-pop" data-fseq="${flashSeq}">+${basketPts}</span>`
      : "";
    return `<span class="score-num-wrap">${ballHtml}${popHtml}<span class="score-num-val ${flashCls}" data-fseq="${flashSeq}">${ptsStr}</span></span>`;
  }

  function shortTeamDisplay(fullName, abbr) {
    if (!fullName) return abbr || "";
    const parts = String(fullName).trim().split(/\s+/);
    if (parts.length >= 2) {
      const last = parts[parts.length - 1];
      if (last === "Blazers" && parts.length >= 3) return "Trail Blazers";
      return last;
    }
    return fullName;
  }

  function compactClockStatus(clockText, isFinal, isLive) {
    if (isFinal) return "FT";
    if (!isLive) return "-";
    const txt = String(clockText || "").trim();
    if (/half/i.test(txt)) return "HT";
    if (/end of 1st/i.test(txt)) return "Fim Q1";
    if (/end of 3rd/i.test(txt)) return "Fim Q3";
    const m = txt.match(/(\d+:\d+|\d+\.\d+)\s*-\s*(\d)(?:st|nd|rd|th)/i);
    if (m) return `Q${m[2]} ${m[1]}`;
    const mOt = txt.match(/(\d+:\d+|\d+\.\d+)\s*-\s*(\d*OT)/i);
    if (mOt) return `${mOt[2]} ${mOt[1]}`;
    return txt.length > 10 ? txt.slice(0, 10) : (txt || "LIVE");
  }


  // ===== V44: PONTE VISUAL ENTRE BILHETES E JOGOS =====
  function __resolveLegTeamAbbrForGameMatch(lg, liveInfo) {
    if (liveInfo && (liveInfo.awayAbbr || liveInfo.homeAbbr)) {
      return [
        __resolveGameTeamAbbr(liveInfo.awayAbbr, liveInfo.awayName),
        __resolveGameTeamAbbr(liveInfo.homeAbbr, liveInfo.homeName)
      ].filter(Boolean);
    }
    if (lg?.matchup && (lg.matchup.awayAbbr || lg.matchup.homeAbbr)) {
      return [
        __resolveGameTeamAbbr(lg.matchup.awayAbbr, lg.matchup.awayName),
        __resolveGameTeamAbbr(lg.matchup.homeAbbr, lg.matchup.homeName)
      ].filter(Boolean);
    }
    const explicit = __resolveGameTeamAbbr(lg?.teamAbbr, (lg?.player || "").match(/\(([A-Z]{2,4})\)/i)?.[1] || "");
    if (explicit) return [explicit];

    const cleanP = normName(String(lg?.player || "").replace(/\([^\x29]+\)/g, "").trim());
    if (cleanP) {
      const pool = (Array.isArray(trendsPool) && trendsPool.length ? trendsPool : Object.values(FALLBACK_PLAYERS || {}));
      const foundP = pool.find(pl => pl && normName(pl.name) === cleanP);
      if (foundP?.team) {
        const ab = __resolveGameTeamAbbr(foundP.team, foundP.team);
        if (ab) return [ab];
      }
    }
    return [];
  }

  function __getSavedTicketsSummaryForGame(g) {
    if (!g || !Array.isArray(savedTickets) || !savedTickets.length) return null;
    const gAway = __resolveGameTeamAbbr(g.awayAbbr, g.away);
    const gHome = __resolveGameTeamAbbr(g.homeAbbr, g.home);
    if (!gAway && !gHome) return null;

    const matchedLegs = [];
    const matchedTicketIds = new Set();

    savedTickets.forEach((tk, tIdx) => {
      if (!tk || !Array.isArray(tk.legs)) return;
      tk.legs.forEach((lg) => {
        const live = typeof findLiveStatForLeg === "function" ? findLiveStatForLeg(lg, tk) : null;
        const legAbbrs = __resolveLegTeamAbbrForGameMatch(lg, live);
        const hitsGame = legAbbrs.some(ab => (gAway && ab === gAway) || (gHome && ab === gHome));
        if (!hitsGame) return;

        if (live && live.awayAbbr && live.homeAbbr) {
          const lA = __resolveGameTeamAbbr(live.awayAbbr, "");
          const lH = __resolveGameTeamAbbr(live.homeAbbr, "");
          if (lA && lH && gAway && gHome && !((lA === gAway && lH === gHome) || (lA === gHome && lH === gAway))) {
            return;
          }
        }

        const status = typeof computeAutoStatus === "function" ? computeAutoStatus(lg, live) : "pending";
        matchedTicketIds.add(String(tk.id || tIdx));
        matchedLegs.push({
          ticketId: String(tk.id || tIdx),
          leg: lg,
          live: live || lg.lastLive || null,
          status
        });
      });
    });

    if (!matchedLegs.length) return null;
    const greens = matchedLegs.filter(x => x.status === "green").length;
    const reds = matchedLegs.filter(x => x.status === "red").length;
    const pending = matchedLegs.length - greens - reds;
    const tone = reds > 0 && pending === 0 ? "red" : (pending === 0 && greens === matchedLegs.length ? "green" : (greens > 0 ? "green" : "pending"));

    return {
      ticketCount: matchedTicketIds.size,
      legs: matchedLegs,
      greens,
      reds,
      pending,
      tone
    };
  }

  function __buildMatchModalTicketsBannerHtml(g) {
    return "";
    const info = __getSavedTicketsSummaryForGame(g);
    if (!info || !info.legs.length) return "";
    const shortLabels = {
      pts: "PTS", reb: "REB", ast: "AST",
      pra: "P+R+A", pr: "P+R", pa: "P+A", ra: "R+A",
      three: "3PT", two: "2PT", dd: "DD", total: "TOT"
    };
    const titleTxt = info.ticketCount === 1
      ? `1 Bilhete neste jogo (${info.greens}/${info.legs.length})`
      : `${info.ticketCount} Bilhetes neste jogo (${info.greens}/${info.legs.length})`;

    const itemsHtml = info.legs.map(({ leg, live, status }) => {
      const unit = shortLabels[leg.statKey] || "PTS";
      const rowCls = status === "green" ? "is-green" : (status === "red" ? "is-red" : "");
      const progTxt = live && live.val != null ? `${live.val}/${leg.line} ${unit}` : `Linha ${leg.line} ${unit}`;
      const dotHtml = status === "green"
        ? __tkStatusDotHtml("green")
        : status === "red"
          ? __tkStatusDotHtml("red")
          : (live && live.state === "in")
            ? __tkStatusDotHtml("live")
            : __tkStatusDotHtml("pre");
      const cleanMkt = String(leg.market || "").replace(/\bPRA\b/g, "Pts+Reb+Ast");
      return `
        <div class="md-tk-leg-item ${rowCls}">
          <div class="md-tk-leg-left">
            <div class="md-tk-leg-pl">${leg.player}</div>
            <div class="md-tk-leg-mkt">${cleanMkt}</div>
          </div>
          <div class="md-tk-leg-right">
            <span class="md-tk-leg-prog">${progTxt}</span>
            ${dotHtml}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="md-tk-strip">
        <div class="md-tk-strip-hdr">
          <span class="md-tk-strip-title">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V6z"/></svg>
            <span>${titleTxt}</span>
          </span>
          <button type="button" class="md-tk-jump-btn" id="btnMdJumpToTickets">Ver Bilhetes ›</button>
        </div>
        <div class="md-tk-legs-row">${itemsHtml}</div>
      </div>
    `;
  }

  // ----- FIXAR JOGOS FAVORITOS NO TOPO (v90 — localStorage) -----
  const PINNED_GAMES_KEY = "ss_pinned_games_v1";

  function __getGamePinKey(g) {
    if (!g) return "";
    const day = String(g.brtDayIso || "").trim();
    const a = String(g.awayAbbr || findTeamInText(g.away)?.abbr || g.away || "").toUpperCase().trim();
    const h = String(g.homeAbbr || findTeamInText(g.home)?.abbr || g.home || "").toUpperCase().trim();
    if (day && a && h) return `${day}_${a}_${h}`;
    return String(g.eventId || g.id || `${a}_${h}`).trim();
  }

  function __getPinnedGamesList() {
    try {
      const arr = JSON.parse(localStorage.getItem(PINNED_GAMES_KEY) || "[]");
      return Array.isArray(arr) ? arr.map(String).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }

  function __isGamePinned(g) {
    const k = __getGamePinKey(g);
    if (!k) return false;
    const set = new Set(__getPinnedGamesList());
    return set.has(k) || (g.id && set.has(String(g.id))) || (g.eventId && set.has(String(g.eventId)));
  }

  function __togglePinnedGame(pinKey) {
    const k = String(pinKey || "").trim();
    if (!k) return false;
    const list = __getPinnedGamesList();
    const idx = list.indexOf(k);
    let nowPinned = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      nowPinned = false;
    } else {
      list.unshift(k);
      nowPinned = true;
    }
    try {
      localStorage.setItem(PINNED_GAMES_KEY, JSON.stringify(list.slice(0, 60)));
    } catch (_) {}
    return nowPinned;
  }

  function __sortGamesWithPinnedFirst(gamesArr) {
    if (!Array.isArray(gamesArr) || gamesArr.length <= 1) return gamesArr || [];
    const stateOrder = (st) => (st === "in" ? 0 : (st === "pre" ? 1 : 2));
    return [...gamesArr].sort((a, b) => {
      const pa = __isGamePinned(a) ? 0 : 1;
      const pb = __isGamePinned(b) ? 0 : 1;
      if (pa !== pb) return pa - pb;
      const sa = stateOrder(a.gameState);
      const sb = stateOrder(b.gameState);
      if (sa !== sb) return sa - sb;
      return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
    });
  }

  function renderGameCardHtml(g) {
    const awayLogo = g.awayLogo || getTeamLogoUrl(g.awayAbbr || g.away);
    const homeLogo = g.homeLogo || getTeamLogoUrl(g.homeAbbr || g.home);
    const hasStarted = (g.gameState && g.gameState !== "pre") || Boolean(g.liveScore);
    const isFinal = hasStarted && (g.gameState === "post" || /final/i.test(g.clockLabel || g.liveScore || ""));
    const isLive = hasStarted && !isFinal;

    let scoreText = g.scoreLine || "";
    let clockText = g.clockLabel || "";
    if (hasStarted && !scoreText && g.liveScore) {
      const m = g.liveScore.match(/^([^(]+)\(([^)]+)\)/);
      if (m) {
        scoreText = m[1].trim();
        clockText = m[2].trim();
      } else {
        scoreText = g.liveScore;
      }
    }

    const timeMain = (g.timeBRT || "").replace(/\s*BRT$/i, "").trim() || "--:--";
    const statusLbl = compactClockStatus(clockText, isFinal, isLive);
    const awayShort = shortTeamDisplay(g.away, g.awayAbbr);
    const homeShort = shortTeamDisplay(g.home, g.homeAbbr);

    let awayScoreHtml = "";
    let homeScoreHtml = "";
    let awayMuted = false;
    let homeMuted = false;

    if (hasStarted) {
      const parts = (scoreText || "0 – 0").split(/[–-]/).map(s => s.trim());
      const aStr = parts[0] ?? "0";
      const hStr = parts[1] ?? "0";
      const aNum = parseInt(aStr, 10) || 0;
      const hNum = parseInt(hStr, 10) || 0;
      if (isFinal || isLive) {
        if (aNum < hNum) awayMuted = true;
        else if (hNum < aNum) homeMuted = true;
      }
      const key = String(g.eventId || g.id || `${g.awayAbbr}-${g.homeAbbr}`);
      const fl = isLive ? getActiveScoreFlash(key) : null;
      const awayBasket = fl?.away?.basketPts || 0;
      const homeBasket = fl?.home?.basketPts || 0;
      awayScoreHtml = isLive ? renderAnimatedScoreSideHtml(aStr, awayBasket, fl?.away?.flashSeq || 0, "home") : aStr;
      homeScoreHtml = isLive ? renderAnimatedScoreSideHtml(hStr, homeBasket, fl?.home?.flashSeq || 0, "home") : hStr;
    }

    const toEntry = (isLive && g.eventId) ? __liveTimeoutStateCache.get(String(g.eventId))?.state : null;
    const pauseBadgeHtml = (isLive && toEntry?.pauseInfo && toEntry.pauseInfo.kind !== "break")
      ? `<span class="sf-live-pause-badge ${toEntry.pauseInfo.kind === 'review' ? 'is-review' : ''}"><svg class="sf-pause-svg" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1" width="2.5" height="8" rx="1"/><rect x="6" y="1" width="2.5" height="8" rx="1"/></svg><span>${toEntry.pauseInfo.badge}</span></span>`
      : "";
    const toMiniHtml = "";

    const pinKey = __getGamePinKey(g);
    const isPinned = __isGamePinned(g);

    return `
      <div role="button" tabindex="0" class="sf-match-row ${isPinned ? 'is-pinned-row' : ''} ${isLive ? 'is-live-row' : (isFinal ? 'is-final-row' : 'is-pre-row')}" data-open-match="${g.id}">
        <div class="sf-time-col">
          <span class="sf-time-main">${timeMain}</span>
          <span class="sf-time-status ${isLive ? 'is-live' : ''}">${statusLbl}</span>
          ${pauseBadgeHtml}
        </div>
        <div class="sf-teams-col">
          <div class="sf-team-line">
            ${awayLogo ? `<img src="${awayLogo}" alt="" decoding="async" />` : ''}
            <span class="sf-team-name ${awayMuted ? 'is-muted' : ''}">${awayShort}</span>
          </div>
          <div class="sf-team-line">
            ${homeLogo ? `<img src="${homeLogo}" alt="" decoding="async" />` : ''}
            <span class="sf-team-name ${homeMuted ? 'is-muted' : ''}">@ ${homeShort}</span>
          </div>
          ${toMiniHtml}
        </div>
        <div class="sf-scores-col">
          ${hasStarted ? `
            <span class="sf-score-line ${isLive ? 'is-live' : ''} ${awayMuted ? 'is-muted' : ''}">${awayScoreHtml}</span>
            <span class="sf-score-line ${isLive ? 'is-live' : ''} ${homeMuted ? 'is-muted' : ''}">${homeScoreHtml}</span>
          ` : ''}
        </div>
        <button type="button" class="sf-pin-btn ${isPinned ? 'is-pinned' : ''}" data-pin-game="${pinKey}" aria-label="${isPinned ? 'Desafixar jogo do topo' : 'Fixar jogo no topo'}" title="${isPinned ? 'Desafixar do topo' : 'Fixar no topo'}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </button>
        <div class="sf-chevron">›</div>
      </div>
    `;
  }

  function __patchGamesListInPlace(listEl, htmlOut) {
    if (!listEl || !listEl.children.length) return false;
    try {
      const tpl = document.createElement("template");
      tpl.innerHTML = htmlOut;
      const nextFrag = tpl.content;

      const curRows = Array.from(listEl.querySelectorAll(".sf-match-row[data-open-match]"));
      const nextRows = Array.from(nextFrag.querySelectorAll(".sf-match-row[data-open-match]"));
      if (!curRows.length || curRows.length !== nextRows.length) return false;

      // Confirma mesma data ativa no calendário (se existir)
      const curActiveDay = listEl.querySelector(".gm-cal-day.active")?.dataset?.calDay || "";
      const nextActiveDay = nextFrag.querySelector(".gm-cal-day.active")?.dataset?.calDay || "";
      if (curActiveDay !== nextActiveDay) return false;

      // Confirma mesma sequência exata de jogos
      for (let i = 0; i < curRows.length; i++) {
        if (curRows[i].dataset.openMatch !== nextRows[i].dataset.openMatch) return false;
      }

      // Atualiza contadores do cabeçalho do dia sem destruir a lista
      const patchDayCounters = (selector, mode = "text") => {
        const curEls = listEl.querySelectorAll(selector);
        const nextEls = nextFrag.querySelectorAll(selector);
        if (curEls.length !== nextEls.length) return;
        for (let i = 0; i < curEls.length; i++) {
          const curEl = curEls[i];
          const nextEl = nextEls[i];
          if (curEl.hidden !== nextEl.hidden) curEl.hidden = nextEl.hidden;
          if (mode === "html") {
            if (curEl.innerHTML !== nextEl.innerHTML) curEl.innerHTML = nextEl.innerHTML;
          } else if (curEl.textContent !== nextEl.textContent) {
            curEl.textContent = nextEl.textContent;
          }
        }
      };
      patchDayCounters(".gm-day-count");
      patchDayCounters(".gm-day-live-chip", "html");
      patchDayCounters(".gm-day-pins");
      const curLivePill = listEl.querySelector(".gm-live-pill");
      const nextLivePill = nextFrag.querySelector(".gm-live-pill");
      if (curLivePill && nextLivePill && curLivePill.innerHTML !== nextLivePill.innerHTML) {
        curLivePill.innerHTML = nextLivePill.innerHTML;
      }

      // Atualiza apenas relógio, placar e classe muted em cada card que realmente mudou
      for (let i = 0; i < curRows.length; i++) {
        const cr = curRows[i];
        const nr = nextRows[i];
        const keepStagger = cr.classList.contains("ss-stagger-item");
        const nextCls = keepStagger ? `${nr.className} ss-stagger-item` : nr.className;
        if (cr.className !== nextCls) cr.className = nextCls;

        const cTime = cr.querySelector(".sf-time-col");
        const nTime = nr.querySelector(".sf-time-col");
        if (cTime && nTime && cTime.innerHTML !== nTime.innerHTML) {
          cTime.innerHTML = nTime.innerHTML;
        }

        const cScore = cr.querySelector(".sf-scores-col");
        const nScore = nr.querySelector(".sf-scores-col");
        if (cScore && nScore && cScore.innerHTML !== nScore.innerHTML) {
          cScore.innerHTML = nScore.innerHTML;
        }

        const cNames = cr.querySelectorAll(".sf-team-name");
        const nNames = nr.querySelectorAll(".sf-team-name");
        if (cNames.length === nNames.length) {
          for (let j = 0; j < cNames.length; j++) {
            if (cNames[j].className !== nNames[j].className) {
              cNames[j].className = nNames[j].className;
            }
          }
        }
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function renderGames() {
    updateDateFilterLabels();
    const d0 = getBrtDateInfo(0);
    const d1 = getBrtDateInfo(1);
    const list = $("gamesList");

    if (gameDateFilter === "month") {
      const activeRefIso = (selectedMonthDayIso && selectedMonthDayIso !== "all") ? selectedMonthDayIso : d0.iso;
      const mInfo = getCurrentBrtMonthDates(activeRefIso);

      // Mescla monthCachedGames com gamesData sem duplicar eventos
      const mergedMap = new Map();
      if (monthCachedKey === mInfo.monthKey && Array.isArray(monthCachedGames)) {
        monthCachedGames.forEach(g => {
          if (g && g.brtDayIso) {
            const k = String(g.eventId || g.id || `${g.brtDayIso}_${g.awayAbbr}_${g.homeAbbr}`);
            mergedMap.set(k, g);
          }
        });
      }
      (gamesData || []).forEach(g => {
        if (g && g.brtDayIso) {
          const k = String(g.eventId || g.id || `${g.brtDayIso}_${g.awayAbbr}_${g.homeAbbr}`);
          const prev = mergedMap.get(k);
          mergedMap.set(k, prev ? { ...prev, ...g, brtDayIso: g.brtDayIso || prev.brtDayIso } : g);
        }
      });

      const allDatedGames = Array.from(mergedMap.values());
      const byDay = new Map();
      mInfo.days.forEach(dayObj => byDay.set(dayObj.iso, []));
      allDatedGames.forEach(g => {
        const key = g.brtDayIso;
        if (byDay.has(key)) byDay.get(key).push(g);
      });

      // Ordena dentro de cada dia: Fixados no topo -> Ao Vivo -> Agendados -> Finalizados (por horário)
      for (const [isoDay, arr] of byDay.entries()) {
        byDay.set(isoDay, __sortGamesWithPinnedFirst(arr));
      }

      const effectiveDayIso = (selectedMonthDayIso && selectedMonthDayIso !== "all")
        ? selectedMonthDayIso
        : d0.iso;

      // Lista completa dos dias do mês para navegação livre com Dia ant. / Próx. dia
      const monthIsoList = mInfo.days.map(d => d.iso);
      const curMonthIdx = monthIsoList.indexOf(effectiveDayIso);
      const shiftIsoDay = (iso, delta) => {
        const [yy, mm, dd] = iso.split("-").map(Number);
        const dt = new Date(Date.UTC(yy, mm - 1, dd + delta, 12, 0, 0));
        return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
      };
      const prevIso = curMonthIdx > 0 ? monthIsoList[curMonthIdx - 1] : shiftIsoDay(effectiveDayIso, -1);
      const nextIso = (curMonthIdx >= 0 && curMonthIdx < monthIsoList.length - 1) ? monthIsoList[curMonthIdx + 1] : shiftIsoDay(effectiveDayIso, 1);

      // Atualiza título da temporada e mês ativo no topo limpo da aba Jogos
      const [effY, effM] = effectiveDayIso.split("-").map(Number);
      const effDt = new Date(Date.UTC(effY, (effM || 1) - 1, 15, 12, 0, 0));
      const effMonthShort = effDt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", month: "short", year: "2-digit" }).replace(".", "").replace(/\s+de\s+/i, "/");
      if ($("gmAppMonthTitle")) {
        $("gmAppMonthTitle").textContent = `Temp. 26–27 • ${effMonthShort}`;
      }

      const totalLiveAll = allDatedGames.filter(g => g.gameState === "in").length;
      const liveSyncBtn = $("btnRefreshGames");
      const liveSyncTxt = $("gmLiveSyncTxt");
      if (liveSyncBtn && !liveSyncBtn.classList.contains("is-syncing") && !liveSyncBtn.classList.contains("is-synced-ok")) {
        liveSyncBtn.classList.toggle("has-live", totalLiveAll > 0);
        if (liveSyncTxt) {
          liveSyncTxt.textContent = totalLiveAll > 0 ? `${totalLiveAll} LIVE` : "LIVE";
        }
      }

      const isToday = effectiveDayIso === d0.iso;
      const isTomorrow = effectiveDayIso === d1.iso;
      const jumpTodayBtn = $("btnJumpTodayGames");
      if (jumpTodayBtn) {
        jumpTodayBtn.classList.toggle("show", !isToday);
      }

      // Calendário horizontal completo do mês (todos os dias em ordem, sem pular ou sumir datas)
      const pillDays = mInfo.days;

      const shortWdOf = (isoStr) => {
        if (isoStr === d0.iso) return "HOJE";
        const [yy, mm, dd] = isoStr.split("-").map(Number);
        const dt = new Date(Date.UTC(yy, mm - 1, dd, 12, 0, 0));
        return dt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", weekday: "short" })
          .replace(".", "").slice(0, 3).toUpperCase();
      };

      const calStripHtml = `
        <div class="gm-cal-shell">
          <button type="button" class="gm-cal-arrow" id="btnMonthPrevDay" aria-label="Dia anterior" title="Dia anterior">
            <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <div class="gm-cal-scroll" id="monthDayPills">
            ${pillDays.map(d => {
              const dayArr = byDay.get(d.iso) || [];
              const cnt = dayArr.length;
              const hasLiveDay = dayArr.some(g => g.gameState === "in");
              const dayNum = String(d.ddmm || d.iso.slice(8, 10)).split("/")[0];
              const isAct = effectiveDayIso === d.iso;
              const isTd = d.iso === d0.iso;
              const cntCls = cnt > 0 ? "has-games" : "is-empty";
              const metaVal = cnt > 0 ? String(cnt) : "·";
              return `
                <button type="button" class="gm-cal-day ${isAct ? 'active' : ''} ${isTd ? 'is-today' : ''} ${cntCls}" data-mday="${d.iso}">
                  <span class="gm-cal-wd">${shortWdOf(d.iso)}</span>
                  <span class="gm-cal-num">${dayNum}</span>
                  <span class="gm-cal-meta">${hasLiveDay ? '<span class="gm-cal-live-dot"></span>' : ''}${metaVal}</span>
                </button>
              `;
            }).join("")}
          </div>
          <button type="button" class="gm-cal-arrow" id="btnMonthNextDay" aria-label="Próximo dia" title="Próximo dia">
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      `;

      const selectedDayGames = byDay.has(effectiveDayIso)
        ? byDay.get(effectiveDayIso)
        : allDatedGames.filter(g => g.brtDayIso === effectiveDayIso);

      const liveCountToday = selectedDayGames.filter(g => g.gameState === "in").length;
      if (liveCountToday === 0) window.__gmOnlyLiveFilter = false;
      const visibleDayGames = window.__gmOnlyLiveFilter
        ? selectedDayGames.filter(g => g.gameState === "in")
        : selectedDayGames;

      let htmlOut = calStripHtml;
      const pinnedCountToday = selectedDayGames.filter(__isGamePinned).length;
      const liveFilterBtnHtml = liveCountToday > 0
        ? `<button type="button" class="sf-live-filter-btn ${window.__gmOnlyLiveFilter ? 'active' : ''}" id="btnGmLiveOnlyToggle"><span class="gm-cal-live-dot" style="${window.__gmOnlyLiveFilter ? 'background:#fff;box-shadow:none;' : ''}"></span><span>${window.__gmOnlyLiveFilter ? 'Ver todos' : 'LIVE'}</span></button>`
        : "";

      if (visibleDayGames.length > 0) {
        htmlOut += `
          <div class="sf-date-card">
            ${__ssDayHeaderHtml({
              iso: effectiveDayIso,
              isToday,
              isTomorrow,
              count: selectedDayGames.length,
              liveCount: liveCountToday,
              pinnedCount: pinnedCountToday,
              liveBtnHtml: liveFilterBtnHtml
            })}
            ${visibleDayGames.map(renderGameCardHtml).join("")}
          </div>
        `;
      } else if (monthScheduleLoading || __singleDayFetchInFlight.has(effectiveDayIso)) {
        const progTxt = monthTotalDaysCount ? ` (${monthFetchedDaysCount}/${monthTotalDaysCount} dias)` : "";
        htmlOut += __ssSkeleton("games", `Sincronizando jogos de ${formatDayWeekdayBrt(effectiveDayIso)}${progTxt}...`);
      } else {
        htmlOut += `
          <div class="sf-date-card">
            ${__ssDayHeaderHtml({
              iso: effectiveDayIso,
              isToday,
              isTomorrow,
              count: 0
            })}
            ${__ssState({
              icon: "calendar",
              title: "Sem jogos nesta data",
              text: "Nenhum jogo da NBA está agendado para este dia.",
              compact: true
            })}
          </div>
        `;
      }

      const __prevLiveMap = window.__ssPrevLiveByDay || (window.__ssPrevLiveByDay = new Map());
      const __prevLiveDay = __prevLiveMap.has(effectiveDayIso) ? __prevLiveMap.get(effectiveDayIso) : liveCountToday;
      __prevLiveMap.set(effectiveDayIso, liveCountToday);
      const __newLiveEntered = liveCountToday > __prevLiveDay;
      const __forceStagger = Boolean(window.__ssForceGamesStagger);
      window.__ssForceGamesStagger = false;
      const __patchedMonthInPlace = __patchGamesListInPlace(list, htmlOut);
      if (!__patchedMonthInPlace) {
        list.innerHTML = htmlOut;
        if (typeof __ssApplyStagger === "function") __ssApplyStagger(list, ".sf-match-row", 240);
        const cntEl = list.querySelector(".gm-day-count");
        if (cntEl && selectedDayGames.length > 0 && typeof __ssCountUp === "function") {
          const totalN = selectedDayGames.length;
          __ssCountUp(cntEl, 0, totalN, v => {
            const n = Math.round(v);
            return `${n} ${n === 1 ? "jogo" : "jogos"}`;
          }, 260);
        }
        if ((isToday || liveCountToday > 0) && typeof __ssBounceGamesBall === "function") {
          __ssBounceGamesBall(list);
        }

        // Centraliza automaticamente o dia selecionado na faixa horizontal do calendário
        const activePillEl = list.querySelector(".gm-cal-day.active");
        if (activePillEl && typeof activePillEl.scrollIntoView === "function") {
          activePillEl.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
        }
      } else {
        if (__forceStagger && typeof __ssApplyStagger === "function") __ssApplyStagger(list, ".sf-match-row", 240);
        if (__newLiveEntered && typeof __ssBounceGamesBall === "function") __ssBounceGamesBall(list);
      }

      const selectAndLoadDay = (targetIso) => {
        window.__gmOnlyLiveFilter = false;
        selectedMonthDayIso = targetIso;
        renderGames();
        const targetGames = byDay.get(targetIso) || allDatedGames.filter(g => g.brtDayIso === targetIso);
        if (!targetGames.length || targetGames.some(g => g.gameState === "in")) {
          __fetchSingleDayScoreboard(targetIso);
        }
      };

      list.querySelectorAll("button[data-mday]").forEach(btn => {
        btn.onclick = () => {
          selectAndLoadDay(btn.dataset.mday || d0.iso);
        };
      });
      if ($("btnMonthPrevDay")) {
        $("btnMonthPrevDay").onclick = () => selectAndLoadDay(prevIso);
      }
      if ($("btnMonthNextDay")) {
        $("btnMonthNextDay").onclick = () => selectAndLoadDay(nextIso);
      }
      if (jumpTodayBtn) {
        jumpTodayBtn.onclick = () => selectAndLoadDay(d0.iso);
      }
      if ($("btnGmLiveOnlyToggle")) {
        $("btnGmLiveOnlyToggle").onclick = () => {
          window.__gmOnlyLiveFilter = !window.__gmOnlyLiveFilter;
          renderGames();
        };
      }
    } else {
      const todayGames = __sortGamesWithPinnedFirst(gamesData.filter(g => (g.dateBucket || "today") === "today"));
      const tomorrowGames = __sortGamesWithPinnedFirst(gamesData.filter(g => g.dateBucket === "tomorrow"));

      let htmlOut = "";
      if (gameDateFilter === "all" || gameDateFilter === "today") {
        htmlOut += `
          <div class="sf-date-card">
            ${__ssDayHeaderHtml({
              iso: d0.iso,
              isToday: true,
              count: todayGames.length,
              liveCount: todayGames.filter(g => g.gameState === "in").length,
              pinnedCount: todayGames.filter(__isGamePinned).length
            })}
            ${todayGames.length ? todayGames.map(renderGameCardHtml).join("") : __ssState({
              icon: "calendar",
              title: "Sem jogos hoje",
              text: `Nenhum jogo da NBA listado para hoje (${d0.ddmm}).`,
              action: "refresh-games",
              actionLabel: "Atualizar jogos",
              compact: true
            })}
          </div>
        `;
      }
      if (gameDateFilter === "all" || gameDateFilter === "tomorrow") {
        htmlOut += `
          <div class="sf-date-card">
            ${__ssDayHeaderHtml({
              iso: d1.iso,
              isTomorrow: true,
              count: tomorrowGames.length,
              pinnedCount: tomorrowGames.filter(__isGamePinned).length
            })}
            ${tomorrowGames.length ? tomorrowGames.map(renderGameCardHtml).join("") : __ssState({
              icon: "calendar",
              title: "Sem jogos amanhã",
              text: `A NBA ainda não agendou jogos para amanhã (${d1.ddmm}).`,
              compact: true
            })}
          </div>
        `;
      }

      window.__ssForceGamesStagger = false;
      if (!__patchGamesListInPlace(list, htmlOut)) {
        list.innerHTML = htmlOut;
        if (typeof __ssApplyStagger === "function") __ssApplyStagger(list, ".sf-match-row", 240);
        if (typeof __ssBounceGamesBall === "function") __ssBounceGamesBall(list);
      }
    }

    // Abre lista de jogadores do time clicado no confronto e permite saltar direto ao perfil
    list.querySelectorAll("button[data-jump-team]").forEach(btn => {
      btn.onclick = async () => {
        const gid = btn.dataset.jumpGid;
        const teamKey = (btn.dataset.jumpTeam || "").trim();
        const tid = (btn.dataset.jumpTid || "").trim();
        const panel = document.getElementById(`roster-${gid}`);
        const statusEl = document.getElementById(`roster-status-${gid}`);
        const gridEl = document.getElementById(`roster-list-${gid}`);
        if (!panel || !gridEl) return;

        // Se já está aberto para o mesmo time, recolhe
        if (panel.classList.contains("open") && panel.dataset.activeTeam === teamKey) {
          panel.classList.remove("open");
          panel.dataset.activeTeam = "";
          return;
        }

        panel.classList.add("open");
        panel.dataset.activeTeam = teamKey;
        if (statusEl) statusEl.textContent = `Carregando jogadores de ${teamKey}...`;
        gridEl.innerHTML = `<div class="ss-skel-pills" style="grid-template-columns:repeat(3,1fr); width:100%;"><div class="ss-skel-el ss-skel-pill"></div><div class="ss-skel-el ss-skel-pill"></div><div class="ss-skel-el ss-skel-pill"></div></div>`;

        const normTk = normName(teamKey);
        let candidates = (trendsPool || []).filter(p => {
          const pAbbr = normName(getTeamByAbbr(p.team)?.abbr || p.team || "");
          const pTeamName = normName(getTeamByAbbr(p.team)?.name || p.team || "");
          return pAbbr === normTk || pTeamName.includes(normTk);
        });

        // Se ainda não temos atletas desse time em trendsPool, busca o elenco na ESPN
        let resolvedTid = tid;
        if (!resolvedTid && Array.isArray(NBA_TEAMS)) {
          const foundTm = NBA_TEAMS.find(t => normName(t.abbr) === normTk || normName(t.name).includes(normTk));
          if (foundTm && foundTm.espnId) resolvedTid = String(foundTm.espnId);
        }

        if (candidates.length === 0 && resolvedTid) {
          try {
            const data = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${resolvedTid}/roster`);
            if (data) {
              const abbrUpper = (getTeamByAbbr(teamKey)?.abbr || teamKey).toUpperCase();
              candidates = (data.athletes || [])
                .filter(ath => ath.id && ath.displayName)
                .map(ath => ({
                  id: String(ath.id),
                  name: ath.displayName,
                  team: abbrUpper,
                  pos: (ath.position && ath.position.abbreviation) || "-",
                  headshot: (ath.headshot && ath.headshot.href) || `https://a.espncdn.com/i/headshots/nba/players/full/${ath.id}.png`,
                  status: "Active",
                  statusDetail: "Ativo na rodada.",
                  teammatesOut: [],
                  oppInfo: `Confronto ${abbrUpper}`,
                  spread: 0,
                  b2b: false,
                  games: []
                }));
            }
          } catch (_) {}
        }

        if (!candidates.length) {
          if (statusEl) statusEl.textContent = `Nenhum jogador encontrado para ${teamKey}.`;
          return;
        }

        if (statusEl) statusEl.textContent = `Jogadores de ${teamKey} (toque para abrir):`;
        gridEl.innerHTML = candidates.slice(0, 12).map((ath, i) => {
          const pic = getPlayerHeadshotUrl(ath.id, ath.headshot);
          const ini = ath.name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
          return `
            <button type="button" class="gm-ath-chip" data-open-ath="${i}">
              ${pic ? `<img src="${pic}" alt="${ini}" onerror="this.remove();" loading="lazy" decoding="async" />` : ''}
              <span>${ath.name}</span>
              <span style="color:var(--muted); font-size:10px;">${ath.pos || ""}</span>
            </button>
          `;
        }).join("");

        gridEl.querySelectorAll("button[data-open-ath]").forEach(chip => {
          chip.onclick = async () => {
            const chosen = candidates[Number(chip.dataset.openAth)];
            if (!chosen) return;
            currentPlayer = JSON.parse(JSON.stringify(chosen));
            selectedBarIdx = -1;
            if ($("playerDetailsView")) {
              $("playerDetailsView").style.display = "block";
              if (typeof __ssPlayDetailExpand === "function") __ssPlayDetailExpand($("playerDetailsView"));
            }
            renderPlayer();
            suggestSafeLine();
        if (typeof __restorePlayerViewHome === "function") __restorePlayerViewHome(false);
            document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-player"));
            document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-player"));
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (typeof fetchLivePlayerGamelog === "function") {
              await fetchLivePlayerGamelog(currentPlayer);
            }
          };
        });
      };
    });

    // Atalho direto para ver Tendências filtradas pelos dois times do confronto
    list.querySelectorAll("button[data-jump-trends]").forEach(btn => {
      btn.onclick = () => {
        const pair = (btn.dataset.jumpTrends || "").split(",").map(s => s.trim()).filter(Boolean);
        trendTodayOnly = false;
        if ($("trTodayOnlyBtn")) $("trTodayOnlyBtn").classList.remove("active");
        trendSearch = pair[0] || "";
        if ($("trSearchInput")) $("trSearchInput").value = trendSearch;
        renderTrends();
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-trends"));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-trends"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    list.querySelectorAll("button[data-pin-game]").forEach(pinBtn => {
      pinBtn.onclick = (e) => {
        e.stopPropagation();
        const pk = pinBtn.dataset.pinGame;
        if (!pk) return;
        __togglePinnedGame(pk);
        if (typeof __tapHaptic === "function") __tapHaptic(8);
        renderGames();
      };
    });

    list.querySelectorAll("[data-open-match]").forEach(row => {
      const openRowMatch = () => {
        const tid = row.dataset.openMatch;
        const g = (gamesData || []).find(x => x.id === tid)
          || (Array.isArray(monthCachedGames) ? monthCachedGames.find(x => x.id === tid) : null);
        if (g) openMatchDetailModal(g, true);
      };
      row.onclick = (e) => {
        if (e.target && e.target.closest && e.target.closest(".sf-pin-btn")) return;
        openRowMatch();
      };
      row.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target && e.target.closest && e.target.closest(".sf-pin-btn")) return;
          e.preventDefault();
          openRowMatch();
        }
      };
    });

    list.querySelectorAll("button[data-gid]").forEach(btn => {
      btn.onclick = () => {
        const game = gamesData.find(x => x.id === btn.dataset.gid);
        const prop = game?.props[Number(btn.dataset.pidx)];
        if (prop) addToSlip({
          ...prop,
          matchup: {
            awayAbbr: game.awayAbbr || (findTeamInText(game.away)?.abbr || ""),
            homeAbbr: game.homeAbbr || (findTeamInText(game.home)?.abbr || ""),
            awayName: game.away,
            homeName: game.home
          }
        });
      };
    });
  }

  function parseEspnEventToGame(ev, idxPrefix, forcedBucket) {
    const comp = ev.competitions?.[0];
    const away = comp?.competitors?.find(c => c.homeAway === "away");
    const home = comp?.competitors?.find(c => c.homeAway === "home");
    const dt = new Date(ev.date);
    const brtDayIso = dt.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
    const d0 = getBrtDateInfo(0);
    const d1 = getBrtDateInfo(1);
    const dateBucket = brtDayIso === d0.iso ? "today" : (brtDayIso === d1.iso ? "tomorrow" : forcedBucket);

    const timeBRT = dt.toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" }) + " BRT";
    const stType = ev.status?.type?.state || "pre";
    const shortDetail = ev.status?.type?.shortDetail || "";
    const awayNum = parseInt(away?.score ?? "0", 10);
    const homeNum = parseInt(home?.score ?? "0", 10);
    if (stType === "in") {
      recordScoreDelta(String(ev.id || `${away?.team?.abbreviation}-${home?.team?.abbreviation}`), awayNum, homeNum);
    }
    const scoreLine = stType !== "pre" ? `${away?.score ?? 0} – ${home?.score ?? 0}` : "";
    const liveScore = stType !== "pre" ? `${away?.score ?? 0}–${home?.score ?? 0} (${shortDetail})` : "";
    const awayLinescores = Array.isArray(away?.linescores) ? away.linescores.map(x => x?.value ?? x?.displayValue ?? x) : [];
    const homeLinescores = Array.isArray(home?.linescores) ? home.linescores.map(x => x?.value ?? x?.displayValue ?? x) : [];
    const odds = comp?.odds?.[0] || {};
    const spreadStr = odds.details || "N/D";
    const spreadNum = parseFloat((spreadStr.match(/-?\d+(\.\d+)?/) || ["0"])[0]);
    const ou = odds.overUnder ? String(odds.overUnder) : "N/D";

    const awayAbbr = away?.team?.abbreviation || "";
    const homeAbbr = home?.team?.abbreviation || "";
    const awayName = away?.team?.displayName || "Visitante";
    const homeName = home?.team?.displayName || "Mandante";

    const fbMatch = FALLBACK_GAMES.find(fg =>
      fg.home.includes(home?.team?.shortDisplayName || "___") || fg.away.includes(away?.team?.shortDisplayName || "___")
    );

    return {
      id: `${idxPrefix}-${ev.id}`,
      eventId: ev.id,
      dateBucket,
      brtDayIso,
      timeBRT,
      gameState: stType,
      scoreLine,
      clockLabel: shortDetail,
      awayLinescores,
      homeLinescores,
      liveScore,
      away: awayName,
      home: homeName,
      awayAbbr,
      homeAbbr,
      awayId: away?.team?.id || "",
      homeId: home?.team?.id || "",
      awayLogo: away?.team?.logo || getTeamLogoUrl(awayAbbr || awayName),
      homeLogo: home?.team?.logo || getTeamLogoUrl(homeAbbr || homeName),
      spread: spreadStr,
      spreadNum: Math.abs(spreadNum),
      ou,
      b2b: false,
      pace: fbMatch ? fbMatch.pace : `Confronto oficial NBA (${ev.status?.type?.shortDetail || timeBRT}). Total projetado em ${ou}.`,
      injuries: fbMatch ? fbMatch.injuries : "Consulte o status individual na aba Jogador para alertas em tempo real.",
      blowoutNote: Math.abs(spreadNum) >= 9.5 ? `Spread alto (${spreadStr}) — prefira linhas alternativas mais baixas.` : "Spread controlado para minutagem padrão dos titulares.",
      props: fbMatch ? fbMatch.props : [
        { player: `${awayName} x ${homeName}`, statKey: "total", dir: "under", line: parseFloat(ou) || 230.5, market: `Total ${ou}`, odd: 1.30, tier: "balanced", note: "Pesquise os titulares na aba Jogador." }
      ]
    };
  }

  async function syncEspnGames(silent = false) {
    try {
      const dPrev = getBrtDateInfo(-1);
      const d0 = getBrtDateInfo(0);
      const d1 = getBrtDateInfo(1);
      const d2 = getBrtDateInfo(2);

      const seen = new Set();
      const combined = [];

      // A API da ESPN no host CORS não aceita intervalo (dates=inicio-fim → HTTP 400):
      // buscamos ontem, hoje, amanhã e depois de amanhã em paralelo, dia a dia.
      const dayQueries = [
        { ymd: dPrev.yyyymmdd, prefix: "dm1", bucket: "month" },
        { ymd: d0.yyyymmdd, prefix: "d0", bucket: "today" },
        { ymd: d1.yyyymmdd, prefix: "d1", bucket: "tomorrow" },
        { ymd: d2.yyyymmdd, prefix: "d2", bucket: "month" }
      ];
      if (typeof selectedMonthDayIso === "string" && /^\d{4}-\d{2}-\d{2}$/.test(selectedMonthDayIso)) {
        const selYmd = selectedMonthDayIso.replace(/-/g, "");
        if (!dayQueries.some(q => q.ymd === selYmd)) {
          dayQueries.push({ ymd: selYmd, prefix: "dsel", bucket: "month" });
        }
      }
      const results = await Promise.allSettled(
        dayQueries.map(q => fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates=${q.ymd}`))
      );
      results.forEach((r, idx) => {
        if (r.status === "fulfilled" && r.value) {
          const q = dayQueries[idx];
          (r.value.events || []).forEach(ev => {
            if (!seen.has(ev.id)) {
              seen.add(ev.id);
              combined.push(parseEspnEventToGame(ev, q.prefix, q.bucket));
            }
          });
        }
      });

      if (combined.length > 0) {
        const byEvId = new Map();
        (gamesData || []).forEach(g => {
          if (!g.eventId) return;
          byEvId.set(String(g.eventId), g);
        });
        combined.forEach(g => {
          const k = String(g.eventId || g.id || "");
          if (k) byEvId.set(k, g);
        });
        gamesData = Array.from(byEvId.values());
        try {
          localStorage.setItem("nba_pro_today_games_v1", JSON.stringify(gamesData));
        } catch (_) {}

        const mInfoNow = getCurrentBrtMonthDates();
        const mMap = new Map();
        if (monthCachedKey === mInfoNow.monthKey && Array.isArray(monthCachedGames)) {
          monthCachedGames.forEach(g => {
            if (g.eventId) mMap.set(String(g.eventId), g);
          });
        }
        gamesData.forEach(g => {
          if (g.eventId && g.brtDayIso) {
            mMap.set(String(g.eventId), g);
          }
        });
        if (mMap.size > 0) {
          monthCachedKey = mInfoNow.monthKey;
          monthCachedGames = Array.from(mMap.values()).sort((a, b) => {
            const da = a.brtDayIso || "9999-99-99";
            const db = b.brtDayIso || "9999-99-99";
            if (da !== db) return da.localeCompare(db);
            return String(a.timeBRT || "").localeCompare(String(b.timeBRT || ""));
          });
          try {
            localStorage.setItem("nba_pro_month_games_v1", JSON.stringify({ monthKey: mInfoNow.monthKey, games: monthCachedGames }));
          } catch (_) {}
        }

        renderGames();
        renderTrends();
        renderSavedTickets();
        renderNextGameCard(currentPlayer);
        if (typeof __tmOnLiveGamesUpdated === "function") __tmOnLiveGamesUpdated();
        if (typeof __syncLiveGamesTimeoutsBackground === "function") __syncLiveGamesTimeoutsBackground();
        if (!silent) showToast(`${combined.length} jogos carregados (${d0.ddmm} e ${d1.ddmm})!`);
      } else if (!gamesData.length) {
        gamesData = JSON.parse(JSON.stringify(FALLBACK_GAMES)).map(g => { const a = __resolveGameTeamAbbr(g.awayAbbr, g.away); const h = __resolveGameTeamAbbr(g.homeAbbr, g.home); const _d0IsoFb = (typeof getBrtDateInfo === "function" ? getBrtDateInfo(0).iso : ""); return { ...g, awayAbbr: a, homeAbbr: h, awayLogo: g.awayLogo || getTeamLogoUrl(a), homeLogo: g.homeLogo || getTeamLogoUrl(h), dateBucket: "today", brtDayIso: g.brtDayIso || _d0IsoFb }; });
        renderGames();
      }
    } catch (_) {
      if (!gamesData.length) {
        gamesData = JSON.parse(JSON.stringify(FALLBACK_GAMES)).map(g => { const a = __resolveGameTeamAbbr(g.awayAbbr, g.away); const h = __resolveGameTeamAbbr(g.homeAbbr, g.home); const _d0IsoFb = (typeof getBrtDateInfo === "function" ? getBrtDateInfo(0).iso : ""); return { ...g, awayAbbr: a, homeAbbr: h, awayLogo: g.awayLogo || getTeamLogoUrl(a), homeLogo: g.homeLogo || getTeamLogoUrl(h), dateBucket: "today", brtDayIso: g.brtDayIso || _d0IsoFb }; });
        renderGames();
      }
      if (!silent) showToast("Mantendo grade local.");
    }
  }
  $("btnRefreshGames").onclick = async () => {
    const btn = $("btnRefreshGames");
    const txtEl = $("gmLiveSyncTxt");
    btn.classList.add("is-syncing");
    if (txtEl) txtEl.textContent = "Atualizando...";
    const tasks = [syncEspnGames(false)];
    if (typeof selectedMonthDayIso === "string" && selectedMonthDayIso && typeof __fetchSingleDayScoreboard === "function") {
      tasks.push(__fetchSingleDayScoreboard(selectedMonthDayIso));
    }
    await Promise.allSettled(tasks);
    if (gameDateFilter === "month" && typeof syncMonthEspnGames === "function") {
      syncMonthEspnGames(false);
    }
    btn.classList.remove("is-syncing");
    btn.classList.add("is-synced-ok");
    if (txtEl) txtEl.textContent = "Atualizado agora";
    setTimeout(() => {
      btn.classList.remove("is-synced-ok");
      renderGames();
    }, 1100);
  };

  // ===== TAB 3: TENDÊNCIAS NBA (TODOS OS ATLETAS DA RODADA) =====
  let trendMarket = "all";
  let trendWindow = 10;
  let trendMinHit = 80;
  let trendPos = "all";
  let trendSort = "hit";
  let trendSearch = "";
  let trendTodayOnly = true;
  let trendWithOutOnly = true;
  let __trLastAutoSyncTs = 0;
  let __trTotalUniverseCount = 0;
  let trendsPool = (() => {
    const cached = __ssSmartCache.get("trends_pool", 6 * 3600 * 1000);
    if (Array.isArray(cached) && cached.length >= 15) return cached;
    return Object.values(FALLBACK_PLAYERS).map(p => JSON.parse(JSON.stringify(p)));
  })();
  let trendsSyncInFlight = false;
  const teamOutPlayersMap = new Map(); // teamAbbr -> [{ id, name, shortName, pos, status }]

  function registerTeamOutPlayer(teamAbbr, athObj) {
    const abbr = (getTeamByAbbr(teamAbbr)?.abbr || teamAbbr || "").toUpperCase().trim();
    if (!abbr || !athObj || !athObj.name) return;
    if (!teamOutPlayersMap.has(abbr)) teamOutPlayersMap.set(abbr, []);
    const list = teamOutPlayersMap.get(abbr);
    const nName = normName(athObj.name);
    const idStr = String(athObj.id || "");
    if (list.some(x => (idStr && x.id === idStr) || normName(x.name) === nName)) return;
    const parts = String(athObj.name).trim().split(/\s+/);
    const shortName = parts.length >= 2 ? `${parts[0][0]}. ${parts.slice(1).join(" ")}` : athObj.name;
    list.push({
      id: idStr,
      name: athObj.name,
      shortName,
      pos: athObj.pos || "",
      status: athObj.status || "OUT"
    });
  }

  function getTeamOutListForPlayer(teamAbbr, playerObj) {
    const abbr = (getTeamByAbbr(teamAbbr)?.abbr || teamAbbr || "").toUpperCase().trim();
    const list = teamOutPlayersMap.get(abbr) || [];
    const pId = String(playerObj?.id || "");
    const pNorm = normName(playerObj?.name || "");
    return list.filter(x => (!pId || x.id !== pId) && normName(x.name) !== pNorm);
  }

  // Seed inicial a partir de teammatesOut do fallback local (sobrescrito pelos dados reais ao sincronizar)
  Object.values(FALLBACK_PLAYERS || {}).forEach(fp => {
    (fp.teammatesOut || []).forEach(txt => {
      if (/\(out\)/i.test(txt)) {
        const cleanName = txt.replace(/\s*\([^)]*\)\s*/g, "").trim();
        if (cleanName) registerTeamOutPlayer(fp.team, { id: "", name: cleanName, pos: "", status: "OUT" });
      }
    });
  });

  function updateDraftBadge() {
    const badge = $("navSlipBadge");
    if (!badge) return;
    badge.textContent = ocrDraftLegs.length;
    badge.classList.toggle("show", ocrDraftLegs.length > 0);
  }

  function addToSlip(item) {
    const statKey = item.statKey || detectStatKey(item.market);
    const dir = item.dir || (/menos|under/i.test(item.market || "") ? "under" : "over");
    const line = item.line != null ? Number(item.line) : extractNumber(item.market);
    ocrDraftLegs.push({
      player: item.player,
      teamAbbr: item.teamAbbr || (findTeamInText(item.player)?.abbr || ""),
      matchup: item.matchup || null,
      statKey,
      dir,
      line,
      odd: Number(item.odd) || 1.30
    });
    updateDraftBadge();
    renderOcrEditorLegs();
    if (typeof __setTicketsSubtab === "function") __setTicketsSubtab("meus");
    if ($("ocrEditor")) $("ocrEditor").classList.add("show");
    showToast("Adicionado ao montador na aba Bilhetes!");
  }

  function renderBestPicks() { renderTrends(); }
  function renderSlip() { updateDraftBadge(); }

  function posMatchesFilter(pos, filter) {
    if (filter === "all") return true;
    const p = (pos || "").toUpperCase();
    if (filter === "G") return p.includes("G");
    if (filter === "F") return p.includes("F");
    if (filter === "C") return p.includes("C");
    return true;
  }

  // Coleta as siglas de times da rodada atual
  function __resolveGameTeamAbbr(rawAbbr, rawName) {
    const a = String(rawAbbr || "").toUpperCase().trim();
    if (a) {
      const t = typeof getTeamByAbbr === "function" ? getTeamByAbbr(a) : null;
      return (t?.abbr || a).toUpperCase();
    }
    const n = String(rawName || "").trim();
    if (!n) return "";
    const found = (typeof findTeamInText === "function" ? findTeamInText(n) : null)
      || (typeof getTeamByAbbr === "function" ? getTeamByAbbr(n) : null);
    return found?.abbr ? String(found.abbr).toUpperCase() : "";
  }

  function __getHydratedSlateGames() {
    const d0Iso = typeof getBrtDateInfo === "function" ? getBrtDateInfo(0).iso : "";
    const d1Iso = typeof getBrtDateInfo === "function" ? getBrtDateInfo(1).iso : "";
    const map = new Map();
    const ingest = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const g of arr) {
        if (!g) continue;
        const aAbbr = __resolveGameTeamAbbr(g.awayAbbr, g.away);
        const hAbbr = __resolveGameTeamAbbr(g.homeAbbr, g.home);
        const aLogo = g.awayLogo || (aAbbr && typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(aAbbr) : "");
        const hLogo = g.homeLogo || (hAbbr && typeof getTeamLogoUrl === "function" ? getTeamLogoUrl(hAbbr) : "");
        let bucket = g.dateBucket || "";
        if (!bucket && g.brtDayIso) {
          if (g.brtDayIso === d0Iso) bucket = "today";
          else if (g.brtDayIso === d1Iso) bucket = "tomorrow";
          else bucket = "month";
        }
        if (!bucket) bucket = "today";
        const key = String(g.eventId || g.id || `${g.brtDayIso || d0Iso}_${aAbbr}_${hAbbr}`);
        if (!map.has(key)) {
          map.set(key, {
            ...g,
            awayAbbr: aAbbr,
            homeAbbr: hAbbr,
            awayLogo: aLogo,
            homeLogo: hLogo,
            dateBucket: bucket
          });
        }
      }
    };
    ingest(gamesData);
    if (typeof monthCachedGames !== "undefined" && Array.isArray(monthCachedGames)) {
      ingest(monthCachedGames.filter(g => g && (g.brtDayIso === d0Iso || g.brtDayIso === d1Iso)));
    }
    return Array.from(map.values());
  }

  function __isEarlyMorningBrtGame(g) {
    const tStr = String(g?.timeBRT || "").trim();
    const m = tStr.match(/^(\d{1,2}):(\d{2})/);
    if (!m) return false;
    const hr = parseInt(m[1], 10);
    return hr >= 0 && hr < 6;
  }

  function __isEligibleForTrendsSlate(g) {
    if (!g) return false;
    const st = String(g.gameState || "").toLowerCase();
    // Jogos já encerrados (ex: começaram 23h ontem ou 00h de madrugada e já acabaram) não entram nas tendências do dia
    if (st === "post" || /\bfinal\b|^ft$/i.test(String(g.clockLabel || "").trim())) return false;
    // Jogos da madrugada (00:00–05:59 BRT) pertencem à rodada NBA da noite anterior, não à rodada do dia atual
    if (__isEarlyMorningBrtGame(g)) return false;
    return true;
  }

  function getSlateTeamAbbrs(todayOnly = false) {
    const allSlate = __getHydratedSlateGames().filter(__isEligibleForTrendsSlate);
    const todayGames = allSlate.filter(g => g.dateBucket === "today");
    const tomorrowGames = allSlate.filter(g => g.dateBucket === "tomorrow");
    const sourceGames = todayGames.length > 0 ? todayGames : (todayOnly ? tomorrowGames : allSlate);
    const set = new Set();
    sourceGames.forEach(g => {
      const a = __resolveGameTeamAbbr(g.awayAbbr, g.away);
      const h = __resolveGameTeamAbbr(g.homeAbbr, g.home);
      if (a) set.add(a);
      if (h) set.add(h);
    });
    return { set, todayCount: todayGames.length, tomorrowCount: tomorrowGames.length };
  }

  function parseEspnGamelogEvents(data) {
    const names = data.names || [];
    const idxMin = names.indexOf("minutes");
    const idxPts = names.indexOf("points");
    const idxReb = names.indexOf("totalRebounds");
    const idxAst = names.indexOf("assists");
    const idxFg = names.indexOf("fieldGoalsMade-fieldGoalsAttempted");
    const idx3p = names.indexOf("threePointFieldGoalsMade-threePointFieldGoalsAttempted");
    const idxFt = names.indexOf("freeThrowsMade-freeThrowsAttempted");
    const idxStl = names.indexOf("steals");
    const idxBlk = names.indexOf("blocks");
    const idxTo = names.indexOf("turnovers");
    const idxPf = names.indexOf("fouls");
    const eventsMap = data.events || {};
    const parsed = [];

    for (const st of (data.seasonTypes || [])) {
      for (const cat of (st.categories || [])) {
        for (const ev of (cat.events || [])) {
          const stats = ev.stats || [];
          const meta = eventsMap[ev.eventId] || {};
          const fgParts = (stats[idxFg] || "0-0").split("-").map(Number);
          const tpParts = (stats[idx3p] || "0-0").split("-").map(Number);
          const ftParts = (idxFt >= 0 ? (stats[idxFt] || "0-0") : "0-0").split("-").map(Number);
          const dt = meta.gameDate ? new Date(meta.gameDate) : null;
          const dateStr = dt ? `${String(dt.getDate()).padStart(2,'0')}/${String(dt.getMonth()+1).padStart(2,'0')}` : "--/--";
          const oppAbbr = meta.opponent ? meta.opponent.abbreviation : "NBA";
          const isHome = meta.atVs !== "@";
          const mins = parseInt(stats[idxMin] || 0, 10);
          parsed.push({
            eventId: String(ev.eventId || ""),
            date: dateStr,
            rawDate: dt ? dt.getTime() : 0,
            opp: `${isHome ? "vs" : "@"} ${oppAbbr}`,
            isHome,
            ot: /OT/i.test(meta.score || "") || mins >= 43,
            min: mins,
            pts: parseInt(stats[idxPts] || 0, 10) || 0,
            reb: parseInt(stats[idxReb] || 0, 10) || 0,
            ast: parseInt(stats[idxAst] || 0, 10) || 0,
            fgm: fgParts[0] || 0, fga: fgParts[1] || 0,
            tpm: tpParts[0] || 0, tpa: tpParts[1] || 0,
            ftm: ftParts[0] || 0, fta: ftParts[1] || 0,
            stl: parseInt(stats[idxStl] || 0, 10) || 0,
            blk: parseInt(stats[idxBlk] || 0, 10) || 0,
            to: parseInt(stats[idxTo] || 0, 10) || 0,
            pf: parseInt(stats[idxPf] || 0, 10) || 0
          });
        }
      }
    }
    parsed.sort((a, b) => b.rawDate - a.rawDate);
    return parsed.slice(0, 20);
  }


  // Verifica se o jogador está disponível para jogar (exclui Out, Doubtful, Questionable, Day-To-Day, Suspenso, etc.)
  function isAthleteAvailableForGame(p) {
    if (!p) return false;
    const inj = p.injuries?.[0];
    const injStatus = (inj?.status || inj?.type?.name || inj?.type?.description || "").toLowerCase();
    const st = (p.status || "").toLowerCase();
    const detail = (p.statusDetail || "").toLowerCase();

    if (inj && injStatus && !/active|available|healthy|probable/i.test(injStatus)) {
      return false;
    }

    const blockedPattern = /\b(out|doubtful|questionable|day-to-day|day to day|dtd|suspended|suspension|inactive|injured|g-league|g league|two-way)\b|fora\b|lesionad|suspens|d[uú]vida/i;
    if (blockedPattern.test(st) || blockedPattern.test(injStatus) || blockedPattern.test(detail)) {
      return false;
    }
    return true;
  }

  function buildTrendCards() {
    const cards = [];
    let totalUniverse = 0;
    const candidateStats = ["pts", "reb", "ast", "three", "pra", "pr", "pa", "ra", "stl", "blk"];
    const slateGamesHydrated = __getHydratedSlateGames();
    const { set: slateSet, todayCount, tomorrowCount } = getSlateTeamAbbrs(trendTodayOnly);
    if ($("trSlateInfo")) {
      if (trendTodayOnly) {
        if (todayCount > 0) {
          $("trSlateInfo").textContent = `${todayCount} ${todayCount === 1 ? "jogo hoje" : "jogos hoje"} • ${slateSet.size} times`;
        } else if (tomorrowCount > 0) {
          $("trSlateInfo").textContent = `0 hoje • ${tomorrowCount} ${tomorrowCount === 1 ? "jogo amanhã" : "jogos amanhã"} (${slateSet.size} times)`;
        } else {
          $("trSlateInfo").textContent = `${slateSet.size} times na grade`;
        }
      } else {
        $("trSlateInfo").textContent = `Todos os jogos • ${trendsPool.length} atletas`;
      }
    }

    trendsPool.forEach(p => {
      const games = (p.games || []).slice(0, trendWindow);
      if (games.length < 3) return;

      const pAbbr = (getTeamByAbbr(p.team)?.abbr || p.team || "").toUpperCase().trim();
      const inTodaySlate = !(slateSet.size > 0 && !slateSet.has(pAbbr)) && isAthleteAvailableForGame(p);
      // Estima universo base de tendências (para o contador "X de Y")
      if (inTodaySlate || !trendTodayOnly) {
        totalUniverse += (trendMarket === "all" ? 2 : 1);
      }

      if (trendTodayOnly && !inTodaySlate) return;
      if (!posMatchesFilter(p.pos, trendPos)) return;
      if (trendSearch) {
        const q = normName(trendSearch);
        const tm = getTeamByAbbr(p.team);
        const hay = normName(`${p.name} ${p.team} ${pAbbr} ${tm?.name || ""}`);
        if (!hay.includes(q)) return;
      }

      const statsToCheck = trendMarket === "all" ? candidateStats : [trendMarket];

      statsToCheck.forEach(sk => {
        const vals = games.map(g => getStatVal(g, sk));
        const avg = vals.reduce((a, b) => a + b, 0) / vals.length;

        const minRelevant = sk === "pts" ? 8 : sk === "pra" ? 16 : (sk === "pr" || sk === "pa") ? 12 : sk === "ra" ? 6 : (sk === "reb" || sk === "ast") ? 2.5 : 0.8;
        if (avg < minRelevant) return;

        const sorted = [...vals].sort((a, b) => a - b);
        const p20Val = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.2))];
        let line = Math.max(0.5, Math.floor(p20Val) - 0.5);
        if (sk === "pts" && line >= 6.5) {
          line = Math.max(4.5, Math.floor(Math.min(p20Val, avg * 0.82)) - 0.5);
        }

        const hits = vals.filter(v => v > line).length;
        const pct = Math.round((hits / vals.length) * 100);
        if (pct < trendMinHit) return;

        let streak = 0;
        for (const v of vals) {
          if (v > line) streak++;
          else break;
        }

        const minVal = Math.min(...vals);
        const avgMin = games.reduce((s, g) => s + (g.min || 0), 0) / games.length;
        const l5Slice = (p.games || []).slice(0, 5);
        const l5Hits = l5Slice.filter(g => getStatVal(g, sk) > line).length;

        const nextGm = slateGamesHydrated.find(g => g.awayAbbr === pAbbr || g.homeAbbr === pAbbr) || null;
        const teamOuts = getTeamOutListForPlayer(pAbbr, p);
        const hasOutBoost = teamOuts.length > 0;
        if (trendWithOutOnly && !hasOutBoost) return;

        cards.push({
          player: p,
          statKey: sk,
          statLabel: STAT_CONFIG[sk]?.label || sk.toUpperCase(),
          line,
          hits,
          total: vals.length,
          pct,
          streak,
          avg,
          minVal,
          avgMin,
          l5Text: `${l5Hits}/${l5Slice.length}`,
          games,
          nextGm,
          teamOuts,
          hasOutBoost
        });
      });
    });

    let finalCards = cards;
    if (trendMarket === "all") {
      cards.sort((a, b) => b.pct - a.pct || (Number(b.hasOutBoost) - Number(a.hasOutBoost)) || b.streak - a.streak || b.avg - a.avg);
      const perPlayer = {};
      finalCards = cards.filter(c => {
        const k = c.player.id || c.player.name;
        perPlayer[k] = (perPlayer[k] || 0) + 1;
        return perPlayer[k] <= 2;
      });
    }

    if (trendSort === "hit") {
      finalCards.sort((a, b) => b.pct - a.pct || (Number(b.hasOutBoost) - Number(a.hasOutBoost)) || b.streak - a.streak || b.avg - a.avg);
    } else if (trendSort === "streak") {
      finalCards.sort((a, b) => b.streak - a.streak || (Number(b.hasOutBoost) - Number(a.hasOutBoost)) || b.pct - a.pct || b.avg - a.avg);
    } else {
      finalCards.sort((a, b) => b.avg - a.avg || (Number(b.hasOutBoost) - Number(a.hasOutBoost)) || b.pct - a.pct);
    }

    __trTotalUniverseCount = Math.max(finalCards.length, totalUniverse);
    return finalCards;
  }

  const __trendLineOverrides = new Map(); // `${playerIdOrName}__${statKey}` -> customLine

  function __getTrendCardKey(c) {
    return `${c.player?.id || c.player?.name || ""}__${c.statKey || ""}`;
  }

  function __computeNextTrendLine(c, currentVal, deltaSign) {
    const cur = Number(currentVal);
    // Tenta avançar/recuar direto para a próxima linha real disponível na casa de aposta (se estiver a até 2.0 de distância)
    if (typeof __getPlayerRealOddsLines === "function") {
      const overLines = __getPlayerRealOddsLines(c.player?.name, c.player?.team, c.statKey)
        .filter(x => x.dir === "over")
        .map(x => Number(x.point))
        .filter(n => Number.isFinite(n))
        .sort((a, b) => a - b);
      if (overLines.length > 0) {
        if (deltaSign > 0) {
          const nxt = overLines.find(pt => pt > cur + 0.05);
          if (nxt !== undefined && (nxt - cur) <= 2.05) {
            return Number(nxt.toFixed(1));
          }
        } else {
          const prevList = overLines.filter(pt => pt < cur - 0.05);
          const prv = prevList.length ? prevList[prevList.length - 1] : undefined;
          if (prv !== undefined && (cur - prv) <= 2.05) {
            return Number(Math.max(0.5, prv).toFixed(1));
          }
        }
      }
    }
    const stepped = Math.max(0.5, Number((normalizeHalfLine(cur) + (deltaSign > 0 ? 1 : -1)).toFixed(1)));
    return stepped;
  }

  function __buildSingleTrendCardInnerHtml(c, idx, activeLine, animateBars = true) {
    const p = c.player;
    const pic = getPlayerHeadshotUrl(p.id, p.headshot);
    const ini = p.name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
    const tm = getTeamByAbbr(p.team);
    const tmLogo = getTeamLogoUrl(tm || p.team);

    const vals = c.games.map(g => getStatVal(g, c.statKey));
    const hits = vals.filter(v => v > activeLine).length;
    const total = vals.length;
    const pct = total ? Math.round((hits / total) * 100) : 0;
    let streak = 0;
    for (const v of vals) {
      if (v > activeLine) streak++;
      else break;
    }
    const l5Slice = (p.games || []).slice(0, 5);
    const l5Hits = l5Slice.filter(g => getStatVal(g, c.statKey) > activeLine).length;
    const l5Text = `${l5Hits}/${l5Slice.length}`;
    const pctBadgeCls = pct >= 90 ? "badge-green" : pct >= 75 ? "badge-blue" : pct >= 60 ? "badge-amber" : "badge-red";

    const teamGlowRgb = typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(tm?.abbr || p.team) : "16, 185, 129";
    let nextGameHtml = `<span class="badge badge-muted">Sem jogo hoje</span>`;
    if (c.nextGm) {
      const gmAway = __resolveGameTeamAbbr(c.nextGm.awayAbbr, c.nextGm.away);
      const gmHome = __resolveGameTeamAbbr(c.nextGm.homeAbbr, c.nextGm.home);
      const myAbbr = (tm?.abbr || p.team || "").toUpperCase();
      const isAway = gmAway === myAbbr;
      const oppAbbr = isAway ? gmHome : gmAway;
      const oppLogo = (isAway ? c.nextGm.homeLogo : c.nextGm.awayLogo) || (oppAbbr ? getTeamLogoUrl(oppAbbr) : "");
      const hhmm = String(c.nextGm.timeBRT || "").replace(/\s*BRT$/i, "").trim();
      nextGameHtml = `<span class="badge badge-muted" style="gap:4px;">${oppLogo ? `<img style="width:13px;height:13px;object-fit:contain;" src="${oppLogo}" alt="" loading="lazy" decoding="async" />` : ''}${isAway ? '@' : 'vs'} ${oppAbbr}${hhmm ? ` • ${hhmm}` : ''}</span>`;
    }

    const miniGames = c.games.slice(0, 10);
    const miniVals = miniGames.map(g => getStatVal(g, c.statKey));
    const maxV = Math.max(activeLine * 1.25, ...miniVals, 1);
    const refBottomPct = Math.min(92, (activeLine / maxV) * 100);
    const miniBarsHtml = miniGames.map((g, bIdx) => {
      const v = getStatVal(g, c.statKey);
      const hit = v > activeLine;
      const hPct = Math.max(10, Math.round((v / maxV) * 100));
      const oppShort = (g.opp || "").replace(/^vs\s+/i, "").replace(/^@\s+/i, "@");
      const growCls = animateBars ? " is-mini-grow" : "";
      const growStyle = animateBars ? ` --mini-delay:${Math.min(bIdx * 18, 180)}ms;` : "";
      return `
        <div class="trend-mini-col">
          <div class="trend-mini-val" style="color:${hit ? '#6EE7B7' : '#FCA5A5'}">${v}</div>
          <div class="trend-mini-bar${growCls} ${hit ? 'hit' : 'miss'}" style="height:${hPct}%;${growStyle}"></div>
          <div class="trend-mini-opp">${oppShort}</div>
        </div>
      `;
    }).join("");

    const oddBtnHtml = "";

    return `
      <div class="trend-ribbon">
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span class="badge ${pctBadgeCls}">${pct}% (${hits}/${total})</span>
          ${streak >= 2 ? `<span class="badge badge-amber">${ICO.zap} Seq. ${streak} jogos</span>` : ''}
        </div>
        ${nextGameHtml}
      </div>
      <div class="trend-card" style="--tr-team-rgb:${teamGlowRgb};">
        <div class="trend-sec trend-player-row">
          <div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;">
            <div class="trend-avatar">
              ${pic ? `<img src="${pic}" alt="${ini}" onerror="this.remove();this.parentElement.textContent='${ini}';" loading="lazy" decoding="async" />` : ini}
            </div>
            <div style="min-width:0; flex:1;">
              <div style="font-size:15px; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${__escHtml(p.name)}</div>
              <div style="font-size:11px; color:var(--muted); display:flex; align-items:center; gap:4px; margin-top:2px;">
                ${tmLogo ? `<img style="width:14px;height:14px;object-fit:contain;" src="${tmLogo}" alt="" loading="lazy" decoding="async" />` : ''}
                <span>${tm?.name || p.team} • ${p.pos || '-'}</span>
              </div>
              ${c.hasOutBoost ? (() => {
                const topOut = c.teamOuts[0];
                const extraCnt = c.teamOuts.length - 1;
                const outLabel = extraCnt > 0 ? `${topOut.shortName} +${extraCnt}` : topOut.name;
                return `<div style="margin-top:5px;"><span class="tr-out-pill"><span class="tr-out-pill-dot"></span>+Uso • Sem ${outLabel} (OUT)</span></div>`;
              })() : ''}
            </div>
          </div>
        </div>

        <div class="trend-sec trend-line-ctrl-row">
          <div class="tr-line-stepper">
            <button type="button" class="tr-step-btn" data-tr-minus="${idx}" ${activeLine <= 0.5 ? 'disabled' : ''} aria-label="Diminuir linha">−</button>
            <div class="tr-line-center">
              <div class="trend-line-main">Mais de ${activeLine.toFixed(1)}</div>
              <div class="trend-line-sub">${c.statLabel}</div>
            </div>
            <button type="button" class="tr-step-btn" data-tr-plus="${idx}" aria-label="Aumentar linha">+</button>
          </div>
          ${oddBtnHtml}
        </div>

        <div class="trend-sec trend-stats-row">
          <span style="font-size:11px; font-weight:700; color:var(--muted);">Últimos ${total} jogos</span>
          <div class="trend-metric-group">
            <div class="trend-metric"><strong>${c.avg.toFixed(1)}</strong><span>Média</span></div>
            <div class="trend-metric"><strong style="color:var(--green);">${c.minVal}</strong><span>Mín. pts</span></div>
            <div class="trend-metric"><strong style="color:#93C5FD;">${c.avgMin.toFixed(0)}'</strong><span>Min. jog.</span></div>
            <div class="trend-metric"><strong>${l5Text}</strong><span>L5</span></div>
          </div>
        </div>

        <div class="trend-sec" style="padding-top:8px; padding-bottom:10px;">
          <div class="trend-mini-chart">
            <div class="trend-mini-ref" style="bottom:calc(18px + ${refBottomPct * 0.54}px);"></div>
            ${miniBarsHtml}
          </div>
        </div>

        <div class="trend-sec trend-foot">
          <span style="font-size:11px; color:var(--muted);">Bateu em <strong style="color:var(--text);">${hits} de ${total}</strong> jogos</span>
          <div style="display:flex; gap:6px;">
            <button class="btn-sm" data-tr-add="${idx}">+ Bilhete</button>
            <button class="btn-primary" style="padding:6px 11px; font-size:12px;" data-tr-open="${idx}">Gráfico ${ICO.arrowRight}</button>
          </div>
        </div>
      </div>
    `;
  }

  // ===== V38: RENDERIZAÇÃO PROGRESSIVA 60FPS + EVENT DELEGATION EM TENDÊNCIAS =====
  let __trCurrentCards = [];
  let __trRenderedCount = 0;
  let __trNeedsRender = true;
  let __trDelegatedBound = false;
  let __trScrollObserver = null;
  const __TR_BATCH_SIZE = 20;

  function __trDisconnectObserver() {
    if (__trScrollObserver) {
      try { __trScrollObserver.disconnect(); } catch (_) {}
      __trScrollObserver = null;
    }
  }

  function __trEnsureDelegatedEvents(container) {
    if (!container || __trDelegatedBound) return;
    __trDelegatedBound = true;

    container.addEventListener("click", async (e) => {
      const moreBtn = e.target.closest("#btnLoadMoreTrends");
      if (moreBtn) {
        e.preventDefault();
        __trAppendNextBatch();
        return;
      }

      const actionBtn = e.target.closest("button[data-tr-minus], button[data-tr-plus], button[data-tr-open], button[data-tr-odd], button[data-tr-add]");
      if (!actionBtn) return;

      const wrapEl = actionBtn.closest(".trend-card-wrap[data-tr-card]");
      if (!wrapEl) return;
      const idx = Number(wrapEl.dataset.trCard);
      const c = __trCurrentCards[idx];
      if (!c) return;

      const cardKey = __getTrendCardKey(c);
      const getActiveLine = () => (__trendLineOverrides.has(cardKey) ? __trendLineOverrides.get(cardKey) : c.line);
      const refreshThisCard = () => {
        wrapEl.innerHTML = __buildSingleTrendCardInnerHtml(c, idx, getActiveLine(), false);
      };

      if (actionBtn.hasAttribute("data-tr-minus") || actionBtn.hasAttribute("data-tr-plus")) {
        const deltaSign = actionBtn.hasAttribute("data-tr-plus") ? 1 : -1;
        const nextVal = __computeNextTrendLine(c, getActiveLine(), deltaSign);
        __trendLineOverrides.set(cardKey, nextVal);
        refreshThisCard();
        return;
      }

      if (actionBtn.hasAttribute("data-tr-open")) {
        currentPlayer = JSON.parse(JSON.stringify(c.player));
        currentStat = c.statKey;
        currentLine = getActiveLine();
        chartWindow = Math.min(20, Math.max(5, trendWindow));
        if ($("shWindowSelect")) $("shWindowSelect").value = String(chartWindow);
        selectedBarIdx = -1;
        if ($("playerDetailsView")) {
          $("playerDetailsView").style.display = "block";
          if (typeof __ssPlayDetailExpand === "function") __ssPlayDetailExpand($("playerDetailsView"));
        }
        renderPlayer();
        if (typeof __restorePlayerViewHome === "function") __restorePlayerViewHome(false);
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-player"));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-player"));
        window.scrollTo(0, 0);
        return;
      }


      if (actionBtn.hasAttribute("data-tr-add")) {
        const curLine = getActiveLine();
        const ro = typeof __lookupRealOddForProp === "function"
          ? __lookupRealOddForProp(c.player?.name, c.player?.team, c.statKey, curLine, "over")
          : null;
        const realPrice = ro?.match?.price ? Number(ro.match.price.toFixed(2)) : 1.30;
        addToSlip({
          player: `${c.player.name} (${c.player.team})`,
          teamAbbr: c.player.team,
          statKey: c.statKey,
          dir: "over",
          line: curLine,
          market: `+${curLine.toFixed(1)} ${c.statLabel}`,
          odd: realPrice
        });
      }
    });
  }

  function __trAppendNextBatch() {
    const container = $("trendsListContainer");
    if (!container) return;
    __trDisconnectObserver();
    const oldMore = container.querySelector(".tr-load-more-wrap");
    if (oldMore) oldMore.remove();

    const start = __trRenderedCount;
    const end = Math.min(__trCurrentCards.length, start + __TR_BATCH_SIZE);
    if (start >= end) return;

    const chunkHtml = [];
    for (let idx = start; idx < end; idx++) {
      const c = __trCurrentCards[idx];
      const cardKey = __getTrendCardKey(c);
      const activeLine = __trendLineOverrides.has(cardKey) ? __trendLineOverrides.get(cardKey) : c.line;
      const delayMs = Math.min((idx - start) * 20, 240);
      chunkHtml.push(`<div class="trend-card-wrap ss-stagger-item" style="--stagger-delay:${delayMs}ms;" data-tr-card="${idx}">${__buildSingleTrendCardInnerHtml(c, idx, activeLine, true)}</div>`);
    }
    container.insertAdjacentHTML("beforeend", chunkHtml.join(""));
    __trRenderedCount = end;

    const rem = __trCurrentCards.length - __trRenderedCount;
    if (rem > 0) {
      container.insertAdjacentHTML("beforeend", `
        <div class="tr-load-more-wrap">
          <button type="button" class="tr-load-more-btn" id="btnLoadMoreTrends">Carregar mais (${rem} restantes)</button>
        </div>
      `);
      const sentinel = container.querySelector(".tr-load-more-wrap");
      if (sentinel && "IntersectionObserver" in window) {
        __trScrollObserver = new IntersectionObserver((entries) => {
          if (entries.some(en => en.isIntersecting)) {
            __trAppendNextBatch();
          }
        }, { rootMargin: "360px 0px" });
        __trScrollObserver.observe(sentinel);
      }
    }
  }

  function renderTrends(forceEvenIfHidden = false) {
    const container = $("trendsListContainer");
    if (!container) return;

    // Se a aba Tendências não está visível no momento, apenas marca como pendente (evita travar outras abas no poll de 12s!)
    const isTabVisible = Boolean($("tab-trends")?.classList.contains("active"));
    if (!forceEvenIfHidden && !isTabVisible) {
      __trNeedsRender = true;
      return;
    }

    __trNeedsRender = false;
    __trDisconnectObserver();
    __trEnsureDelegatedEvents(container);

    const cards = buildTrendCards();
    __trCurrentCards = cards;
    __trRenderedCount = 0;

    const totalRef = Math.max(cards.length, __trTotalUniverseCount || cards.length);
    if ($("trCountLabel")) {
      const lbl = $("trCountLabel");
      lbl.innerHTML = `<strong>${cards.length}</strong> de ${totalRef}`;
      const stEl = lbl.querySelector("strong");
      if (stEl && cards.length > 0 && typeof __ssCountUp === "function") {
        __ssCountUp(stEl, 0, cards.length, v => String(Math.round(v)), 260);
      }
    }
    if (typeof __syncTrendsFilterUi === "function") {
      __syncTrendsFilterUi(cards.length);
    }

    if (!cards.length) {
      if (trendsSyncInFlight) {
        container.innerHTML = __ssSkeleton("trends", "Buscando elencos, desfalques e estatísticas da rodada...");
        return;
      }
      const withOut = !!trendWithOutOnly;
      const emptyTitle = withOut ? "Nenhum atleta com desfalque confirmado" : "Nenhuma tendência com esses filtros";
      const emptySub = withOut
        ? "Tente reduzir a taxa mínima ou desativar \"Com Desfalque\" para ampliar os resultados."
        : "Tente reduzir a taxa mínima, trocar o mercado ou desativar \"Jogos de Hoje\".";
      container.innerHTML = `<div class="card empty-state tr-empty-state">
        <div class="tr-empty-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg></div>
        <div class="tr-empty-title">${emptyTitle}</div>
        <div class="tr-empty-sub">${emptySub}</div>
        <button type="button" class="tr-empty-btn" id="trEmptyClearBtn">Limpar filtros</button>
      </div>`;
      const clearBtn = $("trEmptyClearBtn");
      if (clearBtn) clearBtn.onclick = () => { $("btnClearTrendsFilters")?.click(); };
      return;
    }

    container.innerHTML = "";
    __trAppendNextBatch();
  }

  // Busca todos os elencos dos times da rodada na ESPN e carrega o gamelog dos atletas em lotes
  async function syncTrendsFromEspn(silent = false) {
    if (trendsSyncInFlight) return;
    trendsSyncInFlight = true;
    if (!silent) showToast("Carregando atletas da rodada...");
    if ($("trSourceLabel")) {
      $("trSourceLabel").textContent = "• Atualizando...";
    }
    if ($("tab-trends")?.classList.contains("active") && __trRenderedCount === 0) {
      renderTrends(true);
    }

    try {
      // Garante agenda carregada primeiro
      if (typeof loadEspnGames === "function" && (!gamesData || gamesData.length === 0)) {
        await loadEspnGames(true);
      }

      const d0 = getBrtDateInfo(0);
      const d1 = getBrtDateInfo(1);
      const slateGames = (gamesData || []).filter(g => (g.dateBucket || 'today') === 'today' || g.dateBucket === 'tomorrow');
      const targetGames = slateGames.length > 0 ? slateGames : (gamesData || []);

      // Mapeia sigla -> espnId do time a partir dos jogos sincronizados
      const teamMap = new Map(); // abbr -> { abbr, espnId, name, logo }
      targetGames.forEach(g => {
        if (g.awayAbbr) {
          const a = g.awayAbbr.toUpperCase().trim();
          teamMap.set(a, { abbr: a, espnId: g.awayId || "", name: g.awayName || a, logo: g.awayLogo || "" });
        }
        if (g.homeAbbr) {
          const h = g.homeAbbr.toUpperCase().trim();
          teamMap.set(h, { abbr: h, espnId: g.homeId || "", name: g.homeName || h, logo: g.homeLogo || "" });
        }
      });

      // Fallback para lista NBA_TEAMS se faltar espnId em algum time
      teamMap.forEach((info, abbr) => {
        if (!info.espnId && Array.isArray(NBA_TEAMS)) {
          const found = NBA_TEAMS.find(t => (t.abbr || "").toUpperCase() === abbr);
          if (found && found.espnId) info.espnId = String(found.espnId);
        }
      });

      const teamsList = Array.from(teamMap.values()).filter(t => t.espnId);
      const rosterAthletes = [];
      const seenAthIds = new Set();

      // Busca elencos de todos os times da rodada em paralelo
      await Promise.allSettled(teamsList.map(async tm => {
        try {
          const data = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${tm.espnId}/roster`);
          if (!data) return;
          const athletes = data.athletes || [];
          teamOutPlayersMap.set(tm.abbr, []);
          athletes.forEach(ath => {
            const aid = String(ath.id || "");
            if (!aid || seenAthIds.has(aid)) return;
            const injObj = (ath.injuries && ath.injuries[0]) || null;
            const injLabel = injObj?.status || injObj?.type?.name || injObj?.type?.description || "";
            const athName = ath.displayName || ath.fullName || "Atleta";
            const athPos = (ath.position && ath.position.abbreviation) || "-";
            if (injLabel && /\b(out|suspended|suspension|ir|fora)\b/i.test(injLabel)) {
              registerTeamOutPlayer(tm.abbr, { id: aid, name: athName, pos: athPos, status: injLabel });
            }
            const candidateAth = {
              id: aid,
              name: athName,
              team: tm.abbr,
              pos: athPos,
              headshot: (ath.headshot && ath.headshot.href) || `https://a.espncdn.com/i/headshots/nba/players/full/${aid}.png`,
              status: injLabel || "Active",
              statusDetail: injLabel ? `Status: ${injLabel}` : "Disponível para jogar.",
              injuries: ath.injuries || [],
              teammatesOut: [],
              oppInfo: `Rodada ${tm.abbr}`,
              spread: 0,
              b2b: false,
              games: []
            };
            if (!isAthleteAvailableForGame(candidateAth)) return;
            seenAthIds.add(aid);
            rosterAthletes.push(candidateAth);
          });
        } catch (_) {}
      }));

      // Complementa o mapa de desfalques (OUT) direto dos relatórios oficiais das partidas de hoje
      const eventIdsForInj = targetGames.filter(g => g.eventId).map(g => String(g.eventId)).slice(0, 12);
      if (eventIdsForInj.length > 0) {
        await Promise.allSettled(eventIdsForInj.map(async evId => {
          try {
            const sumData = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${evId}`);
            (Array.isArray(sumData?.injuries) ? sumData.injuries : []).forEach(blk => {
              const tAbbr = String(blk?.team?.abbreviation || "").toUpperCase();
              if (!tAbbr) return;
              (Array.isArray(blk?.injuries) ? blk.injuries : []).forEach(it => {
                const st = String(it?.status || it?.type?.description || it?.type?.name || "");
                if (/\b(out|suspended|suspension|ir|fora)\b/i.test(st)) {
                  const ath = it?.athlete || {};
                  registerTeamOutPlayer(tAbbr, {
                    id: String(ath.id || ""),
                    name: ath.displayName || ath.shortName || "",
                    pos: ath.position?.abbreviation || "",
                    status: st
                  });
                }
              });
            });
          } catch (_) {}
        }));
      }

      // Mescla com atletas existentes no trendsPool para preservar dados já baixados
      const existingById = new Map();
      trendsPool.forEach(p => {
        if (p.id) existingById.set(String(p.id), p);
      });

      const activePool = rosterAthletes.length > 0 ? rosterAthletes.map(ra => {
        const prev = existingById.get(ra.id);
        return prev ? { ...ra, games: prev.games && prev.games.length ? prev.games : ra.games } : ra;
      }) : trendsPool;

      // Mantém também jogadores que não estão na rodada atual caso o usuário desative "Só Jogos de Hoje"
      const activeIds = new Set(activePool.map(p => String(p.id)));
      const benchPool = trendsPool.filter(p => !activeIds.has(String(p.id)));

      // Busca gamelogs em lotes de 14 requisições para não sobrecarregar o navegador
      const toFetch = activePool.filter(p => !p.games || p.games.length < 5);
      const batchSize = 14;
      let loadedGamelogs = 0;

      for (let i = 0; i < toFetch.length; i += batchSize) {
        const batch = toFetch.slice(i, i + batchSize);
        await Promise.allSettled(batch.map(async p => {
          try {
            const data = await fetchFreshJson(`https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/${p.id}/gamelog`);
            if (!data) return;
            const parsed = parseEspnGamelogEvents(data);
            if (parsed.length > 0) {
              p.games = parsed;
              loadedGamelogs++;
            }
          } catch (_) {}
        }));
      }

      trendsPool = [...activePool, ...benchPool];
      const totalWithGames = trendsPool.filter(p => p.games && p.games.length >= 3).length;
      if (totalWithGames >= 10) {
        const compactPool = trendsPool.slice(0, 140).map(p => ({
          id: p.id, name: p.name, team: p.team, pos: p.pos, headshot: p.headshot,
          injury: p.injury, games: Array.isArray(p.games) ? p.games.slice(0, 20) : []
        }));
        __ssSmartCache.set("trends_pool", compactPool);
      }

      if ($("trSourceLabel")) {
        $("trSourceLabel").textContent = activePool.length > 0
          ? `• ${totalWithGames} atletas`
          : "• Base local";
      }

      trendsSyncInFlight = false;
      __trLastAutoSyncTs = Date.now();
      __trNeedsRender = true;
      renderTrends();
      if (typeof renderQuickChips === "function") renderQuickChips();
      if (!silent) {
        showToast(`Rodada sincronizada: ${activePool.length} atletas de ${teamsList.length || slateGames.length * 2} times!`);
      }
    } catch (_) {
      trendsSyncInFlight = false;
      if ($("trSourceLabel")) {
        $("trSourceLabel").textContent = "• Base local";
      }
      renderTrends();
      if (!silent) showToast("Não foi possível atualizar todos os elencos agora.");
    }
  }

  // ===== V35: CONTROLES, BOTTOM SHEET & AUTO-REFRESH DA ABA TENDÊNCIAS =====
  function __getActiveTrendsFilterCount() {
    let cnt = 0;
    if (trendTodayOnly) cnt++;
    if (trendWithOutOnly) cnt++;
    if (trendPos && trendPos !== "all") cnt++;
    if ((trendSearch || "").trim()) cnt++;
    if (trendWindow !== 10) cnt++;
    if (trendMinHit !== 80) cnt++;
    return cnt;
  }

  function __syncTrendsFilterUi(cardsLen = null) {
    const activeCnt = __getActiveTrendsFilterCount();
    const badge = $("trFilterBadgeCount");
    if (badge) {
      badge.textContent = String(activeCnt);
      badge.classList.toggle("show", activeCnt > 0);
    }
    if ($("btnOpenTrendsFilters")) {
      $("btnOpenTrendsFilters").classList.toggle("has-active", activeCnt > 0);
    }
    const clearLink = $("btnClearTrendsFilters");
    if (clearLink) {
      clearLink.classList.toggle("show", activeCnt > 0 || trendMarket !== "all");
    }
    if ($("trTodayOnlyBtn")) $("trTodayOnlyBtn").classList.toggle("active", Boolean(trendTodayOnly));
    if ($("trOutBoostBtn")) $("trOutBoostBtn").classList.toggle("active", Boolean(trendWithOutOnly));

    if ($("trWindowSeg")) {
      $("trWindowSeg").querySelectorAll("button[data-tw]").forEach(b => {
        b.classList.toggle("active", parseInt(b.dataset.tw, 10) === trendWindow);
      });
    }
    if ($("trMinHitPills")) {
      $("trMinHitPills").querySelectorAll("button[data-hit]").forEach(b => {
        b.classList.toggle("active", parseInt(b.dataset.hit, 10) === trendMinHit);
      });
    }
    if ($("trMinHitSelect")) $("trMinHitSelect").value = String(trendMinHit);

    if ($("trPosPills")) {
      $("trPosPills").querySelectorAll("button[data-pos]").forEach(b => {
        b.classList.toggle("active", (b.dataset.pos || "all") === trendPos);
      });
    }
    if ($("trPosSelect")) $("trPosSelect").value = trendPos;

    if ($("trMarketTabs")) {
      $("trMarketTabs").querySelectorAll("button[data-tm]").forEach(b => {
        b.classList.toggle("active", (b.dataset.tm || "all") === trendMarket);
      });
    }

    const sortLabels = { hit: "Maior acerto", streak: "Maior sequência", avg: "Maior média" };
    if ($("trSortPillLabel")) $("trSortPillLabel").textContent = sortLabels[trendSort] || "Maior acerto";
    if ($("trSortSelect")) $("trSortSelect").value = trendSort;

    if ($("trClearSearch")) {
      $("trClearSearch").classList.toggle("show", Boolean((trendSearch || "").trim()));
    }
    if ($("btnToggleTrSearch")) {
      const wrapOpen = $("trQuickSearchWrap")?.classList.contains("open");
      $("btnToggleTrSearch").classList.toggle("active", Boolean(wrapOpen || (trendSearch || "").trim()));
    }
    if ($("btnSheetApplyTrends") && cardsLen !== null) {
      $("btnSheetApplyTrends").textContent = `Ver ${cardsLen} ${cardsLen === 1 ? "tendência" : "tendências"}`;
    }
  }

  function __openTrendsFilterModal() {
    __syncTrendsFilterUi();
    const modal = $("trendsFilterModal");
    modal?.classList.add("open");
    if (modal) __ssFocusModal(modal, "#btnCloseTrendsFilters");
  }

  function __closeTrendsFilterModal() {
    const modal = $("trendsFilterModal");
    modal?.classList.remove("open");
    __ssRestoreFocusAfterModal(modal);
  }

  function __clearAllTrendsFilters() {
    trendMarket = "all";
    trendWindow = 10;
    trendMinHit = 70;
    trendPos = "all";
    trendSearch = "";
    trendTodayOnly = false;
    trendWithOutOnly = false;
    if ($("trSearchInput")) $("trSearchInput").value = "";
    if ($("trQuickSearchWrap")) $("trQuickSearchWrap").classList.remove("open");
    renderTrends();
  }

  async function __onEnterTrendsTab(forceRefresh = false) {
    // Renderiza no próximo frame apenas se estiver pendente ou vazio (transição 60fps sem engasgar!)
    if (__trNeedsRender || __trRenderedCount === 0) {
      requestAnimationFrame(() => {
        if ($("tab-trends")?.classList.contains("active")) {
          renderTrends(true);
        }
      });
    } else if (typeof __syncTrendsFilterUi === "function") {
      __syncTrendsFilterUi(__trCurrentCards.length);
    }

    // trends.json só é baixado quando a aba Tendências é aberta. Quando o arquivo
    // carrega, ele marca __trLastAutoSyncTs e evita o sync pesado direto na ESPN.
    if (!__preloadedTrendsLoaded) {
      await __ensurePreloadedTrendsLoaded();
    }

    const now = Date.now();
    const shouldSync = forceRefresh || (__trLastAutoSyncTs === 0) || ((now - __trLastAutoSyncTs) > 120000);
    if (!shouldSync || trendsSyncInFlight) return;
    __trLastAutoSyncTs = now;

    const syncBtn = $("btnSyncTrends");
    if (syncBtn) syncBtn.classList.add("is-spinning");
    try {
      if (typeof syncEspnGames === "function" && (!gamesData || gamesData.length === 0)) {
        await syncEspnGames(true);
      }
      await syncTrendsFromEspn(true);
    } catch (_) {
    } finally {
      if (syncBtn) syncBtn.classList.remove("is-spinning");
    }
  }

  // Bind Trend Filter Controls (com proteção contra null)
  if ($("trMarketTabs")) {
    $("trMarketTabs").querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        trendMarket = b.dataset.tm || "all";
        renderTrends();
        if (typeof b.scrollIntoView === "function") {
          b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      };
    });
  }
  if ($("trWindowSeg")) {
    $("trWindowSeg").querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        trendWindow = parseInt(b.dataset.tw, 10) || 10;
        renderTrends();
      };
    });
  }
  if ($("trMinHitPills")) {
    $("trMinHitPills").querySelectorAll("button[data-hit]").forEach(b => {
      b.onclick = () => {
        trendMinHit = parseInt(b.dataset.hit, 10) || 80;
        renderTrends();
      };
    });
  }
  if ($("trPosPills")) {
    $("trPosPills").querySelectorAll("button[data-pos]").forEach(b => {
      b.onclick = () => {
        trendPos = b.dataset.pos || "all";
        renderTrends();
      };
    });
  }
  if ($("trTodayOnlyBtn")) {
    $("trTodayOnlyBtn").onclick = () => {
      trendTodayOnly = !trendTodayOnly;
      renderTrends();
    };
  }
  if ($("trOutBoostBtn")) {
    $("trOutBoostBtn").onclick = () => {
      trendWithOutOnly = !trendWithOutOnly;
      renderTrends();
    };
  }
  if ($("trMinHitSelect")) $("trMinHitSelect").onchange = e => { trendMinHit = parseInt(e.target.value, 10) || 80; renderTrends(); };
  if ($("trPosSelect")) $("trPosSelect").onchange = e => { trendPos = e.target.value; renderTrends(); };
  if ($("trSortSelect")) $("trSortSelect").onchange = e => { trendSort = e.target.value; renderTrends(); };
  let __trSearchTimer = null;
  if ($("trSearchInput")) $("trSearchInput").oninput = e => { trendSearch = e.target.value; clearTimeout(__trSearchTimer); __trSearchTimer = setTimeout(() => renderTrends(true), 140); };
  if ($("trClearSearch")) $("trClearSearch").onclick = () => { if ($("trSearchInput")) $("trSearchInput").value = ""; trendSearch = ""; renderTrends(); };

  if ($("btnToggleTrSearch")) {
    $("btnToggleTrSearch").onclick = () => {
      const wrap = $("trQuickSearchWrap");
      if (!wrap) return;
      const opening = !wrap.classList.contains("open");
      wrap.classList.toggle("open", opening);
      __syncTrendsFilterUi();
      if (opening && $("trSearchInput")) {
        setTimeout(() => $("trSearchInput").focus(), 60);
      }
    };
  }
  if ($("btnOpenTrendsFilters")) $("btnOpenTrendsFilters").onclick = () => __openTrendsFilterModal();
  if ($("btnCloseTrendsFilters")) $("btnCloseTrendsFilters").onclick = () => __closeTrendsFilterModal();
  if ($("btnSheetApplyTrends")) $("btnSheetApplyTrends").onclick = () => __closeTrendsFilterModal();
  if ($("btnClearTrendsFilters")) $("btnClearTrendsFilters").onclick = () => __clearAllTrendsFilters();
  if ($("btnSheetClearTrends")) {
    $("btnSheetClearTrends").onclick = () => {
      __clearAllTrendsFilters();
      __closeTrendsFilterModal();
    };
  }
  if ($("trendsFilterModal")) {
    $("trendsFilterModal").addEventListener("click", (e) => {
      if (e.target === $("trendsFilterModal")) __closeTrendsFilterModal();
    });
  }
  if ($("btnSyncTrends")) $("btnSyncTrends").onclick = async () => {
    const syncBtn = $("btnSyncTrends");
    if (syncBtn) syncBtn.classList.add("is-spinning");
    __trLastAutoSyncTs = Date.now();
    try {
      if (typeof syncEspnGames === "function") await syncEspnGames(true);
      await syncTrendsFromEspn(false);
    } finally {
      if (syncBtn) syncBtn.classList.remove("is-spinning");
    }
  };

  // ===== OCR SCREENSHOT READER (Tesseract.js on-demand + Smart Slip Parser) =====
  function detectStatKeyStrict(text) {
    const t = (text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (/pra\b|pts[-+\s/]*reb[-+\s/]*ast|pontos.*rebotes.*assist/.test(t)) return "pra";
    if (/p\+r|pts[-+\s/]*reb|pontos[-+\s/]*rebotes/.test(t)) return "pr";
    if (/p\+a|pts[-+\s/]*ast|pontos[-+\s/]*assist/.test(t)) return "pa";
    if (/r\+a|reb[-+\s/]*ast|rebotes[-+\s/]*assist/.test(t)) return "ra";
    if (/duplo[\s-]*duplo|double[\s-]*double|\bduplo\b|\bdd\b/.test(t)) return "dd";
    if (/3\s*p|cestas?\s*de\s*3|tripl|3pt|3\s*pontos/.test(t)) return "three";
    if (/2\s*p|cestas?\s*de\s*2|2pt/.test(t)) return "two";
    if (/assist|ass\b|ast\b/.test(t)) return "ast";
    if (/rebot|reb\b/.test(t)) return "reb";
    if (/\btotal\b/.test(t)) return "total";
    if (/pontos|pts\b/.test(t)) return "pts";
    return null;
  }

  function detectStatKey(text) {
    return detectStatKeyStrict(text) || "pts";
  }

  function extractNumber(text) {
    const m = (text || "").replace(",", ".").match(/\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : 10.5;
  }

  function __normalizeOcrLineForLegs(line) {
    let s = String(line || "");
    // Corrige espacos em decimais (ex: "7, 5" -> "7,5")
    s = s.replace(/(\d)\s*[.,]\s*(\d)/g, "$1,$2");
    // Corrige erros de OCR dentro da sigla do time entre parenteses/colchetes: (CH1) -> (CHI), (M1A) -> (MIA), (N0P) -> (NOP)
    s = s.replace(/[\(\[]\s*([A-Za-z0-9|!]{2,4})\s*[\)\]]/g, (_, code) => {
      const fixed = String(code)
        .replace(/[1|!]/g, "I")
        .replace(/0/g, "O")
        .toUpperCase();
      return `(${fixed})`;
    });
    // Corrige erros comuns de OCR nas palavras "mais" e "menos"
    s = s.replace(/\b(?:ma1s|mals|rnais|majs)\b/gi, "mais");
    s = s.replace(/\b(?:rnenos|men0s)\b/gi, "menos");
    return s;
  }

  async function __preprocessImageForOcr(src) {
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        if (typeof src === "string") return resolve(src);
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("read error"));
        reader.readAsDataURL(src);
      });
      if (!dataUrl) return src;
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => reject(new Error("img error"));
        im.src = dataUrl;
      });
      const scale = img.width < 1100 ? 2 : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return src;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      // Usa min(R,G,B) + leve contraste para transformar texto azul/colorido em preto nitido no fundo branco
      for (let i = 0; i < d.length; i += 4) {
        const m = Math.min(d[i], d[i + 1], d[i + 2]);
        let v = Math.round((m - 128) * 1.35 + 128);
        if (v < 0) v = 0;
        if (v > 255) v = 255;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
      }
      ctx.putImageData(imgData, 0, 0);
      return canvas.toDataURL("image/png");
    } catch (_) {
      return src;
    }
  }

  function parseBetSlipText(rawText) {
    const rawLines = rawText
      .split(/\r?\n/)
      .map(l => __normalizeOcrLineForLegs(l).replace(/^[\s•●○◦▪▫\-–—o0*]+\s*(?=[A-Za-zÀ-ÿ])/u, "").trim())
      .filter(Boolean);

    // Junta linhas quebradas por nomes longos ou quebras de OCR (ex: "Tre Jones" + "(CHI) mais 7,5" ou "(CHI)" + "mais 7,5")
    const lines = [];
    for (let i = 0; i < rawLines.length; i++) {
      const cur = rawLines[i];
      const nxt = rawLines[i + 1] || "";
      const isPlayerOnly = /^[A-Za-zÀ-ÿ.'\-]+(?:\s+[A-Za-zÀ-ÿ.'\-]+){1,3}$/.test(cur) && !/(pontos|rebotes|assist|prorroga|criar|aposta|multipla|m[uú]ltipla|total|cota[cç]|valor|ganho)/i.test(cur);
      if (
        (/(mais|menos|over|under|\+)\s*(?:de)?$/i.test(cur) && /^\d+(?:[.,]\d+)?\b/.test(nxt)) ||
        (/\([A-Za-z]{2,4}\)$/.test(cur) && /^(?:[^A-Za-zÀ-ÿ]*(?:mais|menos|over|under|\+))\s*(?:de\s*)?\d+(?:[.,]\d+)?\b/i.test(nxt)) ||
        (isPlayerOnly && /^(?:\([A-Za-z]{2,4}\)\s*)?(?:[^A-Za-zÀ-ÿ]*(?:mais|menos|over|under|\+))\s*(?:de\s*)?\d+(?:[.,]\d+)?\b/i.test(nxt))
      ) {
        lines.push(`${cur} ${nxt}`);
        i++;
      } else {
        lines.push(cur);
      }
    }

    const legs = [];
    let detectedStake = 20;
    let detectedOdd = 0;

    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (/valor\s*(total)?\s*(de|da)?\s*aposta/i.test(l)) {
        const m = (l + " " + (lines[i+1] || "")).match(/R\$\s*(\d+[.,]\d{2})/i);
        if (m) detectedStake = parseFloat(m[1].replace(",", "."));
      }
      if (/cota[cç][oõ]es\s*totais|odd\s*total/i.test(l)) {
        const m = (l + " " + (lines[i+1] || "")).match(/(\d+[.,]\d{2})/);
        if (m) detectedOdd = parseFloat(m[1].replace(",", "."));
      }
    }

    let currentMatchup = null; // { awayAbbr, homeAbbr, awayName, homeName }
    let pendingSingleTeam = null;
    let pendingMarketStat = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const next = lines[i + 1] || "";

      const hasPlayerNumbers = /(mais|menos|over|under|\+)\s*(?:de\s*)?(\d+[.,]\d+|\d+)/i.test(line);

      // 1) Detecta confronto na mesma linha (ex: "NY Knicks x Washington Wizards", "Utah Jazz x Milwaukee Bucks")
      if (!hasPlayerNumbers) {
        const teamsInLine = findAllTeamsInLine(line);
        if (teamsInLine.length >= 2) {
          currentMatchup = {
            awayAbbr: teamsInLine[0].abbr,
            homeAbbr: teamsInLine[1].abbr,
            awayName: teamsInLine[0].name,
            homeName: teamsInLine[1].name
          };
          pendingSingleTeam = null;
          pendingMarketStat = null;
          continue;
        }
        // 2) Detecta confronto empilhado em 2 linhas (ex: "Cleveland Cavaliers" na linha 1 e "Orlando Magic" na linha 2)
        if (teamsInLine.length === 1 && !detectStatKeyStrict(line) && line.length < 36) {
          if (pendingSingleTeam && pendingSingleTeam.abbr !== teamsInLine[0].abbr) {
            currentMatchup = {
              awayAbbr: pendingSingleTeam.abbr,
              homeAbbr: teamsInLine[0].abbr,
              awayName: pendingSingleTeam.name,
              homeName: teamsInLine[0].name
            };
            pendingSingleTeam = null;
            pendingMarketStat = null;
          } else {
            pendingSingleTeam = teamsInLine[0];
          }
          continue;
        }
      }

      // 3) Cabeçalho de mercado ANTES do jogador (99play)
      const headerStat = !hasPlayerNumbers ? detectStatKeyStrict(line) : null;
      if (headerStat) {
        pendingMarketStat = headerStat;
        continue;
      }

      // 3.5) Padrão Duplo-Duplo (99play): "Para fazer um Duplo Duplo (incluindo Prorrogação)" + "Victor Wembanyama (SAS)"
      const cleanedLine = line.replace(/^[^A-Za-zÀ-ÿ]+/, "").trim();
      if (pendingMarketStat === "dd" && !hasPlayerNumbers) {
        const isNoiseDd = /^(incluindo|prorroga[cç][aã]o|criar|aposta|aberto|m[uú]ltipla|total|cota[cç]|valor|ganho|para\s+fazer|\d)/i.test(cleanedLine);
        const ddMatch = !isNoiseDd ? cleanedLine.match(/^([A-Za-zÀ-ÿ.'\-]+(?:\s+[A-Za-zÀ-ÿ.'\-]+){1,4})\s*(?:\(([A-Za-z]{2,4})\))?$/) : null;
        if (ddMatch) {
          const rawPlayer = ddMatch[1].trim();
          const teamCode = ddMatch[2] ? ddMatch[2].toUpperCase() : "";
          const teamAbbr = teamCode ? ` (${teamCode})` : "";
          let legMatchup = currentMatchup ? { ...currentMatchup } : null;
          if (teamCode) {
            const teamGm = findGameForTeamAbbr(teamCode);
            if (teamGm && teamGm.awayAbbr && teamGm.homeAbbr) {
              legMatchup = {
                awayAbbr: teamGm.awayAbbr,
                homeAbbr: teamGm.homeAbbr,
                awayName: teamGm.awayName || teamGm.awayAbbr,
                homeName: teamGm.homeName || teamGm.homeAbbr
              };
            }
          }
          legs.push({
            player: rawPlayer + teamAbbr,
            teamAbbr: teamCode,
            matchup: legMatchup,
            statKey: "dd",
            dir: "over",
            line: 0.5,
            odd: 1.30
          });
          pendingMarketStat = null;
          pendingSingleTeam = null;
          continue;
        }
      }

      // 4) Padrão A: Jogador (TIME) mais/menos 17,5
      const pMatch = cleanedLine.match(/([A-Za-zÀ-ÿ.'\-]+(?:\s+[A-Za-zÀ-ÿ.'\-]+){1,4})\s*(?:\(([A-Za-z]{2,4})\))?\s*[^A-Za-zÀ-ÿ\d]*(mais|menos|over|under|\+)\s*(?:de\s*)?(\d+[.,]\d+|\d+)/i);
      if (pMatch) {
        const rawPlayer = pMatch[1].replace(/^[^A-Za-zÀ-ÿ]+/, "").trim();
        const teamCode = pMatch[2] ? pMatch[2].toUpperCase() : "";
        const teamAbbr = teamCode ? ` (${teamCode})` : "";
        const dirWord = pMatch[3].toLowerCase();
        const dir = (dirWord === "menos" || dirWord === "under") ? "under" : "over";
        const val = parseFloat(pMatch[4].replace(",", "."));
        if (/^(total|criar|aposta|mais|menos|multipla|múltipla)$/i.test(rawPlayer)) continue;

        const statOnSameLine = detectStatKeyStrict(cleanedLine);
        const statBelow = !/(mais|menos|over|under|\+)\s*\d/i.test(next) ? detectStatKeyStrict(next) : null;
        const statKey = statOnSameLine || pendingMarketStat || statBelow || "pts";

        let legMatchup = currentMatchup ? { ...currentMatchup } : null;
        if (teamCode) {
          const teamGm = findGameForTeamAbbr(teamCode);
          if (teamGm && teamGm.awayAbbr && teamGm.homeAbbr) {
            legMatchup = {
              awayAbbr: teamGm.awayAbbr,
              homeAbbr: teamGm.homeAbbr,
              awayName: teamGm.awayName || teamGm.awayAbbr,
              homeName: teamGm.homeName || teamGm.homeAbbr
            };
          } else if (legMatchup && legMatchup.awayAbbr !== teamCode && legMatchup.homeAbbr !== teamCode) {
            legMatchup = null;
          }
        }

        legs.push({
          player: rawPlayer + teamAbbr,
          teamAbbr: teamCode,
          matchup: legMatchup,
          statKey,
          dir,
          line: val,
          odd: 1.30
        });
        pendingMarketStat = null;
        pendingSingleTeam = null;
        continue;
      }

      // 5) Padrão B: Total do Jogo
      const totMatch = line.match(/^(mais|menos|over|under)\s*(?:de\s*)?(\d{3}[.,]\d|\d{3})/i);
      if (totMatch) {
        const dir = /menos|under/i.test(totMatch[1]) ? "under" : "over";
        const val = parseFloat(totMatch[2].replace(",", "."));
        const matchLabel = currentMatchup ? `${currentMatchup.awayName} x ${currentMatchup.homeName}` : "Jogo NBA";
        legs.push({
          player: matchLabel,
          matchup: currentMatchup ? { ...currentMatchup } : null,
          statKey: "total",
          dir,
          line: val,
          odd: 1.35
        });
        pendingMarketStat = null;
      }
    }

    return { legs, stake: detectedStake, totalOdd: detectedOdd };
  }

  function loadTesseract() {
    return new Promise((resolve, reject) => {
      if (window.Tesseract) return resolve(window.Tesseract);
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error("Falha ao carregar OCR."));
      document.head.appendChild(s);
    });
  }

  function renderOcrEditorLegs() {
    const box = $("ocrLegsContainer");
    if (!ocrDraftLegs.length) {
      box.innerHTML = `<div style="font-size:12px; color:var(--amber); margin-bottom:8px;">Nenhuma linha detectada automaticamente. Clique em <strong>+ Nova Linha</strong> ou cole o texto abaixo.</div>`;
      return;
    }
    box.innerHTML = ocrDraftLegs.map((lg, idx) => `
      <div class="ocr-leg-edit">
        <input type="text" class="mini-inp" value="${lg.player}" placeholder="Jogador / Jogo" data-ocr-f="player" data-i="${idx}" />
        <select class="mini-inp" data-ocr-f="statKey" data-i="${idx}">
          <option value="pts" ${lg.statKey==='pts'?'selected':''}>Pontos</option>
          <option value="reb" ${lg.statKey==='reb'?'selected':''}>Rebotes</option>
          <option value="ast" ${lg.statKey==='ast'?'selected':''}>Assistências</option>
          <option value="pra" ${lg.statKey==='pra'?'selected':''}>Pts, Reb e Ass</option>
          <option value="pr" ${lg.statKey==='pr'?'selected':''}>Pts+Reb</option>
          <option value="pa" ${lg.statKey==='pa'?'selected':''}>Pts+Ast</option>
          <option value="ra" ${lg.statKey==='ra'?'selected':''}>Reb+Ast</option>
          <option value="three" ${lg.statKey==='three'?'selected':''}>3 Pontos</option>
          <option value="two" ${lg.statKey==='two'?'selected':''}>2 Pontos</option>
          <option value="dd" ${lg.statKey==='dd'?'selected':''}>Duplo-Duplo</option>
          <option value="total" ${lg.statKey==='total'?'selected':''}>Total Jogo</option>
        </select>
        <select class="mini-inp" data-ocr-f="dir" data-i="${idx}">
          <option value="over" ${lg.dir==='over'?'selected':''}>Mais +</option>
          <option value="under" ${lg.dir==='under'?'selected':''}>Menos -</option>
        </select>
        <input type="number" step="0.5" class="mini-inp" value="${lg.line}" data-ocr-f="line" data-i="${idx}" />
        <button class="btn-sm" style="color:var(--red); padding:5px 8px;" data-ocr-del="${idx}" aria-label="Remover linha">${ICO.x}</button>
      </div>
    `).join("");

    box.querySelectorAll("[data-ocr-f]").forEach(el => {
      el.onchange = () => {
        const i = Number(el.dataset.i);
        const f = el.dataset.ocrF;
        ocrDraftLegs[i][f] = f === "line" ? (parseFloat(el.value) || 0.5) : el.value;
        if (f === "statKey" && el.value === "dd") {
          ocrDraftLegs[i].dir = "over";
          ocrDraftLegs[i].line = 0.5;
          renderOcrEditorLegs();
        }
      };
    });
    box.querySelectorAll("[data-ocr-del]").forEach(btn => {
      btn.onclick = () => {
        ocrDraftLegs.splice(Number(btn.dataset.ocrDel), 1);
        updateDraftBadge();
        renderOcrEditorLegs();
      };
    });
  }

  $("btnPickScreenshot").onclick = () => $("ocrFileInput").click();

  $("ocrFileInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imgUrl = URL.createObjectURL(file);
    $("ocrPreviewImg").src = imgUrl;
    $("ocrPreviewImg").style.display = "inline-block";
    $("ocrProgressWrap").classList.add("show");
    $("ocrEditor").classList.remove("show");
    $("ocrStatusLabel").textContent = "Carregando motor OCR...";
    $("ocrPctLabel").textContent = "10%";
    $("ocrProgressBar").style.width = "10%";

    try {
      const Tesseract = await loadTesseract();
      const ocrInput = await __preprocessImageForOcr(file);
      const result = await Tesseract.recognize(ocrInput, "por+eng", {
        logger: m => {
          if (m.status === "recognizing text") {
            const p = Math.round((m.progress || 0) * 100);
            $("ocrStatusLabel").textContent = "Lendo texto do bilhete...";
            $("ocrPctLabel").textContent = p + "%";
            $("ocrProgressBar").style.width = p + "%";
          } else if (m.status) {
            $("ocrStatusLabel").textContent = "Preparando imagem...";
          }
        }
      });

      const text = result.data?.text || "";
      $("ocrRawText").value = text;
      const parsed = parseBetSlipText(text);
      ocrDraftLegs = parsed.legs;
      $("ocrStakeInput").value = parsed.stake || 20;
      $("ocrTotalOddInput").value = parsed.totalOdd > 1 ? parsed.totalOdd.toFixed(2) : (Math.pow(1.32, Math.max(1, ocrDraftLegs.length))).toFixed(2);

      $("ocrProgressWrap").classList.remove("show");
      $("ocrEditor").classList.add("show");
      renderOcrEditorLegs();
      showToast(ocrDraftLegs.length ? `${ocrDraftLegs.length} seleções lidas do print!` : "Print lido — confira ou ajuste as linhas.");
    } catch (err) {
      $("ocrProgressWrap").classList.remove("show");
      $("ocrEditor").classList.add("show");
      renderOcrEditorLegs();
      showToast("Erro ao ler print offline. Você pode adicionar as linhas abaixo.");
    }
    e.target.value = "";
  });

  $("btnManualOcrEditor").onclick = () => {
    if (!ocrDraftLegs.length) {
      ocrDraftLegs = [{ player: "Tyler Herro", statKey: "pts", dir: "over", line: 19.5, odd: 1.30 }];
    }
    $("ocrEditor").classList.add("show");
    renderOcrEditorLegs();
  };

  $("btnAddOcrLeg").onclick = () => {
    ocrDraftLegs.push({ player: "", statKey: "pts", dir: "over", line: 15.5, odd: 1.30 });
    renderOcrEditorLegs();
  };

  $("btnReparseRaw").onclick = () => {
    const parsed = parseBetSlipText($("ocrRawText").value || "");
    ocrDraftLegs = parsed.legs;
    if (parsed.stake) $("ocrStakeInput").value = parsed.stake;
    if (parsed.totalOdd > 1) $("ocrTotalOddInput").value = parsed.totalOdd.toFixed(2);
    renderOcrEditorLegs();
    showToast(`${ocrDraftLegs.length} linhas extraídas do texto!`);
  };

  $("btnCancelOcr").onclick = () => {
    $("ocrEditor").classList.remove("show");
    $("ocrPreviewImg").style.display = "none";
  };

  $("btnConfirmOcrTicket").onclick = () => {
    const valid = ocrDraftLegs.filter(l => l.player.trim().length > 1);
    if (!valid.length) return showToast("Informe pelo menos 1 jogador/seleção!");

    const stake = parseFloat($("ocrStakeInput").value) || 20;
    const totalOdd = parseFloat($("ocrTotalOddInput").value) || 2.0;
    const now = new Date();
    const statLabels = { pts: "Pontos", reb: "Rebotes", ast: "Assistências", pra: "Pts, Reb e Ass", pr: "Pts+Reb", pa: "Pts+Ass", ra: "Reb+Ass", three: "3 Pontos", two: "2 Pontos", dd: "Duplo-Duplo", total: "Total Pontos" };

    savedTickets.unshift({
      id: Date.now(),
      source: "Print OCR",
      date: now.toLocaleDateString("pt-BR") + " " + now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      stake,
      totalOdd: +totalOdd.toFixed(2),
      legs: valid.map(l => ({
        player: l.player.trim(),
        teamAbbr: l.teamAbbr || "",
        matchup: l.matchup || null,
        statKey: l.statKey,
        dir: l.dir,
        line: Number(l.line),
        market: l.statKey === "dd" ? "Duplo-Duplo" : `${l.dir === 'under' ? 'Menos de' : 'Mais de'} ${Number(l.line).toFixed(1)} ${statLabels[l.statKey] || ''}`.trim(),
        odd: Number(l.odd) || 1.30,
        status: "pending",
        manualStatus: false
      }))
    });

    ocrDraftLegs = [];
    updateDraftBadge();
    $("ocrEditor").classList.remove("show");
    $("ocrPreviewImg").style.display = "none";
    saveLocal();
    renderSavedTickets();
    updateLiveBoxScores(false);
    showToast("Bilhete salvo! Acompanhando ao vivo...");
  };

  // ===== REAL-TIME LIVE BOX SCORE TRACKER (100% AUTOMÁTICO + AGRUPADO POR JOGO) =====
  async function updateLiveBoxScores(silent = false) {
    try {
      const brtHourNow = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", hour: "2-digit", hour12: false }).format(new Date())) || 0;
      const dates = brtHourNow < 5
        ? [getBrtDateInfo(-1).yyyymmdd, getBrtDateInfo(0).yyyymmdd, getBrtDateInfo(1).yyyymmdd]
        : [getBrtDateInfo(0).yyyymmdd, getBrtDateInfo(1).yyyymmdd];
      const responses = await Promise.allSettled(
        dates.map(d => fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates=${d}`))
      );

      const seenEv = new Set();
      const events = [];
      for (const r of responses) {
        if (r.status === "fulfilled" && r.value) {
          const data = r.value;
          (data.events || []).forEach(ev => {
            if (!seenEv.has(ev.id)) {
              seenEv.add(ev.id);
              events.push(ev);
            }
          });
        }
      }

      const activeOrFinished = events.filter(ev => ev.status?.type?.state !== "pre");
      livePlayersMap = {};
      window.livePlayersById = {};
      liveGamesTotals = [];

      events.forEach(ev => {
        const comp = ev.competitions?.[0];
        const away = comp?.competitors?.find(c => c.homeAway === "away");
        const home = comp?.competitors?.find(c => c.homeAway === "home");
        const aScore = parseInt(away?.score || 0, 10);
        const hScore = parseInt(home?.score || 0, 10);
        const state = ev.status?.type?.state || "pre";
        const dt = new Date(ev.date);
        const brtTime = dt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit" }) + " • " +
                        dt.toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });
        const clock = state === "pre" ? brtTime : (ev.status?.type?.shortDetail || "");

        const awayT = getTeamByAbbr(away?.team?.abbreviation) || findTeamInText(away?.team?.displayName);
        const homeT = getTeamByAbbr(home?.team?.abbreviation) || findTeamInText(home?.team?.displayName);

        liveGamesTotals.push({
          eventId: ev.id,
          gameStartTs: Number.isFinite(dt.getTime()) ? dt.getTime() : 0,
          awayAbbr: awayT?.abbr || away?.team?.abbreviation || "",
          homeAbbr: homeT?.abbr || home?.team?.abbreviation || "",
          awayName: awayT?.name || away?.team?.displayName || "",
          homeName: homeT?.name || home?.team?.displayName || "",
          awayLogo: away?.team?.logo || getTeamLogoUrl(awayT || away?.team?.abbreviation),
          homeLogo: home?.team?.logo || getTeamLogoUrl(homeT || home?.team?.abbreviation),
          teamsNorm: [
            normName(away?.team?.displayName), normName(away?.team?.shortDisplayName), normName(away?.team?.abbreviation),
            normName(home?.team?.displayName), normName(home?.team?.shortDisplayName), normName(home?.team?.abbreviation)
          ],
          total: aScore + hScore,
          scoreLine: state === "pre" ? brtTime : `${away?.team?.abbreviation || ''} ${aScore}–${hScore} ${home?.team?.abbreviation || ''}`,
          clock,
          state
        });
      });

      await Promise.allSettled(activeOrFinished.map(async ev => {
        const sum = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${ev.id}`);
        if (!sum) return;
        const headerComp = sum.header?.competitions?.[0] || ev.competitions?.[0];
        const state = headerComp?.status?.type?.state || ev.status?.type?.state || "in";
        const clock = headerComp?.status?.type?.shortDetail || ev.status?.type?.shortDetail || "";
        const away = headerComp?.competitors?.find(c => c.homeAway === "away");
        const home = headerComp?.competitors?.find(c => c.homeAway === "home");
        const awayT = getTeamByAbbr(away?.team?.abbreviation) || findTeamInText(away?.team?.displayName);
        const homeT = getTeamByAbbr(home?.team?.abbreviation) || findTeamInText(home?.team?.displayName);
        const matchLabel = `${away?.team?.abbreviation || ''} ${away?.score || 0}–${home?.score || 0} ${home?.team?.abbreviation || ''}`;

        // Fallback leve por substituições no play-by-play caso a ESPN omita row.active
        const subStatusByName = {};
        if (state === "in" && Array.isArray(sum.plays) && sum.plays.length) {
          for (let pi = sum.plays.length - 1; pi >= 0; pi--) {
            const pl = sum.plays[pi];
            const txt = String(pl?.text || "");
            if (!txt || !/enters the game for/i.test(txt)) continue;
            const m = txt.match(/^(.+?)\s+enters the game for\s+(.+?)\.?$/i);
            if (!m) continue;
            const inKey = normName(m[1]);
            const outKey = normName(m[2]);
            if (inKey && !(inKey in subStatusByName)) subStatusByName[inKey] = true;
            if (outKey && !(outKey in subStatusByName)) subStatusByName[outKey] = false;
          }
        }
        const isHalftimeOrBreak = /halftime|intervalo|end of/i.test(String(clock || ""));

        const playersBlocks = sum.boxscore?.players || [];
        playersBlocks.forEach(teamBlk => {
          const statGroup = teamBlk.statistics?.[0];
          if (!statGroup) return;
          const rawKeys = (statGroup.keys || statGroup.names || []).map(k => String(k).toLowerCase());
          const rawLabels = (statGroup.labels || statGroup.names || []).map(k => String(k).toLowerCase());
          const colLen = Math.max(rawKeys.length, rawLabels.length);
          const findCol = (pred) => {
            for (let c = 0; c < colLen; c++) {
              const rk = rawKeys[c] || "";
              const rl = rawLabels[c] || "";
              if (pred(rk, rl)) return c;
            }
            return -1;
          };
          const idxMin = findCol((k, l) => k === "min" || k === "minutes" || l === "min");
          const idxPts = findCol((k, l) => k === "pts" || k === "points" || l === "pts");
          const idxReb = findCol((k, l) => k === "reb" || k === "totalrebounds" || k === "rebounds" || k === "r" || l === "reb" || l === "r");
          const idxAst = findCol((k, l) => k === "ast" || k === "assists" || k === "a" || l === "ast" || l === "a");
          const idxFg = findCol((k, l) => k === "fg" || k.includes("fieldgoalsmade") || l === "fg");
          const idx3p = findCol((k, l) => k === "3pt" || k.includes("threepoint") || l === "3pt");
          const idxStl = findCol((k, l) => k === "stl" || k === "steals" || l === "stl");
          const idxBlk = findCol((k, l) => k === "blk" || k === "blocks" || l === "blk");
          const idxTo = findCol((k, l) => k === "to" || k === "turnovers" || l === "to");
          const idxPf = findCol((k, l) => k === "pf" || k === "fouls" || l === "pf");

          (statGroup.athletes || []).forEach(row => {
            const athId = String(row.athlete?.id || "");
            const name = row.athlete?.displayName || row.athlete?.shortName;
            if (!name) return;
            const st = row.stats || [];
            const dnp = Boolean(row.didNotPlay) || st.length === 0;
            const pKeyRaw = normName(name);
            let onCourt = null;
            if (state === "in" && !isHalftimeOrBreak) {
              if (typeof row.active === "boolean") {
                onCourt = row.active;
              } else if (dnp) {
                onCourt = false;
              } else if (pKeyRaw in subStatusByName) {
                onCourt = subStatusByName[pKeyRaw];
              }
            }
            const pts = dnp ? 0 : (parseInt(st[idxPts] || 0, 10) || 0);
            const reb = dnp ? 0 : (parseInt(st[idxReb] || 0, 10) || 0);
            const ast = dnp ? 0 : (parseInt(st[idxAst] || 0, 10) || 0);
            const fgParts = dnp ? [0, 0] : (st[idxFg] || "0-0").split("-").map(Number);
            const tpParts = dnp ? [0, 0] : (st[idx3p] || "0-0").split("-").map(Number);
            const two = Math.max(0, (fgParts[0] || 0) - (tpParts[0] || 0));
            const three = tpParts[0] || 0;
            const dd = ([pts, reb, ast].filter(v => v >= 10).length >= 2) ? 1 : 0;

            const evStartTs = ev.date ? new Date(ev.date).getTime() : 0;
            const rec = {
              id: athId,
              eventId: String(ev.id || ""),
              gameStartTs: Number.isFinite(evStartTs) ? evStartTs : 0,
              name,
              dnp,
              onCourt,
              min: dnp ? "0" : (st[idxMin] || "0"),
              pts, reb, ast, two, three,
              fgm: fgParts[0] || 0,
              fga: fgParts[1] || 0,
              tpm: tpParts[0] || 0,
              tpa: tpParts[1] || 0,
              stl: dnp ? 0 : (parseInt(st[idxStl] || 0, 10) || 0),
              blk: dnp ? 0 : (parseInt(st[idxBlk] || 0, 10) || 0),
              to: dnp ? 0 : (parseInt(st[idxTo] || 0, 10) || 0),
              pf: dnp ? 0 : (parseInt(st[idxPf] || 0, 10) || 0),
              pra: (pts || 0) + (reb || 0) + (ast || 0),
              pr: (pts || 0) + (reb || 0),
              pa: (pts || 0) + (ast || 0),
              ra: (reb || 0) + (ast || 0),
              dd,
              gameClock: clock,
              gameState: state,
              matchLabel,
              awayAbbr: awayT?.abbr || away?.team?.abbreviation || "",
              homeAbbr: homeT?.abbr || home?.team?.abbreviation || "",
              awayName: awayT?.name || away?.team?.displayName || "",
              homeName: homeT?.name || home?.team?.displayName || "",
              awayLogo: away?.team?.logo || getTeamLogoUrl(awayT || away?.team?.abbreviation),
              homeLogo: home?.team?.logo || getTeamLogoUrl(homeT || home?.team?.abbreviation)
            };
            if (state === "post" && evStartTs && (Date.now() - evStartTs) > 10 * 3600 * 1000) return;
            const pKey = normName(name);
            const prevRec = livePlayersMap[pKey];
            const shouldReplace = (prev, next) => {
              if (!prev) return true;
              if (next.gameState === "in" && prev.gameState !== "in") return true;
              if (prev.gameState === "in" && next.gameState !== "in") return false;
              return (next.gameStartTs || 0) >= (prev.gameStartTs || 0);
            };
            if (shouldReplace(prevRec, rec)) livePlayersMap[pKey] = rec;
            if (athId && shouldReplace(window.livePlayersById[athId], rec)) window.livePlayersById[athId] = rec;
          });
        });
      }));

      // Persiste automaticamente status final/batido nos bilhetes salvos (ignorando jogos encerrados antes da criação do bilhete)
      let changed = false;
      const nowMs = Date.now();
      savedTickets.forEach(tk => {
        const tkTs = Number(tk?.createdAt || tk?.id) || 0;
        const isRecentTicket = tkTs > 0 && (nowMs - tkTs) < 6 * 3600 * 1000;
        tk.legs.forEach(lg => {
          const live = findLiveStatForLeg(lg, tk);
          if (live) {
            const autoSt = computeAutoStatus(lg, live);
            lg.lastLive = { val: live.val, min: live.min, clock: live.clock, matchLabel: live.matchLabel, state: live.state, gameStartTs: live.gameStartTs || 0 };
            if (autoSt === "green" || autoSt === "red") {
              if (lg.status !== autoSt) { lg.status = autoSt; changed = true; }
            }
            if (!lg.matchup && live.awayAbbr && live.homeAbbr) {
              lg.matchup = { awayAbbr: live.awayAbbr, homeAbbr: live.homeAbbr, awayName: live.awayName, homeName: live.homeName };
              changed = true;
            }
          } else if (isRecentTicket && (lg.status === "green" || lg.status === "red") && !lg.manualStatus) {
            // Corrige bilhete recém-criado que tinha sido marcado com jogo passado
            lg.status = "pending";
            delete lg.lastLive;
            changed = true;
          }
        });
      });
      if (changed) saveLocal();

      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
      const liveCount = events.filter(e => e.status?.type?.state === "in").length;
      const trackedPlayers = Object.keys(livePlayersMap).length;
      $("liveBoxScoreStatus").innerHTML = `<span class="ss-dot-inline" style="color:var(--green);"></span> Atualizado às ${hhmm}${liveCount > 0 ? ` • ${liveCount} LIVE` : ''}`;

      renderSavedTickets();
      if (!silent) showToast(`Placar ao vivo atualizado (${hhmm})!`);
    } catch (_) {
      $("liveBoxScoreStatus").textContent = "Sem conexão ao vivo no momento.";
    }
  }

  function findGameForTeamAbbr(abbr) {
    const up = (abbr || "").toUpperCase().trim();
    if (!up) return null;
    const allLive = Array.isArray(liveGamesTotals) ? liveGamesTotals : [];
    const foundLive = allLive.find(g => g.state !== "pre" && ((g.awayAbbr || "").toUpperCase() === up || (g.homeAbbr || "").toUpperCase() === up));
    if (foundLive) return foundLive;
    const anyLive = allLive.find(g => (g.awayAbbr || "").toUpperCase() === up || (g.homeAbbr || "").toUpperCase() === up);
    if (anyLive) return anyLive;
    const allGrade = Array.isArray(gamesData) ? gamesData : [];
    const foundGrade = allGrade.find(g => (g.awayAbbr || "").toUpperCase() === up || (g.homeAbbr || "").toUpperCase() === up);
    if (foundGrade) {
      return {
        awayAbbr: foundGrade.awayAbbr,
        homeAbbr: foundGrade.homeAbbr,
        awayName: foundGrade.away,
        homeName: foundGrade.home,
        scoreLine: foundGrade.scoreLine || "",
        clock: foundGrade.clockLabel || foundGrade.timeBRT || "",
        state: foundGrade.gameState || "pre",
        total: 0
      };
    }
    return null;
  }

  function __isGameValidForTicket(gameState, gameStartTs, tk) {
    if (!tk) return true;
    const tkTs = Number(tk.createdAt || tk.id) || 0;
    if (!tkTs || !gameStartTs) return true;
    // Se o jogo já terminou ("post") e começou mais de 3h30 antes de o bilhete ser criado, é jogo passado
    if (gameState === "post" && gameStartTs < (tkTs - 3.5 * 3600 * 1000)) {
      return false;
    }
    return true;
  }

  function findLiveStatForLeg(leg, tk = null) {
    const legTeam = (leg.teamAbbr || (leg.player || "").match(/\(([A-Z]{2,4})\)/i)?.[1] || "").toUpperCase().trim();

    if (leg.statKey === "total") {
      const target = normName(leg.player);
      const gm = liveGamesTotals.find(g => g.state !== "pre" && __isGameValidForTicket(g.state, g.gameStartTs, tk) && g.teamsNorm.some(t => t.length >= 3 && target.includes(t)));
      if (!gm) return null;
      return {
        val: gm.total, clock: gm.clock, state: gm.state, gameStartTs: gm.gameStartTs || 0, matchLabel: gm.scoreLine, min: "",
        awayAbbr: gm.awayAbbr, homeAbbr: gm.homeAbbr, awayName: gm.awayName, homeName: gm.homeName
      };
    }

    const cleanPlayerName = (leg.player || "").replace(/\s*\([A-Z]{2,4}\)\s*$/i, "").trim();
    const target = normName(cleanPlayerName);
    if (!target && !leg.playerId) return null;

    const allEntries = Object.values(livePlayersMap || {}).filter(p => p && p.gameState !== "pre" && __isGameValidForTicket(p.gameState, p.gameStartTs, tk));
    let rec = null;

    const matchesLegTeam = (p) => {
      if (!legTeam) return true;
      const pTeam = (p.teamAbbr || "").toUpperCase();
      if (pTeam) return pTeam === legTeam;
      return (p.awayAbbr || "").toUpperCase() === legTeam || (p.homeAbbr || "").toUpperCase() === legTeam;
    };

    if (leg.playerId && window.livePlayersById?.[String(leg.playerId)]) {
      const byId = window.livePlayersById[String(leg.playerId)];
      if (byId.gameState !== "pre" && __isGameValidForTicket(byId.gameState, byId.gameStartTs, tk) && matchesLegTeam(byId)) {
        rec = byId;
      }
    }

    if (!rec && target) {
      const candidatePool = legTeam ? allEntries.filter(matchesLegTeam) : allEntries;
      if (candidatePool.length) {
        rec = candidatePool.find(p => normName(p.name || "") === target)
          || candidatePool.find(p => {
            const pn = normName(p.name || "");
            return pn && (pn.includes(target) || target.includes(pn));
          })
          || candidatePool.find(p => {
            const parts = target.split(" ");
            const last = parts[parts.length - 1];
            const firstInit = parts[0]?.[0] || "";
            const pn = normName(p.name || "");
            const pParts = pn.split(" ");
            const pLast = pParts[pParts.length - 1] || "";
            const pInit = pParts[0]?.[0] || "";
            return last.length >= 4 && pLast === last && (!firstInit || !pInit || pInit === firstInit);
          })
          || null;
      }
    }

    if (!rec) return null;

    const effectiveStatKey = (leg.statKey === "pra" || /pra\b|pts\s*\+\s*reb\s*\+\s*ast|pontos.*rebotes.*assist/i.test(leg.market || ""))
      ? "pra"
      : leg.statKey;
    const ptsN = Number(rec.pts) || 0;
    const rebN = Number(rec.reb) || 0;
    const astN = Number(rec.ast) || 0;
    const twoN = Number(rec.two != null ? rec.two : Math.max(0, (Number(rec.fgm) || 0) - (Number(rec.tpm) || 0))) || 0;
    const threeN = Number(rec.three != null ? rec.three : (Number(rec.tpm) || 0)) || 0;
    const ddN = ([ptsN, rebN, astN].filter(v => v >= 10).length >= 2) ? 1 : 0;
    const computedMap = {
      pts: ptsN,
      reb: rebN,
      ast: astN,
      two: twoN,
      three: threeN,
      pra: ptsN + rebN + astN,
      pr: ptsN + rebN,
      pa: ptsN + astN,
      ra: rebN + astN,
      dd: ddN
    };
    const val = Object.prototype.hasOwnProperty.call(computedMap, effectiveStatKey)
      ? computedMap[effectiveStatKey]
      : (rec[effectiveStatKey] != null ? rec[effectiveStatKey] : ptsN);
    return {
      val, pts: ptsN, reb: rebN, ast: astN,
      clock: rec.gameClock, state: rec.gameState, matchLabel: rec.matchLabel, min: rec.min,
      onCourt: typeof rec.onCourt === "boolean" ? rec.onCourt : null,
      awayAbbr: rec.awayAbbr, homeAbbr: rec.homeAbbr, awayName: rec.awayName, homeName: rec.homeName
    };
  }

  function computeAutoStatus(leg, liveInfo) {
    if (!liveInfo) {
      return (leg.status === "green" || leg.status === "red") ? leg.status : "pending";
    }
    const line = Number(leg.line) || 0;
    const isUnder = leg.dir === "under";
    const isFinal = liveInfo.state === "post";

    if (!isUnder) {
      if (liveInfo.val > line) return "green";
      if (isFinal && liveInfo.val <= line) return "red";
      return "pending";
    } else {
      if (liveInfo.val > line) return "red";
      if (isFinal && liveInfo.val <= line) return "green";
      return "pending";
    }
  }

  function resolveGameGroupForLeg(leg, liveInfo) {
    // 1) Se tem liveInfo com times oficiais
    if (liveInfo && liveInfo.awayAbbr && liveInfo.homeAbbr) {
      const aT = getTeamByAbbr(liveInfo.awayAbbr);
      const hT = getTeamByAbbr(liveInfo.homeAbbr);
      const key = [aT?.abbr || liveInfo.awayAbbr, hT?.abbr || liveInfo.homeAbbr].sort().join("-");
      return {
        key,
        awayName: aT?.name || liveInfo.awayName,
        homeName: hT?.name || liveInfo.homeName,
        awayLogo: getTeamLogoUrl(aT || liveInfo.awayAbbr),
        homeLogo: getTeamLogoUrl(hT || liveInfo.homeAbbr),
        badgeText: `${liveInfo.matchLabel} • ${liveInfo.clock}`,
        isLive: liveInfo.state === "in",
        isFinal: liveInfo.state === "post"
      };
    }

    // 1b) Se o leg tem sigla de time (ex: WAS) e há jogo desse time na rodada/grade, usa o jogo real desse time
    const explicitAbbr = (leg.teamAbbr || (leg.player || "").match(/\(([A-Z]{2,4})\)/i)?.[1] || "").toUpperCase().trim();
    if (explicitAbbr) {
      const realGm = findGameForTeamAbbr(explicitAbbr);
      if (realGm && realGm.awayAbbr && realGm.homeAbbr) {
        const aT = getTeamByAbbr(realGm.awayAbbr);
        const hT = getTeamByAbbr(realGm.homeAbbr);
        const key = [aT?.abbr || realGm.awayAbbr, hT?.abbr || realGm.homeAbbr].sort().join("-");
        const isLive = realGm.state === "in";
        const isFinal = realGm.state === "post";
        const badgeText = isLive
          ? `${realGm.scoreLine || ""} • ${realGm.clock || "LIVE"}`.trim()
          : (isFinal ? `Final • ${realGm.scoreLine || ""}`.trim() : `Pré-jogo • ${realGm.clock || "Aguardando"}`);
        return {
          key,
          awayName: aT?.name || realGm.awayName || realGm.awayAbbr,
          homeName: hT?.name || realGm.homeName || realGm.homeAbbr,
          awayLogo: getTeamLogoUrl(aT || realGm.awayAbbr),
          homeLogo: getTeamLogoUrl(hT || realGm.homeAbbr),
          badgeText,
          isLive,
          isFinal
        };
      }
    }

    // 2) Se o leg já tem matchup salvo (do print OCR ou da aba Jogos)
    if (leg.matchup && (leg.matchup.awayAbbr || leg.matchup.awayName)) {
      const aT = getTeamByAbbr(leg.matchup.awayAbbr) || findTeamInText(leg.matchup.awayName);
      const hT = getTeamByAbbr(leg.matchup.homeAbbr) || findTeamInText(leg.matchup.homeName);
      const abbrA = aT?.abbr || leg.matchup.awayAbbr || "NBA1";
      const abbrH = hT?.abbr || leg.matchup.homeAbbr || "NBA2";
      const key = [abbrA, abbrH].sort().join("-");

      // Busca horário/placar no liveGamesTotals ou gamesData
      const sched = liveGamesTotals.find(g => (g.awayAbbr === abbrA && g.homeAbbr === abbrH) || (g.awayAbbr === abbrH && g.homeAbbr === abbrA));
      return {
        key,
        awayName: aT?.name || leg.matchup.awayName || abbrA,
        homeName: hT?.name || leg.matchup.homeName || abbrH,
        awayLogo: getTeamLogoUrl(aT || abbrA),
        homeLogo: getTeamLogoUrl(hT || abbrH),
        badgeText: sched ? (sched.state === "pre" ? sched.clock : `${sched.scoreLine} • ${sched.clock}`) : "Agendado",
        isLive: sched?.state === "in",
        isFinal: sched?.state === "post"
      };
    }

    // 3) Tenta deduzir pelo código do time no nome do jogador, ex: "(WAS)" ou "(ORL)" cruzando com a grade da ESPN
    const teamFromPlayer = findTeamInText(leg.player) || getTeamByAbbr(leg.teamAbbr);
    if (teamFromPlayer) {
      const sched = liveGamesTotals.find(g => g.awayAbbr === teamFromPlayer.abbr || g.homeAbbr === teamFromPlayer.abbr)
        || gamesData.find(g => g.awayAbbr === teamFromPlayer.abbr || g.homeAbbr === teamFromPlayer.abbr);
      if (sched) {
        const aT = getTeamByAbbr(sched.awayAbbr) || findTeamInText(sched.awayName || sched.away);
        const hT = getTeamByAbbr(sched.homeAbbr) || findTeamInText(sched.homeName || sched.home);
        const key = [aT?.abbr || sched.awayAbbr, hT?.abbr || sched.homeAbbr].sort().join("-");
        return {
          key,
          awayName: aT?.name || sched.awayName || sched.away,
          homeName: hT?.name || sched.homeName || sched.home,
          awayLogo: getTeamLogoUrl(aT || sched.awayAbbr),
          homeLogo: getTeamLogoUrl(hT || sched.homeAbbr),
          badgeText: sched.scoreLine ? `${sched.scoreLine} • ${sched.clock || ''}` : (sched.timeBRT || "Agendado"),
          isLive: sched.state === "in",
          isFinal: sched.state === "post"
        };
      }
      return {
        key: teamFromPlayer.abbr,
        awayName: teamFromPlayer.name,
        homeName: "",
        awayLogo: getTeamLogoUrl(teamFromPlayer),
        homeLogo: "",
        badgeText: "Aguardando jogo",
        isLive: false,
        isFinal: false
      };
    }

    return {
      key: "outros",
      awayName: "Seleções NBA",
      homeName: "",
      awayLogo: "",
      homeLogo: "",
      badgeText: "Automático",
      isLive: false,
      isFinal: false
    };
  }

  function getTicketStatus(tk) {
    const statuses = tk.legs.map(l => computeAutoStatus(l, findLiveStatForLeg(l, tk)));
    if (statuses.some(s => s === "red")) return "red";
    if (statuses.every(s => s === "green")) return "green";
    return "pending";
  }

  let ticketStatusFilter = "all";
  let boxscoreFocusCol = "auto"; // "auto" | "pts" | "reb" | "ast" | "3pt"
  let modalPlayerChartState = null; // { id, name, pos, headshot, teamAbbr, statKey, line, games, loading }
  let collapsedTicketIds = new Set();
  try {
    const savedCol = JSON.parse(localStorage.getItem("nba_pro_collapsed_tickets_v1") || "[]");
    if (Array.isArray(savedCol)) collapsedTicketIds = new Set(savedCol.map(String));
  } catch (_) {}

  function saveCollapsedTickets() {
    try {
      localStorage.setItem("nba_pro_collapsed_tickets_v1", JSON.stringify(Array.from(collapsedTicketIds)));
    } catch (_) {}
  }

  function renderSavedTickets() {
    let greens = 0, reds = 0, pend = 0, profit = 0, settledStake = 0;
    savedTickets.forEach(tk => {
      const st = getTicketStatus(tk);
      const stakeNum = Number(tk.stake) || 0;
      const oddNum = Number(tk.totalOdd) || 1;
      if (st === "green") {
        greens++;
        profit += stakeNum * (oddNum - 1);
        settledStake += stakeNum;
      } else if (st === "red") {
        reds++;
        profit -= stakeNum;
        settledStake += stakeNum;
      } else {
        pend++;
      }
    });

    $("statGreens").textContent = greens;
    $("statReds").textContent = reds;
    $("statPending").textContent = pend;
    const profEl = $("statProfit");
    profEl.textContent = (profit >= 0 ? "+" : "") + formatBRL(profit);
    profEl.style.color = profit > 0 ? "#34D399" : profit < 0 ? "#F87171" : "#FFFFFF";

    // Atualiza brilho sutil do card de saldo + ROI % + Taxa de Acerto
    const balCard = $("tkBalanceCard");
    if (balCard) {
      const glowRgb = profit > 0 ? "16, 185, 129" : (profit < 0 ? "239, 68, 68" : "59, 130, 246");
      balCard.style.setProperty("--tk-glow-rgb", glowRgb);
    }
    const settledCount = greens + reds;
    const roiPct = settledStake > 0 ? (profit / settledStake) * 100 : 0;
    const winRatePct = settledCount > 0 ? Math.round((greens / settledCount) * 100) : 0;
    const roiEl = $("tkRoiPill");
    if (roiEl) {
      roiEl.classList.toggle("is-pos", settledStake > 0 && roiPct > 0);
      roiEl.classList.toggle("is-neg", settledStake > 0 && roiPct < 0);
      roiEl.textContent = settledStake > 0
        ? `ROI ${roiPct >= 0 ? "+" : ""}${roiPct.toFixed(1)}%`
        : "ROI —";
    }
    const wrEl = $("tkWinRateTxt");
    if (wrEl) {
      wrEl.textContent = settledCount > 0
        ? `Acerto ${winRatePct}% (${greens}/${settledCount})`
        : "Sem bilhetes encerrados";
    }

    // Atualiza contadores + cliques na barra segmentada de filtros (mesmo quando 0 bilhetes)
    const pillsWrap = $("tkFilterPills");
    if (pillsWrap) {
      const labelMap = {
        all: `Todos <small>${savedTickets.length}</small>`,
        pending: `Abertos <small>${pend}</small>`,
        green: `Greens <small>${greens}</small>`,
        red: `Reds <small>${reds}</small>`
      };
      pillsWrap.querySelectorAll("button[data-tkfilter]").forEach(btn => {
        const key = btn.dataset.tkfilter || "all";
        if (labelMap[key]) btn.innerHTML = labelMap[key];
        btn.classList.toggle("active", key === ticketStatusFilter);
        btn.onclick = () => {
          ticketStatusFilter = key;
          renderSavedTickets();
        };
      });
    }

    const box = $("savedTicketsList");
    if (!savedTickets.length) {
      box.innerHTML = `
        <div class="tk-empty-pro">
          <div class="tk-empty-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V6z"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="13" y2="13"/></svg>
          </div>
          <div class="tk-empty-title">Nenhum bilhete salvo ainda</div>
          <div class="tk-empty-sub">Envie o print da sua casa ou monte manualmente para acompanhar cada linha ao vivo em tempo real.</div>
          <button type="button" class="tk-empty-cta" id="btnEmptySendTicket">
            <svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Enviar Print do Bilhete
          </button>
        </div>
      `;
      if ($("btnEmptySendTicket")) {
        $("btnEmptySendTicket").onclick = () => $("btnPickScreenshot")?.click();
      }
      return;
    }

    const filteredTickets = savedTickets
      .map((tk, tIdx) => ({ tk, tIdx, tkSt: getTicketStatus(tk) }))
      .filter(item => ticketStatusFilter === "all" || item.tkSt === ticketStatusFilter);

    if (!filteredTickets.length) {
      const catNames = { pending: "Abertos", green: "Greens", red: "Reds", all: "Todos" };
      box.innerHTML = `
        <div class="tk-empty-pro">
          <div class="tk-empty-title">Nenhum bilhete em ${catNames[ticketStatusFilter] || "esta categoria"}</div>
          <div class="tk-empty-sub">Altere o filtro acima para visualizar seus outros bilhetes salvos.</div>
        </div>
      `;
      return;
    }

    const shortLabels = {
      pts: "PTS", reb: "REB", ast: "AST",
      pra: "Pts+Reb+Ass", pr: "P+R", pa: "P+A", ra: "R+A",
      three: "3PT", two: "2PT", dd: "DD", total: "TOTAL"
    };

    const __nextTkHtml = filteredTickets.map(({ tk, tIdx, tkSt }) => {
      const tkKey = String(tk.id || tIdx);
      const isCollapsed = collapsedTicketIds.has(tkKey);
      const tkCardCls = tkSt === "green" ? "tk-green" : tkSt === "red" ? "tk-red" : "tk-pending";
      const badgeCls = tkSt === "green" ? "badge-green" : tkSt === "red" ? "badge-red" : "badge-amber";
      const badgeTxt = tkSt === "green" ? `${ICO.check} GREEN` : tkSt === "red" ? `${ICO.x} PERDIDO` : `${ICO.clock} ABERTO`;

      let hitLegsCount = 0;
      let liveLegsCount = 0;
      tk.legs.forEach(lg => {
        const lv = findLiveStatForLeg(lg, tk);
        const st = computeAutoStatus(lg, lv);
        if (st === "green") hitLegsCount++;
        if (lv && lv.state === "in") liveLegsCount++;
      });

      // Agrupa as seleções do bilhete por jogo
      const groupsMap = new Map();
      tk.legs.forEach((lg, lIdx) => {
        const live = findLiveStatForLeg(lg, tk);
        const grp = resolveGameGroupForLeg(lg, live);
        if (!groupsMap.has(grp.key)) {
          groupsMap.set(grp.key, { info: grp, items: [] });
        }
        groupsMap.get(grp.key).items.push({ lg, lIdx, live });
      });

      const groupsHtml = Array.from(groupsMap.values()).map(({ info, items }) => {
        const isMulti = items.length > 1;
        const headerTeamsHtml = info.homeName
          ? `<span class="team-inline">${info.awayLogo ? `<img class="team-logo-sm" src="${info.awayLogo}" alt=""  loading="lazy" decoding="async" />` : ''}${info.awayName}</span>
             <span class="vs-x">vs.</span>
             <span class="team-inline">${info.homeLogo ? `<img class="team-logo-sm" src="${info.homeLogo}" alt=""  loading="lazy" decoding="async" />` : ''}${info.homeName}</span>`
          : `<span class="team-inline">${info.awayLogo ? `<img class="team-logo-sm" src="${info.awayLogo}" alt=""  loading="lazy" decoding="async" />` : ''}${info.awayName}</span>`;

        const legsHtml = items.map(({ lg, live }) => {
          const effStatus = computeAutoStatus(lg, live);
          const displayLive = live || lg.lastLive || null;
          const stCls = effStatus === "green" ? "st-green" : effStatus === "red" ? "st-red" : "";
          const unit = shortLabels[lg.statKey] || "PTS";

          const statusDotHtml = effStatus === "green"
            ? __tkStatusDotHtml("green", "Green")
            : effStatus === "red"
              ? __tkStatusDotHtml("red", "Red")
              : (live && live.state === "in")
                ? __tkStatusDotHtml("live", "LIVE")
                : __tkStatusDotHtml("pre", "Pré-jogo");

          // Breakdown ao vivo para combinadas (Pts+Reb+Ass, P+R, P+A, R+A)
          let breakdownHtml = "";
          if (displayLive && displayLive.pts != null) {
            if (lg.statKey === "pra") {
              breakdownHtml = ` <span style="color:var(--muted); font-size:11px;">(${displayLive.pts}P • ${displayLive.reb}R • ${displayLive.ast}A)</span>`;
            } else if (lg.statKey === "pr") {
              breakdownHtml = ` <span style="color:var(--muted); font-size:11px;">(${displayLive.pts}P • ${displayLive.reb}R)</span>`;
            } else if (lg.statKey === "pa") {
              breakdownHtml = ` <span style="color:var(--muted); font-size:11px;">(${displayLive.pts}P • ${displayLive.ast}A)</span>`;
            } else if (lg.statKey === "ra") {
              breakdownHtml = ` <span style="color:var(--muted); font-size:11px;">(${displayLive.reb}R • ${displayLive.ast}A)</span>`;
            }
          }

          let meterHtml = "";
          if (displayLive) {
            const targetNum = Math.max(0.5, Number(lg.line) || 1);
            const pct = Math.min(100, Math.round((displayLive.val / targetNum) * 100));
            const fillColor = effStatus === "green" ? "var(--green)" : effStatus === "red" ? "var(--red)" : (lg.dir === "under" ? "var(--amber)" : "var(--blue)");
            meterHtml = `
              <div class="live-meter-wrap">
                <div class="live-meter-head">
                  <span><strong style="color:var(--text); font-size:13px;">${displayLive.val}</strong> / ${lg.line} ${unit}${breakdownHtml} ${displayLive.min ? `(${displayLive.min}')` : ''}</span>
                  <span><strong>${displayLive.clock || ''}</strong></span>
                </div>
                <div class="live-meter-bar">
                  <div class="live-meter-fill${(() => { const s = window.__ssSeenMeterKeys || (window.__ssSeenMeterKeys = new Set()); const k = `${lg.player || ""}|${lg.stat || ""}|${lg.line || ""}|${lg.dir || ""}`; if (s.has(k)) return ""; s.add(k); return " is-hbar-grow"; })()}" style="width:${pct}%; background:${fillColor};"></div>
                </div>
              </div>
            `;
          } else {
            meterHtml = `<div style="font-size:11px; color:var(--muted); margin-top:4px;">Aguardando início do jogo</div>`;
          }

          const cleanMarket = String(lg.market || "").replace(/\bPRA\b/g, "Pts, Reb e Ass");
          const legTeamCode = (lg.teamAbbr || (lg.player || "").match(/\(([A-Z]{2,4})\)/i)?.[1] || "").toUpperCase().trim();
          const awayCodeAttr = (live?.awayAbbr || lg.matchup?.awayAbbr || "").toUpperCase();
          const homeCodeAttr = (live?.homeAbbr || lg.matchup?.homeAbbr || "").toUpperCase();
          return `
            <div class="leg-live-card ${stCls}" data-open-leg-game="1" data-leg-team="${legTeamCode}" data-leg-away="${awayCodeAttr}" data-leg-home="${homeCodeAttr}" data-leg-player="${String(lg.player || '').replace(/"/g, '&quot;')}">
              <div class="leg-top-row">
                <div style="min-width:0; flex:1;">
                  <div style="font-size:11px; color:var(--muted); margin-bottom:2px;">${cleanMarket}</div>
                  <div class="tk-leg-player-row">${lg.player}${(live && live.state === "in" && live.onCourt === false) ? '<span class="tk-bench-dot" title="No banco" aria-label="No banco"></span>' : ''}</div>
                </div>
                ${statusDotHtml}
              </div>
              ${meterHtml}
              <div class="leg-open-match-hint">Toque para abrir a partida ›</div>
            </div>
          `;
        }).join("");

        return `
          <div class="ticket-game-block">
            <div class="ticket-game-hdr">
              <div class="ticket-game-teams" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                ${isMulti ? `<span class="tk-ca-pill">CA</span>` : ''}
                ${headerTeamsHtml}
              </div>
              <div style="display:inline-flex; align-items:center; gap:5px;"><span class="badge ${info.isLive ? 'badge-red' : info.isFinal ? 'badge-muted' : 'badge-blue'}">${info.badgeText}</span><span class="tk-open-match-pill">Jogo ›</span></div>
            </div>
            <div class="tk-sgp-list ${isMulti ? 'has-multi' : ''}">
              ${legsHtml}
            </div>
          </div>
        `;
      }).join("");

      return `
        <div class="tk-swipe-wrap ${isCollapsed ? 'can-swipe' : ''}" data-swipe-tk="${tkKey}">
          <div class="tk-swipe-actions">
            <button type="button" class="tk-swipe-del-btn" data-rm="${tIdx}" aria-label="Excluir bilhete">
              ${ICO.trash}
              <span>Excluir</span>
            </button>
          </div>
          <div class="ticket-card ${tkCardCls} ${isCollapsed ? 'is-collapsed' : ''}" data-tk-card="${tkKey}">
            <div class="tk-header-bar" data-toggle-tk="${tkKey}">
              <div class="tk-header-left">
                <button type="button" class="tk-toggle-btn" aria-label="${isCollapsed ? 'Expandir bilhete' : 'Minimizar bilhete'}">${isCollapsed ? '+' : '−'}</button>
                <div class="tk-title-wrap">
                  <div class="tk-title-row">
                    <span class="tk-title-main">Múltipla (${tk.legs.length}) • Odd ${tk.totalOdd.toFixed(2)}</span>
                    <span class="tk-legs-progress-pill">${hitLegsCount}/${tk.legs.length} ${ICO.check}</span>
                  </div>
                  <div class="tk-meta-sub">${tk.date} • ${formatBRL(tk.stake)} ${ICO.arrowRight} ${formatBRL(tk.stake * tk.totalOdd)}</div>
                </div>
              </div>
              <span class="badge ${badgeCls}" style="flex-shrink:0;">${badgeTxt}</span>
            </div>
            <div class="tk-collapsed-strip" data-toggle-tk="${tkKey}">
              <span>Toque p/ abrir (${tk.legs.length}) • Deslize para a esquerda p/ excluir</span>
              ${liveLegsCount > 0 ? `<span class="badge badge-blue" style="font-size:10px; padding:1px 6px;">${ICO.dot} ${liveLegsCount} LIVE</span>` : ''}
            </div>
            <div class="tk-body-wrap">
              ${groupsHtml}
              <div class="btn-row" style="margin-top:10px; justify-content:flex-end;">
                <button class="btn-sm" data-dup="${tIdx}">${ICO.refresh} Duplicar</button>
                <button class="btn-sm" style="color:var(--red);" data-rm="${tIdx}">${ICO.trash} Excluir</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
    if (box._lastRenderedHtml === __nextTkHtml) return;
    box._lastRenderedHtml = __nextTkHtml;
    box.innerHTML = __nextTkHtml;

    // Helper para fechar qualquer swipe aberto em outros bilhetes
    const closeAllSwipedTickets = (exceptWrap = null) => {
      box.querySelectorAll(".tk-swipe-wrap.is-swiped").forEach(w => {
        if (w === exceptWrap) return;
        w.classList.remove("is-swiped");
        const c = w.querySelector(".ticket-card");
        if (c) c.style.transform = "translateX(0px)";
      });
    };

    // Toggle abrir / minimizar bilhete (se estiver deslizado p/ excluir, 1º toque fecha o swipe)
    box.querySelectorAll("[data-toggle-tk]").forEach(hdr => {
      hdr.onclick = () => {
        const wrap = hdr.closest(".tk-swipe-wrap");
        if (wrap && wrap.dataset.justSwiped === "1") {
          wrap.dataset.justSwiped = "0";
          return;
        }
        if (wrap && wrap.classList.contains("is-swiped")) {
          wrap.classList.remove("is-swiped");
          const c = wrap.querySelector(".ticket-card");
          if (c) c.style.transform = "translateX(0px)";
          return;
        }
        const key = String(hdr.dataset.toggleTk);
        if (collapsedTicketIds.has(key)) collapsedTicketIds.delete(key);
        else collapsedTicketIds.add(key);
        saveCollapsedTickets();
        renderSavedTickets();
      };
    });

    // Gestos de deslizar para a esquerda nos bilhetes minimizados (mostra botão Excluir)
    const SWIPE_MAX = 96;
    box.querySelectorAll(".tk-swipe-wrap.can-swipe").forEach(wrap => {
      const card = wrap.querySelector(".ticket-card");
      if (!card) return;
      let startX = 0, startY = 0, baseOffset = 0, curX = 0;
      let dragging = false, decided = false, isHoriz = false;

      card.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        baseOffset = wrap.classList.contains("is-swiped") ? -SWIPE_MAX : 0;
        curX = baseOffset;
        dragging = true;
        decided = false;
        isHoriz = false;
      }, { passive: true });

      card.addEventListener("touchmove", (e) => {
        if (!dragging || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (!decided) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
          decided = true;
          isHoriz = Math.abs(dx) > Math.abs(dy) * 1.15;
          if (!isHoriz) {
            dragging = false;
            return;
          }
          closeAllSwipedTickets(wrap);
          wrap.classList.add("is-dragging");
        }
        if (isHoriz) {
          if (e.cancelable) e.preventDefault();
          let nextX = baseOffset + dx;
          if (nextX > 0) nextX = 0;
          if (nextX < -SWIPE_MAX) {
            // leve resistência elástica além da largura do botão
            nextX = -SWIPE_MAX + (nextX + SWIPE_MAX) * 0.25;
          }
          curX = nextX;
          card.style.transform = `translateX(${Math.round(curX)}px)`;
        }
      }, { passive: false });

      const finishSwipe = () => {
        if (!dragging) return;
        dragging = false;
        wrap.classList.remove("is-dragging");
        if (!isHoriz) return;
        wrap.dataset.justSwiped = "1";
        setTimeout(() => { wrap.dataset.justSwiped = "0"; }, 220);

        if (curX <= -(SWIPE_MAX * 0.42)) {
          wrap.classList.add("is-swiped");
          card.style.transform = `translateX(-${SWIPE_MAX}px)`;
        } else {
          wrap.classList.remove("is-swiped");
          card.style.transform = "translateX(0px)";
        }
      };

      card.addEventListener("touchend", finishSwipe, { passive: true });
      card.addEventListener("touchcancel", finishSwipe, { passive: true });
    });

    // Tocar no jogador dentro do bilhete -> abre a partida em que o jogador está
    box.querySelectorAll("[data-open-leg-game]").forEach(cardEl => {
      cardEl.onclick = async (e) => {
        e.stopPropagation();
        const legTeam = (cardEl.dataset.legTeam || "").toUpperCase().trim();
        const legAway = (cardEl.dataset.legAway || "").toUpperCase().trim();
        const legHome = (cardEl.dataset.legHome || "").toUpperCase().trim();

        const allPools = [
          ...(Array.isArray(gamesData) ? gamesData : []),
          ...(Array.isArray(monthCachedGames) ? monthCachedGames : [])
        ];
        const normAbbr = (ab) => (getTeamByAbbr(ab)?.abbr || ab || "").toUpperCase().trim();
        const nTeam = normAbbr(legTeam);
        const nAway = normAbbr(legAway);
        const nHome = normAbbr(legHome);

        let matchedGame = null;
        // 1) Busca pelo par exato de times (priorizando ao vivo ou hoje)
        if (nAway && nHome) {
          const pairMatches = allPools.filter(g => {
            const ga = normAbbr(g.awayAbbr || g.away);
            const gh = normAbbr(g.homeAbbr || g.home);
            return (ga === nAway && gh === nHome) || (ga === nHome && gh === nAway);
          });
          matchedGame = pairMatches.find(g => g.gameState === "in")
            || pairMatches.find(g => g.dateBucket === "today")
            || pairMatches[0]
            || null;
        }
        // 2) Fallback: busca pelo time do jogador
        if (!matchedGame && nTeam) {
          const teamMatches = allPools.filter(g => {
            const ga = normAbbr(g.awayAbbr || g.away);
            const gh = normAbbr(g.homeAbbr || g.home);
            return ga === nTeam || gh === nTeam;
          });
          matchedGame = teamMatches.find(g => g.gameState === "in")
            || teamMatches.find(g => g.dateBucket === "today")
            || teamMatches[0]
            || null;
        }

        if (!matchedGame) {
          showToast("Partida não encontrada na grade atual.");
          return;
        }

        await openMatchDetailModal(matchedGame, false);
        // Se soubermos o time do jogador, já posiciona na aba daquele time no boxscore
        if (nTeam) {
          const ga = normAbbr(matchedGame.awayAbbr || matchedGame.away);
          const gh = normAbbr(matchedGame.homeAbbr || matchedGame.home);
          if (nTeam === gh && activeMatchTeamSide !== "home") {
            activeMatchTeamSide = "home";
            renderMatchModalContent();
          } else if (nTeam === ga && activeMatchTeamSide !== "away") {
            activeMatchTeamSide = "away";
            renderMatchModalContent();
          }
        }
      };
    });

    box.querySelectorAll("button[data-dup]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const tk = savedTickets[Number(btn.dataset.dup)];
        slip = tk.legs.map(l => ({ id: Date.now() + Math.random(), player: l.player, teamAbbr: l.teamAbbr || "", matchup: l.matchup || null, statKey: l.statKey, dir: l.dir, line: l.line, market: l.market, odd: l.odd || 1.30 }));
        saveLocal();
        renderSlip();
        showToast("Copiado para o Montador!");
      };
    });
    if ($("tkFilterPills")) {
      $("tkFilterPills").querySelectorAll("button[data-tkfilter]").forEach(btn => {
        btn.onclick = () => {
          ticketStatusFilter = btn.dataset.tkfilter || "all";
          $("tkFilterPills").querySelectorAll("button[data-tkfilter]").forEach(x => {
            x.classList.toggle("active", x.dataset.tkfilter === ticketStatusFilter);
          });
          renderSavedTickets();
        };
      });
    }

    box.querySelectorAll("button[data-rm]").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const tk = savedTickets[Number(btn.dataset.rm)];
        if (tk && tk.id != null) collapsedTicketIds.delete(String(tk.id));
        savedTickets.splice(Number(btn.dataset.rm), 1);
        saveCollapsedTickets();
        saveLocal();
        renderSavedTickets();
        showToast("Bilhete excluído!");
      };
    });
    if ($("tab-games")?.classList.contains("active") && typeof renderGames === "function") {
      renderGames();
    }
  }

  function setManualSyncButtonState(btn, mode, labelText = "") {
    if (!btn) return;
    if (!btn.dataset.origHtml) {
      btn.dataset.origHtml = btn.innerHTML;
    }
    btn.classList.remove("is-syncing", "is-synced-ok");
    if (mode === "loading") {
      btn.classList.add("is-syncing");
      btn.innerHTML = `<span>${labelText || "Atualizando..."}</span>`;
    } else if (mode === "done") {
      btn.classList.add("is-synced-ok");
      btn.innerHTML = `<span>${labelText || `Atualizado ${ICO.check}`}</span>`;
      clearTimeout(btn._syncResetTimer);
      btn._syncResetTimer = setTimeout(() => {
        btn.classList.remove("is-synced-ok");
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      }, 1800);
    } else {
      if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
    }
  }

  $("btnUpdateTicketsLive").onclick = async () => {
    const btn = $("btnUpdateTicketsLive");
    if (btn) { btn.classList.remove("is-synced-ok"); btn.classList.add("is-spinning"); }
    try {
      await updateLiveBoxScores(false);
    } finally {
      if (btn) {
        btn.classList.remove("is-spinning");
        btn.classList.add("is-synced-ok");
        setTimeout(() => btn.classList.remove("is-synced-ok"), 1200);
      }
    }
  };





  
  // ===== MATCH DETAIL & LIVE PLAYER BOX SCORE MODAL =====
  let activeMatchGame = null;
  let activeMatchSummary = null;
  let activeMatchSubtab = "boxscore";
  let activeMatchTeamSide = "away"; // "away" | "home"

  let modalSavedScrollY = 0;

  function lockBodyScrollForModal() {
    if (document.body.classList.contains("modal-scroll-locked")) return;
    modalSavedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = `-${modalSavedScrollY}px`;
    document.body.classList.add("modal-scroll-locked");
  }

  function unlockBodyScrollForModal() {
    if (!document.body.classList.contains("modal-scroll-locked")) return;
    document.body.classList.remove("modal-scroll-locked");
    document.body.style.top = "";
    window.scrollTo(0, modalSavedScrollY);
  }


  // ===== V30: MOTOR DA ABA TEMPO REAL (QUADRA ANIMADA + CARDS + POSSE + PLAY-BY-PLAY) =====
  let __rtState = {
    eventId: "",
    activePlayIdx: -1,
    autoPlay: true,
    showAllFeed: false,
    showPossessionBeat: false,
    lastKnownCount: 0,
    timer: null
  };

  function __rtStopTimer() {
    if (__rtState.timer) {
      clearTimeout(__rtState.timer);
      __rtState.timer = null;
    }
  }

  function __rtJerseySvg(rgbStr, jerseyNum = "") {
    const numTxt = String(jerseyNum || "").trim();
    const innerMark = numTxt
      ? `<text x="22" y="31" text-anchor="middle" fill="#FFFFFF" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="${numTxt.length > 2 ? 12 : 14}" font-weight="900">${numTxt}</text>`
      : `<line x1="16" y1="22" x2="28" y2="22" stroke="rgba(255,255,255,0.35)" stroke-width="2" stroke-linecap="round" /><line x1="18" y1="28" x2="26" y2="28" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-linecap="round" />`;
    return `
      <svg class="rt-pc-jersey" viewBox="0 0 44 48" aria-hidden="true">
        <path d="M12 4 L17 4 C18.5 8.5 25.5 8.5 27 4 L32 4 L38 14 L33 17 L33 44 L11 44 L11 17 L6 14 Z"
          fill="rgb(${rgbStr})" stroke="rgba(255,255,255,0.88)" stroke-width="2" stroke-linejoin="round" />
        <path d="M17 4 C18.5 10 25.5 10 27 4" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="2.2" />
        ${innerMark}
      </svg>
    `;
  }

  function __rtFormatLastFirst(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length < 2) return name || "Jogador";
    const suffixes = new Set(["JR.", "JR", "SR.", "SR", "II", "III", "IV", "V"]);
    if (parts.length >= 3 && suffixes.has(parts[parts.length - 1].toUpperCase())) {
      const last = `${parts[parts.length - 2]} ${parts[parts.length - 1]}`;
      const first = parts.slice(0, -2).join(" ");
      return `${last}, ${first}`;
    }
    const last = parts[parts.length - 1];
    const first = parts.slice(0, -1).join(" ");
    return `${last}, ${first}`;
  }

  function __rtBuildBoxPlayerMap(sum, g) {
    const byId = new Map();
    const byNorm = new Map();
    const blocks = Array.isArray(sum?.boxscore?.players) ? sum.boxscore.players : [];
    const awayAbbr = String(g?.awayAbbr || "").toUpperCase();
    const homeAbbr = String(g?.homeAbbr || "").toUpperCase();

    const parsePair = (str) => {
      const parts = String(str || "0-0").split("-").map(x => parseInt(x, 10) || 0);
      return [parts[0] || 0, parts[1] || 0];
    };

    for (const blk of blocks) {
      const tAbbr = String(blk?.team?.abbreviation || "").toUpperCase();
      const side = (__sameTeamCode(tAbbr, awayAbbr)) ? "away" : ((__sameTeamCode(tAbbr, homeAbbr)) ? "home" : "");
      const sg = blk?.statistics?.[0];
      if (!sg) continue;
      const keys = (sg.keys || sg.names || []).map(k => String(k).toLowerCase());
      const lbls = (sg.labels || sg.names || []).map(k => String(k).toLowerCase());
      const findC = (fn) => {
        for (let c = 0; c < Math.max(keys.length, lbls.length); c++) {
          if (fn(keys[c] || "", lbls[c] || "")) return c;
        }
        return -1;
      };
      const iFg = findC((k, l) => k === "fg" || k.includes("fieldgoalsmade") || l === "fg");
      const i3p = findC((k, l) => k === "3pt" || k.includes("threepoint") || l === "3pt");
      const iFt = findC((k, l) => k === "ft" || k.includes("freethrowsmade") || l === "ft");
      const iPts = findC((k, l) => k === "pts" || k === "points" || l === "pts");
      const iReb = findC((k, l) => k === "reb" || k === "totalrebounds" || l === "reb");
      const iAst = findC((k, l) => k === "ast" || k === "assists" || l === "ast");
      const iTo = findC((k, l) => k === "to" || k === "turnovers" || l === "to");
      const iStl = findC((k, l) => k === "stl" || k === "steals" || l === "stl");
      const iBlk = findC((k, l) => k === "blk" || k === "blocks" || l === "blk");
      const iPf = findC((k, l) => k === "pf" || k === "fouls" || l === "pf");

      for (const r of (sg.athletes || [])) {
        const ath = r.athlete || {};
        const st = r.stats || [];
        const [fgm, fga] = parsePair(iFg >= 0 ? st[iFg] : "0-0");
        const [tpm, tpa] = parsePair(i3p >= 0 ? st[i3p] : "0-0");
        const [ftm, fta] = parsePair(iFt >= 0 ? st[iFt] : "0-0");
        const fg2m = Math.max(0, fgm - tpm);
        const fg2a = Math.max(0, fga - tpa);
        const obj = {
          id: String(ath.id || ""),
          name: ath.displayName || ath.shortName || "Jogador",
          lastFirst: __rtFormatLastFirst(ath.displayName || ath.shortName || "Jogador"),
          pos: String(ath.position?.abbreviation || "").toUpperCase(),
          jersey: ath.jersey ? String(ath.jersey) : "", 
          headshot: ath.headshot?.href || (ath.id ? `https://a.espncdn.com/i/headshots/nba/players/full/${ath.id}.png` : ""),
          teamAbbr: tAbbr,
          side,
          fgm, fga, fg2m, fg2a, tpm, tpa, ftm, fta,
          pts: parseInt(iPts >= 0 ? st[iPts] : "0", 10) || 0,
          reb: parseInt(iReb >= 0 ? st[iReb] : "0", 10) || 0,
          ast: parseInt(iAst >= 0 ? st[iAst] : "0", 10) || 0,
          to: parseInt(iTo >= 0 ? st[iTo] : "0", 10) || 0,
          stl: parseInt(iStl >= 0 ? st[iStl] : "0", 10) || 0,
          blk: parseInt(iBlk >= 0 ? st[iBlk] : "0", 10) || 0,
          pf: parseInt(iPf >= 0 ? st[iPf] : "0", 10) || 0
        };
        if (obj.id) byId.set(obj.id, obj);
        if (obj.name) byNorm.set(normName(obj.name), obj);
      }
    }
    return { byId, byNorm };
  }

  function __rtTranslatePlayPt(pl, p1Name, p2Name, teamShort) {
    const raw = String(pl?.text || "").trim();
    const low = raw.toLowerCase();
    const typ = String(pl?.type?.text || "").toLowerCase();
    const actor = p1Name || teamShort || "Time";
    const pNum = Number(pl?.period?.number || 1);

    if (typ.includes("end period") || low.includes("end of the 1st") || low.includes("end of 1st")) return "Fim do 1º Quarto.";
    if (low.includes("end of the 2nd") || low.includes("end of 2nd") || low.includes("halftime")) return "Intervalo (Fim do 2º Quarto).";
    if (low.includes("end of the 3rd") || low.includes("end of 3rd")) return "Fim do 3º Quarto.";
    if (low.includes("end of the 4th") || low.includes("end of 4th") || low.includes("end of game")) return "Fim de Jogo.";
    if (typ.includes("end") && pNum >= 5) return `Fim da OT${pNum - 4}.`;

    if (typ.includes("timeout") || /\btimeout\b/.test(low)) {
      if (low.includes("official") || low.includes("tv")) return "Tempo oficial (TV).";
      return `Pedido de tempo de ${teamShort || "equipe"}.`;
    }

    if (low.includes("free throw")) {
      const mFt = raw.match(/free throw\s+(\d+)\s+of\s+(\d+)/i);
      const ftSuffix = mFt ? ` ${mFt[1]} de ${mFt[2]}` : "";
      if (pl.scoringPlay || low.includes("makes")) return `${actor} converte lance livre${ftSuffix}`;
      return `${actor} erra lance livre${ftSuffix}`;
    }

    if (pl.shootingPlay) {
      const is3 = Number(pl.scoreValue) === 3 || /three point|3-pt|3pt/i.test(low + " " + typ);
      const isDunk = /dunk/i.test(low + " " + typ);
      const isTip = /tip/i.test(low + " " + typ);
      const isLayup = /layup/i.test(low + " " + typ);
      const isHook = /hook/i.test(low + " " + typ);
      let shotNoun = "arremesso de dois pontos";
      if (is3) shotNoun = "arremesso de três pontos";
      else if (isDunk) shotNoun = isTip ? "enterrada de rebote de dois pontos" : "enterrada de dois pontos";
      else if (isLayup) shotNoun = "bandeja de dois pontos";
      else if (isHook) shotNoun = "gancho de dois pontos";
      if (pl.scoringPlay || low.includes("makes")) {
        const astSuffix = p2Name ? ` (ass. ${p2Name})` : "";
        return `${actor} ${isDunk ? "faz" : "converte"} ${shotNoun}${astSuffix}`;
      }
      return `${actor} erra ${shotNoun}`;
    }

    if (low.includes("offensive rebound") || typ.includes("offensive rebound")) {
      return p1Name ? `Rebote ofensivo de ${p1Name}` : `${teamShort || "Time"} rebote ofensivo`;
    }
    if (low.includes("defensive rebound") || typ.includes("defensive rebound")) {
      return p1Name ? `Rebote defensivo de ${p1Name}` : `${teamShort || "Time"} rebote defensivo`;
    }
    if (low.includes("rebound")) {
      return p1Name ? `Rebote de ${p1Name}` : `${teamShort || "Time"} rebote`;
    }

    if (low.includes("turnover") || typ.includes("turnover") || low.includes("bad pass") || low.includes("lost ball") || low.includes("traveling") || low.includes("shot clock")) {
      if (low.includes("bad pass")) return `${actor} comete mau passe${p2Name ? ` (roubo de ${p2Name})` : ""}`;
      if (low.includes("lost ball")) return `${actor} perde a bola${p2Name ? ` (roubo de ${p2Name})` : ""}`;
      if (low.includes("traveling")) return `${actor} comete andada (perda de bola)`;
      if (low.includes("shot clock")) return `Estouro dos 24s de ${teamShort || actor}`;
      return `${actor} comete perda de bola`;
    }

    if (low.includes("foul") || typ.includes("foul")) {
      const drew = p2Name ? ` (${p2Name} sofreu a falta)` : "";
      if (low.includes("shooting")) return `Falta de arremesso de ${actor}${drew}`;
      if (low.includes("offensive")) return `Falta ofensiva de ${actor}`;
      if (low.includes("technical")) return `Falta técnica de ${actor}`;
      return `Falta pessoal de ${actor}${drew}`;
    }

    if (low.includes("jump ball")) return "Bola ao alto";
    return raw || "Lance em andamento";
  }

  function __rtClassifyPlay(pl, idx, allPlays, boxMap, ctxInfo) {
    const raw = String(pl?.text || "");
    const low = raw.toLowerCase();
    const typ = String(pl?.type?.text || "").toLowerCase();
    const pNum = Number(pl?.period?.number || 1);
    const clk = String(pl?.clock?.displayValue || "00:00");
    const scoreStr = `${pl?.awayScore ?? ctxInfo.awayPts} - ${pl?.homeScore ?? ctxInfo.homePts}`;

    const parts = Array.isArray(pl?.participants) ? pl.participants : [];
    const p1Id = String(parts[0]?.athlete?.id || "");
    const p2Id = String(parts[1]?.athlete?.id || "");
    let p1 = p1Id ? boxMap.byId.get(p1Id) : null;
    let p2 = p2Id ? boxMap.byId.get(p2Id) : null;

    if (!p1 && raw) {
      for (const cand of boxMap.byId.values()) {
        if (raw.includes(cand.name)) { p1 = cand; break; }
      }
    }

    const pTid = String(pl?.team?.id || "");
    let side = "";
    if (pTid && ctxInfo.awayId && pTid === ctxInfo.awayId) side = "away";
    else if (pTid && ctxInfo.homeId && pTid === ctxInfo.homeId) side = "home";
    else if (p1?.side) side = p1.side;
    else side = "away";

    const teamShort = side === "away" ? ctxInfo.awayShort : ctxInfo.homeShort;
    const teamLogo = side === "away" ? ctxInfo.awayLogo : ctxInfo.homeLogo;
    const teamRgb = side === "away" ? ctxInfo.awayRgb : ctxInfo.homeRgb;

    let kind = "generic";
    let actionShort = "Lance";
    let statVal = "";
    let statLbl = "";
    let followUp = null;

    const isEndPeriod = typ.includes("end period") || typ.includes("end game") || /end of (the )?(1st|2nd|3rd|4th|game)/i.test(low);
    const isTimeout = typ.includes("timeout") || /\btimeout\b/.test(low);
    const isFreeThrow = low.includes("free throw");
    const isShot = Boolean(pl?.shootingPlay) && !isFreeThrow;
    const isThree = Number(pl?.scoreValue) === 3 || /three point|3-pt|3pt/i.test(low + " " + typ);
    const isRebound = low.includes("rebound") || typ.includes("rebound");
    const isTurnover = low.includes("turnover") || typ.includes("turnover") || low.includes("bad pass") || low.includes("lost ball") || low.includes("traveling") || low.includes("shot clock");
    const isFoul = low.includes("foul") || typ.includes("foul");

    if (isEndPeriod) {
      kind = "period_end";
      actionShort = pNum === 2 ? "Intervalo" : (pNum <= 4 ? `Final do ${pNum}º quarto` : `Final da OT${pNum - 4}`);
    } else if (isTimeout) {
      kind = "timeout";
      actionShort = (low.includes("official") || low.includes("tv")) ? "Tempo Oficial (TV)" : `Pedido de tempo • ${teamShort}`;
    } else if (isFreeThrow) {
      kind = pl.scoringPlay ? "ft_made" : "ft_miss";
      actionShort = pl.scoringPlay ? "1 pt marcado (LL)" : "Lance livre perdido";
      if (p1 && p1.fta > 0) {
        const pct = Math.round((p1.ftm / p1.fta) * 100);
        statVal = `${p1.ftm}/${p1.fta} (${pct}%)`;
        statLbl = "Lances Livres";
      } else {
        statVal = `${p1?.pts ?? 0} PTS`;
        statLbl = "No jogo";
      }
    } else if (isShot) {
      if (pl.scoringPlay) {
        kind = isThree ? "shot3_made" : "shot2_made";
        actionShort = isThree ? "3 pts marcados" : "2 pts marcados";
      } else {
        kind = isThree ? "shot3_miss" : "shot2_miss";
        actionShort = isThree ? "3 pts perdidos" : "2 pts perdidos";
        const nextPl = allPlays[idx + 1];
        if (nextPl && (/rebound/i.test(String(nextPl.text || "") + " " + String(nextPl.type?.text || "")))) {
          const npId = String(nextPl.participants?.[0]?.athlete?.id || "");
          const np = npId ? boxMap.byId.get(npId) : null;
          const nTid = String(nextPl.team?.id || "");
          const nSide = (nTid && nTid === ctxInfo.homeId) ? "home" : ((nTid && nTid === ctxInfo.awayId) ? "away" : (np?.side || side));
          followUp = {
            title: np ? `${np.lastFirst}${np.pos ? " | " + np.pos : ""}` : (nSide === "away" ? ctxInfo.awayShort : ctxInfo.homeShort),
            action: `Rebote  ${nextPl.clock?.displayValue || clk}`,
            rgb: nSide === "away" ? ctxInfo.awayRgb : ctxInfo.homeRgb
          };
        }
      }
      if (p1) {
        if (isThree) {
          const pct = p1.tpa > 0 ? Math.round((p1.tpm / p1.tpa) * 100) : 0;
          statVal = `${p1.tpm}/${p1.tpa}${p1.tpa > 0 ? ` (${pct}%)` : ""}`;
          statLbl = "3 Pontos Certeiros";
        } else {
          const pct = p1.fg2a > 0 ? Math.round((p1.fg2m / p1.fg2a) * 100) : 0;
          statVal = `${p1.fg2m}/${p1.fg2a}${p1.fg2a > 0 ? ` (${pct}%)` : ""}`;
          statLbl = "2 Tiros Certeiros";
        }
      }
    } else if (isTurnover) {
      kind = "turnover";
      actionShort = low.includes("bad pass") ? "Mau passe" : "Perda de bola";
      statVal = `${Math.max(1, p1?.to || 1)}`;
      statLbl = "Turnovers";
      if (p2) {
        const oppSide = side === "away" ? "home" : "away";
        followUp = {
          title: `${p2.lastFirst}${p2.pos ? " | " + p2.pos : ""}`,
          action: `Roubo de bola  ${clk}`,
          rgb: oppSide === "away" ? ctxInfo.awayRgb : ctxInfo.homeRgb
        };
      }
    } else if (isRebound) {
      kind = "rebound";
      actionShort = low.includes("offensive") ? "Rebote ofensivo" : "Rebote defensivo";
      statVal = `${Math.max(1, p1?.reb || 1)}`;
      statLbl = "Rebotes";
    } else if (isFoul) {
      kind = "foul";
      actionShort = low.includes("offensive") ? "Falta ofensiva" : "Falta pessoal";
      statVal = `${Math.max(1, p1?.pf || 1)}`;
      statLbl = "Faltas";
    }

    const targetHoopX = side === "away" ? 34 : 566;
    const targetHoopY = 160;
    let spotX = side === "away" ? 130 : 470;
    let spotY = 160;

    const c = pl?.coordinate || {};
    const rx = Number(c.x);
    const ry = Number(c.y);
    const hasCoord = Number.isFinite(rx) && Number.isFinite(ry) && rx >= -5 && rx <= 55 && ry >= -8 && ry <= 100 && Math.abs(rx) < 900 && Math.abs(ry) < 900;
    if (hasCoord) {
      let halfY = ry > 47 ? Math.max(0, 94 - ry) : Math.max(0, ry);
      halfY = Math.min(44, halfY);
      const clampedX = Math.max(1, Math.min(49, rx));
      const distFromBaselinePx = 34 + (halfY / 47) * 266;
      spotX = side === "away" ? distFromBaselinePx : (600 - distFromBaselinePx);
      spotY = 18 + (clampedX / 50) * 284;
    } else if (isFreeThrow) {
      spotX = side === "away" ? 136 : 464;
      spotY = 160;
    } else if (isShot && isThree) {
      spotX = side === "away" ? 175 : 425;
      spotY = 264;
    } else if (isShot) {
      spotX = side === "away" ? 72 : 528;
      spotY = 160;
    }

    const ptDesc = __rtTranslatePlayPt(pl, p1?.name || "", p2?.name || "", teamShort);

    return {
      idx,
      id: String(pl?.id || idx),
      period: pNum,
      periodLbl: pNum <= 4 ? `Q${pNum}` : `OT${pNum - 4}`,
      clock: clk,
      scoreStr,
      awayScore: pl?.awayScore ?? ctxInfo.awayPts,
      homeScore: pl?.homeScore ?? ctxInfo.homePts,
      side,
      teamShort,
      teamLogo,
      teamRgb,
      p1,
      p2,
      kind,
      actionShort,
      statVal,
      statLbl,
      followUp,
      ptDesc,
      spotX: Math.max(22, Math.min(578, spotX)),
      spotY: Math.max(20, Math.min(300, spotY)),
      hoopX: targetHoopX,
      hoopY: targetHoopY,
      isScoring: Boolean(pl?.scoringPlay)
    };
  }

  function __rtBuildFullCourtSvg(ev) {
    const plankCols = ["#D2A36E", "#C99862", "#D7AA76", "#C4925B", "#CE9E68", "#D4A671", "#C6955E"];
    const plankCount = 14;
    const plankH = 320 / plankCount;
    let planks = "";
    for (let i = 0; i < plankCount; i++) {
      const y = i * plankH;
      planks += `<rect x="0" y="${y.toFixed(1)}" width="600" height="${(plankH + 0.6).toFixed(1)}" fill="${plankCols[i % plankCols.length]}" />`;
      const s1 = ((i * 117 + 70) % 480) + 40;
      const s2 = ((i * 193 + 210) % 480) + 40;
      planks += `<line x1="${s1}" y1="${y.toFixed(1)}" x2="${s1}" y2="${(y + plankH).toFixed(1)}" stroke="rgba(75,42,14,0.16)" stroke-width="1" />`;
      planks += `<line x1="${s2}" y1="${y.toFixed(1)}" x2="${s2}" y2="${(y + plankH).toFixed(1)}" stroke="rgba(75,42,14,0.14)" stroke-width="1" />`;
    }

    let animLayer = "";
    if (ev && !__rtState.showPossessionBeat) {
      const isMade = ev.kind === "shot2_made" || ev.kind === "shot3_made" || ev.kind === "ft_made";
      const isMiss = ev.kind === "shot2_miss" || ev.kind === "shot3_miss" || ev.kind === "ft_miss";
      if (isMade || isMiss) {
        const ctrlX = (ev.spotX + ev.hoopX) / 2;
        const ctrlY = Math.min(ev.spotY, ev.hoopY) - (Math.abs(ev.spotX - ev.hoopX) * 0.22 + 18);
        const arcColor = isMade ? "#FFFFFF" : "rgba(255,255,255,0.85)";
        const dotColor = isMade ? "#10B981" : `rgb(${ev.teamRgb})`;

        animLayer += `
          <path class="rt-anim-arc" d="M ${ev.spotX.toFixed(1)} ${ev.spotY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${Math.max(12, ctrlY).toFixed(1)} ${ev.hoopX} ${ev.hoopY}"
            fill="none" stroke="${arcColor}" stroke-width="2.4" stroke-linecap="round" />
          <circle cx="${ev.spotX.toFixed(1)}" cy="${ev.spotY.toFixed(1)}" r="7" fill="${dotColor}" stroke="#FFFFFF" stroke-width="2.2" />
        `;

        if (isMade) {
          animLayer += `
            <circle class="rt-anim-pulse" cx="${ev.hoopX}" cy="${ev.hoopY}" r="14" fill="none" stroke="#34D399" stroke-width="3" />
            <circle cx="${ev.hoopX}" cy="${ev.hoopY}" r="11" fill="rgba(16,185,129,0.34)" stroke="#FFFFFF" stroke-width="2.2" />
          `;
        } else {
          const mx = ev.hoopX + (ev.side === "away" ? 26 : -26);
          const my = ev.hoopY;
          animLayer += `
            <circle class="rt-anim-pulse" cx="${ev.hoopX}" cy="${ev.hoopY}" r="13" fill="none" stroke="#EF4444" stroke-width="2.6" />
            <g transform="translate(${mx}, ${my})">
              <rect x="-13" y="-13" width="26" height="26" rx="5" fill="#F8FAFC" stroke="#EF4444" stroke-width="2" />
              <line x1="-6" y1="-6" x2="6" y2="6" stroke="#DC2626" stroke-width="3" stroke-linecap="round" />
              <line x1="6" y1="-6" x2="-6" y2="6" stroke="#DC2626" stroke-width="3" stroke-linecap="round" />
            </g>
          `;
        }
      } else if (ev.kind === "turnover" || ev.kind === "foul" || ev.kind === "rebound") {
        animLayer += `
          <circle class="rt-anim-pulse" cx="${ev.spotX.toFixed(1)}" cy="${ev.spotY.toFixed(1)}" r="12" fill="none" stroke="rgb(${ev.teamRgb})" stroke-width="2.8" />
          <circle cx="${ev.spotX.toFixed(1)}" cy="${ev.spotY.toFixed(1)}" r="6.5" fill="rgb(${ev.teamRgb})" stroke="#FFFFFF" stroke-width="2" />
        `;
      }
    }

    return `
      <svg class="rt-court-svg" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="rtLight" cx="50%" cy="46%" r="65%">
            <stop offset="0%" stop-color="rgba(255,248,225,0.18)" />
            <stop offset="100%" stop-color="rgba(48,22,6,0.20)" />
          </radialGradient>
        </defs>
        ${planks}
        <rect x="0" y="0" width="600" height="320" fill="url(#rtLight)" />

        <!-- Marca d'água sutil SafeStats no piso de madeira -->
        <text x="215" y="106" fill="rgba(255,255,255,0.19)" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="16" font-weight="900" font-style="italic" letter-spacing="1.4" text-anchor="middle">SAFESTATS</text>
        <text x="385" y="232" fill="rgba(255,255,255,0.19)" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="16" font-weight="900" font-style="italic" letter-spacing="1.4" text-anchor="middle">SAFESTATS</text>

        <!-- Garrafões pintados em terracota translúcida -->
        <rect x="0" y="104" width="122" height="112" fill="rgba(184, 74, 39, 0.34)" />
        <rect x="478" y="104" width="122" height="112" fill="rgba(184, 74, 39, 0.34)" />

        <!-- Linhas oficiais da quadra completa -->
        <g stroke="rgba(255,255,255,0.88)" fill="none" stroke-width="2" stroke-linecap="round">
          <rect x="1" y="1" width="598" height="318" stroke-width="2.4" />
          <line x1="300" y1="1" x2="300" y2="319" />
          <circle cx="300" cy="160" r="40" />
          <circle cx="300" cy="160" r="14" stroke-opacity="0.55" />

          <!-- Lado ESQUERDO -->
          <rect x="1" y="104" width="121" height="112" />
          <path d="M 122 122 A 38 38 0 0 1 122 198" />
          <path d="M 122 122 A 38 38 0 0 0 122 198" stroke-dasharray="5 5" stroke-opacity="0.65" />
          <line x1="22" y1="142" x2="22" y2="178" stroke-width="2.6" />
          <circle cx="34" cy="160" r="6.5" stroke-width="2.2" />
          <path d="M 34 134 A 26 26 0 0 1 34 186" stroke-opacity="0.75" />
          <line x1="1" y1="24" x2="88" y2="24" />
          <line x1="1" y1="296" x2="88" y2="296" />
          <path d="M 88 24 A 144 136 0 0 1 88 296" />

          <!-- Lado DIREITO -->
          <rect x="478" y="104" width="121" height="112" />
          <path d="M 478 122 A 38 38 0 0 0 478 198" />
          <path d="M 478 122 A 38 38 0 0 1 478 198" stroke-dasharray="5 5" stroke-opacity="0.65" />
          <line x1="578" y1="142" x2="578" y2="178" stroke-width="2.6" />
          <circle cx="566" cy="160" r="6.5" stroke-width="2.2" />
          <path d="M 566 134 A 26 26 0 0 0 566 186" stroke-opacity="0.75" />
          <line x1="512" y1="24" x2="599" y2="24" />
          <line x1="512" y1="296" x2="599" y2="296" />
          <path d="M 512 24 A 144 136 0 0 0 512 296" />
        </g>

        ${animLayer}
      </svg>
    `;
  }

  function __rtBuildCourtOverlayHtml(ev, ctxInfo) {
    if (!ev) {
      return `
        <div class="rt-center-modal">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
          <div class="rt-center-modal-txt">${ctxInfo.state === "pre" ? "Aguardando início da partida" : "Sincronizando lances..."}</div>
        </div>
      `;
    }

    if (__rtState.showPossessionBeat) {
      const sideCls = ev.side === "away" ? "is-left" : "is-right";
      return `
        <div class="rt-poss-curtain ${sideCls}" style="--rt-team-rgb:${ev.teamRgb};">
          <div class="rt-poss-team">${ev.teamShort}</div>
          <div class="rt-poss-lbl">Posse de Bola</div>
        </div>
      `;
    }

    if (ev.kind === "period_end" || ev.kind === "timeout") {
      const icoSvg = ev.kind === "period_end"
        ? `<svg viewBox="0 0 24 24"><path d="M4 13a6 6 0 1 0 11.4 2.5L21 12v-3h-5.2A5.9 5.9 0 0 0 4 13z"/><circle cx="10" cy="13" r="2"/><path d="M13 5l1.5-2"/><path d="M17 6l2-1.5"/></svg>`
        : `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><line x1="10" y1="9" x2="10" y2="15"/><line x1="14" y1="9" x2="14" y2="15"/></svg>`;
      return `
        <div class="rt-center-modal">
          ${icoSvg}
          <div class="rt-center-modal-txt">${ev.actionShort}</div>
        </div>
      `;
    }

    const posCls = (ev.kind === "turnover" || ev.kind === "foul")
      ? "pos-center"
      : (ev.side === "away" ? "pos-right" : "pos-left");

    const hdrTitle = ev.p1
      ? `${ev.p1.lastFirst}${ev.p1.pos ? " | " + ev.p1.pos : ""}`
      : ev.teamShort;

    const scoreStripHtml = ev.isScoring
      ? `<div class="rt-pc-score-strip" style="--away-c:${ctxInfo.awayRgb}; --home-c:${ctxInfo.homeRgb};"><span>${ev.awayScore}</span><span>:</span><span>${ev.homeScore}</span></div>`
      : "";

    const bodyHtml = ev.statVal ? `
      <div class="rt-pc-body">
        <div style="min-width:0;">
          <div class="rt-pc-stat-val">${ev.statVal}</div>
          <div class="rt-pc-stat-lbl">${ev.statLbl}</div>
        </div>
        ${__rtJerseySvg(ev.teamRgb, ev.p1?.jersey || '')}
      </div>
    ` : "";

    const followUpHtml = ev.followUp ? `
      <div class="rt-pc-followup" style="--fu-rgb:${ev.followUp.rgb};">
        <div class="rt-pc-fu-name">${ev.followUp.title}</div>
        <div class="rt-pc-fu-action">${ev.followUp.action}</div>
      </div>
    ` : "";

    return `
      <div class="rt-play-card ${posCls}" style="--pc-rgb:${ev.teamRgb};">
        ${scoreStripHtml}
        <div class="rt-pc-hdr">
          <span class="rt-pc-player">${hdrTitle}</span>
        </div>
        <div class="rt-pc-sub">${ev.actionShort}</div>
        ${bodyHtml}
        ${followUpHtml}
      </div>
    `;
  }

  function __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome) {
    __rtStopTimer();
    const evId = String(g.eventId || g.id || "");
    const awayAbbr = String(g.awayAbbr || sumAway?.team?.abbreviation || "FORA").toUpperCase();
    const homeAbbr = String(g.homeAbbr || sumHome?.team?.abbreviation || "CASA").toUpperCase();
    const awayShort = (g.away || awayAbbr).split(" ").slice(-1)[0] || awayAbbr;
    const homeShort = (g.home || homeAbbr).split(" ").slice(-1)[0] || homeAbbr;

    const ctxInfo = {
      state,
      awayId: String(sumAway?.team?.id || sumAway?.id || g.awayId || ""),
      homeId: String(sumHome?.team?.id || sumHome?.id || g.homeId || ""),
      awayAbbr,
      homeAbbr,
      awayShort,
      homeShort,
      awayLogo,
      homeLogo,
      awayPts,
      homePts,
      awayRgb: typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(awayAbbr) : "37, 99, 235",
      homeRgb: typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(homeAbbr) : "225, 29, 72"
    };

    const rawPlays = Array.isArray(sum?.plays) ? sum.plays : [];
    const meaningfulPlays = rawPlays.filter(pl => {
      const typ = String(pl?.type?.text || "").toLowerCase();
      const txt = String(pl?.text || "").toLowerCase();
      if (typ.includes("substitution") || txt.includes("enters the game for")) return false;
      return Boolean(txt || typ);
    });

    const boxMap = __rtBuildBoxPlayerMap(sum, g);
    const classified = meaningfulPlays.map((pl, i) => __rtClassifyPlay(pl, i, meaningfulPlays, boxMap, ctxInfo));
    const totalLen = classified.length;

    if (__rtState.eventId !== evId) {
      __rtState.eventId = evId;
      __rtState.showAllFeed = false;
      __rtState.showPossessionBeat = false;
      __rtState.autoPlay = true;
      __rtState.lastKnownCount = totalLen;
      __rtState.activePlayIdx = totalLen > 0 ? Math.max(0, totalLen - Math.min(4, totalLen)) : -1;
    } else if (totalLen > __rtState.lastKnownCount) {
      const prevLast = __rtState.lastKnownCount;
      __rtState.lastKnownCount = totalLen;
      if (__rtState.autoPlay) {
        __rtState.activePlayIdx = Math.max(0, prevLast);
        __rtState.showPossessionBeat = false;
      }
    } else if (__rtState.activePlayIdx >= totalLen) {
      __rtState.activePlayIdx = totalLen - 1;
    }

    const curEv = (__rtState.activePlayIdx >= 0 && classified[__rtState.activePlayIdx])
      ? classified[__rtState.activePlayIdx]
      : (totalLen > 0 ? classified[totalLen - 1] : null);

    let avHtml = "";
    if (curEv?.p1?.headshot) {
      const ini = curEv.p1.name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
      avHtml = `<div class="rt-ticker-av"><img src="${curEv.p1.headshot}" alt="${ini}" onerror="this.remove();this.parentElement.textContent='${ini}';"  loading="lazy" decoding="async" /></div>`;
    } else if (curEv?.teamLogo) {
      avHtml = `<div class="rt-ticker-av is-logo-av"><img src="${curEv.teamLogo}" alt="${curEv.teamShort}"  loading="lazy" decoding="async" /></div>`;
    } else {
      avHtml = `<div class="rt-ticker-av is-logo-av">${awayLogo ? `<img src="${awayLogo}" alt="" decoding="async" />` : "NBA"}</div>`;
    }

    const tickerHtml = `
      <div class="rt-ticker">
        ${avHtml}
        <div class="rt-ticker-mid">
          <div class="rt-ticker-top">
            ${curEv?.teamLogo ? `<img class="rt-ticker-logo" src="${curEv.teamLogo}" alt=""  loading="lazy" decoding="async" />` : ""}
            <span class="rt-ticker-clock">${curEv ? curEv.clock : (state === "pre" ? "Pré-jogo" : "00:00")}</span>
            ${curEv ? `<span class="rt-ticker-q">${curEv.periodLbl}</span>` : ""}
          </div>
          <div class="rt-ticker-desc">${curEv ? curEv.ptDesc : (state === "pre" ? "A animação em tempo real começa assim que a bola subir." : "Aguardando próximos lances...")}</div>
        </div>
        <div class="rt-ticker-score">${curEv ? curEv.scoreStr : `${awayPts} - ${homePts}`}</div>
      </div>
    `;

    const courtHtml = `
      <div class="rt-court-frame">
        <div class="rt-court-stage">
          ${__rtBuildFullCourtSvg(curEv)}
          ${__rtBuildCourtOverlayHtml(curEv, ctxInfo)}
        </div>
      </div>
    `;

    const isAtLatest = totalLen > 0 && __rtState.activePlayIdx >= totalLen - 1 && !__rtState.showPossessionBeat;
    const statusLabel = state === "in"
      ? (isAtLatest ? '<span class="md-rt-live-dot"></span><span>LIVE • Último lance</span>' : '<span class="md-rt-live-dot"></span><span>Animando sequência...</span>')
      : (totalLen > 0 ? `Lance ${__rtState.activePlayIdx + 1} de ${totalLen}` : "Sem lances ainda");

    const ctrlHtml = totalLen > 0 ? `
      <div class="rt-ctrl-bar">
        <div class="rt-ctrl-status">${statusLabel}</div>
        <div class="rt-ctrl-btns">
          <button type="button" class="rt-mini-btn" id="rtPrevPlayBtn" title="Lance anterior">‹</button>
          <button type="button" class="rt-mini-btn ${__rtState.autoPlay ? 'is-active' : ''}" id="rtToggleAutoBtn">${__rtState.autoPlay ? "Pausar" : "Animar"}</button>
          <button type="button" class="rt-mini-btn" id="rtNextPlayBtn" title="Próximo lance">›</button>
        </div>
      </div>
    ` : "";

    const reversedFeed = classified.slice().reverse();
    const visibleFeed = __rtState.showAllFeed ? reversedFeed.slice(0, 45) : reversedFeed.slice(0, 4);
    const feedHtml = visibleFeed.length ? `
      <div class="rt-feed-list">
        ${visibleFeed.map(item => `
          <button type="button" class="rt-feed-row ${curEv && item.idx === curEv.idx ? 'is-selected' : ''}" data-rt-idx="${item.idx}">
            <span class="rt-feed-clk">${item.clock}</span>
            ${item.teamLogo ? `<img class="rt-feed-logo" src="${item.teamLogo}" alt=""  loading="lazy" decoding="async" />` : `<span></span>`}
            <span class="rt-feed-txt">${item.ptDesc}</span>
            <span class="rt-feed-sc">${item.scoreStr}</span>
          </button>
        `).join("")}
      </div>
      ${reversedFeed.length > 4 ? `
        <button type="button" class="rt-feed-more-btn" id="rtToggleMoreFeedBtn">
          ${__rtState.showAllFeed ? "Mostrar menos" : `Veja tudo (${Math.min(45, reversedFeed.length)} lances)`}
        </button>
      ` : ""}
    ` : "";

    bodyEl.innerHTML = `
      <div class="rt-shell">
        ${tickerHtml}
        ${courtHtml}
        ${ctrlHtml}
        ${feedHtml}
      </div>
    `;

    if ($("rtToggleAutoBtn")) {
      $("rtToggleAutoBtn").onclick = () => {
        __rtState.autoPlay = !__rtState.autoPlay;
        __rtState.showPossessionBeat = false;
        if (__rtState.autoPlay && totalLen > 1 && __rtState.activePlayIdx >= totalLen - 1) {
          __rtState.activePlayIdx = Math.max(0, totalLen - Math.min(5, totalLen));
        }
        __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
      };
    }
    if ($("rtPrevPlayBtn")) {
      $("rtPrevPlayBtn").onclick = () => {
        __rtState.autoPlay = false;
        __rtState.showPossessionBeat = false;
        __rtState.activePlayIdx = Math.max(0, __rtState.activePlayIdx - 1);
        __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
      };
    }
    if ($("rtNextPlayBtn")) {
      $("rtNextPlayBtn").onclick = () => {
        __rtState.autoPlay = false;
        __rtState.showPossessionBeat = false;
        __rtState.activePlayIdx = Math.min(totalLen - 1, __rtState.activePlayIdx + 1);
        __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
      };
    }
    if ($("rtToggleMoreFeedBtn")) {
      $("rtToggleMoreFeedBtn").onclick = () => {
        __rtState.showAllFeed = !__rtState.showAllFeed;
        __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
      };
    }
    bodyEl.querySelectorAll(".rt-feed-row[data-rt-idx]").forEach(row => {
      row.onclick = () => {
        const targetIdx = Number(row.dataset.rtIdx);
        if (Number.isNaN(targetIdx)) return;
        __rtState.autoPlay = false;
        __rtState.showPossessionBeat = false;
        __rtState.activePlayIdx = targetIdx;
        if (typeof __tapHaptic === "function") __tapHaptic(6);
        __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
      };
    });

    const modalStillOpen = $("matchDetailModal")?.classList.contains("open") && activeMatchSubtab === "realtime";
    if (modalStillOpen && __rtState.autoPlay && totalLen > 0) {
      if (__rtState.showPossessionBeat) {
        __rtState.timer = setTimeout(() => {
          if (!$("matchDetailModal")?.classList.contains("open") || activeMatchSubtab !== "realtime") return;
          __rtState.showPossessionBeat = false;
          __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
        }, 1450);
      } else if (__rtState.activePlayIdx < totalLen - 1) {
        __rtState.timer = setTimeout(() => {
          if (!$("matchDetailModal")?.classList.contains("open") || activeMatchSubtab !== "realtime") return;
          const nextIdx = __rtState.activePlayIdx + 1;
          const nextEv = classified[nextIdx];
          const possessionFlipped = curEv && nextEv && curEv.side !== nextEv.side && nextEv.kind !== "period_end" && nextEv.kind !== "timeout";
          __rtState.activePlayIdx = nextIdx;
          __rtState.showPossessionBeat = Boolean(possessionFlipped);
          __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
        }, 3200);
      } else if (state !== "in" && totalLen >= 3) {
        __rtState.timer = setTimeout(() => {
          if (!$("matchDetailModal")?.classList.contains("open") || activeMatchSubtab !== "realtime") return;
          __rtState.activePlayIdx = Math.max(0, totalLen - Math.min(4, totalLen));
          __rtState.showPossessionBeat = false;
          __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
        }, 4500);
      }
    }
  }

  function closeMatchModal() {
    if (typeof __rtStopTimer === "function") __rtStopTimer();
    if (typeof __lpCloseModal === "function") __lpCloseModal();
    const m = $("matchDetailModal");
    if (m) m.classList.remove("open");
    unlockBodyScrollForModal();
    __ssRestoreFocusAfterModal(m);
  }

  // ===== CRUZAMENTO DE DESFALQUES (OUT) × TITULARES SAUDÁVEIS =====
  const quickGamelogEventCache = new Map(); // athId -> { ts, games: [{ eventId, min, pts, reb, ast, pra }] }
  const matchInjuryImpactCache = new Map(); // cacheKey -> { ts, html }

  function getPosGroup(pos) {
    const p = String(pos || "").toUpperCase();
    if (p.includes("C")) return "C";
    if (p.includes("PG") || p.includes("SG") || p === "G") return "G";
    if (p.includes("SF") || p.includes("PF") || p === "F") return "F";
    return "";
  }

  async function fetchQuickGamelogWithEvents(athId) {
    const idStr = String(athId || "").trim();
    if (!idStr) return [];
    const cached = quickGamelogEventCache.get(idStr);
    if (cached && (Date.now() - cached.ts) < 180000) return cached.games;
    try {
      const data = await fetchFreshJson(`https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/${idStr}/gamelog`);
      if (!data) return [];
      const names = data.names || [];
      const idxMin = names.indexOf("minutes");
      const idxPts = names.indexOf("points");
      const idxReb = names.indexOf("totalRebounds");
      const idxAst = names.indexOf("assists");
      const eventsMap = data.events || {};
      const parsed = [];
      for (const st of (data.seasonTypes || [])) {
        for (const cat of (st.categories || [])) {
          for (const ev of (cat.events || [])) {
            const arr = ev.stats || [];
            const meta = eventsMap[ev.eventId] || {};
            const mins = parseInt(arr[idxMin] || 0, 10) || 0;
            const pts = parseInt(arr[idxPts] || 0, 10) || 0;
            const reb = parseInt(arr[idxReb] || 0, 10) || 0;
            const ast = parseInt(arr[idxAst] || 0, 10) || 0;
            parsed.push({
              eventId: String(ev.eventId || ""),
              rawDate: meta.gameDate ? new Date(meta.gameDate).getTime() : 0,
              min: mins,
              pts,
              reb,
              ast,
              pra: pts + reb + ast
            });
          }
        }
      }
      parsed.sort((a, b) => b.rawDate - a.rawDate);
      const top25 = parsed.slice(0, 25);
      quickGamelogEventCache.set(idStr, { ts: Date.now(), games: top25 });
      return top25;
    } catch (_) {
      return [];
    }
  }

  async function computeTeamInjuryBeneficiaries(teamName, teamAbbr, teamId, teamLogo, injList, sum) {
    const outList = (injList || []).filter(x => x.isOut && x.id);
    if (!outList.length) return null;

    const outIdsSet = new Set(outList.map(x => String(x.id)));
    const outNamesSet = new Set(outList.map(x => normName(x.name)));
    const candidatesMap = new Map();

    const addCandidate = (id, name, pos, headshot, isStarter, priorityBoost = 0) => {
      const idStr = String(id || "").trim();
      const nName = normName(name || "");
      if (!idStr || !name) return;
      if (outIdsSet.has(idStr) || outNamesSet.has(nName)) return;
      const existing = candidatesMap.get(idStr);
      if (existing) {
        if (isStarter) existing.isStarter = true;
        if (priorityBoost > existing.priority) existing.priority = priorityBoost;
        if (!existing.pos && pos) existing.pos = pos;
        if (!existing.headshot && headshot) existing.headshot = headshot;
      } else {
        candidatesMap.set(idStr, {
          id: idStr,
          name,
          team: teamAbbr,
          pos: pos || "",
          headshot: headshot || `https://a.espncdn.com/i/headshots/nba/players/full/${idStr}.png`,
          isStarter: !!isStarter,
          priority: priorityBoost
        });
      }
    };

    // 1) Boxscore da partida (titulares confirmados quando já há elenco/placar)
    const bxBlocks = Array.isArray(sum?.boxscore?.players) ? sum.boxscore.players : [];
    bxBlocks.forEach(tb => {
      const tbId = String(tb?.team?.id || "");
      const tbAbbr = String(tb?.team?.abbreviation || "").toUpperCase();
      if ((teamId && tbId === teamId) || (teamAbbr && tbAbbr === teamAbbr)) {
        const aths = tb?.statistics?.[0]?.athletes || [];
        aths.forEach((a, idx) => {
          const ath = a?.athlete || {};
          if (!a?.didNotPlay) {
            addCandidate(ath.id, ath.displayName, ath.position?.abbreviation, ath.headshot?.href, !!a.starter, a.starter ? 50 - idx : 20 - idx);
          }
        });
      }
    });

    // 2) Líderes do time no resumo da partida
    const leaderBlocks = Array.isArray(sum?.leaders) ? sum.leaders : [];
    leaderBlocks.forEach(lb => {
      const lbId = String(lb?.team?.id || "");
      const lbAbbr = String(lb?.team?.abbreviation || "").toUpperCase();
      if ((teamId && lbId === teamId) || (teamAbbr && lbAbbr === teamAbbr)) {
        (lb.leaders || []).forEach(cat => {
          (cat.leaders || []).forEach(ld => {
            const ath = ld?.athlete || {};
            addCandidate(ath.id, ath.displayName, ath.position?.abbreviation, ath.headshot?.href, true, 45);
          });
        });
      }
    });

    // 3) Atletas carregados na rodada (trendsPool)
    (Array.isArray(trendsPool) ? trendsPool : []).forEach(p => {
      if (String(p.team || "").toUpperCase() !== teamAbbr) return;
      const gList = Array.isArray(p.games) ? p.games : [];
      const avgMin = gList.length ? gList.reduce((s, x) => s + (x.min || 0), 0) / gList.length : 0;
      const avgPts = gList.length ? gList.reduce((s, x) => s + (x.pts || 0), 0) / gList.length : 0;
      addCandidate(p.id, p.name, p.pos, p.headshot, avgMin >= 26, Math.round(avgMin + avgPts * 0.6));
    });

    // 4) Se ainda faltam candidatos saudáveis, busca o elenco oficial do time
    if (candidatesMap.size < 4 && teamId) {
      try {
        const rData = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${teamId}/roster`);
        (rData?.athletes || []).forEach((ath, idx) => {
          const stLow = String(ath?.injuries?.[0]?.status || "").toLowerCase();
          if (/\b(out|suspended|ir)\b/i.test(stLow)) return;
          addCandidate(ath.id, ath.displayName, ath.position?.abbreviation, ath.headshot?.href, idx < 6, 15 - Math.min(12, idx));
        });
      } catch (_) {}
    }

    const topCandidates = Array.from(candidatesMap.values())
      .sort((a, b) => (Number(b.isStarter) - Number(a.isStarter)) || (b.priority - a.priority))
      .slice(0, 6);

    if (!topCandidates.length) return null;

    // Busca histórico dos 2 principais desfalques (para descobrir o mais relevante em quadra e os jogos em que faltou)
    const outGamelogs = await Promise.all(
      outList.slice(0, 2).map(async o => ({
        outObj: o,
        games: await fetchQuickGamelogWithEvents(o.id)
      }))
    );

    // Escolhe o desfalque principal (quem tem maior média de minutos/pontos ou o primeiro OUT listado)
    let primaryOutEntry = outGamelogs[0];
    let bestOutImpact = -1;
    outGamelogs.forEach(entry => {
      const played = entry.games.filter(x => x.min > 0);
      const avgP = played.length ? played.reduce((s, x) => s + x.pts + x.ast * 1.2 + x.reb * 0.7, 0) / played.length : 0;
      if (avgP > bestOutImpact) {
        bestOutImpact = avgP;
        primaryOutEntry = entry;
      }
    });

    const primaryOut = primaryOutEntry.outObj;
    const primaryOutPlayedSet = new Set(primaryOutEntry.games.filter(x => x.min > 0 && x.eventId).map(x => x.eventId));
    const outPosGroup = getPosGroup(primaryOut.pos);
    const outAvgPts = primaryOutEntry.games.length
      ? primaryOutEntry.games.reduce((s, x) => s + x.pts, 0) / primaryOutEntry.games.length
      : 0;

    // Busca gamelogs dos principais titulares saudáveis em paralelo
    const candidateLogs = await Promise.all(
      topCandidates.map(async cand => ({
        cand,
        games: await fetchQuickGamelogWithEvents(cand.id)
      }))
    );

    const avgField = (arr, k) => arr.length ? arr.reduce((s, x) => s + (x[k] || 0), 0) / arr.length : 0;

    const scored = candidateLogs.map(({ cand, games }) => {
      const validGames = games.filter(x => x.min >= 10);
      const samePos = outPosGroup && getPosGroup(cand.pos) === outPosGroup;

      let withOut = [];
      let withoutOut = [];
      if (primaryOutPlayedSet.size >= 2 && validGames.length >= 3) {
        validGames.forEach(gm => {
          if (gm.eventId && primaryOutPlayedSet.has(gm.eventId)) withOut.push(gm);
          else withoutOut.push(gm);
        });
      }

      const hasRealSplit = withoutOut.length >= 1 && withOut.length >= 2;
      const basePts = avgField(hasRealSplit ? withOut : validGames, "pts");
      const baseReb = avgField(hasRealSplit ? withOut : validGames, "reb");
      const baseAst = avgField(hasRealSplit ? withOut : validGames, "ast");
      const basePra = avgField(hasRealSplit ? withOut : validGames, "pra");
      const baseMin = avgField(hasRealSplit ? withOut : validGames, "min");

      const woPts = hasRealSplit ? avgField(withoutOut, "pts") : basePts;
      const woReb = hasRealSplit ? avgField(withoutOut, "reb") : baseReb;
      const woAst = hasRealSplit ? avgField(withoutOut, "ast") : baseAst;
      const woPra = hasRealSplit ? avgField(withoutOut, "pra") : basePra;
      const woMin = hasRealSplit ? avgField(withoutOut, "min") : baseMin;

      const dPts = hasRealSplit ? (woPts - basePts) : 0;
      const dReb = hasRealSplit ? (woReb - baseReb) : 0;
      const dAst = hasRealSplit ? (woAst - baseAst) : 0;
      const dPra = hasRealSplit ? (woPra - basePra) : 0;
      const dMin = hasRealSplit ? (woMin - baseMin) : 0;

      const rankScore = hasRealSplit
        ? (dPra * 2.2 + dPts * 1.4 + dAst * 1.2 + dReb * 0.9 + (samePos ? 2.5 : 0) + (baseMin >= 26 ? 2 : 0))
        : ((samePos ? 14 : 0) + basePts * 0.8 + baseAst * 1.1 + baseReb * 0.6 + (cand.isStarter ? 5 : 0));

      return {
        cand,
        samePos,
        hasRealSplit,
        sampleWithout: withoutOut.length,
        basePts, baseReb, baseAst, basePra, baseMin,
        woPts, woReb, woAst, woPra, woMin,
        dPts, dReb, dAst, dPra, dMin,
        gamesCount: validGames.length,
        rankScore
      };
    }).filter(x => x.gamesCount > 0 || x.cand.isStarter);

    scored.sort((a, b) => b.rankScore - a.rankScore);
    const top3 = scored.slice(0, 3);
    if (!top3.length) return null;

    const shortOutName = primaryOut.name.split(" ").slice(-1)[0] || primaryOut.name;

    const rowsHtml = top3.map(item => {
      const { cand, samePos, hasRealSplit } = item;
      const ini = (cand.name || "NB").split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
      const pills = [];
      if (hasRealSplit) {
        if (item.dPts >= 1.2) pills.push(`<span class="md-delta-pill">+${item.dPts.toFixed(1)} PTS</span>`);
        if (item.dAst >= 0.8) pills.push(`<span class="md-delta-pill">+${item.dAst.toFixed(1)} AST</span>`);
        if (item.dReb >= 0.9) pills.push(`<span class="md-delta-pill">+${item.dReb.toFixed(1)} REB</span>`);
        if (!pills.length && item.dPra >= 1.2) {
          pills.push(`<span class="md-delta-pill">+${item.dPra.toFixed(1)} P+R+A</span>`);
        }
        if (!pills.length) {
          pills.push(`<span class="md-delta-pill role">${samePos ? "Mesma pos." : "Titular"} • ${item.woPts.toFixed(1)}P</span>`);
        }
      } else {
        pills.push(`<span class="md-delta-pill role">${samePos ? `Absorve ${outPosGroup}` : "Alto uso"}</span>`);
        if (item.basePts > 0) pills.push(`<span class="md-delta-pill">${item.basePts.toFixed(1)} PTS</span>`);
      }

      const subLine = hasRealSplit
        ? `Sem ${shortOutName} (${item.sampleWithout}j): <strong style="color:var(--text);">${item.woPts.toFixed(1)}P • ${item.woReb.toFixed(1)}R • ${item.woAst.toFixed(1)}A</strong> (${item.woMin.toFixed(0)}') <span style="opacity:0.75;">vs ${item.basePts.toFixed(1)}P com ele</span>`
        : `Média recente: <strong style="color:var(--text);">${item.basePts.toFixed(1)}P • ${item.baseReb.toFixed(1)}R • ${item.baseAst.toFixed(1)}A</strong> (${item.baseMin.toFixed(0)}') • ${samePos ? "Mesma posição do desfalque" : "Principal opção saudável"}`;

      return `
        <div class="md-boost-row" data-jump-player-id="${cand.id}" data-jump-player-name="${cand.name.replace(/"/g, '&quot;')}" data-jump-player-team="${teamAbbr}" data-jump-player-pos="${cand.pos || '-'}">
          <div style="display:flex; align-items:center; gap:9px; min-width:0; flex:1;">
            <div class="md-boost-avatar">
              ${cand.headshot ? `<img src="${cand.headshot}" alt="${ini}" onerror="this.remove();this.parentElement.textContent='${ini}';"  loading="lazy" decoding="async" />` : ini}
            </div>
            <div style="min-width:0; flex:1;">
              <div style="font-size:12px; font-weight:800; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${cand.name} ${cand.pos ? `<span style="color:var(--muted); font-size:10px; font-weight:700;">${cand.pos}</span>` : ''}
              </div>
              <div style="font-size:11px; color:var(--muted); line-height:1.35; margin-top:2px;">${subLine}</div>
            </div>
          </div>
          <div class="md-boost-deltas">${pills.slice(0, 2).join("")}</div>
        </div>
      `;
    }).join("");

    return `
      <div class="md-boost-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
          <div style="display:flex; align-items:center; gap:7px; min-width:0;">
            ${teamLogo ? `<img src="${teamLogo}" alt="${teamAbbr}" style="width:18px; height:18px; object-fit:contain;"  loading="lazy" decoding="async" />` : ''}
            <strong style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${teamName}</strong>
          </div>
          <span class="badge badge-red" style="flex-shrink:0;">Sem ${shortOutName}${outAvgPts >= 10 ? ` (${outAvgPts.toFixed(1)}p)` : ''}</span>
        </div>
        ${rowsHtml}
      </div>
    `;
  }

  async function hydrateMatchInjuryBeneficiaries(containerId, cacheKey, awayMeta, homeMeta, sum) {
    const el = $(containerId);
    if (!el) return;

    const cached = matchInjuryImpactCache.get(cacheKey);
    if (cached && (Date.now() - cached.ts) < 120000) {
      el.innerHTML = cached.html;
      bindBoostPlayerJumps(el);
      return;
    }

    try {
      const [awayHtml, homeHtml] = await Promise.all([
        computeTeamInjuryBeneficiaries(awayMeta.name, awayMeta.abbr, awayMeta.id, awayMeta.logo, awayMeta.inj, sum),
        computeTeamInjuryBeneficiaries(homeMeta.name, homeMeta.abbr, homeMeta.id, homeMeta.logo, homeMeta.inj, sum)
      ]);

      const combinedHtml = [awayHtml, homeHtml].filter(Boolean).join("");
      const finalHtml = combinedHtml || `<div style="font-size:12px; color:var(--muted);">Sem dados suficientes para calcular ganho por desfalque nesta partida.</div>`;

      matchInjuryImpactCache.set(cacheKey, { ts: Date.now(), html: finalHtml });
      const liveEl = $(containerId);
      if (liveEl) {
        liveEl.innerHTML = finalHtml;
        bindBoostPlayerJumps(liveEl);
      }
    } catch (_) {
      const liveEl = $(containerId);
      if (liveEl) {
        liveEl.innerHTML = `<div style="font-size:12px; color:var(--muted);">Não foi possível cruzar os titulares neste momento.</div>`;
      }
    }
  }

  function bindBoostPlayerJumps(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-jump-player-id]").forEach(row => {
      row.onclick = () => {
        const pid = row.dataset.jumpPlayerId;
        const pname = row.dataset.jumpPlayerName;
        const pteam = row.dataset.jumpPlayerTeam;
        const ppos = row.dataset.jumpPlayerPos || "-";
        closeMatchModal();
        if (typeof __restorePlayerViewHome === "function") __restorePlayerViewHome(false);
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-player"));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-player"));
        selectPlayer({ id: pid, name: pname, team: pteam, pos: ppos });
      };
    });
  }

  function renderMatchModalContent() {
    const g = activeMatchGame;
    if (!g) return;

    const awayLogo = g.awayLogo || getTeamLogoUrl(g.awayAbbr || g.away);
    const homeLogo = g.homeLogo || getTeamLogoUrl(g.homeAbbr || g.home);
    const sum = activeMatchSummary || {};
    const headerComp = sum.header?.competitions?.[0];
    const sumCompetitors = headerComp?.competitors || [];
    const sumAway = sumCompetitors.find(c => c.homeAway === "away");
    const sumHome = sumCompetitors.find(c => c.homeAway === "home");

    const state = headerComp?.status?.type?.state || g.gameState || "pre";
    const clockText = headerComp?.status?.type?.shortDetail || g.clockLabel || g.timeBRT || "";
    const awayPts = sumAway?.score ?? (g.scoreLine ? g.scoreLine.split("–")[0].trim() : "-");
    const homePts = sumHome?.score ?? (g.scoreLine ? (g.scoreLine.split("–")[1] || "").trim() : "-");
    const modalKey = String(g.eventId || g.id || `${g.awayAbbr}-${g.homeAbbr}`);
    if (state === "in" && awayPts !== "-" && homePts !== "-") {
      const aNum = parseInt(awayPts, 10);
      const hNum = parseInt(homePts, 10);
      if (!Number.isNaN(aNum) && !Number.isNaN(hNum)) {
        const prevM = prevModalScoresByEvent[modalKey];
        const allPlays = Array.isArray(sum.plays) ? sum.plays : (Array.isArray(sum.scoringPlays) ? sum.scoringPlays : []);
        const lastScoringPlay = [...allPlays].reverse().find(pl => Number(pl?.scoreValue) > 0 && Number(pl?.scoreValue) <= 3);
        if (prevM && (aNum > prevM.away || hNum > prevM.home)) {
          const awayTeamId = String(sumAway?.team?.id || sumAway?.id || "");
          const homeTeamId = String(sumHome?.team?.id || sumHome?.id || "");
          const playTeamId = String(lastScoringPlay?.team?.id || "");
          const dAway = aNum - prevM.away;
          const dHome = hNum - prevM.home;
          if (dAway > 0) {
            const valA = (lastScoringPlay && playTeamId && playTeamId === awayTeamId)
              ? Number(lastScoringPlay.scoreValue)
              : (dAway <= 3 ? dAway : 2);
            triggerModalBasketFlash(modalKey, "away", valA, `${lastScoringPlay?.id || `m-${aNum}-${hNum}`}-a`);
          }
          if (dHome > 0) {
            const valH = (lastScoringPlay && playTeamId && playTeamId === homeTeamId)
              ? Number(lastScoringPlay.scoreValue)
              : (dHome <= 3 ? dHome : 2);
            triggerModalBasketFlash(modalKey, "home", valH, `${lastScoringPlay?.id || `m-${aNum}-${hNum}`}-h`);
          }
          prevModalScoresByEvent[modalKey] = { away: aNum, home: hNum };
        } else if (!prevM || aNum !== prevM.away || hNum !== prevM.home) {
          prevModalScoresByEvent[modalKey] = { away: aNum, home: hNum };
        }
      }
    }
    const modalFlash = state === "in" ? getActiveModalScoreFlash(modalKey) : null;
    const awayRec = sumAway?.record?.[0]?.displayValue || "";
    const homeRec = sumHome?.record?.[0]?.displayValue || "";

    // Sincroniza o placar/status fresco do modal de volta para a lista de jogos e cache local
    if (g && (g.eventId || g.id) && (state === "in" || state === "post")) {
      const evIdStr = String(g.eventId || g.id);
      const freshScoreStr = (awayPts !== "-" && homePts !== "-")
        ? `${awayPts} - ${homePts}${clockText ? ` (${clockText})` : ""}`
        : g.liveScore;
      const patchGame = (item) => {
        if (!item) return false;
        if (String(item.eventId || item.id) !== evIdStr) return false;
        const changed = item.gameState !== state || item.liveScore !== freshScoreStr || item.clock !== clockText;
        item.gameState = state;
        item.liveScore = freshScoreStr;
        if (clockText) item.clock = clockText;
        return changed;
      };
      let anyChanged = false;
      (gamesData || []).forEach(item => { if (patchGame(item)) anyChanged = true; });
      (monthCachedGames || []).forEach(item => { if (patchGame(item)) anyChanged = true; });
      if (anyChanged) {
        if (state === "in" && awayPts !== "-" && homePts !== "-") {
          recordScoreDelta(evIdStr, parseInt(awayPts, 10), parseInt(homePts, 10));
        }
        try {
          localStorage.setItem("nba_pro_today_games_v1", JSON.stringify(gamesData));
          if (monthCachedKey && Array.isArray(monthCachedGames) && monthCachedGames.length) {
            localStorage.setItem("nba_pro_month_games_v1", JSON.stringify({ monthKey: monthCachedKey, games: monthCachedGames }));
          }
        } catch (_) {}
        if (typeof renderGames === "function") renderGames();
      }
    }

    const badgeClass = state === "in" ? "" : (state === "post" ? "post" : "pre");
    const badgeLabel = state === "in" ? "AO VIVO" : (state === "post" ? "ENCERRADO" : "PRÉ-JOGO");

    const mdTimeoutState = (activeMatchSummary && typeof __extractLiveTimeoutState === "function")
      ? __extractLiveTimeoutState(activeMatchSummary, g)
      : (g.eventId ? __liveTimeoutStateCache.get(String(g.eventId))?.state || null : null);
    if (mdTimeoutState && g.eventId) {
      __liveTimeoutStateCache.set(String(g.eventId), { ts: Date.now(), state: mdTimeoutState });
    }
    // Aplica o brilho radial nas cores oficiais dos 2 times no topo do placar
    const luxStage = $("mdLuxStage");
    if (luxStage && typeof __getTeamGlowRgb === "function") {
      luxStage.style.setProperty("--away-glow-rgb", __getTeamGlowRgb(g.awayAbbr || g.away));
      luxStage.style.setProperty("--home-glow-rgb", __getTeamGlowRgb(g.homeAbbr || g.home));
    }

    const preDateShort = (g.timeBRT || "").replace(/\s*BRT$/i, "").trim();
    const preClockLabel = g.brtDayIso ? `${g.brtDayIso.slice(8, 10)}/${g.brtDayIso.slice(5, 7)} • ${preDateShort || "Pré-jogo"}` : (preDateShort || "Pré-jogo");
    const luxClockTxt = __formatBroadcastClock(clockText, state, mdTimeoutState, preClockLabel);
    const luxClockCls = state === "pre" ? "is-pre" : (state === "post" ? "is-final" : "");

    const luxDotsHtml = state !== "pre" ? __buildLuxTimeoutDotsHtml(mdTimeoutState) : "";
    const spreadPillTxt = __formatSpreadPillLabel(g.spread, sum, g, { state, awayPts, homePts, clockText, toState: mdTimeoutState });
    const luxPillHtml = spreadPillTxt ? `<div class="md-lux-pill">${spreadPillTxt}</div>` : "";

    const luxScoreHtml = state === "pre"
      ? `<div class="md-lux-score is-vs">VS</div>`
      : `<div class="md-lux-score">${renderAnimatedScoreSideHtml(awayPts, modalFlash?.away?.basketPts || 0, modalFlash?.away?.flashSeq || 0, "away")}<span class="md-lux-score-sep">-</span>${renderAnimatedScoreSideHtml(homePts, modalFlash?.home?.basketPts || 0, modalFlash?.home?.flashSeq || 0, "home")}</div>`;

    if ($("mdHeroBox")) {
      const heroEl = $("mdHeroBox");
      const heroKey = String(g.eventId || g.id || "");
      const awayTeamLink = getTeamByAbbr(g.awayAbbr || "") || findTeamInText(g.away || "") || getTeamByAbbr(g.away || "");
      const homeTeamLink = getTeamByAbbr(g.homeAbbr || "") || findTeamInText(g.home || "") || getTeamByAbbr(g.home || "");
      const logoBtnHtml = (logo, team, name, abbr) => logo
        ? `<button type="button" class="md-lux-logo-btn" data-md-team="${__escHtml(team?.abbr || abbr || "")}" data-md-team-name="${__escHtml(name || "")}" aria-label="Abrir página do time ${__escHtml(name || abbr || "")}" title="Ver time"><img class="md-lux-logo" src="${__escHtml(logo)}" alt="${__escHtml(abbr || name || "")}" decoding="async" /></button>`
        : '';
      const nextCenterHtml = `
            <div class="md-lux-clock ${luxClockCls}">${luxClockTxt}</div>
            ${luxScoreHtml}
            ${luxDotsHtml}
            ${luxPillHtml}
          `;
      const existingCenter = heroEl.dataset.heroEvId === heroKey ? heroEl.querySelector(".md-lux-center") : null;
      if (existingCenter) {
        if (existingCenter.innerHTML !== nextCenterHtml) {
          existingCenter.innerHTML = nextCenterHtml;
        }
      } else {
        heroEl.dataset.heroEvId = heroKey;
        heroEl.innerHTML = `
        <div class="md-lux-grid">
          <div class="md-lux-side">
            ${logoBtnHtml(awayLogo, awayTeamLink, g.away, g.awayAbbr)}
            <div class="md-lux-name">${g.away}</div>
            ${awayRec ? `<div class="md-lux-rec">${awayRec}</div>` : ''}
          </div>
          <div class="md-lux-center">${nextCenterHtml}</div>
          <div class="md-lux-side">
            ${logoBtnHtml(homeLogo, homeTeamLink, g.home, g.homeAbbr)}
            <div class="md-lux-name">${g.home}</div>
            ${homeRec ? `<div class="md-lux-rec">${homeRec}</div>` : ''}
          </div>
        </div>
      `;
      }
    }

    if ($("mdTeamSwitch")) {
      $("mdTeamSwitch").style.display = (activeMatchSubtab === "boxscore" && !modalPlayerChartState) ? "grid" : "none";
      $("mdTeamSwitch").innerHTML = `
        <button type="button" class="md-t-btn ${activeMatchTeamSide === 'away' ? 'active' : ''}" data-mdside="away">
          ${awayLogo ? `<img src="${awayLogo}" alt="" decoding="async" />` : ''}<span>${g.awayAbbr || g.away}</span>
        </button>
        <button type="button" class="md-t-btn ${activeMatchTeamSide === 'home' ? 'active' : ''}" data-mdside="home">
          ${homeLogo ? `<img src="${homeLogo}" alt="" decoding="async" />` : ''}<span>${g.homeAbbr || g.home}</span>
        </button>
      `;
      $("mdTeamSwitch").querySelectorAll("button[data-mdside]").forEach(b => {
        b.onclick = () => {
          activeMatchTeamSide = b.dataset.mdside;
          renderMatchModalContent();
        };
      });
    }

    const rtTabBtn = $("mdTabBtnRealtime");
    if (rtTabBtn) {
      rtTabBtn.innerHTML = state === "in"
        ? '<span class="md-rt-live-dot"></span><span>Tempo Real</span>'
        : '<span>Tempo Real</span>';
    }

    const bodyEl = $("mdBodyContent");
    if (!bodyEl) return;

    const mdTkBannerHtml = __buildMatchModalTicketsBannerHtml(g);
    if (mdTkBannerHtml) {
      queueMicrotask(() => {
        if (!bodyEl || bodyEl.querySelector(".md-tk-strip")) return;
        bodyEl.insertAdjacentHTML("afterbegin", mdTkBannerHtml);
        const jumpBtn = $("btnMdJumpToTickets");
        if (jumpBtn) {
          jumpBtn.onclick = () => {
            closeMatchModal();
            if (typeof __setTicketsSubtab === "function") __setTicketsSubtab("meus");
            document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-tickets"));
            document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-tickets"));
            window.scrollTo(0, 0);
          };
        }
      });
    }

    if (activeMatchSubtab !== "realtime" && typeof __rtStopTimer === "function") {
      __rtStopTimer();
    }

    if (activeMatchSubtab === "realtime") {
      __renderMatchRealtimeTab(bodyEl, g, sum, state, awayPts, homePts, awayLogo, homeLogo, sumAway, sumHome);
      return;
    }

    if (activeMatchSubtab === "boxscore" && modalPlayerChartState) {
      const mp = modalPlayerChartState;
      const sKey = mp.statKey || "pts";
      const statTabs = [
        { k: "pts", lbl: "PTS" },
        { k: "reb", lbl: "REB" },
        { k: "ast", lbl: "AST" },
        { k: "three", lbl: "3PT" },
        { k: "pra", lbl: "Pts+Reb+Ass" },
        { k: "pr", lbl: "P+R" },
        { k: "pa", lbl: "P+A" }
      ];
      const last6 = Array.isArray(mp.games) ? mp.games.slice(0, 6) : [];
      const chrono6 = [...last6].reverse();
      const vals6 = chrono6.map(gm => (typeof getStatVal === "function" ? getStatVal(gm, sKey) : (gm[sKey] || 0)));
      const lineNum = Number(mp.line);
      const hasLine = !Number.isNaN(lineNum) && lineNum > 0;
      const maxVal = Math.max(1, ...vals6, hasLine ? lineNum : 0);
      const avg6 = vals6.length ? (vals6.reduce((a, b) => a + b, 0) / vals6.length).toFixed(1) : "-";
      const hits6 = hasLine ? vals6.filter(v => v > lineNum).length : 0;

      bodyEl.innerHTML = `
        <div class="md-p6-hdr">
          <button type="button" class="md-p6-back-btn" id="mdP6BackBtn">${ICO.arrowLeft} Voltar para Estatísticas</button>
          <span style="font-size:11px; font-weight:800; color:var(--muted);">Últimos 6 jogos</span>
        </div>
        <div class="md-p6-card">
          <div class="md-p6-top">
            ${mp.headshot ? `<img class="md-p6-avatar" src="${mp.headshot}" alt="" onerror="this.remove();"  loading="lazy" decoding="async" />` : ''}
            <div style="min-width:0; flex:1;">
              <div style="font-size:14px; font-weight:900; color:var(--text);">${mp.name}</div>
              <div style="font-size:11px; color:var(--muted);">${mp.teamAbbr || ""} ${mp.pos ? `• ${mp.pos}` : ""} • Média (6J): <strong style="color:var(--text);">${avg6}</strong>${hasLine ? ` • Acerto: <strong style="color:#6EE7B7;">${hits6}/${vals6.length}</strong>` : ""}</div>
            </div>
          </div>

          <div class="md-p6-stats-row" id="mdP6StatPills">
            ${statTabs.map(st => `<button type="button" class="md-p6-stat-btn ${sKey === st.k ? 'active' : ''}" data-p6stat="${st.k}">${st.lbl}</button>`).join("")}
          </div>

          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
            <span style="font-size:11px; color:var(--muted); font-weight:700;">Linha de referência (opcional):</span>
            <input type="number" step="0.5" min="0" id="mdP6LineInp" class="mini-inp" style="width:76px; padding:4px 7px; font-size:12px; text-align:center;" value="${hasLine ? lineNum : ''}" placeholder="Ex: 19.5" />
          </div>

          ${mp.loading ? `
            ${__ssSkeleton("bars", "Carregando últimos 6 jogos do atleta...")}
          ` : !chrono6.length ? `
            ${__ssState({
              icon: "calendar",
              title: "Sem histórico recente",
              text: "Este atleta ainda não tem jogos registrados na janela recente.",
              compact: true
            })}
          ` : `
            <div class="md-p6-bars-wrap">
              ${chrono6.map((gm, idx) => {
                const v = vals6[idx] ?? 0;
                const pct = Math.max(8, Math.min(100, Math.round((v / maxVal) * 100)));
                const barCls = !hasLine ? "is-neutral" : (v > lineNum ? "is-hit" : "is-miss");
                const shortLbl = (gm.opp || gm.date || "").replace(/^vs\s+/i, "").replace(/^@\s+/i, "@");
                return `
                  <div class="md-p6-col">
                    <span class="md-p6-val">${v}</span>
                    <div class="md-p6-bar-track">
                      <div class="md-p6-bar ${barCls}" style="height:${pct}%;"></div>
                    </div>
                    <span class="md-p6-lbl">${shortLbl || gm.date || ""}</span>
                  </div>
                `;
              }).join("")}
            </div>

            <div class="md-p6-gamelist">
              ${last6.map((gm, idxFromTop) => {
                const chronIdx = chrono6.length - 1 - idxFromTop;
                const v = vals6[chronIdx] ?? 0;
                const hitTxt = !hasLine ? "" : (v > lineNum ? `<span style="color:#6EE7B7;">${ICO.check}</span>` : `<span style="color:#F87171;">${ICO.x}</span>`);
                return `
                  <div class="md-p6-grow">
                    <span style="color:var(--muted); font-weight:700;">${gm.date || "--/--"} • ${gm.opp || "NBA"} <span style="font-size:10px;">(${gm.min || 0}m)</span></span>
                    <span style="font-weight:900; color:var(--text);">${v} ${sKey.toUpperCase()} ${hitTxt}</span>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>
      `;

      if ($("mdP6BackBtn")) {
        $("mdP6BackBtn").onclick = () => {
          modalPlayerChartState = null;
          renderMatchModalContent();
        };
      }
      bodyEl.querySelectorAll("button[data-p6stat]").forEach(b => {
        b.onclick = () => {
          if (!modalPlayerChartState) return;
          modalPlayerChartState.statKey = b.dataset.p6stat || "pts";
          renderMatchModalContent();
        };
      });
      if ($("mdP6LineInp")) {
        $("mdP6LineInp").oninput = (e) => {
          if (!modalPlayerChartState) return;
          const raw = e.target.value;
          modalPlayerChartState.line = raw === "" ? "" : parseFloat(raw);
          renderMatchModalContent();
        };
      }
      return;
    }

    if (activeMatchSubtab === "boxscore") {
      const playersBlocks = sum.boxscore?.players || [];
      const targetAbbr = activeMatchTeamSide === "away" ? (g.awayAbbr || "").toUpperCase() : (g.homeAbbr || "").toUpperCase();
      const targetNameNorm = normName(activeMatchTeamSide === "away" ? g.away : g.home);

      let blk = playersBlocks.find(b => (b.team?.abbreviation || "").toUpperCase() === targetAbbr);
      if (!blk && playersBlocks.length >= 2) {
        blk = playersBlocks.find(b => normName(b.team?.displayName || "").includes(targetNameNorm))
          || (activeMatchTeamSide === "away" ? playersBlocks[0] : playersBlocks[1]);
      }

      const statGroup = blk?.statistics?.[0];
      const rows = statGroup?.athletes || [];

      if (!rows.length) {
        bodyEl.innerHTML = `<div class="card">${__ssState({
          icon: state === "pre" ? "clock" : "chart",
          title: state === "pre" ? "Partida ainda não começou" : "Sem estatísticas individuais",
          text: state === "pre"
            ? "As estatísticas dos jogadores aparecem assim que o jogo iniciar."
            : "As estatísticas individuais desta partida ainda não estão disponíveis.",
          compact: true
        })}</div>`;
        return;
      }

      const rawKeys = (statGroup.keys || statGroup.names || []).map(k => String(k).toLowerCase());
      const rawLabels = (statGroup.labels || statGroup.names || []).map(k => String(k).toLowerCase());
      const colLen = Math.max(rawKeys.length, rawLabels.length);
      const findCol = (pred) => {
        for (let c = 0; c < colLen; c++) {
          const rk = rawKeys[c] || "";
          const rl = rawLabels[c] || "";
          if (pred(rk, rl)) return c;
        }
        return -1;
      };
      const idxMin = findCol((k, l) => k === "min" || k === "minutes" || l === "min");
      const idxPts = findCol((k, l) => k === "pts" || k === "points" || l === "pts");
      const idxReb = findCol((k, l) => k === "reb" || k === "totalrebounds" || k === "rebounds" || l === "reb");
      const idxAst = findCol((k, l) => k === "ast" || k === "assists" || l === "ast");
      const idx3p = findCol((k, l) => k === "3pt" || k.includes("threepoint") || l === "3pt");
      const idxFg = findCol((k, l) => k === "fg" || k.includes("fieldgoalsmade") || l === "fg");
      const idxFt = findCol((k, l) => k === "ft" || k.includes("freethrowsmade") || l === "ft");
      const idxOreb = findCol((k, l) => k === "oreb" || k === "offensiverebounds" || l === "oreb");
      const idxDreb = findCol((k, l) => k === "dreb" || k === "defensiverebounds" || l === "dreb");
      const idxStl = findCol((k, l) => k === "stl" || k === "steals" || l === "stl");
      const idxBlk = findCol((k, l) => k === "blk" || k === "blocks" || l === "blk");
      const idxTo = findCol((k, l) => k === "to" || k === "turnovers" || l === "to");
      const idxPf = findCol((k, l) => k === "pf" || k === "fouls" || l === "pf");
      const idxPm = findCol((k, l) => k === "+/-" || k === "plusminus" || l === "+/-");

      const mdSubStatusByName = {};
      if (state === "in" && Array.isArray(sum.plays) && sum.plays.length) {
        for (let pi = sum.plays.length - 1; pi >= 0; pi--) {
          const pl = sum.plays[pi];
          const txt = String(pl?.text || "");
          if (!txt || !/enters the game for/i.test(txt)) continue;
          const m = txt.match(/^(.+?)\s+enters the game for\s+(.+?)\.?$/i);
          if (!m) continue;
          const inKey = normName(m[1]);
          const outKey = normName(m[2]);
          if (inKey && !(inKey in mdSubStatusByName)) mdSubStatusByName[inKey] = true;
          if (outKey && !(outKey in mdSubStatusByName)) mdSubStatusByName[outKey] = false;
        }
      }
      const mdIsHalftimeOrBreak = /halftime|intervalo|end of/i.test(String(clockText || ""));

      const parsedRows = rows.map(r => {
        const ath = r.athlete || {};
        const st = r.stats || [];
        const dnp = Boolean(r.didNotPlay) || st.length === 0;
        const minStr = dnp ? "DNP" : (idxMin >= 0 ? (st[idxMin] || "-") : "-");
        const minNum = dnp ? -1 : (parseInt(String(minStr).split(":")[0], 10) || 0);
        const pName = ath.displayName || ath.shortName || "Jogador";
        const pKeyRaw = normName(pName);
        let onCourt = null;
        if (state === "in" && !mdIsHalftimeOrBreak) {
          if (typeof r.active === "boolean") {
            onCourt = r.active;
          } else if (dnp) {
            onCourt = false;
          } else if (pKeyRaw in mdSubStatusByName) {
            onCourt = mdSubStatusByName[pKeyRaw];
          }
        }
        return {
          id: String(ath.id || ""),
          name: pName,
          onCourt,
          jersey: ath.jersey ? String(ath.jersey) : "",
          pos: ath.position?.abbreviation || "",
          posFull: ath.position?.displayName || ath.position?.name || "",
          headshot: ath.headshot?.href || (ath.id ? `https://a.espncdn.com/i/headshots/nba/players/full/${ath.id}.png` : ""),
          teamAbbr: targetAbbr || "",
          starter: Boolean(r.starter),
          dnp,
          minNum,
          min: minStr,
          pts: dnp ? "-" : (idxPts >= 0 ? (st[idxPts] ?? "0") : "0"),
          reb: dnp ? "-" : (idxReb >= 0 ? (st[idxReb] ?? "0") : "0"),
          ast: dnp ? "-" : (idxAst >= 0 ? (st[idxAst] ?? "0") : "0"),
          tp3: dnp ? "-" : (idx3p >= 0 ? (st[idx3p] ?? "0-0") : "0-0"),
          fg: dnp ? "-" : (idxFg >= 0 ? (st[idxFg] ?? "0-0") : "0-0"),
          ft: dnp ? "-" : (idxFt >= 0 ? (st[idxFt] ?? "0-0") : "0-0"),
          oreb: dnp ? "-" : (idxOreb >= 0 ? (st[idxOreb] ?? "0") : "0"),
          dreb: dnp ? "-" : (idxDreb >= 0 ? (st[idxDreb] ?? "0") : "0"),
          stl: dnp ? "-" : (idxStl >= 0 ? (st[idxStl] ?? "0") : "0"),
          blk: dnp ? "-" : (idxBlk >= 0 ? (st[idxBlk] ?? "0") : "0"),
          to: dnp ? "-" : (idxTo >= 0 ? (st[idxTo] ?? "0") : "0"),
          pf: dnp ? "-" : (idxPf >= 0 ? (st[idxPf] ?? "0") : "0"),
          pm: dnp ? "-" : (idxPm >= 0 ? (st[idxPm] ?? "0") : "0")
        };
      }).sort((a, b) => {
        if (a.dnp !== b.dnp) return a.dnp ? 1 : -1;
        if (a.starter !== b.starter) return a.starter ? -1 : 1;
        return b.minNum - a.minNum;
      });

      const isManualColMode = boxscoreFocusCol && boxscoreFocusCol !== "auto";
      const mapStatKeyToCols = (sk) => {
        const out = new Set();
        const k = String(sk || "").toLowerCase();
        if (k === "pts" || k === "points") out.add("pts");
        else if (k === "reb" || k === "rebounds") out.add("reb");
        else if (k === "ast" || k === "assists") out.add("ast");
        else if (k === "three" || k === "3pt" || k === "tpm") out.add("3pt");
        else if (k === "pr") { out.add("pts"); out.add("reb"); }
        else if (k === "pa") { out.add("pts"); out.add("ast"); }
        else if (k === "pra") { out.add("pts"); out.add("reb"); out.add("ast"); }
        return out;
      };

      // In Auto mode: map each player in this game to tracked stat columns from open tickets
      const ticketColsByPlayer = new Map(); // playerNormName -> Set(cols)
      const ticketSummaryCols = new Set();
      if (!isManualColMode) {
        (savedTickets || []).forEach(tk => {
          if (typeof getTicketStatus === "function" && getTicketStatus(tk) !== "pending") return;
          (tk.legs || []).forEach(lg => {
            const pNorm = normName(lg.player || "");
            const colsForLeg = mapStatKeyToCols(lg.statKey);
            if (!colsForLeg.size) return;
            const matchedRow = parsedRows.find(r => pNorm && normName(r.name) === pNorm);
            if (matchedRow) {
              const key = normName(matchedRow.name);
              if (!ticketColsByPlayer.has(key)) ticketColsByPlayer.set(key, new Set());
              colsForLeg.forEach(c => {
                ticketColsByPlayer.get(key).add(c);
                ticketSummaryCols.add(c);
              });
            }
          });
        });
      }

      const activeManualCols = isManualColMode ? new Set([boxscoreFocusCol]) : new Set();
      const isColHi = (colName) => activeManualCols.has(colName);

      const renderStatCell = (pr, colName, valStr, defaultCls = "", extraStyle = "") => {
        if (isManualColMode) {
          const cls = isColHi(colName) ? "md-col-focus-td" : defaultCls;
          return `<td class="${cls}" style="${extraStyle}">${valStr}</td>`;
        }
        const pCols = ticketColsByPlayer.get(normName(pr.name));
        const isTicketNum = Boolean(pCols && pCols.has(colName));
        if (isTicketNum) {
          return `<td class="${defaultCls}" style="${extraStyle}"><span style="display:inline-block; padding:1px 6px; border-radius:6px; background:rgba(16,185,129,0.18); border:1px solid rgba(52,211,153,0.55); color:#6EE7B7; font-weight:900;">${valStr}</span></td>`;
        }
        return `<td class="${defaultCls}" style="${extraStyle}">${valStr}</td>`;
      };

      const statusLabelHtml = isManualColMode
        ? `Coluna: <strong style="color:#6EE7B7;">${boxscoreFocusCol.toUpperCase()}</strong>`
        : (ticketSummaryCols.size
            ? `Bilhete: <strong style="color:#6EE7B7;">${[...ticketSummaryCols].map(c => c.toUpperCase()).join(" • ")}</strong>`
            : "Destaque:");

      bodyEl.innerHTML = `
        <div class="md-mkt-bar">
          <span style="font-size:11px; color:var(--muted); font-weight:700;">${statusLabelHtml}</span>
          <div class="md-mkt-pills" id="mdMktPills">
            <button type="button" class="md-mkt-btn ${boxscoreFocusCol === 'auto' ? 'active' : ''}" data-mktcol="auto">Auto</button>
            <button type="button" class="md-mkt-btn ${boxscoreFocusCol === 'pts' ? 'active' : ''}" data-mktcol="pts">PTS</button>
            <button type="button" class="md-mkt-btn ${boxscoreFocusCol === 'reb' ? 'active' : ''}" data-mktcol="reb">REB</button>
            <button type="button" class="md-mkt-btn ${boxscoreFocusCol === 'ast' ? 'active' : ''}" data-mktcol="ast">AST</button>
            <button type="button" class="md-mkt-btn ${boxscoreFocusCol === '3pt' ? 'active' : ''}" data-mktcol="3pt">3PT</button>
          </div>
        </div>
        <div class="md-box-wrap">
        <table class="md-box-table">
          <thead>
            <tr>
              <th>Jogador</th>
              <th>MIN</th>
              <th class="${isColHi('pts') ? 'md-col-focus-th' : ''}">PTS</th>
              <th class="${isColHi('reb') ? 'md-col-focus-th' : ''}">REB</th>
              <th class="${isColHi('ast') ? 'md-col-focus-th' : ''}">AST</th>
              <th class="${isColHi('3pt') ? 'md-col-focus-th' : ''}">3PT</th>
            </tr>
          </thead>
          <tbody>
            ${parsedRows.map((pr, i) => {
              const ini = pr.name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
              const ptsNum = parseFloat(pr.pts) || 0;
              const ptsDefaultCls = ptsNum >= 15 ? "md-stat-hi" : "";
              return `
                <tr>
                  <td>
                    <div class="md-ath-cell" data-md-player-idx="${i}">
                      ${pr.headshot ? `<img class="md-ath-avatar" src="${pr.headshot}" alt="${ini}" onerror="this.remove();" loading="lazy" decoding="async" />` : ''}
                      <div>
                        <div class="md-ath-name">${pr.name}${pr.onCourt === false ? '<span class="tk-bench-dot" title="No banco" aria-label="No banco"></span>' : ''}</div>
                        <div class="md-ath-meta">
                          ${pr.starter ? `<span class="md-starter-tag">TITULAR</span>` : ''}
                          <span>${pr.pos || ""}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style="color:var(--muted);">${pr.min}</td>
                  ${renderStatCell(pr, "pts", pr.pts, ptsDefaultCls)}
                  ${renderStatCell(pr, "reb", pr.reb, "")}
                  ${renderStatCell(pr, "ast", pr.ast, "")}
                  ${renderStatCell(pr, "3pt", pr.tp3, "", "color:var(--muted);")}
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
        </div>
      `;

      bodyEl.querySelectorAll("button[data-mktcol]").forEach(btn => {
        btn.onclick = () => {
          boxscoreFocusCol = btn.dataset.mktcol || "auto";
          renderMatchModalContent();
        };
      });

      // Salva lista atual de atletas do boxscore para o carrossel e atualização ao vivo do Live Player Sheet
      __lpTeamPlayersSnapshot = parsedRows;
      if (__lpSheetState.open && __lpSheetState.teamAbbr === (targetAbbr || "")) {
        const freshIdx = parsedRows.findIndex(x =>
          (__lpSheetState.playerId && x.id === __lpSheetState.playerId) ||
          normName(x.name) === normName(__lpSheetState.playerName)
        );
        if (freshIdx >= 0) {
          __lpSheetState.idx = freshIdx;
          __lpSheetState.players = parsedRows;
          __renderLivePlayerSheet(true);
        }
      }

      bodyEl.querySelectorAll("[data-md-player-idx]").forEach(el => {
        el.onclick = () => {
          const idx = Number(el.dataset.mdPlayerIdx);
          if (Number.isNaN(idx) || !parsedRows[idx]) return;
          if (typeof __openLivePlayerSheet === "function") {
            __openLivePlayerSheet(parsedRows, idx, targetAbbr || "");
          }
        };
      });
      return;
    }

    if (activeMatchSubtab === "linescore") {
      const cAway = sumAway || headerComp?.competitors?.find(c => c.homeAway === "away");
      const cHome = sumHome || headerComp?.competitors?.find(c => c.homeAway === "home");
      const boxTeams = sum.boxscore?.teams || [];
      const awayBoxTeam = boxTeams.find(t => t.homeAway === "away" || (t.team?.abbreviation || "").toUpperCase() === (g.awayAbbr || "").toUpperCase());
      const homeBoxTeam = boxTeams.find(t => t.homeAway === "home" || (t.team?.abbreviation || "").toUpperCase() === (g.homeAbbr || "").toUpperCase());

      let awayLs = (cAway?.linescores && cAway.linescores.length ? cAway.linescores : ((awayBoxTeam?.linescores && awayBoxTeam.linescores.length) ? awayBoxTeam.linescores : (g.awayLinescores || [])));
      let homeLs = (cHome?.linescores && cHome.linescores.length ? cHome.linescores : ((homeBoxTeam?.linescores && homeBoxTeam.linescores.length) ? homeBoxTeam.linescores : (g.homeLinescores || [])));

      const playsArr = Array.isArray(sum.plays) && sum.plays.length
        ? sum.plays
        : (Array.isArray(sum.scoringPlays) ? sum.scoringPlays : []);

      if ((!awayLs.length || !homeLs.length) && playsArr.length) {
        const awayTeamId = String(cAway?.team?.id || awayBoxTeam?.team?.id || "");
        const homeTeamId = String(cHome?.team?.id || homeBoxTeam?.team?.id || "");
        const awayAbbrLc = String(g.awayAbbr || cAway?.team?.abbreviation || "").toLowerCase();
        const homeAbbrLc = String(g.homeAbbr || cHome?.team?.abbreviation || "").toLowerCase();
        const byPeriodAway = {};
        const byPeriodHome = {};
        let prevA = 0;
        let prevH = 0;
        let maxP = 4;

        playsArr.forEach(pl => {
          const pNum = Number(pl?.period?.number || 0);
          if (pNum > maxP) maxP = pNum;

          // Method 1: explicit awayScore / homeScore delta on play
          const hasCumA = pl?.awayScore !== undefined && pl?.awayScore !== null && !Number.isNaN(Number(pl.awayScore));
          const hasCumH = pl?.homeScore !== undefined && pl?.homeScore !== null && !Number.isNaN(Number(pl.homeScore));
          if (hasCumA && hasCumH && pNum > 0) {
            const curA = Number(pl.awayScore);
            const curH = Number(pl.homeScore);
            const dA = Math.max(0, curA - prevA);
            const dH = Math.max(0, curH - prevH);
            if (dA > 0) byPeriodAway[pNum] = (byPeriodAway[pNum] || 0) + dA;
            if (dH > 0) byPeriodHome[pNum] = (byPeriodHome[pNum] || 0) + dH;
            prevA = curA;
            prevH = curH;
            return;
          }

          // Method 2: play scoreValue + team id/abbreviation
          const sv = Number(pl?.scoreValue ?? (pl?.scoringPlay ? (pl?.pointsAttempted || 0) : 0) ?? 0);
          if (sv > 0 && pNum > 0) {
            const pid = String(pl?.team?.id || "");
            const pAbbr = String(pl?.team?.abbreviation || "").toLowerCase();
            if ((pid && awayTeamId && pid === awayTeamId) || (pAbbr && awayAbbrLc && pAbbr === awayAbbrLc)) {
              byPeriodAway[pNum] = (byPeriodAway[pNum] || 0) + sv;
            } else if ((pid && homeTeamId && pid === homeTeamId) || (pAbbr && homeAbbrLc && pAbbr === homeAbbrLc)) {
              byPeriodHome[pNum] = (byPeriodHome[pNum] || 0) + sv;
            }
          }
        });

        if (Object.keys(byPeriodAway).length || Object.keys(byPeriodHome).length) {
          if (!awayLs.length) {
            awayLs = Array.from({ length: maxP }, (_, idx) => ({ value: byPeriodAway[idx + 1] ?? "-" }));
          }
          if (!homeLs.length) {
            homeLs = Array.from({ length: maxP }, (_, idx) => ({ value: byPeriodHome[idx + 1] ?? "-" }));
          }
        }
      }

      const readLsCell = (item) => {
        if (item === undefined || item === null) return "-";
        if (typeof item === "number" || typeof item === "string") {
          const s = String(item).trim();
          return s === "" ? "-" : s;
        }
        const v = item.value ?? item.displayValue ?? item.score;
        if (v === undefined || v === null || String(v).trim() === "") return "-";
        return String(v);
      };

      const qCount = Math.max(4, awayLs.length, homeLs.length);
      const qHeaders = Array.from({ length: qCount }, (_, idx) => idx < 4 ? `Q${idx + 1}` : `OT${idx - 3}`);

      bodyEl.innerHTML = `
        <div class="card" style="margin-bottom:0;">
          <table class="md-box-table">
            <thead>
              <tr>
                <th>Time</th>
                ${qHeaders.map(qh => `<th>${qh}</th>`).join("")}
                <th>TOTAL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${g.awayAbbr || g.away}</strong></td>
                ${qHeaders.map((_, idx) => `<td>${readLsCell(awayLs[idx])}</td>`).join("")}
                <td class="md-stat-hi">${awayPts}</td>
              </tr>
              <tr>
                <td><strong>${g.homeAbbr || g.home}</strong></td>
                ${qHeaders.map((_, idx) => `<td>${readLsCell(homeLs[idx])}</td>`).join("")}
                <td class="md-stat-hi">${homePts}</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    if (activeMatchSubtab === "analysis") {
      // 1) Dados ao vivo de odds (Spread / O/U) e probabilidade
      const pick0 = Array.isArray(sum.pickcenter) && sum.pickcenter.length ? sum.pickcenter[0] : null;
      const liveSpreadStr = (pick0?.details && pick0.details !== "EVEN") ? pick0.details : (g.spread && g.spread !== "N/D" ? g.spread : "N/D");
      const liveSpreadNum = pick0?.spread != null ? Math.abs(Number(pick0.spread)) : Math.abs(Number(g.spreadNum || 0));
      const liveOuNum = pick0?.overUnder != null ? Number(pick0.overUnder) : (parseFloat(String(g.ou || "").replace(",", ".")) || 0);
      const liveOuStr = liveOuNum > 0 ? String(liveOuNum) : (g.ou && g.ou !== "N/D" ? g.ou : "N/D");

      const awayProb = sum.predictor?.awayTeam?.gameProjection ? Number(sum.predictor.awayTeam.gameProjection) : null;
      const homeProb = sum.predictor?.homeTeam?.gameProjection ? Number(sum.predictor.homeTeam.gameProjection) : null;

      // 2) Desfalques em tempo real direto do relatório oficial da partida (sum.injuries)
      const awayAbbrUp = (g.awayAbbr || sumAway?.team?.abbreviation || "").toUpperCase();
      const homeAbbrUp = (g.homeAbbr || sumHome?.team?.abbreviation || "").toUpperCase();
      const awayIdStr = String(sumAway?.team?.id || sumAway?.id || "");
      const homeIdStr = String(sumHome?.team?.id || sumHome?.id || "");

      const parseInjuryList = (rawList) => {
        const list = Array.isArray(rawList) ? rawList : [];
        return list.map(it => {
          const ath = it?.athlete || {};
          const rawStatus = String(it?.status || it?.type?.description || it?.type?.name || "").trim();
          const stLow = rawStatus.toLowerCase();
          const isOut = /\b(out|suspended|suspension|ir|fora)\b/i.test(stLow);
          const isDoubt = /\b(doubtful|questionable|day-to-day|day to day|dtd|gtd)\b/i.test(stLow);
          const detailParts = [
            it?.details?.type || "",
            it?.details?.detail || "",
            it?.shortComment || ""
          ].filter(Boolean);
          return {
            id: String(ath.id || ""),
            name: ath.displayName || ath.shortName || "Atleta",
            pos: ath.position?.abbreviation || "",
            status: rawStatus || "Dúvida",
            isOut,
            isDoubt,
            badgeCls: isOut ? "badge-red" : (isDoubt ? "badge-amber" : "badge-muted"),
            badgeLbl: isOut ? "OUT" : (rawStatus.toUpperCase().includes("QUESTIONABLE") ? "GTD / DÚVIDA" : (rawStatus.toUpperCase().includes("DOUBTFUL") ? "PROV. FORA" : (rawStatus || "STATUS"))),
            note: detailParts[0] || "Relatório médico oficial"
          };
        }).sort((a, b) => (a.isOut === b.isOut ? a.name.localeCompare(b.name) : (a.isOut ? -1 : 1)));
      };

      const rawInjTeams = Array.isArray(sum.injuries) ? sum.injuries : [];
      let awayInj = [];
      let homeInj = [];
      rawInjTeams.forEach(blk => {
        const tId = String(blk?.team?.id || "");
        const tAbbr = String(blk?.team?.abbreviation || "").toUpperCase();
        const parsed = parseInjuryList(blk?.injuries);
        if ((awayIdStr && tId === awayIdStr) || (awayAbbrUp && tAbbr === awayAbbrUp)) {
          awayInj = parsed;
        } else if ((homeIdStr && tId === homeIdStr) || (homeAbbrUp && tAbbr === homeAbbrUp)) {
          homeInj = parsed;
        }
      });

      if (awayAbbrUp) {
        teamOutPlayersMap.set(awayAbbrUp, []);
        awayInj.filter(x => x.isOut).forEach(x => registerTeamOutPlayer(awayAbbrUp, x));
      }
      if (homeAbbrUp) {
        teamOutPlayersMap.set(homeAbbrUp, []);
        homeInj.filter(x => x.isOut).forEach(x => registerTeamOutPlayer(homeAbbrUp, x));
      }
      const awayOutCount = awayInj.filter(x => x.isOut).length;
      const homeOutCount = homeInj.filter(x => x.isOut).length;
      const totalInjCount = awayInj.length + homeInj.length;

      // 3) Análise tática automática (Blowout, Ritmo/O-U e Impacto de Uso)
      const aScoreNum = parseInt(awayPts, 10);
      const hScoreNum = parseInt(homePts, 10);
      const hasLiveScores = (state === "in" || state === "post") && !Number.isNaN(aScoreNum) && !Number.isNaN(hScoreNum);
      const liveDiff = hasLiveScores ? Math.abs(aScoreNum - hScoreNum) : 0;
      const liveCombined = hasLiveScores ? (aScoreNum + hScoreNum) : 0;

      const isBlowoutRisk = state === "in"
        ? (liveDiff >= 18)
        : (liveSpreadNum >= 9.5);

      let scriptText = "";
      if (state === "in") {
        if (liveDiff >= 18) {
          scriptText = `Diferença atual de ${liveDiff} pts (${clockText || "ao vivo"}). Risco alto de titulares descansarem na reta final — evite esticar linhas altas agora.`;
        } else if (liveDiff <= 8) {
          scriptText = `Jogo apertado (${liveDiff} pts de diferença • ${clockText || "ao vivo"}). Cenário favorável para minutos cheios dos titulares no fechamento.`;
        } else {
          scriptText = `Vantagem intermediária de ${liveDiff} pts (${clockText || "ao vivo"}). Ainda em aberto, mas vale monitorar a rotação do 4º quarto.`;
        }
      } else if (state === "post") {
        scriptText = `Partida encerrada com placar ${aScoreNum}–${hScoreNum} (total de ${liveCombined} pts${liveOuNum > 0 ? ` vs O/U ${liveOuNum}` : ""}).`;
      } else {
        if (liveSpreadNum >= 10) {
          scriptText = `Spread alto (${liveSpreadStr}). Favorito muito forte — risco de blowout no 4º quarto; prefira linhas conservadoras ou 1º tempo.`;
        } else if (liveSpreadNum >= 6.5) {
          scriptText = `Spread moderado (${liveSpreadStr}). Favoritismo claro, mas ainda com boa margem de minutos para os titulares.`;
        } else if (liveSpreadNum > 0) {
          scriptText = `Confronto equilibrado (${liveSpreadStr}). Melhor cenário para volume alto e minutos cheios das estrelas.`;
        } else {
          scriptText = `Confronto aberto sem spread extremo registrado. Bom cenário para acompanhar volume dos titulares.`;
        }
      }

      let paceText = "";
      if (liveOuNum >= 230) {
        paceText = `Total projetado alto (${liveOuStr} pts) — expectativa de ritmo acelerado, mais posses e volume favorável para PTS, AST e 3PT.`;
      } else if (liveOuNum >= 218) {
        paceText = `Total projetado equilibrado (${liveOuStr} pts) — ritmo padrão da liga, bom para linhas seguras de titulares.`;
      } else if (liveOuNum > 0) {
        paceText = `Total projetado mais baixo (${liveOuStr} pts) — tendência de jogo mais cadenciado/defensivo; cuidado com linhas esticadas de pontuação.`;
      } else {
        paceText = g.pace || "Ritmo padrão de temporada regular.";
      }
      if (state === "in" && liveOuNum > 0) {
        paceText += ` Placar combinado atual: ${liveCombined} pts.`;
      }

      const impactLines = [];
      if (awayOutCount > 0) {
        const namesOut = awayInj.filter(x => x.isOut).slice(0, 3).map(x => x.name).join(", ");
        impactLines.push(`<strong>${g.awayAbbr || g.away}:</strong> ${awayOutCount} fora (${namesOut}) — tende a concentrar mais minutos e arremessos nos titulares saudáveis.`);
      }
      if (homeOutCount > 0) {
        const namesOut = homeInj.filter(x => x.isOut).slice(0, 3).map(x => x.name).join(", ");
        impactLines.push(`<strong>${g.homeAbbr || g.home}:</strong> ${homeOutCount} fora (${namesOut}) — abre espaço extra de uso/rotação para os principais nomes ativos.`);
      }
      if (!impactLines.length) {
        impactLines.push("Nenhum desfalque confirmado (OUT) listado até o momento — rotações principais previstas sem cortes.");
      }

      const renderTeamInjBox = (teamName, teamAbbr, teamLogo, list) => `
        <div style="background:var(--surface-2); border:1px solid var(--border); border-radius:12px; padding:10px; margin-bottom:8px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:7px;">
            <div style="display:flex; align-items:center; gap:7px; min-width:0;">
              ${teamLogo ? `<img src="${teamLogo}" alt="${teamAbbr}" style="width:18px; height:18px; object-fit:contain;"  loading="lazy" decoding="async" />` : ''}
              <strong style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${teamName}</strong>
            </div>
            <span class="badge ${list.some(x => x.isOut) ? 'badge-red' : (list.length ? 'badge-amber' : 'badge-green')}">
              ${list.length ? `${list.length} no relatório` : 'Elenco completo'}
            </span>
          </div>
          ${list.length ? list.map(it => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; border-top:1px solid rgba(255,255,255,0.06);">
              <div style="min-width:0;">
                <div style="font-size:12px; font-weight:700; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  ${it.name} ${it.pos ? `<span style="color:var(--muted); font-size:10px;">${it.pos}</span>` : ''}
                </div>
                <div style="font-size:11px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${it.note}</div>
              </div>
              <span class="badge ${it.badgeCls}" style="flex-shrink:0;">${it.badgeLbl}</span>
            </div>
          `).join("") : `<div style="font-size:11px; color:var(--muted);">Sem desfalques ou dúvidas registrados em tempo real.</div>`}
        </div>
      `;

      const propsList = Array.isArray(g.props) ? g.props : [];
      const hasAnyOut = awayOutCount > 0 || homeOutCount > 0;
      const boostBoxId = "mdInjuryBoostBox";
      const boostCacheKey = `${modalKey}:${awayInj.filter(x=>x.isOut).map(x=>x.id).join(",")}|${homeInj.filter(x=>x.isOut).map(x=>x.id).join(",")}`;

      bodyEl.innerHTML = `
        <div class="card" style="margin-bottom:10px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
            <div style="font-size:12px; font-weight:800; color:var(--text);">Desfalques em Tempo Real</div>
            <span class="badge ${totalInjCount ? 'badge-amber' : 'badge-green'}">${totalInjCount ? `${totalInjCount} atleta(s)` : 'Sem baixas'}</span>
          </div>
          ${renderTeamInjBox(g.away, awayAbbrUp, awayLogo, awayInj)}
          ${renderTeamInjBox(g.home, homeAbbrUp, homeLogo, homeInj)}
        </div>

        <div class="card" style="margin-bottom:10px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
            <div style="font-size:12px; font-weight:800; color:var(--text);">Titulares Beneficiados (Desfalques)</div>
            <span class="badge ${hasAnyOut ? 'badge-green' : 'badge-muted'}">${hasAnyOut ? 'Toque p/ gráfico' : 'Elencos completos'}</span>
          </div>
          <div id="${boostBoxId}">
            ${hasAnyOut
              ? `<div style="font-size:12px; color:var(--muted); padding:6px 0;">Cruzando histórico dos titulares sem os desfalques...</div>`
              : `<div style="font-size:12px; color:var(--muted);">Sem baixas confirmadas (OUT) até o momento — rotações principais previstas sem redistribuição de uso.</div>`
            }
          </div>
        </div>

        <div class="card" style="margin-bottom:10px;">
          <div style="font-size:12px; font-weight:800; margin-bottom:8px; color:var(--text);">Análise do Confronto</div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
            ${g.b2b ? `<span class="badge badge-amber">${ICO.alert} B2B</span>` : ''}
            ${isBlowoutRisk ? `<span class="badge badge-red">${ICO.alert} Risco de Blowout</span>` : `<span class="badge badge-green">${ICO.check} Jogo Equilibrado</span>`}
            ${liveSpreadStr !== "N/D" ? `<span class="badge badge-muted">Spread: ${liveSpreadStr}</span>` : ''}
            ${liveOuStr !== "N/D" ? `<span class="badge badge-muted">O/U: ${liveOuStr}</span>` : ''}
            ${awayProb != null && homeProb != null ? `<span class="badge badge-blue">${awayAbbrUp} ${awayProb.toFixed(0)}% × ${homeProb.toFixed(0)}% ${homeAbbrUp}</span>` : ''}
          </div>
          <div style="font-size:12px; margin-bottom:8px;"><strong>Script & Minutos:</strong> <span style="color:var(--muted);">${scriptText}</span></div>
          <div style="font-size:12px; margin-bottom:8px;"><strong>Ritmo & Pontuação:</strong> <span style="color:var(--muted);">${paceText}</span></div>
          <div style="font-size:12px;"><strong>Impacto dos Desfalques:</strong><div style="color:var(--muted); margin-top:4px; display:flex; flex-direction:column; gap:4px;">${impactLines.map(x => `<div>• ${x}</div>`).join("")}</div></div>
        </div>

        ${propsList.length ? `
          <div class="card" style="margin-bottom:0;">
            <div style="font-size:12px; font-weight:800; margin-bottom:8px; color:var(--text);">Linhas Safe do Confronto</div>
            ${propsList.map((pr, idx) => `
              <div class="prop-row">
                <div>
                  <div class="prop-main">${pr.player} — ${pr.market}</div>
                  <div class="prop-sub">${pr.note} • Odd ~${(pr.odd || 1.2).toFixed(2)}</div>
                </div>
                <button type="button" class="btn-sm" data-md-addprop="${idx}">+ Bilhete</button>
              </div>
            `).join("")}
          </div>
        ` : ''}
      `;
      if (hasAnyOut) {
        hydrateMatchInjuryBeneficiaries(
          boostBoxId,
          boostCacheKey,
          { name: g.away, abbr: awayAbbrUp, id: awayIdStr, logo: awayLogo, inj: awayInj },
          { name: g.home, abbr: homeAbbrUp, id: homeIdStr, logo: homeLogo, inj: homeInj },
          sum
        );
      }
      bodyEl.querySelectorAll("button[data-md-addprop]").forEach(btn => {
        btn.onclick = () => {
          const prop = propsList[Number(btn.dataset.mdAddprop)];
          if (prop) addToSlip({
            ...prop,
            matchup: {
              awayAbbr: g.awayAbbr || (findTeamInText(g.away)?.abbr || ""),
              homeAbbr: g.homeAbbr || (findTeamInText(g.home)?.abbr || ""),
              awayName: g.away,
              homeName: g.home
            }
          });
        };
      });
      return;
    }

    // Subtab "info" (Resumo do Jogo: Timeline de Pontos em Tempo Real estilo SofaScore + Contexto)
    const cAwayInfo = sumAway || headerComp?.competitors?.find(c => c.homeAway === "away");
    const cHomeInfo = sumHome || headerComp?.competitors?.find(c => c.homeAway === "home");
    const awayIdInfo = String(cAwayInfo?.team?.id || "");
    const homeIdInfo = String(cHomeInfo?.team?.id || "");
    const awayAbbrInfo = String(g.awayAbbr || cAwayInfo?.team?.abbreviation || "").toLowerCase();
    const homeAbbrInfo = String(g.homeAbbr || cHomeInfo?.team?.abbreviation || "").toLowerCase();

    // Build athlete ID -> short name & team side maps from boxscore so every scoring play shows the exact player on the exact team side
    const athShortMap = {};
    const athSideMap = {};
    (sum.boxscore?.players || []).forEach(tb => {
      const tbId = String(tb.team?.id || "");
      const tbAbbr = String(tb.team?.abbreviation || "").toLowerCase();
      const tbSide = ((tbId && awayIdInfo && tbId === awayIdInfo) || (tbAbbr && awayAbbrInfo && tbAbbr === awayAbbrInfo))
        ? "away"
        : (((tbId && homeIdInfo && tbId === homeIdInfo) || (tbAbbr && homeAbbrInfo && tbAbbr === homeAbbrInfo)) ? "home" : "");
      (tb.statistics?.[0]?.athletes || []).forEach(r => {
        const a = r.athlete || {};
        if (a.id) {
          const idStr = String(a.id);
          const full = a.displayName || a.shortName || "";
          const parts = full.trim().split(/\s+/);
          athShortMap[idStr] = a.shortName || (parts.length > 1 ? `${parts[0][0]}. ${parts.slice(1).join(" ")}` : full);
          if (tbSide) athSideMap[idStr] = tbSide;
        }
      });
    });

    const rawPlays = Array.isArray(sum.plays) && sum.plays.length
      ? sum.plays
      : (Array.isArray(sum.scoringPlays) ? sum.scoringPlays : []);

    const scoringEvents = [];
    let runA = 0;
    let runH = 0;
    rawPlays.forEach(pl => {
      // Strictly skip explicit non-scoring plays (missed shots, fouls, rebounds, timeouts)
      if (pl?.scoringPlay === false) return;

      const pNum = Number(pl?.period?.number || 0);
      const clockDisp = pl?.clock?.displayValue || "";
      const pid = String(pl?.team?.id || "");
      const pAbbr = String(pl?.team?.abbreviation || "").toLowerCase();
      const shooterId = String(pl?.participants?.[0]?.athlete?.id || "");

      let teamSide = "";
      if ((pid && awayIdInfo && pid === awayIdInfo) || (pAbbr && awayAbbrInfo && pAbbr === awayAbbrInfo)) teamSide = "away";
      else if ((pid && homeIdInfo && pid === homeIdInfo) || (pAbbr && homeAbbrInfo && pAbbr === homeAbbrInfo)) teamSide = "home";
      else if (shooterId && athSideMap[shooterId]) teamSide = athSideMap[shooterId];

      const hasCumA = pl?.awayScore !== undefined && pl?.awayScore !== null && !Number.isNaN(Number(pl.awayScore));
      const hasCumH = pl?.homeScore !== undefined && pl?.homeScore !== null && !Number.isNaN(Number(pl.homeScore));

      let side = teamSide;
      let ptsVal = Number(pl?.scoreValue || 0);

      if (hasCumA && hasCumH) {
        const cA = Number(pl.awayScore);
        const cH = Number(pl.homeScore);
        const dA = cA - runA;
        const dH = cH - runH;

        // If neither team's score actually increased, skip this play!
        if (dA <= 0 && dH <= 0) return;

        if (dA > 0 && dH <= 0) {
          side = "away";
          ptsVal = (ptsVal >= 1 && ptsVal <= 3) ? ptsVal : dA;
        } else if (dH > 0 && dA <= 0) {
          side = "home";
          ptsVal = (ptsVal >= 1 && ptsVal <= 3) ? ptsVal : dH;
        } else {
          // Both increased (rare): prefer shooter/team side
          side = teamSide || (dH >= dA ? "home" : "away");
          ptsVal = side === "away" ? dA : dH;
        }

        if (cA >= runA) runA = cA;
        if (cH >= runH) runH = cH;
      } else {
        if (!pl?.scoringPlay || ptsVal <= 0 || !side) return;
        if (side === "away") runA += ptsVal;
        else runH += ptsVal;
      }

      if (ptsVal >= 1 && ptsVal <= 3 && (side === "away" || side === "home")) {
        let shooterName = (shooterId && athShortMap[shooterId]) || pl?.participants?.[0]?.athlete?.shortName || pl?.participants?.[0]?.athlete?.displayName || "";
        if (!shooterName && pl?.text) {
          const m = String(pl.text).match(/^([A-ZÀ-ÿ][a-zà-ÿ'.-]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ'.-]+){1,2})\s+(?:makes|hits|scores)/i);
          if (m) {
            const p = m[1].trim().split(/\s+/);
            shooterName = p.length > 1 ? `${p[0][0]}. ${p.slice(1).join(" ")}` : m[1];
          }
        }
        scoringEvents.push({
          period: pNum || 1,
          clock: clockDisp,
          side,
          pts: ptsVal,
          scoreStr: `${runA} - ${runH}`,
          player: shooterName || (side === "away" ? (g.awayAbbr || "Visitante") : (g.homeAbbr || "Casa"))
        });
      }
    });

    let timelineHtml = "";
    if (scoringEvents.length > 0) {
      const awayDispAbbr = (g.awayAbbr || cAwayInfo?.team?.abbreviation || "VISITANTE").toUpperCase();
      const homeDispAbbr = (g.homeAbbr || cHomeInfo?.team?.abbreviation || "CASA").toUpperCase();
      const awayDispLogo = g.awayLogo || getTeamLogoUrl(awayDispAbbr);
      const homeDispLogo = g.homeLogo || getTeamLogoUrl(homeDispAbbr);
      const sidesHeaderHtml = `
        <div class="md-pbp-sides-bar">
          <span class="md-pbp-side-tag">
            <span class="md-pbp-side-role">Visitante</span>
            ${awayDispLogo ? `<img src="${awayDispLogo}" alt=""  loading="lazy" decoding="async" />` : ''}
            <strong>${awayDispAbbr}</strong>
          </span>
          <span class="md-pbp-side-tag">
            <strong>${homeDispAbbr}</strong>
            ${homeDispLogo ? `<img src="${homeDispLogo}" alt=""  loading="lazy" decoding="async" />` : ''}
            <span class="md-pbp-side-role">Casa</span>
          </span>
        </div>
      `;
      // Group by period and show latest quarters & latest plays on top
      const periods = [...new Set(scoringEvents.map(e => e.period))].sort((a, b) => b - a);
      timelineHtml = `<div class="md-pbp-card">${sidesHeaderHtml}` + periods.map(pNum => {
        const pEvents = scoringEvents.filter(e => e.period === pNum).reverse();
        const qEndScore = pEvents[0]?.scoreStr || `${awayPts} - ${homePts}`;
        const qTitle = pNum <= 4 ? `${pNum}º quarto` : `OT${pNum - 4}`;
        const rowsHtml = pEvents.map(ev => {
          const badgeCls = ev.pts >= 3 ? "md-pbp-pts pts-3" : "md-pbp-pts";
          if (ev.side === "away") {
            return `
              <div class="md-pbp-row is-away">
                <span class="md-pbp-clock">${ev.clock}</span>
                <span class="${badgeCls}">${ev.pts}</span>
                <span class="md-pbp-score">${ev.scoreStr}</span>
                <span class="md-pbp-player">${ev.player}</span>
              </div>
            `;
          } else {
            return `
              <div class="md-pbp-row is-home">
                <span class="md-pbp-player">${ev.player}</span>
                <span class="md-pbp-score">${ev.scoreStr}</span>
                <span class="${badgeCls}">${ev.pts}</span>
                <span class="md-pbp-clock">${ev.clock}</span>
              </div>
            `;
          }
        }).join("");
        return `
          <div class="md-pbp-qhead">${qTitle} &nbsp;•&nbsp; ${qEndScore}</div>
          ${rowsHtml}
        `;
      }).join("") + `</div>`;
    } else if (state !== "pre") {
      timelineHtml = `
        <div class="card" style="margin-bottom:10px; font-size:12px; color:var(--muted);">
          Aguardando lances de pontuação em tempo real...
        </div>
      `;
    }

    const toLogCardHtml = state !== "pre" ? __buildTimeoutLogCardHtml(mdTimeoutState) : "";
    bodyEl.innerHTML = `
      ${toLogCardHtml}
      ${timelineHtml}
      <div class="card" style="margin-bottom:0;">
        <div style="font-size:12px; margin-bottom:8px;"><strong>Situação:</strong> <span style="color:var(--muted);">${clockText || badgeLabel}</span></div>
        <div style="font-size:12px; margin-bottom:8px;"><strong>Ritmo & Leitura:</strong> <span style="color:var(--muted);">${g.pace || "-"}</span></div>
        <div style="font-size:12px; margin-bottom:8px;"><strong>Desfalques:</strong> <span style="color:var(--muted);">${g.injuries || "-"}</span></div>
        <div style="font-size:12px;"><strong>Observação de Placar:</strong> <span style="color:var(--muted);">${g.blowoutNote || "-"}</span></div>
      </div>
    `;
  }

  async function openMatchDetailModal(gameObj, silent = false) {
    if (!gameObj) return;
    const modal = $("matchDetailModal");
    const wasAlreadyOpen = Boolean(
      modal &&
      modal.classList.contains("open") &&
      activeMatchGame &&
      String(activeMatchGame.eventId || activeMatchGame.id) === String(gameObj.eventId || gameObj.id)
    );
    activeMatchGame = gameObj;
    if (!wasAlreadyOpen) {
      activeMatchSummary = null;
      activeMatchSubtab = "boxscore";
      activeMatchTeamSide = "away";
      modalPlayerChartState = null;
      document.querySelectorAll("#mdSubtabs .md-subtab-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.mdtab === "boxscore");
      });
    }

    if (modal && !modal.classList.contains("open")) {
      modal.classList.add("open");
      lockBodyScrollForModal();
      __ssFocusModal(modal, "#btnCloseMatchModal");
    }
    if ($("mdSyncHint")) {
      $("mdSyncHint").textContent = wasAlreadyOpen ? "Atualizando..." : "Carregando...";
    }
    if (!wasAlreadyOpen) {
      renderMatchModalContent();
    }

    if (!gameObj.eventId) {
      if ($("mdSyncHint")) $("mdSyncHint").textContent = "Grade local";
      return;
    }

    try {
      activeMatchSummary = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${gameObj.eventId}`);
      const nowStr = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", second: "2-digit" });
      if ($("mdSyncHint")) $("mdSyncHint").textContent = `LIVE • ${nowStr}`;
      renderMatchModalContent();
      if (!silent && !wasAlreadyOpen) showToast("Estatísticas do jogo atualizadas!");
    } catch (_) {
      if ($("mdSyncHint")) $("mdSyncHint").textContent = "Sem atualização extra";
    }
  }

  function handleMatchSubtabSelect(btn) {
    if (!btn) return;
    const order = ["realtime", "boxscore", "linescore", "info", "analysis"];
    const prevTab = activeMatchSubtab;
    const nextTab = btn.dataset.mdtab || "boxscore";
    if (typeof __rtStopTimer === "function") __rtStopTimer();
    modalPlayerChartState = null;
    activeMatchSubtab = nextTab;
    document.querySelectorAll("#mdSubtabs button[data-mdtab]").forEach(x => {
      x.classList.toggle("active", x.dataset.mdtab === activeMatchSubtab);
    });
    const bodyEl = $("mdBodyContent");
    if (bodyEl) bodyEl.scrollTop = 0;
    renderMatchModalContent();
    if (bodyEl && prevTab !== nextTab && typeof __ssAnimatePanelEnter === "function") {
      const pi = order.indexOf(prevTab);
      const ni = order.indexOf(nextTab);
      const dir = (pi !== -1 && ni !== -1) ? (ni > pi ? "right" : "left") : "fade";
      __ssAnimatePanelEnter(bodyEl, dir);
    }
  }

  document.addEventListener("click", async (e) => {
    const closeBtn = e.target.closest("#btnCloseMatchModal");
    if (closeBtn) {
      e.preventDefault();
      closeMatchModal();
      return;
    }
    const refreshBtn = e.target.closest("#btnRefreshMatchModal");
    if (refreshBtn) {
      e.preventDefault();
      if (activeMatchGame) {
        refreshBtn.classList.remove("is-synced-ok");
        refreshBtn.classList.add("is-syncing");
        await openMatchDetailModal(activeMatchGame, true);
        refreshBtn.classList.remove("is-syncing");
        refreshBtn.classList.add("is-synced-ok");
        setTimeout(() => refreshBtn.classList.remove("is-synced-ok"), 1200);
      }
      return;
    }
    const shareScoreBtn = e.target.closest("#btnShareMatchScore");
    if (shareScoreBtn) {
      e.preventDefault();
      if (activeMatchGame) {
        const sum = activeMatchSummary || {};
        const hc = sum.header?.competitions?.[0];
        const sc = hc?.competitors || [];
        const sA = sc.find(c => c.homeAway === "away");
        const sH = sc.find(c => c.homeAway === "home");
        const aP = sA?.score ?? "-";
        const hP = sH?.score ?? "-";
        const st = hc?.status?.type?.state || activeMatchGame.gameState || "pre";
        const clk = __formatBroadcastClock(hc?.status?.type?.shortDetail || activeMatchGame.clockLabel, st, null, activeMatchGame.timeBRT || "");
        const txt = `${activeMatchGame.away} ${aP} - ${hP} ${activeMatchGame.home} (${clk}) • SafeStats`;
        try {
          if (navigator.share) {
            await navigator.share({ title: "SafeStats • Placar NBA", text: txt });
          } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(txt);
            showToast("Placar copiado!");
          } else {
            showToast(txt);
          }
        } catch (err) {
          if (err && err.name !== "AbortError") showToast("Placar copiado!");
        }
      }
      return;
    }
    const mdTeamJumpBtn = e.target.closest("#mdHeroBox [data-md-team]");
    if (mdTeamJumpBtn) {
      e.preventDefault();
      const teamAbbr = mdTeamJumpBtn.dataset.mdTeam || "";
      const teamName = mdTeamJumpBtn.dataset.mdTeamName || "";
      const tm = getTeamByAbbr(teamAbbr) || findTeamInText(teamName) || findTeamInText(teamAbbr);
      if (!tm) return;
      closeMatchModal();
      const teamsNavBtn = document.querySelector('.nav-btn[data-tab="tab-teams"]');
      if (teamsNavBtn) teamsNavBtn.click();
      setTimeout(() => {
        if (typeof __openTeamDetail === "function") __openTeamDetail(tm, false);
      }, 80);
      return;
    }
    const dotsBtn = e.target.closest(".md-lux-dots-btn[data-to-toast]");
    if (dotsBtn) {
      e.preventDefault();
      showToast(dotsBtn.dataset.toToast);
      return;
    }
    const subBtn = e.target.closest("#mdSubtabs button[data-mdtab]");
    if (subBtn) {
      e.preventDefault();
      handleMatchSubtabSelect(subBtn);
      return;
    }
    const backdrop = $("matchDetailModal");
    if (backdrop && e.target === backdrop) {
      closeMatchModal();
    }
  });

  // ===== GESTOS MOBILE (SWIPE, PULL-TO-REFRESH, VOLTAR AO TOPO) =====
  (function initMobileGestures() {
    // 1) Botão flutuante Voltar ao Topo
    const scrollBtn = $("btnScrollTop");
    if (scrollBtn) {
      window.addEventListener("scroll", () => {
        const show = (window.scrollY || window.pageYOffset || 0) > 420 && !document.body.classList.contains("modal-scroll-locked");
        scrollBtn.classList.toggle("show", show);
      }, { passive: true });
      scrollBtn.onclick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    // 2) Swipe lateral na aba Jogos para trocar de dia (Dia ant. / Próx. dia)
    const gamesListEl = $("gamesList");
    if (gamesListEl) {
      let gTouchX = 0, gTouchY = 0, gTracking = false;
      gamesListEl.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        if (e.target.closest(".md-day-pills-scroll")) return;
        gTouchX = e.touches[0].clientX;
        gTouchY = e.touches[0].clientY;
        gTracking = true;
      }, { passive: true });
      gamesListEl.addEventListener("touchend", (e) => {
        if (!gTracking || !e.changedTouches.length) return;
        gTracking = false;
        const dx = e.changedTouches[0].clientX - gTouchX;
        const dy = e.changedTouches[0].clientY - gTouchY;
        if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.65) {
          if (dx < 0 && $("btnMonthNextDay") && !$("btnMonthNextDay").disabled) {
            $("btnMonthNextDay").click();
          } else if (dx > 0 && $("btnMonthPrevDay") && !$("btnMonthPrevDay").disabled) {
            $("btnMonthPrevDay").click();
          }
        }
      }, { passive: true });
    }

    // 3) Swipe da borda esquerda para fechar o modal da partida
    const modalEl = $("matchDetailModal");
    if (modalEl) {
      let mTouchX = 0, mTouchY = 0, mEdge = false;
      modalEl.addEventListener("touchstart", (e) => {
        if (e.touches.length !== 1) return;
        mTouchX = e.touches[0].clientX;
        mTouchY = e.touches[0].clientY;
        mEdge = mTouchX <= 44;
      }, { passive: true });
      modalEl.addEventListener("touchend", (e) => {
        if (!mEdge || !e.changedTouches.length) return;
        mEdge = false;
        const dx = e.changedTouches[0].clientX - mTouchX;
        const dy = e.changedTouches[0].clientY - mTouchY;
        if (dx > 75 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          closeMatchModal();
        }
      }, { passive: true });
    }

    // [4] Pull-to-Refresh circular vetorial (V45: iOS Safari/PWA confiável + sync por aba)
    const ptrEl = $("ptrIndicator");
    if (ptrEl) {
      const ptrRefreshSvg = `<span class="ss-ptr-svg ss-ptr-ball-wrap" aria-hidden="true">${ICO.ball}</span>`;
      const isPtrAllowed = () => Boolean(
        (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator?.standalone === true ||
        (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
        ("ontouchstart" in window && window.innerWidth <= 1024)
      );
      const isInsideScrolledArea = (target) => {
        let cur = target;
        while (cur && cur !== document.body && cur !== document.documentElement) {
          if (cur.scrollTop > 2 && cur.scrollHeight > cur.clientHeight + 4) return true;
          cur = cur.parentElement;
        }
        return false;
      };
      const ptrCheckSvg = '<svg class="ss-ptr-svg" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
      const PTR_THRESHOLD = 42;
      let ptrStartX = 0, ptrStartY = 0, ptrPull = 0;
      let ptrActive = false, ptrPullingDown = false, ptrRefreshing = false, ptrWasReady = false;

      const getScrollTop = () => {
        return Math.max(
          window.scrollY || 0,
          window.pageYOffset || 0,
          document.documentElement?.scrollTop || 0,
          document.body?.scrollTop || 0
        );
      };

      const hasBlockingOverlay = () => {
        if (document.body.classList.contains("modal-scroll-locked")) return true;
        return Boolean(
          $("matchDetailModal")?.classList.contains("open") ||
          $("livePlayerSheetModal")?.classList.contains("open") ||
          $("trendsFilterModal")?.classList.contains("open") ||
          $("shareCardModal")?.classList.contains("open") ||
          $("newsReaderModal")?.classList.contains("open") ||
          $("globalSearchModal")?.classList.contains("open")
        );
      };

      const resetPtr = () => {
        ptrEl.classList.remove("visible", "is-dragging", "is-ready", "is-refreshing", "is-done");
        ptrEl.style.transform = "translate3d(-50%, -64px, 0) scale(0.82)";
        ptrEl.innerHTML = ptrRefreshSvg;
      };

      const runSmartPullSync = async () => {
        const tasks = [];
        if (typeof syncEspnGames === "function") tasks.push(syncEspnGames(true));
        if (typeof updateLiveBoxScores === "function" && ((Array.isArray(savedTickets) && savedTickets.length > 0) || $("tab-tickets")?.classList.contains("active"))) {
          tasks.push(updateLiveBoxScores(true));
        }

        if ($("tab-games")?.classList.contains("active")) {
          if ($("gmSubNews")?.classList.contains("active") && typeof __loadNewsFeed === "function") {
            tasks.push(__loadNewsFeed(true));
          } else if (typeof selectedMonthDayIso !== "undefined" && selectedMonthDayIso && typeof __fetchSingleDayScoreboard === "function") {
            tasks.push(__fetchSingleDayScoreboard(selectedMonthDayIso));
          }
        } else if ($("tab-trends")?.classList.contains("active")) {
          if (typeof syncTrendsFromEspn === "function") tasks.push(syncTrendsFromEspn(true));
        } else if ($("tab-player")?.classList.contains("active")) {
          if (currentPlayer && $("playerDetailsView")?.style.display !== "none" && typeof fetchLivePlayerGamelog === "function") {
            tasks.push(fetchLivePlayerGamelog(currentPlayer));
          }
        } else if ($("tab-teams")?.classList.contains("active")) {
          if (typeof __tmSelectedTeam !== "undefined" && __tmSelectedTeam && typeof __loadTeamData === "function") {
            tasks.push(__loadTeamData(__tmSelectedTeam, true));
          }
        }

        await Promise.allSettled(tasks);
        if (typeof renderGames === "function" && $("tab-games")?.classList.contains("active")) renderGames();
        if (typeof renderSavedTickets === "function") renderSavedTickets();
        if (typeof renderTrends === "function" && $("tab-trends")?.classList.contains("active")) renderTrends(true);
      };

      const finishPullGesture = async () => {
        if (!ptrActive) return;
        const shouldRefresh = ptrPullingDown && ptrPull >= PTR_THRESHOLD && !ptrRefreshing;
        ptrActive = false;
        ptrPullingDown = false;
        ptrEl.classList.remove("is-dragging");

        if (shouldRefresh) {
          ptrRefreshing = true;
          ptrEl.classList.remove("is-ready");
          ptrEl.classList.add("visible", "is-refreshing");
          ptrEl.style.transform = "translate3d(-50%, 16px, 0) scale(1)";
          const svgEl = ptrEl.querySelector(".ss-ptr-svg");
          if (svgEl) svgEl.style.transform = "";
          try {
            await runSmartPullSync();
          } catch (_) {}
          ptrEl.classList.remove("is-refreshing");
          ptrEl.classList.add("is-done");
          ptrEl.innerHTML = ptrCheckSvg;
          if (typeof __tapHaptic === "function") __tapHaptic(7);
          if (typeof showToast === "function") showToast("Atualizado!");
          setTimeout(() => {
            resetPtr();
            ptrRefreshing = false;
          }, 720);
        } else {
          resetPtr();
        }
      };

      document.addEventListener("touchstart", (e) => {
        if (!isPtrAllowed() || ptrRefreshing || hasBlockingOverlay() || e.touches.length !== 1) return;
        if (e.target && (e.target.closest("input, textarea, select") || isInsideScrolledArea(e.target))) return;
        if (getScrollTop() <= 4) {
          ptrStartX = e.touches[0].clientX;
          ptrStartY = e.touches[0].clientY;
          ptrPull = 0;
          ptrActive = true;
          ptrPullingDown = false;
          ptrWasReady = false;
          ptrEl.innerHTML = ptrRefreshSvg;
        }
      }, { passive: true });

      document.addEventListener("touchmove", (e) => {
        if (!ptrActive || ptrRefreshing || !e.touches.length) return;
        if (getScrollTop() > 4) {
          ptrActive = false;
          ptrPullingDown = false;
          resetPtr();
          return;
        }
        const dx = e.touches[0].clientX - ptrStartX;
        const dy = e.touches[0].clientY - ptrStartY;

        if (!ptrPullingDown) {
          // Se o usuário puxou para cima ou para o lado, libera rolagem normal imediatamente
          if (dy < -4 || Math.abs(dx) > Math.abs(dy) * 1.15) {
            ptrActive = false;
            resetPtr();
            return;
          }
          if (dy > 10) {
            ptrPullingDown = true;
          } else {
            return;
          }
        }

        if (dy <= 0) {
          ptrPull = 0;
          resetPtr();
          return;
        }

        // Impede o elástico nativo do iOS de cancelar o gesto enquanto puxa para baixo no topo
        if (e.cancelable) e.preventDefault();

                const rawDy = Math.max(0, dy - 10);
        // Curva elástica (rubber-band) estilo iOS nativo
        ptrPull = 96 * (1 - Math.exp(-rawDy / 140));
        const isReady = ptrPull >= PTR_THRESHOLD;
        if (isReady && !ptrWasReady) {
          ptrWasReady = true;
          if (typeof __tapHaptic === "function") __tapHaptic(8);
        } else if (!isReady && ptrWasReady) {
          ptrWasReady = false;
        }

        const yPos = (ptrPull - 10).toFixed(1);
        const deg = (ptrPull * 3.8).toFixed(1);
        const sc = (isReady ? 1.04 : Math.min(1, 0.84 + (ptrPull / PTR_THRESHOLD) * 0.16)).toFixed(3);
        const applyPtrFrame = () => {
          ptrEl.classList.add("visible", "is-dragging");
          ptrEl.classList.toggle("is-ready", isReady);
          ptrEl.style.transform = `translate3d(-50%, ${yPos}px, 0) scale3d(${sc}, ${sc}, 1)`;
          const svgEl = ptrEl.querySelector(".ss-ptr-svg");
          if (svgEl) svgEl.style.transform = `rotate(${deg}deg)`;
        };
        if (typeof requestAnimationFrame === "function") requestAnimationFrame(applyPtrFrame);
        else applyPtrFrame();
      }, { passive: false });

      document.addEventListener("touchend", finishPullGesture, { passive: true });
      document.addEventListener("touchcancel", finishPullGesture, { passive: true });
    }
  })();

// ===== INIT =====
  if ($("playerDetailsView")) $("playerDetailsView").style.display = "none";
  renderRecentPlayersChips();
  suggestSafeLine();
  renderGames();
  renderBestPicks();
  renderSlip();
  renderSavedTickets();
  let autoLiveTimer = null;
  let syncInFlight = false;
  let __lastAutoSyncTs = Date.now();

  async function runAutoLiveSync(isBackground = false) {
    if (syncInFlight) return;
    if (isBackground && (Date.now() - __lastAutoSyncTs) < 9000) return;
    syncInFlight = true;
    __lastAutoSyncTs = Date.now();
    try {
      const modalOpen = !document.hidden && activeMatchGame && $("matchDetailModal")?.classList.contains("open");
      const needTicketsLive = (Array.isArray(savedTickets) && savedTickets.length > 0) || Boolean($("tab-tickets")?.classList.contains("active"));
      const tasks = [syncEspnGames(true)];
      if (needTicketsLive) {
        tasks.push(updateLiveBoxScores(true));
      }
      if (modalOpen) {
        const freshGame = (gamesData || []).find(x => String(x.eventId || x.id) === String(activeMatchGame.eventId || activeMatchGame.id)) || activeMatchGame;
        tasks.push(openMatchDetailModal(freshGame, true));
      }
      await Promise.allSettled(tasks);
      if (!isBackground) {
        const nowStr = new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", second: "2-digit" });
        if ($("syncStatusTxt")) $("syncStatusTxt").textContent = `LIVE • ${nowStr}`;
      }
    } catch (_) {
    } finally {
      syncInFlight = false;
    }
  }

  function startAutoLiveLoop() {
    if (autoLiveTimer) clearInterval(autoLiveTimer);
    if (document.hidden) return;
    const hasLiveNow = (gamesData || []).some(g => g.gameState === 'in');
    const delay = hasLiveNow ? 15000 : 45000;
    autoLiveTimer = setInterval(() => {
      if (!document.hidden) runAutoLiveSync(true);
    }, delay);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.body) document.body.classList.toggle("ss-tab-hidden", Boolean(document.hidden));
    startAutoLiveLoop();
    if (!document.hidden && (Date.now() - __lastAutoSyncTs) > 15000) {
      runAutoLiveSync(false);
    }
  });

  window.addEventListener("focus", () => {
    if ((Date.now() - __lastAutoSyncTs) > 20000) {
      runAutoLiveSync(false);
    }
  });

  window.addEventListener("pageshow", () => {
    if ((Date.now() - __lastAutoSyncTs) > 20000) {
      runAutoLiveSync(false);
    }
  });

  (async () => {
    loadOfficialTrackingJson();
    // [1] Carrega schedule.json pré-gerado + jogos ao vivo em paralelo.
    // trends.json (~1,6 MB) fica para quando a aba Tendências (ou Jogador) for aberta.
    const [schedOk] = await Promise.all([
      loadPreloadedScheduleJson(),
      syncEspnGames(true)
    ]);
    __lastAutoSyncTs = Date.now();
    startAutoLiveLoop();

    // [2] Só baixa os 7 meses direto no navegador se schedule.json ainda não existir
    if (!schedOk && typeof syncMonthEspnGames === "function") {
      syncMonthEspnGames(false);
    }

    // [3] Só busca boxscores ao vivo se houver bilhetes salvos
    if (Array.isArray(savedTickets) && savedTickets.length > 0) {
      updateLiveBoxScores(true);
    }
  })();

  // ===== ABA ANALISAR (PRINT + IA GEMINI / MOTOR LOCAL + LESÕES EM TEMPO REAL) =====
  let __anMode = localStorage.getItem("ss_an_mode") || "ai";
  let __anFormat = localStorage.getItem("ss_an_format") || "auto";
  let __anImageBase64 = "";
  let __anImageMime = "image/png";
  let __anImageDataUrl = "";
  let __anImageFile = null;
  let __anParsedLegs = [];
  let __anInjuriesMap = null;
  let __anInjuriesFetchedAt = 0;

  const AN_STAT_OPTS = [
    ["pts", "Pontos"],
    ["reb", "Rebotes"],
    ["ast", "Assistências"],
    ["pra", "Pts+Reb+Ast"],
    ["pr", "Pts+Reb"],
    ["pa", "Pts+Ast"],
    ["ra", "Reb+Ast"],
    ["three", "Cestas de 3"],
    ["dd", "Duplo-Duplo"],
    ["stl", "Roubos"],
    ["blk", "Tocos"]
  ];

  async function __loadLiveInjuriesMap(force) {
    const now = Date.now();
    if (!force && __anInjuriesMap && (now - __anInjuriesFetchedAt) < 180000) {
      return __anInjuriesMap;
    }
    const map = {};
    try {
      const data = await fetchFreshJson("https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries");
      const teams = Array.isArray(data?.injuries) ? data.injuries : [];
      for (const t of teams) {
        const teamName = String(t?.displayName || "");
        const list = Array.isArray(t?.injuries) ? t.injuries : [];
        for (const item of list) {
          const athName = item?.athlete?.displayName || item?.athlete?.fullName || "";
          const key = normName(athName);
          if (!key) continue;
          const stRaw = String(item?.status || item?.type?.description || "").trim();
          map[key] = {
            status: stRaw || "Questionable",
            detail: String(item?.shortComment || item?.longComment || "").trim(),
            team: teamName
          };
        }
      }
      __anInjuriesMap = map;
      __anInjuriesFetchedAt = now;
      const badge = $("anInjStatusBadge");
      if (badge) badge.textContent = "Lesões: " + Object.keys(map).length + " ativos";
    } catch (_) {
      if (!__anInjuriesMap) __anInjuriesMap = {};
    }
    return __anInjuriesMap;
  }

  function __getInjuryBadgeInfo(playerName) {
    const key = normName(__cleanAnalyzePlayerName(playerName) || playerName);
    const info = __anInjuriesMap ? __anInjuriesMap[key] : null;
    if (!info) {
      return { label: "Disponível", cls: "an-status-ok", detail: "Sem registro no relatório de lesões", severity: 0 };
    }
    const stUp = String(info.status || "").toUpperCase();
    if (stUp.includes("OUT") || stUp.includes("SUSP")) {
      return { label: "FORA (" + info.status + ")", cls: "an-status-out", detail: info.detail || "Jogador listado como fora", severity: 2 };
    }
    return { label: "DÚVIDA (" + info.status + ")", cls: "an-status-warn", detail: info.detail || "Acompanhar status antes do jogo", severity: 1 };
  }

  function __mapMarketTextToStatKey(txt) {
    const s = String(txt || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (/pts\s*\+\s*reb\s*\+\s*ast|pontos\s*\+\s*rebotes\s*\+\s*assist|pra\b/.test(s)) return "pra";
    if (/pts\s*\+\s*reb|pontos\s*\+\s*rebotes|pr\b/.test(s)) return "pr";
    if (/pts\s*\+\s*ast|pontos\s*\+\s*assist|pa\b/.test(s)) return "pa";
    if (/reb\s*\+\s*ast|rebotes\s*\+\s*assist|ra\b/.test(s)) return "ra";
    if (/duplo[\s-]*duplo|double[\s-]*double|\bduplo\b|\bdd\b/.test(s)) return "dd";
    if (/3\s*p|bola.*3|cesta.*3|tripl|3pt|3\s*pontos/.test(s)) return "three";
    if (/rebot|reb\b/.test(s)) return "reb";
    if (/assist|ast\b/.test(s)) return "ast";
    if (/roubo|steal|stl\b/.test(s)) return "stl";
    if (/toco|block|blk\b/.test(s)) return "blk";
    return "pts";
  }

  function __cleanAnalyzePlayerName(raw) {
    let s = String(raw || "").trim();
    // Remove leading OCR artifact before a capitalized/long player name (e.g. "O Tre Jones" -> "Tre Jones", "| Jalen Smith" -> "Jalen Smith")
    s = s.replace(/^[O0oIl|•\-–—*]+\s+(?=[A-Za-zÀ-ÿ]{2,})/u, "");
    // Remove trailing team tag like "(CHI)" or "(MIA)"
    s = s.replace(/\s*\([A-Za-z]{2,4}\)\s*$/g, "");
    return s.replace(/\s+/g, " ").trim();
  }

  function __buildNameVariantsForAnalyze(rawName) {
    const base = __cleanAnalyzePlayerName(rawName) || String(rawName || "").trim();
    const variants = new Set([base]);
    if (/^joshua\s+/i.test(base)) variants.add(base.replace(/^joshua\s+/i, "Josh "));
    if (/^josh\s+/i.test(base)) variants.add(base.replace(/^josh\s+/i, "Joshua "));
    // Handle initials like "AJ Dybantsa" <-> "A.J. Dybantsa"
    const mInit = base.match(/^([A-Z])([A-Z])\s+(.+)$/);
    if (mInit) variants.add(`${mInit[1]}.${mInit[2]}. ${mInit[3]}`);
    const mDot = base.match(/^([A-Z])\.([A-Z])\.\s+(.+)$/i);
    if (mDot) variants.add(`${mDot[1].toUpperCase()}${mDot[2].toUpperCase()} ${mDot[3]}`);
    return Array.from(variants).filter(Boolean);
  }

  function __extractEspnPlayerFromSearchPayload(res, targetName) {
    const candidates = [];
    const nTarget = normName(targetName || "");
    const cTarget = nTarget.replace(/\s+/g, "");

    const pushCand = (id, name, team, isNba) => {
      const cleanId = String(id || "").replace(/\D+/g, "");
      if (!cleanId) return;
      candidates.push({
        id: cleanId,
        name: String(name || targetName || "").trim(),
        team: String(team || "").trim(),
        isNba: Boolean(isNba)
      });
    };

    // Format A: apis/common/v3/search -> { items: [...] }
    if (Array.isArray(res?.items)) {
      for (const it of res.items) {
        if (!it || !it.id) continue;
        const leagueTxt = `${it.league || ""} ${it.sport || ""} ${it.subtitle || ""} ${it.description || ""}`.toLowerCase();
        const isNba = /nba|basketball/.test(leagueTxt) || !leagueTxt.trim();
        pushCand(it.id, it.displayName || it.name, it.teamRelationships?.[0]?.core?.abbreviation || "", isNba);
      }
    }

    // Format B: apis/search/v2 -> { results: [ { type: "player", contents: [...] } ] }
    if (Array.isArray(res?.results)) {
      for (const grp of res.results) {
        const gType = String(grp?.type || "").toLowerCase();
        if (gType && gType !== "player" && gType !== "athlete") continue;
        const contents = Array.isArray(grp?.contents) ? grp.contents : [];
        for (const c of contents) {
          if (!c) continue;
          const uidStr = String(c.uid || "");
          const webLink = String(c.link?.web || c.link?.mobile || "");
          const idFromUid = (uidStr.match(/a:(\d+)/i) || [])[1] || "";
          const idFromLink = (webLink.match(/\/id\/(\d+)/i) || [])[1] || "";
          const cid = idFromUid || idFromLink || c.id || "";
          const metaTxt = `${c.sport || ""} ${c.league || ""} ${c.subtitle || ""} ${c.description || ""} ${webLink} ${uidStr}`.toLowerCase();
          const isNba = /nba|basketball|s:40~l:46|\/nba\/player/.test(metaTxt);
          pushCand(cid, c.displayName || c.title || c.name, "", isNba);
        }
      }
    }

    if (!candidates.length) return null;

    // Score candidates: prefer NBA + exact/compact name match
    candidates.sort((a, b) => {
      const score = (x) => {
        let s = x.isNba ? 100 : 0;
        const xn = normName(x.name);
        if (xn === nTarget) s += 50;
        else if (xn.replace(/\s+/g, "") === cTarget) s += 45;
        else if (nTarget && xn.includes(nTarget)) s += 20;
        return s;
      };
      return score(b) - score(a);
    });
    return candidates[0];
  }

  async function __fetchJsonCleanNoBust(url, timeoutMs = 6500) {
    try {
      return await __fetchJsonWithTimeout(__toEspnCorsHost(url), timeoutMs, false);
    } catch (_) {
      return null;
    }
  }

  async function __searchEspnAthleteForAnalyze(queryName) {
    const q = encodeURIComponent(queryName);
    const urls = [
      `https://site.web.api.espn.com/apis/search/v2?query=${q}&limit=8`,
      `https://site.web.api.espn.com/apis/common/v3/search?query=${q}&limit=8&type=player&sport=basketball&league=nba`
    ];
    for (const url of urls) {
      let res = null;
      try { res = await fetchFreshJson(url); } catch (_) {}
      if (!res) {
        try { res = await __fetchJsonCleanNoBust(url, 6500); } catch (_) {}
      }
      const best = __extractEspnPlayerFromSearchPayload(res, queryName);
      if (best && best.id) return best;
    }
    return null;
  }

  async function __fetchGamelogFallbackForAnalyze(pObj) {
    if (!pObj || !pObj.id) return;
    await fetchLivePlayerGamelog(pObj, null);
    if (Array.isArray(pObj.games) && pObj.games.length > 0) return;
    // Fallback direto sem cache-bust _t caso o proxy ou CDN tenha rejeitado
    const glUrl = `https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/${pObj.id}/gamelog`;
    const data = await __fetchJsonCleanNoBust(glUrl, 7500);
    if (!data || !Array.isArray(data.seasonTypes)) return;
    const names = data.names || [];
    const idxMin = names.indexOf("minutes");
    const idxPts = names.indexOf("points");
    const idxReb = names.indexOf("totalRebounds");
    const idxAst = names.indexOf("assists");
    const idxFg = names.indexOf("fieldGoalsMade-fieldGoalsAttempted");
    const idx3p = names.indexOf("threePointFieldGoalsMade-threePointFieldGoalsAttempted");
    const idxFt = names.indexOf("freeThrowsMade-freeThrowsAttempted");
    const idxStl = names.indexOf("steals");
    const idxBlk = names.indexOf("blocks");
    const idxTo = names.indexOf("turnovers");
    const idxPf = names.indexOf("fouls");
    const eventsMap = data.events || {};
    const parsed = [];
    for (const st of data.seasonTypes) {
      for (const cat of (st.categories || [])) {
        for (const ev of (cat.events || [])) {
          const stats = ev.stats || [];
          const meta = eventsMap[ev.eventId] || {};
          const fgParts = (stats[idxFg] || "0-0").split("-").map(Number);
          const tpParts = (stats[idx3p] || "0-0").split("-").map(Number);
          const ftParts = (idxFt >= 0 ? (stats[idxFt] || "0-0") : "0-0").split("-").map(Number);
          const dt = meta.gameDate ? new Date(meta.gameDate) : null;
          const dateStr = dt ? `${String(dt.getDate()).padStart(2,'0')}/${String(dt.getMonth()+1).padStart(2,'0')}` : "--/--";
          const oppAbbr = meta.opponent ? meta.opponent.abbreviation : "NBA";
          const isHome = meta.atVs !== "@";
          const mins = parseInt(stats[idxMin] || 0, 10);
          parsed.push({
            eventId: String(ev.eventId || ""),
            date: dateStr,
            rawDate: dt ? dt.getTime() : 0,
            opp: `${isHome ? "vs" : "@"} ${oppAbbr}`,
            isHome,
            ot: /OT/i.test(meta.score || "") || mins >= 43,
            min: mins,
            pts: parseInt(stats[idxPts] || 0, 10),
            reb: parseInt(stats[idxReb] || 0, 10),
            ast: parseInt(stats[idxAst] || 0, 10),
            fgm: fgParts[0] || 0, fga: fgParts[1] || 0,
            tpm: tpParts[0] || 0, tpa: tpParts[1] || 0,
            ftm: ftParts[0] || 0, fta: ftParts[1] || 0,
            stl: parseInt(stats[idxStl] || 0, 10) || 0,
            blk: parseInt(stats[idxBlk] || 0, 10) || 0,
            to: parseInt(stats[idxTo] || 0, 10) || 0,
            pf: parseInt(stats[idxPf] || 0, 10) || 0
          });
        }
      }
    }
    if (parsed.length > 0) {
      parsed.sort((a, b) => b.rawDate - a.rawDate);
      pObj.games = parsed.slice(0, 20);
      if (typeof playerGamelogCache !== "undefined" && pObj.id) {
        playerGamelogCache.set(String(pObj.id), JSON.parse(JSON.stringify(pObj)));
      }
    }
  }

  const __anResolveInFlight = new Map();

  async function __resolvePlayerForAnalyze(playerName) {
    const variants = __buildNameVariantsForAnalyze(playerName);
    const cleanName = variants[0] || String(playerName || "").trim();
    const cacheKey = normName(cleanName).replace(/\s+/g, "");

    const fallbackSet = new Set(Object.values(FALLBACK_PLAYERS || {}));
    const isFreshEnough = (p) => p && !fallbackSet.has(p) && Array.isArray(p.games) && p.games.length >= 10;

    for (const v of variants) {
      const cached = findCachedPlayerByIdOrName("", v);
      if (isFreshEnough(cached)) {
        return cached;
      }
    }

    if (cacheKey && __anResolveInFlight.has(cacheKey)) {
      return await __anResolveInFlight.get(cacheKey);
    }

    const job = (async () => {
      for (const v of variants) {
        try {
          const best = await __searchEspnAthleteForAnalyze(v);
          if (!best || !best.id) continue;
          const cachedById = findCachedPlayerByIdOrName(best.id, best.name || v);
          if (isFreshEnough(cachedById)) {
            return cachedById;
          }
          const pObj = {
            id: String(best.id),
            name: best.name || v,
            team: best.team || "",
            pos: "",
            games: []
          };
          await __fetchGamelogFallbackForAnalyze(pObj);
          if (Array.isArray(pObj.games) && pObj.games.length > 0) {
            return pObj;
          }
        } catch (_) {}
      }
      return findCachedPlayerByIdOrName("", cleanName) || findCachedPlayerByIdOrName("", playerName) || null;
    })();

    if (cacheKey) __anResolveInFlight.set(cacheKey, job);
    try {
      return await job;
    } finally {
      if (cacheKey) __anResolveInFlight.delete(cacheKey);
    }
  }

  async function __evaluateLegRealTime(leg) {
    const cleanedLegPlayer = __cleanAnalyzePlayerName(leg.player) || leg.player;
    const inj = __getInjuryBadgeInfo(cleanedLegPlayer);
    const pObj = await __resolvePlayerForAnalyze(leg.player);
    const rawGames = Array.isArray(pObj?.games) ? pObj.games : [];
    const playedGames = rawGames.filter(g => (Number(g?.min) || 0) > 0);
    const games = playedGames.length > 0 ? playedGames : rawGames;
    const statKey = leg.statKey || "pts";
    const line = Number(leg.line || 0.5);
    const dir = leg.dir === "under" ? "under" : "over";

    const calcHitRate = (n) => {
      const sl = games.slice(0, n);
      if (!sl.length) return { pct: 0, hits: 0, total: 0, avg: 0 };
      const vals = sl.map(g => getStatVal(g, statKey));
      const hits = vals.filter(v => dir === "under" ? v < line : v > line).length;
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      return { pct: Math.round((hits / vals.length) * 100), hits, total: vals.length, avg };
    };

    const l5 = calcHitRate(5);
    const l10 = calcHitRate(10);
    const l20 = calcHitRate(20);
    const minL5 = games.slice(0, 5).reduce((s, g) => s + (Number(g.min) || 0), 0) / Math.max(1, Math.min(5, games.length));

    let score = l10.pct;
    if (inj.severity === 2) score = 0;
    else if (inj.severity === 1) score = Math.max(0, score - 25);

    let verdict = "Médio";
    let verdictColor = "var(--amber)";
    if (inj.severity === 2) { verdict = "BLOQUEADO (FORA)"; verdictColor = "var(--red)"; }
    else if (l10.total > 0 && l10.pct >= 80 && l5.pct >= 80) { verdict = "Forte"; verdictColor = "var(--green)"; }
    else if (l10.total > 0 && l10.pct < 60) { verdict = "Arriscado"; verdictColor = "var(--red)"; }

    return {
      ...leg,
      resolvedName: pObj?.name || leg.player,
      team: pObj?.team || "",
      inj,
      l5, l10, l20,
      minL5: games.length ? minL5 : 0,
      score,
      verdict,
      verdictColor,
      hasData: games.length > 0
    };
  }

  function __parseOcrTextToLegs(rawText) {
    const lines = String(rawText || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const legs = [];
    const seen = new Set();

    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i];
      const m = ln.match(/(mais de|menos de|over|under|\+)?\s*(\d+(?:[.,]\d+)?)\s*\+?\s*(pontos|ponto|pts|rebotes|rebote|reb|assist[eê]ncias|assist|ast|pts\s*\+\s*reb\s*\+\s*ast|pra|cestas de 3|triplos|3pt|roubos|tocos)/i);
      if (m) {
        const dirWord = (m[1] || "").toLowerCase();
        const dir = (dirWord.includes("menos") || dirWord.includes("under")) ? "under" : "over";
        const val = parseFloat(m[2].replace(",", "."));
        const statKey = __mapMarketTextToStatKey(m[3]);
        let candidate = ln.slice(0, m.index).replace(/[-–—:|•]+/g, " ").trim();
        if (candidate.length < 4 && i > 0) {
          candidate = lines[i - 1].replace(/[^a-zA-ZÀ-ÿ\s'.-]/g, " ").replace(/\s+/g, " ").trim();
        }
        if (candidate.length >= 4 && !/total|odd|aposta|retorno|bilhete|simples|m[uú]ltipla/i.test(candidate)) {
          const k = normName(candidate) + "_" + statKey + "_" + val;
          if (!seen.has(k)) {
            seen.add(k);
            legs.push({ player: candidate, statKey, line: val, dir, odd: "" });
          }
        }
      }
    }
    return legs;
  }

  async function __ensureTesseractLoaded() {
    if (window.Tesseract) return window.Tesseract;
    await new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
      s.onload = resolve;
      s.onerror = () => reject(new Error("Falha ao carregar OCR local."));
      document.head.appendChild(s);
    });
    return window.Tesseract;
  }

  const __GEMINI_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
    "gemini-flash-latest"
  ];

  async function __fetchGeminiGenerateContent(apiKey, body) {
    const cleanKey = String(apiKey || "").trim();
    const isVertexKey = /^AQ\./.test(cleanKey);
    const payload = {
      ...body,
      contents: Array.isArray(body?.contents)
        ? body.contents.map(c => (c && !c.role ? { role: "user", ...c } : c))
        : body?.contents
    };
    const headers = { "Content-Type": "application/json" };
    if (!isVertexKey) {
      headers["x-goog-api-key"] = cleanKey;
    }
    let lastErr = null;
    for (const model of __GEMINI_MODELS) {
      const url = isVertexKey
        ? "https://aiplatform.googleapis.com/v1/publishers/google/models/" + model + ":generateContent?key=" + encodeURIComponent(cleanKey)
        : "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent";
      let res;
      try {
        res = await fetch(url, {
          method: "POST",
          headers,
          body: JSON.stringify(payload)
        });
      } catch (netErr) {
        if (isVertexKey) {
          throw new Error("Vertex AI (chave AQ.) bloqueou a conexão direta do navegador (CORS/rede). Use o Motor Local ou configure um proxy Worker.");
        }
        throw new Error("Falha de rede ao conectar no Gemini (" + (netErr?.message || "Load failed") + ").");
      }
      if (res.ok) {
        return await res.json();
      }
      const errTxt = await res.text();
      lastErr = new Error("Gemini HTTP " + res.status + " (" + model + "): " + errTxt.slice(0, 140));
      // Se o modelo não estiver disponível (404/400) ou sobrecarregado (503), tenta o próximo automaticamente
      if (res.status !== 404 && res.status !== 503) {
        throw lastErr;
      }
    }
    throw lastErr || new Error("Nenhum modelo Gemini disponível no momento.");
  }

  async function __callGeminiJsonExtract(apiKey) {
    const prompt = "Você é um leitor de bilhetes de apostas da NBA. Analise esta imagem e extraia TODAS as pernas de jogadores encontradas (independente se o mercado aparece acima ou abaixo do jogador). Retorne APENAS um JSON válido (sem markdown, sem crases) no formato: {\"legs\":[{\"player\":\"Nome Completo do Jogador\",\"statKey\":\"pts|reb|ast|pra|pr|pa|ra|three|dd|stl|blk\",\"line\":14.5,\"dir\":\"over|under\",\"odd\":1.45}]}. Se o mercado for '15+ Pontos', use line: 14.5 e dir: 'over'. Se o mercado for 'Duplo-Duplo' ou 'Double-Double', use statKey: 'dd', line: 0.5 e dir: 'over'.";
    const body = {
      contents: [{
        role: "user",
        parts: [
          { text: prompt },
          { inlineData: { mimeType: __anImageMime, data: __anImageBase64 } }
        ]
      }]
    };
    const data = await __fetchGeminiGenerateContent(apiKey, body);
    const rawTxt = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const fence = String.fromCharCode(96, 96, 96);
    let cleanJson = rawTxt.split(fence + "json").join("").split(fence + "JSON").join("").split(fence).join("").trim();
    const firstBrace = cleanJson.indexOf("{");
    const lastBrace = cleanJson.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      cleanJson = cleanJson.slice(firstBrace, lastBrace + 1);
    }
    const parsed = JSON.parse(cleanJson);
    return Array.isArray(parsed?.legs) ? parsed.legs : (Array.isArray(parsed) ? parsed : []);
  }

  async function __callGeminiVerdictSummary(apiKey, evaluatedLegs) {
    const compact = evaluatedLegs.map(l => ({
      jogador: l.resolvedName,
      mercado: (l.dir === "under" ? "Under " : "Over ") + l.line + " " + l.statKey.toUpperCase(),
      disponibilidade: l.inj.label,
      detalheLesao: l.inj.detail,
      L5: l.l5.pct + "% (" + l.l5.hits + "/" + l.l5.total + "), média " + l.l5.avg.toFixed(1),
      L10: l.l10.pct + "% (" + l.l10.hits + "/" + l.l10.total + "), média " + l.l10.avg.toFixed(1),
      L20: l.l20.pct + "%",
      minL5: l.minL5.toFixed(1)
    }));
    const prompt = "Você é um analista objetivo de apostas NBA. Com base nos dados reais abaixo do bilhete do usuário, faça um resumo direto em português (máximo 6 linhas): 1) Veredito geral (Seguro / Moderado / Arriscado), 2) Alerta imediato se algum jogador estiver FORA ou DÚVIDA, 3) Qual a perna mais forte e qual a perna mais perigosa. Dados: " + JSON.stringify(compact);
    try {
      const data = await __fetchGeminiGenerateContent(apiKey, { contents: [{ parts: [{ text: prompt }] }] });
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } catch (_) {
      return "";
    }
  }

  function __buildLocalSummary(evaluatedLegs) {
    if (!evaluatedLegs.length) return "Nenhuma perna encontrada para analisar.";
    const outs = evaluatedLegs.filter(l => l.inj.severity === 2);
    const warns = evaluatedLegs.filter(l => l.inj.severity === 1);
    const valid = evaluatedLegs.filter(l => l.hasData);
    const avgL10 = valid.length ? Math.round(valid.reduce((s, l) => s + l.l10.pct, 0) / valid.length) : 0;
    const weakest = valid.slice().sort((a, b) => a.l10.pct - b.l10.pct)[0];
    const strongest = valid.slice().sort((a, b) => b.l10.pct - a.l10.pct)[0];

    const lines = [];
    if (outs.length) {
      lines.push("ALERTA CRÍTICO: " + outs.map(o => o.resolvedName + " (" + o.inj.label + ")").join(", ") + " está fora do jogo.");
    }
    if (warns.length) {
      lines.push("ATENÇÃO LESÃO: " + warns.map(w => w.resolvedName + " (" + w.inj.label + ")").join(", ") + " — confirme antes do tip-off.");
    }
    const geral = outs.length ? "ALTO RISCO (jogador fora)" : (avgL10 >= 80 ? "BILHETE FORTE" : (avgL10 >= 65 ? "RISCO MODERADO" : "BILHETE ARRISCADO"));
    lines.push("Veredito Local: " + geral + " • Média de acerto L10: " + avgL10 + "%.");
    if (strongest) lines.push("Perna mais segura: " + strongest.resolvedName + " (" + strongest.l10.pct + "% no L10, média " + strongest.l10.avg.toFixed(1) + ").");
    if (weakest && weakest !== strongest) lines.push("Maior ponto de risco: " + weakest.resolvedName + " (" + weakest.l10.pct + "% no L10, média " + weakest.l10.avg.toFixed(1) + ").");
    return lines.join("\n");
  }

  function __extractLegsByFormat(txt, fmtMode) {
    const rawLines = String(txt || "")
      .split(/\r?\n/)
      .map(l => __normalizeOcrLineForLegs(l).replace(/^[\s•●○◦▪▫\-–—o0*]+\s*(?=[A-Za-zÀ-ÿ])/u, "").trim())
      .filter(Boolean);

    const joinedLines = [];
    for (let li = 0; li < rawLines.length; li++) {
      const cur = rawLines[li];
      const nxt = rawLines[li + 1] || "";
      const isPlayerOnly = /^[A-Za-zÀ-ÿ.'\-]+(?:\s+[A-Za-zÀ-ÿ.'\-]+){1,3}$/.test(cur) && !/(pontos|rebotes|assist|prorroga|criar|aposta|multipla|m[uú]ltipla|total|cota[cç]|valor|ganho)/i.test(cur);
      if (
        (/(mais|menos|over|under|\+)\s*(?:de)?$/i.test(cur) && /^\d+(?:[.,]\d+)?\b/.test(nxt)) ||
        (/\([A-Za-z]{2,4}\)$/.test(cur) && /^(?:[^A-Za-zÀ-ÿ]*(?:mais|menos|over|under|\+))\s*(?:de\s*)?\d+(?:[.,]\d+)?\b/i.test(nxt)) ||
        (isPlayerOnly && /^(?:\([A-Za-z]{2,4}\)\s*)?(?:[^A-Za-zÀ-ÿ]*(?:mais|menos|over|under|\+))\s*(?:de\s*)?\d+(?:[.,]\d+)?\b/i.test(nxt))
      ) {
        joinedLines.push(cur + " " + nxt);
        li++;
      } else {
        joinedLines.push(cur);
      }
    }

    const detectMarketOnly = (s) => {
      if (!s) return null;
      const clean = String(s).replace(/^[A-Za-zÀ-ÿ.'\-]+\s+[A-Za-zÀ-ÿ.'\-]+\s*(?:\([A-Za-z]{2,4}\))?\s*[^A-Za-zÀ-ÿ\d]*(mais|menos|over|under|\+)/i, "");
      return typeof detectStatKeyStrict === "function" ? detectStatKeyStrict(clean) : __mapMarketTextToStatKey(clean);
    };

    const legRegex = /([A-Za-zÀ-ÿ.'\-]+(?:\s+[A-Za-zÀ-ÿ.'\-]+){1,4})\s*(?:\(([A-Za-z]{2,4})\))?\s*[^A-Za-zÀ-ÿ\d]*(mais|menos|over|under|\+)\s*(?:de\s*)?(\d+[.,]\d+|\d+)/i;
    const extracted = [];
    let currentHeaderStat = null;

    for (let li = 0; li < joinedLines.length; li++) {
      const ln = joinedLines[li];
      const cLine = __cleanAnalyzePlayerName(ln.replace(/^[^A-Za-zÀ-ÿ]+/, "").trim());
      const m = cLine.match(legRegex);

      if (!m) {
        if (currentHeaderStat === "dd") {
          const isNoiseDd = /^(incluindo|prorroga[cç][aã]o|criar|aposta|aberto|m[uú]ltipla|total|cota[cç]|valor|ganho|para\s+fazer|\d)/i.test(cLine);
          const ddM = !isNoiseDd ? cLine.match(/^([A-Za-zÀ-ÿ.'\-]+(?:\s+[A-Za-zÀ-ÿ.'\-]+){1,4})\s*(?:\(([A-Za-z]{2,4})\))?$/) : null;
          if (ddM) {
            const ddPlayer = __cleanAnalyzePlayerName(ddM[1] + (ddM[2] ? " (" + ddM[2].toUpperCase() + ")" : ""));
            if (ddPlayer && !/^(total|criar|aposta|mais|menos|multipla|m[uú]ltipla)$/i.test(ddPlayer)) {
              extracted.push({ player: ddPlayer, statKey: "dd", line: 0.5, dir: "over", odd: "" });
              currentHeaderStat = null;
              continue;
            }
          }
        }
        const stH = detectMarketOnly(ln);
        if (stH && stH !== "total") {
          currentHeaderStat = stH;
        }
        continue;
      }

      const pName = __cleanAnalyzePlayerName(m[1] + (m[2] ? " (" + m[2].toUpperCase() + ")" : ""));
      if (!pName || /^(total|criar|aposta|mais|menos|multipla|m[uú]ltipla)$/i.test(pName)) continue;
      const dir = /menos|under/i.test(m[3]) ? "under" : "over";
      const val = parseFloat(m[4].replace(",", "."));

      let resolvedStat = detectMarketOnly(cLine);
      if (!resolvedStat || resolvedStat === "total") {
        if (fmtMode === "fmt1") {
          // Formato 1 (igual 2º print): Jogador + linha vêm primeiro, mercado vem ABAIXO
          for (let fwd = li + 1; fwd <= Math.min(joinedLines.length - 1, li + 3); fwd++) {
            if (legRegex.test(joinedLines[fwd]) || /criar\s*aposta/i.test(joinedLines[fwd])) break;
            const stF = detectMarketOnly(joinedLines[fwd]);
            if (stF && stF !== "total") {
              resolvedStat = stF;
              break;
            }
          }
          if (!resolvedStat) resolvedStat = "pts";
        } else if (fmtMode === "fmt2") {
          // Formato 2 (igual 1º print): Mercado vem ANTES (acima) do jogador + linha
          for (let back = li - 1; back >= Math.max(0, li - 4); back--) {
            if (legRegex.test(joinedLines[back]) || /criar\s*aposta|\bx\b|\bvs\b/i.test(joinedLines[back])) break;
            const stB = detectMarketOnly(joinedLines[back]);
            if (stB && stB !== "total") {
              resolvedStat = stB;
              break;
            }
          }
          if (!resolvedStat && currentHeaderStat) resolvedStat = currentHeaderStat;
          if (!resolvedStat) resolvedStat = "pts";
        } else {
          // Auto: tenta abaixo (fmt1) e se não achar, tenta acima / header (fmt2)
          for (let fwd = li + 1; fwd <= Math.min(joinedLines.length - 1, li + 3); fwd++) {
            if (legRegex.test(joinedLines[fwd]) || /criar\s*aposta/i.test(joinedLines[fwd])) break;
            const stF = detectMarketOnly(joinedLines[fwd]);
            if (stF && stF !== "total") {
              resolvedStat = stF;
              break;
            }
          }
          if (!resolvedStat) {
            for (let back = li - 1; back >= Math.max(0, li - 4); back--) {
              if (legRegex.test(joinedLines[back]) || /criar\s*aposta|\bx\b|\bvs\b/i.test(joinedLines[back])) break;
              const stB = detectMarketOnly(joinedLines[back]);
              if (stB && stB !== "total") {
                resolvedStat = stB;
                break;
              }
            }
          }
          if (!resolvedStat && currentHeaderStat) resolvedStat = currentHeaderStat;
          if (!resolvedStat) resolvedStat = "pts";
        }
      }

      extracted.push({
        player: pName,
        statKey: resolvedStat,
        line: val,
        dir,
        odd: ""
      });
    }

    return extracted;
  }

  function __renderAnEditor() {
    const card = $("anEditorCard");
    const box = $("anEditorRows");
    if (!card || !box) return;
    if (!__anParsedLegs.length) {
      card.style.display = "none";
      return;
    }
    card.style.display = "block";
    box.innerHTML = __anParsedLegs.map((leg, i) => {
      const opts = AN_STAT_OPTS.map(([k, lbl]) =>
        '<option value="' + k + '" ' + (leg.statKey === k ? "selected" : "") + '>' + lbl + '</option>'
      ).join("");
      const dirOpts = '<option value="over" ' + (leg.dir !== "under" ? "selected" : "") + '>+</option>'
        + '<option value="under" ' + (leg.dir === "under" ? "selected" : "") + '>-</option>';
      return '<div class="an-edit-row" data-anidx="' + i + '">'
        + '<input type="text" class="an-ed-player" value="' + String(leg.player || "").replace(/"/g, "&quot;") + '" placeholder="Jogador" />'
        + '<select class="an-ed-stat">' + opts + '</select>'
        + '<select class="an-ed-dir" title="Mais ou Menos">' + dirOpts + '</select>'
        + '<input type="number" step="0.5" class="an-ed-line" value="' + (leg.line ?? 0.5) + '" />'
        + '<button type="button" class="an-btn-sec an-ed-del" data-delidx="' + i + '" style="color:#F87171;" aria-label="Remover linha">' + ICO.x + '</button>'
        + '</div>';
    }).join("");

    box.querySelectorAll(".an-ed-del").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.delidx);
        __anParsedLegs.splice(idx, 1);
        __renderAnEditor();
      };
    });
  }

  function __syncLegsFromEditor() {
    const rows = document.querySelectorAll("#anEditorRows .an-edit-row");
    if (!rows.length) return;
    __anParsedLegs = Array.from(rows).map((row, idx) => {
      const st = row.querySelector(".an-ed-stat")?.value || "pts";
      const isDd = st === "dd";
      return {
        player: row.querySelector(".an-ed-player")?.value?.trim() || "",
        statKey: st,
        line: isDd ? 0.5 : (parseFloat(row.querySelector(".an-ed-line")?.value || "0.5") || 0.5),
        dir: isDd ? "over" : (row.querySelector(".an-ed-dir")?.value || __anParsedLegs[idx]?.dir || "over"),
        odd: __anParsedLegs[idx]?.odd || ""
      };
    }).filter(l => l.player);
  }

  async function __runFullEvaluation(useAiSummary) {
    const resArea = $("anResultsArea");
    const prog = $("anProgressMsg");
    if (!resArea) return;
    if (!__anParsedLegs.length) {
      resArea.innerHTML = '<div class="card" style="font-size:12px; color:var(--muted);">Nenhuma perna identificada no print. Use o botão <strong>+ Perna</strong> acima ou tente no Modo IA (Gemini).</div>';
      return;
    }

    if (prog) { prog.style.display = "block"; prog.textContent = "Consultando lesões e estatísticas reais de " + __anParsedLegs.length + " pernas..."; }
    resArea.innerHTML = __ssSkeleton("analyze", "Cruzando lesões ao vivo e histórico L5 / L10 / L20...");
    await __loadLiveInjuriesMap(false);

    // Pré-resolve atletas únicos em lotes paralelos de 4 (muito mais rápido em bilhetes com 10+ pernas)
    const uniqueNames = Array.from(new Set(__anParsedLegs.map(l => __cleanAnalyzePlayerName(l.player) || l.player).filter(Boolean)));
    for (let i = 0; i < uniqueNames.length; i += 4) {
      const batch = uniqueNames.slice(i, i + 4);
      await Promise.allSettled(batch.map(nm => __resolvePlayerForAnalyze(nm)));
    }
    const evaluated = [];
    for (const leg of __anParsedLegs) {
      evaluated.push(await __evaluateLegRealTime(leg));
    }

    let summaryText = __buildLocalSummary(evaluated);
    let summaryTitle = "Resumo do Motor Local";
    if (useAiSummary) {
      const apiKey = (localStorage.getItem("ss_gemini_key") || "").trim();
      if (apiKey) {
        if (prog) prog.textContent = "Gerando resumo inteligente com Gemini...";
        try {
          const aiSum = await __callGeminiVerdictSummary(apiKey, evaluated);
          if (aiSum) {
            summaryText = aiSum;
            summaryTitle = "Resumo da IA (Gemini + Dados Reais)";
          }
        } catch (_) {}
      }
    }

    if (prog) prog.style.display = "none";

    const renderHitPill = (label, statObj) => {
      const pct = Number(statObj?.pct || 0);
      const hits = Number(statObj?.hits || 0);
      const total = Number(statObj?.total || 0);
      const cls = pct >= 80 ? "an-hit-green" : pct >= 60 ? "an-hit-amber" : "an-hit-red";
      const barW = Math.max(0, Math.min(100, pct));
      return '<div class="an-hit-pill ' + cls + '">'
        + '<div class="an-hit-head"><span>' + label + '</span><span>' + hits + '/' + total + '</span></div>'
        + '<div class="an-hit-pct">' + pct + '%</div>'
        + '<div class="an-hit-bar"><i style="width:' + barW + '%;"></i></div>'
        + '</div>';
    };

    const cardsHtml = evaluated.map(ev => {
      const stLabel = (AN_STAT_OPTS.find(x => x[0] === ev.statKey) || [ev.statKey, ev.statKey.toUpperCase()])[1];
      const dirTxt = ev.dir === "under" ? "Menos de " : "Mais de ";
      const mktTxt = ev.statKey === "dd" ? "Duplo-Duplo" : (dirTxt + ev.line + ' ' + stLabel);
      return '<div class="an-leg-card" style="border-left:3px solid ' + ev.verdictColor + ';">'
        + '<div class="an-leg-top">'
        + '<div><div class="an-leg-player">' + ev.resolvedName + (ev.team ? ' <span style="font-size:11px; color:var(--muted);">(' + ev.team + ')</span>' : '') + '</div>'
        + '<div class="an-leg-market">' + mktTxt + (ev.odd ? ' • Odd ' + ev.odd : '') + '</div></div>'
        + '<span class="badge ' + ev.inj.cls + '">' + ev.inj.label + '</span>'
        + '</div>'
        + (ev.inj.severity > 0 && ev.inj.detail ? '<div style="font-size:11px; color:#FBBF24; margin-top:5px;">' + ev.inj.detail + '</div>' : '')
        + (ev.hasData
          ? '<div class="an-hit-strip">'
            + renderHitPill("L5", ev.l5)
            + renderHitPill("L10", ev.l10)
            + renderHitPill("L20", ev.l20)
            + '</div>'
          : '<div style="font-size:11px; color:var(--muted); margin-top:6px;">Jogador não encontrado automaticamente no histórico — confira a grafia acima.</div>')
        + '<div class="an-leg-meta-row">'
        + '<div class="an-meta-chips">'
        + (ev.hasData
          ? '<span>Média L10: <strong>' + ev.l10.avg.toFixed(1) + '</strong></span><span>Min L5: <strong>' + ev.minL5.toFixed(1) + '\'</strong></span>'
          : '<span>Histórico: <strong>-</strong></span>')
        + '</div>'
        + '<span style="font-weight:900; color:' + ev.verdictColor + ';">' + ev.verdict + '</span>'
        + '</div>'
        + '</div>';
    }).join("");

    const strongCnt = evaluated.filter(e => e.inj.severity < 2 && e.verdict === "Forte").length;
    const outCnt = evaluated.filter(e => e.inj.severity === 2).length;
    const riskCnt = evaluated.filter(e => e.inj.severity < 2 && (e.verdict === "Arriscado" || e.inj.severity === 1)).length;
    const midCnt = Math.max(0, evaluated.length - strongCnt - outCnt - riskCnt);
    const withData = evaluated.filter(e => e.hasData);
    const avgL10Pct = withData.length ? Math.round(withData.reduce((s, e) => s + (e.l10.pct || 0), 0) / withData.length) : 0;

    let bannerColor = "#10B981";
    let bannerBadgeCls = "badge-green";
    let bannerHeadline = "BILHETE FORTE";
    let bannerSub = strongCnt + "/" + evaluated.length + " pernas sólidas • Nenhum jogador fora";
    if (outCnt > 0) {
      bannerColor = "#EF4444";
      bannerBadgeCls = "badge-red";
      bannerHeadline = "ALERTA: JOGADOR FORA";
      bannerSub = outCnt + " atleta(s) listado(s) como FORA — revise antes de confirmar";
    } else if (riskCnt >= Math.ceil(evaluated.length / 2) || avgL10Pct < 65) {
      bannerColor = "#EF4444";
      bannerBadgeCls = "badge-red";
      bannerHeadline = "RISCO ALTO";
      bannerSub = riskCnt + " perna(s) arriscada(s) ou em dúvida • Média L10 em " + avgL10Pct + "%";
    } else if (riskCnt > 0 || midCnt > 0) {
      bannerColor = "#F59E0B";
      bannerBadgeCls = "badge-amber";
      bannerHeadline = "RISCO MODERADO";
      bannerSub = strongCnt + "/" + evaluated.length + " fortes • " + (riskCnt + midCnt) + " ponto(s) de atenção";
    }

    const verdictBannerHtml = '<div class="an-verdict-banner" style="border-left-color:' + bannerColor + ';">'
      + '<div class="an-verdict-top">'
      + '<div><div class="an-verdict-title">' + bannerHeadline + '</div><div class="an-verdict-sub">' + bannerSub + '</div></div>'
      + '<span class="badge ' + bannerBadgeCls + '">' + evaluated.length + ' pernas</span>'
      + '</div>'
      + '<div class="an-verdict-kpis">'
      + '<div class="an-vkpi"><strong style="color:#34D399;">' + strongCnt + '</strong><span>Fortes</span></div>'
      + '<div class="an-vkpi"><strong style="color:#FBBF24;">' + (midCnt + riskCnt) + '</strong><span>Atenção</span></div>'
      + '<div class="an-vkpi"><strong style="color:' + (outCnt > 0 ? '#F87171' : '#9CA3AF') + ';">' + outCnt + '</strong><span>Fora</span></div>'
      + '<div class="an-vkpi"><strong style="color:' + (avgL10Pct >= 80 ? '#34D399' : avgL10Pct >= 65 ? '#FBBF24' : '#F87171') + ';">' + (withData.length ? avgL10Pct + '%' : '-') + '</strong><span>Méd. L10</span></div>'
      + '</div>'
      + '</div>';

    // Recolhe o bloco de upload para jogar o veredito direto no topo da tela
    if ($("anUploadMainCard") && $("anUploadCollapsedBar")) {
      $("anUploadMainCard").style.display = "none";
      $("anUploadCollapsedBar").style.display = "flex";
      const thumb = $("anCollapsedThumb");
      if (thumb && __anImageDataUrl) {
        thumb.src = __anImageDataUrl;
        thumb.style.display = "block";
      }
      if ($("anCollapsedTitleText")) $("anCollapsedTitleText").textContent = "Bilhete analisado • " + evaluated.length + " pernas";
      if ($("anCollapsedSub")) $("anCollapsedSub").textContent = (__anMode === "ai" ? "Modo IA (Gemini)" : "Motor Local") + " • Toque em + Novo Print para trocar";
    }

    resArea.innerHTML = verdictBannerHtml
      + '<div class="card">'
      + '<div class="card-title"><span>' + summaryTitle + '</span><span class="badge badge-blue">' + evaluated.length + ' pernas</span></div>'
      + '<div class="an-summary-box">' + summaryText.replace(/</g, "&lt;") + '</div>'
      + '</div>'
      + cardsHtml;
  }

  function __initAnalyzeTab() {
    const modeAiBtn = $("anModeAiBtn");
    const modeLocalBtn = $("anModeLocalBtn");
    const keyBox = $("anAiKeyBox");
    const keyInput = $("anGeminiKeyInput");
    const keySavedLbl = $("anKeySavedLbl");
    const saveKeyBtn = $("anSaveKeyBtn");
    const fileInput = $("anFileInput");
    const dropzone = $("anDropzone");
    const previewImg = $("anPreviewImg");
    const runBtn = $("anRunBtn");
    const addLegBtn = $("anAddLegBtn");
    const reanalyzeBtn = $("anReanalyzeBtn");

    if (!modeAiBtn || !dropzone) return;

    const applyModeUi = () => {
      modeAiBtn.classList.toggle("active", __anMode === "ai");
      modeLocalBtn.classList.toggle("active", __anMode === "local");
      if (keyBox) keyBox.style.display = __anMode === "ai" ? "block" : "none";
      localStorage.setItem("ss_an_mode", __anMode);
    };
    applyModeUi();

    const keyCollapsedBar = $("anKeyCollapsedBar");
    const keyEditorWrap = $("anKeyEditorWrap");
    const keyMaskLbl = $("anKeyMaskLbl");
    const toggleKeyEditBtn = $("anToggleKeyEditBtn");
    const cancelKeyEditBtn = $("anCancelKeyEditBtn");

    const syncKeyBoxUi = (forceOpen) => {
      const k = (localStorage.getItem("ss_gemini_key") || "").trim();
      const hasKey = k.length > 0;
      if (keyInput && !forceOpen) keyInput.value = k;
      if (keySavedLbl) keySavedLbl.textContent = hasKey ? "Chave salva" : "";
      if (keyMaskLbl) keyMaskLbl.textContent = hasKey ? (k.slice(0, 4) + "••••" + k.slice(-3)) : "";
      if (hasKey && !forceOpen) {
        if (keyCollapsedBar) keyCollapsedBar.style.display = "flex";
        if (keyEditorWrap) keyEditorWrap.style.display = "none";
        if (keyBox) keyBox.style.padding = "0";
        if (keyBox) keyBox.style.background = "transparent";
        if (keyBox) keyBox.style.border = "none";
      } else {
        if (keyCollapsedBar) keyCollapsedBar.style.display = "none";
        if (keyEditorWrap) keyEditorWrap.style.display = "block";
        if (cancelKeyEditBtn) cancelKeyEditBtn.style.display = hasKey ? "inline-block" : "none";
        if (keyBox) keyBox.style.padding = "10px";
        if (keyBox) keyBox.style.background = "rgba(10, 15, 24, 0.85)";
        if (keyBox) keyBox.style.border = "1px solid rgba(148, 163, 184, 0.18)";
      }
    };
    syncKeyBoxUi(false);

    if (toggleKeyEditBtn) {
      toggleKeyEditBtn.onclick = () => {
        syncKeyBoxUi(true);
        if (keyInput) keyInput.focus();
      };
    }
    if (cancelKeyEditBtn) {
      cancelKeyEditBtn.onclick = () => syncKeyBoxUi(false);
    }

    modeAiBtn.onclick = () => { __anMode = "ai"; applyModeUi(); };
    modeLocalBtn.onclick = () => { __anMode = "local"; applyModeUi(); };

    const fmtAutoBtn = $("anFmtAutoBtn");
    const fmt1Btn = $("anFmt1Btn");
    const fmt2Btn = $("anFmt2Btn");
    const applyFmtUi = () => {
      if (fmtAutoBtn) fmtAutoBtn.classList.toggle("active", __anFormat === "auto");
      if (fmt1Btn) fmt1Btn.classList.toggle("active", __anFormat === "fmt1");
      if (fmt2Btn) fmt2Btn.classList.toggle("active", __anFormat === "fmt2");
      localStorage.setItem("ss_an_format", __anFormat);
    };
    applyFmtUi();
    if (fmtAutoBtn) fmtAutoBtn.onclick = () => { __anFormat = "auto"; applyFmtUi(); };
    if (fmt1Btn) fmt1Btn.onclick = () => { __anFormat = "fmt1"; applyFmtUi(); };
    if (fmt2Btn) fmt2Btn.onclick = () => { __anFormat = "fmt2"; applyFmtUi(); };

    if (saveKeyBtn && keyInput) {
      saveKeyBtn.onclick = () => {
        const val = keyInput.value.trim();
        localStorage.setItem("ss_gemini_key", val);
        syncKeyBoxUi(false);
        showToast(val ? "Chave Gemini salva no aparelho!" : "Chave removida.");
      };
    }

    const handleImageFile = (file) => {
      if (!file || !file.type.startsWith("image/")) return;
      __anImageFile = file;
      __anImageMime = file.type || "image/png";
      const reader = new FileReader();
      reader.onload = () => {
        __anImageDataUrl = String(reader.result || "");
        __anImageBase64 = __anImageDataUrl.includes(",") ? __anImageDataUrl.split(",")[1] : "";
        if (previewImg) {
          previewImg.src = __anImageDataUrl;
          previewImg.style.display = "inline-block";
        }
        if (dropzone) dropzone.classList.add("has-preview");
        if ($("anDropText")) $("anDropText").textContent = "Print carregado. Toque para trocar";
        if (runBtn) runBtn.disabled = false;
      };
      reader.readAsDataURL(file);
    };

    dropzone.onclick = () => fileInput && fileInput.click();
    if (fileInput) {
      fileInput.onchange = (e) => handleImageFile(e.target.files?.[0]);
    }

    document.addEventListener("paste", (e) => {
      const tabActive = Boolean($("tab-tickets")?.classList.contains("active") && $("tab-analyze")?.classList.contains("active"));
      if (!tabActive) return;
      const items = e.clipboardData?.items || [];
      for (const it of items) {
        if (it.type && it.type.startsWith("image/")) {
          handleImageFile(it.getAsFile());
          showToast("Print colado!");
          break;
        }
      }
    });

    if (addLegBtn) {
      addLegBtn.onclick = () => {
        __syncLegsFromEditor();
        __anParsedLegs.push({ player: "", statKey: "pts", line: 14.5, dir: "over", odd: "" });
        __renderAnEditor();
      };
    }

    if ($("anExpandUploadBtn")) {
      $("anExpandUploadBtn").onclick = () => {
        if ($("anUploadMainCard")) $("anUploadMainCard").style.display = "block";
        if ($("anUploadCollapsedBar")) $("anUploadCollapsedBar").style.display = "none";
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    if (reanalyzeBtn) {
      reanalyzeBtn.onclick = async () => {
        __syncLegsFromEditor();
        await __runFullEvaluation(__anMode === "ai");
      };
    }

    if (runBtn) {
      runBtn.onclick = async () => {
        if (!__anImageBase64) return;
        const prog = $("anProgressMsg");
        runBtn.disabled = true;
        try {
          if (__anMode === "ai") {
            const apiKey = (keyInput?.value || localStorage.getItem("ss_gemini_key") || "").trim();
            if (!apiKey) {
              showToast("Cole e salve sua chave Gemini API primeiro.");
              runBtn.disabled = false;
              return;
            }
            localStorage.setItem("ss_gemini_key", apiKey);
            if (prog) { prog.style.display = "block"; prog.textContent = "Lendo print com Gemini IA..."; }
            __anParsedLegs = await __callGeminiJsonExtract(apiKey);
            __renderAnEditor();
            await __runFullEvaluation(true);
          } else {
            if (prog) { prog.style.display = "block"; prog.textContent = "Carregando motor OCR..."; }
            const Tess = typeof loadTesseract === "function" ? await loadTesseract() : await __ensureTesseractLoaded();
            const anOcrInput = await __preprocessImageForOcr(__anImageFile || __anImageDataUrl);
            const ocrRes = await Tess.recognize(anOcrInput, "por+eng", {
              logger: m => {
                if (!prog) return;
                if (m.status === "recognizing text") {
                  const p = Math.round((m.progress || 0) * 100);
                  prog.textContent = "Lendo texto do bilhete... " + p + "%";
                } else if (m.status) {
                  prog.textContent = "Preparando imagem...";
                }
              }
            });
            const txt = ocrRes?.data?.text || "";
            let rawLegs = __extractLegsByFormat(txt, __anFormat);
            if (!rawLegs.length && typeof parseBetSlipText === "function") {
              const parsedSlip = parseBetSlipText(txt);
              rawLegs = Array.isArray(parsedSlip?.legs) ? parsedSlip.legs.map(l => ({
                player: __cleanAnalyzePlayerName(l.player || ""),
                statKey: l.statKey || "pts",
                line: Number(l.line ?? 0.5),
                dir: l.dir === "under" ? "under" : "over",
                odd: l.odd || ""
              })) : [];
            }
            __anParsedLegs = rawLegs;
            if (!__anParsedLegs.length) {
              __anParsedLegs = [{ player: "", statKey: "pts", line: 14.5, dir: "over", odd: "" }];
            }
            __renderAnEditor();
            await __runFullEvaluation(false);
          }
        } catch (err) {
          if (prog) { prog.style.display = "block"; prog.textContent = "Erro: " + (err?.message || err); }
          showToast("Erro ao analisar print.");
        } finally {
          runBtn.disabled = false;
        }
      };
    }

    __loadLiveInjuriesMap(false);
  }

  __initAnalyzeTab();


  // ===== ABA TIMES NBA (30 TIMES + TEMPORADA + PLACAR AO VIVO + ESTATÍSTICAS + JOGADORES) =====
  const __NBA_EAST_SET = new Set(["ATL","BOS","BKN","CHA","CHI","CLE","DET","IND","MIA","MIL","NYK","ORL","PHI","TOR","WAS"]);
  const __teamPageCache = new Map(); // abbr -> { ts, info, schedule, statsMap, roster, loading }
  const __tmLiveSummaryCache = new Map(); // eventId -> { ts, loading, data }
  let __teamsTabInited = false;
  let __tmConfFilter = "all";
  let __tmSearchQuery = "";
  let __tmSelectedTeam = null;
  let __tmActiveSubtab = "tm-lineup";
  let __tmLineupSide = "team"; // "team" | "opp"
  let __tmPlayerReturnSubtab = "tm-lineup";
  let __tmSchedFilter = "all";
  let __tmRosterFilter = "all";
  let __tmRosterWin = "season";
  let __tmRosterSort = "pts";
  let __tmPlayerOpenInTeams = false;
  const __tmLineupExtraCache = new Map(); // abbr -> { ts, loading, depthSlots, lastStarters, isConfirmed }
  let __tmLastScrollY = 0;
  let __tmLivePollTimer = null;

  function __tmExtractScoreNum(scoreField) {
    if (scoreField === null || scoreField === undefined) return null;
    if (typeof scoreField === "object") {
      if (scoreField.value !== undefined && scoreField.value !== null && scoreField.value !== "") {
        const n = Number(scoreField.value);
        return Number.isFinite(n) ? n : null;
      }
      if (scoreField.displayValue !== undefined && scoreField.displayValue !== "") {
        const n = Number(scoreField.displayValue);
        return Number.isFinite(n) ? n : null;
      }
      return null;
    }
    const n = Number(scoreField);
    return Number.isFinite(n) ? n : null;
  }

  function __tmStopLivePoll() {
    if (__tmLivePollTimer) {
      clearInterval(__tmLivePollTimer);
      __tmLivePollTimer = null;
    }
  }

  function __tmStartLivePoll() {
    __tmStopLivePoll();
    __tmLivePollTimer = setInterval(() => {
      const teamsTabActive = $("tab-teams")?.classList.contains("active");
      if (!teamsTabActive || !__tmSelectedTeam || __tmPlayerOpenInTeams) {
        __tmStopLivePoll();
        return;
      }
      const data = __teamPageCache.get(__tmSelectedTeam.abbr);
      const liveInfo = __tmFindLiveGameForTeam(__tmSelectedTeam, data);
      if (liveInfo && liveInfo.eventId) {
        __tmFetchLiveSummary(liveInfo.eventId, __tmSelectedTeam, true);
      } else {
        __tmStopLivePoll();
      }
    }, 20000);
  }

  function __mountPlayerViewInTeams(teamObj, playerObj, fromSubtab = "") {
    const pdv = $("playerDetailsView");
    const mount = $("tmPlayerMount");
    if (!pdv || !mount) return;
    __tmLastScrollY = window.scrollY || 0;
    __tmPlayerReturnSubtab = fromSubtab || __tmActiveSubtab || "tm-roster";
    __tmPlayerOpenInTeams = true;
    __tmStopLivePoll();

    if ($("teamDetailView")) $("teamDetailView").style.display = "none";
    if ($("teamsGridView")) $("teamsGridView").style.display = "none";
    if ($("tmPlayerDetailView")) {
      $("tmPlayerDetailView").style.display = "block";
      if (typeof __ssPlayDetailExpand === "function") __ssPlayDetailExpand($("tmPlayerDetailView"));
      else __triggerViewTransition($("tmPlayerDetailView"), "right");
    }

    if ($("tmPlayerBackLbl")) {
      $("tmPlayerBackLbl").textContent = __tmPlayerReturnSubtab === "tm-lineup"
        ? "Escalação"
        : "Jogadores";
    }
    if ($("tmPlayerBackTeam") && teamObj) {
      const shortN = teamObj.name.split(" ").slice(-1)[0] || teamObj.abbr;
      $("tmPlayerBackTeam").innerHTML = `<img src="${getTeamLogoUrl(teamObj)}" alt="${teamObj.abbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" /><span>${shortN}</span>`;
    }

    if (pdv.parentElement !== mount) {
      mount.appendChild(pdv);
    }
    pdv.style.display = "block";

    // Abre direto na sub-aba Gráficos do jogador
    if ($("shSubtabs")) {
      $("shSubtabs").querySelectorAll(".sh-subtab").forEach(b => b.classList.toggle("active", b.dataset.sh === "sh-charts"));
    }
    ["sh-charts", "sh-table", "sh-matchup"].forEach(id => {
      if ($(id)) $(id).classList.toggle("active", id === "sh-charts");
    });
    pdv.classList.add("is-chart-subtab");

    window.scrollTo({ top: 0, behavior: "smooth" });
    selectPlayer(playerObj);
  }

  function __restorePlayerViewHome(returnToRoster = false) {
    const pdv = $("playerDetailsView");
    const home = $("playerDetailsHome");
    if (pdv && home && pdv.parentElement !== home) {
      home.appendChild(pdv);
    }
    __tmPlayerOpenInTeams = false;
    if ($("tmPlayerDetailView")) $("tmPlayerDetailView").style.display = "none";

    if (__tmSelectedTeam) {
      if ($("teamsGridView")) $("teamsGridView").style.display = "none";
      if ($("teamDetailView")) { $("teamDetailView").style.display = "block"; if (returnToRoster) __triggerViewTransition($("teamDetailView"), "left"); }
      if (returnToRoster) {
        const retTab = __tmPlayerReturnSubtab || "tm-lineup";
        __tmActiveSubtab = retTab;
        document.querySelectorAll("#tmSubtabs .sh-subtab").forEach(b => b.classList.toggle("active", b.dataset.tmtab === retTab));
        ["tm-lineup", "tm-games", "tm-stats", "tm-roster"].forEach(id => {
          if ($(id)) $(id).classList.toggle("active", id === retTab);
        });
        __renderTeamDetailViews();
        setTimeout(() => window.scrollTo({ top: __tmLastScrollY, behavior: "auto" }), 20);
      }
    } else {
      if ($("teamDetailView")) $("teamDetailView").style.display = "none";
      if ($("teamsGridView")) $("teamsGridView").style.display = "block";
    }
  }

  function __tmHandleReselectTab() {
    if (__tmPlayerOpenInTeams) {
      __restorePlayerViewHome(true);
    } else if (__tmSelectedTeam) {
      __tmSelectedTeam = null;
      __tmStopLivePoll();
      if ($("teamDetailView")) $("teamDetailView").style.display = "none";
      if ($("teamsGridView")) $("teamsGridView").style.display = "block";
      __renderTeamsGrid();
    } else {
      __renderTeamsGrid();
    }
  }

  function __tmOnLiveGamesUpdated() {
    if (!$("tab-teams")?.classList.contains("active")) return;
    if (!__tmSelectedTeam) {
      __renderTeamsGrid();
    } else if (!__tmPlayerOpenInTeams) {
      __renderTeamLiveBanner(__tmSelectedTeam, __teamPageCache.get(__tmSelectedTeam.abbr));
    }
  }

  function __tmFindLiveGameInGlobal(teamAbbr) {
    if (!Array.isArray(gamesData)) return null;
    return gamesData.find(g =>
      g && g.gameState === "in" &&
      (__sameTeamCode(g.awayAbbr || g.away, teamAbbr) || __sameTeamCode(g.homeAbbr || g.home, teamAbbr))
    ) || null;
  }

  function __tmFindLiveGameForTeam(teamObj, teamData) {
    if (!teamObj) return null;
    const gLive = __tmFindLiveGameInGlobal(teamObj.abbr);
    const schedLive = (teamData?.schedule || []).find(g => g.state === "in") || null;
    if (!gLive && !schedLive) return null;

    const eventId = String(gLive?.eventId || schedLive?.eventId || "");
    const awayAbbr = __canonicalTeamAbbr(gLive?.awayAbbr || schedLive?.modalGameObj?.awayAbbr || "");
    const homeAbbr = __canonicalTeamAbbr(gLive?.homeAbbr || schedLive?.modalGameObj?.homeAbbr || "");
    const awayName = gLive?.away || schedLive?.modalGameObj?.away || awayAbbr;
    const homeName = gLive?.home || schedLive?.modalGameObj?.home || homeAbbr;
    const awayLogo = gLive?.awayLogo || schedLive?.modalGameObj?.awayLogo || getTeamLogoUrl(awayAbbr || awayName);
    const homeLogo = gLive?.homeLogo || schedLive?.modalGameObj?.homeLogo || getTeamLogoUrl(homeAbbr || homeName);

    let awayScore = null;
    let homeScore = null;
    if (gLive && gLive.scoreLine) {
      const m = String(gLive.scoreLine).match(/(\d+)\s*[–\-]\s*(\d+)/);
      if (m) {
        awayScore = Number(m[1]);
        homeScore = Number(m[2]);
      }
    }
    if ((awayScore === null || homeScore === null) && schedLive) {
      if (schedLive.isHome) {
        homeScore = schedLive.teamScore;
        awayScore = schedLive.oppScore;
      } else {
        awayScore = schedLive.teamScore;
        homeScore = schedLive.oppScore;
      }
    }

    return {
      eventId,
      awayAbbr,
      homeAbbr,
      awayName,
      homeName,
      awayLogo,
      homeLogo,
      awayScore: awayScore ?? 0,
      homeScore: homeScore ?? 0,
      clockLabel: gLive?.clockLabel || schedLive?.shortDetail || "LIVE",
      awayLinescores: Array.isArray(gLive?.awayLinescores) ? gLive.awayLinescores : [],
      homeLinescores: Array.isArray(gLive?.homeLinescores) ? gLive.homeLinescores : [],
      modalGameObj: gLive || schedLive?.modalGameObj || null
    };
  }

  async function __tmFetchLiveSummary(eventId, teamObj, force = false) {
    if (!eventId || !teamObj) return;
    const cached = __tmLiveSummaryCache.get(eventId);
    if (!force && cached && (cached.loading || (Date.now() - cached.ts) < 15000)) return;
    __tmLiveSummaryCache.set(eventId, { ts: cached?.ts || 0, loading: true, data: cached?.data || null });
    try {
      const sum = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${encodeURIComponent(eventId)}`);
      const comp = sum?.header?.competitions?.[0];
      const comps = Array.isArray(comp?.competitors) ? comp.competitors : [];
      const awayC = comps.find(c => c.homeAway === "away") || comps[0] || {};
      const homeC = comps.find(c => c.homeAway === "home") || comps[1] || {};
      const stType = comp?.status?.type?.state || "in";
      const clockLabel = comp?.status?.type?.shortDetail || comp?.status?.type?.detail || "LIVE";
      const awayScore = __tmExtractScoreNum(awayC.score);
      const homeScore = __tmExtractScoreNum(homeC.score);
      const awayLines = Array.isArray(awayC.linescores) ? awayC.linescores.map(x => x?.displayValue ?? x?.value ?? "-") : [];
      const homeLines = Array.isArray(homeC.linescores) ? homeC.linescores.map(x => x?.displayValue ?? x?.value ?? "-") : [];

      // Extrai top 3 pontuadores ao vivo do time selecionado
      const leaders = [];
      const bxTeams = Array.isArray(sum?.boxscore?.players) ? sum.boxscore.players : [];
      for (const bt of bxTeams) {
        const btAbbr = String(bt?.team?.abbreviation || "");
        if (!__sameTeamCode(btAbbr, teamObj.abbr)) continue;
        const stObj = Array.isArray(bt?.statistics) ? bt.statistics[0] : null;
        const lbls = Array.isArray(stObj?.labels) ? stObj.labels.map(x => String(x).toUpperCase()) : [];
        const iPts = lbls.indexOf("PTS");
        const iReb = lbls.indexOf("REB");
        const iAst = lbls.indexOf("AST");
        const iMin = lbls.indexOf("MIN");
        const rows = Array.isArray(stObj?.athletes) ? stObj.athletes : [];
        for (const r of rows) {
          const ath = r?.athlete;
          const stats = Array.isArray(r?.stats) ? r.stats : [];
          if (!ath || !stats.length) continue;
          const pts = iPts >= 0 ? (Number(stats[iPts]) || 0) : 0;
          const reb = iReb >= 0 ? (Number(stats[iReb]) || 0) : 0;
          const ast = iAst >= 0 ? (Number(stats[iAst]) || 0) : 0;
          const min = iMin >= 0 ? String(stats[iMin] || "0") : "";
          leaders.push({
            id: String(ath.id || ""),
            name: ath.shortName || ath.displayName || "Jogador",
            fullName: ath.displayName || ath.shortName || "Jogador",
            pos: ath.position?.abbreviation || "-",
            headshot: ath.headshot?.href || getPlayerHeadshotUrl(ath.id, ""),
            pts, reb, ast, min
          });
        }
      }
      leaders.sort((a, b) => b.pts - a.pts || b.reb - a.reb || b.ast - a.ast);

      const timeoutState = typeof __extractLiveTimeoutState === "function"
        ? __extractLiveTimeoutState(sum, null)
        : null;
      if (timeoutState && eventId) {
        __liveTimeoutStateCache.set(String(eventId), { ts: Date.now(), state: timeoutState });
      }

      __tmLiveSummaryCache.set(eventId, {
        ts: Date.now(),
        loading: false,
        data: {
          state: stType,
          clockLabel,
          awayScore,
          homeScore,
          awayLines,
          homeLines,
          leaders: leaders.slice(0, 3),
          timeoutState
        }
      });

      if (__tmSelectedTeam && __tmSelectedTeam.abbr === teamObj.abbr && !__tmPlayerOpenInTeams) {
        __renderTeamLiveBanner(__tmSelectedTeam, __teamPageCache.get(__tmSelectedTeam.abbr));
      }
    } catch (_) {
      __tmLiveSummaryCache.set(eventId, { ts: Date.now(), loading: false, data: cached?.data || null });
    }
  }

  function __renderTeamLiveBanner(teamObj, teamData) {
    const box = $("tmLiveBox");
    if (!box) return;
    const live = __tmFindLiveGameForTeam(teamObj, teamData);
    if (!live) {
      box.innerHTML = "";
      __tmStopLivePoll();
      return;
    }

    const sumEntry = live.eventId ? __tmLiveSummaryCache.get(live.eventId) : null;
    if (live.eventId && (!sumEntry || (!sumEntry.loading && (Date.now() - sumEntry.ts) >= 15000))) {
      __tmFetchLiveSummary(live.eventId, teamObj, false);
    }
    __tmStartLivePoll();

    const sData = sumEntry?.data || null;
    const awayScore = sData?.awayScore ?? live.awayScore;
    const homeScore = sData?.homeScore ?? live.homeScore;
    const clockLabel = sData?.clockLabel || live.clockLabel || "LIVE";
    const awayLines = (sData?.awayLines && sData.awayLines.length) ? sData.awayLines : live.awayLinescores;
    const homeLines = (sData?.homeLines && sData.homeLines.length) ? sData.homeLines : live.homeLinescores;
    const leaders = Array.isArray(sData?.leaders) ? sData.leaders : [];

    const awayShort = (live.awayName || live.awayAbbr).split(" ").slice(-1)[0] || live.awayAbbr;
    const homeShort = (live.homeName || live.homeAbbr).split(" ").slice(-1)[0] || live.homeAbbr;
    const awayLead = awayScore > homeScore ? "is-lead" : "";
    const homeLead = homeScore > awayScore ? "is-lead" : "";

    let qTableHtml = "";
    const maxQ = Math.max(awayLines.length, homeLines.length);
    if (maxQ > 0) {
      const cols = [];
      for (let q = 0; q < maxQ; q++) {
        cols.push(q < 4 ? `${q + 1}Q` : `OT${q - 3}`);
      }
      qTableHtml = `
        <table class="tm-live-qtable">
          <thead>
            <tr>
              <th>TIME</th>
              ${cols.map(c => `<th>${c}</th>`).join("")}
              <th>T</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${live.awayAbbr || awayShort}</td>
              ${cols.map((_, q) => `<td>${awayLines[q] ?? "-"}</td>`).join("")}
              <td>${awayScore}</td>
            </tr>
            <tr>
              <td>${live.homeAbbr || homeShort}</td>
              ${cols.map((_, q) => `<td>${homeLines[q] ?? "-"}</td>`).join("")}
              <td>${homeScore}</td>
            </tr>
          </tbody>
        </table>
      `;
    }

    const leadersHtml = leaders.length ? `
      <div style="font-size:10px; font-weight:800; color:#9CA3AF; text-transform:uppercase; letter-spacing:0.4px; margin-top:10px;">
        Destaques ao vivo (${teamObj.abbr}) • toque para abrir gráfico
      </div>
      <div class="tm-live-leaders">
        ${leaders.map((ld, idx) => `
          <button type="button" class="tm-live-leader-chip" data-tmlive-pl="${idx}">
            <span class="tm-live-leader-name">${ld.name}</span>
            <span class="tm-live-leader-stat">${ld.pts}P • ${ld.reb}R • ${ld.ast}A</span>
          </button>
        `).join("")}
      </div>
    ` : "";

    const tmToState = sData?.timeoutState || (live.eventId ? __liveTimeoutStateCache.get(String(live.eventId))?.state : null);
    const tmAwayRgb = typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(live.awayAbbr || live.awayName) : "239, 68, 68";
    const tmHomeRgb = typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(live.homeAbbr || live.homeName) : "59, 130, 246";
    const tmClockNice = __formatBroadcastClock(clockLabel, "in", tmToState, "LIVE");
    const tmClockCls = "";
    const tmDotsHtml = __buildLuxTimeoutDotsHtml(tmToState);

    box.innerHTML = `
      <div class="tm-live-card" style="--away-glow-rgb:${tmAwayRgb}; --home-glow-rgb:${tmHomeRgb};">
        <div class="tm-live-hdr" style="margin-bottom:8px;">
          <span class="tm-live-tag"><span class="gm-live-dot"></span>LIVE</span>
          <span style="font-size:11px; font-weight:700; color:#9CA3AF;">EUA, NBA</span>
        </div>
        <div class="md-lux-grid" style="margin-bottom:10px;">
          <div class="md-lux-side">
            ${live.awayLogo ? `<img class="md-lux-logo" style="width:52px; height:52px;" src="${live.awayLogo}" alt="${live.awayAbbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />` : ""}
            <div class="md-lux-name" style="font-size:13px;">${awayShort}</div>
            <div class="md-lux-rec" style="font-size:11px;">Fora</div>
          </div>
          <div class="md-lux-center" style="min-width:124px;">
            <div class="md-lux-clock ${tmClockCls}" style="font-size:13px;">${tmClockNice}</div>
            <div class="md-lux-score" style="font-size:32px;">
              <span class="${awayLead}">${awayScore}</span>
              <span class="md-lux-score-sep">-</span>
              <span class="${homeLead}">${homeScore}</span>
            </div>
            ${tmDotsHtml}
          </div>
          <div class="md-lux-side">
            ${live.homeLogo ? `<img class="md-lux-logo" style="width:52px; height:52px;" src="${live.homeLogo}" alt="${live.homeAbbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />` : ""}
            <div class="md-lux-name" style="font-size:13px;">${homeShort}</div>
            <div class="md-lux-rec" style="font-size:11px;">Casa</div>
          </div>
        </div>
        ${qTableHtml}
        ${leadersHtml}
        <button type="button" class="tm-live-open-btn" id="tmOpenLiveModalBtn">Ver Placar Completo &amp; Box Score LIVE ${ICO.arrowRight}</button>
      </div>
    `;

    const openLiveBtn = $("tmOpenLiveModalBtn");
    if (openLiveBtn && live.modalGameObj && typeof openMatchDetailModal === "function") {
      openLiveBtn.onclick = () => openMatchDetailModal(live.modalGameObj, false);
    }
    box.querySelectorAll("[data-tmlive-pl]").forEach(btn => {
      btn.onclick = () => {
        const ld = leaders[Number(btn.dataset.tmlivePl)];
        if (!ld) return;
        __mountPlayerViewInTeams(teamObj, {
          id: ld.id,
          name: ld.fullName,
          team: teamObj.abbr,
          pos: ld.pos,
          headshot: ld.headshot
        });
      };
    });
  }

  function __tmParseScheduleEvent(ev, teamObj) {
    const comp = Array.isArray(ev?.competitions) ? ev.competitions[0] : null;
    const comps = Array.isArray(comp?.competitors) ? comp.competitors : [];
    const away = comps.find(c => c.homeAway === "away") || comps[0] || {};
    const home = comps.find(c => c.homeAway === "home") || comps[1] || {};
    const stObj = comp?.status || ev?.status || {};
    const stType = stObj?.type?.state || "pre";
    const shortDetail = stObj?.type?.shortDetail || "";
    const dt = new Date(ev.date || comp?.date || Date.now());
    const brtDayIso = isNaN(dt.getTime()) ? "" : dt.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
    const ddmm = brtDayIso ? `${brtDayIso.slice(8, 10)}/${brtDayIso.slice(5, 7)}` : "--/--";
    const timeBRT = isNaN(dt.getTime())
      ? "--:--"
      : dt.toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });

    const awayAbbr = __canonicalTeamAbbr(away?.team?.abbreviation || away?.team?.displayName || "");
    const homeAbbr = __canonicalTeamAbbr(home?.team?.abbreviation || home?.team?.displayName || "");
    const awayName = away?.team?.displayName || away?.team?.shortDisplayName || awayAbbr || "Visitante";
    const homeName = home?.team?.displayName || home?.team?.shortDisplayName || homeAbbr || "Mandante";
    const awayScore = __tmExtractScoreNum(away?.score);
    const homeScore = __tmExtractScoreNum(home?.score);

    const isHome = __sameTeamCode(homeAbbr || homeName, teamObj.abbr);
    const oppAbbr = isHome ? awayAbbr : homeAbbr;
    const oppName = isHome ? awayName : homeName;
    const oppLogo = isHome
      ? (away?.team?.logos?.[0]?.href || away?.team?.logo || getTeamLogoUrl(awayAbbr || awayName))
      : (home?.team?.logos?.[0]?.href || home?.team?.logo || getTeamLogoUrl(homeAbbr || homeName));
    const teamScore = isHome ? homeScore : awayScore;
    const oppScore = isHome ? awayScore : homeScore;

    let result = "";
    if (stType === "post" && teamScore !== null && oppScore !== null) {
      result = teamScore > oppScore ? "W" : "L";
    }

    const modalGameObj = {
      id: `tm-${teamObj.abbr}-${ev.id}`,
      eventId: String(ev.id || ""),
      brtDayIso,
      dateBucket: brtDayIso === getBrtDateInfo(0).iso ? "today" : (brtDayIso === getBrtDateInfo(1).iso ? "tomorrow" : "month"),
      timeBRT: `${timeBRT} BRT`,
      gameState: stType,
      scoreLine: (stType !== "pre" && awayScore !== null && homeScore !== null) ? `${awayScore} – ${homeScore}` : "",
      clockLabel: shortDetail,
      liveScore: (stType !== "pre" && awayScore !== null && homeScore !== null) ? `${awayScore}–${homeScore} (${shortDetail})` : "",
      away: awayName,
      home: homeName,
      awayAbbr,
      homeAbbr,
      awayId: String(away?.team?.id || ""),
      homeId: String(home?.team?.id || ""),
      awayLogo: away?.team?.logos?.[0]?.href || away?.team?.logo || getTeamLogoUrl(awayAbbr || awayName),
      homeLogo: home?.team?.logos?.[0]?.href || home?.team?.logo || getTeamLogoUrl(homeAbbr || homeName),
      awayLinescores: [],
      homeLinescores: [],
      spread: "N/D",
      spreadNum: 0,
      ou: "N/D",
      b2b: false,
      pace: `Temporada regular NBA (${shortDetail || timeBRT}).`,
      injuries: "Toque em um atleta para ver o histórico detalhado.",
      blowoutNote: "",
      props: []
    };

    return {
      eventId: String(ev.id || ""),
      ts: isNaN(dt.getTime()) ? 0 : dt.getTime(),
      brtDayIso,
      ddmm,
      timeBRT,
      state: stType,
      shortDetail,
      isHome,
      oppAbbr,
      oppName,
      oppLogo,
      teamScore,
      oppScore,
      result,
      modalGameObj
    };
  }

  function __tmExtractRosterAthletes(data, teamObj) {
    if (!data) return [];
    let rawList = [];
    if (Array.isArray(data.athletes)) {
      data.athletes.forEach(item => {
        if (item && Array.isArray(item.items)) {
          rawList.push(...item.items);
        } else if (item && item.id) {
          rawList.push(item);
        }
      });
    }
    const seen = new Set();
    return rawList.filter(a => {
      const id = String(a.id || "");
      if (!id || seen.has(id)) return false;
      seen.add(id);
      return true;
    }).map(a => {
      const inj = Array.isArray(a.injuries) && a.injuries.length ? a.injuries[0] : null;
      const injRaw = String(inj?.status || inj?.type?.description || "").trim();
      const injLow = injRaw.toLowerCase();
      let injBadgeCls = "badge-green";
      let injLabel = "ATIVO";
      let isInjured = false;
      if (injRaw) {
        isInjured = true;
        if (injLow.includes("out") || injLow.includes("susp") || injLow.includes("inj")) {
          injBadgeCls = "badge-red";
          injLabel = "FORA";
        } else if (injLow.includes("doubt")) {
          injBadgeCls = "badge-red";
          injLabel = "IMPROVÁVEL";
        } else if (injLow.includes("day") || injLow.includes("quest")) {
          injBadgeCls = "badge-amber";
          injLabel = "DÚVIDA";
        } else if (injLow.includes("prob")) {
          injBadgeCls = "badge-blue";
          injLabel = "PROVÁVEL";
        } else {
          injBadgeCls = "badge-amber";
          injLabel = injRaw.slice(0, 12).toUpperCase();
        }
      }
      const posAbbr = String(a.position?.abbreviation || a.position?.name || "-").toUpperCase();
      const posBkt = __mapPosBucket(posAbbr);
      return {
        id: String(a.id),
        name: a.displayName || a.fullName || "Jogador",
        jersey: a.jersey ? `#${a.jersey}` : "",
        pos: posAbbr,
        posBkt,
        height: a.displayHeight || "",
        age: a.age ? `${a.age} anos` : "",
        headshot: a.headshot?.href || getPlayerHeadshotUrl(a.id, ""),
        team: teamObj.abbr,
        isInjured,
        injLabel,
        injBadgeCls,
        injDetail: inj?.shortComment || inj?.longComment || injRaw
      };
    });
  }

  function __tmExtractStatMap(statsData) {
    const map = {};
    const cats = statsData?.results?.stats?.categories
      || statsData?.splits?.categories
      || statsData?.team?.record?.items
      || [];
    if (Array.isArray(cats)) {
      cats.forEach(cat => {
        const list = Array.isArray(cat?.stats) ? cat.stats : [];
        list.forEach(st => {
          if (!st || !st.name) return;
          map[st.name] = {
            val: st.displayValue !== undefined ? String(st.displayValue) : (st.value !== undefined ? Number(st.value).toFixed(1) : "-"),
            num: Number(st.value),
            rank: st.rankDisplayValue || (st.rank ? `#${st.rank}` : "")
          };
        });
      });
    }
    return map;
  }

  let __tmTodayOnlyFilter = false;

  function __tmFindTodayGameInGlobal(teamAbbr) {
    if (!Array.isArray(gamesData)) return null;
    const d0Iso = typeof getBrtDateInfo === "function" ? getBrtDateInfo(0).iso : "";
    return gamesData.find(g => {
      if (!g) return false;
      const matchesTeam = __sameTeamCode(g.awayAbbr || g.away, teamAbbr) || __sameTeamCode(g.homeAbbr || g.home, teamAbbr);
      if (!matchesTeam) return false;
      if (g.gameState === "in") return true;
      return (d0Iso && g.brtDayIso === d0Iso) || g.dateBucket === "today";
    }) || null;
  }

  function __tmDisplayNick(teamObj) {
    if (!teamObj || !teamObj.name) return "";
    if (/trail blazers/i.test(teamObj.name)) return "Blazers";
    return teamObj.name.split(" ").slice(-1)[0] || teamObj.name;
  }

  function __renderTeamsGrid() {
    __renderFavTeamsStrip();
    const grid = $("tmTeamsGrid");
    if (!grid) return;

    if ($("tmClearSearch")) {
      $("tmClearSearch").classList.toggle("show", Boolean((__tmSearchQuery || "").trim()));
    }

    const todayTeamSet = new Set();
    let anyLiveGlobal = false;
    NBA_TEAMS.forEach(t => {
      const gm = __tmFindTodayGameInGlobal(t.abbr);
      if (gm) {
        todayTeamSet.add(t.abbr);
        if (gm.gameState === "in") anyLiveGlobal = true;
      }
    });

    const todayBtn = $("tmTodayOnlyBtn");
    const todayTxt = $("tmTodayBtnTxt");
    if (todayBtn) {
      todayBtn.style.display = todayTeamSet.size > 0 ? "inline-flex" : "none";
      todayBtn.classList.toggle("active", __tmTodayOnlyFilter);
      todayBtn.classList.toggle("has-live", anyLiveGlobal);
      if (todayTxt) {
        todayTxt.textContent = `Hoje (${todayTeamSet.size})`;
      }
    }
    if (todayTeamSet.size === 0) __tmTodayOnlyFilter = false;

    const q = normName(__tmSearchQuery);
    const filtered = NBA_TEAMS.filter(t => {
      const isEast = __NBA_EAST_SET.has(t.abbr);
      if (__tmConfFilter === "east" && !isEast) return false;
      if (__tmConfFilter === "west" && isEast) return false;
      if (__tmTodayOnlyFilter && !todayTeamSet.has(t.abbr)) return false;
      if (q) {
        const hay = normName(`${t.name} ${t.abbr} ${(t.aliases || []).join(" ")}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if ($("tmCountBadge")) {
      $("tmCountBadge").textContent = `${filtered.length} ${filtered.length === 1 ? "time" : "times"}`;
    }

    if (!filtered.length) {
      grid.innerHTML = __tmSearchQuery
        ? __ssState({
            icon: "search",
            title: "Nenhum time encontrado",
            text: `Nenhum time corresponde a "${__tmSearchQuery}". Tente outro nome ou sigla.`,
            action: "clear-tm-search",
            actionLabel: "Limpar busca",
            className: "ss-state-grid"
          })
        : __ssState({
            icon: "shield",
            title: "Nenhum time neste filtro",
            text: "Ajuste a conferência ou limpe os filtros para ver todos os times.",
            className: "ss-state-grid"
          });
      return;
    }

    grid.innerHTML = filtered.map(t => {
      const nick = __tmDisplayNick(t);
      const logo = getTeamLogoUrl(t);
      const tileRgb = typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(t.abbr) : "148, 163, 184";
      const liveGm = __tmFindLiveGameInGlobal(t.abbr);
      const todayGm = liveGm || __tmFindTodayGameInGlobal(t.abbr);
      const livePill = liveGm ? `<span class="tm-tile-live-pill"><i></i>LIVE</span>` : "";
      const favDot = __isTeamFavorited(t.abbr) ? `<span class="tm-tile-fav-dot" aria-label="Favorito">${ICO.star}</span>` : "";

      let subCls = "";
      let subTxt = t.abbr;
      if (liveGm) {
        subCls = "is-live-sc";
        subTxt = liveGm.scoreLine || `${t.abbr} • LIVE`;
      } else if (todayGm && todayGm.gameState === "pre") {
        const hhmm = (todayGm.timeBRT || "").replace(/\s*BRT$/i, "").trim();
        subCls = "is-today";
        subTxt = hhmm ? `${t.abbr} • ${hhmm}` : `${t.abbr} • Hoje`;
      }

      return `
        <button type="button" class="tm-tile ${liveGm ? 'is-live' : ''}" style="--tile-rgb:${tileRgb};" data-tm-open="${t.abbr}">
          ${favDot}
          ${livePill}
          <img class="tm-tile-logo" src="${logo}" alt="${t.abbr}" loading="lazy" onerror="this.style.visibility='hidden'" />
          <span class="tm-tile-nick">${nick}</span>
          <span class="tm-tile-sub ${subCls}">${subTxt}</span>
        </button>
      `;
    }).join("");

    grid.querySelectorAll("[data-tm-open]").forEach(btn => {
      btn.onclick = () => {
        const tm = NBA_TEAMS.find(x => x.abbr === btn.dataset.tmOpen);
        if (tm) __openTeamDetail(tm, false, btn.querySelector(".tm-tile-logo"));
      };
    });
  }

  function __tmComputeAveragesFromGames(games) {
    const list = Array.isArray(games) ? games.filter(g => g && ((g.min || 0) > 0 || (g.pts || 0) > 0 || (g.reb || 0) > 0 || (g.ast || 0) > 0)) : [];
    if (!list.length) return null;
    const calc = (slice) => {
      if (!slice.length) return { pts: 0, reb: 0, ast: 0, min: 0, three: 0, gp: 0 };
      const n = slice.length;
      return {
        pts: slice.reduce((s, g) => s + (g.pts || 0), 0) / n,
        reb: slice.reduce((s, g) => s + (g.reb || 0), 0) / n,
        ast: slice.reduce((s, g) => s + (g.ast || 0), 0) / n,
        min: slice.reduce((s, g) => s + (g.min || 0), 0) / n,
        three: slice.reduce((s, g) => s + (g.tpm || 0), 0) / n,
        gp: n
      };
    };
    return {
      gp: list.length,
      season: calc(list),
      l10: calc(list.slice(0, 10)),
      l5: calc(list.slice(0, 5))
    };
  }

  function __tmFetchJsonWithTimeout(url, timeoutMs = 8000) {
    return new Promise((resolve, reject) => {
      let finished = false;
      const timer = setTimeout(() => {
        if (!finished) {
          finished = true;
          reject(new Error("timeout"));
        }
      }, timeoutMs);
      fetchFreshJson(url).then((data) => {
        if (!finished) {
          finished = true;
          clearTimeout(timer);
          resolve(data);
        }
      }).catch((err) => {
        if (!finished) {
          finished = true;
          clearTimeout(timer);
          reject(err);
        }
      });
    });
  }

  function __tmSeedRosterAveragesFromCache(entry) {
    if (!entry || !Array.isArray(entry.roster)) return;
    entry.roster.forEach(pl => {
      if (pl.avgLoaded && pl.avgStats) return;
      const cached = typeof findCachedPlayerByIdOrName === "function"
        ? findCachedPlayerByIdOrName(pl.id, pl.name)
        : null;
      if (cached && Array.isArray(cached.games) && cached.games.length > 0) {
        pl.avgStats = __tmComputeAveragesFromGames(cached.games);
        pl.avgLoaded = true;
      }
    });
  }

  async function __loadTeamRosterAverages(teamObj, entry, force = false) {
    if (!teamObj || !entry || !Array.isArray(entry.roster) || !entry.roster.length) return;
    if (entry.rosterAvgLoading && !force) return;

    const myGen = (entry.rosterAvgGen || 0) + 1;
    entry.rosterAvgGen = myGen;

    if (!force) {
      __tmSeedRosterAveragesFromCache(entry);
    }
    const pending = entry.roster.filter(pl => force || !pl.avgLoaded);
    if (!pending.length) {
      entry.rosterAvgLoading = false;
      entry.rosterAvgDone = entry.roster.length;
      entry.rosterAvgTotal = entry.roster.length;
      return;
    }

    entry.rosterAvgLoading = true;
    entry.rosterAvgTotal = entry.roster.length;
    entry.rosterAvgDone = entry.roster.length - pending.length;
    if (__tmSelectedTeam && __tmSelectedTeam.abbr === teamObj.abbr && !__tmPlayerOpenInTeams) {
      __renderTeamDetailViews();
    }

    try {
      const batchSize = 5;
      for (let i = 0; i < pending.length; i += batchSize) {
        if (entry.rosterAvgGen !== myGen) return;
        const batch = pending.slice(i, i + batchSize);
        await Promise.allSettled(batch.map(async (pl) => {
          let computedAvg = null;
          try {
            const logData = await __tmFetchJsonWithTimeout(
              `https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/athletes/${encodeURIComponent(pl.id)}/gamelog`,
              8000
            );
            const parsed = (logData && typeof parseEspnGamelogEvents === "function")
              ? parseEspnGamelogEvents(logData)
              : [];
            parsed.sort((a, b) => (b.rawDate || 0) - (a.rawDate || 0));
            if (parsed.length > 0) {
              computedAvg = __tmComputeAveragesFromGames(parsed);
              playerGamelogCache.set(String(pl.id), {
                id: String(pl.id),
                name: pl.name,
                team: teamObj.abbr,
                pos: pl.pos,
                jersey: pl.jersey ? pl.jersey.replace(/^#/, "") : "",
                height: pl.height || "",
                status: pl.isInjured ? pl.injLabel : "Active",
                statusDetail: pl.injDetail || "Sem lesão registrada no relatório oficial.",
                headshot: pl.headshot || "",
                teammatesOut: [],
                oppInfo: "Verifique o confronto na aba Jogos.",
                spread: 0,
                b2b: false,
                games: parsed
              });
            }
          } catch (_) {
            // Mantém fallback caso já exista em cache
            const prevCached = typeof findCachedPlayerByIdOrName === "function"
              ? findCachedPlayerByIdOrName(pl.id, pl.name)
              : null;
            if (prevCached && Array.isArray(prevCached.games) && prevCached.games.length > 0) {
              computedAvg = __tmComputeAveragesFromGames(prevCached.games);
            }
          } finally {
            pl.avgStats = computedAvg;
            pl.avgLoaded = true;
            // Garante sincronia também caso entry.roster tenha sido recriado durante a busca
            if (Array.isArray(entry.roster)) {
              const liveRef = entry.roster.find(x => String(x.id) === String(pl.id));
              if (liveRef && liveRef !== pl) {
                liveRef.avgStats = computedAvg;
                liveRef.avgLoaded = true;
              }
            }
            entry.rosterAvgDone = Math.min(entry.rosterAvgTotal, (entry.rosterAvgDone || 0) + 1);
          }
        }));

        if (entry.rosterAvgGen !== myGen) return;
        if (__tmSelectedTeam && __tmSelectedTeam.abbr === teamObj.abbr && !__tmPlayerOpenInTeams) {
          __renderTeamDetailViews();
        }
      }
    } finally {
      if (entry.rosterAvgGen === myGen) {
        entry.rosterAvgLoading = false;
        __tmSeedRosterAveragesFromCache(entry);
        const stillMissing = Array.isArray(entry.roster) && entry.roster.some(pl => !pl.avgLoaded);
        if (__tmSelectedTeam && __tmSelectedTeam.abbr === teamObj.abbr && !__tmPlayerOpenInTeams) {
          __renderTeamDetailViews();
        }
        if (stillMissing && !force) {
          setTimeout(() => __loadTeamRosterAverages(teamObj, entry, false), 150);
        }
      }
    }
  }


  // ===== MOTOR DE ESCALAÇÃO PROVÁVEL (QUADRA LARANJA + BANCO — v17) =====
  const __TM_COURT_SLOTS = [
    { key: "PF", left: 31, top: 27 },
    { key: "C",  left: 61, top: 19 },
    { key: "SF", left: 79, top: 47 },
    { key: "SG", left: 23, top: 61 },
    { key: "PG", left: 60, top: 76 }
  ];

  function __tmExtractDepthChartSlots(dcData) {
    const slots = { PG: [], SG: [], SF: [], PF: [], C: [] };
    if (!dcData) return slots;
    const charts = Array.isArray(dcData.depthchart) ? dcData.depthchart : (dcData.positions ? [dcData] : []);
    for (const ch of charts) {
      const posObj = ch?.positions || {};
      Object.entries(posObj).forEach(([k, v]) => {
        const ab = String(v?.position?.abbreviation || k || "").toUpperCase();
        const targetKey = ["PG", "SG", "SF", "PF", "C"].includes(ab) ? ab : null;
        if (!targetKey) return;
        const aths = Array.isArray(v?.athletes) ? v.athletes : [];
        aths.forEach(a => {
          const id = String(a?.id || a?.athlete?.id || "");
          const nm = a?.displayName || a?.athlete?.displayName || "";
          if (id || nm) {
            slots[targetKey].push({ id, name: nm });
          }
        });
      });
    }
    return slots;
  }

  function __tmExtractBoxscoreStarters(sumData, teamObj) {
    const starters = [];
    const bxTeams = Array.isArray(sumData?.boxscore?.players) ? sumData.boxscore.players : [];
    for (const bt of bxTeams) {
      const btAbbr = String(bt?.team?.abbreviation || "");
      if (!__sameTeamCode(btAbbr, teamObj.abbr)) continue;
      const stObj = Array.isArray(bt?.statistics) ? bt.statistics[0] : null;
      const rows = Array.isArray(stObj?.athletes) ? stObj.athletes : [];
      for (const r of rows) {
        if (r?.starter) {
          const ath = r.athlete || {};
          starters.push({
            id: String(ath.id || ""),
            name: ath.displayName || ath.shortName || "",
            pos: String(ath.position?.abbreviation || "").toUpperCase(),
            headshot: ath.headshot?.href || getPlayerHeadshotUrl(ath.id, "")
          });
        }
      }
    }
    return starters;
  }

  async function __tmLoadLineupExtra(teamObj, teamEntry, force = false) {
    if (!teamObj) return null;
    const cached = __tmLineupExtraCache.get(teamObj.abbr);
    if (!force && cached && (cached.loading || (Date.now() - cached.ts) < 10 * 60 * 1000)) {
      return cached;
    }
    const extra = cached || { ts: 0, loading: true, depthSlots: { PG: [], SG: [], SF: [], PF: [], C: [] }, lastStarters: [], isConfirmed: false };
    extra.loading = true;
    __tmLineupExtraCache.set(teamObj.abbr, extra);

    const sched = Array.isArray(teamEntry?.schedule) ? teamEntry.schedule : [];
    const liveGm = sched.find(g => g.state === "in");
    const lastFin = sched.filter(g => g.state === "post").sort((a, b) => b.ts - a.ts)[0];
    const targetEvId = liveGm?.eventId || lastFin?.eventId || "";

    try {
      const reqs = [
        fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${teamObj.espn}/depthchart`)
      ];
      if (targetEvId) {
        reqs.push(fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event=${encodeURIComponent(targetEvId)}`));
      }
      const [dcRes, sumRes] = await Promise.allSettled(reqs);
      if (dcRes && dcRes.status === "fulfilled" && dcRes.value) {
        extra.depthSlots = __tmExtractDepthChartSlots(dcRes.value);
      }
      if (sumRes && sumRes.status === "fulfilled" && sumRes.value) {
        const st = __tmExtractBoxscoreStarters(sumRes.value, teamObj);
        if (st.length >= 3) {
          extra.lastStarters = st;
          extra.isConfirmed = Boolean(liveGm && st.length === 5);
        }
      }
      extra.ts = Date.now();
    } catch (_) {
    } finally {
      extra.loading = false;
      __tmLineupExtraCache.set(teamObj.abbr, extra);
      if (__tmSelectedTeam && !__tmPlayerOpenInTeams) {
        __renderTeamLineupView();
      }
    }
    return extra;
  }

  function __tmShortCourtLastName(fullName) {
    const parts = String(fullName || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "";
    const suffixes = new Set(["JR.", "JR", "SR.", "SR", "II", "III", "IV", "V"]);
    let last = parts[parts.length - 1];
    if (parts.length >= 2 && suffixes.has(last.toUpperCase())) {
      last = parts[parts.length - 2];
    }
    return last.length > 9 ? (last.slice(0, 6) + "...") : last;
  }

  function __tmIsPlayerOut(pl) {
    if (!pl) return false;
    return pl.isInjured && (pl.injLabel === "FORA" || pl.injLabel === "IMPROVÁVEL");
  }

  function __tmBuildProbableLineup(teamObj, entry, extra) {
    const roster = Array.isArray(entry?.roster) ? entry.roster : [];
    const byId = new Map();
    const byNorm = new Map();
    roster.forEach(pl => {
      if (pl.id) byId.set(String(pl.id), pl);
      if (pl.name) byNorm.set(normName(pl.name), pl);
    });

    const resolveRosterPlayer = (ref) => {
      if (!ref) return null;
      const byI = ref.id ? byId.get(String(ref.id)) : null;
      if (byI) return byI;
      const byN = ref.name ? byNorm.get(normName(ref.name)) : null;
      if (byN) return byN;
      return null;
    };

    const slotsOrder = ["PG", "SG", "SF", "PF", "C"];
    const depthSlots = extra?.depthSlots || { PG: [], SG: [], SF: [], PF: [], C: [] };
    const lastStarters = Array.isArray(extra?.lastStarters) ? extra.lastStarters : [];

    // Mapa de qual posição do depth chart cada jogador ocupa preferencialmente
    const playerDepthPos = new Map();
    slotsOrder.forEach(slKey => {
      (depthSlots[slKey] || []).forEach((ref, idx) => {
        const rp = resolveRosterPlayer(ref);
        const pid = rp?.id || ref.id;
        if (pid && !playerDepthPos.has(pid)) {
          playerDepthPos.set(pid, { pos: slKey, depthIdx: idx });
        }
      });
    });

    const assigned = { PG: null, SG: null, SF: null, PF: null, C: null };
    const usedIds = new Set();

    const preferredSlotsFor = (pl) => {
      const dp = playerDepthPos.get(pl.id)?.pos;
      const rawPos = String(pl.pos || "").toUpperCase();
      const prefs = [];
      if (dp) prefs.push(dp);
      if (slotsOrder.includes(rawPos)) prefs.push(rawPos);
      if (rawPos === "G" || rawPos === "PG") prefs.push("PG", "SG", "SF");
      else if (rawPos === "SG") prefs.push("SG", "PG", "SF");
      else if (rawPos === "SF") prefs.push("SF", "SG", "PF");
      else if (rawPos === "F" || rawPos === "PF") prefs.push("PF", "SF", "C");
      else if (rawPos === "C") prefs.push("C", "PF", "SF");
      slotsOrder.forEach(k => { if (!prefs.includes(k)) prefs.push(k); });
      return prefs;
    };

    const placePlayer = (pl, forcedSlot = null) => {
      if (!pl || !pl.id || usedIds.has(pl.id)) return false;
      if (forcedSlot && !assigned[forcedSlot]) {
        assigned[forcedSlot] = pl;
        usedIds.add(pl.id);
        return true;
      }
      const prefs = preferredSlotsFor(pl);
      for (const s of prefs) {
        if (!assigned[s]) {
          assigned[s] = pl;
          usedIds.add(pl.id);
          return true;
        }
      }
      return false;
    };

    // 1. Prioridade: titulares reais do jogo ao vivo (confirmados) ou do último jogo (filtrando quem está OUT)
    const activeLastStarters = [];
    lastStarters.forEach(ref => {
      const rp = resolveRosterPlayer(ref);
      const cand = rp || {
        id: ref.id,
        name: ref.name,
        pos: ref.pos || "-",
        headshot: ref.headshot || getPlayerHeadshotUrl(ref.id, ""),
        team: teamObj.abbr,
        isInjured: false,
        injLabel: "ATIVO"
      };
      if (extra?.isConfirmed || !__tmIsPlayerOut(cand)) {
        activeLastStarters.push(cand);
      }
    });

    // Primeiro aloca quem tem posição exata clara (C, PG, PF, SF, SG), depois flexíveis
    activeLastStarters.sort((a, b) => {
      const sa = slotsOrder.includes(String(a.pos || "").toUpperCase()) || playerDepthPos.has(a.id) ? 0 : 1;
      const sb = slotsOrder.includes(String(b.pos || "").toUpperCase()) || playerDepthPos.has(b.id) ? 0 : 1;
      return sa - sb;
    });
    activeLastStarters.slice(0, 5).forEach(pl => placePlayer(pl));

    // 2. Preenche vagas restantes pelo Depth Chart oficial (pulando atletas OUT)
    slotsOrder.forEach(slKey => {
      if (assigned[slKey]) return;
      for (const ref of (depthSlots[slKey] || [])) {
        const rp = resolveRosterPlayer(ref);
        if (!rp || usedIds.has(rp.id) || __tmIsPlayerOut(rp)) continue;
        if (placePlayer(rp, slKey)) break;
      }
    });

    // 3. Fallback: maiores minutos/pontos ativos do elenco
    const rankedActive = roster
      .filter(pl => !usedIds.has(pl.id) && !__tmIsPlayerOut(pl))
      .sort((a, b) => {
        const ma = a.avgStats?.season?.min || a.avgStats?.season?.pts || 0;
        const mb = b.avgStats?.season?.min || b.avgStats?.season?.pts || 0;
        return mb - ma;
      });
    slotsOrder.forEach(slKey => {
      if (assigned[slKey]) return;
      const pick = rankedActive.find(pl => !usedIds.has(pl.id));
      if (pick) placePlayer(pick, slKey);
    });

    // Monta o BANCO: todos do elenco que não estão nos 5 titulares (OUT primeiro, depois GTD/DÚVIDA, depois ativos)
    const injPriority = (pl) => {
      if (__tmIsPlayerOut(pl)) return 0;
      if (pl.isInjured && pl.injLabel === "DÚVIDA") return 1;
      if (pl.isInjured && pl.injLabel === "PROVÁVEL") return 2;
      return 3;
    };
    const bench = roster
      .filter(pl => !usedIds.has(pl.id))
      .sort((a, b) => {
        const pa = injPriority(a);
        const pb = injPriority(b);
        if (pa !== pb) return pa - pb;
        const ma = a.avgStats?.season?.min || a.avgStats?.season?.pts || 0;
        const mb = b.avgStats?.season?.min || b.avgStats?.season?.pts || 0;
        if (mb !== ma) return mb - ma;
        return a.name.localeCompare(b.name);
      });

    return {
      isConfirmed: Boolean(extra?.isConfirmed),
      starters: assigned,
      bench
    };
  }

  function __tmGetNextOpponentTeamObj(teamObj, entry) {
    const sched = Array.isArray(entry?.schedule) ? entry.schedule : [];
    const liveGm = sched.find(g => g.state === "in");
    const nextPre = sched.filter(g => g.state === "pre").sort((a, b) => a.ts - b.ts)[0];
    const target = liveGm || nextPre;
    if (target) {
      const oppTm = getTeamByAbbr(target.oppAbbr) || (typeof findTeamInText === "function" ? findTeamInText(target.oppName) : null);
      return {
        teamObj: oppTm || { abbr: target.oppAbbr || "NBA", espn: (target.oppAbbr || "nba").toLowerCase(), name: target.oppName || "Adversário" },
        game: target
      };
    }
    // Fallback usando __findNextGameForTeam
    const gm = typeof __findNextGameForTeam === "function" ? __findNextGameForTeam(teamObj.abbr) : null;
    if (!gm) return null;
    const isAway = __sameTeamCode(gm.awayAbbr || gm.away, teamObj.abbr);
    const oppAbbr = isAway ? gm.homeAbbr : gm.awayAbbr;
    const oppName = isAway ? gm.home : gm.away;
    const oppTm = getTeamByAbbr(oppAbbr) || (typeof findTeamInText === "function" ? findTeamInText(oppName) : null);
    return {
      teamObj: oppTm || { abbr: oppAbbr || "NBA", espn: (oppAbbr || "nba").toLowerCase(), name: oppName || "Adversário" },
      game: {
        isHome: !isAway,
        brtDayIso: gm.brtDayIso,
        timeBRT: (gm.timeBRT || "").replace(/\s*BRT/i, "").trim(),
        state: gm.gameState || "pre",
        shortDetail: gm.clockLabel || "",
        liveScore: gm.liveScore || ""
      }
    };
  }

  function __renderTeamLineupView() {
    const bodyEl = $("tmLineupBody");
    if (!bodyEl || !__tmSelectedTeam) return;

    const mainTm = __tmSelectedTeam;
    const mainData = __teamPageCache.get(mainTm.abbr) || { loading: true, roster: [], schedule: [] };
    const nextOppWrap = __tmGetNextOpponentTeamObj(mainTm, mainData);
    const oppTm = nextOppWrap?.teamObj || null;

    if (!oppTm && __tmLineupSide === "opp") __tmLineupSide = "team";
    const activeTm = (__tmLineupSide === "opp" && oppTm) ? oppTm : mainTm;

    // Garante dados + depth chart + titulares do time exibido atualmente
    let activeEntry = __teamPageCache.get(activeTm.abbr);
    if (!activeEntry) {
      __loadTeamData(activeTm, false);
      activeEntry = __teamPageCache.get(activeTm.abbr) || { loading: true, roster: [], schedule: [] };
    }
    let activeExtra = __tmLineupExtraCache.get(activeTm.abbr);
    if (!activeEntry.loading && (!activeExtra || (!activeExtra.loading && (Date.now() - activeExtra.ts) >= 10 * 60 * 1000))) {
      __tmLoadLineupExtra(activeTm, activeEntry, false);
      activeExtra = __tmLineupExtraCache.get(activeTm.abbr);
    }

    const courtIconSvg = `<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/><circle cx="12" cy="12" r="3"/></svg>`;

    const switcherHtml = `
      <div class="tm-ln-switcher ${oppTm ? "" : "single"}">
        <button type="button" class="tm-ln-switch-btn ${__tmLineupSide === "team" ? "active" : ""}" data-lnside="team">
          <img src="${getTeamLogoUrl(mainTm)}" alt="${mainTm.abbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />
          <span>${mainTm.name}</span>
        </button>
        ${oppTm ? `
          <button type="button" class="tm-ln-switch-btn ${__tmLineupSide === "opp" ? "active" : ""}" data-lnside="opp">
            <img src="${getTeamLogoUrl(oppTm)}" alt="${oppTm.abbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />
            <span>${oppTm.name}</span>
          </button>
        ` : ""}
      </div>
    `;

    const isLoadingLineup = (activeEntry.loading && !activeEntry.roster?.length) || (activeExtra?.loading && !activeEntry.roster?.length);
    if (isLoadingLineup) {
      bodyEl.innerHTML = `
        <div class="tm-ln-title-row">${courtIconSvg}<span>ESCALAÇÃO PROVÁVEL</span></div>
        ${switcherHtml}
        ${__ssSkeleton("roster", `Montando escalação provável de ${activeTm.name}...`)}
      `;
      bodyEl.querySelectorAll("[data-lnside]").forEach(btn => {
        btn.onclick = () => {
          __tmLineupSide = btn.dataset.lnside || "team";
          __renderTeamLineupView();
        };
      });
      return;
    }

    const lineup = __tmBuildProbableLineup(activeTm, activeEntry, activeExtra);
    const statusBadge = lineup.isConfirmed
      ? `<span class="tm-ln-status-pill is-conf">Confirmada</span>`
      : `<span class="tm-ln-status-pill is-prob">Provável</span>`;

    const courtSvgLines = `
      <svg class="tm-court-svg" viewBox="0 0 360 280" preserveAspectRatio="none">
        <!-- Borda superior / linha de fundo -->
        <line x1="0" y1="2" x2="360" y2="2" stroke="rgba(255,255,255,0.65)" stroke-width="2" />
        <!-- Tabela e aro -->
        <line x1="154" y1="16" x2="206" y2="16" stroke="rgba(255,255,255,0.85)" stroke-width="2.5" />
        <circle cx="180" cy="24" r="7" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" />
        <!-- Garrafão (Paint) -->
        <rect x="122" y="2" width="116" height="106" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="2" />
        <!-- Arco restrito -->
        <path d="M 158 24 A 22 22 0 0 0 202 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.6" />
        <!-- Círculo do lance livre -->
        <circle cx="180" cy="108" r="36" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="2" />
        <!-- Linha de 3 pontos (laterais + arco grande) -->
        <line x1="22" y1="2" x2="22" y2="80" stroke="rgba(255,255,255,0.72)" stroke-width="2" />
        <line x1="338" y1="2" x2="338" y2="80" stroke="rgba(255,255,255,0.72)" stroke-width="2" />
        <path d="M 22 80 Q 180 244 338 80" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="2" />
      </svg>
    `;

    const courtPlayersHtml = __TM_COURT_SLOTS.map(slot => {
      const pl = lineup.starters[slot.key];
      if (!pl) return "";
      const ini = pl.name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
      const shortLast = __tmShortCourtLastName(pl.name);
      const isGtd = pl.isInjured && pl.injLabel === "DÚVIDA";
      return `
        <button type="button" class="tm-court-player" style="left:${slot.left}%; top:${slot.top}%;" data-ln-pid="${pl.id}">
          <div class="tm-court-avatar-box">
            <div class="tm-court-avatar">
              ${pl.headshot ? `<img src="${pl.headshot}" alt="${ini}" onerror="this.remove();this.parentElement.textContent='${ini}';"  loading="lazy" decoding="async" />` : ini}
            </div>
            ${isGtd ? `<span class="tm-court-gtd-dot">GTD</span>` : ""}
            <span class="tm-court-pos">${slot.key}</span>
          </div>
          <span class="tm-court-name">${shortLast}</span>
        </button>
      `;
    }).join("");

    const benchHtml = lineup.bench.length ? `
      <div class="tm-bench-hdr">BANCO (${lineup.bench.length})</div>
      <div class="tm-bench-wrap">
        ${lineup.bench.map(pl => {
          let stBadge = "";
          if (__tmIsPlayerOut(pl)) {
            stBadge = `<span class="tm-bench-st is-out">OUT</span>`;
          } else if (pl.isInjured && pl.injLabel === "DÚVIDA") {
            stBadge = `<span class="tm-bench-st is-gtd">GTD</span>`;
          } else if (pl.isInjured && pl.injLabel === "PROVÁVEL") {
            stBadge = `<span class="tm-bench-st is-prob">PROV</span>`;
          }
          return `<button type="button" class="tm-bench-pill" data-ln-pid="${pl.id}"><span>${pl.name}</span>${stBadge}</button>`;
        }).join("")}
      </div>
    ` : "";

    bodyEl.innerHTML = `
      <div class="tm-ln-title-row">${courtIconSvg}<span>ESCALAÇÃO PROVÁVEL</span></div>
      ${switcherHtml}
      <div class="tm-ln-team-hdr">
        <div class="tm-ln-team-id">
          <img src="${getTeamLogoUrl(activeTm)}" alt="${activeTm.abbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />
          <span>${activeTm.name}</span>
        </div>
        ${statusBadge}
      </div>
      <div class="tm-court-wrap">
        ${courtSvgLines}
        ${courtPlayersHtml}
      </div>
      ${benchHtml}
    `;

    bodyEl.querySelectorAll("[data-lnside]").forEach(btn => {
      btn.onclick = () => {
        const targetSide = btn.dataset.lnside || "team";
        if (__tmLineupSide === targetSide) return;
        __tmLineupSide = targetSide;
        __renderTeamLineupView();
      };
    });

    const allLineupPlayers = [
      ...Object.values(lineup.starters).filter(Boolean),
      ...lineup.bench
    ];
    bodyEl.querySelectorAll("[data-ln-pid]").forEach(btn => {
      btn.onclick = () => {
        const pid = btn.dataset.lnPid;
        const pl = allLineupPlayers.find(x => String(x.id) === String(pid));
        if (!pl) return;
        __mountPlayerViewInTeams(activeTm, {
          id: pl.id,
          name: pl.name,
          team: activeTm.abbr,
          pos: pl.pos,
          headshot: pl.headshot
        }, "tm-lineup");
      };
    });
  }

  async function __loadTeamData(teamObj, force = false) {
    const cached = __teamPageCache.get(teamObj.abbr);
    if (!force && cached && cached.loading && cached.loadPromise) {
      return cached.loadPromise;
    }
    if (!force && cached && !cached.loading && (Date.now() - cached.ts) < 10 * 60 * 1000) {
      __tmSeedRosterAveragesFromCache(cached);
      __loadTeamRosterAverages(teamObj, cached, false);
      return cached;
    }
    const entry = cached || { ts: 0, info: null, schedule: [], statsMap: {}, roster: [], loading: true };
    entry.loading = true;
    __teamPageCache.set(teamObj.abbr, entry);

    const prevAvgById = new Map();
    if (!force && Array.isArray(entry.roster)) {
      entry.roster.forEach(pl => {
        if (pl && pl.id && pl.avgLoaded) {
          prevAvgById.set(String(pl.id), { avgStats: pl.avgStats, avgLoaded: true });
        }
      });
    }

    if (__tmSelectedTeam && __tmSelectedTeam.abbr === teamObj.abbr && !__tmPlayerOpenInTeams) {
      __renderTeamDetailViews();
    }

    const slug = teamObj.espn;
    const runPromise = (async () => {
      try {
        const [infoRes, schedRes, statsRes, rosterRes] = await Promise.allSettled([
          fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${slug}`),
          fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${slug}/schedule`),
          fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${slug}/statistics`),
          fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${slug}/roster`)
        ]);

        if (infoRes.status === "fulfilled" && infoRes.value?.team) {
          entry.info = infoRes.value.team;
        }
        if (schedRes.status === "fulfilled" && Array.isArray(schedRes.value?.events)) {
          entry.schedule = schedRes.value.events.map(ev => __tmParseScheduleEvent(ev, teamObj));
        }
        if (statsRes.status === "fulfilled" && statsRes.value) {
          entry.statsMap = __tmExtractStatMap(statsRes.value);
        }
        let nextRoster = null;
        if (rosterRes.status === "fulfilled" && rosterRes.value) {
          nextRoster = __tmExtractRosterAthletes(rosterRes.value, teamObj);
        } else if (entry.info?.id) {
          try {
            const rAlt = await fetchFreshJson(`https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${entry.info.id}/roster`);
            if (rAlt) nextRoster = __tmExtractRosterAthletes(rAlt, teamObj);
          } catch (_) {}
        }
        if (Array.isArray(nextRoster) && nextRoster.length > 0) {
          if (prevAvgById.size > 0) {
            nextRoster.forEach(pl => {
              const prev = prevAvgById.get(String(pl.id));
              if (prev) {
                pl.avgStats = prev.avgStats;
                pl.avgLoaded = true;
              }
            });
          }
          entry.roster = nextRoster;
        }
        entry.ts = Date.now();
      } catch (_) {
      } finally {
        entry.loading = false;
        entry.loadPromise = null;
        __tmSeedRosterAveragesFromCache(entry);
        __teamPageCache.set(teamObj.abbr, entry);
        if (__tmSelectedTeam && __tmSelectedTeam.abbr === teamObj.abbr && !__tmPlayerOpenInTeams) {
          __renderTeamDetailViews();
        }
        if (entry.roster && entry.roster.length > 0) {
          __tmLoadLineupExtra(teamObj, entry, force);
          __loadTeamRosterAverages(teamObj, entry, force);
        }
        if (__tmSelectedTeam && !__tmPlayerOpenInTeams) {
          __renderTeamLineupView();
        }
      }
      return entry;
    })();

    entry.loadPromise = runPromise;
    return runPromise;
  }

  function __openTeamDetail(teamObj, forceRefresh = false, sourceLogoEl = null) {
    if (__tmPlayerOpenInTeams) __restorePlayerViewHome(false);
    __tmSelectedTeam = teamObj;
    __tmActiveSubtab = "tm-lineup";
    __tmLineupSide = "team";
    __tmSchedFilter = "all";
    __tmRosterFilter = "all";
    const commitView = (usedVt) => {
      if ($("teamsGridView")) $("teamsGridView").style.display = "none";
      if ($("tmPlayerDetailView")) $("tmPlayerDetailView").style.display = "none";
      if ($("teamDetailView")) {
        $("teamDetailView").style.display = "block";
        if (!usedVt) {
          if (typeof __ssPlayDetailExpand === "function") __ssPlayDetailExpand($("teamDetailView"));
          else __triggerViewTransition($("teamDetailView"), "right");
        }
      }
      document.querySelectorAll("#tmSubtabs .sh-subtab").forEach(b => b.classList.toggle("active", b.dataset.tmtab === "tm-lineup"));
      ["tm-lineup", "tm-games", "tm-stats", "tm-roster"].forEach(id => {
        if ($(id)) $(id).classList.toggle("active", id === "tm-lineup");
      });
      document.querySelectorAll("#tmSchedFilters .chip").forEach(c => c.classList.toggle("active", c.dataset.tsf === "all"));
      document.querySelectorAll("#tmRosterFilters .chip").forEach(c => c.classList.toggle("active", c.dataset.trf === "all"));
      // Inicia __loadTeamData antes de renderizar para evitar requisição duplicada via __renderTeamLineupView
      __loadTeamData(teamObj, forceRefresh);
      __renderTeamDetailViews();
    };
    if (typeof __ssRunTeamViewTransition === "function") {
      __ssRunTeamViewTransition(sourceLogoEl, commitView);
    } else {
      commitView(false);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function __renderTeamDetailViews() {
    if (!__tmSelectedTeam) return;
    const tm = __tmSelectedTeam;
    const data = __teamPageCache.get(tm.abbr) || { loading: true, info: null, schedule: [], statsMap: {}, roster: [] };
    const isEast = __NBA_EAST_SET.has(tm.abbr);
    const confName = isEast ? "Conferência Leste" : "Conferência Oeste";

    if ($("tmHeroLogo")) {
      $("tmHeroLogo").innerHTML = `<img src="${getTeamLogoUrl(tm)}" alt="${tm.abbr}"  loading="lazy" decoding="async" />`;
    }
    if ($("tmHeroName")) $("tmHeroName").textContent = tm.name;
    __applyTeamGlow($("tmHeroCard"), tm.abbr);
    __syncTeamFavButton(tm);

    const finished = data.schedule.filter(g => g.state === "post").sort((a, b) => b.ts - a.ts);
    const liveGames = data.schedule.filter(g => g.state === "in").sort((a, b) => a.ts - b.ts);
    const upcoming = data.schedule.filter(g => g.state === "pre").sort((a, b) => a.ts - b.ts);

    const wins = finished.filter(g => g.result === "W").length;
    const losses = finished.filter(g => g.result === "L").length;
    const homeFin = finished.filter(g => g.isHome);
    const awayFin = finished.filter(g => !g.isHome);
    const homeW = homeFin.filter(g => g.result === "W").length;
    const homeL = homeFin.filter(g => g.result === "L").length;
    const awayW = awayFin.filter(g => g.result === "W").length;
    const awayL = awayFin.filter(g => g.result === "L").length;

    const apiOverall = data.info?.record?.items?.find(x => x.type === "total")?.summary;
    const overallRec = apiOverall || (finished.length ? `${wins}-${losses}` : "...");
    const standingTxt = data.info?.standingSummary ? ` • ${data.info.standingSummary}` : "";

    if ($("tmHeroSub")) {
      $("tmHeroSub").textContent = `${confName}${standingTxt}`;
    }

    const last5 = finished.slice(0, 5).reverse();
    const formHtml = last5.length
      ? `<span class="tm-form-strip">${last5.map(g => `<span class="tm-form-dot ${g.result === "W" ? "is-w" : "is-l"}">${g.result === "W" ? "V" : "D"}</span>`).join("")}</span>`
      : "";

    if ($("tmHeroBadges")) {
      $("tmHeroBadges").innerHTML = `
        <span class="badge badge-green">Campanha: ${overallRec}</span>
        ${finished.length ? `<span class="badge badge-muted">Casa ${homeW}-${homeL}</span><span class="badge badge-muted">Fora ${awayW}-${awayL}</span>` : ""}
        ${formHtml}
      `;
    }

    // Próximo Jogo no canto direito do cabeçalho (estilo do print)
    const heroNextEl = $("tmHeroNextCol");
    if (heroNextEl) {
      const nxt = __tmGetNextOpponentTeamObj(tm, data);
      if (nxt && nxt.teamObj) {
        const oppShort = (nxt.teamObj.name || nxt.teamObj.abbr).split(" ").slice(-1)[0] || nxt.teamObj.abbr;
        const gInfo = nxt.game || {};
        const dayStr = __formatNextGameDayShort({ brtDayIso: gInfo.brtDayIso, dateBucket: "today" });
        const timeStr = (gInfo.timeBRT || "").replace(/\s*BRT/i, "").trim();
        const locStr = gInfo.isHome ? "CASA" : "FORA";
        const whenLine = gInfo.state === "in" ? (gInfo.shortDetail || "LIVE") : `${dayStr} ${timeStr}`.trim();
        heroNextEl.innerHTML = `
          <div class="tm-hero-next-lbl">
            <span>PRÓXIMO</span>
            <img src="${getTeamLogoUrl(nxt.teamObj)}" alt="${nxt.teamObj.abbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />
          </div>
          <div class="tm-hero-next-opp">${oppShort}</div>
          <div class="tm-hero-next-when">${whenLine}</div>
          <div class="tm-hero-next-loc">${locStr}</div>
        `;
      } else {
        heroNextEl.innerHTML = "";
      }
    }

    // Placar Ao Vivo do Time (se estiver jogando agora!)
    __renderTeamLiveBanner(tm, data);

    // Sub-aba Escalação Provável
    __renderTeamLineupView();

    // --- SUB-ABA 1: JOGOS DA TEMPORADA ---
    const schedEl = $("tmScheduleList");
    if ($("tmGamesSummaryBadge")) {
      $("tmGamesSummaryBadge").textContent = data.schedule.length
        ? `${finished.length} jogados • ${upcoming.length} rest.`
        : (data.loading ? "Carregando..." : "Temporada");
    }
    if (schedEl) {
      if (data.loading && !data.schedule.length) {
        schedEl.innerHTML = __ssSkeleton("games", `Carregando jogos da temporada de ${tm.name}...`);
      } else if (!data.schedule.length) {
        schedEl.innerHTML = __ssState({
          kind: "error",
          icon: "calendar",
          title: "Calendário indisponível",
          text: "Não foi possível carregar o calendário deste time agora.",
          action: "refresh-team",
          actionLabel: "Sincronizar time",
          compact: true
        });
      } else {
        const renderRow = (g) => {
          const locLbl = g.isHome ? "vs" : "@";
          const locWord = g.isHome ? "Casa" : "Fora";
          let rightHtml = "";
          if (g.state === "post") {
            rightHtml = `
              <span class="tm-wl-pill ${g.result === "W" ? "is-w" : "is-l"}">${g.result === "W" ? "V" : "D"}</span>
              <span class="tm-score-txt">${g.teamScore ?? "-"}–${g.oppScore ?? "-"}</span>
            `;
          } else if (g.state === "in") {
            rightHtml = `
              <span class="badge badge-red">LIVE</span>
              <span class="tm-score-txt">${g.teamScore ?? 0}–${g.oppScore ?? 0}</span>
            `;
          } else {
            rightHtml = `<span class="badge badge-blue">${g.timeBRT}</span>`;
          }
          return `
            <div class="tm-game-row" data-tm-evid="${g.eventId}">
              <div class="tm-game-left">
                <div class="tm-game-date">
                  <strong>${g.ddmm}</strong>
                  <span>${locWord}</span>
                </div>
                <div class="tm-game-opp">
                  ${g.oppLogo ? `<img src="${g.oppLogo}" alt="${g.oppAbbr}" onerror="this.style.display='none'"  loading="lazy" decoding="async" />` : ""}
                  <div style="min-width:0;">
                    <div class="tm-game-opp-name">${locLbl} ${g.oppName}</div>
                    <div class="tm-game-opp-sub">${g.state === "post" ? "Finalizado • Ver estatísticas" : (g.state === "in" ? g.shortDetail : "Agendado • Ver confronto")}</div>
                  </div>
                </div>
              </div>
              <div class="tm-game-right">${rightHtml}</div>
            </div>
          `;
        };

        let out = "";
        if (__tmSchedFilter === "all") {
          if (liveGames.length) {
            out += `<div class="tm-sched-sec-hdr"><span>LIVE Agora</span><span>${liveGames.length}</span></div>` + liveGames.map(renderRow).join("");
          }
          if (upcoming.length) {
            const nextSlice = upcoming.slice(0, 6);
            out += `<div class="tm-sched-sec-hdr"><span>Próximos Jogos</span><span>${upcoming.length} restantes</span></div>` + nextSlice.map(renderRow).join("");
          }
          if (finished.length) {
            out += `<div class="tm-sched-sec-hdr"><span>Resultados da Temporada (mais recentes)</span><span>${finished.length} jogos</span></div>` + finished.map(renderRow).join("");
          }
        } else if (__tmSchedFilter === "upcoming") {
          const list = [...liveGames, ...upcoming];
          out = list.length ? list.map(renderRow).join("") : __ssState({ icon: "calendar", title: "Sem jogos futuros", text: "Nenhum jogo futuro listado para este time.", compact: true });
        } else if (__tmSchedFilter === "final") {
          out = finished.length ? finished.map(renderRow).join("") : __ssState({ icon: "calendar", title: "Sem jogos finalizados", text: "Nenhum jogo finalizado nesta temporada até agora.", compact: true });
        } else if (__tmSchedFilter === "home") {
          const list = [...liveGames.filter(g => g.isHome), ...upcoming.filter(g => g.isHome).slice(0, 5), ...finished.filter(g => g.isHome)];
          out = list.length ? list.map(renderRow).join("") : __ssState({ icon: "calendar", title: "Sem jogos em casa", text: "Nenhum jogo deste time como mandante foi encontrado.", compact: true });
        } else if (__tmSchedFilter === "away") {
          const list = [...liveGames.filter(g => !g.isHome), ...upcoming.filter(g => !g.isHome).slice(0, 5), ...finished.filter(g => !g.isHome)];
          out = list.length ? list.map(renderRow).join("") : __ssState({ icon: "calendar", title: "Sem jogos fora", text: "Nenhum jogo deste time como visitante foi encontrado.", compact: true });
        }

        schedEl.innerHTML = out;
        schedEl.querySelectorAll(".tm-game-row[data-tm-evid]").forEach(row => {
          row.onclick = () => {
            const evId = row.dataset.tmEvid;
            const found = data.schedule.find(x => x.eventId === evId);
            if (found && typeof openMatchDetailModal === "function") {
              openMatchDetailModal(found.modalGameObj, false);
            }
          };
        });
      }
    }

    // --- SUB-ABA 2: ESTATÍSTICAS DA TEMPORADA ---
    const statsEl = $("tmStatsBody");
    if (statsEl) {
      if (data.loading && !finished.length && !Object.keys(data.statsMap || {}).length) {
        statsEl.innerHTML = __ssSkeleton("stats", "Carregando estatísticas da temporada...");
      } else {
        const sm = data.statsMap || {};
        const scoredGames = finished.filter(g => g.teamScore !== null && g.oppScore !== null);
        const avgFor = scoredGames.length ? (scoredGames.reduce((s, g) => s + g.teamScore, 0) / scoredGames.length) : null;
        const avgAgainst = scoredGames.length ? (scoredGames.reduce((s, g) => s + g.oppScore, 0) / scoredGames.length) : null;
        const avgDiff = (avgFor !== null && avgAgainst !== null) ? (avgFor - avgAgainst) : null;
        const avgTotal = (avgFor !== null && avgAgainst !== null) ? (avgFor + avgAgainst) : null;

        const l10Fin = scoredGames.slice(0, 10);
        const l10W = l10Fin.filter(g => g.result === "W").length;
        const l10L = l10Fin.filter(g => g.result === "L").length;
        const l10For = l10Fin.length ? (l10Fin.reduce((s, g) => s + g.teamScore, 0) / l10Fin.length).toFixed(1) : "-";
        const l10Ag = l10Fin.length ? (l10Fin.reduce((s, g) => s + g.oppScore, 0) / l10Fin.length).toFixed(1) : "-";
        const l10Tot = l10Fin.length ? (l10Fin.reduce((s, g) => s + g.teamScore + g.oppScore, 0) / l10Fin.length).toFixed(1) : "-";

        const pick = (keys, fallback = "-") => {
          for (const k of keys) {
            if (sm[k] && sm[k].val && sm[k].val !== "-") return sm[k];
          }
          return { val: fallback, rank: "" };
        };

        const ptsStat = pick(["avgPoints"], avgFor !== null ? avgFor.toFixed(1) : "-");
        const rebStat = pick(["avgRebounds"], "-");
        const astStat = pick(["avgAssists"], "-");
        const fgPct = pick(["fieldGoalPct"], "-");
        const tpPct = pick(["threePointFieldGoalPct", "threePointPct"], "-");
        const ftPct = pick(["freeThrowPct"], "-");
        const stlStat = pick(["avgSteals"], "-");
        const blkStat = pick(["avgBlocks"], "-");
        const toStat = pick(["avgTurnovers"], "-");
        const orebStat = pick(["avgOffensiveRebounds"], "-");
        const drebStat = pick(["avgDefensiveRebounds"], "-");
        const tpMade = pick(["avgThreePointFieldGoalsMade"], "-");
        const fgAtt = pick(["avgFieldGoalsAttempted"], "-");
        const pfStat = pick(["avgFouls"], "-");

        const fmtPct = (v) => (v && v !== "-" && !String(v).includes("%")) ? `${v}%` : v;

        const kpiCards = [
          { lbl: "PTS Marcados", val: ptsStat.val, sub: ptsStat.rank || (l10Fin.length ? `L10: ${l10For}` : "") },
          { lbl: "PTS Sofridos", val: avgAgainst !== null ? avgAgainst.toFixed(1) : "-", sub: l10Fin.length ? `L10: ${l10Ag}` : "" },
          { lbl: "Total Médio", val: avgTotal !== null ? avgTotal.toFixed(1) : "-", sub: l10Fin.length ? `L10: ${l10Tot}` : "Over/Under" },
          { lbl: "Saldo PTS", val: avgDiff !== null ? `${avgDiff >= 0 ? "+" : ""}${avgDiff.toFixed(1)}` : "-", sub: l10Fin.length ? `L10: ${l10W}-${l10L}` : "" },
          { lbl: "Rebotes/J", val: rebStat.val, sub: rebStat.rank },
          { lbl: "Assist./J", val: astStat.val, sub: astStat.rank },
          { lbl: "Arrem. FG%", val: fmtPct(fgPct.val), sub: fgPct.rank },
          { lbl: "Bolas 3PT%", val: fmtPct(tpPct.val), sub: tpPct.rank }
        ];

        const makeRows = (rows) => rows.map(([lbl, stObj, isPct]) => `
          <div class="tm-stat-row">
            <span class="tm-stat-row-lbl">${lbl}</span>
            <span class="tm-stat-row-val">
              <span>${isPct ? fmtPct(stObj.val) : stObj.val}</span>
              ${stObj.rank ? `<span class="tm-stat-rank">${stObj.rank}</span>` : ""}
            </span>
          </div>
        `).join("");

        statsEl.innerHTML = `
          <div class="tm-kpi-grid">
            ${kpiCards.map(k => `
              <div class="tm-kpi-box">
                <span>${k.lbl}</span>
                <strong>${k.val}</strong>
                ${k.sub ? `<small>${k.sub}</small>` : ""}
              </div>
            `).join("")}
          </div>

          <div class="tm-stat-group-title">Ataque & Volume</div>
          <div style="background:#10151E; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:2px 4px;">
            ${makeRows([
              ["Pontos por jogo", ptsStat, false],
              ["Assistências por jogo", astStat, false],
              ["Arremessos tentados (FGA/J)", fgAtt, false],
              ["Bolas de 3 convertidas / jogo", tpMade, false],
              ["Rebotes ofensivos / jogo", orebStat, false]
            ])}
          </div>

          <div class="tm-stat-group-title">Aproveitamento de Arremessos</div>
          <div style="background:#10151E; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:2px 4px;">
            ${makeRows([
              ["Aproveitamento de quadra (FG%)", fgPct, true],
              ["Aproveitamento de 3 pontos (3P%)", tpPct, true],
              ["Aproveitamento de lance livre (FT%)", ftPct, true]
            ])}
          </div>

          <div class="tm-stat-group-title">Defesa, Rebote & Controle</div>
          <div style="background:#10151E; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:2px 4px;">
            ${makeRows([
              ["Rebotes totais / jogo", rebStat, false],
              ["Rebotes defensivos / jogo", drebStat, false],
              ["Roubos de bola / jogo", stlStat, false],
              ["Tocos / jogo", blkStat, false],
              ["Erros (Turnovers) / jogo", toStat, false],
              ["Faltas cometidas / jogo", pfStat, false]
            ])}
          </div>
        `;
      }
    }

    // --- SUB-ABA 3: JOGADORES DO TIME ---
    __tmSeedRosterAveragesFromCache(data);
    const rosterEl = $("tmRosterList");
    const injBoxEl = $("tmInjuriesBox");
    const syncHintEl = $("tmRosterSyncHint");

    if ($("tmRosterCountBadge")) {
      $("tmRosterCountBadge").textContent = `${data.roster.length} jogadores`;
    }

    if (syncHintEl) {
      if (data.rosterAvgLoading && data.rosterAvgTotal) {
        syncHintEl.innerHTML = `<div class="tm-roster-sync-bar"><span>Calculando médias reais da temporada...</span><strong>${data.rosterAvgDone || 0}/${data.rosterAvgTotal}</strong></div>`;
      } else {
        syncHintEl.innerHTML = "";
      }
    }

    if (injBoxEl) {
      const keyInj = (data.roster || []).filter(pl =>
        pl.isInjured && ["FORA", "IMPROVÁVEL", "DÚVIDA"].includes(pl.injLabel)
      );
      if (keyInj.length > 0) {
        injBoxEl.innerHTML = `
          <div class="tm-inj-box">
            <div class="tm-inj-box-hdr">
              <span>Desfalques / Relatório Médico</span>
              <span>${keyInj.length} ${keyInj.length === 1 ? "atleta" : "atletas"}</span>
            </div>
            <div class="tm-inj-chips">
              ${keyInj.map(pl => {
                const isOut = pl.injLabel === "FORA" || pl.injLabel === "IMPROVÁVEL";
                const avgP = pl.avgStats?.season?.pts !== undefined ? `${pl.avgStats.season.pts.toFixed(1)} PTS` : "";
                return `
                  <button type="button" class="tm-inj-chip" data-tminj-pid="${pl.id}">
                    <span class="tm-inj-tag ${isOut ? 'is-out' : 'is-gtd'}">${pl.injLabel}</span>
                    <span>${pl.name}</span>
                    ${avgP ? `<small>${avgP}</small>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        `;
        injBoxEl.querySelectorAll("[data-tminj-pid]").forEach(btn => {
          btn.onclick = () => {
            const pl = data.roster.find(x => x.id === btn.dataset.tminjPid);
            if (!pl) return;
            __mountPlayerViewInTeams(tm, {
              id: pl.id,
              name: pl.name,
              team: tm.abbr,
              pos: pl.pos,
              headshot: pl.headshot
            }, "tm-roster");
          };
        });
      } else {
        injBoxEl.innerHTML = "";
      }
    }

    if (rosterEl) {
      if (data.loading && !data.roster.length) {
        rosterEl.innerHTML = __ssSkeleton("roster", `Carregando elenco de ${tm.name}...`);
      } else if (!data.roster.length) {
        rosterEl.innerHTML = __ssState({
          kind: "error",
          icon: "users",
          title: "Elenco indisponível",
          text: "Não foi possível carregar o elenco deste time agora.",
          action: "refresh-team",
          actionLabel: "Sincronizar time",
          compact: true
        });
      } else {
        const filteredRoster = data.roster.filter(pl => {
          if (__tmRosterFilter === "inj") return pl.isInjured;
          if (__tmRosterFilter === "G" || __tmRosterFilter === "F" || __tmRosterFilter === "C") {
            return pl.posBkt === __tmRosterFilter;
          }
          return true;
        });

        const getSlice = (pl) => {
          if (!pl.avgStats) return null;
          return pl.avgStats[__tmRosterWin] || pl.avgStats.season || null;
        };

        const sortedRoster = filteredRoster.slice().sort((a, b) => {
          const sa = getSlice(a);
          const sb = getSlice(b);
          const ha = sa ? 1 : 0;
          const hb = sb ? 1 : 0;
          if (ha !== hb) return hb - ha;
          if (sa && sb) {
            const va = Number(sa[__tmRosterSort] || 0);
            const vb = Number(sb[__tmRosterSort] || 0);
            if (vb !== va) return vb - va;
            if (sb.pts !== sa.pts) return sb.pts - sa.pts;
            return sb.min - sa.min;
          }
          return a.name.localeCompare(b.name);
        });

        if (!sortedRoster.length) {
          rosterEl.innerHTML = __ssState({
          icon: "users",
          title: "Nenhum jogador neste filtro",
          text: "Ajuste o filtro de posição ou lesão para ver mais atletas do elenco.",
          compact: true
        });
        } else {
          const winTag = __tmRosterWin === "l5" ? "L5" : (__tmRosterWin === "l10" ? "L10" : "Temp.");
          rosterEl.innerHTML = sortedRoster.map(pl => {
            const ini = pl.name.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
            const sl = getSlice(pl);
            const metaParts = [pl.jersey, pl.pos, pl.height, pl.age].filter(Boolean).join(" • ");
            const gpBadge = pl.avgStats?.gp ? `<span class="tm-roster-quick">${pl.avgStats.gp}J • ${winTag}</span>` : `<span class="tm-roster-quick">Ver gráfico ${ICO.arrowRight}</span>`;

            let statsStripHtml = "";
            if (sl) {
              statsStripHtml = `
                <div class="tm-roster-stat-strip">
                  <div class="tm-rstat-pill ${__tmRosterSort === 'pts' ? 'is-hi' : ''}">
                    <span>PTS</span>
                    <strong>${sl.pts.toFixed(1)}</strong>
                  </div>
                  <div class="tm-rstat-pill ${__tmRosterSort === 'reb' ? 'is-hi' : ''}">
                    <span>REB</span>
                    <strong>${sl.reb.toFixed(1)}</strong>
                  </div>
                  <div class="tm-rstat-pill ${__tmRosterSort === 'ast' ? 'is-hi' : ''}">
                    <span>AST</span>
                    <strong>${sl.ast.toFixed(1)}</strong>
                  </div>
                  <div class="tm-rstat-pill ${__tmRosterSort === 'min' ? 'is-hi' : ''}">
                    <span>MIN</span>
                    <strong>${sl.min.toFixed(1)}'</strong>
                  </div>
                </div>
              `;
            } else if (!pl.avgLoaded) {
              statsStripHtml = `<div class="tm-roster-stat-strip"><div class="ss-skel-el" style="height:36px;"></div><div class="ss-skel-el" style="height:36px;"></div><div class="ss-skel-el" style="height:36px;"></div><div class="ss-skel-el" style="height:36px;"></div></div>`;
            } else {
              statsStripHtml = `<div class="tm-rstat-empty"><span>Sem jogos registrados na temporada</span><span>Abrir gráfico ${ICO.arrowRight}</span></div>`;
            }

            return `
              <div class="tm-roster-row" data-tm-pid="${pl.id}">
                <div class="tm-roster-top">
                  <div class="tm-roster-left">
                    <div class="tm-roster-avatar">
                      ${pl.headshot ? `<img src="${pl.headshot}" alt="${ini}" loading="lazy" onerror="this.remove();this.parentElement.textContent='${ini}';" />` : ini}
                    </div>
                    <div style="min-width:0; flex:1;">
                      <div class="tm-roster-name">${pl.name}</div>
                      <div class="tm-roster-meta">${metaParts}</div>
                      ${pl.isInjured && pl.injDetail ? `<div style="font-size:10px; color:#FBBF24; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${pl.injDetail}</div>` : ""}
                    </div>
                  </div>
                  <div class="tm-roster-right">
                    <span class="badge ${pl.injBadgeCls}">${pl.injLabel}</span>
                    ${gpBadge}
                  </div>
                </div>
                ${statsStripHtml}
              </div>
            `;
          }).join("");

          rosterEl.querySelectorAll(".tm-roster-row[data-tm-pid]").forEach(row => {
            row.onclick = () => {
              const pid = row.dataset.tmPid;
              const pl = data.roster.find(x => x.id === pid);
              if (!pl) return;
              // Abre o gráfico completo do jogador DENTRO da própria aba Times
              __mountPlayerViewInTeams(tm, {
                id: pl.id,
                name: pl.name,
                team: tm.abbr,
                pos: pl.pos,
                headshot: pl.headshot
              }, "tm-roster");
            };
          });
        }
      }
    }
  }

  function __initTeamsTab() {
    if (!__teamsTabInited) {
      __teamsTabInited = true;

      if ($("tmSearchInput")) {
        $("tmSearchInput").addEventListener("input", (e) => {
          __tmSearchQuery = e.target.value || "";
          __renderTeamsGrid();
        });
      }
      if ($("tmClearSearch")) {
        $("tmClearSearch").onclick = () => {
          __tmSearchQuery = "";
          if ($("tmSearchInput")) $("tmSearchInput").value = "";
          __renderTeamsGrid();
        };
      }
      document.querySelectorAll("#tmConfFilters .chip").forEach(btn => {
        btn.onclick = () => {
          __tmConfFilter = btn.dataset.tconf || "all";
          document.querySelectorAll("#tmConfFilters .chip").forEach(c => c.classList.toggle("active", c === btn));
          __renderTeamsGrid();
        };
      });
      if ($("tmTodayOnlyBtn")) {
        $("tmTodayOnlyBtn").onclick = () => {
          __tmTodayOnlyFilter = !__tmTodayOnlyFilter;
          __renderTeamsGrid();
        };
      }
      if ($("tmBackBtn")) {
        $("tmBackBtn").onclick = () => {
          __tmSelectedTeam = null;
          __tmStopLivePoll();
          if ($("teamDetailView")) $("teamDetailView").style.display = "none";
          if ($("tmPlayerDetailView")) $("tmPlayerDetailView").style.display = "none";
          if ($("teamsGridView")) { $("teamsGridView").style.display = "block"; __triggerViewTransition($("teamsGridView"), "left"); }
          __renderTeamsGrid();
          window.scrollTo({ top: 0, behavior: "smooth" });
        };
      }
      if ($("tmPlayerBackBtn")) {
        $("tmPlayerBackBtn").onclick = () => {
          __restorePlayerViewHome(true);
        };
      }
      if ($("tmFavBtn")) {
        $("tmFavBtn").onclick = () => {
          if (__tmSelectedTeam) __toggleFavTeam(__tmSelectedTeam);
        };
      }
      if ($("tmRefreshBtn")) {
        $("tmRefreshBtn").onclick = async () => {
          if (!__tmSelectedTeam) return;
          const btn = $("tmRefreshBtn");
          if (btn) { btn.classList.remove("is-synced-ok"); btn.classList.add("is-spinning"); }
          try {
            showToast(`Atualizando ${__tmSelectedTeam.name}...`);
            const liveInfo = __tmFindLiveGameForTeam(__tmSelectedTeam, __teamPageCache.get(__tmSelectedTeam.abbr));
            if (liveInfo && liveInfo.eventId) {
              __tmFetchLiveSummary(liveInfo.eventId, __tmSelectedTeam, true);
            }
            await __loadTeamData(__tmSelectedTeam, true);
          } finally {
            if (btn) {
              btn.classList.remove("is-spinning");
              btn.classList.add("is-synced-ok");
              setTimeout(() => btn.classList.remove("is-synced-ok"), 1200);
            }
          }
        };
      }
      const __TM_SUB_ORDER = ["tm-games", "tm-stats", "tm-lineup", "tm-roster"];
      document.querySelectorAll("#tmSubtabs .sh-subtab").forEach(btn => {
        btn.onclick = () => {
          const prevSub = __tmActiveSubtab;
          __tmActiveSubtab = btn.dataset.tmtab || "tm-lineup";
          const pIdx = __TM_SUB_ORDER.indexOf(prevSub);
          const nIdx = __TM_SUB_ORDER.indexOf(__tmActiveSubtab);
          const dir = (pIdx !== -1 && nIdx !== -1 && pIdx !== nIdx) ? (nIdx > pIdx ? "right" : "left") : "fade";
          document.querySelectorAll("#tmSubtabs .sh-subtab").forEach(b => b.classList.toggle("active", b === btn));
          ["tm-lineup", "tm-games", "tm-stats", "tm-roster"].forEach(id => {
            if ($(id)) $(id).classList.toggle("active", id === __tmActiveSubtab);
          });
          if (prevSub !== __tmActiveSubtab && typeof __ssAnimatePanelEnter === "function") {
            __ssAnimatePanelEnter($(__tmActiveSubtab), dir);
          }
          if (__tmActiveSubtab === "tm-lineup") {
            __renderTeamLineupView();
          } else if (__tmActiveSubtab === "tm-roster" && __tmSelectedTeam) {
            const curEntry = __teamPageCache.get(__tmSelectedTeam.abbr);
            if (curEntry && Array.isArray(curEntry.roster) && curEntry.roster.some(pl => !pl.avgLoaded)) {
              __loadTeamRosterAverages(__tmSelectedTeam, curEntry, false);
            }
          }
        };
      });
      document.querySelectorAll("#tmSchedFilters .chip").forEach(btn => {
        btn.onclick = () => {
          __tmSchedFilter = btn.dataset.tsf || "all";
          document.querySelectorAll("#tmSchedFilters .chip").forEach(c => c.classList.toggle("active", c === btn));
          __renderTeamDetailViews();
        };
      });
      document.querySelectorAll("#tmRosterFilters .chip").forEach(btn => {
        btn.onclick = () => {
          __tmRosterFilter = btn.dataset.trf || "all";
          document.querySelectorAll("#tmRosterFilters .chip").forEach(c => c.classList.toggle("active", c === btn));
          __renderTeamDetailViews();
        };
      });
      document.querySelectorAll("#tmRosterWinGroup .tm-rwin-btn").forEach(btn => {
        btn.onclick = () => {
          __tmRosterWin = btn.dataset.trwin || "season";
          document.querySelectorAll("#tmRosterWinGroup .tm-rwin-btn").forEach(b => b.classList.toggle("active", b === btn));
          __renderTeamDetailViews();
        };
      });
      if ($("tmRosterSortSelect")) {
        $("tmRosterSortSelect").onchange = (e) => {
          __tmRosterSort = e.target.value || "pts";
          __renderTeamDetailViews();
        };
      }
    }

    if (__tmSelectedTeam && !__tmPlayerOpenInTeams) {
      __renderTeamDetailViews();
    } else if (!__tmPlayerOpenInTeams) {
      __renderTeamsGrid();
    }
  }



  // ===== GERADOR DE CARD PRO (CANVAS 2D 1080x1350 — v16) =====
  let __lastShareCardBlob = null;
  let __lastShareCardDataUrl = "";
  let __lastShareCardFilename = "safestats-card.png";

  function __scCloseModal() {
    const modal = $("shareCardModal");
    modal?.classList.remove("open");
    __ssRestoreFocusAfterModal(modal);
  }

  function __scLoadCorsImage(url, timeoutMs = 2400) {
    return new Promise((resolve) => {
      if (!url) return resolve(null);
      let done = false;
      const finish = (img) => {
        if (done) return;
        done = true;
        resolve(img);
      };
      const timer = setTimeout(() => finish(null), timeoutMs);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        clearTimeout(timer);
        if (img.naturalWidth > 0 && img.naturalHeight > 0) finish(img);
        else finish(null);
      };
      img.onerror = () => {
        clearTimeout(timer);
        finish(null);
      };
      const sep = url.includes("?") ? "&" : "?";
      img.src = url + sep + "ss_card_cors=1";
    });
  }

  function __scRoundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function __scFillRoundRect(ctx, x, y, w, h, r, fillStyle, strokeStyle = null, lineWidth = 1) {
    __scRoundRectPath(ctx, x, y, w, h, r);
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function __scFitText(ctx, text, maxW, startSize, minSize, weight = "900") {
    let sz = startSize;
    while (sz > minSize) {
      ctx.font = `${weight} ${sz}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
      if (ctx.measureText(text).width <= maxW) break;
      sz -= 2;
    }
    return sz;
  }

  function __scEllipsize(ctx, text, maxW) {
    const str = String(text == null ? "" : text);
    if (!str) return "";
    if (ctx.measureText(str).width <= maxW) return str;
    const ell = "…";
    let lo = 0;
    let hi = str.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      const cand = str.slice(0, mid).trimEnd() + ell;
      if (ctx.measureText(cand).width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    if (lo <= 0) return ell;
    return str.slice(0, lo).trimEnd() + ell;
  }

  async function __renderPlayerShareCardCanvas() {
    if (!currentPlayer) return null;
    const games = getFilteredPlayerGames();
    if (!games.length) return null;

    const W = 1080;
    const H = 1350;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
    const cfg = STAT_CONFIG[currentStat] || { label: "Pontos" };
    const isDD = Boolean(cfg.isBinary);
    const isPotMode = currentStat === "pot_ast" || currentStat === "reb_chances";
    const baseEvalStat = currentStat === "pot_ast" ? "ast" : (currentStat === "reb_chances" ? "reb" : currentStat);

    const vals = games.map(g => getStatVal(g, currentStat));
    const evalVals = games.map(g => getStatVal(g, baseEvalStat));
    const hits = evalVals.filter(v => isDD ? v === 1 : (chartDir === "under" ? v < currentLine : v > currentLine)).length;
    const pct = games.length ? Math.round((hits / games.length) * 100) : 0;
    const avgStat = evalVals.length ? (evalVals.reduce((a, b) => a + b, 0) / evalVals.length) : 0;
    const avgMin = games.length ? (games.reduce((s, g) => s + (g.min || 0), 0) / games.length) : 0;

    const tm = getTeamByAbbr(currentPlayer.team);
    const teamAbbr = (tm?.abbr || currentPlayer.team || "NBA").toUpperCase();
    const teamName = tm?.name || currentPlayer.team || "NBA";
    const headshotUrl = typeof getPlayerHeadshotUrl === "function"
      ? getPlayerHeadshotUrl(currentPlayer.id, currentPlayer.headshot)
      : (currentPlayer.headshot || "");
    const teamLogoUrl = getTeamLogoUrl(tm || currentPlayer.team);

    const nextGm = typeof __findNextGameForTeam === "function" ? __findNextGameForTeam(currentPlayer.team) : null;
    let nextOppInfo = null;
    if (nextGm) {
      const isAway = typeof __sameTeamCode === "function"
        ? __sameTeamCode(nextGm.awayAbbr || nextGm.away, currentPlayer.team)
        : (String(nextGm.awayAbbr || "").toUpperCase() === teamAbbr);
      const oppName = isAway ? nextGm.home : nextGm.away;
      const oppShort = (oppName || "").split(" ").slice(-1)[0] || oppName;
      const oppAbbr = isAway ? nextGm.homeAbbr : nextGm.awayAbbr;
      const oppLogo = isAway
        ? (nextGm.homeLogo || getTeamLogoUrl(oppAbbr || oppName))
        : (nextGm.awayLogo || getTeamLogoUrl(oppAbbr || oppName));
      const dayShort = typeof __formatNextGameDayShort === "function" ? __formatNextGameDayShort(nextGm) : "Hoje";
      const timeShort = (nextGm.timeBRT || "").replace(/\s*BRT/i, "").trim();
      nextOppInfo = {
        oppShort,
        oppAbbr: (oppAbbr || "").toUpperCase(),
        oppLogo,
        locWord: isAway ? "FORA" : "CASA",
        whenTxt: nextGm.liveScore ? nextGm.liveScore : `${dayShort} ${timeShort}`
      };
    }

    // Carrega imagens (foto, logo do time, logo do próximo adversário e escudos das barras) em paralelo com CORS seguro
    const uniqueOppAbbrs = Array.from(new Set(games.map(g =>
      String(g.opp || "NBA").replace(/^vs\s+/i, "").replace(/^@\s+/i, "").trim().toUpperCase()
    )));
    const oppLogoMap = new Map();
    const [headshotImg, teamLogoImg, nextOppLogoImg] = await Promise.all([
      __scLoadCorsImage(headshotUrl, 2400),
      __scLoadCorsImage(teamLogoUrl, 2000),
      nextOppInfo?.oppLogo ? __scLoadCorsImage(nextOppInfo.oppLogo, 2000) : Promise.resolve(null),
      Promise.all(uniqueOppAbbrs.map(async (ab) => {
        const u = getTeamLogoUrl(ab);
        const im = u ? await __scLoadCorsImage(u, 1800) : null;
        if (im) oppLogoMap.set(ab, im);
      }))
    ]);

    // 1. Fundo principal + brilho sutil no topo
    ctx.fillStyle = "#06080B";
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.5, 120, 40, W * 0.5, 220, 720);
    glow.addColorStop(0, "rgba(16, 185, 129, 0.16)");
    glow.addColorStop(0.55, "rgba(217, 168, 46, 0.05)");
    glow.addColorStop(1, "rgba(6, 8, 11, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // 2. Cartão principal
    const cx = 42, cy = 42, cw = W - 84, ch = H - 84;
    __scFillRoundRect(ctx, cx, cy, cw, ch, 34, "#0B0E14", "rgba(255,255,255,0.11)", 2);

    // Cabeçalho interno com degradê quente/esmeralda discreto
    ctx.save();
    __scRoundRectPath(ctx, cx + 1, cy + 1, cw - 2, 300, 33);
    ctx.clip();
    const topGrad = ctx.createLinearGradient(0, cy, 0, cy + 300);
    topGrad.addColorStop(0, "rgba(217, 168, 46, 0.13)");
    topGrad.addColorStop(1, "rgba(11, 14, 20, 0)");
    ctx.fillStyle = topGrad;
    ctx.fillRect(cx, cy, cw, 300);
    // Faixa de marca no topo do cartão (esmeralda -> dourado)
    const accentGrad = ctx.createLinearGradient(cx, 0, cx + cw, 0);
    accentGrad.addColorStop(0, "rgba(52, 211, 153, 0.95)");
    accentGrad.addColorStop(0.5, "rgba(217, 168, 46, 0.95)");
    accentGrad.addColorStop(1, "rgba(52, 211, 153, 0.95)");
    ctx.fillStyle = accentGrad;
    ctx.fillRect(cx, cy, cw, 6);
    ctx.restore();

    // 3. Top Brand Bar (y=76..136)
    const bx = cx + 38, by = cy + 32;
    // Mini badge SafeStats
    __scFillRoundRect(ctx, bx, by, 48, 48, 13, "#0E1B29", "rgba(16,185,129,0.5)", 2);
    ctx.strokeStyle = "#10B981";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(bx + 12, by + 33);
    ctx.lineTo(bx + 21, by + 23);
    ctx.lineTo(bx + 27, by + 28);
    ctx.lineTo(bx + 36, by + 15);
    ctx.stroke();

    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = `italic 900 28px ${FONT}`;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText("SAFE", bx + 62, by + 24);
    const safeW = ctx.measureText("SAFE").width;
    ctx.fillStyle = "#10B981";
    ctx.fillText("STATS", bx + 62 + safeW + 4, by + 24);
    const statsW = ctx.measureText("STATS").width;
    const brandEnd = bx + 62 + safeW + 4 + statsW;

    // Risk badge à direita
    const riskTxt = pct >= 80 ? "SAFE" : (pct >= 60 ? "MODERADA" : "ARRISCADA");
    const riskBg = pct >= 80 ? "rgba(16,185,129,0.18)" : (pct >= 60 ? "rgba(245,158,11,0.18)" : "rgba(239,68,68,0.18)");
    const riskBd = pct >= 80 ? "rgba(16,185,129,0.55)" : (pct >= 60 ? "rgba(245,158,11,0.55)" : "rgba(239,68,68,0.55)");
    const riskFg = pct >= 80 ? "#34D399" : (pct >= 60 ? "#FBBF24" : "#F87171");

    ctx.font = `900 20px ${FONT}`;
    const rPillW = Math.max(126, ctx.measureText(riskTxt).width + 44);
    const rPillX = cx + cw - 38 - rPillW;
    __scFillRoundRect(ctx, rPillX, by + 5, rPillW, 38, 19, riskBg, riskBd, 1.8);
    ctx.fillStyle = riskFg;
    ctx.textAlign = "center";
    ctx.fillText(riskTxt, rPillX + rPillW / 2, by + 24);

    // Pill de mercado + janela ao lado do risk badge (com limite para não colidir com a marca)
    const mktRaw = `${String(cfg.label || "Pontos").toUpperCase()} • ÚLT. ${games.length}`;
    const mktMaxW = (rPillX - 14) - (brandEnd + 18) - 32;
    if (mktMaxW >= 92) {
      ctx.font = `800 18px ${FONT}`;
      let mktPillTxt = mktRaw;
      if (ctx.measureText(mktRaw).width > mktMaxW) {
        ctx.font = `800 15px ${FONT}`;
        mktPillTxt = __scEllipsize(ctx, mktRaw, mktMaxW);
      }
      const mPillW = Math.min(mktMaxW + 32, ctx.measureText(mktPillTxt).width + 32);
      const mPillX = rPillX - 12 - mPillW;
      __scFillRoundRect(ctx, mPillX, by + 5, mPillW, 38, 19, "rgba(255,255,255,0.06)", "rgba(255,255,255,0.14)", 1.5);
      ctx.fillStyle = "#E2E8F0";
      ctx.textAlign = "center";
      ctx.fillText(mktPillTxt, mPillX + mPillW / 2, by + 24);
    }

    // Divisor sutil
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + 38, by + 68);
    ctx.lineTo(cx + cw - 38, by + 68);
    ctx.stroke();

    // 4. Player Hero (y=164..304)
    const hy = by + 90;
    const avSize = 130;
    const avX = cx + 38;
    __scFillRoundRect(ctx, avX, hy, avSize, avSize, 26, "#141A24", "rgba(255,255,255,0.16)", 2);
    if (headshotImg) {
      ctx.save();
      __scRoundRectPath(ctx, avX + 1, hy + 1, avSize - 2, avSize - 2, 25);
      ctx.clip();
      const aspect = headshotImg.naturalWidth / headshotImg.naturalHeight;
      let dw = avSize, dh = avSize, dx = avX, dy = hy;
      if (aspect > 1) {
        dw = avSize * aspect;
        dx = avX - (dw - avSize) / 2;
      } else {
        dh = avSize / aspect;
        dy = hy;
      }
      ctx.drawImage(headshotImg, dx, dy, dw, dh);
      ctx.restore();
    } else {
      const ini = (currentPlayer.name || "NB").split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
      ctx.fillStyle = "#34D399";
      ctx.font = `900 44px ${FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ini, avX + avSize / 2, hy + avSize / 2);
    }

    // Nome + time + posição
    const nameX = avX + avSize + 24;
    const heroRight = cx + cw - 38;
    const rightColReserve = nextOppInfo ? 252 : 30;
    const maxNameW = (heroRight - rightColReserve) - nameX;
    const pName = String(currentPlayer.name || "Jogador");
    const nameSz = __scFitText(ctx, pName, maxNameW, 42, 26, "900");
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${nameSz}px ${FONT}`;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(__scEllipsize(ctx, pName, maxNameW), nameX, hy + 36);

    let metaX = nameX;
    if (teamLogoImg) {
      ctx.drawImage(teamLogoImg, metaX, hy + 68, 28, 28);
      metaX += 36;
    }
    const metaMaxW = Math.max(80, (heroRight - rightColReserve) - metaX);
    const posStr = currentPlayer.pos && currentPlayer.pos !== "-" ? ` • ${String(currentPlayer.pos)}` : "";
    const metaRaw = `${teamName}${posStr}`;
    ctx.font = `700 22px ${FONT}`;
    if (ctx.measureText(metaRaw).width > metaMaxW) ctx.font = `700 19px ${FONT}`;
    ctx.fillStyle = "#9CA3AF";
    ctx.fillText(__scEllipsize(ctx, metaRaw, metaMaxW), metaX, hy + 82);

    // Status pill
    const stRaw = String(currentPlayer.status || "Active").toLowerCase();
    let stLbl = "DISPONÍVEL";
    let stCol = "#34D399";
    let stBg = "rgba(16,185,129,0.14)";
    let stBd = "rgba(16,185,129,0.42)";
    if (stRaw.includes("out") || stRaw.includes("susp") || stRaw.includes("inj")) {
      stLbl = "FORA (OUT)";
      stCol = "#F87171";
      stBg = "rgba(239,68,68,0.16)";
      stBd = "rgba(239,68,68,0.45)";
    } else if (stRaw.includes("quest") || stRaw.includes("day") || stRaw.includes("doubt")) {
      stLbl = "DÚVIDA";
      stCol = "#FBBF24";
      stBg = "rgba(245,158,11,0.16)";
      stBd = "rgba(245,158,11,0.45)";
    }
    ctx.font = `800 15px ${FONT}`;
    const stW = ctx.measureText(stLbl).width + 40;
    __scFillRoundRect(ctx, nameX, hy + 101, stW, 28, 14, stBg, stBd, 1.2);
    ctx.fillStyle = stCol;
    ctx.beginPath();
    ctx.arc(nameX + 14, hy + 115, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = "left";
    ctx.fillText(stLbl, nameX + 24, hy + 115);

    // Próximo Jogo à direita
    if (nextOppInfo) {
      const nxRight = heroRight;
      const nxMaxW = 224;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.font = `800 15px ${FONT}`;
      ctx.fillStyle = "#8B949E";
      ctx.fillText("PRÓXIMO", nxRight - (nextOppLogoImg ? 36 : 0), hy + 24);
      if (nextOppLogoImg) {
        ctx.drawImage(nextOppLogoImg, nxRight - 30, hy + 8, 30, 30);
      }
      const oppRaw = String(nextOppInfo.oppShort || nextOppInfo.oppAbbr || "NBA");
      const oppSz = __scFitText(ctx, oppRaw, nxMaxW, 28, 20, "900");
      ctx.font = `900 ${oppSz}px ${FONT}`;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(__scEllipsize(ctx, oppRaw, nxMaxW), nxRight, hy + 60);
      ctx.font = `700 18px ${FONT}`;
      ctx.fillStyle = "#9CA3AF";
      ctx.fillText(__scEllipsize(ctx, String(nextOppInfo.whenTxt || "A definir"), nxMaxW), nxRight, hy + 92);
      ctx.font = `800 15px ${FONT}`;
      ctx.fillStyle = "#34D399";
      ctx.fillText(String(nextOppInfo.locWord || ""), nxRight, hy + 118);
    }

    // 5. Barra de 4 Métricas (LINHA | ODD ou MIN | ACERTO | MÉDIA)
    const my = hy + avSize + 28;
    const mh = 114;
    const mGap = 14;
    const mTotalW = cw - 76;
    const tileW = (mTotalW - mGap * 3) / 4;

    const realOddInfo = typeof __lookupRealOddForProp === "function"
      ? __lookupRealOddForProp(currentPlayer.name, currentPlayer.team, currentStat, currentLine, chartDir)
      : null;
    const hasRealOdd = Boolean(realOddInfo && realOddInfo.match);

    const dirPrefix = isDD ? "SIM" : `${chartDir === "under" ? "U" : "O"} ${currentLine.toFixed(1)}`;
    const dirCol = chartDir === "under" ? "#F87171" : "#34D399";
    const hitCol = pct >= 80 ? "#34D399" : (pct >= 60 ? "#FBBF24" : "#F87171");

    const tiles = [
      {
        lbl: "LINHA",
        val: dirPrefix,
        valCol: dirCol,
        sub: cfg.label
      },
      hasRealOdd
        ? {
            lbl: `ODD (${realOddInfo.match.bookShort})`,
            val: `${realOddInfo.exact ? "" : "~"}${realOddInfo.match.price.toFixed(2)}`,
            valCol: "#FFFFFF",
            sub: realOddInfo.match.bookTitle || "Casa de Aposta"
          }
        : {
            lbl: "MINUTOS",
            val: `${avgMin.toFixed(1)}'`,
            valCol: "#93C5FD",
            sub: `Média Ú. ${games.length}`
          },
      {
        lbl: "ACERTO",
        val: `${pct}%`,
        valCol: hitCol,
        sub: `${hits} de ${games.length} jogos`
      },
      {
        lbl: "MÉDIA",
        val: isDD ? `${pct}%` : avgStat.toFixed(1),
        valCol: "#FFFFFF",
        sub: hasRealOdd ? `Min: ${avgMin.toFixed(1)}'` : `Filtro: ${games.length}J`
      }
    ];

    tiles.forEach((t, i) => {
      const tx = cx + 38 + i * (tileW + mGap);
      const innerX = tx + 20;
      const innerW = tileW - 40;
      __scFillRoundRect(ctx, tx, my, tileW, mh, 18, "#10141C", "rgba(255,255,255,0.09)", 1.5);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";

      ctx.font = `800 14px ${FONT}`;
      ctx.fillStyle = "#8B949E";
      ctx.fillText(__scEllipsize(ctx, String(t.lbl || ""), innerW), innerX, my + 25);

      const valRaw = String(t.val == null ? "-" : t.val);
      const valSz = __scFitText(ctx, valRaw, innerW, 34, 22, "900");
      ctx.font = `900 ${valSz}px ${FONT}`;
      ctx.fillStyle = t.valCol;
      ctx.fillText(__scEllipsize(ctx, valRaw, innerW), innerX, my + 62);

      ctx.font = `700 14px ${FONT}`;
      ctx.fillStyle = "#9CA3AF";
      ctx.fillText(__scEllipsize(ctx, String(t.sub || ""), innerW), innerX, my + 94);
    });

    // 6. Área do Gráfico de Barras (y=498..968)
    const gx = cx + 38;
    const gy = my + mh + 24;
    const gw = cw - 76;
    const gh = 472;
    __scFillRoundRect(ctx, gx, gy, gw, gh, 24, "#07090D", "rgba(255,255,255,0.08)", 1.5);

    const padLeft = 82;
    const padRight = 28;
    const padTop = 52;
    const padBottom = 112;
    const plotX = gx + padLeft;
    const plotY = gy + padTop;
    const plotW = gw - padLeft - padRight;
    const plotH = gh - padTop - padBottom;
    const baseY = plotY + plotH;

    const rawMax = Math.max(isDD ? 1.2 : currentLine * 1.22, ...vals, 1);
    const niceTop = isDD ? 1.2 : (rawMax <= 5 ? Math.ceil(rawMax) : Math.ceil(rawMax / 4) * 4);
    const ticks = isDD ? [0, 1] : [0, Math.round(niceTop * 0.5), niceTop];

    // Gridlines horizontais + eixo Y
    ticks.forEach(tk => {
      const yPos = baseY - (tk / niceTop) * plotH;
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(plotX, yPos);
      ctx.lineTo(plotX + plotW, yPos);
      ctx.stroke();

      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.font = `700 20px ${FONT}`;
      ctx.fillStyle = "#6B7280";
      ctx.fillText(isDD ? (tk ? "SIM" : "0") : String(tk), plotX - 16, yPos);
    });

    // Barras
    const n = games.length;
    const slotW = plotW / Math.max(1, n);
    const barW = Math.min(84, Math.max(18, slotW * (n <= 8 ? 0.68 : 0.74)));

    games.forEach((g, idx) => {
      const v = vals[idx] || 0;
      const evV = evalVals[idx] || 0;
      const hit = isDD ? evV === 1 : (chartDir === "under" ? evV < currentLine : evV > currentLine);
      const barH = Math.max(22, Math.round((v / niceTop) * plotH));
      const cxBar = plotX + (idx + 0.5) * slotW;
      const bxBar = cxBar - barW / 2;
      const byBar = baseY - barH;

      if (isPotMode) {
        // Barra vazada externa (potencial / chances)
        __scFillRoundRect(ctx, bxBar, byBar, barW, barH, 6, "#080A0D", "rgba(255,255,255,0.62)", 2.2);
        const baseReal = currentStat === "pot_ast" ? (g.ast || 0) : (g.reb || 0);
        const clampedBase = Math.min(v, Math.max(0, baseReal));
        const ratio = v > 0 ? Math.min(1, Math.max(0.18, clampedBase / v)) : 0.35;
        const innerH = Math.max(20, Math.round(barH * ratio));
        const grad = ctx.createLinearGradient(0, baseY - innerH, 0, baseY);
        if (hit) {
          grad.addColorStop(0, "#34D399");
          grad.addColorStop(1, "#16A34A");
        } else {
          grad.addColorStop(0, "#F87171");
          grad.addColorStop(1, "#DC2626");
        }
        __scFillRoundRect(ctx, bxBar + 2, baseY - innerH, barW - 4, innerH - 1, 4, grad, null);

        // Valor total no topo + valor real dentro da base
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.font = `800 ${n <= 10 ? 22 : 17}px ${FONT}`;
        ctx.fillStyle = "#E5E7EB";
        ctx.fillText(String(v), cxBar, byBar - 6);

        ctx.textBaseline = "bottom";
        ctx.font = `900 ${n <= 10 ? 21 : 15}px ${FONT}`;
        ctx.fillStyle = hit ? "#042114" : "#FFFFFF";
        ctx.fillText(String(clampedBase), cxBar, baseY - 6);
      } else {
        const grad = ctx.createLinearGradient(0, byBar, 0, baseY);
        if (hit) {
          grad.addColorStop(0, "#34D399");
          grad.addColorStop(1, "#16A34A");
        } else {
          grad.addColorStop(0, "#F87171");
          grad.addColorStop(1, "#DC2626");
        }
        __scFillRoundRect(ctx, bxBar, byBar, barW, barH, 6, grad, "rgba(255,255,255,0.22)", 1.5);

        const vTxt = isDD ? (v ? "S" : "N") : String(v);
        ctx.textAlign = "center";
        ctx.font = `900 ${n <= 8 ? 24 : (n <= 12 ? 19 : 15)}px ${FONT}`;
        if (barH >= 34) {
          ctx.textBaseline = "bottom";
          ctx.fillStyle = hit ? "#042114" : "#FFFFFF";
          ctx.fillText(vTxt, cxBar, baseY - 8);
        } else {
          ctx.textBaseline = "bottom";
          ctx.fillStyle = "#F8FAFC";
          ctx.fillText(vTxt, cxBar, byBar - 5);
        }
      }

      // Rodapé da barra: minutos (se ON), escudo/sigla do adversário e data
      const oppShort = String(g.opp || "NBA").replace(/^vs\s+/i, "").replace(/^@\s+/i, "").trim().toUpperCase();
      let footY = baseY + 14;
      if (showChartMinutes && n <= 12) {
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `800 ${n <= 8 ? 16 : 13}px ${FONT}`;
        ctx.fillStyle = "#60A5FA";
        ctx.fillText(`${g.min || 0}'`, cxBar, footY);
        footY += 22;
      }
      const oImg = oppLogoMap.get(oppShort);
      const logoSz = n <= 8 ? 34 : (n <= 12 ? 26 : 20);
      if (oImg) {
        ctx.drawImage(oImg, cxBar - logoSz / 2, footY, logoSz, logoSz);
        footY += logoSz + 6;
      } else {
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `900 ${n <= 10 ? 16 : 12}px ${FONT}`;
        ctx.fillStyle = "#CBD5E1";
        ctx.fillText(oppShort.slice(0, 3), cxBar, footY + 4);
        footY += 26;
      }
      if (n <= 12) {
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `700 ${n <= 8 ? 16 : 13}px ${FONT}`;
        ctx.fillStyle = "#9CA3AF";
        ctx.fillText(String(g.date || ""), cxBar, footY);
      }
    });

    // Linha de referência branca (Linha alvo) por cima das barras
    const refVal = isDD ? 0.5 : currentLine;
    const refY = Math.max(plotY, Math.min(baseY, baseY - (refVal / niceTop) * plotH));
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(plotX, refY);
    ctx.lineTo(plotX + plotW, refY);
    ctx.stroke();

    const refLbl = isDD ? "DD" : currentLine.toFixed(1);
    ctx.font = `900 18px ${FONT}`;
    const refTagW = Math.max(58, ctx.measureText(refLbl).width + 18);
    __scFillRoundRect(ctx, plotX - refTagW - 6, refY - 15, refTagW, 30, 8, "#0B0E14", "rgba(255,255,255,0.45)", 1.6);
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(refLbl, plotX - refTagW / 2 - 6, refY);

    // 7. Bloco de Splits: L5 | L10 | L15 | L20 (y=996..1136)
    const sy = gy + gh + 24;
    const sh = 136;
    const sGap = 14;
    const sTileW = (gw - sGap * 3) / 4;
    const baseAllGames = getFilteredBaseGames();
    const splitWins = [5, 10, 15, 20];

    splitWins.forEach((w, idx) => {
      const sl = baseAllGames.slice(0, w);
      const tot = sl.length;
      const slHits = sl.filter(g => {
        const v = getStatVal(g, baseEvalStat);
        if (isDD) return v === 1;
        return chartDir === "under" ? v < currentLine : v > currentLine;
      }).length;
      const slAvg = tot ? (sl.reduce((s, g) => s + getStatVal(g, baseEvalStat), 0) / tot) : 0;
      const slPct = tot ? Math.round((slHits / tot) * 100) : 0;
      const isAct = chartWindow === w;
      const sx = gx + idx * (sTileW + sGap);
      const pctCol = slPct >= 80 ? "#34D399" : (slPct >= 55 ? "#FBBF24" : "#F87171");

      __scFillRoundRect(
        ctx, sx, sy, sTileW, sh, 20,
        isAct ? "#171E28" : "#10141B",
        isAct ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.08)",
        isAct ? 2 : 1.5
      );
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `800 20px ${FONT}`;
      ctx.fillStyle = isAct ? "#FFFFFF" : "#9CA3AF";
      ctx.fillText(`L${w}`, sx + sTileW / 2, sy + 30);

      ctx.font = `900 34px ${FONT}`;
      ctx.fillStyle = tot ? pctCol : "#6B7280";
      ctx.fillText(tot ? `${slPct}%` : "-", sx + sTileW / 2, sy + 72);

      ctx.font = `700 18px ${FONT}`;
      ctx.fillStyle = "#9CA3AF";
      const splitSub = tot ? (isDD ? `${slHits}/${tot}` : `Méd ${slAvg.toFixed(1)} • ${slHits}/${tot}`) : "-";
      ctx.fillText(__scEllipsize(ctx, splitSub, sTileW - 26), sx + sTileW / 2, sy + 109);
    });

    // 8. Rodapé discreto com marca
    const venueTxt = venueFilter === "home" ? "Em Casa" : (venueFilter === "away" ? "Fora de Casa" : "Casa + Fora");
    const dirName = isDD ? "Duplo-Duplo" : (chartDir === "under" ? "Under" : "Over");
    const nowStr = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
    const divY = sy + sh + 62;
    const fy = divY + 32;

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx, divY);
    ctx.lineTo(gx + gw, divY);
    ctx.stroke();

    const footBrandTxt = "SafeStats • NBA Analytics";
    ctx.textBaseline = "middle";
    ctx.font = `800 17px ${FONT}`;
    const footBrandW = ctx.measureText(footBrandTxt).width;
    const footRight = gx + gw;
    ctx.textAlign = "right";
    ctx.fillStyle = "#34D399";
    ctx.fillText(footBrandTxt, footRight, fy);
    ctx.beginPath();
    ctx.arc(footRight - footBrandW - 14, fy, 4, 0, Math.PI * 2);
    ctx.fill();

    const footLeftMaxW = gw - footBrandW - 44;
    ctx.textAlign = "left";
    ctx.font = `700 17px ${FONT}`;
    ctx.fillStyle = "#7A8494";
    ctx.fillText(__scEllipsize(ctx, `${venueTxt}  •  ${dirName}  •  ${nowStr}`, footLeftMaxW), gx + 4, fy);

    ctx.textAlign = "left";
    ctx.font = `600 13px ${FONT}`;
    ctx.fillStyle = "#4B5563";
    ctx.fillText(__scEllipsize(ctx, "Dados estatísticos para fins informativos. Aposte com responsabilidade. +18", gw - 8), gx + 4, fy + 38);

    return canvas;
  }

  async function __openShareCardModal() {
    if (!currentPlayer) {
      showToast("Selecione um jogador primeiro.");
      return;
    }
    const modal = $("shareCardModal");
    const imgEl = $("shareCardPreviewImg");
    const loadEl = $("shareCardLoadingBox");
    const shareBtn = $("btnShareCardNative");
    const dlBtn = $("btnDownloadCardPng");
    const titleEl = $("shareCardTitle");
    const subEl = $("shareCardSub");
    if (!modal) return;

    const cfg = STAT_CONFIG[currentStat] || { label: "Pontos" };
    if (titleEl) titleEl.textContent = `${currentPlayer.name} • ${cfg.label}`;
    if (subEl) subEl.textContent = "Gerando imagem em alta resolução...";

    __lastShareCardBlob = null;
    __lastShareCardDataUrl = "";
    if (imgEl) { imgEl.style.display = "none"; imgEl.src = ""; }
    if (loadEl) {
      loadEl.style.display = "block";
      loadEl.innerHTML = __ssSkeleton("bars", "Montando card do gráfico...");
    }
    if (shareBtn) shareBtn.disabled = true;
    if (dlBtn) dlBtn.disabled = true;

    modal.classList.add("open");
    __ssFocusModal(modal, "#shareCardCloseBtn");

    try {
      const canvas = await __renderPlayerShareCardCanvas();
      if (!canvas) {
        if (loadEl) loadEl.innerHTML = __ssState({
          icon: "chart",
          title: "Jogos insuficientes",
          text: "Não há jogos suficientes neste filtro para gerar o card.",
          compact: true
        });
        return;
      }

      const dataUrl = canvas.toDataURL("image/png");
      __lastShareCardDataUrl = dataUrl;

      const safeName = String(currentPlayer.name || "jogador")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      __lastShareCardFilename = `safestats-${safeName}-${currentStat}-${currentLine.toFixed(1)}.png`;

      await new Promise((resolve) => {
        canvas.toBlob((blob) => {
          __lastShareCardBlob = blob;
          resolve();
        }, "image/png");
      });

      if (loadEl) loadEl.style.display = "none";
      if (imgEl) {
        imgEl.src = dataUrl;
        imgEl.style.display = "block";
      }
      if (subEl) subEl.textContent = "Card gerado • pronto para compartilhar ou salvar";
      if (shareBtn) shareBtn.disabled = false;
      if (dlBtn) dlBtn.disabled = false;
    } catch (err) {
      if (loadEl) loadEl.innerHTML = __ssState({
        kind: "error",
        icon: "alert",
        title: "Não foi possível gerar o card",
        text: "Algo falhou ao montar a imagem agora. Tente novamente.",
        compact: true
      });
    }
  }

  function __triggerDownloadShareCard() {
    if (!__lastShareCardDataUrl) return;
    const a = document.createElement("a");
    a.href = __lastShareCardDataUrl;
    a.download = __lastShareCardFilename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("Card PNG baixado!");
  }

  async function __triggerNativeShareCard() {
    if (!__lastShareCardDataUrl) return;
    const cfg = STAT_CONFIG[currentStat] || { label: "Pontos" };
    const shareTitle = `${currentPlayer?.name || "SafeStats"} • ${cfg.label}`;
    const shareText = `${currentPlayer?.name || ""} — ${chartDir === "under" ? "Menos" : "Mais"} de ${currentLine.toFixed(1)} ${cfg.label} (SafeStats)`;

    try {
      if (__lastShareCardBlob && navigator.share && typeof File !== "undefined") {
        const file = new File([__lastShareCardBlob], __lastShareCardFilename, { type: "image/png" });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: shareTitle, text: shareText });
          return;
        }
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    __triggerDownloadShareCard();
  }

  if ($("btnGenerateShareCard")) {
    $("btnGenerateShareCard").onclick = () => __openShareCardModal();
  }
  if ($("shareCardCloseBtn")) {
    $("shareCardCloseBtn").onclick = () => __scCloseModal();
  }
  if ($("shareCardModal")) {
    $("shareCardModal").onclick = (e) => {
      if (e.target === $("shareCardModal")) __scCloseModal();
    };
  }
  if ($("btnShareCardNative")) {
    $("btnShareCardNative").onclick = () => __triggerNativeShareCard();
  }
  if ($("btnDownloadCardPng")) {
    $("btnDownloadCardPng").onclick = () => __triggerDownloadShareCard();
  }


  // ===== V20: GESTO ARRASTAR DA ESQUERDA PARA DIREITA PARA VOLTAR NA ABA TIMES =====
  (function __initTeamsSwipeBack() {
    const tabTeams = $("tab-teams");
    const pill = $("ssSwipeBackPill");
    if (!tabTeams) return;

    const SCROLL_BLOCK_SELECTOR = [
      "input", "textarea", "select",
      ".sh-ref-line", ".sh-chart-scroll", ".sh-stat-strip",
      ".tm-filter-strip", ".fav-strip-row", ".tr-market-tabs",
      ".tm-live-qtable", ".table-wrap"
    ].join(", ");

    let activeEl = null;
    let activeKind = ""; // "team" | "player"
    let startX = 0;
    let startY = 0;
    let startTs = 0;
    let lastDx = 0;
    let lockState = ""; // "" | "swipe" | "scroll"
    let reachedReady = false;
    let animatingOut = false;

    const hasOpenModal = () => {
      return Boolean(
        $("oddsConfigModal")?.classList.contains("open") ||
        $("shareCardModal")?.classList.contains("open") ||
        $("matchDetailModal")?.classList.contains("open")
      );
    };

    const isInsideHorizScroll = (target, touchStartX) => {
      if (!target || !target.closest) return false;
      // Inputs e linha arrastável do gráfico nunca disparam swipe-back
      if (target.closest("input, textarea, select, .sh-ref-line")) return true;
      // Na borda esquerda (<= 44px), prioriza o gesto de voltar estilo iOS
      if (touchStartX <= 44) return false;
      if (target.closest(SCROLL_BLOCK_SELECTOR)) return true;
      let cur = target;
      while (cur && cur !== tabTeams && cur !== document.body) {
        if (cur.scrollWidth > cur.clientWidth + 6) {
          const st = window.getComputedStyle(cur);
          if (st && (st.overflowX === "auto" || st.overflowX === "scroll")) {
            return true;
          }
        }
        cur = cur.parentElement;
      }
      return false;
    };

    const hidePill = () => {
      if (!pill) return;
      pill.classList.remove("is-ready");
      pill.style.transition = "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease";
      pill.style.opacity = "0";
      pill.style.transform = "translate3d(-52px, -50%, 0) scale(0.82)";
    };

    const resetActiveStyles = (el) => {
      if (!el) return;
      el.classList.remove("ss-swipe-snap-back", "ss-swipe-exit-right");
      el.style.transform = "";
      el.style.opacity = "";
      el.style.willChange = "";
    };

    const performBackAction = (kind) => {
      if (kind === "player") {
        if (typeof __restorePlayerViewHome === "function") {
          __restorePlayerViewHome(true);
        }
      } else if (kind === "team") {
        __tmSelectedTeam = null;
        if (typeof __tmStopLivePoll === "function") __tmStopLivePoll();
        if ($("teamDetailView")) $("teamDetailView").style.display = "none";
        if ($("tmPlayerDetailView")) $("tmPlayerDetailView").style.display = "none";
        if ($("teamsGridView")) {
          $("teamsGridView").style.display = "block";
          if (typeof __triggerViewTransition === "function") {
            __triggerViewTransition($("teamsGridView"), "left");
          }
        }
        if (typeof __renderTeamsGrid === "function") __renderTeamsGrid();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    tabTeams.addEventListener("touchstart", (e) => {
      if (animatingOut || e.touches.length !== 1) return;
      if (!tabTeams.classList.contains("active") || hasOpenModal()) return;

      const playerView = $("tmPlayerDetailView");
      const teamView = $("teamDetailView");
      let candEl = null;
      let candKind = "";

      if (playerView && playerView.style.display !== "none" && __tmPlayerOpenInTeams) {
        candEl = playerView;
        candKind = "player";
      } else if (teamView && teamView.style.display !== "none" && __tmSelectedTeam) {
        candEl = teamView;
        candKind = "team";
      } else {
        return;
      }

      const t = e.touches[0];
      if (isInsideHorizScroll(e.target, t.clientX)) return;

      activeEl = candEl;
      activeKind = candKind;
      startX = t.clientX;
      startY = t.clientY;
      startTs = Date.now();
      lastDx = 0;
      lockState = "";
      reachedReady = false;
    }, { passive: true });

    tabTeams.addEventListener("touchmove", (e) => {
      if (!activeEl || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (!lockState) {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 10 && absY < 10) return;
        if (dx > 0 && absX > absY * 1.35) {
          lockState = "swipe";
          activeEl.classList.remove("ss-view-enter-right", "ss-view-enter-left", "ss-swipe-snap-back", "ss-swipe-exit-right");
          activeEl.style.willChange = "transform, opacity";
        } else {
          lockState = "scroll";
          activeEl = null;
          return;
        }
      }

      if (lockState === "swipe") {
        if (e.cancelable) e.preventDefault();
        lastDx = Math.max(0, dx);
        const threshold = 84;
        const progress = Math.min(1, lastDx / threshold);
        const visualX = Math.min(lastDx * 0.72, window.innerWidth * 0.78);

        activeEl.style.transform = `translate3d(${visualX.toFixed(1)}px, 0, 0)`;
        activeEl.style.opacity = String((1 - progress * 0.22).toFixed(3));

        if (pill) {
          const pillX = -52 + progress * 56;
          const pillScale = 0.82 + progress * 0.18;
          pill.style.transition = "background 0.16s ease, border-color 0.16s ease, color 0.16s ease";
          pill.style.opacity = String(Math.min(1, progress * 1.25).toFixed(3));
          pill.style.transform = `translate3d(${pillX.toFixed(1)}px, -50%, 0) scale(${pillScale.toFixed(3)})`;
          const isReadyNow = lastDx >= threshold;
          pill.classList.toggle("is-ready", isReadyNow);
          if (isReadyNow && !reachedReady) {
            reachedReady = true;
            if (typeof __tapHaptic === "function") __tapHaptic(10);
          } else if (!isReadyNow && reachedReady) {
            reachedReady = false;
          }
        }
      }
    }, { passive: false });

    const finishTouch = (cancelled = false) => {
      if (!activeEl) return;
      const el = activeEl;
      const kind = activeKind;
      const wasSwipe = lockState === "swipe";
      const elapsed = Math.max(1, Date.now() - startTs);
      const velocity = lastDx / elapsed;

      activeEl = null;
      activeKind = "";
      lockState = "";

      if (!wasSwipe) {
        resetActiveStyles(el);
        hidePill();
        return;
      }

      const shouldGoBack = !cancelled && (lastDx >= 84 || (lastDx >= 46 && velocity >= 0.42));
      hidePill();

      if (shouldGoBack) {
        animatingOut = true;
        if (typeof __tapHaptic === "function") __tapHaptic(10);
        el.classList.add("ss-swipe-exit-right");
        el.style.transform = `translate3d(${Math.round(window.innerWidth * 0.36)}px, 0, 0)`;
        el.style.opacity = "0";
        setTimeout(() => {
          resetActiveStyles(el);
          performBackAction(kind);
          animatingOut = false;
        }, 155);
      } else {
        el.classList.add("ss-swipe-snap-back");
        el.style.transform = "translate3d(0, 0, 0)";
        el.style.opacity = "1";
        setTimeout(() => resetActiveStyles(el), 245);
      }
    };

    tabTeams.addEventListener("touchend", () => finishTouch(false), { passive: true });
    tabTeams.addEventListener("touchcancel", () => finishTouch(true), { passive: true });
  })();

  // Ativa gesto de arrastar para baixo nas gavetas (Bottom Sheets) — imediato + após DOMContentLoaded

  // ===== V27: LIVE PLAYER SHEET (QUADRA DE MADEIRA + MAPA DE ARREMESSOS + PROPS + ESTATÍSTICAS) =====
  let __lpTeamPlayersSnapshot = [];
  let __lpSheetState = {
    open: false,
    players: [],
    idx: 0,
    teamAbbr: "",
    playerId: "",
    playerName: "",
    selectedShotIdx: -1
  };
  let __lpLastRenderSig = "";
  let __lpScrollTouching = false;
  let __lpScrollTouchTimer = null;
  let __lpPendingRefresh = false;

  function __lpTranslatePosPt(posAbbr, posFull = "") {
    const p = String(posAbbr || "").toUpperCase().trim();
    if (p === "PG") return "Armador";
    if (p === "SG") return "Ala-Armador";
    if (p === "G") return "Armador";
    if (p === "SF") return "Ala";
    if (p === "PF") return "Ala-Pivô";
    if (p === "F") return "Ala";
    if (p === "C") return "Pivô";
    const pf = String(posFull || "").toLowerCase();
    if (pf.includes("point")) return "Armador";
    if (pf.includes("shooting")) return "Ala-Armador";
    if (pf.includes("guard")) return "Armador";
    if (pf.includes("power")) return "Ala-Pivô";
    if (pf.includes("forward")) return "Ala";
    if (pf.includes("center")) return "Pivô";
    return p || "Jogador";
  }

  function __lpFmtSlash(valStr) {
    const s = String(valStr || "-").trim();
    if (!s || s === "-") return "-";
    return s.replace("-", "/");
  }

  function __lpExtractPlayerShots(playerId, playerName) {
    const plays = Array.isArray(activeMatchSummary?.plays) ? activeMatchSummary.plays : [];
    const pidStr = String(playerId || "").trim();
    const pNorm = normName(playerName || "");
    const shots = [];

    for (const pl of plays) {
      if (!pl || !pl.shootingPlay) continue;
      const typLow = String(pl.type?.text || "").toLowerCase();
      const txtLow = String(pl.text || "").toLowerCase();
      if (typLow.includes("free throw") || txtLow.includes("free throw")) continue;

      const part0 = Array.isArray(pl.participants) && pl.participants.length ? pl.participants[0] : null;
      const athId = String(part0?.athlete?.id || "");
      let matches = false;
      if (pidStr && athId && athId === pidStr) {
        matches = true;
      } else if (!athId && pNorm) {
        const lastNm = pNorm.split(" ").slice(-1)[0];
        if (lastNm && lastNm.length >= 3 && normName(pl.text || "").startsWith(lastNm)) {
          matches = true;
        }
      }
      if (!matches) continue;

      const coord = pl.coordinate || {};
      let rawX = Number(coord.x);
      let rawY = Number(coord.y);
      const hasValidCoord =
        Number.isFinite(rawX) && Number.isFinite(rawY) &&
        rawX >= -5 && rawX <= 55 &&
        rawY >= -8 && rawY <= 100 &&
        Math.abs(rawX) < 1000 && Math.abs(rawY) < 1000;

      if (!hasValidCoord) continue;

      // Normaliza para meia-quadra (x: 0..50 pés, y: 0..34 pés a partir do aro)
      if (rawY > 47) rawY = Math.max(0, 94 - rawY);
      const clampedX = Math.max(1.5, Math.min(48.5, rawX));
      const clampedY = Math.max(0, Math.min(31.5, rawY));

      const svgX = clampedX * 10;
      const svgY = 42 + clampedY * 9.3;

      const pNum = Number(pl.period?.number || 1);
      const pLbl = pNum <= 4 ? `Q${pNum}` : `OT${pNum - 4}`;
      const clk = String(pl.clock?.displayValue || "");
      const made = Boolean(pl.scoringPlay);
      const isThree = Number(pl.scoreValue) === 3 || /three point|3-pt|3pt/i.test(typLow + " " + txtLow);
      const shotKind = isThree ? "3 Pontos" : (/dunk/i.test(typLow + " " + txtLow) ? "Enterrada" : (/layup/i.test(typLow + " " + txtLow) ? "Bandeja" : "2 Pontos"));

      shots.push({
        svgX: Math.max(16, Math.min(484, svgX)),
        svgY: Math.max(22, Math.min(334, svgY)),
        made,
        isThree,
        label: `${pLbl} ${clk} • ${shotKind} (${made ? "Convertido" : "Errado"})`
      });
    }
    return shots;
  }

  function __lpBuildWoodenCourtSvg(shots, madeFillColor) {
    // 26 tábuas verticais de madeira com variação realista de parquet
    const plankColors = [
      "#C98F4F", "#BF8445", "#D09859", "#B87D3F",
      "#C58A4A", "#CC9354", "#BA7F41", "#C78D4D"
    ];
    const planksCount = 25;
    const plankW = 500 / planksCount;
    let planksSvg = "";
    for (let i = 0; i < planksCount; i++) {
      const col = plankColors[i % plankColors.length];
      planksSvg += `<rect x="${(i * plankW).toFixed(1)}" y="0" width="${(plankW + 0.6).toFixed(1)}" height="352" fill="${col}" />`;
      // Emenda horizontal discreta de taco de madeira
      const seamY1 = ((i * 67 + 45) % 290) + 25;
      const seamY2 = ((i * 113 + 170) % 290) + 25;
      planksSvg += `<line x1="${(i * plankW).toFixed(1)}" y1="${seamY1}" x2="${((i + 1) * plankW).toFixed(1)}" y2="${seamY1}" stroke="rgba(75,42,14,0.16)" stroke-width="1" />`;
      planksSvg += `<line x1="${(i * plankW).toFixed(1)}" y1="${seamY2}" x2="${((i + 1) * plankW).toFixed(1)}" y2="${seamY2}" stroke="rgba(75,42,14,0.14)" stroke-width="1" />`;
    }

    const shotsSvg = shots.map((sh, i) => {
      const isSel = __lpSheetState.selectedShotIdx === i;
      const r = isSel ? 11.5 : 9.2;
      if (sh.made) {
        return `<circle class="lp-shot-dot" data-lp-shot="${i}" cx="${sh.svgX.toFixed(1)}" cy="${sh.svgY.toFixed(1)}" r="${r}" fill="${madeFillColor}" stroke="#FFFFFF" stroke-width="${isSel ? 3 : 2.1}" />`;
      }
      return `<circle class="lp-shot-dot" data-lp-shot="${i}" cx="${sh.svgX.toFixed(1)}" cy="${sh.svgY.toFixed(1)}" r="${r}" fill="rgba(10,12,16,0.18)" stroke="#FFFFFF" stroke-width="${isSel ? 3 : 2}" />`;
    }).join("");

    return `
      <svg class="lp-court-svg" viewBox="0 0 500 352" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="lpWoodGlow" cx="50%" cy="28%" r="72%">
            <stop offset="0%" stop-color="rgba(255,244,214,0.16)" />
            <stop offset="100%" stop-color="rgba(42,20,5,0.22)" />
          </radialGradient>
        </defs>
        ${planksSvg}
        <rect x="0" y="0" width="500" height="352" fill="url(#lpWoodGlow)" />

        <!-- Linhas oficiais da meia-quadra em branco nítido -->
        <g stroke="rgba(255,255,255,0.88)" fill="none" stroke-width="2.2" stroke-linecap="round">
          <!-- Borda superior / linha de fundo -->
          <line x1="0" y1="2" x2="500" y2="2" stroke-width="2.6" />
          <!-- Garrafão externo (16 pés = 160px) e interno -->
          <rect x="170" y="2" width="160" height="184" />
          <rect x="190" y="2" width="120" height="184" stroke-opacity="0.45" stroke-width="1.4" />
          <!-- Marcas laterais do garrafão -->
          <line x1="163" y1="68" x2="170" y2="68" /><line x1="330" y1="68" x2="337" y2="68" />
          <line x1="163" y1="96" x2="170" y2="96" /><line x1="330" y1="96" x2="337" y2="96" />
          <line x1="163" y1="126" x2="170" y2="126" /><line x1="330" y1="126" x2="337" y2="126" />
          <line x1="163" y1="156" x2="170" y2="156" /><line x1="330" y1="156" x2="337" y2="156" />
          <!-- Círculo do lance livre (metade inferior sólida + superior tracejada) -->
          <path d="M 190 186 A 60 60 0 0 0 310 186" />
          <path d="M 190 186 A 60 60 0 0 1 310 186" stroke-dasharray="6 6" stroke-opacity="0.72" />
          <!-- Tabela, aro e área restrita -->
          <line x1="220" y1="28" x2="280" y2="28" stroke-width="3" />
          <line x1="250" y1="28" x2="250" y2="34" stroke-width="2.2" />
          <circle cx="250" cy="42" r="8.5" stroke-width="2.4" />
          <path d="M 214 42 A 36 36 0 0 0 286 42" stroke-opacity="0.82" />
          <!-- Linha de 3 pontos (cantos retos + arco) -->
          <line x1="32" y1="2" x2="32" y2="128" />
          <line x1="468" y1="2" x2="468" y2="128" />
          <path d="M 32 128 A 230 226 0 0 0 468 128" />
        </g>

        <!-- Arremessos do jogador ao vivo -->
        <g>${shotsSvg}</g>
      </svg>
    `;
  }

  function __lpCloseModal() {
    __lpSheetState.open = false;
    const modal = $("livePlayerSheetModal");
    modal?.classList.remove("open");
    __ssRestoreFocusAfterModal(modal);
  }

  function __openLivePlayerSheet(playersList, index, teamAbbr) {
    if (!Array.isArray(playersList) || !playersList[index]) return;
    const pl = playersList[index];
    __lpLastRenderSig = "";
    __lpPendingRefresh = false;
    __lpSheetState = {
      open: true,
      players: playersList,
      idx: index,
      teamAbbr: teamAbbr || pl.teamAbbr || "",
      playerId: pl.id || "",
      playerName: pl.name || "",
      selectedShotIdx: -1
    };
    __renderLivePlayerSheet(false, true);
    const modal = $("livePlayerSheetModal");
    modal?.classList.add("open");
    __ssFocusModal(modal, "#lpBackToMatchBtn");
    if ($("lpScrollBody")) $("lpScrollBody").scrollTop = 0;
  }

  function __renderLivePlayerSheet(preserveScroll = false, forceRender = false) {
    const hdrEl = $("lpHeaderBox");
    const bodyEl = $("lpScrollBody");
    if (!hdrEl || !bodyEl || !__lpSheetState.open) return;

    const list = __lpSheetState.players || [];
    const idx = Math.max(0, Math.min(list.length - 1, __lpSheetState.idx));
    const pl = list[idx];
    if (!pl) return;

    // Nunca interrompe a rolagem no meio do gesto do dedo durante o refresh automático de 12s
    if (preserveScroll && !forceRender && __lpScrollTouching) {
      __lpPendingRefresh = true;
      return;
    }

    // Extrai arremessos ao vivo da quadra
    const shots = __lpExtractPlayerShots(pl.id, pl.name);
    const isFav = typeof __isPlayerFavorited === "function" ? __isPlayerFavorited({ id: pl.id, name: pl.name }) : false;

    const renderSig = [
      pl.id, pl.name, idx, __lpSheetState.teamAbbr,
      pl.min, pl.pts, pl.reb, pl.ast, pl.fg, pl.tp3, pl.ft,
      pl.oreb, pl.dreb, pl.stl, pl.blk, pl.to, pl.pf, pl.pm,
      shots.length, __lpSheetState.selectedShotIdx, isFav ? 1 : 0
    ].join("|");

    if (preserveScroll && !forceRender && renderSig === __lpLastRenderSig) {
      return;
    }
    __lpLastRenderSig = renderSig;
    __lpPendingRefresh = false;

    const prevScrollTop = preserveScroll ? bodyEl.scrollTop : 0;
    const prevPl = idx > 0 ? list[idx - 1] : null;
    const nextPl = idx < list.length - 1 ? list[idx + 1] : null;

    const teamRgb = typeof __getTeamGlowRgb === "function" ? __getTeamGlowRgb(__lpSheetState.teamAbbr) : "124, 58, 237";
    const iniOf = (name) => String(name || "NB").split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
    const posPt = __lpTranslatePosPt(pl.pos, pl.posFull);
    const subMeta = [pl.jersey ? `#${pl.jersey}` : "", posPt].filter(Boolean).join(", ");

    // Barra superior fixa compacta com botão claro ‹ Partida
    hdrEl.innerHTML = `
      <div class="lp-topbar-row">
        <button type="button" class="lp-back-btn" id="lpBackToMatchBtn" aria-label="Voltar para a partida">
          <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          <span>Partida</span>
        </button>
        <div class="lp-topbar-title">${pl.name}</div>
        <div class="lp-topbar-actions">
          <button type="button" class="lp-icon-btn" id="lpShareBtn" title="Compartilhar stats ao vivo" aria-label="Compartilhar">
            <svg viewBox="0 0 24 24"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
          </button>
          <button type="button" class="lp-icon-btn ${isFav ? 'is-fav' : ''}" id="lpFavBtn" title="Favoritar jogador" aria-label="Favoritar">
            <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </button>
        </div>
      </div>
    `;

    const heroInlineHtml = `
      <div class="lp-hero-inline" style="--lp-team-rgb:${teamRgb};">
        <div class="lp-carousel">
          <button type="button" class="lp-nav-arrow" id="lpPrevArrow" ${prevPl ? "" : "disabled"} aria-label="Jogador anterior">
            <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button type="button" class="lp-side-av-btn ${prevPl ? "" : "is-placeholder"}" id="lpPrevAv" title="${prevPl ? prevPl.name : ""}">
            ${prevPl && prevPl.headshot ? `<img src="${prevPl.headshot}" alt="" onerror="this.remove();this.parentElement.textContent='${iniOf(prevPl.name)}';"  loading="lazy" decoding="async" />` : (prevPl ? iniOf(prevPl.name) : "")}
          </button>
          <div class="lp-main-av">
            ${pl.headshot ? `<img src="${pl.headshot}" alt="${iniOf(pl.name)}" onerror="this.remove();this.parentElement.textContent='${iniOf(pl.name)}';"  loading="lazy" decoding="async" />` : iniOf(pl.name)}
          </div>
          <button type="button" class="lp-side-av-btn ${nextPl ? "" : "is-placeholder"}" id="lpNextAv" title="${nextPl ? nextPl.name : ""}">
            ${nextPl && nextPl.headshot ? `<img src="${nextPl.headshot}" alt="" onerror="this.remove();this.parentElement.textContent='${iniOf(nextPl.name)}';"  loading="lazy" decoding="async" />` : (nextPl ? iniOf(nextPl.name) : "")}
          </button>
          <button type="button" class="lp-nav-arrow" id="lpNextArrow" ${nextPl ? "" : "disabled"} aria-label="Próximo jogador">
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <div class="lp-player-title">${pl.name}</div>
        <div class="lp-player-sub">${subMeta}</div>
      </div>
    `;
    const madeFill = "#6D28D9";
    const courtSvgHtml = __lpBuildWoodenCourtSvg(shots, madeFill);
    const fgNice = __lpFmtSlash(pl.fg);
    const activeShot = (__lpSheetState.selectedShotIdx >= 0 && shots[__lpSheetState.selectedShotIdx])
      ? shots[__lpSheetState.selectedShotIdx]
      : null;

    // Busca linha/odd real de Pontos (se disponível) ou média L10 do cache local
    const ptsLive = parseInt(pl.pts, 10) || 0;
    const rebLive = pl.reb === "-" ? "0" : pl.reb;
    const astLive = pl.ast === "-" ? "0" : pl.ast;

    let refLine = 0;
    let overOddStr = "—";
    let underOddStr = "—";
    let bookBadge = "LIVE";

    const cachedPl = typeof findCachedPlayerByIdOrName === "function"
      ? findCachedPlayerByIdOrName(pl.id, pl.name)
      : null;
    if (cachedPl && Array.isArray(cachedPl.games) && cachedPl.games.length > 0) {
      const sl = cachedPl.games.slice(0, 10);
      const avgP = sl.reduce((s, g) => s + (g.pts || 0), 0) / sl.length;
      if (avgP >= 2) refLine = Math.floor(avgP) + 0.5;
    }

    if (typeof __lookupRealOddForProp === "function") {
      const probeLine = refLine || Math.max(9.5, ptsLive + 4.5);
      const realOver = __lookupRealOddForProp(pl.name, __lpSheetState.teamAbbr, "pts", probeLine, "over");
      if (realOver && realOver.match) {
        refLine = Number(realOver.match.point || probeLine);
        overOddStr = realOver.match.price.toFixed(2);
        bookBadge = "LIVE";
        const realUnder = __lookupRealOddForProp(pl.name, __lpSheetState.teamAbbr, "pts", refLine, "under");
        if (realUnder && realUnder.match) {
          underOddStr = realUnder.match.price.toFixed(2);
        }
      }
    }

    if (!refLine || refLine < 4.5) {
      refLine = Math.max(9.5, Math.ceil((ptsLive + 6) / 2) * 2 - 0.5);
    }

    const ringRadius = 23;
    const ringCirc = 2 * Math.PI * ringRadius;
    const progRatio = Math.max(0, Math.min(1, refLine > 0 ? (ptsLive / refLine) : 0));
    const dashOffset = ringCirc * (1 - progRatio);
    const hitOver = ptsLive > refLine;
    const ringStroke = hitOver ? "#10B981" : "#EF4444";

    const pmNum = parseInt(String(pl.pm || "0").replace("+", ""), 10);
    const pmCls = (!Number.isNaN(pmNum) && pl.pm !== "-") ? (pmNum > 0 ? "is-pos" : (pmNum < 0 ? "is-neg" : "")) : "";

    bodyEl.innerHTML = `
      ${heroInlineHtml}
      <div class="lp-court-wrap" style="--lp-shot-fill:${madeFill};">
        ${courtSvgHtml}
        ${!activeShot ? `
          <div class="lp-court-legend">
            <span>FG ${fgNice}</span>
            <span class="lp-lg-item"><span class="lp-lg-dot-made"></span>Acertos</span>
            <span class="lp-lg-item"><span class="lp-lg-dot-miss"></span>Erros</span>
          </div>
        ` : ""}
        <div class="lp-shot-tooltip ${activeShot ? 'show' : ''}" id="lpShotTooltip">${activeShot ? activeShot.label : ""}</div>
      </div>

      <div class="lp-section">
        <div class="lp-sec-hdr">
          <span class="lp-sec-title">Total de pontos</span>
          <span class="lp-book-tag">${bookBadge}</span>
        </div>
        <div class="lp-pts-prop-row">
          <div class="lp-prop-box" id="lpPropUnderBtn">
            <span class="lp-prop-lbl">Menos <span class="is-dash">-</span> ${refLine.toFixed(1)}</span>
            <span class="lp-prop-odd">${underOddStr}</span>
          </div>
          <div class="lp-prop-box ${hitOver ? 'is-hit' : ''}" id="lpPropOverBtn">
            <span class="lp-prop-lbl">Mais <span class="is-dash">-</span> ${refLine.toFixed(1)}</span>
            <span class="lp-prop-odd">${overOddStr}</span>
          </div>
          <div class="lp-ring-wrap" title="${ptsLive} de ${refLine.toFixed(1)} pontos">
            <svg class="lp-ring-svg" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="${ringRadius}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3.6" />
              <circle cx="28" cy="28" r="${ringRadius}" fill="none" stroke="${ringStroke}" stroke-width="3.6" stroke-linecap="round"
                stroke-dasharray="${ringCirc.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}" />
            </svg>
            <div class="lp-ring-inner">
              <span class="lp-ring-num">${pl.pts === "-" ? "0" : pl.pts}</span>
              <span class="lp-ring-unit">PTS</span>
            </div>
          </div>
        </div>
      </div>

      <div class="lp-section">
        <div class="lp-sec-hdr" style="margin-bottom:10px;">
          <span class="lp-sec-title">Principais estatísticas</span>
        </div>
        <div class="lp-main-stats-grid">
          <div class="lp-mstat-item">
            <div class="lp-mstat-ico">
              <svg viewBox="0 0 24 24"><path d="M5 7h14"/><path d="M7 7l1.8 10h6.4L17 7"/><path d="M8.5 11.5h7"/><path d="M9.5 15h5"/><circle cx="12" cy="4" r="1.6"/></svg>
            </div>
            <div class="lp-mstat-val">${pl.pts === "-" ? "0" : pl.pts}</div>
            <div class="lp-mstat-lbl">Pts</div>
          </div>
          <div class="lp-mstat-item">
            <div class="lp-mstat-ico">
              <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><rect x="8.5" y="9" width="7" height="5" rx="0.8"/><path d="M9 17l1 3h4l1-3"/></svg>
            </div>
            <div class="lp-mstat-val">${rebLive}</div>
            <div class="lp-mstat-lbl">Reb</div>
          </div>
          <div class="lp-mstat-item">
            <div class="lp-mstat-ico">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M4.5 12h15"/><path d="M12 4v16"/><path d="M6.8 6.8c2.6 2.5 2.6 7.9 0 10.4"/><path d="M17.2 6.8c-2.6 2.5-2.6 7.9 0 10.4"/></svg>
            </div>
            <div class="lp-mstat-val">${astLive}</div>
            <div class="lp-mstat-lbl">Ast</div>
          </div>
        </div>
      </div>

      <div class="lp-section">
        <div class="lp-sec-hdr" style="margin-bottom:6px;">
          <span class="lp-sec-title">Geral</span>
        </div>
        <div class="lp-gen-list">
          <div class="lp-gen-row"><span class="lp-gen-lbl">Minutos</span><span class="lp-gen-val">${pl.min || "-"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Roubos de Bola</span><span class="lp-gen-val">${pl.stl ?? "0"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Bloqueios</span><span class="lp-gen-val">${pl.blk ?? "0"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Field Goals</span><span class="lp-gen-val">${__lpFmtSlash(pl.fg)}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">3 Pontos</span><span class="lp-gen-val">${__lpFmtSlash(pl.tp3)}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Lances Livres</span><span class="lp-gen-val">${__lpFmtSlash(pl.ft)}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Rebotes Ofensivos</span><span class="lp-gen-val">${pl.oreb ?? "0"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Rebotes Defensivos</span><span class="lp-gen-val">${pl.dreb ?? "0"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Turnovers</span><span class="lp-gen-val">${pl.to ?? "0"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Faltas Pessoais</span><span class="lp-gen-val">${pl.pf ?? "0"}</span></div>
          <div class="lp-gen-row"><span class="lp-gen-lbl">Plus/Minus</span><span class="lp-gen-val ${pmCls}">${pl.pm ?? "0"}</span></div>
        </div>
      </div>
    `;

    if (preserveScroll) {
      bodyEl.scrollTop = prevScrollTop;
    }

    // Botão ‹ Partida para voltar direto ao jogo ao vivo
    if ($("lpBackToMatchBtn")) {
      $("lpBackToMatchBtn").onclick = () => {
        if (typeof __tapHaptic === "function") __tapHaptic(7);
        __lpCloseModal();
      };
    }

    // Controles do carrossel
    const goToIdx = (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= list.length) return;
      const nextP = list[targetIdx];
      __lpSheetState.idx = targetIdx;
      __lpSheetState.playerId = nextP.id || "";
      __lpSheetState.playerName = nextP.name || "";
      __lpSheetState.selectedShotIdx = -1;
      if (typeof __tapHaptic === "function") __tapHaptic(7);
      __renderLivePlayerSheet(false, true);
      bodyEl.scrollTop = 0;
    };
    if ($("lpPrevArrow")) $("lpPrevArrow").onclick = () => goToIdx(idx - 1);
    if ($("lpPrevAv") && prevPl) $("lpPrevAv").onclick = () => goToIdx(idx - 1);
    if ($("lpNextArrow")) $("lpNextArrow").onclick = () => goToIdx(idx + 1);
    if ($("lpNextAv") && nextPl) $("lpNextAv").onclick = () => goToIdx(idx + 1);

    // Favoritar & Compartilhar
    if ($("lpFavBtn")) {
      $("lpFavBtn").onclick = () => {
        if (typeof __toggleFavPlayer === "function") {
          __toggleFavPlayer({ id: pl.id, name: pl.name, team: __lpSheetState.teamAbbr, pos: pl.pos, headshot: pl.headshot });
          __renderLivePlayerSheet(true, true);
        }
      };
    }
    if ($("lpShareBtn")) {
      $("lpShareBtn").onclick = async () => {
        const lineTxt = `${pl.name} (${__lpSheetState.teamAbbr}): ${pl.pts} PTS, ${pl.reb} REB, ${pl.ast} AST • FG ${__lpFmtSlash(pl.fg)}, 3PT ${__lpFmtSlash(pl.tp3)} (${pl.min}) • SafeStats`;
        try {
          if (navigator.share) {
            await navigator.share({ title: `${pl.name} • LIVE`, text: lineTxt });
          } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(lineTxt);
            showToast("Estatísticas copiadas!");
          } else {
            showToast(lineTxt);
          }
        } catch (err) {
          if (err && err.name !== "AbortError") showToast("Estatísticas copiadas!");
        }
      };
    }

    // Toque nos pontos da quadra para inspecionar o arremesso
    bodyEl.querySelectorAll("[data-lp-shot]").forEach(dot => {
      dot.onclick = (e) => {
        e.stopPropagation();
        const sIdx = Number(dot.dataset.lpShot);
        __lpSheetState.selectedShotIdx = (__lpSheetState.selectedShotIdx === sIdx) ? -1 : sIdx;
        __renderLivePlayerSheet(true, true);
      };
    });
    const courtWrap = bodyEl.querySelector(".lp-court-wrap");
    if (courtWrap) {
      courtWrap.onclick = () => {
        if (__lpSheetState.selectedShotIdx !== -1) {
          __lpSheetState.selectedShotIdx = -1;
          __renderLivePlayerSheet(true, true);
        }
      };
    }

    // Toque em Total de Pontos abre o gráfico completo já em Pontos
    const openFullPlayerCard = () => {
      const targetPlayer = {
        id: pl.id,
        name: pl.name,
        team: __lpSheetState.teamAbbr,
        pos: pl.pos || "-",
        headshot: pl.headshot
      };
      __lpCloseModal();
      if (typeof closeMatchModal === "function") closeMatchModal();
      if (typeof __restorePlayerViewHome === "function") __restorePlayerViewHome(false);
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === "tab-player"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === "tab-player"));
      if (typeof selectPlayer === "function") selectPlayer(targetPlayer);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if ($("btnLpOpenFullCard")) $("btnLpOpenFullCard").onclick = openFullPlayerCard;
    if ($("lpPropUnderBtn")) $("lpPropUnderBtn").onclick = openFullPlayerCard;
    if ($("lpPropOverBtn")) $("lpPropOverBtn").onclick = openFullPlayerCard;
  }

  // Fecha o Live Player Sheet ao clicar no fundo ou apertar ESC
  document.addEventListener("click", (e) => {
    const lpBg = $("livePlayerSheetModal");
    if (lpBg && e.target === lpBg) {
      __lpCloseModal();
    }
  });

  function __bindFullScreenMatchSwipeBack() {
    const modal = $("matchDetailModal");
    const sheet = $("mdModalSheet");
    const pill = $("ssSwipeBackPill");
    if (!modal || !sheet || modal.dataset.fsSwipeBound === "1") return;
    modal.dataset.fsSwipeBound = "1";

    let startX = 0, startY = 0, startTs = 0, lastDx = 0;
    let lockState = "";
    let reachedReady = false;
    let closing = false;

    const isHorizScrollBlocked = (target, touchStartX) => {
      if (!target || !target.closest) return false;
      if (target.closest("input, textarea, select, .sh-ref-line")) return true;
      if (touchStartX <= 44) return false; // borda esquerda estilo iOS sempre volta
      if (target.closest(".md-box-wrap, .sh-chart-scroll, .table-wrap")) return true;
      let cur = target;
      while (cur && cur !== sheet && cur !== document.body) {
        if (cur.scrollWidth > cur.clientWidth + 6) {
          const st = window.getComputedStyle(cur);
          if (st && (st.overflowX === "auto" || st.overflowX === "scroll")) return true;
        }
        cur = cur.parentElement;
      }
      return false;
    };

    const hidePill = () => {
      if (!pill) return;
      pill.classList.remove("is-ready");
      pill.style.transition = "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease";
      pill.style.opacity = "0";
      pill.style.transform = "translate3d(-52px, -50%, 0) scale(0.82)";
    };

    modal.addEventListener("touchstart", (e) => {
      if (closing || e.touches.length !== 1 || !modal.classList.contains("open")) return;
      const t = e.touches[0];
      if (isHorizScrollBlocked(e.target, t.clientX)) return;
      startX = t.clientX;
      startY = t.clientY;
      startTs = Date.now();
      lastDx = 0;
      lockState = "";
      reachedReady = false;
    }, { passive: true });

    modal.addEventListener("touchmove", (e) => {
      if (closing || !startTs || e.touches.length !== 1 || !modal.classList.contains("open")) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (!lockState) {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 10 && absY < 10) return;
        if (dx > 0 && absX > absY * 1.35) {
          lockState = "swipe";
          sheet.classList.add("is-dragging");
        } else {
          lockState = "scroll";
          startTs = 0;
          return;
        }
      }

      if (lockState === "swipe") {
        if (e.cancelable) e.preventDefault();
        lastDx = Math.max(0, dx);
        const threshold = 88;
        const progress = Math.min(1, lastDx / threshold);
        sheet.style.transform = `translate3d(${lastDx.toFixed(1)}px, 0, 0)`;

        if (pill) {
          const pillX = -52 + progress * 56;
          const pillScale = 0.82 + progress * 0.18;
          pill.style.transition = "background 0.16s ease, border-color 0.16s ease, color 0.16s ease";
          pill.style.opacity = String(Math.min(1, progress * 1.25).toFixed(3));
          pill.style.transform = `translate3d(${pillX.toFixed(1)}px, -50%, 0) scale(${pillScale.toFixed(3)})`;
          const isReadyNow = lastDx >= threshold;
          pill.classList.toggle("is-ready", isReadyNow);
          if (isReadyNow && !reachedReady) {
            reachedReady = true;
            if (typeof __tapHaptic === "function") __tapHaptic(10);
          } else if (!isReadyNow && reachedReady) {
            reachedReady = false;
          }
        }
      }
    }, { passive: false });

    const finishSwipe = (cancelled = false) => {
      if (!startTs && lockState !== "swipe") return;
      const wasSwipe = lockState === "swipe";
      const elapsed = Math.max(1, Date.now() - startTs);
      const velocity = lastDx / elapsed;
      startTs = 0;
      lockState = "";
      sheet.classList.remove("is-dragging");

      if (!wasSwipe) {
        sheet.style.transform = "";
        hidePill();
        return;
      }

      const shouldClose = !cancelled && (lastDx >= 88 || (lastDx >= 48 && velocity >= 0.42));
      hidePill();

      if (shouldClose) {
        closing = true;
        if (typeof __tapHaptic === "function") __tapHaptic(10);
        sheet.style.transform = "";
        if (typeof closeMatchModal === "function") closeMatchModal();
        else modal.classList.remove("open");
        setTimeout(() => { closing = false; }, 280);
      } else {
        sheet.style.transform = "";
      }
    };

    modal.addEventListener("touchend", () => finishSwipe(false), { passive: true });
    modal.addEventListener("touchcancel", () => finishSwipe(true), { passive: true });
  }

  function __bindLivePlayerFullScreenInteractions() {
    const modal = $("livePlayerSheetModal");
    const sheet = $("lpSheetCard");
    const scroller = $("lpScrollBody");
    const pill = $("ssSwipeBackPill");
    if (!modal || !sheet || modal.dataset.lpSwipeBound === "1") return;
    modal.dataset.lpSwipeBound = "1";

    // Protege a rolagem vertical contra re-renderizações em segundo plano durante o toque/inércia
    if (scroller) {
      const markTouching = () => {
        __lpScrollTouching = true;
        clearTimeout(__lpScrollTouchTimer);
      };
      const releaseTouching = () => {
        clearTimeout(__lpScrollTouchTimer);
        __lpScrollTouchTimer = setTimeout(() => {
          __lpScrollTouching = false;
          if (__lpPendingRefresh && __lpSheetState.open) {
            __renderLivePlayerSheet(true, false);
          }
        }, 450);
      };
      scroller.addEventListener("touchstart", markTouching, { passive: true });
      scroller.addEventListener("touchend", releaseTouching, { passive: true });
      scroller.addEventListener("touchcancel", releaseTouching, { passive: true });
    }

    // Gesto nativo da esquerda para a direita para voltar para a partida
    let startX = 0, startY = 0, startTs = 0, lastDx = 0;
    let lockState = "";
    let reachedReady = false;
    let closing = false;

    const hidePill = () => {
      if (!pill) return;
      pill.classList.remove("is-ready");
      pill.style.transition = "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease";
      pill.style.opacity = "0";
      pill.style.transform = "translate3d(-52px, -50%, 0) scale(0.82)";
    };

    modal.addEventListener("touchstart", (e) => {
      if (closing || e.touches.length !== 1 || !modal.classList.contains("open")) return;
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      startTs = Date.now();
      lastDx = 0;
      lockState = "";
      reachedReady = false;
    }, { passive: true });

    modal.addEventListener("touchmove", (e) => {
      if (closing || !startTs || e.touches.length !== 1 || !modal.classList.contains("open")) return;
      const t = e.touches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (!lockState) {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 12 && absY < 12) return;
        // Só assume swipe-back se o movimento for claramente horizontal para a direita; vertical fica 100% livre pro scroll
        if (dx > 0 && absX > absY * 1.6) {
          lockState = "swipe";
          sheet.classList.add("is-dragging");
        } else {
          lockState = "scroll";
          startTs = 0;
          return;
        }
      }

      if (lockState === "swipe") {
        if (e.cancelable) e.preventDefault();
        lastDx = Math.max(0, dx);
        const threshold = 86;
        const progress = Math.min(1, lastDx / threshold);
        sheet.style.transform = `translate3d(${lastDx.toFixed(1)}px, 0, 0)`;

        if (pill) {
          const pillX = -52 + progress * 56;
          const pillScale = 0.82 + progress * 0.18;
          pill.style.transition = "background 0.16s ease, border-color 0.16s ease, color 0.16s ease";
          pill.style.opacity = String(Math.min(1, progress * 1.25).toFixed(3));
          pill.style.transform = `translate3d(${pillX.toFixed(1)}px, -50%, 0) scale(${pillScale.toFixed(3)})`;
          const isReadyNow = lastDx >= threshold;
          pill.classList.toggle("is-ready", isReadyNow);
          if (isReadyNow && !reachedReady) {
            reachedReady = true;
            if (typeof __tapHaptic === "function") __tapHaptic(10);
          } else if (!isReadyNow && reachedReady) {
            reachedReady = false;
          }
        }
      }
    }, { passive: false });

    const finishSwipe = (cancelled = false) => {
      if (!startTs && lockState !== "swipe") return;
      const wasSwipe = lockState === "swipe";
      const elapsed = Math.max(1, Date.now() - startTs);
      const velocity = lastDx / elapsed;
      startTs = 0;
      lockState = "";
      sheet.classList.remove("is-dragging");

      if (!wasSwipe) {
        sheet.style.transform = "";
        hidePill();
        return;
      }

      const shouldClose = !cancelled && (lastDx >= 86 || (lastDx >= 46 && velocity >= 0.42));
      hidePill();

      if (shouldClose) {
        closing = true;
        if (typeof __tapHaptic === "function") __tapHaptic(10);
        sheet.style.transform = "";
        __lpCloseModal();
        setTimeout(() => { closing = false; }, 260);
      } else {
        sheet.style.transform = "";
      }
    };

    modal.addEventListener("touchend", () => finishSwipe(false), { passive: true });
    modal.addEventListener("touchcancel", () => finishSwipe(true), { passive: true });
  }

  const __initAllBottomSheets = () => {
    __bindBottomSheetSwipe("shareCardModal", "shareCardSheet", "shareCardHandle", () => __scCloseModal(), ".odds-modal-hdr");
    __bindBottomSheetSwipe("trendsFilterModal", "trFilterSheet", "trFilterHandle", () => __closeTrendsFilterModal(), ".tr-fs-hdr");
    __bindBottomSheetSwipe("newsReaderModal", "nwReaderSheet", "nwReaderHandle", () => __closeNewsReader(), ".tr-fs-hdr");
    __bindBottomSheetSwipe("matchDetailModal", "mdModalSheet", "mdSheetHandle", () => {
      if (typeof closeMatchModal === "function") closeMatchModal();
      else $("matchDetailModal")?.classList.remove("open");
    }, ".md-lux-stage");
    __bindBottomSheetSwipe("livePlayerSheetModal", "lpSheetCard", "lpSheetHandle", () => __lpCloseModal(), ".lp-header");
    __bindLivePlayerFullScreenInteractions();
    __bindFullScreenMatchSwipeBack();
  };
  __initAllBottomSheets();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", __initAllBottomSheets);
  }



  // ============================================================================
  // SAFESTATS V83 — BUSCA GLOBAL RÁPIDA + SWIPE ENTRE SUB-ABAS + RECONEXÃO AUTO
  // ============================================================================

  // 1) Busca Global Rápida (Jogadores + Times NBA de qualquer tela)
  function __initGlobalSearchV83() {
    const openBtn = $("btnGlobalSearch");
    const modal = $("globalSearchModal");
    const input = $("gsInput");
    const resultsEl = $("gsResults");
    const closeBtn = $("btnCloseGlobalSearch");
    if (!openBtn || !modal || !input || !resultsEl || openBtn.dataset.gsBound === "1") return;
    openBtn.dataset.gsBound = "1";

    const closeGs = () => {
      if (!modal.classList.contains("open")) return;
      modal.classList.remove("open");
      input.blur();
      let restored = false;
      const done = () => {
        if (restored) return;
        restored = true;
        __ssRestoreFocusAfterModal(modal);
      };
      const onEnd = (ev) => {
        if (ev.target !== modal) return;
        modal.removeEventListener("transitionend", onEnd);
        done();
      };
      modal.addEventListener("transitionend", onEnd);
      setTimeout(() => { modal.removeEventListener("transitionend", onEnd); done(); }, 280);
    };
    modal._ssClose = closeGs;

    const jumpToMainTab = (tabId) => {
      const navBtn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
      if (navBtn) navBtn.click();
    };

    const renderGsResults = (rawQuery) => {
      const q = normName(rawQuery || "").trim();
      const matchedTeams = (NBA_TEAMS || []).filter(t => {
        if (!q) return false;
        const hay = normName(`${t.name} ${t.abbr} ${(t.aliases || []).join(" ")}`);
        return hay.includes(q);
      }).slice(0, 5);

      const poolMap = new Map();
      const addCandidate = (p) => {
        if (!p || !p.name) return;
        const k = normName(p.name);
        if (!poolMap.has(k)) poolMap.set(k, p);
      };
      (trendsPool || []).forEach(addCandidate);
      Object.values(FALLBACK_PLAYERS || {}).forEach(addCandidate);

      const allPlayers = Array.from(poolMap.values());
      const matchedPlayers = q
        ? allPlayers.filter(p => normName(`${p.name} ${p.team || ""}`).includes(q)).slice(0, 8)
        : allPlayers.slice(0, 6);

      let out = "";
      if (matchedTeams.length) {
        out += `<div class="gs-sec-lbl">Times NBA</div>`;
        out += matchedTeams.map(t => `
          <button type="button" class="gs-item" data-gs-team="${__escHtml(t.abbr)}">
            <img class="gs-item-img is-team" src="${__escHtml(getTeamLogoUrl(t))}" alt="${__escHtml(t.abbr)}" />
            <div class="gs-item-main">
              <div class="gs-item-title">${__escHtml(t.name)}</div>
              <div class="gs-item-sub">Abrir página do time • ${__escHtml(t.abbr)}</div>
            </div>
            <span class="gs-item-tag">TIME</span>
          </button>
        `).join("");
      }

      if (matchedPlayers.length) {
        out += `<div class="gs-sec-lbl">${q ? "Jogadores" : "Sugestões rápidas"}</div>`;
        out += matchedPlayers.map(p => {
          const pic = getPlayerHeadshotUrl(p.id, p.headshot);
          return `
            <button type="button" class="gs-item" data-gs-player="${encodeURIComponent(p.name)}">
              ${pic ? `<img class="gs-item-img" src="${__escHtml(pic)}" alt="" onerror="this.style.display='none'" />` : `<div class="gs-item-img"></div>`}
              <div class="gs-item-main">
                <div class="gs-item-title">${__escHtml(p.name)}</div>
                <div class="gs-item-sub">${__escHtml(p.team || "NBA")}${p.pos ? ` • ${__escHtml(p.pos)}` : ""}</div>
              </div>
              <span class="gs-item-tag">GRÁFICO</span>
            </button>
          `;
        }).join("");
      }

      if (!out) {
        out = __ssState({
          icon: "search",
          title: "Nenhum resultado",
          text: `Nenhum jogador ou time encontrado para "${rawQuery}".`,
          compact: true
        });
      }
      resultsEl.innerHTML = out;

      resultsEl.querySelectorAll("[data-gs-team]").forEach(btn => {
        btn.onclick = () => {
          const abbr = btn.dataset.gsTeam;
          const tm = NBA_TEAMS.find(x => x.abbr === abbr);
          closeGs();
          if (tm) {
            jumpToMainTab("tab-teams");
            setTimeout(() => {
              if (typeof __openTeamDetail === "function") __openTeamDetail(tm, false);
            }, 60);
          }
        };
      });

      resultsEl.querySelectorAll("[data-gs-player]").forEach(btn => {
        btn.onclick = () => {
          const pName = decodeURIComponent(btn.dataset.gsPlayer || "");
          const found = allPlayers.find(x => x.name === pName);
          closeGs();
          if (found) {
            jumpToMainTab("tab-player");
            setTimeout(() => {
              if (typeof selectPlayer === "function") selectPlayer(found, { scrollToChart: true });
            }, 60);
          }
        };
      });
    };

    openBtn.addEventListener("click", () => {
      modal.classList.add("open");
      input.value = "";
      renderGsResults("");
      if (typeof __ssFocusModal === "function") __ssFocusModal(modal, "#gsInput");
      else setTimeout(() => input.focus(), 40);
    });
    if (closeBtn) closeBtn.addEventListener("click", closeGs);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeGs();
    });
    input.addEventListener("input", () => renderGsResults(input.value));
  }

  // 2) Swipe lateral suave entre sub-abas (Jogador e Detalhe da Partida)
  function __bindHorizontalSubtabSwipe(containerEl, getButtonsFn, edgeGuardPx = 42) {
    if (!containerEl || containerEl.dataset.hSwipeBound === "1") return;
    containerEl.dataset.hSwipeBound = "1";
    let sx = 0, sy = 0, st = 0, blocked = false;

    containerEl.addEventListener("touchstart", (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      st = Date.now();
      blocked = sx <= edgeGuardPx || Boolean(e.target?.closest("input, textarea, select, .sh-chart-scroll, .sh-stat-strip, .sh-filters-row, .md-box-wrap, .table-wrap"));
    }, { passive: true });

    containerEl.addEventListener("touchend", (e) => {
      if (blocked || !st || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      const dt = Date.now() - st;
      st = 0;
      if (dt > 550 || Math.abs(dx) < 58 || Math.abs(dx) < Math.abs(dy) * 1.45) return;

      const btns = Array.from(getButtonsFn() || []).filter(b => b && b.offsetParent !== null);
      if (btns.length < 2) return;
      const curIdx = btns.findIndex(b => b.classList.contains("active"));
      if (curIdx === -1) return;
      const nextIdx = dx < 0 ? curIdx + 1 : curIdx - 1;
      if (nextIdx >= 0 && nextIdx < btns.length) {
        if (typeof __tapHaptic === "function") __tapHaptic(6);
        btns[nextIdx].click();
      }
    }, { passive: true });
  }

  // 3) Reconexão automática de rede (4G / Wi-Fi)
  function __initNetworkReconnectV83() {
    const banner = $("netStatusBanner");
    if (!banner || window.__ssNetV83Bound) return;
    window.__ssNetV83Bound = true;
    let hideTimer = null;

    const showNetBanner = (mode, text, autoHideMs = 0) => {
      clearTimeout(hideTimer);
      banner.className = `net-status-banner is-visible ${mode === "offline" ? "is-offline" : "is-online"}`;
      banner.innerHTML = `<span class="net-dot"></span><span>${text}</span>`;
      if (autoHideMs > 0) {
        hideTimer = setTimeout(() => {
          banner.classList.remove("is-visible");
        }, autoHideMs);
      }
    };

    window.addEventListener("offline", () => {
      showNetBanner("offline", "Sem conexão • aguardando rede para atualizar...", 0);
    });

    window.addEventListener("online", async () => {
      showNetBanner("online", "Conexão restabelecida • sincronizando placares...", 0);
      try {
        if (typeof runAutoLiveSync === "function") {
          await runAutoLiveSync(false);
        }
        if (typeof startAutoLiveLoop === "function") {
          startAutoLiveLoop();
        }
      } catch (_) {}
      showNetBanner("online", "Placares atualizados!", 2200);
    });

    if (navigator.onLine === false) {
      showNetBanner("offline", "Sem conexão • exibindo dados em cache", 0);
    }
  }

  // 4) Teclado: Escape fecha o modal do topo da pilha e Tab fica preso dentro dele
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const topModal = typeof __ssTopOpenModal === "function" ? __ssTopOpenModal() : null;
      if (topModal) {
        if (topModal.id === "trendsFilterModal") { __closeTrendsFilterModal(); return; }
        if (topModal.id === "newsReaderModal") { __closeNewsReader(); return; }
        if (topModal.id === "matchDetailModal") { closeMatchModal(); return; }
        if (topModal.id === "livePlayerSheetModal") { __lpCloseModal(); return; }
        if (topModal.id === "shareCardModal") { __scCloseModal(); return; }
        if (topModal.id === "globalSearchModal") {
          if (typeof topModal._ssClose === "function") topModal._ssClose();
          return;
        }
      }
    }
    if (e.key !== "Tab") return;
    const openModal = typeof __ssTopOpenModal === "function" ? __ssTopOpenModal() : null;
    if (!openModal) return;
    const focusables = __ssModalFocusables(openModal);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || !openModal.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !openModal.contains(document.activeElement))) {
      e.preventDefault();
      first.focus();
    }
  });

  // 5) Atalhos do manifest (?tab=games|player|teams|trends|tickets) abrem a aba correspondente
  (function __applyDeepLinkTab() {
    try {
      const want = String(new URLSearchParams(location.search).get("tab") || "").toLowerCase();
      const allowed = { games: "tab-games", player: "tab-player", teams: "tab-teams", trends: "tab-trends", tickets: "tab-tickets" };
      const tabId = allowed[want];
      if (!tabId) return;
      const navBtn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
      if (navBtn && !navBtn.classList.contains("active")) setTimeout(() => navBtn.click(), 0);
    } catch (_) {}
  })();


  // ===== SAFESTATS V97: ANIMAÇÕES & MICROINTERAÇÕES (GPU + REDUCED MOTION) =====
  function __ssPrefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (_) {
      return false;
    }
  }

  function __ssSyncGamesSyncingClass() {
    const sync = () => {
      const active = Boolean(
        $("btnRefreshGames")?.classList.contains("is-syncing") ||
        $("btnRefreshAll")?.classList.contains("is-spinning")
      );
      if (document.body) document.body.classList.toggle("ss-games-syncing", active);
    };
    sync();
    if (typeof MutationObserver === "undefined") return;
    ["btnRefreshGames", "btnRefreshAll"].forEach(id => {
      const el = $(id);
      if (!el || el.dataset.ssSyncObs === "1") return;
      el.dataset.ssSyncObs = "1";
      new MutationObserver(sync).observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  }

  function __ssApplyStagger(rootEl, selector, maxDelayMs = 240) {
    if (!rootEl || __ssPrefersReducedMotion() || document.hidden) return;
    const items = rootEl.querySelectorAll(selector);
    items.forEach((el, idx) => {
      const delay = Math.min(idx * 20, maxDelayMs);
      el.style.setProperty("--stagger-delay", `${delay}ms`);
      el.classList.remove("ss-stagger-item");
      void el.offsetWidth;
      el.classList.add("ss-stagger-item");
      el.addEventListener("animationend", () => {
        el.classList.remove("ss-stagger-item");
        el.style.removeProperty("--stagger-delay");
      }, { once: true });
    });
  }

  function __ssBounceGamesBall(rootEl) {
    if (!rootEl || __ssPrefersReducedMotion() || document.hidden) return;
    const ball = rootEl.querySelector(".sf-day-games-chip .ss-ball-ico");
    if (!ball) return;
    ball.classList.remove("is-bouncing");
    void ball.offsetWidth;
    ball.classList.add("is-bouncing");
    ball.addEventListener("animationend", () => ball.classList.remove("is-bouncing"), { once: true });
  }

  function __ssPlayDetailExpand(el) {
    if (!el || __ssPrefersReducedMotion() || document.hidden) return;
    el.classList.remove("ss-detail-expand");
    void el.offsetWidth;
    el.classList.add("ss-detail-expand");
    el.addEventListener("animationend", () => el.classList.remove("ss-detail-expand"), { once: true });
  }

  function __ssCountUp(el, from, to, formatFn, duration = 260) {
    if (!el) return;
    if (el._ssCountRaf) {
      cancelAnimationFrame(el._ssCountRaf);
      el._ssCountRaf = 0;
    }
    const endVal = Number(to);
    const startVal = Number(from);
    if (!Number.isFinite(endVal) || !Number.isFinite(startVal) || __ssPrefersReducedMotion() || document.hidden || Math.abs(endVal - startVal) < 0.01) {
      el.textContent = formatFn(endVal);
      return;
    }
    const startTs = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatFn(startVal + (endVal - startVal) * eased);
      if (t < 1) {
        el._ssCountRaf = requestAnimationFrame(step);
      } else {
        el._ssCountRaf = 0;
        el.textContent = formatFn(endVal);
      }
    };
    el._ssCountRaf = requestAnimationFrame(step);
  }

  function __ssRunTeamViewTransition(sourceLogoEl, commitFn) {
    const canVt = typeof document.startViewTransition === "function" &&
      !__ssPrefersReducedMotion() &&
      !document.hidden &&
      sourceLogoEl instanceof HTMLElement &&
      document.contains(sourceLogoEl);
    if (!canVt) {
      commitFn(false);
      return;
    }
    const clearNames = () => {
      try { sourceLogoEl.style.viewTransitionName = ""; } catch (_) {}
      const heroLogo = $("tmHeroLogo");
      if (heroLogo) {
        try { heroLogo.style.viewTransitionName = ""; } catch (_) {}
      }
    };
    try {
      sourceLogoEl.style.viewTransitionName = "ss-team-logo";
      const vt = document.startViewTransition(() => {
        sourceLogoEl.style.viewTransitionName = "";
        commitFn(true);
        const heroLogo = $("tmHeroLogo");
        if (heroLogo) heroLogo.style.viewTransitionName = "ss-team-logo";
      });
      if (vt && vt.finished) vt.finished.finally(clearNames);
      else setTimeout(clearNames, 400);
    } catch (_) {
      clearNames();
      commitFn(false);
    }
  }

  function __initSlidingSegIndicators() {
    const configs = [
      { boxSel: "#ssBottomTabBar", btnSel: ".nav-btn" },
      { boxSel: "#gmMainSubtabs", btnSel: ".tk-main-seg-btn" },
      { boxSel: "#tkMainSubtabs", btnSel: ".tk-main-seg-btn" },
      { boxSel: "#shSubtabs", btnSel: ".sh-subtab" },
      { boxSel: "#tmSubtabs", btnSel: ".sh-subtab" },
      { boxSel: "#mdSubtabs", btnSel: ".md-subtab-btn" },
    ];
    configs.forEach(({ boxSel, btnSel }) => {
      const box = document.querySelector(boxSel);
      if (!box || box.dataset.gliderBound === "1") return;
      box.dataset.gliderBound = "1";
      box.classList.add("has-ss-glider");

      const glider = document.createElement("span");
      glider.className = "ss-seg-glider";
      glider.setAttribute("aria-hidden", "true");
      box.insertBefore(glider, box.firstChild);

      const isBottomNav = boxSel === "#ssBottomTabBar";
      let droplet = null;
      let dropletAnim = null;
      let prevActiveBtn = null;
      if (isBottomNav) {
        droplet = document.createElement("span");
        droplet.className = "ss-nav-droplet";
        droplet.setAttribute("aria-hidden", "true");
        box.appendChild(droplet);
      }

      const launchDroplet = (fromBtn, toBtn) => {
        if (!droplet || !fromBtn || !toBtn || fromBtn === toBtn || __ssPrefersReducedMotion()) return;
        const fx = fromBtn.offsetLeft + fromBtn.offsetWidth / 2;
        const fy = fromBtn.offsetTop + 18;
        const tx = toBtn.offsetLeft + toBtn.offsetWidth / 2;
        const ty = toBtn.offsetTop + 18;
        const dist = Math.hypot(tx - fx, ty - fy);
        if (dist < 10) return;
        const isVertical = Math.abs(ty - fy) > Math.abs(tx - fx);
        const mx = isVertical ? Math.min(fx, tx) - Math.min(20, dist * 0.16) : (fx + tx) / 2;
        const my = isVertical ? (fy + ty) / 2 : Math.min(fy, ty) - Math.min(26, Math.max(14, dist * 0.14));
        if (dropletAnim) {
          try { dropletAnim.cancel(); } catch (_) {}
          dropletAnim = null;
        }
        if (typeof droplet.animate === "function") {
          dropletAnim = droplet.animate(
            [
              { transform: `translate3d(${fx}px, ${fy}px, 0) scale(0.75)`, opacity: 0.95 },
              { transform: `translate3d(${mx}px, ${my}px, 0) scale(1.22)`, opacity: 1, offset: 0.48 },
              { transform: `translate3d(${tx}px, ${ty}px, 0) scale(0.55)`, opacity: 0 }
            ],
            { duration: 290, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" }
          );
        }
      };

      let wasHidden = true;
      const syncPos = (instant = false) => {
        const activeBtn = box.querySelector(`${btnSel}.active`);
        if (!activeBtn) {
          glider.style.opacity = "0";
          wasHidden = true;
          return;
        }
        const w = activeBtn.offsetWidth;
        const h = activeBtn.offsetHeight;
        if (!w || !h) {
          glider.style.opacity = "0";
          wasHidden = true;
          return;
        }
        const x = activeBtn.offsetLeft;
        const y = activeBtn.offsetTop;
        const snap = instant || wasHidden || __ssPrefersReducedMotion();
        if (isBottomNav && !snap && prevActiveBtn && prevActiveBtn !== activeBtn) {
          launchDroplet(prevActiveBtn, activeBtn);
        }
        prevActiveBtn = activeBtn;
        if (snap) glider.style.transition = "none";
        glider.style.opacity = "1";
        glider.style.width = `${w}px`;
        glider.style.height = `${h}px`;
        glider.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        wasHidden = false;
        if (snap) {
          void glider.offsetWidth;
          glider.style.transition = "";
        }
      };

      box.addEventListener("click", () => requestAnimationFrame(() => syncPos(false)));
      if (typeof MutationObserver !== "undefined") {
        const obs = new MutationObserver(() => requestAnimationFrame(() => syncPos(false)));
        obs.observe(box, { subtree: true, attributes: true, attributeFilter: ["class"] });
      }
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(() => syncPos(true));
        ro.observe(box);
      }
      window.addEventListener("resize", () => syncPos(true), { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => syncPos(true)).catch(() => {});
      }
      requestAnimationFrame(() => syncPos(true));
    });
  }

  const __bootV83 = () => {
    if (document.body) document.body.classList.toggle("ss-tab-hidden", Boolean(document.hidden));
    __initGlobalSearchV83();
    __initNetworkReconnectV83();
    __ssSyncGamesSyncingClass();
    __initSlidingSegIndicators();
    __bindHorizontalSubtabSwipe($("playerDetailsView"), () => document.querySelectorAll("#shSubtabs .sh-subtab"), 38);
    __bindHorizontalSubtabSwipe($("mdBodyContent"), () => document.querySelectorAll("#mdSubtabs .md-subtab-btn"), 48);
  };
  __bootV83();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", __bootV83);
  }


  // ===== V107: Micro-interações leves por delegação (Pin, Favorito, Stepper, Add Bilhete, Busca) =====
  (() => {
    if (window.__ssMicroBound) return;
    window.__ssMicroBound = true;
    const triggerCls = (el, cls, ms = 440) => {
      if (!el || (typeof __ssPrefersReducedMotion === "function" && __ssPrefersReducedMotion())) return;
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      clearTimeout(el.__ssMicroT);
      el.__ssMicroT = setTimeout(() => el.classList.remove(cls), ms);
    };
    document.addEventListener("click", (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      const pinOrFav = t.closest("[data-pin-game], .fav-star-btn, .btn-add-leg, .tr-add-slip-btn, [data-add-slip]");
      if (pinOrFav) { triggerCls(pinOrFav, "ss-micro-pop", 450); return; }
      const stepBtn = t.closest(".sh-inline-step, .tr-step-btn");
      if (stepBtn) { triggerCls(stepBtn, "ss-step-kick", 240); return; }
      const searchBtn = t.closest("#btnGlobalSearch");
      if (searchBtn) { triggerCls(searchBtn, "ss-lens-pop", 360); }
    }, { passive: true });
  })();

})();
