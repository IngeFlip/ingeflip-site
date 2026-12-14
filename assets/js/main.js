/* ==========================================================================
   Ingé'Flip — Interactions, Roulette Interactive, Pop-up Jackpot & Vidéo Bonus
   ========================================================================== */
(function () {
  const CONTACT_EMAIL = "communication.ingeflip@outlook.fr";
  const FORMSUBMIT_URL = "https://formsubmit.co/ajax/2369d09ff240f6cf5f8fbe95c608681a";

  // Catégories & hiérarchie officielle (★ Joker au-dessus du Roi)
  const PACK_LABELS = {
    joker: "★ Joker — Catégorie spéciale sur-mesure (hors-palier)",
    roi: "Roi (500€ ou +)",
    dame: "Dame (300–500€)",
    valet: "Valet (100–300€)"
  };

  const ROADMAP_12 = {
    "1": ["01 · Cahier des charges", "Validation des dimensions, règles Casino et objectifs techniques à ECAM LaSalle Reims."],
    "2": ["02 · Modélisation CAO 3D", "Conception du plateau de jeu, implantation des cibles, batteurs et trajectoires de bille."],
    "3": ["03 · Architecture électronique", "Schémas d'alimentation, capteurs et étages de puissance pour les bobines."],
    "4": ["04 · Campagne de partenariat", "Présentation du dossier 2026/2027 aux entreprises et recherche de mécénat matériel."],
    "5": ["05 · Approvisionnement", "Réception des matières premières, outillage et composants mécatroniques."],
    "6": ["06 · Usinage caisse & plateau", "Découpe de précision du plateau et fabrication de la caisse transportable."],
    "7": ["07 · Impression 3D & décors", "Fabrication des pièces mécaniques sur mesure et intégration physique du thème Casino."],
    "8": ["08 · Câblage & éclairage", "Montage des actionneurs, faisceaux électriques et bandeaux LED."],
    "9": ["09 · Programmation embarquée", "Développement des règles du jeu, multiplicateurs et comptage des scores."],
    "10": ["10 · Effets sonores", "Intégration de l'audio embarqué et bruitages synchronisés pendant la partie."],
    "11": ["11 · Habillage sponsors", "Pose des logos partenaires sur le flipper (Roi / ★ Joker), les t-shirts (Dame) et affiches (Valet)."],
    "12": ["12 · Démos & salons ECAM", "Tests complets et présentation du flipper transportable lors des événements et salons."]
  };

  // 1. Menu Mobile
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Barre de Roulette 1..12 interactive
  const cells = document.querySelectorAll(".roulette-cell[data-step]");
  const stepTitleEl = document.getElementById("roulette-step-title");
  const stepDescEl = document.getElementById("roulette-step-desc");
  if (cells.length && stepTitleEl && stepDescEl) {
    cells.forEach(function (cell) {
      cell.addEventListener("click", function () {
        cells.forEach(function (c) { c.classList.remove("is-selected"); });
        cell.classList.add("is-selected");
        const key = cell.getAttribute("data-step");
        if (ROADMAP_12[key]) {
          stepTitleEl.textContent = ROADMAP_12[key][0];
          stepDescEl.textContent = ROADMAP_12[key][1];
        }
      });
    });
  }

  // 3. Accordéon FAQ
  document.querySelectorAll(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // 5. Utilitaire Copie Presse-papiers
  function copyText(text, triggerBtn, feedbackLabel) {
    if (!navigator.clipboard) {
      fallbackCopy(text);
      showTempFeedback(triggerBtn, feedbackLabel);
      return;
    }
    navigator.clipboard.writeText(text).then(
      function () { showTempFeedback(triggerBtn, feedbackLabel); },
      function () {
        fallbackCopy(text);
        showTempFeedback(triggerBtn, feedbackLabel);
      }
    );
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(area);
  }

  function showTempFeedback(el, label) {
    if (!el) return;
    if (!el.dataset.origLabel) el.dataset.origLabel = el.textContent;
    el.textContent = label;
    clearTimeout(el._resetTimer);
    el._resetTimer = setTimeout(function () {
      el.textContent = el.dataset.origLabel;
    }, 2400);
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(CONTACT_EMAIL, btn, "Email copié ✓");
    });
  });

  // 6. Jeu Triple Roulette Jackpot 48h, Pop-up AliExpress, Roulette Interactive & Vidéo Bonus (CNIL/RGPD)
  const PROMO_FIXED_END_ISO = null;
  const BONUS_VIDEO_URL = null; // Optionnel : URL .mp4/.webm dédiée si hébergée
  const CONSENT_COOKIE_NAME = "ingeflip_consent_v1";
  const CONSENT_MAX_AGE_SEC = 180 * 24 * 60 * 60;
  const CASINO_COOKIE_NAME = "ingeflip_casino_v3";
  const CASINO_STORAGE_KEY = "ingeflip_casino_state_v3";
  const EMAIL_CACHE_KEY = "ingeflip_em_c1";
  const MODAL_SEEN_KEY = "ingeflip_modal_seen_v1";
  const PROMO_DURATION_MS = 48 * 60 * 60 * 1000;
  const COOKIE_MAX_AGE_SEC = 30 * 24 * 60 * 60;

  // Taux de drop configurés
  const DROP_RATE_BASE = 0.12;
  const DROP_RATE_SOCIAL = 0.18;
  const DROP_RATE_EMAIL = 0.97;

  const CASINO_SYMBOLS = [
    { icon: "7", caption: "JACKPOT" },
    { icon: "★", caption: "JOKER" },
    { icon: "💎", caption: "DIAMANT" },
    { icon: "♥", caption: "ROI" },
    { icon: "♦", caption: "DAME" },
    { icon: "♣", caption: "VALET" },
    { icon: "♠", caption: "AS" },
    { icon: "🍒", caption: "CERISE" },
    { icon: "🔔", caption: "CLOCHE" }
  ];
  const WINNING_TRIPLE_INDICES = [0, 1, 2]; // 7·7·7, ★·★·★ ou 💎·💎·💎

  const NUM_POCKETS = 32;
  const POCKET_DEG = 360 / NUM_POCKETS;
  const TRACK_RADIUS = 205;
  const POCKET_RADIUS = 172;
  const WHEEL_CX = 240;
  const WHEEL_CY = 240;

  let cachedEmailMem = "";

  function readCookie(name) {
    try {
      const prefix = name + "=";
      const parts = document.cookie ? document.cookie.split(";") : [];
      for (let i = 0; i < parts.length; i++) {
        const c = parts[i].trim();
        if (c.indexOf(prefix) === 0) return decodeURIComponent(c.substring(prefix.length));
      }
    } catch (_) {}
    return null;
  }

  function writeCookie(name, value, maxAgeSec) {
    try {
      document.cookie =
        name + "=" + encodeURIComponent(value) + "; Max-Age=" + maxAgeSec + "; Path=/; SameSite=Lax";
    } catch (_) {}
  }

  function deleteCookie(name) {
    try {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax";
    } catch (_) {}
  }

  function getConsentChoice() {
    let val = readCookie(CONSENT_COOKIE_NAME);
    if (!val) {
      try { val = localStorage.getItem(CONSENT_COOKIE_NAME); } catch (_) { val = null; }
    }
    return (val === "accepted" || val === "refused") ? val : null;
  }

  function setConsentChoice(choice) {
    writeCookie(CONSENT_COOKIE_NAME, choice, CONSENT_MAX_AGE_SEC);
    try { localStorage.setItem(CONSENT_COOKIE_NAME, choice); } catch (_) {}
  }

  function encodeCachedEmail(email) {
    try {
      return btoa(unescape(encodeURIComponent(email)));
    } catch (_) {
      return email;
    }
  }

  function decodeCachedEmail(raw) {
    if (!raw) return "";
    try {
      return decodeURIComponent(escape(atob(raw)));
    } catch (_) {
      return raw;
    }
  }

  function getCachedEmail() {
    if (cachedEmailMem) return cachedEmailMem;
    try {
      const raw = sessionStorage.getItem(EMAIL_CACHE_KEY) || sessionStorage.getItem("ingeflip_session_email");
      if (raw) {
        cachedEmailMem = decodeCachedEmail(raw);
        return cachedEmailMem;
      }
    } catch (_) {}
    return "";
  }

  function setCachedEmail(val) {
    cachedEmailMem = val || "";
    try {
      if (val) sessionStorage.setItem(EMAIL_CACHE_KEY, encodeCachedEmail(val));
      else {
        sessionStorage.removeItem(EMAIL_CACHE_KEY);
        sessionStorage.removeItem("ingeflip_session_email");
      }
    } catch (_) {}
  }

  function normalizeState(parsed) {
    const fixedDeadline = PROMO_FIXED_END_ISO ? new Date(PROMO_FIXED_END_ISO).getTime() : null;
    const rawDeadline = typeof parsed.deadline === "number" ? parsed.deadline : null;
    return {
      started: Boolean(parsed.started) || Boolean(fixedDeadline),
      deadline: fixedDeadline || rawDeadline,
      spinsLeft: typeof parsed.spinsLeft === "number" ? Math.max(0, parsed.spinsLeft) : 1,
      attemptsUsed: typeof parsed.attemptsUsed === "number" ? Math.max(0, parsed.attemptsUsed) : 0,
      emailBonusUsed: Boolean(parsed.emailBonusUsed),
      emailBoostReady: Boolean(parsed.emailBoostReady),
      socialBonusUsed: Boolean(parsed.socialBonusUsed),
      won: Boolean(parsed.won),
      code: typeof parsed.code === "string" ? parsed.code : null,
      winSymbolIndex: typeof parsed.winSymbolIndex === "number" ? parsed.winSymbolIndex : null,
      muted: Boolean(parsed.muted)
    };
  }

  function saveCasinoState(state) {
    try {
      // Aucun email enregistré dans les cookies ou localStorage
      const technicalState = {
        started: Boolean(state.started),
        deadline: state.deadline,
        spinsLeft: state.spinsLeft,
        attemptsUsed: state.attemptsUsed,
        emailBonusUsed: Boolean(state.emailBonusUsed),
        emailBoostReady: Boolean(state.emailBoostReady),
        socialBonusUsed: Boolean(state.socialBonusUsed),
        won: Boolean(state.won),
        code: state.code,
        winSymbolIndex: typeof state.winSymbolIndex === "number" ? state.winSymbolIndex : null,
        muted: Boolean(state.muted)
      };
      const serialized = JSON.stringify(technicalState);
      writeCookie(CASINO_COOKIE_NAME, serialized, COOKIE_MAX_AGE_SEC);
      localStorage.setItem(CASINO_STORAGE_KEY, serialized);
    } catch (_) {}
  }

  function loadCasinoState() {
    let raw = readCookie(CASINO_COOKIE_NAME);
    if (!raw) {
      try { raw = localStorage.getItem(CASINO_STORAGE_KEY); } catch (_) { raw = null; }
    }
    if (!raw) return normalizeState({});
    try {
      return normalizeState(JSON.parse(raw));
    } catch (_) {
      return normalizeState({});
    }
  }

  const casinoState = loadCasinoState();

  function startAndSaveCasinoState() {
    if (!casinoState.started || !casinoState.deadline) {
      casinoState.started = true;
      casinoState.deadline = PROMO_FIXED_END_ISO
        ? new Date(PROMO_FIXED_END_ISO).getTime()
        : Date.now() + PROMO_DURATION_MS;
    }
    saveCasinoState(casinoState);
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function getRemainingParts(deadline) {
    if (!deadline) {
      return {
        started: false,
        expired: false,
        days: 2,
        hours: 0,
        mins: 0,
        secs: 0,
        inlineText: "48h dès votre 1er lancer"
      };
    }
    const diff = Math.max(0, deadline - Date.now());
    const expired = diff <= 0;
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const inlineText = expired
      ? "Offre expirée"
      : pad2(days) + "j " + pad2(hours) + "h " + pad2(mins) + "m " + pad2(secs) + "s";
    return { started: true, expired: expired, days: days, hours: hours, mins: mins, secs: secs, inlineText: inlineText };
  }

  function generateWinCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 4; i++) suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    return "FLIP-VID-" + suffix;
  }

  function sendCasinoLead(payload) {
    try {
      return fetch(FORMSUBMIT_URL, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return { ok: res.ok }; })
        .catch(function () { return { ok: false }; });
    } catch (_) {
      return Promise.resolve({ ok: false });
    }
  }

  // Audio léger (Web Audio API)
  let audioCtx = null;
  function getAudioCtx() {
    if (casinoState.muted) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, durationSec, waveType, gainLevel, delaySec) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + (delaySec || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = waveType || "triangle";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainLevel || 0.05, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + durationSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + durationSec + 0.02);
    } catch (_) {}
  }

  function playPocketTick() { playTone(620 + Math.random() * 140, 0.028, "triangle", 0.022, 0); }
  function playUnlockChime() { playTone(587.33, 0.09, "sine", 0.06, 0); playTone(880, 0.14, "sine", 0.07, 0.07); }
  function playJackpotFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (n, idx) {
      playTone(n, 0.2, "triangle", 0.08, idx * 0.08);
    });
  }
  function playNearMiss() {
    playTone(420, 0.12, "sawtooth", 0.035, 0);
    playTone(320, 0.2, "sawtooth", 0.035, 0.11);
  }

  // Préchargement léger des ressources du tir bonus & vidéo
  let bonusAssetsPreloaded = false;
  let preloadedLogoImg = null;
  function preloadBonusAssets() {
    if (bonusAssetsPreloaded) return;
    bonusAssetsPreloaded = true;
    getAudioCtx();
    preloadedLogoImg = new Image();
    preloadedLogoImg.src = "./assets/img/logo-ingeflip.webp";
    if (BONUS_VIDEO_URL) {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "video";
      link.href = BONUS_VIDEO_URL;
      document.head.appendChild(link);
    }
  }

  // Construction SVG dynamique de la Roulette 32 cases (★ Joker doré + Rouge/Noir)
  function createSvgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, String(attrs[k])); });
    return el;
  }

  function buildRouletteSvg() {
    const svg = createSvgEl("svg", {
      class: "jackpot-wheel-svg",
      viewBox: "0 0 480 480",
      role: "img",
      "aria-label": "Roulette interactive Ingé'Flip : case dorée ★ JOKER"
    });

    svg.appendChild(createSvgEl("circle", { cx: 240, cy: 240, r: 234, fill: "#B8985A", stroke: "#FFFFFF", "stroke-width": 4 }));
    svg.appendChild(createSvgEl("circle", { cx: 240, cy: 240, r: 218, fill: "#070707", stroke: "#B8985A", "stroke-width": 2 }));

    const rotor = createSvgEl("g", { id: "jackpot-wheel-rotor" });
    const rOuter = 196;
    const rInner = 144;

    for (let i = 0; i < NUM_POCKETS; i++) {
      const startDeg = i * POCKET_DEG - POCKET_DEG / 2;
      const endDeg = startDeg + POCKET_DEG;
      const a1 = (startDeg * Math.PI) / 180;
      const a2 = (endDeg * Math.PI) / 180;

      const x1Out = WHEEL_CX + rOuter * Math.sin(a1);
      const y1Out = WHEEL_CY - rOuter * Math.cos(a1);
      const x2Out = WHEEL_CX + rOuter * Math.sin(a2);
      const y2Out = WHEEL_CY - rOuter * Math.cos(a2);
      const x2In = WHEEL_CX + rInner * Math.sin(a2);
      const y2In = WHEEL_CY - rInner * Math.cos(a2);
      const x1In = WHEEL_CX + rInner * Math.sin(a1);
      const y1In = WHEEL_CY - rInner * Math.cos(a1);

      const d = [
        "M", x1Out.toFixed(2), y1Out.toFixed(2),
        "A", rOuter, rOuter, 0, 0, 1, x2Out.toFixed(2), y2Out.toFixed(2),
        "L", x2In.toFixed(2), y2In.toFixed(2),
        "A", rInner, rInner, 0, 0, 0, x1In.toFixed(2), y1In.toFixed(2),
        "Z"
      ].join(" ");

      const fill = i === 0 ? "#D6BA82" : (i % 2 === 1 ? "#D1202F" : "#000000");
      rotor.appendChild(createSvgEl("path", { d: d, fill: fill, stroke: "#B8985A", "stroke-width": 1.2 }));
    }

    // Marqueur étoile dorée sur la case 0 (★ JOKER)
    const jokerLabel = createSvgEl("text", {
      x: WHEEL_CX,
      y: WHEEL_CY - 166,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      fill: "#141414",
      "font-size": 19,
      "font-weight": 900
    });
    jokerLabel.textContent = "★";
    rotor.appendChild(jokerLabel);

    rotor.appendChild(createSvgEl("circle", { cx: 240, cy: 240, r: 144, fill: "#000000", stroke: "#B8985A", "stroke-width": 2 }));
    rotor.appendChild(createSvgEl("circle", { cx: 240, cy: 240, r: 120, fill: "#272727", stroke: "#B8985A", "stroke-width": 1.5 }));
    rotor.appendChild(createSvgEl("circle", { cx: 240, cy: 240, r: 76, fill: "#000000", stroke: "#B8985A", "stroke-width": 1.5 }));

    const cross = createSvgEl("g", { transform: "rotate(20 240 240)" });
    cross.appendChild(createSvgEl("rect", { x: 172, y: 236, width: 136, height: 8, rx: 4, fill: "#B8985A" }));
    cross.appendChild(createSvgEl("rect", { x: 236, y: 172, width: 8, height: 136, rx: 4, fill: "#B8985A" }));
    [[172, 240], [308, 240], [240, 172], [240, 308]].forEach(function (pt) {
      cross.appendChild(createSvgEl("circle", { cx: pt[0], cy: pt[1], r: 9, fill: "#B8985A" }));
    });
    rotor.appendChild(cross);
    rotor.appendChild(createSvgEl("circle", { cx: 240, cy: 240, r: 24, fill: "#B8985A", stroke: "#FFFFFF", "stroke-width": 2.5 }));
    svg.appendChild(rotor);

    // Bille chromée indépendante du rotor
    const ballGroup = createSvgEl("g", { id: "jackpot-roulette-ball" });
    const ballMain = createSvgEl("circle", { cx: 0, cy: 0, r: 11.5, fill: "#EDEDED", stroke: "#888888", "stroke-width": 2 });
    const ballGlint = createSvgEl("ellipse", { cx: -3.2, cy: -3.2, rx: 3.8, ry: 2.6, fill: "#FFFFFF" });
    ballGroup.appendChild(ballMain);
    ballGroup.appendChild(ballGlint);
    svg.appendChild(ballGroup);

    return { svg: svg, rotor: rotor, ballGroup: ballGroup };
  }

  // Roulettes animées interactives conservées à leur emplacement sur les pages
  function initInteractiveRoulettes() {
    const hosts = document.querySelectorAll("[data-interactive-roulette]");
    if (!hosts.length) return;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    hosts.forEach(function (host) {
      if (host.dataset.mounted === "1") return;
      host.dataset.mounted = "1";

      const stageBtn = document.createElement("button");
      stageBtn.type = "button";
      stageBtn.className = "roulette-stage-btn";
      stageBtn.setAttribute("aria-label", "Lancer la roulette interactive Ingé'Flip");
      stageBtn.title = "Cliquez pour lancer la bille sur la roulette !";

      const wheelBuilt = buildRouletteSvg();
      wheelBuilt.svg.style.width = "100%";
      wheelBuilt.svg.style.height = "auto";
      wheelBuilt.svg.style.display = "block";
      stageBtn.appendChild(wheelBuilt.svg);

      const hint = document.createElement("span");
      hint.className = "roulette-hint";
      hint.textContent = "Cliquez sur la roulette pour lancer la bille";

      host.appendChild(stageBtn);
      host.appendChild(hint);

      let curWheelDeg = 0;
      let curBallDeg = 0;
      let curRadius = POCKET_RADIUS;
      let isSpinning = false;
      let spinRaf = null;
      let idleRaf = null;
      let lastIdleTs = 0;

      function applyWheelTransform(wDeg, bDeg, r) {
        curWheelDeg = wDeg;
        curBallDeg = bDeg;
        curRadius = r;
        wheelBuilt.rotor.setAttribute("transform", "rotate(" + wDeg.toFixed(2) + " " + WHEEL_CX + " " + WHEEL_CY + ")");
        const rad = (bDeg * Math.PI) / 180;
        const bx = WHEEL_CX + r * Math.sin(rad);
        const by = WHEEL_CY - r * Math.cos(rad);
        wheelBuilt.ballGroup.setAttribute("transform", "translate(" + bx.toFixed(2) + " " + by.toFixed(2) + ")");
      }

      applyWheelTransform(0, 0, POCKET_RADIUS);

      function startIdleLoop() {
        if (reducedMotion || isSpinning) return;
        cancelAnimationFrame(idleRaf);
        lastIdleTs = 0;
        function tickIdle(ts) {
          if (isSpinning) return;
          if (!lastIdleTs) lastIdleTs = ts;
          const dt = Math.min(0.06, (ts - lastIdleTs) / 1000);
          lastIdleTs = ts;
          const delta = dt * 16;
          applyWheelTransform(curWheelDeg + delta, curBallDeg + delta, POCKET_RADIUS);
          idleRaf = requestAnimationFrame(tickIdle);
        }
        idleRaf = requestAnimationFrame(tickIdle);
      }

      function spinDecorRoulette() {
        if (isSpinning) return;
        isSpinning = true;
        cancelAnimationFrame(idleRaf);
        cancelAnimationFrame(spinRaf);
        stageBtn.disabled = true;
        hint.textContent = "La bille tourne…";

        const pocket = Math.floor(Math.random() * NUM_POCKETS);
        const durationMs = reducedMotion ? 320 : 2500;
        const wheelStart = curWheelDeg;
        const wheelEnd = wheelStart + 900 + 40 + Math.random() * 240;
        const finalBallWorld = wheelEnd + pocket * POCKET_DEG;
        const ballStart = finalBallWorld + (reducedMotion ? 360 : 1800);
        const spinStartTs = performance.now();
        let lastPocket = -1;

        function frame(now) {
          const t = Math.min(1, (now - spinStartTs) / durationMs);
          const easeWheel = 1 - Math.pow(1 - t, 3);
          const easeBall = 1 - Math.pow(1 - t, 3.6);
          const wDeg = wheelStart + (wheelEnd - wheelStart) * easeWheel;
          let bDeg = ballStart + (finalBallWorld - ballStart) * easeBall;
          let r = TRACK_RADIUS;

          if (t >= 0.48 && t < 0.72) {
            const dropT = (t - 0.48) / 0.24;
            const smooth = dropT * dropT * (3 - 2 * dropT);
            r = TRACK_RADIUS - (TRACK_RADIUS - POCKET_RADIUS) * smooth;
          } else if (t >= 0.72) {
            const setT = (t - 0.72) / 0.28;
            const damp = 1 - setT;
            r = POCKET_RADIUS + Math.abs(Math.sin(setT * Math.PI * 3)) * 6.5 * damp;
            bDeg += Math.sin(setT * Math.PI * 4) * 2.8 * damp;
          }

          applyWheelTransform(wDeg, bDeg, r);

          const rel = Math.floor((((bDeg - wDeg) % 360) + 360) % 360 / POCKET_DEG);
          if (rel !== lastPocket && t < 0.94) {
            lastPocket = rel;
            if (t > 0.15) playPocketTick();
          }

          if (t < 1) {
            spinRaf = requestAnimationFrame(frame);
            return;
          }

          applyWheelTransform(wheelEnd, finalBallWorld, POCKET_RADIUS);
          isSpinning = false;
          stageBtn.disabled = false;
          if (pocket === 0) {
            hint.textContent = "Case dorée ★ JOKER ! (Cliquer pour relancer)";
            playJackpotFanfare();
          } else if (pocket % 2 === 1) {
            hint.textContent = "Case Rouge · Cliquer pour relancer";
          } else {
            hint.textContent = "Case Noire · Cliquer pour relancer";
          }
          startIdleLoop();
        }

        spinRaf = requestAnimationFrame(frame);
      }

      stageBtn.addEventListener("click", spinDecorRoulette);
      startIdleLoop();
    });
  }

  // Helpers partagés : Triple Roulette (3 rouleaux + bras mécanique interactif)
  function createSlotMachineUnit(marqueeText, leverAriaLabel, leverTitle) {
    const stage = document.createElement("div");
    stage.className = "jackpot-stage";

    const cabinet = document.createElement("div");
    cabinet.className = "slot-machine-cabinet";
    cabinet.setAttribute("role", "region");
    cabinet.setAttribute("aria-label", marqueeText);

    const marquee = document.createElement("div");
    marquee.className = "slot-marquee-strip";
    marquee.textContent = marqueeText;
    cabinet.appendChild(marquee);

    const windowFrame = document.createElement("div");
    windowFrame.className = "slot-window-frame";

    const payline = document.createElement("div");
    payline.className = "payline-line";
    payline.setAttribute("aria-hidden", "true");
    const arrowLeft = document.createElement("div");
    arrowLeft.className = "payline-arrow payline-arrow--left";
    arrowLeft.setAttribute("aria-hidden", "true");
    const arrowRight = document.createElement("div");
    arrowRight.className = "payline-arrow payline-arrow--right";
    arrowRight.setAttribute("aria-hidden", "true");
    windowFrame.appendChild(payline);
    windowFrame.appendChild(arrowLeft);
    windowFrame.appendChild(arrowRight);

    const reelsRow = document.createElement("div");
    reelsRow.className = "slot-reels-row";

    function createReelSlot(label) {
      const el = document.createElement("div");
      el.className = "casino-reel";
      el.setAttribute("aria-label", label);
      const topPeek = document.createElement("span");
      topPeek.className = "reel-peek reel-peek--top";
      topPeek.setAttribute("aria-hidden", "true");
      const center = document.createElement("div");
      center.className = "reel-center";
      const symbol = document.createElement("span");
      symbol.className = "reel-symbol";
      const caption = document.createElement("span");
      caption.className = "reel-caption";
      center.appendChild(symbol);
      center.appendChild(caption);
      const botPeek = document.createElement("span");
      botPeek.className = "reel-peek reel-peek--bottom";
      botPeek.setAttribute("aria-hidden", "true");
      el.appendChild(topPeek);
      el.appendChild(center);
      el.appendChild(botPeek);
      reelsRow.appendChild(el);
      return { el: el, topPeek: topPeek, symbol: symbol, caption: caption, botPeek: botPeek };
    }

    const reels = [
      createReelSlot("Rouleau 1"),
      createReelSlot("Rouleau 2"),
      createReelSlot("Rouleau 3")
    ];

    windowFrame.appendChild(reelsRow);
    cabinet.appendChild(windowFrame);

    const leverBtn = document.createElement("button");
    leverBtn.type = "button";
    leverBtn.className = "jackpot-lever";
    leverBtn.setAttribute("aria-label", leverAriaLabel);
    leverBtn.title = leverTitle;
    const leverTop = document.createElement("span");
    leverTop.className = "lever-caption";
    leverTop.textContent = "BRAS";
    const leverTrack = document.createElement("span");
    leverTrack.className = "lever-track";
    const leverFill = document.createElement("span");
    leverFill.className = "lever-track-fill";
    const leverHandle = document.createElement("span");
    leverHandle.className = "lever-handle";
    leverTrack.appendChild(leverFill);
    leverTrack.appendChild(leverHandle);
    const leverBot = document.createElement("span");
    leverBot.className = "lever-caption";
    leverBot.textContent = "TIRER ↓";
    leverBtn.appendChild(leverTop);
    leverBtn.appendChild(leverTrack);
    leverBtn.appendChild(leverBot);

    stage.appendChild(cabinet);
    stage.appendChild(leverBtn);

    return { stage: stage, cabinet: cabinet, windowFrame: windowFrame, reels: reels, leverBtn: leverBtn };
  }

  function createLeverController(leverBtn, opts) {
    let pull = 0;
    let animId = null;
    let dragActive = false;
    let dragStartY = 0;
    let maxMovedPx = 0;

    function setPull(val) {
      pull = Math.max(0, Math.min(1, val));
      leverBtn.style.setProperty("--pull", pull.toFixed(3));
    }

    function animateTo(target, durationMs, onDone) {
      cancelAnimationFrame(animId);
      const startVal = pull;
      const startTs = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - startTs) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        setPull(startVal + (target - startVal) * eased);
        if (t < 1) {
          animId = requestAnimationFrame(tick);
        } else if (onDone) {
          onDone();
        }
      }
      animId = requestAnimationFrame(tick);
    }

    function triggerPullAndSpin() {
      if (opts.onBeforePull) opts.onBeforePull();
      animateTo(1, 175, function () {
        animateTo(0, 320);
        if (opts.onTrigger) opts.onTrigger();
      });
    }

    leverBtn.addEventListener("pointerdown", function (e) {
      if (leverBtn.disabled || (opts.canPull && !opts.canPull())) return;
      cancelAnimationFrame(animId);
      dragActive = true;
      dragStartY = e.clientY;
      maxMovedPx = 0;
      leverBtn.classList.add("is-dragging");
      try { leverBtn.setPointerCapture(e.pointerId); } catch (_) {}
    });

    leverBtn.addEventListener("pointermove", function (e) {
      if (!dragActive) return;
      const dy = e.clientY - dragStartY;
      maxMovedPx = Math.max(maxMovedPx, Math.abs(dy));
      const trackTravel = Math.max(85, leverBtn.clientHeight - 64);
      setPull(dy / trackTravel);
    });

    function releaseLever(e) {
      if (!dragActive) return;
      dragActive = false;
      leverBtn.classList.remove("is-dragging");
      try { leverBtn.releasePointerCapture(e.pointerId); } catch (_) {}

      if (maxMovedPx < 10) {
        triggerPullAndSpin();
      } else if (pull >= 0.52) {
        if (opts.onBeforePull) opts.onBeforePull();
        animateTo(0, 320);
        if (opts.onTrigger) opts.onTrigger();
      } else {
        animateTo(0, 260);
      }
    }

    leverBtn.addEventListener("pointerup", releaseLever);
    leverBtn.addEventListener("pointercancel", function () {
      if (!dragActive) return;
      dragActive = false;
      leverBtn.classList.remove("is-dragging");
      animateTo(0, 240);
    });

    return {
      animateTo: animateTo,
      triggerPullAndSpin: triggerPullAndSpin
    };
  }

  // Machines Triple Roulette interactives sur projet.html (03 · Pistes d'amélioration)
  function initInteractiveSlots() {
    const hosts = document.querySelectorAll("[data-interactive-slot]");
    if (!hosts.length) return;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    hosts.forEach(function (host) {
      if (host.dataset.mounted === "1") return;
      host.dataset.mounted = "1";

      const unit = createSlotMachineUnit(
        "★ JACKPOT · PISTES INGÉ'FLIP ★",
        "Actionner le bras mécanique de la machine Jackpot",
        "Tirer le bras mécanique"
      );
      host.appendChild(unit.stage);

      let spinning = false;
      let spinCount = 0;
      const localIndices = [0, 0, 2]; // 7 · 7 · 💎 au repos
      const intervals = [null, null, null];
      const timeouts = [];

      function updateLocalReels(indices, isWin) {
        unit.reels.forEach(function (r, idx) {
          r.el.classList.remove("is-spinning", "is-suspense", "is-locked");
          r.el.classList.toggle("is-winner", Boolean(isWin));
          renderSlotReel(r, indices[idx]);
        });
      }

      updateLocalReels(localIndices, false);

      function startSpin() {
        if (spinning) return;
        spinning = true;
        unit.leverBtn.disabled = true;

        for (let i = 0; i < intervals.length; i++) {
          if (intervals[i]) {
            clearInterval(intervals[i]);
            intervals[i] = null;
          }
        }
        while (timeouts.length) clearTimeout(timeouts.pop());

        spinCount += 1;
        let target;
        let isWin = false;
        let isNearMiss = false;

        if (spinCount === 1 || Math.random() < 0.45) {
          isWin = true;
          const symIdx = spinCount === 1
            ? 0
            : WINNING_TRIPLE_INDICES[Math.floor(Math.random() * WINNING_TRIPLE_INDICES.length)];
          target = [symIdx, symIdx, symIdx];
        } else if (Math.random() < 0.55) {
          isNearMiss = true;
          const nmSym = Math.floor(Math.random() * 3);
          const otherSym = (nmSym + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 1))) % CASINO_SYMBOLS.length;
          target = [nmSym, nmSym, otherSym];
        } else {
          const a = Math.floor(Math.random() * CASINO_SYMBOLS.length);
          const b = (a + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 1))) % CASINO_SYMBOLS.length;
          const c = (b + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 2))) % CASINO_SYMBOLS.length;
          target = [a, b, c];
        }

        const delays = reducedMotion
          ? [150, 260, 380]
          : (isWin || isNearMiss ? [650, 1150, 1850] : [650, 1100, 1550]);

        unit.reels.forEach(function (r, idx) {
          r.el.classList.remove("is-locked", "is-winner", "is-suspense");
          r.el.classList.add("is-spinning");
          intervals[idx] = setInterval(function () {
            localIndices[idx] = (localIndices[idx] + 1) % CASINO_SYMBOLS.length;
            renderSlotReel(r, localIndices[idx]);
          }, reducedMotion ? 85 : 58 + idx * 9);
        });

        unit.reels.forEach(function (r, idx) {
          timeouts.push(setTimeout(function () {
            if (intervals[idx]) {
              clearInterval(intervals[idx]);
              intervals[idx] = null;
            }
            localIndices[idx] = target[idx];
            r.el.classList.remove("is-spinning", "is-suspense");
            r.el.classList.add("is-locked");
            renderSlotReel(r, target[idx]);
            playPocketTick();

            if (idx === 1 && target[0] === target[1]) {
              unit.reels[2].el.classList.add("is-suspense");
            }
            if (idx === 2) {
              if (isWin) {
                unit.reels.forEach(function (item) { item.el.classList.add("is-winner"); });
                playJackpotFanfare();
              } else if (isNearMiss) {
                playNearMiss();
              }
              spinning = false;
              unit.leverBtn.disabled = false;
            }
          }, delays[idx]));
        });
      }

      const leverCtrl = createLeverController(unit.leverBtn, {
        canPull: function () { return !spinning; },
        onBeforePull: function () { unit.leverBtn.disabled = true; },
        onTrigger: startSpin
      });

      unit.windowFrame.addEventListener("click", function () {
        if (spinning || unit.leverBtn.disabled) return;
        leverCtrl.triggerPullAndSpin();
      });
    });
  }

  // Construction du Pop-up AliExpress (Triple Roulette) + Bouton Flottant + Contrôles
  let ui = null;
  let gamePhase = "idle"; // "idle" | "pulling" | "spinning" | "settling" | "win" | "lose"
  let reelIndices = [1, 1, 1];
  let reelIntervals = [null, null, null];
  let reelTimeouts = [];
  let modalLeverCtrl = null;
  let videoAnimId = null;
  let emailNotice = "";

  function clearSlotTimers() {
    for (let i = 0; i < reelIntervals.length; i++) {
      if (reelIntervals[i]) {
        clearInterval(reelIntervals[i]);
        reelIntervals[i] = null;
      }
    }
    reelTimeouts.forEach(function (tid) { clearTimeout(tid); });
    reelTimeouts = [];
  }

  function renderSlotReel(reelObj, idx) {
    if (!reelObj) return;
    const total = CASINO_SYMBOLS.length;
    const normIdx = ((idx % total) + total) % total;
    const prevIdx = (normIdx - 1 + total) % total;
    const nextIdx = (normIdx + 1) % total;
    reelObj.topPeek.textContent = CASINO_SYMBOLS[prevIdx].icon;
    reelObj.symbol.textContent = CASINO_SYMBOLS[normIdx].icon;
    reelObj.caption.textContent = CASINO_SYMBOLS[normIdx].caption;
    reelObj.botPeek.textContent = CASINO_SYMBOLS[nextIdx].icon;
  }

  function renderAllReels(indices, isWinnerState) {
    if (!ui || !ui.reels) return;
    reelIndices = indices.slice();
    ui.reels.forEach(function (r, idx) {
      r.el.classList.remove("is-spinning", "is-suspense", "is-locked");
      r.el.classList.toggle("is-winner", Boolean(isWinnerState));
      renderSlotReel(r, indices[idx]);
    });
  }

  function buildJackpotPopup() {
    if (ui) return ui;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "jackpot-fab";
    fab.setAttribute("aria-label", "Ouvrir l'offre Jackpot 48h");
    const fabTxt = document.createElement("span");
    fabTxt.textContent = "🎰 Jackpot 48h · Vidéo Bonus";
    fab.appendChild(fabTxt);
    fab.addEventListener("click", openJackpotModal);
    document.body.appendChild(fab);

    const backdrop = document.createElement("div");
    backdrop.className = "jackpot-backdrop";
    backdrop.hidden = true;
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Jackpot Sponsor Offre de bienvenue 48h");

    const modal = document.createElement("div");
    modal.className = "jackpot-modal";

    // Ruban promotionnel haut (style AliExpress)
    const ribbon = document.createElement("div");
    ribbon.className = "jackpot-ribbon";
    const ribbonTitle = document.createElement("div");
    ribbonTitle.className = "jackpot-ribbon-title";
    const ribbonBadge = document.createElement("span");
    ribbonBadge.textContent = "🔥 OFFRE DE BIENVENUE · 48H";
    ribbonTitle.appendChild(ribbonBadge);
    const ribbonInlineTimer = document.createElement("span");
    ribbonInlineTimer.className = "promo-bar-countdown";
    ribbonInlineTimer.setAttribute("data-promo-timer-inline", "");
    ribbonInlineTimer.textContent = "48h dès votre 1er lancer";
    ribbonTitle.appendChild(ribbonInlineTimer);

    const ribbonActions = document.createElement("div");
    ribbonActions.className = "jackpot-ribbon-actions";
    const soundBtn = document.createElement("button");
    soundBtn.type = "button";
    soundBtn.className = "btn btn-dark btn-sm";
    soundBtn.style.padding = "0.38rem 0.78rem";
    soundBtn.style.fontSize = "0.78rem";
    soundBtn.textContent = "🔊 Sons";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "jackpot-close-btn";
    closeBtn.setAttribute("aria-label", "Fermer la fenêtre Jackpot");
    closeBtn.textContent = "×";

    ribbonActions.appendChild(soundBtn);
    ribbonActions.appendChild(closeBtn);
    ribbon.appendChild(ribbonTitle);
    ribbon.appendChild(ribbonActions);

    const inner = document.createElement("div");
    inner.className = "jackpot-modal-inner";

    const confettiLayer = document.createElement("div");
    confettiLayer.className = "casino-confetti-layer";
    confettiLayer.setAttribute("aria-hidden", "true");
    inner.appendChild(confettiLayer);

    const headline = document.createElement("div");
    headline.className = "jackpot-hero-headline";
    const h2 = document.createElement("h2");
    h2.textContent = "Tentez la Triple Roulette ★ JOKER : 1 Vidéo Sponsorisée Bonus à gagner !";
    const sub = document.createElement("p");
    sub.textContent = "Tirez le bras mécanique ou cliquez sur lancer : alignez 3 symboles identiques (7·7·7, ★·★·★ ou 💎·💎·💎) pour débloquer la vidéo bonus !";
    headline.appendChild(h2);
    headline.appendChild(sub);
    inner.appendChild(headline);

    const bodyGrid = document.createElement("div");
    bodyGrid.className = "jackpot-body-grid";

    // Colonne gauche : Triple Roulette (3 rouleaux) + Bras mécanique
    const stageCard = document.createElement("div");
    stageCard.className = "jackpot-stage-card";

    const slotUnit = createSlotMachineUnit(
      "★ TRIPLE ROULETTE · VIDÉO BONUS 48H ★",
      "Tirer ou glisser le bras mécanique pour lancer la triple roulette",
      "Cliquez ou glissez vers le bas pour lancer les rouleaux !"
    );
    const reels = slotUnit.reels;
    const leverBtn = slotUnit.leverBtn;
    stageCard.appendChild(slotUnit.stage);

    const stateRow = document.createElement("div");
    stateRow.className = "game-state-row";
    const statePill = document.createElement("span");
    statePill.className = "game-state-pill";
    statePill.setAttribute("data-phase", "idle");
    statePill.textContent = "Prêt à jouer";
    const tokensPill = document.createElement("span");
    tokensPill.className = "casino-tokens-pill";
    tokensPill.textContent = "1 jeton offert";
    stateRow.appendChild(statePill);
    stateRow.appendChild(tokensPill);
    stageCard.appendChild(stateRow);

    const spinBtn = document.createElement("button");
    spinBtn.type = "button";
    spinBtn.className = "btn btn-red casino-spin-btn";
    spinBtn.style.marginTop = "0.75rem";
    spinBtn.textContent = "Lancer la triple roulette (1 jeton) 🎰";
    stageCard.appendChild(spinBtn);

    // Colonne droite : Chrono + Résultat + Déblocages + Vidéo Bonus
    const rightCol = document.createElement("div");
    rightCol.className = "jackpot-right-col";

    const cdGrid = document.createElement("div");
    cdGrid.className = "casino-countdown-grid";
    cdGrid.setAttribute("role", "timer");
    cdGrid.setAttribute("aria-label", "Chrono offre de bienvenue 48h");
    function makeCdTile(labelTxt, initVal) {
      const t = document.createElement("div");
      t.className = "countdown-tile";
      const v = document.createElement("span");
      v.className = "countdown-value";
      v.textContent = initVal;
      const l = document.createElement("span");
      l.className = "countdown-label";
      l.textContent = labelTxt;
      t.appendChild(v);
      t.appendChild(l);
      cdGrid.appendChild(t);
      return v;
    }
    const cdDays = makeCdTile("Jours", "02");
    const cdHours = makeCdTile("Heures", "00");
    const cdMins = makeCdTile("Min", "00");
    const cdSecs = makeCdTile("Sec", "00");
    rightCol.appendChild(cdGrid);

    const resultBox = document.createElement("div");
    resultBox.className = "casino-result-box";
    resultBox.hidden = true;
    resultBox.setAttribute("aria-live", "polite");
    const resTitle = document.createElement("h3");
    resTitle.className = "casino-result-title";
    const resDesc = document.createElement("p");
    resDesc.className = "casino-result-desc";
    const winCodeRow = document.createElement("div");
    winCodeRow.className = "casino-win-code-row";
    winCodeRow.hidden = true;
    const codeStrong = document.createElement("strong");
    codeStrong.className = "casino-win-code";
    const copyCodeBtn = document.createElement("button");
    copyCodeBtn.type = "button";
    copyCodeBtn.className = "btn btn-dark btn-sm";
    copyCodeBtn.textContent = "Copier code";
    const claimBtn = document.createElement("a");
    claimBtn.className = "btn btn-gold btn-sm";
    claimBtn.href = "./contact.html?bonus=video";
    claimBtn.textContent = "Réclamer via Contact →";
    const openVideoBtn = document.createElement("button");
    openVideoBtn.type = "button";
    openVideoBtn.className = "btn btn-red btn-sm";
    openVideoBtn.textContent = "🎬 Lancer ma Vidéo Bonus";
    winCodeRow.appendChild(codeStrong);
    winCodeRow.appendChild(copyCodeBtn);
    winCodeRow.appendChild(openVideoBtn);
    winCodeRow.appendChild(claimBtn);

    resultBox.appendChild(resTitle);
    resultBox.appendChild(resDesc);
    resultBox.appendChild(winCodeRow);
    rightCol.appendChild(resultBox);

    // Panneau Vidéo Bonus (uniquement après validation du gain)
    const videoPanel = document.createElement("div");
    videoPanel.className = "bonus-video-panel";
    videoPanel.hidden = true;
    const videoStage = document.createElement("div");
    videoStage.className = "bonus-video-stage";
    const videoLoader = document.createElement("div");
    videoLoader.className = "bonus-video-loader";
    videoLoader.hidden = true;
    const spinner = document.createElement("div");
    spinner.className = "bonus-spinner";
    const loaderText = document.createElement("span");
    loaderText.textContent = "Chargement de la vidéo bonus…";
    videoLoader.appendChild(spinner);
    videoLoader.appendChild(loaderText);
    videoStage.appendChild(videoLoader);

    const videoCanvas = document.createElement("canvas");
    videoCanvas.className = "bonus-video-canvas";
    videoCanvas.width = 640;
    videoCanvas.height = 360;
    videoStage.appendChild(videoCanvas);

    let videoEl = null;
    if (BONUS_VIDEO_URL) {
      videoEl = document.createElement("video");
      videoEl.className = "bonus-video-el";
      videoEl.playsInline = true;
      videoEl.preload = "metadata";
      videoEl.src = BONUS_VIDEO_URL;
      videoEl.hidden = true;
      videoStage.appendChild(videoEl);
      videoCanvas.hidden = true;
    }

    const videoErrorBox = document.createElement("div");
    videoErrorBox.className = "bonus-video-error";
    videoErrorBox.hidden = true;
    const videoErrorMsg = document.createElement("span");
    videoErrorMsg.textContent = "Impossible de charger la vidéo bonus sur cet appareil. Votre code gagnant reste valide ci-dessus. ";
    const videoRetryBtn = document.createElement("button");
    videoRetryBtn.type = "button";
    videoRetryBtn.className = "btn btn-gold btn-sm";
    videoRetryBtn.style.marginTop = "0.45rem";
    videoRetryBtn.textContent = "Réessayer";
    videoErrorBox.appendChild(videoErrorMsg);
    videoErrorBox.appendChild(videoRetryBtn);

    const videoControls = document.createElement("div");
    videoControls.className = "bonus-video-controls";
    const videoPlayToggle = document.createElement("button");
    videoPlayToggle.type = "button";
    videoPlayToggle.className = "btn btn-dark btn-sm";
    videoPlayToggle.textContent = "⏸ Pause";
    const videoReplayBtn = document.createElement("button");
    videoReplayBtn.type = "button";
    videoReplayBtn.className = "btn btn-dark btn-sm";
    videoReplayBtn.textContent = "↺ Rejouer";
    const progressTrack = document.createElement("div");
    progressTrack.className = "bonus-progress-track";
    const progressFill = document.createElement("div");
    progressFill.className = "bonus-progress-fill";
    progressTrack.appendChild(progressFill);
    videoControls.appendChild(videoPlayToggle);
    videoControls.appendChild(videoReplayBtn);
    videoControls.appendChild(progressTrack);

    videoPanel.appendChild(videoStage);
    videoPanel.appendChild(videoErrorBox);
    videoPanel.appendChild(videoControls);
    rightCol.appendChild(videoPanel);

    // Cartes de déblocage
    const unlockDeck = document.createElement("div");
    unlockDeck.className = "casino-unlock-deck";

    const emailCard = document.createElement("div");
    emailCard.className = "unlock-card";
    const emailHead = document.createElement("div");
    emailHead.className = "unlock-card-head";
    const emailTag = document.createElement("span");
    emailTag.className = "unlock-tag";
    emailTag.textContent = "LANCER BONUS E-MAIL";
    const emailH3 = document.createElement("h3");
    emailH3.textContent = "🔥 +1 lancer bonus immédiat avec votre email";
    const emailP = document.createElement("p");
    emailP.textContent = "Saisissez votre e-mail une seule fois : il est mis en cache pour la session et débloque instantanément +1 lancer bonus.";
    emailHead.appendChild(emailTag);
    emailHead.appendChild(emailH3);
    emailHead.appendChild(emailP);

    const emailForm = document.createElement("form");
    emailForm.className = "unlock-email-form";
    const honey = document.createElement("input");
    honey.type = "text";
    honey.name = "_honey";
    honey.tabIndex = -1;
    honey.autocomplete = "off";
    honey.style.display = "none";
    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.className = "field-input unlock-email-input";
    emailInput.required = true;
    emailInput.placeholder = "votre@entreprise.fr";
    emailInput.setAttribute("aria-label", "Adresse email pour un lancer bonus");
    const emailBtn = document.createElement("button");
    emailBtn.type = "submit";
    emailBtn.className = "btn btn-gold btn-sm";
    emailBtn.textContent = "+1 tir bonus";
    const consentLabel = document.createElement("label");
    consentLabel.className = "unlock-consent";
    const consentCheck = document.createElement("input");
    consentCheck.type = "checkbox";
    consentCheck.required = true;
    const consentTxt = document.createElement("span");
    consentTxt.appendChild(document.createTextNode("J'accepte de transmettre mon email à Ingé'Flip ("));
    const rgpdLink = document.createElement("a");
    rgpdLink.href = "./mentions-legales.html#rgpd";
    rgpdLink.className = "legal-inline-link";
    rgpdLink.textContent = "Confidentialité";
    consentTxt.appendChild(rgpdLink);
    consentTxt.appendChild(document.createTextNode(")."));
    consentLabel.appendChild(consentCheck);
    consentLabel.appendChild(consentTxt);

    emailForm.appendChild(honey);
    emailForm.appendChild(emailInput);
    emailForm.appendChild(emailBtn);
    emailForm.appendChild(consentLabel);

    const emailStatus = document.createElement("p");
    emailStatus.className = "unlock-status";
    emailStatus.setAttribute("aria-live", "polite");

    emailCard.appendChild(emailHead);
    emailCard.appendChild(emailForm);
    emailCard.appendChild(emailStatus);

    const socialCard = document.createElement("div");
    socialCard.className = "unlock-card";
    const socialHead = document.createElement("div");
    socialHead.className = "unlock-card-head";
    const socialTag = document.createElement("span");
    socialTag.className = "unlock-tag";
    socialTag.textContent = "BONUS +1 TIR";
    const socialH3 = document.createElement("h3");
    socialH3.textContent = "⚡ +1 tir en nous suivant";
    const socialP = document.createElement("p");
    socialP.textContent = "Suivez-nous sur Instagram ou TikTok pour obtenir un jeton supplémentaire.";
    socialHead.appendChild(socialTag);
    socialHead.appendChild(socialH3);
    socialHead.appendChild(socialP);

    const socialBtns = document.createElement("div");
    socialBtns.className = "unlock-social-actions";
    const igBtn = document.createElement("a");
    igBtn.href = "https://www.instagram.com/projet_ecam_flipper/";
    igBtn.target = "_blank";
    igBtn.rel = "noopener noreferrer";
    igBtn.className = "btn btn-dark btn-sm";
    igBtn.textContent = "Instagram";
    const ttBtn = document.createElement("a");
    ttBtn.href = "https://www.tiktok.com/@ingflip7";
    ttBtn.target = "_blank";
    ttBtn.rel = "noopener noreferrer";
    ttBtn.className = "btn btn-dark btn-sm";
    ttBtn.textContent = "TikTok";
    socialBtns.appendChild(igBtn);
    socialBtns.appendChild(ttBtn);

    const socialStatus = document.createElement("p");
    socialStatus.className = "unlock-status";
    socialStatus.setAttribute("aria-live", "polite");
    socialCard.appendChild(socialHead);
    socialCard.appendChild(socialBtns);
    socialCard.appendChild(socialStatus);

    unlockDeck.appendChild(emailCard);
    unlockDeck.appendChild(socialCard);
    rightCol.appendChild(unlockDeck);

    bodyGrid.appendChild(stageCard);
    bodyGrid.appendChild(rightCol);
    inner.appendChild(bodyGrid);

    const foot = document.createElement("p");
    foot.className = "casino-footnote";
    foot.appendChild(document.createTextNode("Jeu gratuit sans obligation · 3 symboles identiques (7, ★ ou 💎) = Vidéo bonus · "));
    const regLink = document.createElement("a");
    regLink.href = "./mentions-legales.html#reglement";
    regLink.className = "legal-inline-link";
    regLink.textContent = "Règlement";
    foot.appendChild(regLink);
    inner.appendChild(foot);

    modal.appendChild(ribbon);
    modal.appendChild(inner);
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);

    ui = {
      fab: fab,
      backdrop: backdrop,
      modal: modal,
      closeBtn: closeBtn,
      soundBtn: soundBtn,
      confettiLayer: confettiLayer,
      reels: reels,
      leverBtn: leverBtn,
      statePill: statePill,
      tokensPill: tokensPill,
      spinBtn: spinBtn,
      cdDays: cdDays,
      cdHours: cdHours,
      cdMins: cdMins,
      cdSecs: cdSecs,
      resultBox: resultBox,
      resTitle: resTitle,
      resDesc: resDesc,
      winCodeRow: winCodeRow,
      codeStrong: codeStrong,
      copyCodeBtn: copyCodeBtn,
      openVideoBtn: openVideoBtn,
      claimBtn: claimBtn,
      videoPanel: videoPanel,
      videoCanvas: videoCanvas,
      videoEl: videoEl,
      videoLoader: videoLoader,
      videoErrorBox: videoErrorBox,
      videoErrorMsg: videoErrorMsg,
      videoRetryBtn: videoRetryBtn,
      videoPlayToggle: videoPlayToggle,
      videoReplayBtn: videoReplayBtn,
      progressFill: progressFill,
      unlockDeck: unlockDeck,
      emailCard: emailCard,
      emailForm: emailForm,
      honey: honey,
      emailInput: emailInput,
      emailBtn: emailBtn,
      consentLabel: consentLabel,
      consentCheck: consentCheck,
      emailStatus: emailStatus,
      socialCard: socialCard,
      igBtn: igBtn,
      ttBtn: ttBtn,
      socialStatus: socialStatus
    };

    bindJackpotEvents(ui);
    renderAllReels([1, 1, 1], false);
    return ui;
  }

  function setGamePhase(phase, customLabel) {
    gamePhase = phase;
    if (!ui) return;
    ui.statePill.setAttribute("data-phase", phase);
    const labels = {
      idle: "Prêt à jouer",
      pulling: "Armement du bras…",
      spinning: "Rouleaux lancés…",
      settling: "Dernier rouleau…",
      win: "★ JOKER GAGNÉ !",
      lose: "Manqué de peu"
    };
    ui.statePill.textContent = customLabel || labels[phase] || "Prêt";
  }

  function spawnConfetti() {
    if (!ui) return;
    ui.confettiLayer.textContent = "";
    const colors = ["#D6BA82", "#D1202F", "#FFFFFF", "#B8985A", "#E85A66"];
    for (let i = 0; i < 26; i++) {
      const p = document.createElement("span");
      p.className = "confetti-piece";
      p.style.left = Math.round(Math.random() * 96) + "%";
      p.style.backgroundColor = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.4).toFixed(2) + "s";
      ui.confettiLayer.appendChild(p);
    }
    setTimeout(function () {
      if (ui && ui.confettiLayer) ui.confettiLayer.textContent = "";
    }, 2100);
  }

  function updateSoundButton() {
    if (!ui) return;
    ui.soundBtn.setAttribute("aria-pressed", String(casinoState.muted));
    ui.soundBtn.textContent = casinoState.muted ? "🔇 Muet" : "🔊 Sons";
  }

  function updateAllTimers() {
    const rem = getRemainingParts(casinoState.deadline);
    document.querySelectorAll("[data-promo-timer-inline]").forEach(function (el) {
      el.textContent = rem.inlineText;
    });
    const contactBonusTimerEl = document.getElementById("contact-bonus-timer");
    if (contactBonusTimerEl) contactBonusTimerEl.textContent = rem.inlineText;
    if (ui) {
      ui.cdDays.textContent = pad2(rem.days);
      ui.cdHours.textContent = pad2(rem.hours);
      ui.cdMins.textContent = pad2(rem.mins);
      ui.cdSecs.textContent = pad2(rem.secs);
      if (rem.expired) updateJackpotUI();
    }
  }

  function showWinUI(code) {
    if (!ui) return;
    ui.resultBox.hidden = false;
    ui.resultBox.classList.remove("casino-result-box--lose");
    ui.resultBox.classList.add("casino-result-box--win");
    ui.resTitle.textContent = "JACKPOT ★ JOKER ! 1 vidéo bonus débloquée !";
    ui.resDesc.textContent =
      "3 symboles identiques alignés sur la ligne Jackpot ! Visionnez votre vidéo bonus ci-dessous et réclamez-la avant la fin des 48h.";
    ui.winCodeRow.hidden = false;
    ui.codeStrong.textContent = code;
    ui.claimBtn.href = "./contact.html?bonus=video&code=" + encodeURIComponent(code);
    ui.openVideoBtn.hidden = false;
    setGamePhase("win");
  }

  function showLoseUI(wasNearMiss) {
    if (!ui) return;
    ui.resultBox.hidden = false;
    ui.resultBox.classList.remove("casino-result-box--win");
    ui.resultBox.classList.add("casino-result-box--lose");
    ui.winCodeRow.hidden = true;
    setGamePhase("lose");

    const bonusAvail = !casinoState.emailBonusUsed || !casinoState.socialBonusUsed;
    if (casinoState.spinsLeft > 0) {
      ui.resTitle.textContent = wasNearMiss ? "🔥 2 symboles identiques — à un cran du Jackpot !" : "Pas encore d'alignement !";
      ui.resDesc.textContent = "Vous avez encore " + casinoState.spinsLeft + " lancer disponible — relancez les rouleaux !";
    } else if (bonusAvail) {
      ui.resTitle.textContent = wasNearMiss ? "🔥 2 symboles sur 3 ! Si près du ★ JOKER !" : "Votre lancer gratuit est utilisé";
      ui.resDesc.textContent = "Entrez votre e-mail ci-dessous pour débloquer instantanément un lancer bonus !";
    } else {
      ui.resTitle.textContent = "Fin de partie sur cette session";
      ui.resDesc.textContent = "Nos catégories ★ Joker, Roi, Dame et Valet restent ouvertes pour soutenir Ingé'Flip.";
    }
  }

  function updateJackpotUI() {
    if (!ui) return;
    const rem = getRemainingParts(casinoState.deadline);
    const cachedEmail = getCachedEmail();
    const isBusy = gamePhase === "pulling" || gamePhase === "spinning" || gamePhase === "settling";

    if (casinoState.won && casinoState.code) {
      ui.tokensPill.textContent = "★ JOKER remporté ✓";
    } else if (rem.expired) {
      ui.tokensPill.textContent = "Offre expirée";
    } else if (casinoState.emailBoostReady && casinoState.spinsLeft > 0) {
      ui.tokensPill.textContent = casinoState.spinsLeft + " lancer BONUS ★";
    } else if (casinoState.spinsLeft === 1) {
      ui.tokensPill.textContent = "1 jeton disponible";
    } else if (casinoState.spinsLeft > 1) {
      ui.tokensPill.textContent = casinoState.spinsLeft + " jetons disponibles";
    } else {
      ui.tokensPill.textContent = "0 jeton restant";
    }

    const canSpin = !isBusy && !rem.expired && !casinoState.won && casinoState.spinsLeft > 0;
    ui.spinBtn.disabled = !canSpin;
    ui.leverBtn.disabled = !canSpin;

    if (!isBusy) {
      if (casinoState.won) {
        ui.spinBtn.textContent = "Vidéo bonus débloquée ✓";
      } else if (rem.expired) {
        ui.spinBtn.textContent = "Offre 48h terminée";
      } else if (casinoState.spinsLeft <= 0) {
        ui.spinBtn.textContent = "Débloquez un lancer bonus ci-contre →";
      } else if (casinoState.emailBoostReady) {
        ui.spinBtn.textContent = "Lancer le tir BONUS 🎰";
      } else {
        ui.spinBtn.textContent = "Lancer la triple roulette (" + casinoState.spinsLeft + " jeton) 🎰";
      }
    }

    // Masquer les cartes d'ajout si déjà gagné ou expiré
    ui.unlockDeck.hidden = casinoState.won || rem.expired;
    const highlight = !casinoState.won && !rem.expired && casinoState.spinsLeft === 0;

    // Carte email + cache sécurisé sans double saisie
    const emailDone = casinoState.emailBonusUsed || Boolean(cachedEmail);
    ui.emailCard.classList.toggle("unlock-card--used", emailDone);
    ui.emailCard.classList.toggle("unlock-card--highlight", highlight && !emailDone);

    if (emailDone) {
      ui.emailInput.value = cachedEmail || ui.emailInput.value;
      ui.emailInput.disabled = true;
      ui.consentCheck.checked = true;
      ui.consentCheck.disabled = true;
      ui.emailBtn.disabled = true;
      ui.emailBtn.textContent = "Enregistré ✓";
      ui.emailStatus.textContent =
        emailNotice ||
        (casinoState.spinsLeft > 0 && casinoState.emailBoostReady
          ? "✓ E-mail enregistré en cache — Lancer bonus disponible !"
          : "✓ E-mail enregistré pour cette session (pas besoin de le ressaisir).");
    } else {
      ui.emailInput.disabled = false;
      ui.consentCheck.disabled = false;
      ui.emailBtn.disabled = rem.expired;
      ui.emailBtn.textContent = "+1 tir bonus";
    }

    // Carte réseaux
    ui.socialCard.classList.toggle("unlock-card--used", casinoState.socialBonusUsed);
    ui.socialCard.classList.toggle("unlock-card--highlight", highlight && !casinoState.socialBonusUsed);
    if (casinoState.socialBonusUsed) {
      ui.socialStatus.textContent = "✓ Merci pour votre soutien ! +1 tir crédité.";
    }
  }

  // Lecteur Vidéo Bonus (Canvas 60fps fiable sur tous navigateurs, ou <video> avec loader/erreur)
  let videoRunning = false;
  let videoProgress = 0;
  let videoLastTs = 0;

  function drawBonusCanvasFrame(ctx, w, h, progress, code) {
    ctx.fillStyle = "#0D0608";
    ctx.fillRect(0, 0, w, h);

    const grad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.6);
    grad.addColorStop(0, "rgba(124, 14, 27, 0.85)");
    grad.addColorStop(1, "rgba(10, 10, 10, 0.98)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Cadre doré Casino
    ctx.strokeStyle = "#B8985A";
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, w - 28, h - 28);

    // Particules dorées animées
    for (let i = 0; i < 16; i++) {
      const px = ((i * 97 + progress * 420) % (w - 60)) + 30;
      const py = ((i * 53 + Math.sin(progress * Math.PI * 4 + i) * 35) % (h - 60)) + 30;
      ctx.fillStyle = i % 2 === 0 ? "rgba(214, 186, 130, 0.55)" : "rgba(209, 32, 47, 0.55)";
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Logo si préchargé
    if (preloadedLogoImg && preloadedLogoImg.complete && preloadedLogoImg.naturalWidth > 0) {
      const lw = 86;
      const lh = 88;
      ctx.drawImage(preloadedLogoImg, w / 2 - lw / 2, 34, lw, lh);
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#D6BA82";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("★ JACKPOT JOKER VALIDÉ ★", w / 2, 154);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 25px sans-serif";
    ctx.fillText("1 VIDÉO SPONSORISÉE OFFERTE", w / 2, 194);

    ctx.fillStyle = "#EDEDED";
    ctx.font = "15px sans-serif";
    ctx.fillText("Présentation dédiée sur @PROJET_ECAM_FLIPPER & @ingflip7", w / 2, 228);

    // Cartouche Code
    ctx.fillStyle = "#000000";
    ctx.fillRect(w / 2 - 120, 248, 240, 44);
    ctx.strokeStyle = "#D6BA82";
    ctx.lineWidth = 2;
    ctx.strokeRect(w / 2 - 120, 248, 240, 44);

    ctx.fillStyle = "#D6BA82";
    ctx.font = "bold 20px monospace";
    ctx.fillText(code || "FLIP-VID-BONUS", w / 2, 277);

    const sec = Math.min(8, Math.floor(progress * 8));
    ctx.fillStyle = "#B3B3B3";
    ctx.font = "12px sans-serif";
    ctx.fillText("Aperçu animé · 0:0" + sec + " / 0:08", w / 2, 322);
  }

  function stepBonusCanvas(ts) {
    if (!ui || !videoRunning) return;
    if (!videoLastTs) videoLastTs = ts;
    const dt = Math.min(0.05, (ts - videoLastTs) / 1000);
    videoLastTs = ts;
    videoProgress += dt / 8;
    if (videoProgress >= 1) {
      videoProgress = 1;
      videoRunning = false;
      ui.videoPlayToggle.textContent = "▶ Lire";
    }
    ui.progressFill.style.width = (videoProgress * 100).toFixed(1) + "%";
    const ctx = ui.videoCanvas.getContext("2d");
    if (ctx) drawBonusCanvasFrame(ctx, ui.videoCanvas.width, ui.videoCanvas.height, videoProgress, casinoState.code);
    if (videoRunning) videoAnimId = requestAnimationFrame(stepBonusCanvas);
  }

  function startBonusVideoPlayer() {
    if (!ui || !casinoState.won || !casinoState.code) return;
    preloadBonusAssets();
    ui.videoPanel.hidden = false;
    ui.videoErrorBox.hidden = true;

    if (ui.videoEl) {
      let loaderDelay = setTimeout(function () {
        if (ui) ui.videoLoader.hidden = false;
      }, 180);

      ui.videoEl.oncanplay = function () {
        clearTimeout(loaderDelay);
        ui.videoLoader.hidden = true;
      };
      ui.videoEl.onerror = function () {
        clearTimeout(loaderDelay);
        ui.videoLoader.hidden = true;
        ui.videoErrorBox.hidden = false;
      };
      ui.videoEl.ontimeupdate = function () {
        if (ui.videoEl.duration) {
          ui.progressFill.style.width = ((ui.videoEl.currentTime / ui.videoEl.duration) * 100).toFixed(1) + "%";
        }
      };
      ui.videoEl.play().then(
        function () {
          clearTimeout(loaderDelay);
          ui.videoLoader.hidden = true;
          ui.videoPlayToggle.textContent = "⏸ Pause";
        },
        function () {
          clearTimeout(loaderDelay);
          ui.videoLoader.hidden = true;
          ui.videoErrorBox.hidden = false;
        }
      );
      return;
    }

    // Rendu canvas 60fps immédiat sans temps de chargement inutile
    try {
      const ctx = ui.videoCanvas.getContext("2d");
      if (!ctx) throw new Error("Canvas indisponible");
      ui.videoLoader.hidden = true;
      if (videoProgress >= 1) videoProgress = 0;
      videoRunning = true;
      videoLastTs = 0;
      ui.videoPlayToggle.textContent = "⏸ Pause";
      cancelAnimationFrame(videoAnimId);
      videoAnimId = requestAnimationFrame(stepBonusCanvas);
    } catch (_) {
      ui.videoLoader.hidden = true;
      ui.videoErrorBox.hidden = false;
    }
  }

  // Logique complète de la Triple Roulette (3 rouleaux séquentiels + taux de drop)
  function launchSlotSpin() {
    if (!ui) return;
    const rem = getRemainingParts(casinoState.deadline);
    if (gamePhase !== "idle" && gamePhase !== "pulling" && gamePhase !== "win" && gamePhase !== "lose") return;
    if (rem.expired || casinoState.won || casinoState.spinsLeft <= 0) return;

    clearSlotTimers();
    startAndSaveCasinoState();
    updateAllTimers();
    preloadBonusAssets();

    ui.resultBox.hidden = true;
    ui.videoPanel.hidden = true;
    ui.spinBtn.disabled = true;
    ui.leverBtn.disabled = true;
    setGamePhase("spinning");
    ui.spinBtn.textContent = "Rouleaux en rotation…";

    // Calcul atomique du résultat selon les taux configurés
    let winChance = DROP_RATE_BASE;
    if (casinoState.emailBoostReady) winChance = DROP_RATE_EMAIL;
    else if (casinoState.socialBonusUsed) winChance = DROP_RATE_SOCIAL;

    const isWin = Math.random() < winChance;
    let target = [0, 0, 0];
    let isNearMiss = false;
    let winSymIdx = null;

    if (isWin) {
      winSymIdx = WINNING_TRIPLE_INDICES[Math.floor(Math.random() * WINNING_TRIPLE_INDICES.length)];
      target = [winSymIdx, winSymIdx, winSymIdx];
    } else if (Math.random() < 0.65) {
      isNearMiss = true;
      const nmSym = WINNING_TRIPLE_INDICES[Math.floor(Math.random() * WINNING_TRIPLE_INDICES.length)];
      const otherSym = (nmSym + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 1))) % CASINO_SYMBOLS.length;
      target = [nmSym, nmSym, otherSym];
    } else {
      const a = Math.floor(Math.random() * CASINO_SYMBOLS.length);
      const b = (a + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 1))) % CASINO_SYMBOLS.length;
      const c = (b + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 2))) % CASINO_SYMBOLS.length;
      target = [a, b, c];
    }

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stopDelays = reducedMotion
      ? [160, 280, 420]
      : (isWin || isNearMiss ? [750, 1250, 2050] : [750, 1200, 1650]);

    ui.reels.forEach(function (r, idx) {
      r.el.classList.remove("is-locked", "is-winner", "is-suspense");
      r.el.classList.add("is-spinning");
      reelIntervals[idx] = setInterval(function () {
        reelIndices[idx] = (reelIndices[idx] + 1) % CASINO_SYMBOLS.length;
        renderSlotReel(r, reelIndices[idx]);
      }, reducedMotion ? 90 : 62 + idx * 8);
    });

    ui.reels.forEach(function (r, idx) {
      const tid = setTimeout(function () {
        if (reelIntervals[idx]) {
          clearInterval(reelIntervals[idx]);
          reelIntervals[idx] = null;
        }
        reelIndices[idx] = target[idx];
        r.el.classList.remove("is-spinning", "is-suspense");
        r.el.classList.add("is-locked");
        renderSlotReel(r, target[idx]);
        playPocketTick();

        if (idx === 1 && target[0] === target[1]) {
          setGamePhase("settling");
          ui.reels[2].el.classList.add("is-suspense");
        }

        if (idx === 2) {
          casinoState.attemptsUsed += 1;
          if (isWin) {
            ui.reels.forEach(function (item) { item.el.classList.add("is-winner"); });
            casinoState.won = true;
            casinoState.spinsLeft = 0;
            casinoState.emailBoostReady = false;
            casinoState.winSymbolIndex = winSymIdx;
            casinoState.code = generateWinCode();
            startAndSaveCasinoState();
            playJackpotFanfare();
            spawnConfetti();
            showWinUI(casinoState.code);

            const winnerEmail = getCachedEmail();
            if (winnerEmail) {
              sendCasinoLead({
                email: winnerEmail,
                _subject: "[Ingé'Flip Jackpot] GAGNANT Vidéo Bonus — " + casinoState.code,
                _template: "table",
                _captcha: "false",
                code_gagnant: casinoState.code,
                lot: "1 vidéo sponsorisée supplémentaire (Instagram & TikTok)",
                fin_chrono_48h: new Date(casinoState.deadline).toLocaleString("fr-FR")
              });
            }
          } else {
            casinoState.spinsLeft = Math.max(0, casinoState.spinsLeft - 1);
            if (casinoState.spinsLeft === 0) casinoState.emailBoostReady = false;
            startAndSaveCasinoState();
            if (isNearMiss) playNearMiss();
            showLoseUI(isNearMiss);
          }
          updateJackpotUI();
        }
      }, stopDelays[idx]);
      reelTimeouts.push(tid);
    });
  }

  function bindJackpotEvents(u) {
    u.closeBtn.addEventListener("click", closeJackpotModal);
    u.backdrop.addEventListener("click", function (e) {
      if (e.target === u.backdrop) closeJackpotModal();
    });

    u.soundBtn.addEventListener("click", function () {
      casinoState.muted = !casinoState.muted;
      startAndSaveCasinoState();
      updateSoundButton();
      if (!casinoState.muted) playUnlockChime();
    });

    modalLeverCtrl = createLeverController(u.leverBtn, {
      canPull: function () {
        const rem = getRemainingParts(casinoState.deadline);
        if (gamePhase !== "idle" && gamePhase !== "win" && gamePhase !== "lose") return false;
        return !rem.expired && !casinoState.won && casinoState.spinsLeft > 0;
      },
      onBeforePull: function () {
        u.spinBtn.disabled = true;
        u.leverBtn.disabled = true;
        setGamePhase("pulling");
      },
      onTrigger: launchSlotSpin
    });

    u.spinBtn.addEventListener("click", function () {
      if (u.spinBtn.disabled || (gamePhase !== "idle" && gamePhase !== "win" && gamePhase !== "lose")) return;
      const rem = getRemainingParts(casinoState.deadline);
      if (rem.expired || casinoState.won || casinoState.spinsLeft <= 0) return;
      modalLeverCtrl.triggerPullAndSpin();
    });

    u.copyCodeBtn.addEventListener("click", function () {
      copyText(u.codeStrong.textContent, u.copyCodeBtn, "Copié ✓");
    });

    u.openVideoBtn.addEventListener("click", function () {
      startBonusVideoPlayer();
    });

    u.videoPlayToggle.addEventListener("click", function () {
      if (u.videoEl) {
        if (u.videoEl.paused) {
          u.videoEl.play().catch(function () {});
          u.videoPlayToggle.textContent = "⏸ Pause";
        } else {
          u.videoEl.pause();
          u.videoPlayToggle.textContent = "▶ Lire";
        }
        return;
      }
      if (videoRunning) {
        videoRunning = false;
        cancelAnimationFrame(videoAnimId);
        u.videoPlayToggle.textContent = "▶ Lire";
      } else {
        if (videoProgress >= 1) videoProgress = 0;
        videoRunning = true;
        videoLastTs = 0;
        u.videoPlayToggle.textContent = "⏸ Pause";
        videoAnimId = requestAnimationFrame(stepBonusCanvas);
      }
    });

    u.videoReplayBtn.addEventListener("click", function () {
      if (u.videoEl) {
        u.videoEl.currentTime = 0;
        u.videoEl.play().catch(function () {});
        u.videoPlayToggle.textContent = "⏸ Pause";
        return;
      }
      videoProgress = 0;
      startBonusVideoPlayer();
    });

    u.videoRetryBtn.addEventListener("click", startBonusVideoPlayer);

    // Enregistrement email instantané + cache sécurisé + préchargement + envoi arrière-plan
    u.emailForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (u.honey.value) return;
      const rem = getRemainingParts(casinoState.deadline);
      if (casinoState.emailBonusUsed || casinoState.won || rem.expired) return;

      const emailVal = u.emailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        u.emailStatus.textContent = "Merci d'entrer une adresse e-mail valide.";
        u.emailInput.focus();
        return;
      }
      if (!u.consentCheck.checked) {
        u.emailStatus.textContent = "Merci de cocher la case d'accord ci-dessus.";
        u.consentCheck.focus();
        return;
      }

      // Mise en cache, préchargement et attribution instantanée du lancer bonus
      setCachedEmail(emailVal);
      casinoState.emailBonusUsed = true;
      casinoState.emailBoostReady = true;
      casinoState.spinsLeft += 1;
      startAndSaveCasinoState();
      preloadBonusAssets();
      playUnlockChime();
      emailNotice = "✓ E-mail enregistré ! +1 lancer bonus prêt ci-contre 🎰";
      updateJackpotUI();
      if (!u.spinBtn.disabled) u.spinBtn.focus();

      sendCasinoLead({
        email: emailVal,
        _subject: "[Ingé'Flip Jackpot] Nouvel e-mail participant (+1 tir bonus)",
        _template: "table",
        _captcha: "false",
        offre: "Offre de bienvenue 48h",
        action: "Déblocage +1 lancer bonus",
        date: new Date().toLocaleString("fr-FR"),
        fin_chrono_48h: new Date(casinoState.deadline).toLocaleString("fr-FR")
      });
    });

    function grantSocialBonus() {
      const rem = getRemainingParts(casinoState.deadline);
      if (casinoState.socialBonusUsed || casinoState.won || rem.expired) return;
      casinoState.socialBonusUsed = true;
      casinoState.spinsLeft += 1;
      startAndSaveCasinoState();
      playUnlockChime();
      updateJackpotUI();
    }
    u.igBtn.addEventListener("click", grantSocialBonus);
    u.ttBtn.addEventListener("click", grantSocialBonus);
  }

  function openJackpotModal() {
    buildJackpotPopup();
    try { sessionStorage.setItem(MODAL_SEEN_KEY, "1"); } catch (_) {}
    updateSoundButton();
    updateAllTimers();
    if (casinoState.won && casinoState.code) {
      const idx = typeof casinoState.winSymbolIndex === "number" ? casinoState.winSymbolIndex : 1;
      renderAllReels([idx, idx, idx], true);
      showWinUI(casinoState.code);
    } else if (casinoState.attemptsUsed > 0 && casinoState.spinsLeft === 0) {
      showLoseUI(false);
    }
    updateJackpotUI();
    ui.backdrop.hidden = false;
    ui.closeBtn.focus();
  }

  function closeJackpotModal() {
    if (!ui) return;
    ui.backdrop.hidden = true;
    videoRunning = false;
    cancelAnimationFrame(videoAnimId);
    if (ui.videoEl) ui.videoEl.pause();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && ui && !ui.backdrop.hidden) closeJackpotModal();
  });

  document.querySelectorAll("[data-open-jackpot-modal]").forEach(function (el) {
    el.addEventListener("click", openJackpotModal);
  });

  // Initialisation du bouton flottant, roulettes & machines à sous interactives, et chrono global
  buildJackpotPopup();
  initInteractiveRoulettes();
  initInteractiveSlots();
  updateAllTimers();
  setInterval(updateAllTimers, 1000);

  // Gestion du Bandeau CNIL & Retrait des Traceurs
  const cookiePrefStatusEl = document.getElementById("cookie-pref-status");
  const clearCookiesBtnEl = document.getElementById("clear-casino-cookies-btn");
  let cookieBannerEl = null;

  function clearCasinoTrackers() {
    clearSlotTimers();
    deleteCookie(CASINO_COOKIE_NAME);
    try { localStorage.removeItem(CASINO_STORAGE_KEY); } catch (_) {}
    setCachedEmail("");
    const fresh = normalizeState({});
    Object.keys(fresh).forEach(function (k) { casinoState[k] = fresh[k]; });
    emailNotice = "";
    gamePhase = "idle";
    if (ui) {
      ui.resultBox.hidden = true;
      ui.videoPanel.hidden = true;
      ui.emailInput.value = "";
      ui.emailStatus.textContent = "";
      ui.socialStatus.textContent = "";
      renderAllReels([1, 1, 1], false);
      setGamePhase("idle");
      updateSoundButton();
    }
    updateAllTimers();
    updateJackpotUI();
  }

  function hideCookieBanner() {
    if (cookieBannerEl) cookieBannerEl.hidden = true;
  }

  function isHomePage() {
    const p = window.location.pathname.toLowerCase();
    return p === "/" || p.endsWith("/index.html") || p.endsWith("\\index.html") || p === "";
  }

  function maybeAutoOpenPromoPopup() {
    if (!isHomePage()) return;
    try {
      if (sessionStorage.getItem(MODAL_SEEN_KEY)) return;
    } catch (_) {}
    const rem = getRemainingParts(casinoState.deadline);
    if (!rem.expired && !casinoState.won) {
      setTimeout(function () {
        if (!cookieBannerEl || cookieBannerEl.hidden) openJackpotModal();
      }, 900);
    }
  }

  function showCookieBanner() {
    if (!cookieBannerEl) {
      cookieBannerEl = document.createElement("aside");
      cookieBannerEl.className = "cookie-banner";
      cookieBannerEl.setAttribute("role", "dialog");
      cookieBannerEl.setAttribute("aria-label", "Gestion des cookies et offre de bienvenue");

      const copyWrap = document.createElement("div");
      copyWrap.className = "cookie-banner-copy";
      const titleEl = document.createElement("p");
      titleEl.className = "cookie-banner-title";
      titleEl.textContent = "🍪 Offre de bienvenue 48h & Cookies";
      const descEl = document.createElement("p");
      descEl.appendChild(
        document.createTextNode(
          "En cliquant sur « Accepter », vous activez un cookie strictement local mémorisant votre offre de bienvenue de 48h dès votre connexion (1 tir gratuit + code gagnant éventuel). Aucun cookie publicitaire ni suivi tiers. "
        )
      );
      const moreLink = document.createElement("a");
      moreLink.href = "./mentions-legales.html#cookies";
      moreLink.className = "legal-inline-link";
      moreLink.textContent = "En savoir plus";
      descEl.appendChild(moreLink);
      copyWrap.appendChild(titleEl);
      copyWrap.appendChild(descEl);

      const actionsWrap = document.createElement("div");
      actionsWrap.className = "cookie-banner-actions";
      const refuseBtn = document.createElement("button");
      refuseBtn.type = "button";
      refuseBtn.className = "cookie-btn cookie-btn-refuse";
      refuseBtn.textContent = "Refuser";
      refuseBtn.addEventListener("click", function () {
        clearCasinoTrackers();
        setConsentChoice("refused");
        if (cookiePrefStatusEl) {
          cookiePrefStatusEl.textContent = "✓ Refus enregistré : aucun cookie du jeu n'est déposé automatiquement.";
        }
        hideCookieBanner();
      });

      const acceptBtn = document.createElement("button");
      acceptBtn.type = "button";
      acceptBtn.className = "cookie-btn cookie-btn-accept";
      acceptBtn.textContent = "Accepter";
      acceptBtn.addEventListener("click", function () {
        setConsentChoice("accepted");
        startAndSaveCasinoState();
        updateAllTimers();
        updateJackpotUI();
        if (cookiePrefStatusEl) {
          cookiePrefStatusEl.textContent = "✓ Consentement enregistré : votre offre de bienvenue 48h est active.";
        }
        hideCookieBanner();
        maybeAutoOpenPromoPopup();
      });

      actionsWrap.appendChild(refuseBtn);
      actionsWrap.appendChild(acceptBtn);
      cookieBannerEl.appendChild(copyWrap);
      cookieBannerEl.appendChild(actionsWrap);
      document.body.appendChild(cookieBannerEl);
    }
    cookieBannerEl.hidden = false;
  }

  document.querySelectorAll("[data-open-cookie-banner]").forEach(function (btn) {
    btn.addEventListener("click", showCookieBanner);
  });

  if (clearCookiesBtnEl) {
    clearCookiesBtnEl.addEventListener("click", function () {
      clearCasinoTrackers();
      setConsentChoice("refused");
      if (cookiePrefStatusEl) {
        cookiePrefStatusEl.textContent = "✓ Tous les traceurs du jeu ont été effacés et votre refus a été enregistré.";
      }
      hideCookieBanner();
    });
  }

  const initialConsent = getConsentChoice();
  if (initialConsent === "accepted") {
    if (!casinoState.started) startAndSaveCasinoState();
    updateAllTimers();
    updateJackpotUI();
    maybeAutoOpenPromoPopup();
  } else if (initialConsent === null) {
    showCookieBanner();
  }

  // Utilitaire Bonus actif pour contact.html
  function getActiveBonus() {
    const rem = getRemainingParts(casinoState.deadline);
    if (rem.expired) return null;
    const searchParams = new URLSearchParams(window.location.search);
    const urlBonus = (searchParams.get("bonus") || "").toLowerCase();
    const urlCode = (searchParams.get("code") || "").trim().toUpperCase();
    if (urlBonus === "video" && urlCode) return { code: urlCode };
    if (casinoState.won && casinoState.code) return { code: casinoState.code };
    return null;
  }

  // 7. Formulaire Contact (?pack=joker|roi|dame|valet & ?bonus=video&code=...)
  const form = document.getElementById("sponsor-form");
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const urlPack = (params.get("pack") || "").toLowerCase();
    if (PACK_LABELS[urlPack]) {
      const radio = form.querySelector('input[name="pack"][value="' + urlPack + '"]');
      if (radio) radio.checked = true;
      const banner = document.getElementById("selected-pack-banner");
      const bannerName = document.getElementById("selected-pack-name");
      if (banner && bannerName) {
        bannerName.textContent = PACK_LABELS[urlPack];
        banner.hidden = false;
      }
    }

    const emailField = document.getElementById("email");
    const savedSessionEmail = getCachedEmail();
    if (emailField && !emailField.value && savedSessionEmail) {
      emailField.value = savedSessionEmail;
    }

    const activeBonus = getActiveBonus();
    const bonusBannerEl = document.getElementById("bonus-video-banner");
    const contactBonusCodeEl = document.getElementById("contact-bonus-code");
    if (activeBonus && bonusBannerEl && contactBonusCodeEl) {
      contactBonusCodeEl.textContent = activeBonus.code;
      bonusBannerEl.hidden = false;
    }

    function getSelectedPack() {
      const checked = form.querySelector('input[name="pack"]:checked');
      return checked && PACK_LABELS[checked.value] ? checked.value : "joker";
    }

    const prefillBtn = document.getElementById("prefill-message-btn");
    if (prefillBtn) {
      prefillBtn.addEventListener("click", function () {
        const company = (document.getElementById("company").value || "[Votre Entreprise]").trim();
        const packVal = getSelectedPack();
        const supportType = document.getElementById("support-type").value;
        const msgArea = document.getElementById("message");
        const bonusNow = getActiveBonus();
        const bonusLine = bonusNow
          ? "\n• Bonus Jackpot 48h débloqué : 1 vidéo sponsorisée supplémentaire (Code : " + bonusNow.code + ")\n"
          : "";
        msgArea.value =
          "Bonjour l'équipe Ingé'Flip,\n\n" +
          "Nous sommes intéressés par le projet de flipper automatisé mené à ECAM LaSalle Reims et souhaiterions échanger avec vous au sujet de la formule " +
          PACK_LABELS[packVal] +
          " (" + supportType + ")." +
          bonusLine +
          "\n\nSeriez-vous disponibles pour une présentation ou un échange téléphonique cette semaine ?\n\n" +
          "Cordialement,\n" +
          company;
        msgArea.focus();
      });
    }

    function buildEmailPayload() {
      const company = document.getElementById("company").value.trim() || "Entreprise non précisée";
      const contactName = document.getElementById("contact-name").value.trim() || "Interlocuteur";
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim() || "Non renseigné";
      const supportType = document.getElementById("support-type").value;
      const packKey = getSelectedPack();
      const packLabel = PACK_LABELS[packKey] || PACK_LABELS.joker;
      const customMsg = document.getElementById("message").value.trim();
      const bonusNow = getActiveBonus();

      const subject =
        "[Partenariat Ingé'Flip] " +
        company +
        " — " +
        packLabel +
        (bonusNow ? " [+ VIDÉO BONUS]" : "");
      const bonusBodyLine = bonusNow
        ? "• Bonus Jackpot 48h : 1 vidéo sponsorisée supplémentaire (Code : " + bonusNow.code + ")\n"
        : "";
      const body =
        "Bonjour l'équipe Ingé'Flip (ECAM LaSalle Reims),\n\n" +
        "COORDONNÉES PARTENAIRE\n" +
        "• Entreprise / Organisation : " + company + "\n" +
        "• Contact : " + contactName + "\n" +
        "• Email de réponse : " + email + "\n" +
        "• Téléphone : " + phone + "\n" +
        "• Catégorie / Formule pressentie : " + packLabel + "\n" +
        "• Type de soutien : " + supportType + "\n" +
        bonusBodyLine +
        "\nMESSAGE\n" +
        (customMsg || "Nous souhaitons convenir d'un échange avec l'équipe.") +
        "\n\n---\nEnvoyé depuis le site Partenariat Ingé'Flip 2026/2027";

      return { subject: subject, body: body };
    }

    const dispatchBox = document.getElementById("dispatch-box");
    const dispatchTitle = document.getElementById("dispatch-title");
    const dispatchDesc = document.getElementById("dispatch-desc");
    const submitBtn = document.getElementById("sponsor-submit-btn");
    const mailtoBtn = document.getElementById("open-mailto-btn");
    const outlookBtn = document.getElementById("open-outlook-btn");
    const gmailBtn = document.getElementById("open-gmail-btn");
    const copyPayloadBtn = document.getElementById("copy-payload-btn");

    let lastPayload = null;
    let isSubmitting = false;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;
      if (!form.reportValidity()) return;

      const honeyField = form.querySelector('input[name="_honey"]');
      if (honeyField && honeyField.value.trim() !== "") return;

      lastPayload = buildEmailPayload();
      const encSubj = encodeURIComponent(lastPayload.subject);
      const encBody = encodeURIComponent(lastPayload.body);

      if (mailtoBtn) mailtoBtn.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encSubj + "&body=" + encBody;
      if (outlookBtn) {
        outlookBtn.href =
          "https://outlook.office.com/mail/deeplink/compose?to=" +
          encodeURIComponent(CONTACT_EMAIL) +
          "&subject=" + encSubj +
          "&body=" + encBody;
      }
      if (gmailBtn) {
        gmailBtn.href =
          "https://mail.google.com/mail/?view=cm&fs=1&to=" +
          encodeURIComponent(CONTACT_EMAIL) +
          "&su=" + encSubj +
          "&body=" + encBody;
      }

      const companyVal = document.getElementById("company").value.trim() || "Entreprise non précisée";
      const contactVal = document.getElementById("contact-name").value.trim() || "Interlocuteur";
      const emailVal = document.getElementById("email").value.trim();
      const phoneVal = document.getElementById("phone").value.trim() || "Non renseigné";
      const supportVal = document.getElementById("support-type").value;
      const packVal = PACK_LABELS[getSelectedPack()] || PACK_LABELS.joker;
      const messageVal = document.getElementById("message").value.trim() || "Nous souhaitons convenir d'un échange avec l'équipe.";
      const bonusNow = getActiveBonus();

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
        submitBtn.textContent = "Envoi en cours...";
      }

      fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: lastPayload.subject,
          _replyto: emailVal,
          _template: "table",
          _captcha: "false",
          Entreprise: companyVal,
          Contact: contactVal,
          Email: emailVal,
          Telephone: phoneVal,
          Formule: packVal,
          Type_de_soutien: supportVal,
          Bonus_Jackpot: bonusNow ? "Oui — Code " + bonusNow.code : "Non",
          Message: messageVal,
          Source: "Formulaire Partenariat (contact.html)"
        })
      })
        .then(function (res) {
          return res
            .json()
            .catch(function () { return null; })
            .then(function (data) {
              const failedFlag = data && (data.success === false || data.success === "false");
              if (!res.ok || failedFlag) {
                throw new Error("FormSubmit error");
              }
              return data;
            });
        })
        .then(function () {
          if (dispatchBox) {
            dispatchBox.className = "dispatch-box dispatch-box--success";
            dispatchBox.hidden = false;
          }
          if (dispatchTitle) {
            dispatchTitle.textContent = "✓ Proposition envoyée directement à l'équipe Ingé'Flip !";
          }
          if (dispatchDesc) {
            dispatchDesc.textContent =
              "Merci ! Nous avons bien reçu votre demande et vous répondrons rapidement à " +
              (emailVal || "votre adresse email") +
              ". Vous pouvez aussi conserver ou renvoyer une copie via votre messagerie ci-dessous :";
          }
          form.reset();
          if (submitBtn) {
            submitBtn.textContent = "Envoyer une autre proposition";
          }
        })
        .catch(function () {
          if (dispatchBox) {
            dispatchBox.className = "dispatch-box dispatch-box--error";
            dispatchBox.hidden = false;
          }
          if (dispatchTitle) {
            dispatchTitle.textContent = "Envoi direct indisponible — envoyez en 1 clic ci-dessous";
          }
          if (dispatchDesc) {
            dispatchDesc.textContent =
              "L'envoi automatique n'a pas pu aboutir (réseau ou pare-feu). Votre message est prêt : cliquez sur App Mail, Outlook Web, Gmail ou Copier ci-dessous :";
          }
          if (submitBtn) {
            submitBtn.textContent = "Envoyer ma proposition en 1 clic";
          }
        })
        .finally(function () {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute("aria-busy");
          }
          if (dispatchBox) {
            dispatchBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });
    });

    if (copyPayloadBtn) {
      copyPayloadBtn.addEventListener("click", function () {
        const payload = lastPayload || buildEmailPayload();
        const fullText =
          "Destinataire : " + CONTACT_EMAIL + "\n" +
          "Objet : " + payload.subject + "\n\n" +
          payload.body;
        copyText(fullText, copyPayloadBtn, "Message complet copié ✓");
      });
    }
  }
})();
