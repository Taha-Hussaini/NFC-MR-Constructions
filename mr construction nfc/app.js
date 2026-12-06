(() => {
  "use strict";

  const CONTACT = {
    name: "MR CONSTRUCTION",
    phone: "+916301415503",
    whatsappNumber: "916301415503",
    organization: "MR CONSTRUCTION",
    instagramUrl: "https://www.instagram.com/mr_constructions?lqvp=MW9qODhuajQ3MHM5YQ==",
    whatsappMessage:
      "Hello MR Constructions! I’m interested in your services. Could you please share more details about your projects and pricing?\n\nThank you!"
  };

  /**
   * Builds a vCard 3.0 payload with CRLF line endings for broad iOS & Android compatibility.
   */
  function buildVCard() {
    return [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:;${CONTACT.name};;;`,
      `FN:${CONTACT.name}`,
      `ORG:${CONTACT.organization}`,
      `TEL;TYPE=CELL,VOICE:${CONTACT.phone}`,
      `URL:${CONTACT.instagramUrl}`,
      "END:VCARD",
      ""
    ].join("\r\n");
  }

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;

    requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => {
        toast.hidden = true;
      }, 240);
    }, 3000);
  }

  function downloadVCard() {
    const vcardText = buildVCard();
    const filename = "MR-CONSTRUCTION.vcf";

    try {
      const blob = new Blob([vcardText], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      window.location.href = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcardText)}`;
    }

    showToast("Contact card ready — tap to save MR CONSTRUCTION.");
  }

  const THEME_STORAGE_KEY = "mr-theme";
  const THEME_COLORS = {
    dark: "#09090b",
    light: "#f8f7f4"
  };

  function getActiveTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    return attr === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist = false) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);

    const themeMeta = document.getElementById("theme-color-meta");
    if (themeMeta) {
      themeMeta.setAttribute("content", THEME_COLORS[resolved]);
    }

    const buttons = document.querySelectorAll("[data-theme-choice]");
    buttons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-theme-choice") === resolved;
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, resolved);
      } catch {
        // Ignore storage restrictions (e.g. private browsing)
      }
    }
  }

  function initThemeSwitcher() {
    applyTheme(getActiveTheme(), false);

    const buttons = document.querySelectorAll("[data-theme-choice]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-theme-choice");
        applyTheme(chosen, true);
      });
    });
  }

  function init() {
    initThemeSwitcher();

    const whatsappBtn = document.getElementById("whatsapp-btn");
    if (whatsappBtn) {
      whatsappBtn.href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
    }

    const saveBtn = document.getElementById("save-contact-btn");
    if (saveBtn) {
      saveBtn.addEventListener("click", downloadVCard);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

