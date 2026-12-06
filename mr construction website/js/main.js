/**
 * MR CONSTRUCTION — Main Application Logic
 * Hydrates dynamic config, manages navigation, gallery filtering, lightbox, and scroll reveal.
 */
(function () {
  const config = window.MR_CONFIG;
  const components = window.MR_COMPONENTS;

  if (!config || !components) return;

  const whatsappUrl = components.buildWhatsAppUrl(config);
  const telUrl = `tel:${config.business.phoneRaw}`;

  function bindActionLinks() {
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      el.setAttribute("href", whatsappUrl);
    });

    document.querySelectorAll("[data-call-link]").forEach((el) => {
      el.setAttribute("href", telUrl);
    });

    document.querySelectorAll("[data-instagram-link]").forEach((el) => {
      el.setAttribute("href", config.business.instagramUrl);
    });

    document.querySelectorAll("[data-google-review-link]").forEach((el) => {
      el.setAttribute("href", config.business.googleReviewUrl);
    });

    document.querySelectorAll("[data-phone-text]").forEach((el) => {
      el.textContent = config.business.phoneDisplay;
    });

    document.querySelectorAll("[data-availability-text]").forEach((el) => {
      el.textContent = config.business.availability;
    });

    document.querySelectorAll("[data-focus-text]").forEach((el) => {
      el.textContent = config.business.serviceFocus;
    });
  }

  function renderAboutPillars() {
    const container = document.getElementById("about-pillars");
    if (!container) return;
    const fragment = document.createDocumentFragment();
    config.aboutPillars.forEach((pillar) => {
      fragment.appendChild(components.createPillarItem(pillar));
    });
    container.innerHTML = "";
    container.appendChild(fragment);
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;
    const fragment = document.createDocumentFragment();
    config.services.forEach((service) => {
      fragment.appendChild(components.createServiceCard(service, whatsappUrl));
    });
    grid.innerHTML = "";
    grid.appendChild(fragment);
  }

  function renderGallery() {
    const noticeEl = document.getElementById("gallery-notice-text");
    if (noticeEl && config.gallery.notice) {
      noticeEl.textContent = config.gallery.notice;
    }

    const grid = document.getElementById("gallery-grid");
    if (!grid) return;
    const fragment = document.createDocumentFragment();
    config.gallery.items.forEach((item, index) => {
      fragment.appendChild(components.createGalleryCard(item, index));
    });
    grid.innerHTML = "";
    grid.appendChild(fragment);
  }

  function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const grid = document.getElementById("gallery-grid");
    if (!filterButtons.length || !grid) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "All";

        filterButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        const cards = grid.querySelectorAll(".gallery-card");
        cards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const mediaType = card.getAttribute("data-type");
          const matches =
            filter === "All" ||
            (filter === "Video" ? mediaType === "video" : cat === filter);
          card.classList.toggle("is-hidden", !matches);
          if (matches) {
            card.classList.add("is-visible");
          }
        });
      });
    });
  }

  function setupLightbox() {
    const modal = document.getElementById("gallery-lightbox");
    const grid = document.getElementById("gallery-grid");
    if (!modal || !grid) return;

    const imgEl = modal.querySelector(".lightbox-img");
    const videoEl = modal.querySelector(".lightbox-video");
    const titleEl = modal.querySelector(".lightbox-title");
    const subtitleEl = modal.querySelector(".lightbox-subtitle");
    const closeBtn = modal.querySelector(".lightbox-close");
    let lastFocused = null;

    function openModal(item) {
      lastFocused = document.activeElement;
      const isVideo = item.type === "video";

      if (isVideo && videoEl) {
        imgEl.hidden = true;
        imgEl.src = "";
        videoEl.hidden = false;
        videoEl.src = item.video;
        if (item.poster) {
          videoEl.setAttribute("poster", item.poster);
        } else {
          videoEl.removeAttribute("poster");
        }
        videoEl.play().catch(() => {});
      } else {
        if (videoEl) {
          videoEl.pause();
          videoEl.hidden = true;
          videoEl.removeAttribute("src");
          videoEl.load();
        }
        imgEl.hidden = false;
        imgEl.src = item.image;
        imgEl.alt = item.alt || item.title;
      }

      titleEl.textContent = item.title;
      subtitleEl.textContent = `${item.category} · ${item.subtitle || ""}`;
      modal.hidden = false;
      requestAnimationFrame(() => {
        modal.classList.add("is-open");
      });
      document.body.classList.add("no-scroll");
      closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      if (videoEl) {
        videoEl.pause();
      }
      setTimeout(() => {
        if (!modal.classList.contains("is-open")) {
          modal.hidden = true;
          imgEl.src = "";
          if (videoEl) {
            videoEl.hidden = true;
            videoEl.removeAttribute("src");
            videoEl.load();
          }
        }
      }, 220);
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".gallery-card");
      if (!card) return;
      const idx = Number(card.dataset.index);
      const item = config.gallery.items[idx];
      if (item) openModal(item);
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".gallery-card");
      if (!card) return;
      e.preventDefault();
      const idx = Number(card.dataset.index);
      const item = config.gallery.items[idx];
      if (item) openModal(item);
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  function setupNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateHeaderOnScroll() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    }

    updateHeaderOnScroll();
    window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

    function closeMobileMenu() {
      if (!toggle || !navMenu) return;
      toggle.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("is-open");
      if (header) header.classList.remove("menu-open");
      document.body.classList.remove("no-scroll");
    }

    if (toggle && navMenu) {
      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        navMenu.classList.toggle("is-open", !isOpen);
        if (header) header.classList.toggle("menu-open", !isOpen);
        document.body.classList.toggle("no-scroll", !isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 960) closeMobileMenu();
      });
    }

    // Active section highlight while scrolling
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    if ("IntersectionObserver" in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const target = link.getAttribute("href");
              link.classList.toggle("is-active", target === `#${id}`);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  function setupScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function setCurrentYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindActionLinks();
    renderAboutPillars();
    renderServices();
    renderGallery();
    setupGalleryFilters();
    setupLightbox();
    setupNavigation();
    setupScrollReveal();
    setCurrentYear();
  });
})();
