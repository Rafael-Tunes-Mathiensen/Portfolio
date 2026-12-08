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

// A experiência aparece como um editor: cada trabalho é um arquivo, em modo código ou resumo.
function experienceView(job, mode, ui) {
  if (mode === 'code') {
    const caret = '<span class="xp-ide__caret" aria-hidden="true"></span>';
    const last = job.code.length - 1;
    return `<div class="xp-ide__code">${job.code.map((line, i) => `<div style="--i:${i}"><span>${line || ' '}${i === last ? caret : ''}</span></div>`).join('')}</div>`;
  }
  return `<div class="xp-ide__summary">
    <p class="xp-ide__meta">${job.org} · ${job.period}</p>
    <h3>${job.role}</h3>
    <p>${job.summary}</p>
    ${job.points ? `<ul class="xp-ide__points">${tags(job.points)}</ul>` : ''}
    ${job.stack ? `<ul class="folio-chips">${tags(job.stack)}</ul>` : ''}
    ${job.link ? `<a class="folio-link xp-ide__link" href="${job.link[1]}">${job.link[0]}${icon('next')}</a>` : ''}
  </div>`;
}

function sectionExperience({ experience, ui }) {
  const t = ui.experience;
  const files = experience.map((job, i) => `<button class="xp-ide__file" type="button" role="tab" id="xp-file-${i}" aria-controls="xp-view" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-file="${i}">
      <i style="--badge:${job.badge.color}" aria-hidden="true">${job.badge.label}</i><span>${job.file}</span><small>${job.tag}</small>
    </button>`).join('');
  const first = experience[0];
  return `<section id="experiencia" class="folio-section xp"><div class="wrap"><h2>${t.title}</h2>
    <div class="xp-ide">
      <div class="xp-ide__bar">
        <span class="xp-ide__dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="xp-ide__path">${t.path}</span>
        <div class="xp-ide__modes" role="group" aria-label="${t.modes}">
          <button type="button" data-mode="code" aria-pressed="true">&lt;/&gt; ${t.code}</button>
          <button type="button" data-mode="summary" aria-pressed="false">≡ ${t.summary}</button>
        </div>
      </div>
      <div class="xp-ide__side"><p aria-hidden="true">${t.explorer}</p><div role="tablist" aria-label="${t.files}" aria-orientation="vertical">${files}</div></div>
      <div class="xp-ide__main">
        <div class="xp-ide__tabs" aria-hidden="true"><span data-xp-tab>${first.file}</span></div>
        <div class="xp-ide__view" id="xp-view" role="tabpanel" aria-labelledby="xp-file-0" tabindex="0">${experienceView(first, 'code', ui)}</div>
        <div class="xp-ide__status" aria-hidden="true"><span data-xp-language>${first.language}</span><span>UTF-8</span><span data-xp-line>${format(t.line, { n: first.code.length })}</span></div>
      </div>
    </div>
  </div></section>`;
}

function setupExperience(section, { experience, ui }, signal) {
  const t = ui.experience;
  const files = [...section.querySelectorAll('.xp-ide__file')];
  const modes = [...section.querySelectorAll('[data-mode]')];
  const view = section.querySelector('.xp-ide__view');
  let current = 0;
  let mode = 'code';
  function render() {
    const job = experience[current];
    files.forEach((file, i) => {
      file.setAttribute('aria-selected', String(i === current));
      file.tabIndex = i === current ? 0 : -1;
    });
    modes.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    view.setAttribute('aria-labelledby', files[current].id);
    view.innerHTML = experienceView(job, mode, ui);
    section.querySelector('[data-xp-tab]').textContent = job.file;
    section.querySelector('[data-xp-language]').textContent = mode === 'code' ? job.language : t.summary;
    section.querySelector('[data-xp-line]').textContent = format(t.line, { n: job.code.length });
  }
  files.forEach((file, i) => file.addEventListener('click', () => { current = i; render(); }));
  section.querySelector('[role=tablist]').addEventListener('keydown', (event) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next;
    if (event.key in keys) next = (current + keys[event.key] + files.length) % files.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = files.length - 1;
    else return;
    event.preventDefault();
    current = next;
    render();
    files[current].focus();
  });
  modes.forEach((button) => button.addEventListener('click', () => { mode = button.dataset.mode; render(); }));
  // O código só começa a ser "digitado" quando o editor aparece na tela.
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.add('is-visible');
    observer.disconnect();
  }, { threshold: 0.3 });
  observer.observe(section.querySelector('.xp-ide'));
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
  if (type === 'pizza')
    return `<svg viewBox="0 0 480 180" aria-hidden="true"><g fill="none" stroke="currentColor" opacity=".35"><path d="M0 150q40-18 80 0t80 0 80 0 80 0 80 0 80 0M0 170q40-18 80 0t80 0 80 0 80 0 80 0 80 0"/></g><g fill="none" stroke="currentColor" stroke-linecap="round" opacity=".45"><path d="M118 70q-8-12 0-24t0-24M362 74q-8-12 0-24t0-24M384 92q-6-9 0-18t0-18"/></g><g transform="translate(163 13) scale(4.8)" shape-rendering="crispEdges"><path d="M2 1h28v1h-28z" fill="#e6ad6a"/><path d="M2 2h28v1h-28zM2 3h28v1h-28z" fill="#c98a4b"/><path d="M2 4h28v1h-28zM1 2h1v2h-1zM30 2h1v2h-1z" fill="#8f5a2c"/><path d="M2 5h1v1h-1zM29 5h1v1h-1zM3 6h1v1h-1zM28 6h1v1h-1zM3 7h1v1h-1zM28 7h1v1h-1zM4 8h1v1h-1zM27 8h1v1h-1zM4 9h1v1h-1zM27 9h1v1h-1zM5 10h1v1h-1zM26 10h1v1h-1zM6 11h1v1h-1zM25 11h1v1h-1zM6 12h1v1h-1zM25 12h1v1h-1zM7 13h1v1h-1zM24 13h1v1h-1zM7 14h1v1h-1zM24 14h1v1h-1zM8 15h1v1h-1zM23 15h1v1h-1zM8 16h1v1h-1zM23 16h1v1h-1zM9 17h1v1h-1zM22 17h1v1h-1zM10 18h1v1h-1zM21 18h1v1h-1zM10 19h1v1h-1zM21 19h1v1h-1zM11 20h1v1h-1zM20 20h1v1h-1zM11 21h1v1h-1zM20 21h1v1h-1zM12 22h1v1h-1zM19 22h1v1h-1zM12 23h1v1h-1zM19 23h1v1h-1zM13 24h1v1h-1zM18 24h1v1h-1zM14 25h1v1h-1zM17 25h1v1h-1zM14 26h1v1h-1zM17 26h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM15 28h1v1h-1zM16 28h1v1h-1z" fill="#d99a2b"/><path d="M3 5h26v1h-26zM4 6h24v1h-24zM4 7h24v1h-24zM5 8h22v1h-22zM5 9h22v1h-22zM6 10h20v1h-20zM7 11h18v1h-18zM7 12h18v1h-18zM8 13h16v1h-16zM8 14h16v1h-16zM9 15h14v1h-14zM9 16h14v1h-14zM10 17h12v1h-12zM11 18h10v1h-10zM11 19h10v1h-10zM12 20h8v1h-8zM12 21h8v1h-8zM13 22h6v1h-6zM13 23h6v1h-6zM14 24h4v1h-4zM15 25h2v1h-2zM15 26h2v1h-2z" fill="#f4c65a"/><path d="M7 7h3v3h-3zM18 8h3v3h-3zM12 14h3v3h-3zM19 14h3v3h-3zM14 21h3v3h-3z" fill="#c8412f"/><path d="M7 7h1v1h-1zM18 8h1v1h-1zM12 14h1v1h-1zM19 14h1v1h-1zM14 21h1v1h-1z" fill="#e0644f"/><path d="M23 7h2v1h-2zM9 12h2v1h-2zM16 18h2v1h-2z" fill="#b6f06a"/></g></svg>`;
  return `<svg viewBox="0 0 480 180" aria-hidden="true"><g fill="none" stroke="currentColor" opacity=".4"><path d="m0 153 70-47 47 30 87-59 60 42 80-53 136 94M0 173l80-39 42 19 79-45 69 34 77-47 133 75"/></g><g transform="translate(185 13) scale(4)" shape-rendering="crispEdges"><path d="M25 1h5v6h-2v4h-3v3h-3v3h-3v3h-3v3h-3l-2-2v-3h3v-3h3v-3h3V9h3V6h2z" fill="#d9d5ff"/><path d="M28 4h2v3h-2v4h-3v3h-3v3h-3v3h-3v3h-3v-3h3v-3h3v-3h3v-3h3V8h3z" fill="#a39fef"/><path d="M7 17h3v3h3v3h3v3h-3v-2h-3v-3H7z" fill="#c8fa78"/><path d="M8 23h3v3H8v3H5v-3h3zM3 28h3v3H3z" fill="#a293e2"/></g></svg>`;
}

function sectionProjects({ projects, ui }) {
  const t = ui.projects;
  const external = 'target="_blank" rel="noopener noreferrer"';
  const card = (p) => `<article class="project-card tilt">
      <div class="project-art project-art--${p.art}">${projectArt(p.art)}</div>
      <div class="project-card__body">
        <span class="folio-meta"${p.live ? '' : ` data-language="${p.repo}"`}>${p.language}</span>
        <h3><a class="project-card__main" href="${p.live || p.url}" ${external}>${p.name}</a>${icon('arrow')}</h3>
        <p>${p.description}</p>
        <div class="project-card__links">${p.live ? `<a href="${p.live}" ${external}>${t.live}${icon('arrow')}</a>` : ''}<a href="${p.url}" ${external}>${t.code}${icon('arrow')}</a></div>
      </div>
    </article>`;
  return `<section id="projetos" class="folio-section"><div class="wrap"><h2>${t.title}</h2><div class="project-grid">${projects.map(card).join('')}</div></div></section>`;
}

function sectionSkills({ skills, ui }) {
  const t = ui.skills;
  const usage = Object.entries(skills.usage);
  const tile = (name) => {
    const used = usage.filter(([, { items }]) => items.includes(name));
    const logo = skills.logos[name];
    // Sem extensão, o nome aponta para um SVG; ícones de programas vêm em PNG.
    const file = logo && (logo.includes('.') ? logo : logo + '.svg');
    const mark = logo
      ? `<span class="stack-tile__mark stack-tile__mark--${logo.split('.')[0]}"><img src="./assets/tecnologias/${file}" width="34" height="34" alt="" loading="lazy" decoding="async"></span>`
      : `<span class="stack-tile__mark">${icon('code')}</span>`;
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
  setupExperience(container.querySelector('#experiencia'), content, signal);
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
