/* ==========================================================================
   AUREUM — Interactive Digital Museum Controller
   Zero external dependencies · Accessible · Deliberate motion
   ========================================================================== */

(function () {
  "use strict";

  const D = window.AUREUM_DATA;
  if (!D) return;

  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  /* ------------------------------------------------------------------------
     1. Render Literary Collection + Filter
     ------------------------------------------------------------------------ */
  const litGrid = document.getElementById("literary-grid");
  const authGrid = document.getElementById("authors-directory");
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");

  function renderLiterature(filter = "all") {
    const feat = D.literaryFeatured.filter((item) => filter === "all" || item.category === filter);
    litGrid.innerHTML = feat.map((item) => `
      <article class="lit-card reveal is-visible">
        <div class="lit-card__media">
          <img src="${esc(item.image)}" alt="${esc(item.imageAlt)}" loading="lazy" />
        </div>
        <div class="lit-card__body">
          <p class="lit-card__era">${esc(item.eraLabel)}</p>
          <h3 class="lit-card__title">${esc(item.title)}</h3>
          <p class="lit-card__works">${esc(item.worksLine)}</p>
          <p class="lit-card__summary">${esc(item.summary)}</p>
          <button class="editorial-link" data-open-author="${esc(item.id)}" type="button">Open Folio Note →</button>
        </div>
      </article>
    `).join("");

    const dirs = D.authorsDirectory.filter((a) => filter === "all" || a.group === filter);
    authGrid.innerHTML = dirs.map((a) => `
      <div class="author-entry">
        <p class="author-entry__dates">${esc(a.dates)}</p>
        <h4 class="author-entry__name">${esc(a.name)}</h4>
        <p class="author-entry__work">${esc(a.work)}</p>
        <p class="author-entry__note">${esc(a.note)}</p>
      </div>
    `).join("");

    const idxWrap = document.getElementById("authors-index-wrap");
    if (idxWrap) idxWrap.style.display = dirs.length ? "block" : "none";
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      renderLiterature(btn.dataset.filter);
    });
  });

  renderLiterature("all");

  /* ------------------------------------------------------------------------
     2. Reading Room Modal (Author & Work Folio)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("reading-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  let lastFocus = null;

  function openAuthorModal(id) {
    const item = D.literaryFeatured.find((x) => x.id === id);
    if (!item) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML = `
      <p class="eyebrow">${esc(item.eraLabel)}</p>
      <h2 class="section-title" style="margin-bottom:0.4rem;">${esc(item.title)}</h2>
      <p style="font-style:italic;color:#304D75;margin:0 0 1.4rem;">${esc(item.worksLine)}</p>
      <img src="${esc(item.image)}" alt="${esc(item.imageAlt)}" style="width:100%;max-height:360px;object-fit:cover;object-position:center 25%;border:1px solid #DFD8CB;margin-bottom:1.5rem;" />
      <blockquote>${esc(item.quote)}<br /><span style="font-family:var(--font-sans);font-style:normal;font-size:0.72rem;letter-spacing:0.1em;color:#777;">${esc(item.quoteSource)}</span></blockquote>
      <h3 style="font-family:var(--font-display);font-size:1.35rem;color:#17263F;margin:1.5rem 0 0.45rem;">Biography &amp; Attribution</h3>
      <p style="margin:0 0 1rem;">${esc(item.bio)}</p>
      <h3 style="font-family:var(--font-display);font-size:1.35rem;color:#17263F;margin:1.4rem 0 0.45rem;">Historical &amp; Linguistic Context</h3>
      <p style="margin:0 0 1rem;">${esc(item.context)}</p>
      <h3 style="font-family:var(--font-display);font-size:1.35rem;color:#17263F;margin:1.4rem 0 0.25rem;">Selected Works</h3>
      <ul class="modal-works">${item.works.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
      <p class="modal-credit">Plate provenance: ${esc(item.credit)}</p>
    `;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-author]");
    if (trigger) openAuthorModal(trigger.dataset.openAuthor);
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  /* ------------------------------------------------------------------------
     3. Evolution of English — Interactive 4-Era Panel
     ------------------------------------------------------------------------ */
  const langTabs = document.getElementById("lang-tabs");
  const langPanel = document.getElementById("lang-panel");

  function renderLangEra(id) {
    const era = D.languageEras.find((e) => e.id === id) || D.languageEras[0];
    document.querySelectorAll(".lang-tab").forEach((t) => {
      const active = t.dataset.era === era.id;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    langPanel.innerHTML = `
      <div>
        <p class="eyebrow">Period ${esc(era.num)} &nbsp;·&nbsp; ${esc(era.span)}</p>
        <h3 class="section-title" style="font-size:clamp(1.8rem,2.8vw,2.4rem);">${esc(era.heading)}</h3>
        <p style="margin:0 0 1rem;color:#333;">${esc(era.intro)}</p>
        <div class="lang-panel__excerpt">
          <p>${esc(era.excerpt)}</p>
          <cite>${esc(era.excerptSource)}</cite>
          <div style="font-family:var(--font-sans);font-size:0.83rem;color:#555;margin-top:0.75rem;line-height:1.55;">${esc(era.translation)}</div>
        </div>
        <ul class="lang-features">${era.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>
      <figure class="plate plate--ivory" data-lightbox="${esc(era.image)}" data-title="${esc(era.imageTitle)}" data-meta="${esc(era.imageMeta)}">
        <div class="plate__frame"><img src="${esc(era.image)}" alt="${esc(era.imageTitle)}" loading="lazy" /></div>
        <figcaption class="plate__caption">
          <span class="plate__title">${esc(era.imageTitle)}</span>
          <span class="plate__meta">${esc(era.imageMeta)}</span>
        </figcaption>
      </figure>
    `;
  }

  langTabs.innerHTML = D.languageEras.map((e, i) => `
    <button class="lang-tab${i === 0 ? " is-active" : ""}" role="tab" aria-selected="${i === 0}" data-era="${esc(e.id)}" type="button">
      <span class="lang-tab__num">PERIOD ${esc(e.num)}</span>
      <span class="lang-tab__title">${esc(e.title)}</span>
      <span class="lang-tab__span">${esc(e.span)}</span>
    </button>
  `).join("");

  langTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".lang-tab");
    if (tab) renderLangEra(tab.dataset.era);
  });

  renderLangEra("old");

  /* ------------------------------------------------------------------------
     4. Architecture, History, Traditions, Art & Music
     ------------------------------------------------------------------------ */
  document.getElementById("arch-grid").innerHTML = D.architecture.map((a) => `
    <article class="${esc(a.span)} reveal">
      <figure class="plate" data-lightbox="${esc(a.image)}" data-title="${esc(a.title)}" data-meta="${esc(a.period)} · ${esc(a.credit)}">
        <div class="plate__frame"><img src="${esc(a.image)}" alt="${esc(a.title)} — ${esc(a.category)}" loading="lazy" /></div>
      </figure>
      <div class="arch-card__info">
        <p class="arch-card__cat">${esc(a.category)}</p>
        <h3 class="arch-card__title">${esc(a.title)}</h3>
        <p class="arch-card__period">${esc(a.period)}</p>
        <p class="arch-card__desc">${esc(a.desc)}</p>
      </div>
    </article>
  `).join("");

  document.getElementById("history-grid").innerHTML = D.historyEras.map((h) => `
    <article class="hist-card reveal">
      <p class="hist-card__span">${esc(h.span)}</p>
      <h3 class="hist-card__title">${esc(h.title)}</h3>
      <p class="hist-card__text">${esc(h.text)}</p>
    </article>
  `).join("");

  document.getElementById("traditions-grid").innerHTML = D.traditions.map((t) => `
    <article class="trad-card reveal">
      <p class="trad-card__index">${esc(t.idx)}</p>
      <h3 class="trad-card__title">${esc(t.title)}</h3>
      <p class="trad-card__origin">${esc(t.origin)}</p>
      <p class="trad-card__desc">${esc(t.desc)}</p>
    </article>
  `).join("");

  document.getElementById("art-grid").innerHTML = D.artWorks.map((w) => `
    <figure class="plate${w.tall ? " plate--tall" : ""} reveal" data-lightbox="${esc(w.image)}" data-title="${esc(w.title)}" data-meta="${esc(w.artist)} · ${esc(w.movement)} · ${esc(w.credit)}">
      <div class="plate__frame"><img src="${esc(w.image)}" alt="${esc(w.title)} — ${esc(w.artist)}" loading="lazy" /></div>
      <figcaption class="plate__caption">
        <span class="plate__title">${esc(w.title)}</span>
        <span class="plate__meta">${esc(w.movement)}</span>
      </figcaption>
    </figure>
  `).join("");

  document.getElementById("music-list").innerHTML = D.musicItems.map((m) => `
    <div class="music-item reveal">
      <div class="music-item__head">
        <h3 class="music-item__name">${esc(m.name)}</h3>
        <span class="music-item__dates">${esc(m.dates)}</span>
      </div>
      <p class="music-item__role">${esc(m.role)}</p>
      <p class="music-item__desc">${esc(m.desc)}</p>
    </div>
  `).join("");

  /* ------------------------------------------------------------------------
     5. Keyboard-Accessible Lightbox Viewer
     ------------------------------------------------------------------------ */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbMeta = document.getElementById("lb-meta");
  let lbItems = [];
  let lbIndex = 0;

  function showLightboxItem(idx) {
    if (!lbItems.length) return;
    lbIndex = (idx + lbItems.length) % lbItems.length;
    const el = lbItems[lbIndex];
    lbImg.src = el.dataset.lightbox;
    lbImg.alt = el.dataset.title || "";
    lbTitle.textContent = el.dataset.title || "";
    lbMeta.textContent = el.dataset.meta || "";
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const plate = e.target.closest("[data-lightbox]");
    if (!plate) return;
    lbItems = Array.from(document.querySelectorAll("[data-lightbox]"));
    lbIndex = lbItems.indexOf(plate);
    showLightboxItem(lbIndex);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => showLightboxItem(lbIndex - 1));
  document.getElementById("lb-next").addEventListener("click", () => showLightboxItem(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb.classList.contains("is-open")) closeLightbox();
      else if (modal.classList.contains("is-open")) closeModal();
    } else if (lb.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") showLightboxItem(lbIndex - 1);
      if (e.key === "ArrowRight") showLightboxItem(lbIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     6. Header Scroll State, Progress Rail, Scroll Spy & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const railBar = document.getElementById("progress-bar");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    railBar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
    let activeId = sections[0]?.id;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 140) activeId = s.id;
    }
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${activeId}`));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  toggle.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  /* ------------------------------------------------------------------------
     7. Editorial Scroll Reveal (progressive enhancement)
     ------------------------------------------------------------------------ */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -60px 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
})();
