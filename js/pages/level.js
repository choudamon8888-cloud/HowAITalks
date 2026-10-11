// One page that can show ANY level from levels.js.

import { h, announce } from '../dom.js';
import * as ai from '../classifier.js';
import { createCameraBox } from '../ui/camerabox.js';
import { createConfidenceView } from '../ui/confidence.js';
import { LEVELS } from '../levels.js';
import { getMode, getClassNames, getAnswer, setAnswer, isLevelDone, setLevelDone } from '../state.js';
import { nextStep } from '../flow.js';
import { CLASSES_BEGINNER, CLASSES_EXPLORER } from '../config.js';

export function render(root, { levelId }) {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level) {
    root.append(h('h1', { tabindex: '-1' }, 'Level not found'), h('p', null, h('a', { class: 'btn', href: '#/home' }, '🏠 Home')));
    return { title: 'Not found', focus: 'h1' };
  }

  const n = getMode() === 'explorer' ? CLASSES_EXPLORER : CLASSES_BEGINNER;
  const next = nextStep(level.id);
  let cleanup = () => {};

  // 1. Challenge card
  const card = h('article', { class: 'card tint', 'aria-labelledby': 'mission-h' },
    h('h2', { id: 'mission-h' }, '🎯 Your mission'),
    h('p', null, h('strong', null, level.mission)),
    h('ol', { class: 'steps-list' }, level.steps.map((s) => h('li', null, s))),
    h('p', null, '💭 ', level.think),
    h('p', { class: 'small' }, '🃏 You need: ', level.cards, '. ',
      h('a', { href: 'printables/cards.html', target: '_blank', rel: 'noopener' }, 'Print the cards (opens a new tab)')),
  );

  // 2. Live test view
  let live;
  if (ai.isTrained()) {
    const cam = createCameraBox();
    const view = createConfidenceView();
    const stop = ai.startPredicting(cam.video, () => n, (conf) => view.update(getClassNames().slice(0, n), conf, getMode()));
    cam.start();
    cleanup = () => { stop(); cam.stop(); };
    live = h('div', { class: 'grid-2' },
      h('div', { class: 'card' }, cam.el),
      h('section', { class: 'card', 'aria-labelledby': 'see-h' }, h('h2', { id: 'see-h' }, '🔎 What does the computer see?'), view.el),
    );
  } else {
    live = h('div', { class: 'card' },
      h('h2', null, '🧠 The computer forgot!'),
      h('p', null, 'Computers in this challenge forget everything when the page reloads. That keeps your pictures private. Please teach it again.'),
      h('a', { class: 'btn', href: '#/teach' }, '🎓 Go to Teach Station'),
    );
  }

  // 3. Journal
  const doneBtn = h('button', { class: 'btn btn-big', type: 'button', onClick: finish });
  const hint = h('p', { class: 'small', id: 'done-hint' });
  doneBtn.setAttribute('aria-describedby', 'done-hint');
  const fields = level.prompts.map((p) => {
    const id = `prompt-${p.id}`;
    const area = h('textarea', { id, rows: '3' });
    area.value = getAnswer(level.id, p.id);
    area.addEventListener('input', () => { setAnswer(level.id, p.id, area.value); refreshDone(); });
    return { p, area, el: h('div', { class: 'prompt' }, h('label', { for: id }, p.text), area) };
  });

  function allAnswered() { return fields.every((f) => f.area.value.trim()); }
  function refreshDone() {
    const ok = allAnswered();
    const label = next ? `${next.icon} Done! Go to ${next.label}` : '✅ Done!';
    doneBtn.textContent = isLevelDone(level.id) ? `➡️ Go to ${next?.label ?? 'the end'}` : label;
    doneBtn.setAttribute('aria-disabled', ok || isLevelDone(level.id) ? 'false' : 'true');
    hint.textContent = ok || isLevelDone(level.id) ? '' : 'Answer every question to open the next step.';
  }
  function finish() {
    if (doneBtn.getAttribute('aria-disabled') === 'true') { announce('Answer every question to open the next step.'); return; }
    setLevelDone(level.id);
    if (next) location.hash = next.href;
  }
  refreshDone();

  const journal = h('section', { class: 'card', 'aria-labelledby': 'journal-h' },
    h('h2', { id: 'journal-h' }, '📝 My detective journal'),
    h('p', { class: 'small' }, 'Your words are saved only on this computer.'),
    fields.map((f) => f.el),
    h('div', { class: 'done-row' }, doneBtn, hint),
  );

  root.append(h('h1', { tabindex: '-1' }, `${level.icon} ${level.title}`), card, live, journal);
  return { title: level.title, focus: 'h1', cleanup: () => cleanup() };
}
