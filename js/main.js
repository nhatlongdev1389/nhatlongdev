(() => {
  "use strict";

  const hasValue = value => typeof value === "string" && value.trim().length > 0;
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const formatDate = value => {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return escapeHTML(value);
    return new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "long", year: "numeric" }).format(date);
  };
  const postUrl = id => `post.html?id=${encodeURIComponent(id)}`;
  const emptyState = message => `<p class="empty-state">${escapeHTML(message)}</p>`;

  function renderFeatured() {
    const container = document.querySelector("#featured-stories");
    if (!container) return;
    const featured = posts.filter(post => post.featured);
    if (!featured.length) {
      container.innerHTML = emptyState("Chưa có bài viết nổi bật.");
      return;
    }
    container.innerHTML = featured.slice(0, 3).map((post, index) => `
      <article class="feature-card feature-card-${index + 1}">
        <a href="${postUrl(post.id)}" aria-label="Đọc ${escapeHTML(post.title)}">
          <div class="image-wrap">
            <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}" loading="${index ? "lazy" : "eager"}">
            <span class="card-arrow">↗</span>
          </div>
          <div class="card-meta"><span>${escapeHTML(post.location)}</span><span>${formatDate(post.date)}</span></div>
          <h3>${escapeHTML(post.title)}</h3>
          <p>${escapeHTML(post.caption)}</p>
        </a>
      </article>
    `).join("");
  }

  function renderLatest() {
    const container = document.querySelector("#latest-entries");
    if (!container) return;
    const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date));
    if (!latest.length) {
      container.innerHTML = emptyState("Chưa có bài viết nào trong Journal.");
      return;
    }
    container.innerHTML = latest.slice(0, 4).map((post, index) => `
      <article class="entry-row reveal">
        <span class="entry-number">${String(index + 1).padStart(2, "0")}</span>
        <a class="entry-image" href="${postUrl(post.id)}" aria-label="Đọc ${escapeHTML(post.title)}">
          <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}" loading="lazy">
        </a>
        <div class="entry-copy">
          <div class="card-meta"><span>${escapeHTML(post.location)}</span><span>${formatDate(post.date)}</span></div>
          <h3><a href="${postUrl(post.id)}">${escapeHTML(post.title)}</a></h3>
          <p>${escapeHTML(post.caption)}</p>
        </div>
        <a class="entry-arrow" href="${postUrl(post.id)}" aria-label="Đọc ${escapeHTML(post.title)}">↗</a>
      </article>
    `).join("");
  }

  function renderJournal() {
    const container = document.querySelector("#journal-list");
    if (!container) return;
    if (!posts.length) {
      container.innerHTML = emptyState("Chưa có bài viết. Hãy thêm bài mới trong js/posts.js.");
      return;
    }
    container.innerHTML = posts.map((post, index) => `
      <article class="journal-card reveal">
        <a class="journal-card-image" href="${postUrl(post.id)}">
          <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}" loading="${index < 2 ? "eager" : "lazy"}">
          <span>Đọc câu chuyện ↗</span>
        </a>
        <div class="journal-card-copy">
          <div class="card-meta"><span>${escapeHTML(post.location)}</span><span>${formatDate(post.date)}</span></div>
          <h2><a href="${postUrl(post.id)}">${escapeHTML(post.title)}</a></h2>
          <p class="journal-caption">${escapeHTML(post.caption)}</p>
          <dl class="equipment-inline">
            ${hasValue(post.camera) ? `<div><dt>Camera</dt><dd>${escapeHTML(post.camera)}</dd></div>` : ""}
            ${hasValue(post.lens) ? `<div><dt>Lens</dt><dd>${escapeHTML(post.lens)}</dd></div>` : ""}
          </dl>
        </div>
      </article>
    `).join("");
  }

  function renderPost() {
    const container = document.querySelector("#post-detail");
    if (!container) return;
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    const post = posts.find(item => item.id === id);
    if (!post) {
      container.innerHTML = `<div class="not-found"><p class="eyebrow">404 / Journal</p><h1>Không tìm thấy bài viết</h1><p>Bài viết có thể đã bị xóa hoặc đường dẫn không đúng.</p><a class="text-link" href="journal.html">Quay lại Journal <span>↗</span></a></div>`;
      return;
    }
    document.title = `${post.title} — Nhất Long Photographer`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", post.caption);
    const specs = [
      ["Camera", post.camera],
      ["Lens", post.lens],
      ["ISO", post.iso],
      ["Aperture", post.aperture],
      ["Shutter Speed", post.shutterSpeed]
    ].filter(([, value]) => hasValue(value));
    const storyParagraphs = post.story.split(/\n+/).filter(hasValue);

    container.innerHTML = `
      <header class="post-header">
        <a class="back-link" href="journal.html">← Journal</a>
        <p class="eyebrow">${escapeHTML(post.location)} / ${formatDate(post.date)}</p>
        <h1>${escapeHTML(post.title)}</h1>
      </header>
      <figure class="post-hero">
        <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}">
        <figcaption>${escapeHTML(post.caption)}</figcaption>
      </figure>
      ${storyParagraphs.length || specs.length ? `
        <div class="post-layout">
          ${storyParagraphs.length ? `
            <div class="post-story">
              <p class="story-label">The story</p>
              ${storyParagraphs.map(paragraph => `<p>${escapeHTML(paragraph.trim())}</p>`).join("")}
            </div>` : ""}
          ${specs.length ? `
            <aside class="post-specs" aria-label="Thông số máy ảnh">
              <p class="story-label">Field data</p>
              <dl>${specs.map(([label, value]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd></div>`).join("")}</dl>
              ${hasValue(post.mapLink) ? `<a class="map-link" href="${escapeHTML(post.mapLink)}" target="_blank" rel="noopener noreferrer">Xem trên Google Maps <span>↗</span></a>` : ""}
            </aside>` : ""}
        </div>` : ""}
      <nav class="post-nav" aria-label="Điều hướng bài viết">
        <a href="journal.html">← Tất cả bài viết</a>
        <a href="gallery.html">Xem Gallery →</a>
      </nav>
    `;
  }

  function renderGallery() {
    const grid = document.querySelector("#gallery-grid");
    if (!grid) return;
    if (!posts.length) {
      grid.innerHTML = emptyState("Chưa có ảnh. Hãy thêm bài viết trong js/posts.js.");
      return;
    }
    grid.innerHTML = posts.map((post, index) => `
      <button class="gallery-item gallery-item-${(index % 5) + 1}" type="button" data-post-id="${post.id}" aria-label="Mở ảnh ${escapeHTML(post.title)}">
        <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}" loading="${index < 4 ? "eager" : "lazy"}">
        <span class="gallery-overlay"><span>${escapeHTML(post.title)}</span><span>View ↗</span></span>
      </button>
    `).join("");
  }

  function setupLightbox() {
    const lightbox = document.querySelector("#lightbox");
    if (!lightbox) return;
    const image = document.querySelector("#lightbox-image");
    const title = document.querySelector("#lightbox-title");
    const caption = document.querySelector("#lightbox-caption");
    const closeButton = lightbox.querySelector(".lightbox-close");
    let previousFocus = null;

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      if (previousFocus) previousFocus.focus();
    };

    document.querySelector("#gallery-grid")?.addEventListener("click", event => {
      const item = event.target.closest("[data-post-id]");
      if (!item) return;
      const post = posts.find(entry => entry.id === Number(item.dataset.postId));
      if (!post) return;
      previousFocus = item;
      image.src = post.image;
      image.alt = post.title;
      title.textContent = post.title;
      caption.textContent = post.caption;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    });

    closeButton.addEventListener("click", close);
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) close();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) close();
    });
  }

  function setupNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#primary-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.classList.remove("menu-open");
      }
    });
  }

  function setupReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach(element => observer.observe(element));
  }

  function init() {
    document.querySelectorAll("[data-author]").forEach(element => {
      element.textContent = AUTHOR_NAME;
    });
    const page = document.body.dataset.page;
    if (page === "home") {
      renderFeatured();
      renderLatest();
    } else if (page === "journal") renderJournal();
    else if (page === "post") renderPost();
    else if (page === "gallery") {
      renderGallery();
      setupLightbox();
    }
    setupNavigation();
    setupReveal();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
