// Álbum de fotos dos encontros e leitor de relatos das atividades.
import { format, icon } from './markup.js';

export function galleryMarkup(gallery, ui) {
  if (!gallery.length) return '';
  return `<section class="gallery" aria-labelledby="gallery-title" aria-roledescription="${ui.carousel}">
    <div class="gallery__header"><h4 id="gallery-title">${ui.album}</h4>
      <div class="gallery__thumbs" role="group" aria-label="${ui.choosePhoto}">
        ${gallery.map((photo, i) => `<button class="gallery__thumb" type="button" aria-controls="gallery-stage" aria-label="${format(ui.photoLabel, { n: i + 1 })} ${photo.alt}" aria-current="${i === 0}">
          <img src="${photo.thumb}" loading="lazy" decoding="async" alt="">
        </button>`).join('')}
      </div>
    </div>
    <div id="gallery-stage" class="gallery__stage" tabindex="0" role="group" aria-label="${ui.stageLabel}">
      ${gallery.map((photo, i) => `<div class="gallery__slide${i === 0 ? ' is-current' : ''}" aria-hidden="${i !== 0}">
        <img class="gallery__wash" loading="lazy" src="${photo.src}" alt="">
        <img class="gallery__photo" loading="lazy" src="${photo.src}" alt="${photo.alt}" draggable="false">
      </div>`).join('')}
    </div>
    <div class="gallery__controls">
      <button type="button" data-prev aria-controls="gallery-stage" aria-label="${ui.previousPhoto}">${icon('back')}</button>
      <button type="button" data-gallery-pause aria-pressed="false" aria-label="${ui.pause}" title="${ui.pause}">${icon('pause')}</button>
      <button type="button" data-next aria-controls="gallery-stage" aria-label="${ui.nextPhoto}">${icon('next')}</button>
      <span class="gallery__status" aria-live="polite" aria-atomic="true">${format(ui.photoOf, { n: 1, total: gallery.length })}</span>
    </div>
    </section>`;
}

export function eventsMarkup(events, ui) {
  return `<div class="events__timeline"><div class="events__reader" role="region" aria-label="${ui.reportsLabel}">
    <div class="events__list">${events.map((e) => `<article class="event"><div class="folio-meta">${[e.category, e.date].filter(Boolean).join(' · ')}</div><h4>${e.title}</h4>${e.org ? `<strong>${e.org}</strong>` : ''}<p>${e.body}</p></article>`).join('')}</div>
    <div class="events__controls">
      <div class="events__progress"><span data-event-position role="status"></span><progress aria-label="${ui.progress}"></progress></div>
      <button type="button" data-event-back aria-label="${ui.previousReport}">${icon('back')}</button>
      <button type="button" data-event-next aria-label="${ui.nextReport}">${icon('next')}</button>
    </div></div></div>`;
}

export function setupEventReader(section, ui) {
  const cards = [...section.querySelectorAll('.event')];
  const previous = section.querySelector('[data-event-back]');
  const next = section.querySelector('[data-event-next]');
  const position = section.querySelector('[data-event-position]');
  const progress = section.querySelector('progress');
  let index = 0;
  function showCard() {
    cards.forEach((card, i) => { card.hidden = i !== index; });
    position.textContent = format(ui.reportOf, { n: index + 1, total: cards.length });
    progress.max = cards.length;
    progress.value = index + 1;
    previous.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index >= cards.length - 1));
  }
  previous.addEventListener('click', () => {
    if (index > 0) { index--; showCard(); }
  });
  next.addEventListener('click', () => {
    if (index < cards.length - 1) { index++; showCard(); }
  });
  showCard();
}

export function setupGallery(section, ui, signal) {
  const album = section.querySelector('.gallery');
  if (!album) return;
  const options = { signal };
  const slides = [...album.querySelectorAll('.gallery__slide')];
  const thumbs = [...album.querySelectorAll('.gallery__thumb')];
  const stage = album.querySelector('.gallery__stage');
  const status = album.querySelector('.gallery__status');
  const pause = album.querySelector('[data-gallery-pause]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let inView = false;
  let hovered = false;
  let timer;
  let active = 0;
  function schedule() {
    clearTimeout(timer);
    pause.hidden = motion.matches || slides.length < 2;
    if (signal.aborted || pause.hidden || paused || !inView || hovered || document.hidden ||
        album.contains(document.activeElement) || document.body.classList.contains('motion-paused')) return;
    timer = setTimeout(() => select(active + 1, true), 6000);
  }
  function select(index, automatic = false) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const selected = i === active;
      slide.classList.toggle('is-current', selected);
      slide.setAttribute('aria-hidden', String(!selected));
      thumbs[i].setAttribute('aria-current', String(selected));
    });
    status.setAttribute('aria-live', automatic ? 'off' : 'polite');
    status.textContent = format(ui.photoOf, { n: active + 1, total: slides.length });
    schedule();
  }
  pause.onclick = () => {
    paused = !paused;
    const label = paused ? ui.resume : ui.pause;
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', label);
    pause.title = label;
    pause.innerHTML = icon(paused ? 'play' : 'pause');
    schedule();
  };
  album.addEventListener('pointerenter', (event) => { hovered = event.pointerType === 'mouse'; schedule(); });
  album.addEventListener('pointerleave', () => { hovered = false; schedule(); });
  album.addEventListener('focusin', schedule);
  album.addEventListener('focusout', () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule, options);
  document.addEventListener('portfolio-motion', schedule, options);
  motion.addEventListener('change', schedule, options);
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    schedule();
  }, { threshold: 0.35 });
  observer.observe(stage);
  signal.addEventListener('abort', () => {
    observer.disconnect();
    clearTimeout(timer);
  });
  schedule();
  album.querySelector('[data-prev]').onclick = () => select(active - 1);
  album.querySelector('[data-next]').onclick = () => select(active + 1);
  thumbs.forEach((thumb, i) => { thumb.onclick = () => select(i); });
  album.addEventListener('keydown', (event) => {
    const destination = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    select(destination);
    if (thumbs.includes(event.target)) thumbs[active].focus();
  });
  let start;
  stage.addEventListener('pointerdown', (event) => {
    if (event.isPrimary && event.button === 0) {
      start = { x: event.clientX, y: event.clientY };
      stage.setPointerCapture(event.pointerId);
    }
  });
  stage.addEventListener('pointercancel', () => { start = null; });
  stage.addEventListener('pointerup', (event) => {
    if (!start || !event.isPrimary) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) select(active + (dx < 0 ? 1 : -1));
  });
}
