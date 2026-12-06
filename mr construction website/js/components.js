/**
 * MR CONSTRUCTION — Reusable UI Components
 * Pure DOM factory helpers for services, pillars, gallery tiles, and links.
 */
window.MR_COMPONENTS = (function () {
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
  }

  function buildWhatsAppUrl(config) {
    const num = String(config.business.whatsappNumber || "").replace(/\D/g, "");
    const msg = encodeURIComponent(config.business.whatsappMessage || "");
    return `https://wa.me/${num}?text=${msg}`;
  }

  function createPillarItem(pillar) {
    const item = document.createElement("article");
    item.className = "pillar-item reveal";
    item.innerHTML = `
      <span class="pillar-num">${escapeHtml(pillar.label)}</span>
      <div class="pillar-body">
        <h3>${escapeHtml(pillar.title)}</h3>
        <p>${escapeHtml(pillar.description)}</p>
      </div>
    `;
    return item;
  }

  function createServiceCard(service, whatsappUrl) {
    const card = document.createElement("article");
    card.className = "service-card reveal";
    card.setAttribute("data-service-id", service.id);

    card.innerHTML = `
      <div class="service-media">
        <img
          src="${escapeHtml(service.image)}"
          alt="${escapeHtml(service.alt)}"
          loading="lazy"
          decoding="async"
        />
        <span class="service-index">${escapeHtml(service.number)}</span>
      </div>
      <div class="service-content">
        <div class="service-meta">
          <span class="service-tag">${escapeHtml(service.tag)}</span>
        </div>
        <h3 class="service-title">${escapeHtml(service.title)}</h3>
        <p class="service-desc">${escapeHtml(service.description)}</p>
        <a
          href="${escapeHtml(whatsappUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="service-link"
          aria-label="Enquire about ${escapeHtml(service.title)} on WhatsApp"
        >
          <span>Enquire About This Service</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    `;
    return card;
  }

  function createGalleryCard(item, index) {
    const isVideo = item.type === "video";
    const badgeLabel =
      item.badge || (item.isSample === false ? "Client Project" : "Sample Visual");

    const figure = document.createElement("figure");
    figure.className = `gallery-card reveal${item.featured ? " is-featured" : ""}${isVideo ? " is-video" : ""
      }`;
    figure.setAttribute("data-category", item.category || "Project");
    figure.setAttribute("data-type", isVideo ? "video" : "image");
    figure.setAttribute("tabindex", "0");
    figure.setAttribute("role", "button");
    figure.setAttribute(
      "aria-label",
        `${isVideo ? "Play video" : "Preview"} ${item.title} (${item.category})`
    );

    const mediaMarkup = isVideo
      ? item.poster
        ? `<img
            src="${escapeHtml(item.poster)}"
            alt="${escapeHtml(item.alt || item.title)}"
            loading="lazy"
            decoding="async"
          />`
        : `<video
            src="${escapeHtml(item.video)}#t=0.5"
            muted
            playsinline
            preload="metadata"
            aria-label="${escapeHtml(item.alt || item.title)}"
          ></video>`
      : `<img
          src="${escapeHtml(item.image)}"
          alt="${escapeHtml(item.alt || item.title)}"
          loading="lazy"
          decoding="async"
        />`;

    const playOverlay = isVideo
      ? `<span class="gallery-play-badge" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="7,4 20,12 7,20"/>
          </svg>
        </span>`
      : "";

    const categoryBadge = isVideo
      ? `${escapeHtml(item.category)} · Video`
      : escapeHtml(item.category);

    figure.innerHTML = `
      ${mediaMarkup}
      ${playOverlay}
      <div class="gallery-badge-top">
        <span class="badge-sample">${escapeHtml(badgeLabel)}</span>
        <span class="badge-cat">${categoryBadge}</span>
      </div>
      <figcaption class="gallery-overlay">
        <div class="gallery-caption-text">
          <span class="gallery-subtitle">${escapeHtml(item.subtitle || "")}</span>
          <h3 class="gallery-title">${escapeHtml(item.title)}</h3>
        </div>
        <span class="gallery-zoom" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </figcaption>
    `;

    figure.dataset.index = String(index);
    return figure;
  }

  return {
    buildWhatsAppUrl,
    createPillarItem,
    createServiceCard,
    createGalleryCard,
  };
})();
