// Router: reads the #/page in the web address and shows the right page.

import { h, announce } from './dom.js';
import { renderProgress } from './ui/progress.js';
import { isUnlocked, currentStep, steps } from './flow.js';
import { getMode, setMode, resetAll } from './state.js';
import * as ai from './classifier.js';
import { CLASSES_BEGINNER } from './config.js';

import * as home from './pages/home.js';
import * as teach from './pages/teach.js';
import * as level from './pages/level.js';
import * as reflect from './pages/reflect.js';
import * as educator from './pages/educator.js';

const main = document.getElementById('main');
const nav = document.getElementById('progress');
const modeBtn = document.getElementById('mode-toggle');
let cleanup = null;

function parseRoute() {
  const [page, arg] = (location.hash || '#/home').replace(/^#\//, '').split('/');
  return { page: page || 'home', arg };
}

function lockedPage(stepKey) {
  const want = steps().find((s) => s.key === stepKey);
  const go = currentStep();
  main.append(
    h('h1', { tabindex: '-1' }, '🔒 Not yet!'),
    h('p', null, `${want?.label ?? 'This step'} opens after you finish the step before it.`),
    h('p', null, h('a', { class: 'btn', href: go.href }, `${go.icon} Go to ${go.label}`)),
  );
  return { title: 'Locked', focus: 'h1' };
}

function show() {
  if (cleanup) { cleanup(); cleanup = null; }
  const { page, arg } = parseRoute();
  main.replaceChildren();

  let result;
  let stepKey = null;
  if (page === 'teach') { stepKey = 'teach'; result = teach.render(main); }
  else if (page === 'level') { stepKey = arg; result = isUnlocked(arg) ? level.render(main, { levelId: arg }) : lockedPage(arg); }
  else if (page === 'reflect') { stepKey = 'reflect'; result = isUnlocked('reflect') ? reflect.render(main, { onStartOver: startOver }) : lockedPage('reflect'); }
  else if (page === 'educator') result = educator.render(main);
  else result = home.render(main);

  cleanup = result.cleanup || null;
  renderProgress(nav, stepKey);
  document.title = result.title === 'How AI Sees' ? result.title : `${result.title} — How AI Sees`;
  const target = main.querySelector(result.focus || 'h1');
  (target || main).focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderMode() {
  const explorer = getMode() === 'explorer';
  modeBtn.setAttribute('aria-pressed', String(explorer));
  modeBtn.textContent = explorer ? '🔬 Explorer mode: on' : '🌱 Beginner mode';
  modeBtn.title = explorer ? 'Switch to Beginner mode (emoji faces)' : 'Switch to Explorer mode (exact numbers, 3 cards)';
}

modeBtn.addEventListener('click', () => {
  const next = getMode() === 'explorer' ? 'beginner' : 'explorer';
  setMode(next);
  if (next === 'beginner') ai.clearClass(CLASSES_BEGINNER); // Explorer's 3rd card is dropped
  renderMode();
  show();
  announce(next === 'explorer' ? 'Explorer mode on.' : 'Beginner mode on.');
});

function startOver() {
  if (!confirm('Start over? This erases your journal and the computer’s training on this computer.')) return;
  if (cleanup) { cleanup(); cleanup = null; }
  resetAll();
  ai.reset();
  if (location.hash === '#/home') show(); else location.hash = '#/home';
  renderMode();
  announce('Everything was erased. You can start fresh.');
}
document.getElementById('start-over').addEventListener('click', startOver);

document.addEventListener('progress-changed', () => renderProgress(nav, parseRoute().arg || parseRoute().page));
window.addEventListener('hashchange', show);
renderMode();
show();
