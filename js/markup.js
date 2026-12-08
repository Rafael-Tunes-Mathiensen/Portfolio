// Pequenos geradores de HTML compartilhados pelas seções.
const shapes = {
  folder: 'M3 7h7l2 2h9v10H3z M3 7V5h7l2 2h7v2',
  arrow: 'M6 18 18 6M6 6h12v12',
  next: 'm9 5 7 7-7 7',
  back: 'm15 5-7 7 7 7',
  close: 'm6 6 12 12M18 6 6 18',
  pause: 'M9 5v14M15 5v14',
  play: 'M8 5l11 7-11 7z',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5m-4-12-2 14',
  download: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  diagram: 'M3 4h7v5H3zM14 4h7v5h-7zM14 15h7v5h-7zM6.5 9v8.5H14M17.5 9v6',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  realtime: 'M3 12h4l2.5-6 5 12 2.5-6h4',
};

export function icon(name) {
  return `<svg class="folio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shapes[name]}"/></svg>`;
}

export function link(label, url, kind = '') {
  return `<a class="folio-link ${kind}" href="${url}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow')}</a>`;
}

export function tags(items) {
  return items.map((item) => `<li>${item}</li>`).join('');
}

// Troca {chave} pelos valores informados, como em "Foto {n} de {total}".
export function format(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
}
