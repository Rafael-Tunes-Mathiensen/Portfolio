// Idioma da página e transição em pixels entre português e inglês.
const storageKey = 'rtm-lang';
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+<>/=';

export function initialLanguage(languages) {
  const requested = new URLSearchParams(location.search).get('lang');
  if (languages.includes(requested)) return requested;
  try {
    const saved = localStorage.getItem(storageKey);
    if (languages.includes(saved)) return saved;
  } catch {
    // Sem armazenamento local, o português continua como padrão.
  }
  return languages[0];
}

export function rememberLanguage(lang, fallback) {
  try {
    localStorage.setItem(storageKey, lang);
  } catch {
    // O idioma vale apenas nesta visita.
  }
  const url = new URL(location.href);
  if (lang === fallback) url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(history.state, '', url);
}

// Aplica os textos fixos do index.html marcados com data-i18n (conteúdo) e data-i18n-label (aria-label).
export function applyStaticText(texts) {
  for (const element of document.querySelectorAll('[data-i18n]')) {
    const text = texts[element.dataset.i18n];
    if (text !== undefined) element.textContent = text;
  }
  for (const element of document.querySelectorAll('[data-i18n-label]')) {
    const text = texts[element.dataset.i18nLabel];
    if (text !== undefined) element.setAttribute('aria-label', text);
  }
}

// Mantém a mesma seção no mesmo ponto da tela depois que os textos mudam de tamanho.
function scrollAnchor() {
  const sections = [...document.querySelectorAll('main > section, #sections > section')];
  const anchor = sections.find((section) => section.getBoundingClientRect().bottom > 80);
  if (!anchor) return () => {};
  const id = anchor.id;
  const offset = anchor.getBoundingClientRect().top;
  return () => {
    const target = document.getElementById(id);
    if (target) scrollTo({ top: scrollY + target.getBoundingClientRect().top - offset, behavior: 'instant' });
  };
}

// Embaralha e decodifica os títulos visíveis, como em um terminal.
let decodeRun = 0;
function decodeVisibleText() {
  const run = ++decodeRun;
  const selector = '.nav a, .hero__role, .hero__tagline, #availability, .button span, main h2, main h3, main h4, .folio-lead';
  const visible = [...document.querySelectorAll(selector)].filter((element) => {
    if (element.children.length) return false;
    const box = element.getBoundingClientRect();
    return box.bottom > 0 && box.top < innerHeight && box.width > 0;
  });
  for (const element of visible) {
    const final = element.textContent;
    const duration = Math.min(700, 260 + final.length * 9);
    const begin = performance.now();
    function frame(now) {
      if (run !== decodeRun) return;
      const progress = Math.min(1, (now - begin) / duration);
      const settled = Math.floor(final.length * progress);
      element.textContent = final.slice(0, settled) + [...final.slice(settled)]
        .map((char) => (char === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)]))
        .join('');
      if (progress < 1) requestAnimationFrame(frame);
      else element.textContent = final;
    }
    requestAnimationFrame(frame);
  }
}

let switching = false;
// Troca o idioma: a página antiga sobe e desfoca, a nova entra nítida e os títulos se decodificam.
// Usa a View Transitions API quando existe; senão, a mesma ideia com animações nos blocos principais.
// Com movimento reduzido, a troca é imediata.
export async function switchLanguage(apply, { reduced }) {
  if (switching) return;
  switching = true;
  decodeRun++;
  const root = document.documentElement;
  const update = () => {
    const restore = scrollAnchor();
    apply();
    restore();
  };
  try {
    if (reduced) {
      update();
      return;
    }
    if (document.startViewTransition) {
      root.classList.add('is-switching-language');
      const transition = document.startViewTransition(update);
      transition.updateCallbackDone.then(decodeVisibleText, () => {});
      await transition.finished.catch(() => {});
      return;
    }
    const blocks = [document.querySelector('main'), document.querySelector('.footer')].filter(Boolean);
    await Promise.all(blocks.map((block) => block.animate(
      [{ opacity: 1, filter: 'blur(0)', transform: 'none' }, { opacity: 0, filter: 'blur(6px)', transform: 'translateY(-10px)' }],
      { duration: 220, easing: 'ease-in', fill: 'forwards' },
    ).finished));
    update();
    decodeVisibleText();
    await Promise.all(blocks.map((block) => block.animate(
      [{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(14px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
      { duration: 420, easing: 'cubic-bezier(.2, .8, .2, 1)' },
    ).finished));
    blocks.forEach((block) => block.getAnimations().forEach((animation) => animation.cancel()));
  } finally {
    root.classList.remove('is-switching-language');
    switching = false;
  }
}
