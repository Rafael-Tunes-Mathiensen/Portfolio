import { icon, link, tags, format } from './markup.js';
import { casePanels, setupCasePanels } from './CaseFlow.js';
import { galleryMarkup, eventsMarkup, setupEventReader, setupGallery } from './Gallery.js';

function sectionAbout({ profile, ui }) {
  const t = ui.about;
  return `<div class="wrap about-grid">
      <div class="about__portrait"><img src="./${profile.photo}" alt="${t.portraitAlt}" width="420" height="520" loading="lazy"></div>
      <div class="about__copy">
        <h2>${t.title}</h2>
        <p class="folio-lead">${profile.bio}</p>
        <div id="about-terminal"></div>
      </div>
    </div>`;
}

// Hash curto e estável, só decorativo, para cada "commit" da carreira.
function shortHash(text) {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
  return (hash >>> 0).toString(16).padStart(8, '0').slice(0, 7);
}

function sectionExperience({ experience, ui }) {
  const t = ui.experience;
  const branches = new Set(experience.map((job) => job.branch)).size;
  const commits = experience.map((job, index) => {
    const diff = job.points
      ? `<ul class="xp-commit__diff">${job.points.map((point, i) => `<li style="--i:${i}"><span aria-hidden="true">+</span>${point}</li>`).join('')}</ul>`
      : '';
    return `<li class="xp-commit${job.muted ? ' xp-commit--muted' : ''}" data-lane="${job.lane}">
      <span class="xp-commit__graph" aria-hidden="true"><i class="xp-commit__fork"></i><i class="xp-commit__lane"></i><i class="xp-commit__merge"></i><i class="xp-commit__node"></i></span>
      <article class="xp-commit__card">
        <header class="xp-commit__meta">
          <span class="xp-commit__hash" aria-hidden="true">${shortHash(job.org + job.role)}</span>
          <span class="xp-commit__refs" aria-hidden="true">${index === 0 ? '<b>HEAD →</b> ' : ''}<span>${job.branch}</span></span>
          <span class="xp-commit__period">${job.period}</span>
        </header>
        <div class="xp-commit__body">
          <p class="xp-commit__org">${job.org}</p>
          <h3>${job.role}</h3>
          <p class="xp-commit__summary">${job.summary}</p>
          ${diff}
          ${job.stack || job.link ? `<div class="xp-commit__foot">${job.stack ? `<ul class="folio-chips">${tags(job.stack)}</ul>` : ''}${job.link ? `<a class="folio-link xp-commit__link" href="${job.link[1]}">${job.link[0]}${icon('next')}</a>` : ''}</div>` : ''}
        </div>
      </article>
    </li>`;
  }).join('');
  return `<section id="experiencia" class="folio-section xp"><div class="wrap"><h2>${t.title}</h2>
    <p class="xp__command"><span class="xp__prompt" aria-hidden="true">❯</span><span aria-hidden="true">${t.command}</span><span class="xp__stats">${experience.length} ${t.commits} · ${branches} ${t.branches}</span></p>
    <ol class="xp__log">${commits}</ol>
  </div></section>`;
}

// Revela cada commit quando ele entra na tela.
function setupExperience(section, signal) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  section.classList.add('xp--animate');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.25 });
  section.querySelectorAll('.xp-commit').forEach((commit) => observer.observe(commit));
  signal.addEventListener('abort', () => observer.disconnect());
}

function sectionCase({ tcc, ui }) {
  const t = ui.case;
  return `<section id="bidxchange" class="folio-section case"><div class="wrap">
    <h2 class="case__title">${tcc.name}</h2>
    <header class="case-cover">
      <div class="case-cover__story">
        <div class="case-cover__identity"><img src="${tcc.preview.logo}" alt="" width="170" height="108" loading="lazy"><span class="case__seal">${t.seal}</span></div>
        <h3>${tcc.pitch}</h3><p>${tcc.overview}</p><p class="case__authors">${t.by} ${tcc.authors}</p>
        <div class="case-cover__links">${link(t.live, tcc.live, 'case-cover__primary magnetic')}${link(t.code, tcc.code, 'case-cover__secondary')}${link(t.docs, tcc.docs, 'case-cover__secondary')}</div>
      </div>
      <figure class="case-showcase">
        <a class="case-showcase__devices" href="${tcc.live}" target="_blank" rel="noopener noreferrer" aria-label="${t.visit}">
          <span class="case-showcase__desktop"><span class="case-showcase__chrome"><i aria-hidden="true"></i>${new URL(tcc.live).hostname}</span><img src="${tcc.preview.desktop}" alt="${tcc.preview.desktopAlt}" width="1440" height="900" loading="lazy"></span>
          <span class="case-showcase__phone"><img src="${tcc.preview.mobile}" alt="${tcc.preview.mobileAlt}" width="390" height="844" loading="lazy"></span>
        </a>
      </figure>
    </header>
    <div class="case-role">
      <div><h3>${t.roleTitle}</h3><ul class="case-role__list">${tags(tcc.role)}</ul></div>
      <div><h3>${t.architectureTitle}</h3><p>${tcc.architecture}</p></div>
      <div><h3>${t.stackTitle}</h3><ul class="folio-chips">${tags(tcc.tech)}</ul></div>
    </div>
    ${casePanels(tcc, t)}
    </div></section>`;
}

function projectArt(type) {
  if (type === 'vinyl')
    return `<img src="assets/trackbox.webp" alt="" width="520" height="484" loading="lazy">`;
  return `<svg viewBox="0 0 480 180" aria-hidden="true"><g fill="none" stroke="currentColor" opacity=".4"><path d="m0 153 70-47 47 30 87-59 60 42 80-53 136 94M0 173l80-39 42 19 79-45 69 34 77-47 133 75"/></g><g transform="translate(185 13) scale(4)" shape-rendering="crispEdges"><path d="M25 1h5v6h-2v4h-3v3h-3v3h-3v3h-3v3h-3l-2-2v-3h3v-3h3v-3h3V9h3V6h2z" fill="#d9d5ff"/><path d="M28 4h2v3h-2v4h-3v3h-3v3h-3v3h-3v3h-3v-3h3v-3h3v-3h3v-3h3V8h3z" fill="#a39fef"/><path d="M7 17h3v3h3v3h3v3h-3v-2h-3v-3H7z" fill="#c8fa78"/><path d="M8 23h3v3H8v3H5v-3h3zM3 28h3v3H3z" fill="#a293e2"/></g></svg>`;
}

function sectionProjects({ projects, ui }) {
  return `<section id="projetos" class="folio-section"><div class="wrap"><h2>${ui.projects.title}</h2><div class="project-grid">${projects.map((p) => `<article class="project-card tilt"><a href="${p.url}" target="_blank" rel="noopener noreferrer"><div class="project-art project-art--${p.art}">${projectArt(p.art)}</div><div class="project-card__body"><span class="folio-meta" data-language="${p.repo}">${p.language}</span><h3>${p.name}${icon('arrow')}</h3><p>${p.description}</p><span class="project-card__link">${ui.projects.link}</span></div></a></article>`).join('')}</div></div></section>`;
}

function sectionSkills({ skills, ui }) {
  const t = ui.skills;
  const usage = Object.entries(skills.usage);
  const tile = (name) => {
    const used = usage.filter(([, { items }]) => items.includes(name));
    const logo = skills.logos[name];
    const mark = logo
      ? `<span class="stack-tile__mark stack-tile__mark--${logo}"><img src="./assets/tecnologias/${logo}.svg" width="34" height="34" alt="" loading="lazy" decoding="async"></span>`
      : `<span class="stack-tile__mark">${icon(skills.glyphs[name] ?? 'code')}</span>`;
    const notes = used.map(([, { label }]) => `<span class="sr-only">, ${label}</span>`).join('');
    return `<li class="stack-tile" data-usage="${used.map(([key]) => key).join(' ')}">${mark}<span>${name}${notes}</span></li>`;
  };
  const rows = skills.groups.map(([label, items], i) => `<div class="stack-row">
      <div class="stack-row__label"><span class="folio-meta">${String(i + 1).padStart(2, '0')}</span><h3>${label}</h3></div>
      <ul class="stack-row__items">${items.map(tile).join('')}</ul>
    </div>`).join('');
  const filters = [['all', t.all], ...usage.map(([key, { short }]) => [key, short])]
    .map(([key, label]) => `<button type="button" data-usage-filter="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('');
  return `<section id="skills" class="folio-section stack"><div class="wrap"><h2>${t.title}</h2>
    <div class="stack__toolbar" role="group" aria-label="${t.filterLabel}"><span aria-hidden="true">${t.highlight}</span>${filters}</div>
    <div class="stack__rows">${rows}</div>
  </div></section>`;
}

function setupSkills(section) {
  const buttons = [...section.querySelectorAll('[data-usage-filter]')];
  const tiles = [...section.querySelectorAll('.stack-tile')];
  buttons.forEach((button) => button.addEventListener('click', () => {
    const key = button.dataset.usageFilter;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    if (key === 'all') delete section.dataset.highlight;
    else section.dataset.highlight = key;
    tiles.forEach((tile) => tile.classList.toggle('is-match', tile.dataset.usage.split(' ').includes(key)));
  }));
}

function certMeta(c, ui) {
  const date = new Intl.DateTimeFormat(ui.locale, { timeZone: 'UTC' }).format(new Date(c.date + 'T12:00:00Z'));
  return [date, c.hours && c.hours + ' h', c.city].filter(Boolean).join(' · ');
}
function certImage(c, ui, large = false) {
  return `<img src="${large ? c.image : c.preview}" alt="${large ? format(ui.certAlt, { title: c.title, issuer: c.issuer }) : ''}" width="600" height="425" ${large ? '' : 'loading="lazy"'} data-cert-image>`;
}
function certCard(c, ui) {
  return `<article class="cert-card tilt"><div class="cert-card__preview">${certImage(c, ui)}</div><div class="cert-card__body"><span class="folio-meta">${c.issuer}</span><h4>${c.title}</h4><p>${certMeta(c, ui)}</p><button type="button" data-open-cert="${c.id}">${ui.openCert} ${icon('next')}</button></div></article>`;
}

function sectionHobbies({ hobbies, ui }) {
  return `<section id="hobbies" class="folio-section"><div class="wrap"><h2>${ui.hobbies.title}</h2><ul class="hobbies">${hobbies.map(([label, symbol]) => `<li><span class="hobbies__stage"><img src="assets/hobbies/${symbol}.svg" alt="" loading="lazy" width="96" height="78"></span><span>${label}</span></li>`).join('')}</ul></div></section>`;
}

function sectionEducation({ profile, certificates, events, gallery, ui }) {
  const t = ui.education;
  const sorted = [...certificates].sort((a, b) => b.date.localeCompare(a.date));
  return `<section id="formacao" class="folio-section education-section"><div class="wrap"><h2>${t.title}</h2>
    <article class="education-card"><span class="folio-meta">${profile.school} · ${t.status}</span><h3>${profile.degree}</h3><p>${profile.schoolDescription}</p></article>
    <div id="certificados" class="education-section__block"><h3>${t.certificates}</h3><div class="cert-grid">${sorted.map((c) => certCard(c, t)).join('')}</div>
      <dialog class="cert-dialog" aria-labelledby="cert-title"><div class="cert-dialog__header"><div><h3 id="cert-title"></h3><p></p></div><button data-close-cert aria-label="${t.closeCert}">${icon('close')}</button></div><div class="cert-dialog__content"></div></dialog></div>
    <div id="mentorias" class="education-section__block"><h3>${t.activities}</h3>${galleryMarkup(gallery, t)}${eventsMarkup(events, t)}</div>
  </div></section>`;
}

function setupCerts(section, { certificates, ui }) {
  const t = ui.education;
  const grid = section.querySelector('.cert-grid');
  const modal = section.querySelector('dialog');
  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-cert]');
    if (!trigger) return;
    const cert = certificates.find((c) => c.id === trigger.dataset.openCert);
    modal.querySelector('h3').textContent = cert.title;
    modal.querySelector('p').textContent = cert.issuer + ' · ' + certMeta(cert, t);
    modal.querySelector('.cert-dialog__content').innerHTML =
      certImage(cert, t, true) +
      `<div class="cert-dialog__links">${cert.original ? link(t.originalPdf, cert.original) : ''}${cert.verify ? link(t.verify, cert.verify) : ''}</div>`;
    modal.showModal();
    modal.querySelector('[data-close-cert]').focus();
    modal.addEventListener('close', () => trigger.focus(), { once: true });
  });
  modal.querySelector('[data-close-cert]').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
      modal.close();
  });
  // The placeholder is inline, so a missing image never causes a second request.
  section.addEventListener(
    'error',
    (e) => {
      const img = e.target;
      if (!img.matches?.('img[data-cert-image]')) return;
      const fallback = document.createElement('div');
      fallback.className = 'cert-placeholder';
      fallback.innerHTML = icon('folder') + '<span>' + t.unavailable + '</span>';
      img.replaceWith(fallback);
    },
    true,
  );
}

function setupMotion(container, signal) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  container.addEventListener(
    'pointermove',
    (e) => {
      if (motion.matches || e.pointerType !== 'mouse') return;
      const card = e.target.closest('.tilt');
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width,
        y = (e.clientY - box.top) / box.height;
      card.style.setProperty('--rx', (0.5 - y) * 4 + 'deg');
      card.style.setProperty('--ry', (x - 0.5) * 4 + 'deg');
      card.style.setProperty('--spot-x', x * 100 + '%');
      card.style.setProperty('--spot-y', y * 100 + '%');
    },
    { passive: true, signal },
  );
  container.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.tilt');
    if (!card || card.contains(e.relatedTarget)) return;
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  }, { signal });
}

let repositoryList;
// A lista é buscada uma vez por visita, mesmo que as seções sejam renderizadas de novo.
function loadRepositories(account) {
  repositoryList ??= (async () => {
    // The anonymous public listing omits private repositories and needs no token.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch(
        'https://api.github.com/users/' + account + '/repos?per_page=100',
        { signal: controller.signal, credentials: 'omit' },
      );
      const repositories = response.ok ? await response.json() : [];
      return Array.isArray(repositories) ? repositories : [];
    } catch {
      return [];
    } finally {
      clearTimeout(timer);
    }
  })();
  return repositoryList;
}
async function refreshGitHub(container, account) {
  try {
    const repositories = await loadRepositories(account);
    for (const label of container.querySelectorAll('[data-language]')) {
      const remote = repositories.find((r) => r.name === label.dataset.language);
      if (typeof remote?.language === 'string' && remote.language) label.textContent = remote.language;
    }
  } catch {
    // Os textos verificados do data.js permanecem disponíveis offline.
  }
}

let teardown;
// Renderiza as seções dinâmicas. Chamadas seguidas desfazem os ouvintes da renderização anterior.
export function renderSections(content) {
  teardown?.abort();
  teardown = new AbortController();
  const { signal } = teardown;
  document.getElementById('sobre').innerHTML = sectionAbout(content);
  const container = document.getElementById('sections');
  container.innerHTML = [
    sectionExperience(content),
    sectionCase(content),
    sectionProjects(content),
    sectionSkills(content),
    sectionEducation(content),
    sectionHobbies(content),
  ].join('');
  setupExperience(container.querySelector('#experiencia'), signal);
  setupCasePanels(container.querySelector('#bidxchange'), content.tcc, signal);
  setupSkills(container.querySelector('#skills'));
  const activities = container.querySelector('#mentorias');
  setupEventReader(activities, content.ui.education);
  setupGallery(activities, content.ui.education, signal);
  setupCerts(container.querySelector('#formacao'), content);
  setupMotion(container, signal);
  const projectsSection = container.querySelector('#projetos');
  const nearProjects = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      nearProjects.disconnect();
      refreshGitHub(container, content.githubAccount);
    }
  }, { rootMargin: '400px' });
  nearProjects.observe(projectsSection);
  signal.addEventListener('abort', () => nearProjects.disconnect());
}
