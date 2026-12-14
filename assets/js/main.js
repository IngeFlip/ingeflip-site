/* ==========================================================================
   Ingé'Flip — Interactions (Menu, Roulette 1..12, Machine à Sous, FAQ, Contact)
   ========================================================================== */
(function () {
  const CONTACT_EMAIL = "communication.ingeflip@outlook.fr";

  const PACK_LABELS = {
    joker: "Niveau 0 – Joker (Don de matériel ou don libre)",
    valet: "Niveau 1 - Valet (100-300€)",
    dame: "Niveau 2 - Dame (300-500€)",
    roi: "Niveau 3 - Roi (500€ ou +)",
    autre: "À définir ensemble (Financier / Matériel / Savoir-faire)"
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
    "11": ["11 · Habillage sponsors", "Pose des logos partenaires sur le flipper (Pack Roi), les t-shirts (Pack Dame) et affiches (Pack Valet)."],
    "12": ["12 · Démos & salons ECAM", "Tests complets et présentation du flipper transportable lors des événements et salons."]
  };

  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Interactive 1..12 Roulette Table Strip (Diapo 2)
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

  // 3. Interactive Slot Machine Lever (Diapo 4: 7 | 7 | ? -> 7 | 7 | 7)
  const slotBtn = document.getElementById("spin-slot-btn");
  const reel3Text = document.getElementById("reel-3-text");
  const slotStatus = document.getElementById("slot-status");
  if (slotBtn && reel3Text) {
    let spun = false;
    slotBtn.addEventListener("click", function () {
      spun = !spun;
      if (spun) {
        reel3Text.textContent = "7";
        reel3Text.setAttribute("fill", "#D1202F");
        if (slotStatus) slotStatus.textContent = "JACKPOT 7·7·7 ! Grâce à votre soutien, nos 3 pistes deviennent réalité.";
      } else {
        reel3Text.textContent = "?";
        reel3Text.setAttribute("fill", "#B3B3B3");
        if (slotStatus) slotStatus.textContent = "Cliquez pour tirer le levier et débloquer le 3e « 7 » avec les sponsors !";
      }
    });
  }

  // 4. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // 5. Copy Email Helper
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

  // 6. Casino Jackpot Offre de Bienvenue 48h & Envoi direct email (CNIL/RGPD)
  const PROMO_FIXED_END_ISO = null; // Optionnel : date ISO fixe, ex. "2026-12-16T23:59:59+01:00"
  const CONSENT_COOKIE_NAME = "ingeflip_consent_v1";
  const CONSENT_MAX_AGE_SEC = 180 * 24 * 60 * 60;
  const CASINO_COOKIE_NAME = "ingeflip_casino_v3";
  const CASINO_STORAGE_KEY = "ingeflip_casino_state_v3";
  const SESSION_EMAIL_KEY = "ingeflip_session_email";
  const PROMO_DURATION_MS = 48 * 60 * 60 * 1000;
  const COOKIE_MAX_AGE_SEC = 30 * 24 * 60 * 60;

  const CASINO_SYMBOLS = [
    { icon: "7", label: "JACKPOT", color: "#D6BA82" },
    { icon: "🎬", label: "VIDÉO BONUS", color: "#D6BA82" },
    { icon: "♥", label: "ROI", color: "#D1202F" },
    { icon: "♦", label: "DAME", color: "#B8985A" },
    { icon: "♣", label: "VALET", color: "#FFFFFF" },
    { icon: "★", label: "JOKER", color: "#E85A66" }
  ];

  function readCookie(name) {
    try {
      const prefix = name + "=";
      const parts = document.cookie ? document.cookie.split(";") : [];
      for (let i = 0; i < parts.length; i++) {
        const c = parts[i].trim();
        if (c.indexOf(prefix) === 0) {
          return decodeURIComponent(c.substring(prefix.length));
        }
      }
    } catch (_) {}
    return null;
  }

  function writeCookie(name, value, maxAgeSec) {
    try {
      document.cookie =
        name +
        "=" +
        encodeURIComponent(value) +
        "; Max-Age=" +
        maxAgeSec +
        "; Path=/; SameSite=Lax";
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

  function getSessionEmail() {
    try {
      return sessionStorage.getItem(SESSION_EMAIL_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function setSessionEmail(val) {
    try {
      if (val) sessionStorage.setItem(SESSION_EMAIL_KEY, val);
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
      socialBonusUsed: Boolean(parsed.socialBonusUsed),
      won: Boolean(parsed.won),
      code: typeof parsed.code === "string" ? parsed.code : null,
      winSymbolIndex: typeof parsed.winSymbolIndex === "number" ? parsed.winSymbolIndex : 0,
      muted: Boolean(parsed.muted)
    };
  }

  function saveCasinoState(state) {
    try {
      const technicalState = {
        started: Boolean(state.started),
        deadline: state.deadline,
        spinsLeft: state.spinsLeft,
        attemptsUsed: state.attemptsUsed,
        emailBonusUsed: Boolean(state.emailBonusUsed),
        socialBonusUsed: Boolean(state.socialBonusUsed),
        won: Boolean(state.won),
        code: state.code,
        winSymbolIndex: state.winSymbolIndex,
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
    if (!raw) {
      return normalizeState({});
    }
    try {
      return normalizeState(JSON.parse(raw));
    } catch (_) {
      return normalizeState({});
    }
  }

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
    return {
      started: true,
      expired: expired,
      days: days,
      hours: hours,
      mins: mins,
      secs: secs,
      inlineText: inlineText
    };
  }

  function generateWinCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 4; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return "FLIP-VID-" + suffix;
  }

  function sendCasinoLead(payload) {
    return fetch("https://formsubmit.co/ajax/2369d09ff240f6cf5f8fbe95c608681a", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return { ok: res.ok };
      })
      .catch(function () {
        return { ok: false };
      });
  }

  const casinoState = loadCasinoState();

  // Synthétiseur audio léger (Web Audio API)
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
      gain.gain.setValueAtTime(gainLevel || 0.06, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + durationSec);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + durationSec + 0.02);
    } catch (_) {}
  }

  function playTick() {
    playTone(540 + Math.random() * 140, 0.035, "square", 0.02, 0);
  }

  function playReelStop(isMatch) {
    playTone(isMatch ? 740 : 280, 0.09, "triangle", 0.07, 0);
    if (isMatch) playTone(988, 0.1, "sine", 0.06, 0.06);
  }

  function playUnlockChime() {
    playTone(587.33, 0.1, "sine", 0.07, 0);
    playTone(880, 0.16, "sine", 0.08, 0.08);
  }

  function playJackpotFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (note, idx) {
      playTone(note, 0.22, "triangle", 0.09, idx * 0.085);
    });
  }

  function playNearMiss() {
    playTone(440, 0.14, "sawtooth", 0.04, 0);
    playTone(349.23, 0.24, "sawtooth", 0.04, 0.13);
  }

  const cdDaysEl = document.getElementById("cd-days");
  const cdHoursEl = document.getElementById("cd-hours");
  const cdMinsEl = document.getElementById("cd-mins");
  const cdSecsEl = document.getElementById("cd-secs");
  const inlineTimerEls = document.querySelectorAll("[data-promo-timer-inline]");
  const contactBonusTimerEl = document.getElementById("contact-bonus-timer");

  const soundBtnEl = document.getElementById("casino-sound-btn");
  const reelEls = [
    document.getElementById("casino-reel-1"),
    document.getElementById("casino-reel-2"),
    document.getElementById("casino-reel-3")
  ];
  const confettiLayerEl = document.getElementById("casino-confetti");
  const tokensLabelEl = document.getElementById("casino-tokens-label");
  const attemptsMetaEl = document.getElementById("casino-attempts-meta");
  const spinBtnEl = document.getElementById("casino-spin-btn");
  const leverBtnEl = document.getElementById("casino-lever-btn");

  const resultBoxEl = document.getElementById("casino-result-box");
  const resultTitleEl = document.getElementById("casino-result-title");
  const resultDescEl = document.getElementById("casino-result-desc");
  const winCodeWrapEl = document.getElementById("casino-win-code-wrap");
  const winCodeEl = document.getElementById("casino-win-code");
  const copyCodeBtnEl = document.getElementById("casino-copy-code-btn");
  const claimBtnEl = document.getElementById("casino-claim-btn");
  const resultTimerNoteEl = document.getElementById("casino-result-timer-note");

  const unlockDeckEl = document.getElementById("casino-unlock-deck");
  const unlockEmailCardEl = document.getElementById("unlock-email-card");
  const unlockSocialCardEl = document.getElementById("unlock-social-card");
  const casinoEmailFormEl = document.getElementById("casino-email-form");
  const casinoEmailHoneyEl = document.getElementById("casino-email-honey");
  const casinoEmailInputEl = document.getElementById("casino-email-input");
  const casinoEmailConsentEl = document.getElementById("casino-email-consent");
  const casinoEmailBtnEl = document.getElementById("casino-email-btn");
  const casinoEmailStatusEl = document.getElementById("casino-email-status");
  const followIgEl = document.getElementById("casino-follow-ig");
  const followTtEl = document.getElementById("casino-follow-tt");
  const casinoSocialStatusEl = document.getElementById("casino-social-status");

  let isCasinoSpinning = false;
  let emailStatusMsg = "";

  function updateSoundBtn() {
    if (!soundBtnEl) return;
    soundBtnEl.setAttribute("aria-pressed", String(casinoState.muted));
    soundBtnEl.textContent = casinoState.muted ? "🔇 Sons coupés" : "🔊 Sons activés";
  }

  if (soundBtnEl) {
    updateSoundBtn();
    soundBtnEl.addEventListener("click", function () {
      casinoState.muted = !casinoState.muted;
      startAndSaveCasinoState();
      updateSoundBtn();
      if (!casinoState.muted) playUnlockChime();
    });
  }

  function renderReel(reelEl, symIdx) {
    if (!reelEl) return;
    const len = CASINO_SYMBOLS.length;
    const idx = ((symIdx % len) + len) % len;
    const sym = CASINO_SYMBOLS[idx];
    const prevSym = CASINO_SYMBOLS[(idx + len - 1) % len];
    const nextSym = CASINO_SYMBOLS[(idx + 1) % len];

    const topEl = reelEl.querySelector(".reel-peek--top");
    const botEl = reelEl.querySelector(".reel-peek--bottom");
    const iconEl = reelEl.querySelector(".reel-symbol");
    const capEl = reelEl.querySelector(".reel-caption");

    if (topEl) { topEl.textContent = prevSym.icon; topEl.style.color = prevSym.color; }
    if (botEl) { botEl.textContent = nextSym.icon; botEl.style.color = nextSym.color; }
    if (iconEl) { iconEl.textContent = sym.icon; iconEl.style.color = sym.color; }
    if (capEl) { capEl.textContent = sym.label; }
  }

  function spawnConfetti() {
    if (!confettiLayerEl) return;
    confettiLayerEl.textContent = "";
    const colors = ["#D6BA82", "#D1202F", "#FFFFFF", "#B8985A", "#E85A66"];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.round(Math.random() * 96) + "%";
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.45).toFixed(2) + "s";
      confettiLayerEl.appendChild(piece);
    }
    setTimeout(function () {
      if (confettiLayerEl) confettiLayerEl.textContent = "";
    }, 2300);
  }

  function updateUnlockDeck() {
    const rem = getRemainingParts(casinoState.deadline);
    if (unlockDeckEl) {
      unlockDeckEl.hidden = casinoState.won || rem.expired;
    }
    const shouldHighlight = !casinoState.won && !rem.expired && casinoState.spinsLeft === 0;

    if (unlockEmailCardEl) {
      unlockEmailCardEl.classList.toggle("unlock-card--used", casinoState.emailBonusUsed);
      unlockEmailCardEl.classList.toggle("unlock-card--highlight", shouldHighlight && !casinoState.emailBonusUsed);
    }
    const sessionEmail = getSessionEmail();
    if (casinoEmailInputEl && sessionEmail && !casinoEmailInputEl.value) {
      casinoEmailInputEl.value = sessionEmail;
    }
    if (casinoEmailBtnEl) {
      casinoEmailBtnEl.disabled = casinoState.emailBonusUsed || casinoState.won || rem.expired;
      casinoEmailBtnEl.textContent = casinoState.emailBonusUsed ? "Débloqué ✓" : "+1 lancer";
    }
    if (casinoEmailInputEl) {
      casinoEmailInputEl.disabled = casinoState.emailBonusUsed || casinoState.won || rem.expired;
    }
    if (casinoEmailConsentEl) {
      casinoEmailConsentEl.disabled = casinoState.emailBonusUsed || casinoState.won || rem.expired;
      if (casinoState.emailBonusUsed) casinoEmailConsentEl.checked = true;
    }
    if (casinoEmailStatusEl && casinoState.emailBonusUsed) {
      casinoEmailStatusEl.textContent =
        emailStatusMsg || "✓ Lancer bonus activé et adresse transmise.";
    }

    if (unlockSocialCardEl) {
      unlockSocialCardEl.classList.toggle("unlock-card--used", casinoState.socialBonusUsed);
      unlockSocialCardEl.classList.toggle("unlock-card--highlight", shouldHighlight && !casinoState.socialBonusUsed);
    }
    if (casinoSocialStatusEl && casinoState.socialBonusUsed) {
      casinoSocialStatusEl.textContent = "✓ Merci pour votre soutien ! +1 jeton crédité.";
    }
  }

  function updateCasinoControls() {
    const rem = getRemainingParts(casinoState.deadline);
    const remainingBonusUnlock =
      (casinoState.emailBonusUsed ? 0 : 1) + (casinoState.socialBonusUsed ? 0 : 1);

    if (tokensLabelEl) {
      if (casinoState.won) {
        tokensLabelEl.textContent = "Jackpot remporté ✓";
      } else if (rem.expired) {
        tokensLabelEl.textContent = "Offre terminée";
      } else if (casinoState.spinsLeft === 1) {
        tokensLabelEl.textContent = "1 jeton disponible";
      } else if (casinoState.spinsLeft > 1) {
        tokensLabelEl.textContent = casinoState.spinsLeft + " jetons disponibles";
      } else {
        tokensLabelEl.textContent =
          remainingBonusUnlock > 0 ? "0 jeton · Bonus déblocable ci-dessous" : "0 jeton restant";
      }
    }

    if (attemptsMetaEl) {
      if (casinoState.won) {
        attemptsMetaEl.textContent = "Vidéo bonus prête à être réclamée";
      } else {
        attemptsMetaEl.textContent =
          remainingBonusUnlock > 0
            ? "+" + remainingBonusUnlock + " lancer(s) bonus encore déblocable(s)"
            : "Tous les lancers bonus ont été utilisés";
      }
    }

    const canSpin = !isCasinoSpinning && !rem.expired && !casinoState.won && casinoState.spinsLeft > 0;
    if (spinBtnEl && !isCasinoSpinning) {
      spinBtnEl.disabled = !canSpin;
      if (casinoState.won) {
        spinBtnEl.textContent = "Vidéo bonus débloquée ✓";
      } else if (rem.expired) {
        spinBtnEl.textContent = "Offre 48h terminée";
      } else if (casinoState.spinsLeft <= 0) {
        spinBtnEl.textContent =
          remainingBonusUnlock > 0 ? "Débloquez +1 jeton ci-dessous ↓" : "Plus de jeton disponible";
      } else {
        spinBtnEl.textContent = "Lancer la machine (1 jeton) 🎰";
      }
    }
    if (leverBtnEl && !isCasinoSpinning) {
      leverBtnEl.disabled = !canSpin;
    }

    updateUnlockDeck();
  }

  function showWinResult(code) {
    if (!resultBoxEl) return;
    resultBoxEl.hidden = false;
    resultBoxEl.classList.remove("casino-result-box--lose");
    resultBoxEl.classList.add("casino-result-box--win");
    if (resultTitleEl) resultTitleEl.textContent = "JACKPOT ! Vous gagnez 1 vidéo sponsorisée bonus !";
    if (resultDescEl) {
      resultDescEl.textContent =
        "En plus de votre pack, notre équipe réalisera 1 vidéo dédiée supplémentaire pour votre entreprise sur Instagram & TikTok.";
    }
    if (winCodeWrapEl) winCodeWrapEl.hidden = false;
    if (winCodeEl) winCodeEl.textContent = code;
    if (claimBtnEl) claimBtnEl.href = "./contact.html?bonus=video&code=" + encodeURIComponent(code);
    if (resultTimerNoteEl) resultTimerNoteEl.hidden = false;
  }

  function showLoseResult(wasNearMiss) {
    if (!resultBoxEl) return;
    resultBoxEl.hidden = false;
    resultBoxEl.classList.remove("casino-result-box--win");
    resultBoxEl.classList.add("casino-result-box--lose");
    if (winCodeWrapEl) winCodeWrapEl.hidden = true;
    if (resultTimerNoteEl) resultTimerNoteEl.hidden = true;

    const bonusAvail = !casinoState.emailBonusUsed || !casinoState.socialBonusUsed;
    if (casinoState.spinsLeft > 0) {
      if (resultTitleEl) {
        resultTitleEl.textContent = wasNearMiss
          ? "🔥 À un symbole du Jackpot !"
          : "Presque ! Il vous reste " + casinoState.spinsLeft + " jeton.";
      }
      if (resultDescEl) {
        resultDescEl.textContent = "Relancez tout de suite pour décrocher votre vidéo sponsorisée supplémentaire.";
      }
    } else if (bonusAvail) {
      if (resultTitleEl) {
        resultTitleEl.textContent = wasNearMiss
          ? "🔥 C'est passé à un cheveu du 7·7·7 !"
          : "Votre essai gratuit est utilisé — débloquez un lancer bonus !";
      }
      if (resultDescEl) {
        resultDescEl.textContent =
          "Indiquez votre email ou suivez-nous sur Instagram / TikTok juste ci-dessous pour gagner instantanément +1 lancer supplémentaire.";
      }
    } else {
      if (resultTitleEl) resultTitleEl.textContent = "Pas de jackpot sur cette session !";
      if (resultDescEl) {
        resultDescEl.textContent =
          "Tous vos lancers ont été joués, mais nos packs Valet, Dame et Roi restent ouverts (avec vidéo & démo incluses sur le Pack Roi).";
      }
    }
  }

  function updatePromoTimers() {
    const rem = getRemainingParts(casinoState.deadline);
    if (cdDaysEl) cdDaysEl.textContent = pad2(rem.days);
    if (cdHoursEl) cdHoursEl.textContent = pad2(rem.hours);
    if (cdMinsEl) cdMinsEl.textContent = pad2(rem.mins);
    if (cdSecsEl) cdSecsEl.textContent = pad2(rem.secs);
    inlineTimerEls.forEach(function (el) {
      el.textContent = rem.inlineText;
    });
    if (contactBonusTimerEl) {
      contactBonusTimerEl.textContent = rem.inlineText;
    }
    if (rem.expired) {
      updateCasinoControls();
    }
  }

  updatePromoTimers();
  setInterval(updatePromoTimers, 1000);

  const cookiePrefStatusEl = document.getElementById("cookie-pref-status");
  const clearCookiesBtnEl = document.getElementById("clear-casino-cookies-btn");
  let cookieBannerEl = null;

  function clearCasinoTrackers() {
    deleteCookie(CASINO_COOKIE_NAME);
    try { localStorage.removeItem(CASINO_STORAGE_KEY); } catch (_) {}
    try { sessionStorage.removeItem(SESSION_EMAIL_KEY); } catch (_) {}
    const fresh = normalizeState({});
    Object.keys(fresh).forEach(function (k) {
      casinoState[k] = fresh[k];
    });
    emailStatusMsg = "";
    if (resultBoxEl) resultBoxEl.hidden = true;
    if (reelEls[0] && reelEls[1] && reelEls[2]) {
      reelEls.forEach(function (el) {
        el.classList.remove("is-winner", "is-locked", "is-suspense", "is-spinning");
      });
      renderReel(reelEls[0], 0);
      renderReel(reelEls[1], 1);
      renderReel(reelEls[2], 0);
    }
    if (casinoEmailStatusEl) casinoEmailStatusEl.textContent = "";
    if (casinoSocialStatusEl) casinoSocialStatusEl.textContent = "";
    updateSoundBtn();
    updatePromoTimers();
    updateCasinoControls();
  }

  function hideCookieBanner() {
    if (cookieBannerEl) {
      cookieBannerEl.hidden = true;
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
          "En cliquant sur « Accepter », vous activez un cookie strictement local mémorisant votre offre de bienvenue de 48h dès votre connexion (1 lancer gratuit + code gagnant éventuel). Aucun cookie publicitaire ni suivi tiers. "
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
        updatePromoTimers();
        updateCasinoControls();
        if (cookiePrefStatusEl) {
          cookiePrefStatusEl.textContent = "✓ Consentement enregistré : votre offre de bienvenue 48h est active.";
        }
        hideCookieBanner();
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
  if (initialConsent === "accepted" && !casinoState.started) {
    startAndSaveCasinoState();
    updatePromoTimers();
  } else if (initialConsent === null) {
    showCookieBanner();
  }

  if (reelEls[0] && reelEls[1] && reelEls[2]) {
    if (casinoState.won && casinoState.code) {
      const idx = casinoState.winSymbolIndex || 0;
      reelEls.forEach(function (el) {
        renderReel(el, idx);
        el.classList.add("is-winner");
      });
      showWinResult(casinoState.code);
    } else if (casinoState.spinsLeft <= 0 && casinoState.attemptsUsed > 0) {
      showLoseResult(false);
    }
    updateCasinoControls();
  }

  if (copyCodeBtnEl && winCodeEl) {
    copyCodeBtnEl.addEventListener("click", function () {
      copyText(winCodeEl.textContent, copyCodeBtnEl, "Code copié ✓");
    });
  }

  if (casinoEmailFormEl && casinoEmailInputEl) {
    casinoEmailFormEl.addEventListener("submit", function (e) {
      e.preventDefault();
      if (casinoEmailHoneyEl && casinoEmailHoneyEl.value) return;
      const rem = getRemainingParts(casinoState.deadline);
      if (casinoState.emailBonusUsed || casinoState.won || rem.expired) return;
      const emailVal = casinoEmailInputEl.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (casinoEmailStatusEl) casinoEmailStatusEl.textContent = "Merci d'entrer une adresse email valide.";
        casinoEmailInputEl.focus();
        return;
      }
      if (casinoEmailConsentEl && !casinoEmailConsentEl.checked) {
        if (casinoEmailStatusEl) casinoEmailStatusEl.textContent = "Merci de cocher la case d'accord ci-dessus.";
        casinoEmailConsentEl.focus();
        return;
      }

      if (casinoEmailBtnEl) {
        casinoEmailBtnEl.disabled = true;
        casinoEmailBtnEl.textContent = "Envoi…";
      }
      if (casinoEmailStatusEl) casinoEmailStatusEl.textContent = "Transmission en cours…";

      startAndSaveCasinoState();
      setSessionEmail(emailVal);

      sendCasinoLead({
        email: emailVal,
        _subject: "[Ingé'Flip Jackpot] Nouvel email participant (+1 lancer)",
        _template: "table",
        _captcha: "false",
        offre: "Offre de bienvenue 48h",
        action: "Déblocage +1 lancer bonus",
        date: new Date().toLocaleString("fr-FR"),
        fin_chrono_48h: new Date(casinoState.deadline).toLocaleString("fr-FR")
      }).then(function (res) {
        casinoState.emailBonusUsed = true;
        casinoState.spinsLeft += 1;
        startAndSaveCasinoState();
        emailStatusMsg = res && res.ok
          ? "✓ Email transmis à l'équipe ! +1 jeton crédité."
          : "✓ +1 jeton crédité ! (Envoi email actif une fois le site en ligne)";
        playUnlockChime();
        updateCasinoControls();
        if (spinBtnEl && !spinBtnEl.disabled) spinBtnEl.focus();
      });
    });
  }

  function grantSocialBonus() {
    const rem = getRemainingParts(casinoState.deadline);
    if (casinoState.socialBonusUsed || casinoState.won || rem.expired) return;
    casinoState.socialBonusUsed = true;
    casinoState.spinsLeft += 1;
    startAndSaveCasinoState();
    playUnlockChime();
    updateCasinoControls();
  }

  if (followIgEl) followIgEl.addEventListener("click", grantSocialBonus);
  if (followTtEl) followTtEl.addEventListener("click", grantSocialBonus);

  function triggerCasinoSpin() {
    const rem = getRemainingParts(casinoState.deadline);
    if (isCasinoSpinning || rem.expired || casinoState.won || casinoState.spinsLeft <= 0) return;
    if (!reelEls[0] || !reelEls[1] || !reelEls[2]) return;

    startAndSaveCasinoState();
    updatePromoTimers();

    isCasinoSpinning = true;
    if (spinBtnEl) {
      spinBtnEl.disabled = true;
      spinBtnEl.textContent = "Les rouleaux tournent…";
    }
    if (leverBtnEl) {
      leverBtnEl.disabled = true;
      leverBtnEl.classList.add("is-pulled");
      setTimeout(function () {
        if (leverBtnEl) leverBtnEl.classList.remove("is-pulled");
      }, 360);
    }
    if (resultBoxEl) resultBoxEl.hidden = true;

    const attemptNum = casinoState.attemptsUsed + 1;
    const winChance = attemptNum === 1 ? 0.25 : (attemptNum === 2 ? 0.40 : 0.55);
    const isWin = Math.random() < winChance;
    let isNearMiss = false;
    let targetIndices;
    let winSymIdx = 0;

    if (isWin) {
      winSymIdx = Math.random() < 0.5 ? 0 : 1;
      targetIndices = [winSymIdx, winSymIdx, winSymIdx];
    } else if (Math.random() < 0.65) {
      isNearMiss = true;
      const teaserIdx = Math.random() < 0.5 ? 0 : 1;
      const missIdx = 2 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 2));
      targetIndices = [teaserIdx, teaserIdx, missIdx];
    } else {
      const a = Math.floor(Math.random() * CASINO_SYMBOLS.length);
      const b = Math.floor(Math.random() * CASINO_SYMBOLS.length);
      let c = Math.floor(Math.random() * CASINO_SYMBOLS.length);
      if (a === b && b === c) {
        c = (c + 1 + Math.floor(Math.random() * (CASINO_SYMBOLS.length - 1))) % CASINO_SYMBOLS.length;
      }
      targetIndices = [a, b, c];
    }

    const spinningFlags = [true, true, true];
    reelEls.forEach(function (el) {
      el.classList.remove("is-winner", "is-locked", "is-suspense");
      el.classList.add("is-spinning");
    });

    const tickTimer = setInterval(function () {
      let anySpinning = false;
      reelEls.forEach(function (el, idx) {
        if (spinningFlags[idx]) {
          anySpinning = true;
          renderReel(el, Math.floor(Math.random() * CASINO_SYMBOLS.length));
        }
      });
      if (anySpinning) playTick();
    }, 95);

    const stopDelays = (isWin || isNearMiss) ? [850, 1350, 2250] : [850, 1300, 1750];

    stopDelays.forEach(function (delay, idx) {
      setTimeout(function () {
        spinningFlags[idx] = false;
        reelEls[idx].classList.remove("is-spinning", "is-suspense");
        reelEls[idx].classList.add("is-locked");
        renderReel(reelEls[idx], targetIndices[idx]);

        if (idx === 1 && targetIndices[0] === targetIndices[1]) {
          playReelStop(true);
          reelEls[2].classList.add("is-suspense");
        } else {
          playReelStop(false);
        }

        if (idx === 2) {
          clearInterval(tickTimer);
          isCasinoSpinning = false;
          casinoState.attemptsUsed += 1;

          if (isWin) {
            casinoState.won = true;
            casinoState.spinsLeft = 0;
            casinoState.code = generateWinCode();
            casinoState.winSymbolIndex = winSymIdx;
            startAndSaveCasinoState();
            reelEls.forEach(function (el) { el.classList.add("is-winner"); });
            playJackpotFanfare();
            spawnConfetti();
            showWinResult(casinoState.code);

            const winnerEmail = getSessionEmail();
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
            startAndSaveCasinoState();
            if (isNearMiss) playNearMiss();
            showLoseResult(isNearMiss);
          }
          updateCasinoControls();
        }
      }, delay);
    });
  }

  if (spinBtnEl) spinBtnEl.addEventListener("click", triggerCasinoSpin);
  if (leverBtnEl) leverBtnEl.addEventListener("click", triggerCasinoSpin);

  function getActiveBonus() {
    const rem = getRemainingParts(casinoState.deadline);
    if (rem.expired) return null;
    const searchParams = new URLSearchParams(window.location.search);
    const urlBonus = (searchParams.get("bonus") || "").toLowerCase();
    const urlCode = (searchParams.get("code") || "").trim().toUpperCase();
    if (urlBonus === "video" && urlCode) {
      return { code: urlCode };
    }
    if (casinoState.won && casinoState.code) {
      return { code: casinoState.code };
    }
    return null;
  }

  // 7. Contact Form (?pack=joker|valet|dame|roi & ?bonus=video&code=...)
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
    const savedSessionEmail = getSessionEmail();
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
      return checked ? checked.value : "autre";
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
          "Nous sommes intéressés par le projet de flipper automatisé mené à ECAM LaSalle Reims et souhaiterions échanger avec vous au sujet du " +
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
      const packLabel = PACK_LABELS[packKey] || PACK_LABELS.autre;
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
        "• Formule pressentie : " + packLabel + "\n" +
        "• Type de soutien : " + supportType + "\n" +
        bonusBodyLine +
        "\nMESSAGE\n" +
        (customMsg || "Nous souhaitons convenir d'un échange avec l'équipe.") +
        "\n\n---\nEnvoyé depuis le site Partenariat Ingé'Flip 2026/2027";

      return { subject: subject, body: body };
    }

    const dispatchBox = document.getElementById("dispatch-box");
    const mailtoBtn = document.getElementById("open-mailto-btn");
    const outlookBtn = document.getElementById("open-outlook-btn");
    const gmailBtn = document.getElementById("open-gmail-btn");
    const copyPayloadBtn = document.getElementById("copy-payload-btn");

    let lastPayload = null;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      lastPayload = buildEmailPayload();
      const encSubj = encodeURIComponent(lastPayload.subject);
      const encBody = encodeURIComponent(lastPayload.body);

      const mailtoUrl = "mailto:" + CONTACT_EMAIL + "?subject=" + encSubj + "&body=" + encBody;
      const outlookUrl =
        "https://outlook.office.com/mail/deeplink/compose?to=" +
        encodeURIComponent(CONTACT_EMAIL) +
        "&subject=" + encSubj +
        "&body=" + encBody;
      const gmailUrl =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(CONTACT_EMAIL) +
        "&su=" + encSubj +
        "&body=" + encBody;

      if (mailtoBtn) mailtoBtn.href = mailtoUrl;
      if (outlookBtn) outlookBtn.href = outlookUrl;
      if (gmailBtn) gmailBtn.href = gmailUrl;

      if (dispatchBox) {
        dispatchBox.hidden = false;
        dispatchBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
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
