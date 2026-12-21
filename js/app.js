/**
 * ============================================================================
 * PORTFOLIO APPLICATION — K. ANITHRA VAISHNAVI
 * ============================================================================
 * Zero-dependency ES6+ application driving:
 * - Dynamic rendering from `data/portfolio-config.js` + optional local edits
 * - Honest GitHub URL & live REST API repository integration
 * - Interactive Skill Growth Editor & Profile/Education Editor (localStorage)
 * - JSON Config Export so local edits can be saved permanently
 * - Accessible modals, mobile drawer, scrollspy navigation, and contact form
 */

(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  const STORAGE_KEY_SKILLS = "av_portfolio_skills_v1";
  const STORAGE_KEY_PROFILE_EXT = "av_portfolio_profile_ext_v1";

  const baseConfig = window.PORTFOLIO_CONFIG;
  if (!baseConfig) {
    console.error("PORTFOLIO_CONFIG not found. Check data/portfolio-config.js.");
    return;
  }

  // Deep clone utility so edits never mutate defaults in memory.
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // Strict HTML escaping to keep dynamic/API/user strings completely safe.
  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Safe URL validation: only allow http(s) or mailto links.
  function safeUrl(url) {
    const trimmed = String(url || "").trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
      return "";
    } catch {
      return "";
    }
  }

  function safeEmail(email) {
    const trimmed = String(email || "").trim();
    if (!trimmed) return "";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) ? trimmed : "";
  }

  // Inline SVG icons for Interests (minimalist line geometry, no cartoon art)
  const ICONS = {
    spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" stroke-linejoin="round"/></svg>`,
    nodes: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 10.9l7.4-3.8M8.3 13.1l7.4 3.8"/></svg>`,
    window: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 6.5h.01M11 6.5h.01" stroke-linecap="round"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l9 5-9 5-9-5 9-5z" stroke-linejoin="round"/><path d="M3 13l9 5 9-5M3 17l9 5 9-5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    bars: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 19V11M12 19V5M19 19v-8M3 19h18" stroke-linecap="round"/></svg>`,
    link: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="9" r="4"/><circle cx="15" cy="15" r="4"/></svg>`,
    compass: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1z" stroke-linejoin="round"/></svg>`,
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" stroke-linecap="round"/></svg>`,
    orbit: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-25 12 12)"/></svg>`,
    arrow: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 17L19 5M11 5h8v8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  const GITHUB_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`;

  // Application State
  const state = {
    skills: loadSkillsState(),
    ext: loadProfileExtState(),
    activeProjectFilter: "all",
    lastFocusedElement: null
  };

  function loadSkillsState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_SKILLS) || "null");
      if (Array.isArray(saved) && saved.length > 0) return { data: saved, isCustom: true };
    } catch {
      // Ignore invalid localStorage payload.
    }
    return { data: clone(baseConfig.skills), isCustom: false };
  }

  function loadProfileExtState() {
    const defaults = {
      githubUrl: baseConfig.github.profileUrl || "",
      email: baseConfig.contact.email || "",
      linkedinUrl: baseConfig.contact.linkedinUrl || "",
      institution: (baseConfig.education.entries[0] && baseConfig.education.entries[0].institution) || "",
      eduRecords: baseConfig.education.editableRecords.reduce((acc, rec) => {
        acc[rec.id] = Array.isArray(rec.items) ? rec.items.slice() : [];
        return acc;
      }, {})
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_PROFILE_EXT) || "null");
      if (saved && typeof saved === "object") {
        return {
          githubUrl: typeof saved.githubUrl === "string" ? saved.githubUrl : defaults.githubUrl,
          email: typeof saved.email === "string" ? saved.email : defaults.email,
          linkedinUrl: typeof saved.linkedinUrl === "string" ? saved.linkedinUrl : defaults.linkedinUrl,
          institution: typeof saved.institution === "string" ? saved.institution : defaults.institution,
          eduRecords:
            saved.eduRecords && typeof saved.eduRecords === "object"
              ? { ...defaults.eduRecords, ...saved.eduRecords }
              : defaults.eduRecords
        };
      }
    } catch {
      // Ignore.
    }
    return defaults;
  }

  function getActiveGithubUrl() {
    return safeUrl(state.ext.githubUrl || baseConfig.github.profileUrl);
  }

  function getActiveEmail() {
    return safeEmail(state.ext.email || baseConfig.contact.email);
  }

  function getActiveLinkedinUrl() {
    return safeUrl(state.ext.linkedinUrl || baseConfig.contact.linkedinUrl);
  }

  function getStageMeta(stageKey) {
    return (
      baseConfig.skillStageScale.find((s) => s.key === stageKey) ||
      baseConfig.skillStageScale[0]
    );
  }

  // Toast notifications
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3400);
  }

  // Render GitHub action buttons honestly (never fake active href="#")
  function renderGithubAction(variant) {
    const url = getActiveGithubUrl();
    const username = baseConfig.github.username;

    if (url) {
      const cls =
        variant === "nav"
          ? "btn btn--ghost-dark btn--sm"
          : variant === "drawer"
          ? "btn btn--primary btn--sm"
          : "btn btn--ghost-dark";
      const label = variant === "nav" ? "GitHub" : `GitHub (@${username})`;
      return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${GITHUB_ICON}<span>${esc(label)}</span></a>`;
    }

    const pendingCls =
      variant === "nav"
        ? "btn btn--pending btn--sm"
        : variant === "drawer"
        ? "btn btn--pending btn--sm"
        : "btn btn--pending";
    const pendingLabel =
      variant === "nav" ? "GitHub Pending" : `GitHub URL Pending`;
    return `<button type="button" class="${pendingCls}" data-open-profile-editor title="GitHub profile URL not yet provided for @${esc(username)}">${GITHUB_ICON}<span>${esc(pendingLabel)}</span></button>`;
  }

  function renderAllGithubSlots() {
    const navSlot = document.getElementById("navGithubSlot");
    const drawerSlot = document.getElementById("drawerGithubSlot");
    const heroSlot = document.getElementById("heroGithubSlot");
    const projectsSlot = document.getElementById("projectsGithubSlot");
    const handleEl = document.getElementById("heroGithubHandle");

    if (navSlot) navSlot.innerHTML = renderGithubAction("nav");
    if (drawerSlot) drawerSlot.innerHTML = renderGithubAction("drawer");
    if (heroSlot) heroSlot.innerHTML = renderGithubAction("hero");
    if (projectsSlot) projectsSlot.innerHTML = renderGithubAction("projects");
    if (handleEl) handleEl.textContent = baseConfig.github.username;

    // Bind pending buttons inside freshly rendered slots
    document.querySelectorAll("[data-open-profile-editor]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawer();
        openProfileEditor();
      });
    });
  }

  // --- Render About & Objective ---
  function renderAbout() {
    const pWrap = document.getElementById("aboutParagraphs");
    const hWrap = document.getElementById("aboutHighlights");
    const oWrap = document.getElementById("objectiveBody");
    const prWrap = document.getElementById("principlesGrid");

    if (pWrap) {
      pWrap.innerHTML = baseConfig.about.paragraphs
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
    }
    if (hWrap) {
      hWrap.innerHTML = baseConfig.about.highlights
        .map(
          (item) => `<div><dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd></div>`
        )
        .join("");
    }
    if (oWrap) {
      oWrap.innerHTML = baseConfig.profile.objective
        .map((p) => `<p>${esc(p)}</p>`)
        .join("");
    }
    if (prWrap) {
      prWrap.innerHTML = baseConfig.about.principles
        .map(
          (item) => `
          <article class="principle-card">
            <div class="principle-card__idx">${esc(item.index)}</div>
            <h3 class="principle-card__title">${esc(item.title)}</h3>
            <p class="principle-card__text">${esc(item.text)}</p>
          </article>`
        )
        .join("");
    }
  }

  // --- Render Skills Dashboard ---
  function renderStageLegend() {
    const wrap = document.getElementById("stageLegend");
    if (!wrap) return;
    wrap.innerHTML = baseConfig.skillStageScale
      .map(
        (stage) =>
          `<span class="stage-chip stage-chip--${esc(stage.tone)}">${esc(stage.rank)} · ${esc(stage.label)}</span>`
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    const badge = document.getElementById("skillsCustomBadge");
    if (!grid) return;

    if (badge) badge.hidden = !state.skills.isCustom;

    const totalSteps = baseConfig.skillStageScale.length;
    grid.innerHTML = state.skills.data
      .map(
        (group) => `
        <article class="skill-group reveal is-visible">
          <div class="skill-group__head">
            <h3 class="skill-group__title">${esc(group.category)}</h3>
            <p class="skill-group__sub">${esc(group.subtitle)}</p>
          </div>
          <div class="skill-list">
            ${group.items
              .map((item) => {
                const stage = getStageMeta(item.stage);
                const pips = Array.from({ length: totalSteps }, (_, idx) =>
                  `<span class="skill-meter__pip ${idx < stage.rank ? "is-filled" : ""}" aria-hidden="true"></span>`
                ).join("");
                return `
                  <div class="skill-item">
                    <div class="skill-item__top">
                      <span class="skill-item__name">${esc(item.name)}</span>
                      <span class="stage-chip stage-chip--${esc(stage.tone)}">${esc(stage.label)}</span>
                    </div>
                    <div class="skill-meter" role="img" aria-label="${esc(item.name)} stage: ${esc(stage.label)} (${stage.rank} of ${totalSteps})">
                      ${pips}
                    </div>
                    <p class="skill-item__status">${esc(item.statusText || stage.label)}</p>
                    <p class="skill-item__note">${esc(item.note)}</p>
                  </div>`;
              })
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  // --- Render 10 Interactive Interest Cards ---
  function renderInterests() {
    const grid = document.getElementById("interestsGrid");
    if (!grid) return;

    grid.innerHTML = baseConfig.interests
      .map(
        (item, idx) => `
        <button
          type="button"
          class="interest-card reveal"
          data-delay="${(idx % 4) + 1}"
          data-interest-id="${esc(item.id)}"
        >
          <div class="interest-card__top">
            <span class="interest-card__icon" aria-hidden="true">${ICONS[item.icon] || ICONS.spark}</span>
            <span class="interest-card__idx">${esc(item.index)}</span>
          </div>
          <span class="interest-card__domain">${esc(item.domain)}</span>
          <h3 class="interest-card__title">${esc(item.title)}</h3>
          <p class="interest-card__summary">${esc(item.summary)}</p>
          <span class="interest-card__cta">Explore focus &rarr;</span>
        </button>`
      )
      .join("");

    grid.querySelectorAll("[data-interest-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const found = baseConfig.interests.find((i) => i.id === card.dataset.interestId);
        if (found) openInterestModal(found);
      });
    });
  }

  // --- Render Projects & Tracks ---
  function renderProjectFilters() {
    const bar = document.getElementById("projectFilters");
    if (!bar) return;

    bar.innerHTML = baseConfig.projectCategories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat.id === state.activeProjectFilter}"
          class="filter-tab ${cat.id === state.activeProjectFilter ? "is-active" : ""}"
          data-filter="${esc(cat.id)}"
        >${esc(cat.label)}</button>`
      )
      .join("");

    bar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeProjectFilter = btn.dataset.filter;
        renderProjectFilters();
        renderProjectsShowcase();
        renderProjectTracks();
      });
    });
  }

  function renderProjectsShowcase() {
    const wrap = document.getElementById("projectsShowcase");
    if (!wrap) return;

    const filter = state.activeProjectFilter;
    const allProjects = Array.isArray(baseConfig.projects) ? baseConfig.projects : [];
    const matching =
      filter === "all"
        ? allProjects
        : allProjects.filter((p) => p.category === filter);

    if (matching.length === 0) {
      const activeCat = baseConfig.projectCategories.find((c) => c.id === filter);
      const trackNote =
        filter === "all"
          ? "Currently sharpening fundamentals across Python, C++, HTML, CSS, JavaScript, and Git/GitHub — preparing the first wave of documented builds."
          : `No completed projects are published in the ${activeCat ? activeCat.label : "selected"} track yet. New builds will be added honestly as they are completed and tested.`;

      wrap.innerHTML = `
        <article class="building-card">
          <div class="building-card__kicker">
            <span class="pulse-dot" aria-hidden="true"></span>
            <span>Currently Building Something New</span>
          </div>
          <h3 class="building-card__title">
            ${filter === "all" ? "Thoughtful projects are in progress — none fabricated." : `${esc(activeCat ? activeCat.label : "Track")} — In Preparation`}
          </h3>
          <p class="building-card__desc">${esc(trackNote)}</p>
          <div class="building-card__meta">
            <span class="tag-dark">Web Development</span>
            <span class="tag-dark">Python Scripts</span>
            <span class="tag-dark">C++ Fundamentals</span>
            <span class="tag-dark">Personal Experiments</span>
            <span class="tag-dark">Future AI / ML</span>
          </div>
        </article>`;
      return;
    }

    wrap.innerHTML = `<div class="projects-grid">${matching
      .map((proj) => {
        const gh = safeUrl(proj.githubUrl);
        const live = safeUrl(proj.liveUrl);
        const techs = Array.isArray(proj.technologies) ? proj.technologies : [];
        return `
          <article class="project-card">
            <div class="project-card__media">
              ${
                proj.image
                  ? `<img src="${esc(proj.image)}" alt="${esc(proj.title)} preview" loading="lazy" />`
                  : `<span class="mono-label mono-label--light">${esc(proj.category || "Project")}</span>`
              }
            </div>
            <div class="project-card__body">
              <h3 class="project-card__title">${esc(proj.title)}</h3>
              <p class="project-card__desc">${esc(proj.description)}</p>
              <div class="building-card__meta">
                ${techs.map((t) => `<span class="tag-dark">${esc(t)}</span>`).join("")}
              </div>
              <div class="project-card__links">
                ${
                  gh
                    ? `<a class="btn btn--ghost-dark btn--sm" href="${esc(gh)}" target="_blank" rel="noopener noreferrer">${GITHUB_ICON}<span>Repository</span></a>`
                    : `<span class="btn btn--pending btn--sm">Repo Pending</span>`
                }
                ${
                  live
                    ? `<a class="btn btn--primary btn--sm" href="${esc(live)}" target="_blank" rel="noopener noreferrer"><span>Live Demo</span></a>`
                    : ""
                }
              </div>
            </div>
          </article>`;
      })
      .join("")}</div>`;
  }

  function renderProjectTracks() {
    const grid = document.getElementById("projectTracksGrid");
    if (!grid) return;

    const filter = state.activeProjectFilter;
    grid.innerHTML = baseConfig.projectTracks
      .map((track) => {
        const highlighted = filter === track.category;
        return `
          <article class="track-card ${highlighted ? "is-highlighted" : ""}">
            <div class="track-card__top">
              <span class="track-card__code">${esc(track.code)}</span>
              <span class="track-card__stage">${esc(track.stage)}</span>
            </div>
            <h4 class="track-card__title">${esc(track.title)}</h4>
            <p class="track-card__desc">${esc(track.description)}</p>
          </article>`;
      })
      .join("");
  }

  // --- GitHub Live API Rendering ---
  async function syncGitHub(force = false) {
    const reposEl = document.getElementById("githubRepos");
    const statsEl = document.getElementById("githubStats");
    const titleEl = document.getElementById("githubPanelTitle");
    const metaEl = document.getElementById("githubPanelMeta");
    const avatarWrap = document.getElementById("githubAvatarWrap");

    const username = baseConfig.github.username;
    const profileUrl = getActiveGithubUrl();
    if (titleEl) {
      titleEl.innerHTML = profileUrl
        ? `<a href="${esc(profileUrl)}" target="_blank" rel="noopener noreferrer">@${esc(username)}</a>`
        : `@${esc(username)}`;
    }

    if (!reposEl || !window.GitHubClient) return;

    if (!baseConfig.github.enableLiveApi) {
      reposEl.innerHTML = `<div class="gh-state"><p class="gh-state__title">Live GitHub sync is paused</p><p class="gh-state__desc">Enable <code>github.enableLiveApi</code> in <code>data/portfolio-config.js</code> to load public repositories automatically.</p></div>`;
      return;
    }

    reposEl.innerHTML = `<div class="gh-state"><p class="gh-state__title">Checking public GitHub repositories for @${esc(username)}&hellip;</p><p class="gh-state__desc">Only real data returned by the GitHub REST API is displayed.</p></div>`;
    if (statsEl) statsEl.hidden = true;

    const result = await window.GitHubClient.fetchPublicProfileAndRepos(
      username,
      baseConfig.github.maxReposToDisplay,
      { force }
    );

    if (result.user) {
      if (avatarWrap && safeUrl(result.user.avatarUrl)) {
        avatarWrap.innerHTML = `<img src="${esc(safeUrl(result.user.avatarUrl))}" alt="${esc(result.user.login)} GitHub avatar" loading="lazy" />`;
      }
      if (metaEl) {
        metaEl.textContent = result.user.bio
          ? result.user.bio
          : `Public profile fetched live from GitHub${result.fromCache ? " (cached)" : ""}.`;
      }
      if (statsEl) {
        statsEl.hidden = false;
        statsEl.innerHTML = `
          <div class="gh-stat"><span class="gh-stat__val">${esc(result.user.publicRepos)}</span><span class="gh-stat__lbl">Public Repositories</span></div>
          <div class="gh-stat"><span class="gh-stat__val">${esc(result.user.followers)}</span><span class="gh-stat__lbl">Followers</span></div>
          <div class="gh-stat"><span class="gh-stat__val">${esc(result.user.following)}</span><span class="gh-stat__lbl">Following</span></div>`;
      }
    }

    if (result.status === "ok" && result.repos.length > 0) {
      reposEl.innerHTML = `<div class="repo-grid">${result.repos
        .map((repo) => {
          const repoUrl = safeUrl(repo.htmlUrl);
          const color = window.GitHubClient.getLanguageColor(repo.language);
          const updated = window.GitHubClient.formatDate(repo.updatedAt);
          return `
            <a class="repo-card" href="${esc(repoUrl)}" target="_blank" rel="noopener noreferrer">
              <h4 class="repo-card__name">${esc(repo.name)}</h4>
              <p class="repo-card__desc">${esc(repo.description)}</p>
              <div class="repo-card__foot">
                <span>${
                  repo.language
                    ? `<span class="lang-dot" style="background:${esc(color)}"></span>${esc(repo.language)}`
                    : "Language unspecified"
                }</span>
                <span>${updated ? `Updated ${esc(updated)}` : ""}</span>
              </div>
            </a>`;
        })
        .join("")}</div>`;
      return;
    }

    if (result.status === "empty") {
      reposEl.innerHTML = `
        <div class="gh-state">
          <p class="gh-state__title">No public repositories published yet</p>
          <p class="gh-state__desc">As soon as public repositories are pushed under <strong>@${esc(username)}</strong>, they will appear here automatically with descriptions, languages, and links.</p>
        </div>`;
      return;
    }

    reposEl.innerHTML = `
      <div class="gh-state">
        <p class="gh-state__title">GitHub feed unavailable right now</p>
        <p class="gh-state__desc">${esc(result.message || "Public repository details could not be loaded.")}</p>
      </div>`;
  }

  // --- Render Education Timeline & Editable Fields ---
  function renderEducation() {
    const timeline = document.getElementById("educationTimeline");
    const recordsGrid = document.getElementById("educationRecordsGrid");

    if (timeline) {
      timeline.innerHTML = baseConfig.education.entries
        .map((entry, idx) => {
          const inst = idx === 0 ? state.ext.institution || entry.institution : entry.institution;
          return `
            <article class="edu-item">
              <p class="edu-item__period">${esc(entry.period)}</p>
              <h3 class="edu-item__degree">${esc(entry.degree)}</h3>
              <p class="edu-item__dept">${esc(entry.department)}</p>
              <div class="edu-item__meta">
                <span><strong>Location:</strong> ${esc(entry.location)}</span>
                ${
                  inst
                    ? `<span><strong>Institution:</strong> ${esc(inst)}</span>`
                    : `<span class="edu-item__institution-pending">Institution: Editable — ready to add</span>`
                }
              </div>
              <p class="edu-item__summary">${esc(entry.summary)}</p>
            </article>`;
        })
        .join("");
    }

    if (recordsGrid) {
      recordsGrid.innerHTML = baseConfig.education.editableRecords
        .map((rec) => {
          const items = (state.ext.eduRecords && state.ext.eduRecords[rec.id]) || [];
          const hasContent = items.length > 0;
          return `
            <article class="edu-record-card ${hasContent ? "has-content" : ""}">
              <div class="edu-record-card__head">
                <h4 class="edu-record-card__title">${esc(rec.title)}</h4>
                <span class="status-pill ${hasContent ? "status-pill--active" : "status-pill--soft"}">
                  ${hasContent ? `${items.length} added` : "Editable"}
                </span>
              </div>
              ${
                hasContent
                  ? `<ul class="edu-record-card__list">${items
                      .map((it) => `<li>${esc(it)}</li>`)
                      .join("")}</ul>`
                  : `<p class="edu-record-card__placeholder">${esc(rec.placeholder)}</p>`
              }
            </article>`;
        })
        .join("");
    }
  }

  // --- Render Vision ---
  function renderVision() {
    const stmt = document.getElementById("visionStatement");
    const grid = document.getElementById("visionGrid");

    if (stmt) stmt.textContent = `“${baseConfig.vision.statement}”`;
    if (grid) {
      grid.innerHTML = baseConfig.vision.aspirations
        .map(
          (goal, idx) => `
          <article class="vision-card reveal" data-delay="${(idx % 4) + 1}">
            <span class="vision-card__idx">${esc(goal.index)}</span>
            <h3 class="vision-card__title">${esc(goal.title)}</h3>
            <p class="vision-card__desc">${esc(goal.description)}</p>
          </article>`
        )
        .join("");
    }
  }

  // --- Render Beyond Technology ---
  function renderBeyondTech() {
    const grid = document.getElementById("beyondGrid");
    if (!grid) return;

    grid.innerHTML = baseConfig.beyondTech
      .map(
        (item, idx) => `
        <article class="beyond-card reveal" data-delay="${(idx % 4) + 1}">
          <span class="beyond-card__num" aria-hidden="true">${esc(item.index)}</span>
          <h3 class="beyond-card__title">${esc(item.title)}</h3>
          <p class="beyond-card__desc">${esc(item.description)}</p>
        </article>`
      )
      .join("");
  }

  // --- Render Contact Channels ---
  function renderContactChannels() {
    const wrap = document.getElementById("contactChannels");
    const submitLabel = document.getElementById("contactSubmitLabel");
    if (!wrap) return;

    const email = getActiveEmail();
    const ghUrl = getActiveGithubUrl();
    const liUrl = getActiveLinkedinUrl();

    if (submitLabel) {
      submitLabel.textContent = email ? "Open Email Draft" : "Prepare & Copy Message";
    }

    const rows = [
      {
        label: "Professional Email",
        value: email || "To be added",
        href: email ? `mailto:${email}` : "",
        external: false,
        actionLabel: "Email"
      },
      {
        label: "GitHub",
        value: `@${baseConfig.github.username}${ghUrl ? "" : " (URL pending)"}`,
        href: ghUrl,
        external: true,
        actionLabel: "Visit"
      },
      {
        label: "LinkedIn",
        value: liUrl ? liUrl.replace(/^https?:\/\/(www\.)?/, "") : "To be added",
        href: liUrl,
        external: true,
        actionLabel: "Visit"
      },
      {
        label: "Other Professional Profiles",
        value:
          Array.isArray(baseConfig.contact.otherProfiles) &&
          baseConfig.contact.otherProfiles.length > 0
            ? baseConfig.contact.otherProfiles.map((p) => p.label).join(", ")
            : "Ready to add as profiles launch",
        href:
          baseConfig.contact.otherProfiles &&
          baseConfig.contact.otherProfiles[0] &&
          safeUrl(baseConfig.contact.otherProfiles[0].url),
        external: true,
        actionLabel: "Open"
      }
    ];

    wrap.innerHTML = rows
      .map(
        (row) => `
        <div class="channel-item">
          <div class="channel-item__meta">
            <span class="channel-item__label">${esc(row.label)}</span>
            <span class="channel-item__value ${row.href ? "" : "channel-item__value--muted"}">${esc(row.value)}</span>
          </div>
          ${
            row.href
              ? `<a class="channel-item__link" href="${esc(row.href)}" ${
                  row.external ? 'target="_blank" rel="noopener noreferrer"' : ""
                }>${esc(row.actionLabel)}</a>`
              : `<span class="status-pill status-pill--pending">Pending</span>`
          }
        </div>`
      )
      .join("");
  }

  // --- Modal Helpers (Accessible focus management + Escape key) ---
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    state.lastFocusedElement = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = modal.querySelector("button[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal.is-open")) {
      document.body.classList.remove("modal-open");
    }
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function openInterestModal(item) {
    document.getElementById("interestModalDomain").textContent = item.domain;
    document.getElementById("interestModalIndex").textContent = item.index;
    document.getElementById("interestModalTitle").textContent = item.title;
    document.getElementById("interestModalSummary").textContent = item.summary;
    document.getElementById("interestModalFocus").textContent = item.focusNote;
    openModal("interestModal");
  }

  // --- Skill Growth Editor ---
  function openSkillEditor() {
    const body = document.getElementById("skillEditorBody");
    if (!body) return;

    body.innerHTML = state.skills.data
      .map(
        (group, gIdx) => `
        <div class="skill-editor-cat">
          <h4 class="skill-editor-cat__title">${esc(group.category)}</h4>
          <div class="skill-editor-rows">
            ${group.items
              .map(
                (item, iIdx) => `
                <div class="skill-editor-row">
                  <label for="skill_stage_${gIdx}_${iIdx}">${esc(item.name)}</label>
                  <select id="skill_stage_${gIdx}_${iIdx}" data-g="${gIdx}" data-i="${iIdx}" data-field="stage">
                    ${baseConfig.skillStageScale
                      .map(
                        (s) =>
                          `<option value="${esc(s.key)}" ${
                            s.key === item.stage ? "selected" : ""
                          }>${s.rank} — ${esc(s.label)}</option>`
                      )
                      .join("")}
                  </select>
                  <input
                    type="text"
                    value="${esc(item.statusText || "")}"
                    placeholder="Short honest description (e.g., Basic knowledge — building projects)"
                    aria-label="Status note for ${esc(item.name)}"
                    data-g="${gIdx}"
                    data-i="${iIdx}"
                    data-field="statusText"
                  />
                </div>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");

    openModal("skillEditorModal");
  }

  function saveSkillEditor() {
    const updated = clone(state.skills.data);
    document.querySelectorAll("#skillEditorBody [data-g]").forEach((el) => {
      const g = Number(el.dataset.g);
      const i = Number(el.dataset.i);
      const field = el.dataset.field;
      if (updated[g] && updated[g].items[i]) {
        updated[g].items[i][field] = el.value.trim();
        if (field === "stage" && !updated[g].items[i].statusText) {
          updated[g].items[i].statusText = getStageMeta(el.value).label;
        }
      }
    });

    state.skills = { data: updated, isCustom: true };
    try {
      localStorage.setItem(STORAGE_KEY_SKILLS, JSON.stringify(updated));
    } catch {
      // Ignore storage error.
    }
    renderSkills();
    closeModal("skillEditorModal");
    showToast("Skill levels updated locally. Use Export JSON to save permanently.");
  }

  function resetSkills() {
    state.skills = { data: clone(baseConfig.skills), isCustom: false };
    try {
      localStorage.removeItem(STORAGE_KEY_SKILLS);
    } catch {
      // Ignore.
    }
    renderSkills();
    closeModal("skillEditorModal");
    showToast("Skills reset to default configuration.");
  }

  // --- Profile / Education / GitHub URL Editor ---
  function openProfileEditor() {
    document.getElementById("editGithubUrl").value = state.ext.githubUrl || baseConfig.github.profileUrl || "";
    document.getElementById("editEmail").value = state.ext.email || "";
    document.getElementById("editLinkedinUrl").value = state.ext.linkedinUrl || "";
    document.getElementById("editInstitution").value = state.ext.institution || "";

    const eduWrap = document.getElementById("editEduRecords");
    if (eduWrap) {
      eduWrap.innerHTML = baseConfig.education.editableRecords
        .map((rec) => {
          const items = (state.ext.eduRecords && state.ext.eduRecords[rec.id]) || [];
          return `
            <div class="field">
              <label for="edu_rec_${esc(rec.id)}">${esc(rec.title)} <span style="color:#6E7A91;font-weight:400">(one per line)</span></label>
              <textarea id="edu_rec_${esc(rec.id)}" rows="2" placeholder="${esc(rec.placeholder)}" data-edu-id="${esc(rec.id)}">${esc(items.join("\n"))}</textarea>
            </div>`;
        })
        .join("");
    }

    openModal("profileEditorModal");
  }

  function saveProfileEditor() {
    const ghVal = document.getElementById("editGithubUrl").value.trim();
    const emailVal = document.getElementById("editEmail").value.trim();
    const liVal = document.getElementById("editLinkedinUrl").value.trim();
    const instVal = document.getElementById("editInstitution").value.trim();

    if (ghVal && !safeUrl(ghVal)) {
      showToast("Please enter a valid GitHub URL starting with https://");
      return;
    }
    if (liVal && !safeUrl(liVal)) {
      showToast("Please enter a valid LinkedIn URL starting with https://");
      return;
    }
    if (emailVal && !safeEmail(emailVal)) {
      showToast("Please enter a valid email address or leave it blank.");
      return;
    }

    const eduRecords = {};
    document.querySelectorAll("#editEduRecords [data-edu-id]").forEach((ta) => {
      eduRecords[ta.dataset.eduId] = ta.value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
    });

    state.ext = {
      githubUrl: ghVal,
      email: emailVal,
      linkedinUrl: liVal,
      institution: instVal,
      eduRecords
    };

    try {
      localStorage.setItem(STORAGE_KEY_PROFILE_EXT, JSON.stringify(state.ext));
    } catch {
      // Ignore.
    }

    renderAllGithubSlots();
    renderEducation();
    renderContactChannels();
    closeModal("profileEditorModal");
    showToast("Profile details updated. Use Export JSON to update your config file.");
  }

  function resetProfileEditor() {
    try {
      localStorage.removeItem(STORAGE_KEY_PROFILE_EXT);
    } catch {
      // Ignore.
    }
    state.ext = loadProfileExtState();
    renderAllGithubSlots();
    renderEducation();
    renderContactChannels();
    closeModal("profileEditorModal");
    showToast("Education and contact details reset to defaults.");
  }

  // --- Export Current Config as JSON ---
  function exportPortfolioJson() {
    const exported = {
      exportedAt: new Date().toISOString(),
      fullName: baseConfig.profile.fullName,
      github: {
        username: baseConfig.github.username,
        profileUrl: state.ext.githubUrl || baseConfig.github.profileUrl
      },
      contact: {
        email: state.ext.email || baseConfig.contact.email,
        linkedinUrl: state.ext.linkedinUrl || baseConfig.contact.linkedinUrl
      },
      education: {
        institution: state.ext.institution,
        records: state.ext.eduRecords
      },
      skills: state.skills.data
    };

    const blob = new Blob([JSON.stringify(exported, null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "anithra-portfolio-updates.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded anithra-portfolio-updates.json");
  }

  // --- Contact Form Handling ---
  function buildMessageSummary(data) {
    return [
      `To: ${baseConfig.profile.fullName}`,
      `From: ${data.name} <${data.email}>`,
      `Subject: ${data.subject}`,
      "",
      data.message
    ].join("\n");
  }

  function validateContactForm() {
    const fields = {
      name: {
        el: document.getElementById("contactName"),
        err: document.getElementById("errorName"),
        check: (v) => (v.length >= 2 ? "" : "Please enter your name.")
      },
      email: {
        el: document.getElementById("contactEmail"),
        err: document.getElementById("errorEmail"),
        check: (v) => (safeEmail(v) ? "" : "Please enter a valid email address.")
      },
      subject: {
        el: document.getElementById("contactSubject"),
        err: document.getElementById("errorSubject"),
        check: (v) => (v.length >= 3 ? "" : "Please enter a short subject.")
      },
      message: {
        el: document.getElementById("contactMessage"),
        err: document.getElementById("errorMessage"),
        check: (v) => (v.length >= 10 ? "" : "Please include a brief message (at least 10 characters).")
      }
    };

    let valid = true;
    const data = {};
    Object.entries(fields).forEach(([key, cfg]) => {
      const val = cfg.el.value.trim();
      const msg = cfg.check(val);
      cfg.err.textContent = msg;
      cfg.el.classList.toggle("is-invalid", Boolean(msg));
      if (msg) valid = false;
      data[key] = val;
    });

    return { valid, data };
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }

  function setupContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    const copyBtn = document.getElementById("copyMessageBtn");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const { valid, data } = validateContactForm();
      if (!valid) {
        status.classList.remove("is-success");
        status.textContent = "Please review the highlighted fields above.";
        return;
      }

      const recipient = getActiveEmail();
      if (recipient) {
        const mailto =
          `mailto:${encodeURIComponent(recipient)}` +
          `?subject=${encodeURIComponent(data.subject)}` +
          `&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`;
        window.location.href = mailto;
        status.classList.add("is-success");
        status.textContent = "Your email client draft has been prepared with your message.";
        showToast("Opening your email client draft...");
      } else {
        try {
          await copyText(buildMessageSummary(data));
          status.classList.add("is-success");
          status.textContent =
            "Message validated and copied to your clipboard. No email address has been configured yet — add it via Update contact details to enable direct email drafts.";
          showToast("Message copied to clipboard.");
        } catch {
          status.classList.remove("is-success");
          status.textContent =
            "Message validated, but clipboard access was blocked. You can copy it manually from the fields above.";
        }
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const { valid, data } = validateContactForm();
        if (!valid) {
          showToast("Complete the form fields before copying.");
          return;
        }
        try {
          await copyText(buildMessageSummary(data));
          showToast("Formatted message copied to clipboard.");
        } catch {
          showToast("Unable to copy automatically in this browser.");
        }
      });
    }
  }

  // --- Mobile Drawer ---
  const drawer = document.getElementById("mobileDrawer");
  const menuToggle = document.getElementById("menuToggle");
  const drawerClose = document.getElementById("drawerClose");

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    if (!document.querySelector(".modal.is-open")) {
      document.body.classList.remove("modal-open");
    }
  }

  // --- Scroll Progress, Header Frost & Active Navigation Scrollspy ---
  function setupScrollBehaviors() {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgressBar");
    const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
    const sectionIds = navLinks.map((l) => l.dataset.nav);

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 24);

      if (progressBar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
        progressBar.style.width = `${pct}%`;
      }

      // Scrollspy
      let current = "home";
      const offset = y + 140;
      sectionIds.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec && sec.offsetTop <= offset) {
          current = id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.nav === current);
      });
      document.querySelectorAll("[data-mobile-nav]").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // --- IntersectionObserver Scroll Reveals ---
  function setupRevealAnimations() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // --- Wire Global Event Listeners ---
  function bindEvents() {
    if (menuToggle) menuToggle.addEventListener("click", openDrawer);
    if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
    document.querySelectorAll("[data-close-drawer]").forEach((el) =>
      el.addEventListener("click", closeDrawer)
    );
    document.querySelectorAll("[data-mobile-nav]").forEach((el) =>
      el.addEventListener("click", closeDrawer)
    );

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => closeModal(el.dataset.closeModal));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal.is-open").forEach((m) => closeModal(m.id));
        closeDrawer();
      }
      if (e.key === "Tab") {
        const openModalEl = document.querySelector(".modal.is-open");
        if (!openModalEl) return;
        const focusables = openModalEl.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1060) closeDrawer();
    });

    // Editors & actions
    const openSkillBtn = document.getElementById("openSkillEditorBtn");
    const saveSkillBtn = document.getElementById("saveSkillsBtn");
    const resetSkillBtn = document.getElementById("resetSkillsBtn");
    const exportSkillBtn = document.getElementById("exportSkillsJsonBtn");

    if (openSkillBtn) openSkillBtn.addEventListener("click", openSkillEditor);
    if (saveSkillBtn) saveSkillBtn.addEventListener("click", saveSkillEditor);
    if (resetSkillBtn) resetSkillBtn.addEventListener("click", resetSkills);
    if (exportSkillBtn) exportSkillBtn.addEventListener("click", exportPortfolioJson);

    const openProfileBtn = document.getElementById("openProfileEditorBtn");
    const openContactCfgBtn = document.getElementById("openContactConfigBtn");
    const cfgGithubBtn = document.getElementById("configureGithubBtn");
    const saveProfileBtn = document.getElementById("saveProfileBtn");
    const resetProfileBtn = document.getElementById("resetProfileBtn");
    const exportProfileBtn = document.getElementById("exportProfileJsonBtn");
    const exportFooterBtn = document.getElementById("exportConfigBtn");

    [openProfileBtn, openContactCfgBtn, cfgGithubBtn].forEach((btn) => {
      if (btn) btn.addEventListener("click", openProfileEditor);
    });
    if (saveProfileBtn) saveProfileBtn.addEventListener("click", saveProfileEditor);
    if (resetProfileBtn) resetProfileBtn.addEventListener("click", resetProfileEditor);
    if (exportProfileBtn) exportProfileBtn.addEventListener("click", exportPortfolioJson);
    if (exportFooterBtn) exportFooterBtn.addEventListener("click", exportPortfolioJson);

    const refreshGhBtn = document.getElementById("refreshGithubBtn");
    if (refreshGhBtn) {
      refreshGhBtn.addEventListener("click", () => {
        if (window.GitHubClient) window.GitHubClient.clearCache(baseConfig.github.username);
        syncGitHub(true);
      });
    }
  }

  // --- Bootstrap ---
  function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderAllGithubSlots();
    renderAbout();
    renderStageLegend();
    renderSkills();
    renderInterests();
    renderProjectFilters();
    renderProjectsShowcase();
    renderProjectTracks();
    renderEducation();
    renderVision();
    renderBeyondTech();
    renderContactChannels();

    bindEvents();
    setupContactForm();
    setupScrollBehaviors();
    setupRevealAnimations();
    syncGitHub(false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
