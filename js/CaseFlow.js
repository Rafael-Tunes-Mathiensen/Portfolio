// Painéis interativos do estudo de caso do BidXchange: fluxo animado e funcionalidades por perfil.
import { icon, tags } from './markup.js';

function caseDiagram(words, active = 0) {
  let drawing;
  if (active === 0) {
    drawing = `<g class="case-flow__source">
      <path fill="#304678" stroke="#a696c3" d="m41 94 56-30 56 30v7H41z"/><path stroke="#e1ccff" d="m46 93 51-26 51 26"/>
      <path stroke="#aa9cb8" fill="#20345b" d="M49 103h95v50H49zM42 153h108v7H42z"/><path stroke="#c7b8d6" stroke-width="6" d="M62 108v39m22-39v39m24-39v39m23-39v39"/>
      <circle cx="97" cy="85" r="4" fill="#b3c8ff"/></g>
      <path class="case-flow__wire" d="M151 125h42l20-20h28"/><path stroke="#c9d8ff" d="m232 99 8 6-8 6"/>
      <g class="case-flow__paper"><path fill="#263958" stroke="#725e86" d="M255 41h69l28 28v96h-97z"/>
      <path fill="#f2f0e6" stroke="#fffdf1" d="M246 34h70l27 27v94h-97z"/><path fill="#aab8d7" d="M316 34v27h27z"/>
      <text class="case-flow__ink" x="259" y="81">${words.quote}</text><path stroke="#81768e" stroke-width="3" d="M260 94h57m-57 11h66m-66 11h38"/>
      <g class="case-flow__stamp"><circle cx="337" cy="146" r="17" fill="#c9d8ff" stroke="#172019"/><path d="m330 146 5 5 9-11" stroke="#263420" stroke-width="3"/></g></g>`;
  } else if (active === 1) {
    const proposal = (x, y, rotation, index) => `<g transform="translate(${x} ${y}) rotate(${rotation})"><g class="case-flow__offer" style="--delay:${index * 65}ms">
      <rect width="108" height="52" rx="4" fill="#263958" stroke="#a896c4"/><path d="m10 12 5-3 5 3v6l-5 3-5-3z" fill="#b3c8ff"/>
      <text x="26" y="20">${words.proposal}</text><path d="M12 33h77m-77 8h45" stroke="#8d809e"/></g></g>`;
    drawing = `<path class="case-flow__wire" d="M157 48h38l28 40h29m-92 23h92m-103 48h47l28-31h28"/>
      ${proposal(47, 30, -5, 0)}${proposal(58, 78, 0, 1)}${proposal(41, 128, 4, 2)}
      <g class="case-flow__inbox"><path fill="#263958" stroke="#a996c6" d="m257 108 23-38h52l25 38v31l-11 9h-79l-10-9z"/>
      <path fill="#425e99" stroke="#c3aadf" d="M257 108h27l6 10h34l7-10h26"/><path class="case-flow__deposit" d="M307 42v48m-14-14 14 14 14-14" stroke="#c9d8ff" stroke-width="4"/></g>`;
  } else if (active === 2) {
    drawing = `<g class="case-flow__table"><rect x="51" y="37" width="296" height="111" rx="6" fill="#20345b" stroke="#9a89ac"/>
      <path d="M51 71h296M51 97h296M51 122h296M147 38v109m95-109v109" stroke="#594f67"/>
      <text x="64" y="59">${words.price}</text><text x="162" y="59">${words.term}</text><text x="255" y="59">${words.terms}</text>
      <g class="case-flow__criteria" stroke="#ad9fbf" stroke-width="4"><path d="M64 84h41m57 0h24m68 0h56M64 110h57m41 0h45m48 0h28M64 135h22m76 0h55m38 0h39"/></g></g>
      <g class="case-flow__ballot"><rect x="232" y="135" width="145" height="34" rx="5" fill="#c9d8ff"/>
      <path d="M243 146h11v11h-11z" stroke="#263420"/><path d="m245 151 2 2 5-5" stroke="#263420" stroke-width="1.7"/>
      <text class="case-flow__ink" x="261" y="157">${words.vote}</text></g>`;
  } else {
    drawing = `<g class="case-flow__message case-flow__message--first"><path d="M61 49h194v57H100l-24 18v-18H61z" fill="#263958" stroke="#b39bce"/>
      <circle cx="86" cy="76" r="10" fill="#b3c8ff"/><path d="M108 69h104m-104 13h71" stroke="#d8cce4" stroke-width="3"/></g>
      <g class="case-flow__message case-flow__message--reply"><path d="M156 101h185v49h-15v18l-25-18H156z" fill="#3c588d" stroke="#cddaff"/>
      <path d="M171 120h89m-89 12h59" stroke="#e1e9ff" stroke-width="3"/><circle cx="316" cy="126" r="9" fill="#bdcdf4"/></g>
      <g class="case-flow__lock"><rect x="238" y="31" width="124" height="32" rx="16" fill="#c9d8ff"/>
      <path stroke="#253520" d="M251 45h10v8h-10zm2 0v-3a3 3 0 0 1 6 0v3"/><text class="case-flow__ink" x="268" y="52">${words.chat}</text></g>`;
  }
  return `<svg class="case-flow__svg" viewBox="0 0 408 200" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
    <defs><pattern id="flow-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#a8bffa" opacity=".32"/></pattern></defs>
    <rect width="408" height="200" fill="url(#flow-grid)"/><path stroke="#8da3d6" d="M14 28V15h13m354 0h13v13M14 172v13h13m354 0h13v-13"/>
    ${drawing}</svg>`;
}

function audienceView(tcc, role) {
  return `<div class="case-audience__view"><p class="case-audience__question">${tcc.roleHeadlines[role]}</p><ul>${tags(tcc.audiences[role])}</ul></div>`;
}

export function casePanels(tcc, ui) {
  const audience = Object.keys(tcc.audiences);
  const position = (n) => String(n).padStart(2, '0') + ' / ' + String(tcc.steps.length).padStart(2, '0');
  return `<div class="case__panels"><div class="case-flow"><h3>${ui.flowTitle}</h3>
    <div class="case-flow__screen" id="flow-view"><div class="case-flow__screen-head"><span>${tcc.flow.label}</span><span data-step-position>${position(1)}</span></div><div class="case-flow__drawing">${caseDiagram(tcc.flow.illustration)}</div></div>
    <div class="case-flow__steps" role="group" aria-label="${ui.stepsLabel}">${tcc.steps.map(([s], i) => `<button type="button" data-step="${i}" aria-controls="flow-view" aria-pressed="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span aria-hidden="true">0${i + 1}</span>${s}</button>`).join('')}</div>
    <div class="case-flow__caption"><div aria-live="off" aria-atomic="true"><h4 data-step-title>${tcc.flow.scenes[0]}</h4><p id="flow-description">${tcc.steps[0][1]}</p></div>
    <div class="case-flow__arrows"><button type="button" data-flow-back aria-label="${ui.previousStep}" aria-disabled="true">${icon('back')}</button><button type="button" data-flow-next aria-label="${ui.nextStep}" aria-disabled="false">${icon('next')}</button></div></div></div>
    <div class="case-audience"><h3>${ui.audienceTitle}</h3><div class="folio-filters" role="tablist" aria-label="${ui.audienceLabel}">${audience.map((v, i) => `<button type="button" role="tab" id="aud-${i}" aria-selected="${i === 0}" aria-controls="aud-panel" tabindex="${i === 0 ? 0 : -1}">${v}</button>`).join('')}</div><div id="aud-panel" role="tabpanel" tabindex="0" aria-labelledby="aud-0">${audienceView(tcc, audience[0])}</div></div></div>`;
}

export function setupCasePanels(section, tcc, signal) {
  const options = { signal };
  const groups = Object.keys(tcc.audiences);
  const tabs = [...section.querySelectorAll('[role=tab]')];
  const panel = section.querySelector('[role=tabpanel]');
  function selectTab(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(index === i));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.innerHTML = audienceView(tcc, groups[index]);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(index));
    tab.addEventListener('keydown', (event) => {
      const keys = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      tabs[keys[event.key]].focus();
      selectTab(keys[event.key]);
    });
  });

  const flow = section.querySelector('.case-flow');
  const steps = [...flow.querySelectorAll('[data-step]')];
  const previous = flow.querySelector('[data-flow-back]');
  const next = flow.querySelector('[data-flow-next]');
  let current = 0;
  function showStep(index) {
    if (index < 0 || index >= steps.length || index === current) return;
    current = index;
    steps.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === current));
      button.tabIndex = i === current ? 0 : -1;
    });
    previous.setAttribute('aria-disabled', String(current === 0));
    next.setAttribute('aria-disabled', String(current === steps.length - 1));
    flow.querySelector('[data-step-position]').textContent =
      String(current + 1).padStart(2, '0') + ' / ' + String(steps.length).padStart(2, '0');
    flow.querySelector('.case-flow__drawing').innerHTML = caseDiagram(tcc.flow.illustration, current);
    flow.querySelector('[data-step-title]').textContent = tcc.flow.scenes[current];
    flow.querySelector('#flow-description').textContent = tcc.steps[current][1];
  }
  let timer;
  let visible = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function syncPlayback() {
    clearInterval(timer);
    const playing = !signal.aborted && visible && !document.hidden && !flow.contains(document.activeElement)
      && !reducedMotion.matches && !document.body.classList.contains('motion-paused');
    flow.querySelector('[aria-live]').setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing) timer = setInterval(() => showStep((current + 1) % steps.length), 5000);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    syncPlayback();
  }, { threshold: 0.35 });
  observer.observe(flow);
  signal.addEventListener('abort', () => {
    observer.disconnect();
    clearInterval(timer);
  });
  flow.addEventListener('focusin', syncPlayback);
  flow.addEventListener('focusout', () => queueMicrotask(syncPlayback));
  document.addEventListener('visibilitychange', syncPlayback, options);
  document.addEventListener('portfolio-motion', syncPlayback, options);
  reducedMotion.addEventListener('change', syncPlayback, options);
  steps.forEach((button, index) => button.addEventListener('click', () => showStep(index)));
  flow.querySelector('.case-flow__steps').addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: Math.max(0, current - 1),
      ArrowRight: Math.min(steps.length - 1, current + 1),
      Home: 0,
      End: steps.length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    showStep(destinations[event.key]);
    steps[current].focus();
  });
  previous.addEventListener('click', () => showStep(current - 1));
  next.addEventListener('click', () => showStep(current + 1));
}
