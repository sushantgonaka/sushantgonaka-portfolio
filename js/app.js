import { PORTFOLIO_CONFIG } from "../data/portfolio-config.js";

const state = {
  activeCategory: "featured",
  activeSegmentId: PORTFOLIO_CONFIG.timelineSegments[0].id,
  heroSlideIndex: 0
};

/**
 * Converts YouTube, YouTube Shorts, Vimeo, or Instagram Reel/Post links into embeddable URLs.
 * Returns null for direct MP4/WebM files or empty strings.
 */
function getEmbedUrl(url) {
  if (!url) return null;

  const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytWatch) {
    return `https://www.youtube.com/embed/${ytWatch[1]}?autoplay=1&rel=0`;
  }

  const ytShorts = url.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{6,})/);
  if (ytShorts) {
    return `https://www.youtube.com/embed/${ytShorts[1]}?autoplay=1&rel=0`;
  }

  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) {
    return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  }

  const igReel = url.match(/instagram\.com\/(?:[^/]+\/)?(reel|p)\/([A-Za-z0-9_-]+)/);
  if (igReel) {
    return `https://www.instagram.com/${igReel[1]}/${igReel[2]}/embed/`;
  }

  return null;
}

function hydrateProfile() {
  const { editor, metrics, editingFocus, toolkit, workflowSpecs, experience } = PORTFOLIO_CONFIG;

  document.title = `${editor.name} | ${editor.role}`;
  const brandAvatar = document.getElementById("brand-avatar");
  if (brandAvatar && editor.avatar) {
    brandAvatar.src = editor.avatar;
  }
  document.getElementById("brand-name").textContent = editor.name;
  document.getElementById("availability-pill").textContent = editor.availability;
  document.getElementById("hero-role").textContent = editor.role;
  document.getElementById("hero-location").textContent = editor.location;
  document.getElementById("hero-headline").textContent = editor.headline;
  document.getElementById("hero-subheadline").textContent = editor.subheadline;
  document.getElementById("mailto-btn").href = `mailto:${editor.email}`;
  const resumeHref = editor.resumeUrl || "./resume.html";
  const heroResumeLink = document.getElementById("resume-link");
  const contactResumeLink = document.getElementById("contact-resume-btn");
  if (heroResumeLink) heroResumeLink.href = resumeHref;
  if (contactResumeLink) contactResumeLink.href = resumeHref;
  document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${editor.name} | Video Editor & Content Shooter`;

  const metricsGrid = document.getElementById("metrics-grid");
  metricsGrid.innerHTML = metrics
    .map(
      (item) => `
      <div class="metric-card">
        <span class="metric-val">${item.value}</span>
        <span class="metric-label">${item.label}</span>
      </div>
    `
    )
    .join("");

  const focusChips = document.getElementById("focus-chips");
  if (focusChips && editingFocus) {
    focusChips.innerHTML = editingFocus.map((tag) => `<span class="chip">${tag}</span>`).join("");
  }

  const toolsGrid = document.getElementById("tools-grid");
  const toolBadges = ["Ae", "REC", "FX", "9:16"];
  toolsGrid.innerHTML = toolkit
    .map(
      (tool, idx) => `
      <div class="tool-item">
        <span class="tool-icon" aria-hidden="true">${toolBadges[idx] || "ED"}</span>
        <div>
          <strong>${tool.name}</strong>
          <span>${tool.tag}</span>
        </div>
      </div>
    `
    )
    .join("");

  const specsList = document.getElementById("specs-list");
  specsList.innerHTML = workflowSpecs
    .map(
      (spec) => `
      <div class="spec-row">
        <dt>${spec.label}</dt>
        <dd>${spec.value}</dd>
      </div>
    `
    )
    .join("");

  const expList = document.getElementById("experience-list");
  expList.innerHTML = experience
    .map(
      (exp) => `
      <article class="exp-item">
        <span class="exp-period">${exp.period}</span>
        <h4>${exp.role}</h4>
        <div class="exp-company">${exp.company}</div>
        <p>${exp.summary}</p>
      </article>
    `
    )
    .join("");

  const socialRow = document.getElementById("social-row");
  socialRow.innerHTML = editor.socials
    .map(
      (s) => `<a class="social-link" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`
    )
    .join("");
}

function initHeroShowreel() {
  const slides = PORTFOLIO_CONFIG.featuredShowreel.slides || [];
  const photoEl = document.getElementById("hero-reel-photo");
  const captionEl = document.getElementById("hero-photo-caption");
  const counterEl = document.getElementById("hero-slide-counter");
  const prevBtn = document.getElementById("hero-prev-btn");
  const nextBtn = document.getElementById("hero-next-btn");

  function renderSlide() {
    if (!slides.length) return;
    const slide = slides[state.heroSlideIndex];
    photoEl.src = slide.image;
    photoEl.alt = slide.label;
    captionEl.textContent = slide.label;
    counterEl.textContent = `WORK ${String(state.heroSlideIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  }

  prevBtn.addEventListener("click", () => {
    state.heroSlideIndex = (state.heroSlideIndex - 1 + slides.length) % slides.length;
    renderSlide();
  });

  nextBtn.addEventListener("click", () => {
    state.heroSlideIndex = (state.heroSlideIndex + 1) % slides.length;
    renderSlide();
  });

  const openActiveSlideModal = () => {
    const slide = slides[state.heroSlideIndex];
    if (slide?.scrollTo) {
      const targetEl = document.querySelector(slide.scrollTo);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    const targetReel =
      PORTFOLIO_CONFIG.reels.find((r) => r.id === slide?.reelId) || PORTFOLIO_CONFIG.reels[0];
    if (targetReel) {
      openReelModal(targetReel);
    }
  };

  document.getElementById("watch-showreel-btn").addEventListener("click", openActiveSlideModal);
  document.getElementById("hero-expand-btn").addEventListener("click", openActiveSlideModal);
  document.getElementById("hero-media-slot").addEventListener("click", openActiveSlideModal);

  renderSlide();
}

function renderFilters() {
  const bar = document.getElementById("category-filters");
  bar.innerHTML = PORTFOLIO_CONFIG.categories
    .map(
      (cat) => `
      <button
        type="button"
        class="filter-pill ${cat.id === state.activeCategory ? "is-active" : ""}"
        data-category="${cat.id}"
        role="tab"
        aria-selected="${cat.id === state.activeCategory}"
      >
        ${cat.label}
      </button>
    `
    )
    .join("");

  bar.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.category;
      renderFilters();
      renderReelsGrid();
    });
  });
}

function renderReelsGrid() {
  const grid = document.getElementById("reels-grid");
  let filtered;
  if (state.activeCategory === "all") {
    filtered = PORTFOLIO_CONFIG.reels;
  } else if (state.activeCategory === "featured") {
    filtered = PORTFOLIO_CONFIG.reels.filter((r) => r.featured);
  } else if (state.activeCategory === "shoot") {
    filtered = PORTFOLIO_CONFIG.reels.filter(
      (r) => r.category === "shoot" || r.roles.includes("On-Set Shooting")
    );
  } else {
    filtered = PORTFOLIO_CONFIG.reels.filter((r) => r.category === state.activeCategory);
  }

  grid.innerHTML = filtered
    .map(
      (reel) => `
      <article class="reel-card">
        <div class="reel-thumb-wrap" data-reel-id="${reel.id}" tabindex="0" role="button" aria-label="Play ${reel.title}">
          ${
            reel.isChannel
              ? `<div class="channel-showcase">
                  <img class="channel-avatar" src="${reel.thumbnail}" alt="${reel.title}" loading="lazy" />
                  <span class="channel-handle">@sakemuraa</span>
                  <span class="channel-sub">ANIME EDITS // AFTER EFFECTS</span>
                </div>`
              : `<img
                  class="reel-thumb-img"
                  src="${reel.thumbnail}"
                  alt="${reel.title} (${reel.client})"
                  loading="lazy"
                />`
          }
          <div class="reel-thumb-overlay">
            <div class="reel-top-tags">
              <span class="badge-pill badge-metric">${reel.metricBadge}</span>
            </div>

            <div class="reel-play-center" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="reel-body">
          <span class="reel-cat">${reel.categoryLabel}</span>
          <h3 class="reel-title">${reel.title}</h3>
          <p class="reel-client">${reel.client}</p>
          <div class="chip-row">
            ${reel.tools.map((t) => `<span class="chip">${t}</span>`).join("")}
          </div>
          ${
            reel.externalUrl
              ? `<div class="reel-card-footer">
                  <a class="reel-ext-link" href="${reel.externalUrl}" target="_blank" rel="noopener noreferrer">Open IG ↗</a>
                </div>`
              : ""
          }
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".reel-thumb-wrap").forEach((wrap, idx) => {
    const reel = filtered[idx];
    wrap.addEventListener("click", () => openReelModal(reel));
    wrap.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openReelModal(reel);
      }
    });
  });
}

let lastFocusedBeforeModal = null;

function openReelModal(reel) {
  lastFocusedBeforeModal = document.activeElement;
  const backdrop = document.getElementById("reel-modal");
  const mediaContainer = document.getElementById("modal-media-container");

  const embedUrl = getEmbedUrl(reel.videoUrl);
  if (embedUrl) {
    mediaContainer.innerHTML = `<iframe src="${embedUrl}" title="${reel.title}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  } else if (reel.videoUrl) {
    mediaContainer.innerHTML = `<video src="${reel.videoUrl}" controls autoplay playsinline></video>`;
  } else if (reel.isChannel && reel.thumbnail) {
    mediaContainer.innerHTML = `
      <div class="channel-showcase">
        <img class="channel-avatar" src="${reel.thumbnail}" alt="${reel.title}" />
        <span class="channel-handle">@sakemuraa</span>
        <span class="channel-sub">ANIME EDITS // AFTER EFFECTS</span>
      </div>
    `;
  } else if (reel.thumbnail) {
    mediaContainer.innerHTML = `<img src="${reel.thumbnail}" alt="${reel.title}" />`;
  } else {
    mediaContainer.innerHTML = "";
  }

  const extBtn = document.getElementById("modal-external-link");
  const extHref = reel.externalUrl || (reel.videoUrl && reel.videoUrl.startsWith("http") ? reel.videoUrl : "");
  if (extBtn) {
    if (extHref) {
      extBtn.href = extHref;
      extBtn.textContent = extHref.includes("sakemuraa")
        ? "Visit @sakemuraa on Instagram ↗"
        : "Open Original Reel on Instagram ↗";
      extBtn.hidden = false;
    } else {
      extBtn.hidden = true;
    }
  }

  document.getElementById("modal-badges").innerHTML = `
    <span class="badge-pill">${reel.categoryLabel}</span>
    <span class="badge-pill badge-metric">${reel.metricBadge}</span>
  `;
  document.getElementById("modal-title").textContent = reel.title;
  document.getElementById("modal-client").textContent = reel.client;
  document.getElementById("modal-hook-note").textContent = reel.hookNote;
  document.getElementById("modal-pacing-note").textContent = reel.pacingNote;
  document.getElementById("modal-result").textContent = reel.result;
  document.getElementById("modal-roles").innerHTML = reel.roles.map((r) => `<span class="chip">${r}</span>`).join("");
  document.getElementById("modal-tools").innerHTML = reel.tools.map((t) => `<span class="chip">${t}</span>`).join("");

  backdrop.hidden = false;
  backdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeReelModal() {
  const backdrop = document.getElementById("reel-modal");
  const mediaContainer = document.getElementById("modal-media-container");
  mediaContainer.innerHTML = "";
  backdrop.hidden = true;
  backdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
  }
}

function initModal() {
  const backdrop = document.getElementById("reel-modal");
  document.getElementById("modal-close-btn").addEventListener("click", closeReelModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) {
      closeReelModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) {
      closeReelModal();
    }
  });
}

function renderTimelineInspector() {
  const segments = PORTFOLIO_CONFIG.timelineSegments;
  const active = segments.find((s) => s.id === state.activeSegmentId) || segments[0];

  const bar = document.getElementById("timeline-segments-bar");
  bar.innerHTML = segments
    .map(
      (seg) => `
      <button
        type="button"
        class="ruler-btn ${seg.id === active.id ? "is-active" : ""}"
        data-seg-id="${seg.id}"
        role="tab"
        aria-selected="${seg.id === active.id}"
      >
        <strong>${seg.range}</strong>
        <span>${seg.title}</span>
      </button>
    `
    )
    .join("");

  bar.querySelectorAll(".ruler-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSegmentId = btn.dataset.segId;
      renderTimelineInspector();
    });
  });

  document.querySelectorAll("#nle-tracks .track-row").forEach((row) => {
    const isActive = active.activeTracks.includes(row.dataset.track);
    row.classList.toggle("is-highlighted", isActive);
    row.classList.toggle("is-dimmed", !isActive);
  });

  document.getElementById("segment-detail").innerHTML = `
    <div class="segment-detail-head">
      <h3>${active.range} · ${active.title}</h3>
      <span class="badge-pill badge-metric">${active.retention}</span>
    </div>
    <p>${active.description}</p>
    <div class="chip-row">
      ${active.techniques.map((t) => `<span class="chip">${t}</span>`).join("")}
    </div>
  `;
}

function initCompareSlider() {
  const range = document.getElementById("compare-range");
  const beforeLayer = document.getElementById("compare-before-layer");
  const divider = document.getElementById("compare-divider");
  const percentLabel = document.getElementById("compare-percent");

  const update = (val) => {
    const rightInset = 100 - Number(val);
    beforeLayer.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    divider.style.left = `${val}%`;
    percentLabel.textContent = `${val}%`;
  };

  range.addEventListener("input", (e) => update(e.target.value));
  update(range.value);
}

function initContactActions() {
  const email = PORTFOLIO_CONFIG.editor.email;
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const senderEmail = document.getElementById("sender-email").value.trim();
    const projectType = document.getElementById("project-type").value;
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !senderEmail || !senderEmail.includes("@") || !message) {
      feedback.classList.add("is-error");
      feedback.textContent = "Please enter your name, a valid email, and a quick note about the role.";
      return;
    }

    feedback.classList.remove("is-error");
    feedback.textContent = "Sending inquiry...";
    submitBtn.disabled = true;

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          project_type: projectType,
          message,
          _subject: `[Portfolio Inquiry] ${projectType} (${name})`
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      feedback.textContent = `Inquiry sent to ${email}! Thank you, ${name}.`;
      form.reset();
    } catch {
      const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} (${name})`);
      const body = encodeURIComponent(`From: ${name} (${senderEmail})\nNeed: ${projectType}\n\n${message}`);
      const mailtoUrl = `mailto:${email}?subject=${subject}&body=${body}`;
      feedback.innerHTML = `Could not submit automatically. <a href="${mailtoUrl}" style="text-decoration:underline;color:inherit;">Click to open your mail app</a> or email <strong>${email}</strong> directly.`;
      window.location.href = mailtoUrl;
      form.reset();
    } finally {
      submitBtn.disabled = false;
    }
  });
}

hydrateProfile();
initHeroShowreel();
renderFilters();
renderReelsGrid();
initModal();
renderTimelineInspector();
initCompareSlider();
initContactActions();
