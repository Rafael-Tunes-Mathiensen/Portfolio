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

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Cobre a tela com pixels, troca o conteúdo e revela a página de novo.
function pixelCover(caption) {
  const canvas = document.createElement('canvas');
  canvas.className = 'lang-transition';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const width = innerWidth;
  const height = innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);
  const styles = getComputedStyle(document.documentElement);
  const color = (name) => styles.getPropertyValue(name).trim();
  const palette = { bg: color('--bg'), panel: color('--panel'), accent: color('--accent'), violet: color('--violet') };
  const size = Math.max(28, Math.round(Math.min(width, height) / 14));
  const cells = [];
  for (let y = 0; y < height; y += size) {
    for (let x = 0; x < width; x += size) {
      // A onda começa no botão de idioma, no canto superior direito.
      const distance = Math.hypot(width - x, y) / Math.hypot(width, height);
      const roll = Math.random();
      cells.push({
        x, y,
        start: distance * 0.65 + Math.random() * 0.35,
        fill: roll > 0.93 ? palette.accent : roll > 0.86 ? palette.violet : roll > 0.5 ? palette.panel : palette.bg,
      });
    }
  }
  function draw(progress, revealing) {
    ctx.clearRect(0, 0, width, height);
    for (const cell of cells) {
      const local = Math.min(1, Math.max(0, (progress - cell.start * 0.6) / 0.4));
      const amount = revealing ? 1 - local : local;
      if (amount <= 0) continue;
      const inset = (1 - amount) * size * 0.5;
      ctx.fillStyle = revealing && amount > 0.6 ? palette.bg : cell.fill;
      ctx.fillRect(cell.x + inset, cell.y + inset, size - inset * 2 + 0.5, size - inset * 2 + 0.5);
    }
    if (!revealing && progress > 0.75) {
      ctx.globalAlpha = Math.min(1, (progress - 0.75) * 4);
      ctx.fillStyle = palette.accent;
      ctx.font = '500 15px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(caption, width / 2, height / 2);
      ctx.globalAlpha = 1;
    }
  }
  function run(duration, revealing) {
    return new Promise((resolve) => {
      const begin = performance.now();
      function frame(now) {
        const progress = Math.min(1, (now - begin) / duration);
        draw(progress, revealing);
        if (progress < 1) requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }
  return {
    cover: () => run(420, false),
    reveal: () => run(460, true).then(() => canvas.remove()),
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
// Troca o idioma com a transição. Com movimento reduzido, a troca é imediata.
export async function switchLanguage(apply, { reduced, caption }) {
  if (switching) return;
  switching = true;
  decodeRun++;
  try {
    const restore = scrollAnchor();
    if (reduced) {
      apply();
      restore();
      return;
    }
    const transition = pixelCover(caption);
    await transition.cover();
    apply();
    restore();
    await wait(90);
    await transition.reveal();
    decodeVisibleText();
  } finally {
    switching = false;
  }
}
