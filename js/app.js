import {
  ASSET_MANIFEST,
  CONTACT,
  EXPERIENCE,
  HARD_SKILLS,
  SOFT_SKILLS,
  TOOLS,
  AFFILIATIONS,
  PROJECTS,
  CREDENTIALS
} from "./data.js";
import { UI, CONTENT_TRANSLATIONS } from "./i18n.js";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

let language = readPreference("gilang-language", "id");
let theme = readPreference("gilang-theme", "light");
let activeProjectFilter = "all";
let activeCertificateFilter = "all";
let activeProjectId = null;

function readPreference(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value || fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The site remains fully usable when browser storage is unavailable.
  }
}

function t(key) {
  return UI[language]?.[key] ?? UI.id[key] ?? key;
}

function localize(collection, key, field, fallback) {
  return CONTENT_TRANSLATIONS[language]?.[collection]?.[key]?.[field] ?? fallback;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function gmailComposeUrl({ to = CONTACT.email, subject = "", body = "" } = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function assetPath(assetId) {
  const asset = ASSET_MANIFEST[assetId];
  return asset?.status === "READY_TO_ATTACH" && asset.path ? asset.path : "";
}

function assetFallback(assetId, title = "Asset pending") {
  const asset = ASSET_MANIFEST[assetId];
  const fallback = asset?.fallback || (language === "en" ? "Visual asset will be added here." : "Aset visual akan ditambahkan di sini.");
  return `
    <div class="asset-fallback" role="img" aria-label="${escapeHTML(title)}">
      <span class="fallback-mark">GM</span>
      <strong>${escapeHTML(title)}</strong>
      <small>${escapeHTML(fallback)}</small>
    </div>`;
}

function setManagedImage(image, assetId, title) {
  if (!image) return;
  const path = assetPath(assetId);
  if (!path) {
    const placeholder = document.createElement("div");
    placeholder.className = "hero-photo-placeholder";
    placeholder.innerHTML = assetFallback(assetId, title);
    image.replaceWith(placeholder);
    return;
  }
  image.src = path;
  image.alt = title;
  image.addEventListener("error", () => {
    const placeholder = document.createElement("div");
    placeholder.className = "hero-photo-placeholder";
    placeholder.innerHTML = assetFallback(assetId, title);
    image.replaceWith(placeholder);
  }, { once: true });
}

const SOCIAL_ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.37 4.28 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.2-3.4a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.8 9.8 0 0 0-8.38 14.88L2.3 22l5.26-1.38A9.8 9.8 0 1 0 12.04 2zm0 17.8a8 8 0 0 1-4.08-1.12l-.29-.17-3.12.82.83-3.04-.19-.31a8 8 0 1 1 6.85 3.82zm4.4-6c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm9 8.1L3.6 6.5v11.4h16.8V6.5L12 12.1zm0-2.4L20.1 5.5H3.9L12 9.7z"/></svg>'
};

const SOCIAL_ASSETS = {
  linkedin: "ASSET_SOCIAL_LINKEDIN",
  instagram: "ASSET_SOCIAL_INSTAGRAM",
  whatsapp: "ASSET_SOCIAL_WHATSAPP",
  email: "ASSET_TOOL_GMAIL"
};

function renderHero() {
  const image = $(".hero-photo");
  const alt = language === "en"
    ? "Gilang in graduation attire in front of the Institut Teknologi Sumatera main gate"
    : "Gilang mengenakan toga di depan gerbang utama Institut Teknologi Sumatera";
  if (image) setManagedImage(image, "ASSET_HERO_PORTRAIT", alt);

  const heroLocation = $("#hero-location-link");
  if (heroLocation) {
    heroLocation.href = CONTACT.maps;
    heroLocation.title = t("basedInMap");
  }

  const contactLocation = $("#contact-location-link");
  if (contactLocation) {
    contactLocation.href = CONTACT.maps;
    contactLocation.title = t("basedInMap");
  }

  const social = $("#hero-socials");
  if (!social) return;
  const links = [
    { key: "linkedin", label: "LinkedIn", url: CONTACT.linkedin },
    { key: "instagram", label: "Instagram", url: CONTACT.instagram },
    { key: "whatsapp", label: "WhatsApp", url: CONTACT.whatsapp },
    { key: "email", label: "Email", url: gmailComposeUrl({ to: CONTACT.email }) }
  ].filter(item => Boolean(item.url));
  social.innerHTML = links.map(item => {
    const socialAssetId = SOCIAL_ASSETS[item.key];
    const icon = socialAssetId
      ? `<img src="${escapeHTML(assetPath(socialAssetId))}" alt="" loading="lazy">`
      : SOCIAL_ICONS[item.key];
    return `
      <a class="social-icon-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(item.label)}" title="${escapeHTML(item.label)}">
        ${icon}<span class="sr-only">${escapeHTML(item.label)}</span>
      </a>`;
  }).join("");
}

function renderExperience() {
  const container = $("#experience-list");
  if (!container) return;
  container.innerHTML = EXPERIENCE.map((item, index) => {
    const type = localize("experience", index, "type", item.type);
    const period = localize("experience", index, "period", item.period);
    const title = localize("experience", index, "title", item.title);
    const organization = localize("experience", index, "organization", item.organization);
    const highlights = localize("experience", index, "highlights", item.highlights || []);
    const tags = localize("experience", index, "tags", item.tags || []);
    const photos = localize("experience", index, "photos", item.photos || []);
    const logo = item.logoAssetId && assetPath(item.logoAssetId)
      ? `<img class="experience-org-logo" src="${escapeHTML(assetPath(item.logoAssetId))}" alt="" loading="lazy">`
      : "";
    const highlightMarkup = Array.isArray(highlights) && highlights.length
      ? `<ul class="experience-highlights">${highlights.map(line => `<li>${escapeHTML(line)}</li>`).join("")}</ul>`
      : `<p>${escapeHTML(item.description || "")}</p>`;
    const isOrganization = item.type === "Organization";
    const photoMarkup = Array.isArray(photos) && photos.length
      ? `<div class="experience-media${isOrganization ? " organization-media" : ""}">${photos.map(photo => {
          const src = assetPath(photo.assetId);
          if (!src) return "";
          const caption = photo.caption || (isOrganization ? (language === "en" ? "HMSD photos" : "Foto HMSD") : title);
          const figureCaption = isOrganization ? "" : `<figcaption>${escapeHTML(caption)}</figcaption>`;
          return `<figure class="experience-media-item"><button type="button" class="experience-media-link" data-lightbox="${escapeHTML(src)}" data-caption="${escapeHTML(caption)}" aria-label="${escapeHTML(language === "en" ? `View documentation: ${caption}` : `Lihat dokumentasi: ${caption}`)}"><img src="${escapeHTML(src)}" alt="${escapeHTML(photo.alt || caption)}" loading="lazy"></button>${figureCaption}</figure>`;
        }).join("")}</div>${isOrganization ? `<p class="organization-media-caption">${language === "en" ? "HMSD photos" : "Foto HMSD"}</p>` : ""}`
      : "";
    return `
      <article class="experience-card">
        <div class="experience-card-top">
          <span class="experience-type">${escapeHTML(type)}</span>
          <span class="experience-period">${escapeHTML(period)}</span>
        </div>
        <h3>${escapeHTML(title)}</h3>
        <div class="experience-org-row">${logo}<p class="experience-org">${escapeHTML(organization)}</p></div>
        ${photoMarkup}
        ${highlightMarkup}
        <div class="course-tags">${tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
      </article>`;
  }).join("");
}

function renderSkills() {
  const container = $("#skills-grid");
  if (!container) return;
  const renderGroup = (items, key, titleKey, introKey) => `
    <article class="skill-group-card skill-group-${key}">
      <div class="skill-group-heading">
        <span class="skill-group-kicker">${escapeHTML(t(key === "hard" ? "hardSkillsLabel" : "softSkillsLabel"))}</span>
        <h3>${escapeHTML(t(titleKey))}</h3>
        <p>${escapeHTML(t(introKey))}</p>
      </div>
      <ul class="skill-compact-list">
        ${items.map((item, index) => {
          const title = localize(key === "hard" ? "hardSkills" : "softSkills", index, "title", item.title);
          const description = localize(key === "hard" ? "hardSkills" : "softSkills", index, "description", item.description);
          return `<li>
            <span class="skill-compact-mark" aria-hidden="true"></span>
            <div class="skill-detail-copy">
              <h4>${escapeHTML(title)}</h4>
              <p>${escapeHTML(description)}</p>
            </div>
          </li>`;
        }).join("")}
      </ul>
    </article>`;
  container.innerHTML = renderGroup(HARD_SKILLS, "hard", "hardSkillsTitle", "hardSkillsIntro")
    + renderGroup(SOFT_SKILLS, "soft", "softSkillsTitle", "softSkillsIntro");
}

function renderTools() {
  const container = $("#toolkit-grid");
  if (!container) return;
  container.innerHTML = TOOLS.map(tool => {
    const src = assetPath(tool.assetId);
    const visual = src
      ? `<img src="${escapeHTML(src)}" alt="${escapeHTML(tool.title)} logo" loading="lazy">`
      : `<span class="tool-mark" aria-hidden="true">${escapeHTML(tool.mark || tool.title.slice(0, 3).toUpperCase())}</span>`;
    return `
      <article class="tool-card">
        <div class="tool-logo-frame">${visual}</div>
        <div class="tool-card-copy"><h4>${escapeHTML(tool.title)}</h4></div>
      </article>`;
  }).join("");
}

function renderAffiliations() {
  const container = $("#affiliations-grid");
  if (!container) return;
  container.innerHTML = AFFILIATIONS.map(item => `
    <a class="affiliation-card" href="${escapeHTML(item.instagramUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Kunjungi Instagram ${escapeHTML(item.title)}" title="Instagram ${escapeHTML(item.title)}">
      <div class="affiliation-logo-frame">
        <img src="${escapeHTML(assetPath(item.assetId))}" alt="${escapeHTML(item.title)} logo" loading="lazy">
      </div>
      <div class="affiliation-copy">
        <strong>${escapeHTML(item.title)}</strong>
        <span>${escapeHTML(item.subtitle)}</span>
      </div>
      <span class="affiliation-link-arrow" aria-hidden="true">↗</span>
    </a>`).join("");
}

function localizedProject(project) {
  return { ...project, ...(CONTENT_TRANSLATIONS[language]?.projects?.[project.id] || {}) };
}

function renderProjects(filter = activeProjectFilter) {
  activeProjectFilter = filter;
  const container = $("#projects-grid");
  if (!container) return;
  const visible = PROJECTS.filter(project => filter === "all" || project.type === filter);
  container.innerHTML = visible.map(source => {
    const project = localizedProject(source);
    const path = assetPath(project.assetId);
    const image = path
      ? `<img src="${escapeHTML(path)}" alt="${escapeHTML(project.imageAlt)}" loading="lazy">`
      : assetFallback(project.assetId, project.type === "nlp" ? "BERTopic / topic map" : (language === "en" ? "Case study visual" : "Visual studi kasus"));
    const cardResources = (project.resourceLinks || []).filter(resource => resource.showOnCard).map(resource => {
      const label = language === "en" ? resource.labelEn : resource.labelId;
      return `<a class="project-resource-link" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;
    }).join("");
    const projectActions = `
      <div class="project-actions">
        <button class="project-open" type="button" data-project="${escapeHTML(project.id)}">${escapeHTML(t("dialogInspect"))} <span aria-hidden="true">↗</span></button>
        ${project.demoUrl ? `<a class="project-live-demo" href="${escapeHTML(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("projectLiveApp"))} <span aria-hidden="true">↗</span></a>` : ""}
        ${cardResources}
      </div>`;
    const imageClass = project.id === "bertopic-scientific-text-mining" ? "project-image project-image-diagram" : "project-image";
    return `
      <article class="project-card" data-project-card="${escapeHTML(project.id)}">
        <div class="${imageClass}">
          ${image}
          <span class="project-number">${escapeHTML(project.number)}</span>
        </div>
        <div class="project-body">
          <div class="project-category">${escapeHTML(project.category)}</div>
          <h3>${escapeHTML(project.title)}</h3>
          <div class="project-subtitle">${escapeHTML(project.subtitle)}</div>
          <p class="project-summary">${escapeHTML(project.summary)}</p>
          <div class="project-tags">${(project.tags || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
          ${projectActions}
        </div>
      </article>`;
  }).join("");
  $$('[data-project]', container).forEach(button => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });
}

function openProject(projectId) {
  const source = PROJECTS.find(item => item.id === projectId);
  const dialog = $("#project-dialog");
  const content = $("#project-dialog-content");
  if (!source || !dialog || !content) return;
  activeProjectId = projectId;
  const project = localizedProject(source);

  const methods = (project.method || []).map(([label, description]) => `
    <div class="method-row"><strong>${escapeHTML(label)}</strong><p>${escapeHTML(description)}</p></div>`
  ).join("");
  const metrics = (project.metrics || []).map(([label, value]) => {
    const translatedLabel = language === "en"
      ? (CONTENT_TRANSLATIONS.en.metricLabels?.[label] || label)
      : ({ Context: "Konteks", Input: "Masukan", Control: "Kontrol", Output: "Keluaran", Venue: "Forum", Proceedings: "Prosiding", "Article ID": "ID Artikel", Role: "Peran" }[label] || label);
    return `<div><span>${escapeHTML(translatedLabel)}</span><strong>${escapeHTML(value)}</strong></div>`;
  }).join("");
  const assetNotes = (project.assetSlots || []).map(assetId => {
    const asset = ASSET_MANIFEST[assetId];
    const path = assetPath(assetId);
    const status = asset?.status === "PENDING_ASSET" ? (language === "en" ? "PENDING ASSET" : "ASET MENUNGGU") : (language === "en" ? "READY" : "SIAP");
    return `<div class="dialog-asset-note"><strong>${escapeHTML(assetId)}</strong><span>${escapeHTML(status)}</span><small>${escapeHTML(path || asset?.fallback || (language === "en" ? "Asset not available yet." : "Aset belum tersedia."))}</small></div>`;
  }).join("");
  const detailImagePath = project.detailImageAssetId ? assetPath(project.detailImageAssetId) : "";
  const previewTitle = language === "en" ? project.detailImageTitleEn : project.detailImageTitleId;
  const appPreview = detailImagePath ? `
    <div class="dialog-section dialog-app-preview">
      <h3>${escapeHTML(previewTitle || t("dialogAppPreview"))}</h3>
      <div class="dialog-app-preview-layout">
        <img src="${escapeHTML(detailImagePath)}" alt="${escapeHTML(project.detailImageAlt || project.imageAlt || project.title)}" loading="lazy">
        <div class="dialog-app-preview-copy">
          <p>${escapeHTML(project.summary)}</p>
          ${project.demoUrl ? `<a class="dialog-live-app" href="${escapeHTML(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t("dialogLiveApp"))} <span aria-hidden="true">↗</span></a>` : ""}
        </div>
      </div>
    </div>` : "";
  const findingsSection = project.showFindings === false || !project.findings ? "" : `
    <div class="dialog-section"><h3>${escapeHTML(t("dialogFindings"))}</h3><p>${escapeHTML(project.findings)}</p></div>`;
  const impactSection = project.showImpact === false || !project.impact ? "" : `
    <div class="dialog-section"><h3>${escapeHTML(t("dialogImpact"))}</h3><p>${escapeHTML(project.impact)}</p></div>`;
  const technicalSection = project.showTechnical === false || !metrics ? "" : `
    <div class="dialog-section"><h3>${escapeHTML(t("dialogTechnical"))}</h3><div class="dialog-metrics">${metrics}</div></div>`;
  const topics = (project.topics || []).map((topic, index) => {
    const name = language === "en" ? topic.nameEn : topic.nameId;
    const count = Number(topic.count || 0).toLocaleString(language === "en" ? "en-US" : "id-ID");
    return `<article class="topic-result-card"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHTML(name)}</strong><small>${escapeHTML(count)} ${language === "en" ? "documents" : "dokumen"}</small></article>`;
  }).join("");
  const topicsSection = topics ? `
    <div class="dialog-section"><h3>${escapeHTML(t("dialogTopics"))}</h3><div class="dialog-topics-grid">${topics}</div></div>` : "";
  const resources = (project.resourceLinks || []).map(resource => {
    const label = language === "en" ? resource.labelEn : resource.labelId;
    const type = resource.kind === "drive" ? (language === "en" ? "GOOGLE DRIVE" : "GOOGLE DRIVE") : "PDF";
    return `<a class="dialog-resource-link" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer"><span class="dialog-resource-type">${escapeHTML(type)}</span><strong>${escapeHTML(label)}</strong><span aria-hidden="true">↗</span></a>`;
  }).join("");
  const resourcesSection = resources ? `
    <div class="dialog-section"><h3>${escapeHTML(t("dialogResources"))}</h3><div class="dialog-resource-links">${resources}</div></div>` : "";

  content.innerHTML = `
    <div class="dialog-content">
      <div class="project-category">${escapeHTML(project.category)} · ${escapeHTML(project.year)}</div>
      <h2 id="dialog-title">${escapeHTML(project.fullTitle || project.title)}</h2>
      <p>${escapeHTML(project.summary)}</p>
      ${appPreview}
      <div class="dialog-section"><h3>${escapeHTML(t("dialogContext"))}</h3><p>${escapeHTML(project.challenge)}</p></div>
      <div class="dialog-section"><h3>${escapeHTML(t("dialogMethod"))}</h3>${methods}</div>
      ${findingsSection}
      ${topicsSection}
      ${impactSection}
      ${technicalSection}
      ${resourcesSection}
      ${assetNotes ? `<div class="dialog-section"><h3>${escapeHTML(t("dialogAssets"))}</h3><div class="dialog-asset-grid">${assetNotes}</div></div>` : ""}
    </div>`;

  if (typeof dialog.showModal === "function" && !dialog.open) {
    dialog.showModal();
    document.body.classList.add("dialog-open");
  }
}

function categoryLabel(category) {
  const key = {
    assistantship: "certificateAssistantship",
    internship: "certificateInternship",
    academic: "certificateAcademic",
    language: "certificateLanguage",
    publication: "certificatePublication",
    organization: "certificateOrganization"
  }[category];
  return key ? t(key) : category;
}

function renderCertificates(filter = activeCertificateFilter) {
  activeCertificateFilter = filter;
  const container = $("#certificates-grid");
  if (!container) return;
  const visible = CREDENTIALS.filter(item => filter === "all" || item.category === filter);
  container.innerHTML = visible.map(item => {
    const localized = {
      ...item,
      ...(CONTENT_TRANSLATIONS[language]?.credentials?.[item.assetId] || {})
    };
    const path = assetPath(item.assetId);
    const visual = path
      ? `<button class="certificate-preview" type="button" data-lightbox="${escapeHTML(path)}" data-caption="${escapeHTML(localized.detail)}" aria-label="${escapeHTML(language === "en" ? `View document: ${localized.detail}` : `Lihat dokumen: ${localized.detail}`)}"><img src="${escapeHTML(path)}" alt="${escapeHTML(localized.title)}: ${escapeHTML(localized.detail)}" loading="lazy"></button>`
      : `<div class="certificate-preview">${assetFallback(item.assetId, localized.title)}</div>`;
    return `
      <article class="certificate-card">
        ${visual}
        <div class="certificate-info">
          <div class="certificate-meta"><span class="certificate-category">${escapeHTML(categoryLabel(item.category))}</span><span>${escapeHTML(item.year)}</span></div>
          <h3>${escapeHTML(localized.title)}</h3>
          <p>${escapeHTML(localized.detail)}</p>
          <small>${escapeHTML(localized.issuer)}</small>
        </div>
      </article>`;
  }).join("");
  const summary = $("#certificate-summary");
  if (summary) {
    const total = CREDENTIALS.length;
    summary.innerHTML = `<strong>${total}</strong><span>${escapeHTML(t("certificateSummary"))}</span><i></i><span>${escapeHTML(t("certificateInspect"))}</span>`;
  }
}

function openLightbox(src, caption) {
  const dialog = $("#lightbox-dialog");
  const image = $("#lightbox-image");
  const captionNode = $("#lightbox-caption");
  const download = $("#lightbox-download");
  if (!dialog || !image || !captionNode) return;
  image.src = src;
  image.alt = caption || "Portfolio image preview";
  captionNode.textContent = caption || "";
  if (download) {
    download.href = src;
    download.download = src.split("/").pop() || "portfolio-document";
  }
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
    document.body.classList.add("dialog-open");
  }
}

function initLightbox() {
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-lightbox]");
    if (!trigger) return;
    event.preventDefault();
    openLightbox(trigger.dataset.lightbox, trigger.dataset.caption || trigger.getAttribute("aria-label") || "Portfolio image");
  });
}

function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
  if (!$('dialog[open]')) document.body.classList.remove("dialog-open");
}

function initDialogs() {
  const projectDialog = $("#project-dialog");
  const lightboxDialog = $("#lightbox-dialog");
  $("[data-close-project]")?.addEventListener("click", () => closeDialog(projectDialog));
  $("[data-close-lightbox]")?.addEventListener("click", () => closeDialog(lightboxDialog));

  [projectDialog, lightboxDialog].forEach(dialog => {
    if (!dialog) return;
    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener("close", () => {
      if (!$('dialog[open]')) document.body.classList.remove("dialog-open");
    });
  });
}

function initProjectFilters() {
  const buttons = $$('[data-project-filter]');
  buttons.forEach(button => button.addEventListener("click", () => {
    activeProjectFilter = button.dataset.projectFilter || "all";
    buttons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(activeProjectFilter);
  }));
}

function initCertificateFilters() {
  const buttons = $$('[data-certificate-filter]');
  buttons.forEach(button => button.addEventListener("click", () => {
    activeCertificateFilter = button.dataset.certificateFilter || "all";
    buttons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderCertificates(activeCertificateFilter);
  }));
}


function initNavigation() {
  const toggle = $(".menu-toggle");
  const nav = $("#primary-nav");
  if (!toggle || !nav) return;
  const updateMenuLabel = expanded => {
    const label = expanded
      ? (language === "en" ? "Close navigation" : "Tutup navigasi")
      : (language === "en" ? "Open navigation" : "Buka navigasi");
    toggle.setAttribute("aria-label", label);
  };
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    updateMenuLabel(!expanded);
    nav.classList.toggle("is-open", !expanded);
  });
  $$('a', nav).forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    updateMenuLabel(false);
  }));
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

async function copyText(text) {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  }
}

function renderContact() {
  const location = $("#contact-location-label");
  if (location) location.textContent = language === "en" ? CONTACT.locationEn : CONTACT.location;

  const locationLink = $("#contact-location-link");
  if (locationLink) locationLink.href = CONTACT.maps;

  const linksContainer = $("#contact-links");
  if (!linksContainer) return;

  const channel = (key, label, url, value, options = {}) => {
    const assetId = SOCIAL_ASSETS[key];
    const icon = assetId ? `<img src="${escapeHTML(assetPath(assetId))}" alt="" loading="lazy">` : "";
    const external = options.external === false ? "" : ' target="_blank" rel="noopener noreferrer"';
    const copyButton = options.copy
      ? `<button type="button" class="contact-copy-button" data-copy-email>${escapeHTML(t("copyEmail"))}</button>`
      : "";
    return `<div class="contact-channel">
      <a class="contact-channel-link" href="${escapeHTML(url)}"${external}>
        <span class="contact-channel-icon">${icon}</span>
        <span class="contact-channel-copy"><strong>${escapeHTML(label)}</strong><small>${escapeHTML(value)}</small></span>
      </a>
      ${copyButton}
    </div>`;
  };

  const links = [];
  if (CONTACT.email) links.push(channel("email", t("contactEmailLabel"), gmailComposeUrl({ to: CONTACT.email }), CONTACT.email, { copy: true }));
  if (CONTACT.whatsapp) links.push(channel("whatsapp", t("contactWhatsappLabel"), CONTACT.whatsapp, CONTACT.whatsappNumber));
  if (CONTACT.linkedin) links.push(channel("linkedin", t("contactLinkedinLabel"), CONTACT.linkedin, CONTACT.linkedinDisplay));
  if (CONTACT.instagram) links.push(channel("instagram", t("contactInstagramLabel"), CONTACT.instagram, CONTACT.instagramHandle));
  linksContainer.innerHTML = links.join("");

  $("[data-copy-email]", linksContainer)?.addEventListener("click", async () => {
    const copied = await copyText(CONTACT.email);
    showToast(copied ? t("toastCopied") : t("toastCopyFailed"));
  });
}

function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  const fields = $$('input, select, textarea', form);
  fields.forEach(field => {
    field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
    field.addEventListener("change", () => field.removeAttribute("aria-invalid"));
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const invalid = fields.find(field => !field.checkValidity());
    if (invalid) {
      invalid.setAttribute("aria-invalid", "true");
      invalid.reportValidity();
      $("#form-note").textContent = t("formInvalid");
      invalid.focus();
      return;
    }

    const values = Object.fromEntries(new FormData(form).entries());
    const body = [
      `${language === "en" ? "Name" : "Nama"}: ${values.name}`,
      `Email: ${values.email}`,
      `${language === "en" ? "Subject" : "Topik"}: ${values.subject}`,
      "",
      values.message
    ].join("\n");
    const gmailUrl = gmailComposeUrl({
      to: CONTACT.email,
      subject: `[Portfolio inquiry] ${values.subject}`,
      body
    });
    const composeWindow = window.open(gmailUrl, "_blank");
    if (composeWindow) composeWindow.opener = null;
    else window.location.href = gmailUrl;
    $("#form-note").textContent = t("formDraftReady");
  });
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  const button = $(`[data-theme-toggle]`);
  const label = $(`[data-theme-label]`);
  const dark = theme === "dark";
  const icon = $(".theme-toggle-icon");
  if (icon) icon.textContent = dark ? "☀" : "☾";
  if (button) {
    button.setAttribute("aria-pressed", String(dark));
    button.setAttribute("aria-label", t(dark ? "switchToLight" : "switchToDark"));
  }
  if (label) label.textContent = t(dark ? "themeToLight" : "themeToDark");
  const themeColor = $('meta[name="theme-color"]');
  if (themeColor) themeColor.content = dark ? "#0b1422" : "#f4f8fd";
}

function applyLanguage() {
  document.documentElement.lang = language;
  $$('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    const value = t(key);
    if (value !== key) element.innerHTML = value;
  });
  $$('[data-i18n-placeholder]').forEach(element => {
    const value = t(element.dataset.i18nPlaceholder);
    if (value) element.setAttribute("placeholder", value);
  });
  $$('[data-i18n-aria]').forEach(element => {
    const value = t(element.dataset.i18nAria);
    if (value) element.setAttribute("aria-label", value);
  });
  $$('[data-language]').forEach(button => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.title = language === "en"
    ? "Gilang Martiansyah — Portfolio"
    : "Gilang Martiansyah — Portfolio";
  const description = $('meta[name="description"]');
  if (description) description.content = language === "en"
    ? "Portfolio of Muhammad Gilang Martiansyah Muharram — Data Science, data analysis, statistical modeling, spatial analysis, machine learning, and seven laboratory assistantships."
    : "Portofolio Muhammad Gilang Martiansyah Muharram — Sains Data, analisis data, pemodelan statistik, analisis spasial, machine learning, dan tujuh pengalaman asisten praktikum.";

  renderHero();
  renderExperience();
  renderSkills();
  renderTools();
  renderAffiliations();
  renderProjects(activeProjectFilter);
  renderCertificates(activeCertificateFilter);
  renderContact();
  applyTheme();
  if (activeProjectId && $("#project-dialog")?.open) openProject(activeProjectId);
  const menuToggle = $(".menu-toggle");
  if (menuToggle) menuToggle.setAttribute("aria-label", language === "en" ? "Open navigation" : "Buka navigasi");
}

function initPreferences() {
  $$('[data-language]').forEach(button => button.addEventListener("click", () => {
    const nextLanguage = button.dataset.language;
    if (!nextLanguage || nextLanguage === language) return;
    language = nextLanguage;
    savePreference("gilang-language", language);
    applyLanguage();
  }));
  $("[data-theme-toggle]")?.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    savePreference("gilang-theme", theme);
    applyTheme();
  });
}

function initReveal() {
  const elements = $$('section.section, .experience-card, .experience-photo, .skill-card, .tool-card, .affiliation-card, .project-card, .certificate-card');
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
  elements.forEach(element => {
    if (element.classList.contains("is-visible")) return;
    element.classList.add("reveal");
    observer.observe(element);
  });
}

function initHeaderScroll() {
  const header = $(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initYear() {
  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function initAssetDiagnostics() {
  const assets = Object.entries(ASSET_MANIFEST);
  const pending = assets.filter(([, asset]) => asset.status === "PENDING_ASSET");
  document.documentElement.dataset.pendingAssets = String(pending.length);
  console.info(`[Portfolio] ${assets.length} asset slots registered; ${pending.length} pending.`);
}

function init() {
  applyLanguage();
  initPreferences();
  initProjectFilters();
  initCertificateFilters();
  initNavigation();
  initLightbox();
  initDialogs();
  initContactForm();
  initReveal();
  initHeaderScroll();
  initYear();
  initAssetDiagnostics();
}

init();
