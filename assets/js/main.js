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

  // 6. Contact Form (?pack=joker|valet|dame|roi)
  const form = document.getElementById("sponsor-form");
  if (!form) return;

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
      msgArea.value =
        "Bonjour l'équipe Ingé'Flip,\n\n" +
        "Nous sommes intéressés par le projet de flipper automatisé mené à ECAM LaSalle Reims et souhaiterions échanger avec vous au sujet du " +
        PACK_LABELS[packVal] +
        " (" + supportType + ").\n\n" +
        "Seriez-vous disponibles pour une présentation ou un échange téléphonique cette semaine ?\n\n" +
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

    const subject = "[Partenariat Ingé'Flip] " + company + " — " + packLabel;
    const body =
      "Bonjour l'équipe Ingé'Flip (ECAM LaSalle Reims),\n\n" +
      "COORDONNÉES PARTENAIRE\n" +
      "• Entreprise / Organisation : " + company + "\n" +
      "• Contact : " + contactName + "\n" +
      "• Email de réponse : " + email + "\n" +
      "• Téléphone : " + phone + "\n" +
      "• Formule pressentie : " + packLabel + "\n" +
      "• Type de soutien : " + supportType + "\n\n" +
      "MESSAGE\n" +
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
})();
