// Teach station: record pictures for each class, then press Train.

import { h, announce } from '../dom.js';
import * as ai from '../classifier.js';
import { createCameraBox } from '../ui/camerabox.js';
import { createConfidenceView } from '../ui/confidence.js';
import { getMode, getClassNames, setClassName, setTeachDone } from '../state.js';
import { CLASSES_BEGINNER, CLASSES_EXPLORER, MIN_EXAMPLES, GOAL_EXAMPLES, RECORD_EVERY_MS } from '../config.js';
import { LEVELS } from '../levels.js';

export function render(root) {
  const mode = getMode();
  const n = mode === 'explorer' ? CLASSES_EXPLORER : CLASSES_BEGINNER;
  const cam = createCameraBox();
  const view = createConfidenceView();
  const stoppers = [];
  let stopPredicting = null;

  const status = h('p', { class: 'notice', role: 'status' }, '🧠 Loading the computer’s brain… (only the first time)');
  const results = h('div', { class: 'card tint', hidden: !ai.isTrained() },
    h('h2', null, '🔎 What does the computer see?'),
    h('p', null, 'Hold up each card. Does it guess right? You can keep adding pictures any time.'),
    view.el,
    h('p', null, h('a', { class: 'btn', href: `#/level/${LEVELS[0].id}` }, `➡️ Go to ${LEVELS[0].short}`)),
  );
  const trainHint = h('p', { class: 'small', id: 'train-hint' }, `Take at least ${MIN_EXAMPLES} pictures of every card first.`);
  const trainBtn = h('button', { class: 'btn btn-big', type: 'button', 'aria-describedby': 'train-hint', onClick: train }, '🧠 Train');

  const classes = Array.from({ length: n }, (_, i) => buildClass(i));
  const classGrid = h('div', null, classes.map((c) => c.el));

  function buildClass(i) {
    const inputId = `class-name-${i}`;
    const input = h('input', {
      type: 'text', id: inputId, value: getClassNames()[i], maxlength: '14',
      onInput: (e) => { setClassName(i, e.target.value.trim() || `Card ${i + 1}`); refreshAll(); },
    });
    const fill = h('div', { class: 'meter-fill' });
    const info = h('p', { class: 'count' });
    const rec = h('button', { class: 'btn btn-big', type: 'button', style: { 'touch-action': 'none' } }, '🔴 Hold to record');
    const clear = h('button', { class: 'btn btn-small btn-outline', type: 'button', onClick: () => { ai.clearClass(i); refreshAll(); announce(`${getClassNames()[i]} pictures cleared.`); } }, '🗑️ Clear');
    stoppers.push(makeRecorder(rec, i));
    const el = h('section', { class: 'card class-card', 'aria-labelledby': `h-class-${i}` },
      h('h3', { id: `h-class-${i}` }, `🃏 Card ${i + 1}`),
      h('label', { for: inputId }, 'Name:'), input,
      h('div', { class: 'meter', 'aria-hidden': 'true' }, fill),
      info,
      h('div', { class: 'row' }, rec, clear),
    );
    return { el, fill, info, rec };
  }

  // "Hold to record" works with mouse, finger, and the keyboard (hold Space or Enter).
  function makeRecorder(btn, i) {
    let timer = null;
    const tick = () => {
      if (!cam.isLive() || !ai.addExample(cam.video, i)) { stop(); return; }
      refreshCounts();
    };
    function start() {
      if (timer || !ai.isLoaded()) return;
      btn.classList.add('recording');
      tick();
      timer = setInterval(tick, RECORD_EVERY_MS);
    }
    function stop() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
      btn.classList.remove('recording');
      announce(`${getClassNames()[i]} now has ${ai.counts(n)[i]} pictures.`);
    }
    const isKey = (e) => e.key === ' ' || e.key === 'Enter';
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); btn.setPointerCapture?.(e.pointerId); start(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => btn.addEventListener(ev, stop));
    btn.addEventListener('keydown', (e) => { if (isKey(e)) { e.preventDefault(); if (!e.repeat) start(); } });
    btn.addEventListener('keyup', (e) => { if (isKey(e)) { e.preventDefault(); stop(); } });
    btn.addEventListener('blur', stop);
    return () => { clearInterval(timer); timer = null; };
  }

  function refreshCounts() {
    const counts = ai.counts(n);
    const names = getClassNames();
    classes.forEach((c, i) => {
      c.fill.style.width = `${Math.min(100, (counts[i] / GOAL_EXAMPLES) * 100)}%`;
      const mood = counts[i] >= GOAL_EXAMPLES ? '🌟 Great!' : counts[i] >= MIN_EXAMPLES ? '🙂 Good!' : '🌱 Need more';
      c.info.textContent = mode === 'explorer' ? `📸 Pictures of ${names[i]}: ${counts[i]}` : mood;
      c.rec.setAttribute('aria-label', `Hold to record ${names[i]}`);
      c.rec.setAttribute('aria-disabled', ai.isLoaded() ? 'false' : 'true');
    });
    const ready = ai.isLoaded() && counts.every((c) => c >= MIN_EXAMPLES);
    trainBtn.setAttribute('aria-disabled', ready ? 'false' : 'true');
    trainBtn.textContent = ai.isTrained() ? '🧠 Train again' : '🧠 Train';
  }
  const refreshAll = refreshCounts;

  function train() {
    if (trainBtn.getAttribute('aria-disabled') === 'true') {
      announce(`Take at least ${MIN_EXAMPLES} pictures of every card first.`);
      return;
    }
    ai.markTrained();
    setTeachDone();
    results.hidden = false;
    beginPredicting();
    refreshCounts();
    announce('Trained! Hold up a card to see what the computer thinks.');
    results.querySelector('h2').scrollIntoView({ block: 'nearest' });
  }

  function beginPredicting() {
    if (stopPredicting) return;
    stopPredicting = ai.startPredicting(cam.video, () => n, (conf) => view.update(getClassNames().slice(0, n), conf, getMode()));
  }

  root.append(
    h('h1', { tabindex: '-1' }, '🎓 Teach Station'),
    h('p', null, 'Hold a card straight in front of the camera, in normal room light, with a plain background. Hold the red button down while you take pictures.'),
    status,
    h('div', { class: 'grid-2' },
      h('div', null, h('div', { class: 'card' }, cam.el)),
      h('div', null, classGrid),
    ),
    h('div', { class: 'card center' }, trainBtn, trainHint),
    results,
  );

  refreshCounts();
  cam.start();
  ai.loadAI().then(() => {
    status.hidden = true;
    refreshCounts();
    if (ai.isTrained()) beginPredicting();
  }).catch(() => {
    status.textContent = '😕 I could not load the AI files. Please reload the page.';
  });

  return {
    title: 'Teach Station',
    focus: 'h1',
    cleanup() {
      stoppers.forEach((s) => s());
      if (stopPredicting) stopPredicting();
      cam.stop();
    },
  };
}
