// Shows what the computer thinks.
// Beginner mode: a face and a friendly sentence.   Explorer mode: exact percentages.

import { h, announce } from '../dom.js';
import { SURE, THINK } from '../config.js';

export function createConfidenceView() {
  const face = h('div', { class: 'conf-face', 'aria-hidden': 'true' }, '🤖');
  const sentence = h('p', { class: 'conf-sentence' }, 'Hold up a card to see what I think.');
  const bars = h('div', { class: 'conf-bars', 'aria-hidden': 'true' });
  const el = h('div', { class: 'conf' }, face, sentence, bars);

  let rows = [];
  let signature = '';
  let lastSpoken = '';
  let lastSpokenAt = 0;

  function ensureRows(names, showPct) {
    const sig = names.join('|') + showPct;
    if (sig === signature) return;
    signature = sig;
    rows = names.map((name) => {
      const fill = h('div', { class: 'bar-fill' });
      const pct = h('span', { class: 'bar-pct' });
      const row = h('div', { class: `bar-row${showPct ? '' : ' no-pct'}` },
        h('span', { class: 'bar-label' }, name),
        h('div', { class: 'bar' }, fill),
        showPct ? pct : null,
      );
      return { row, fill, pct };
    });
    bars.replaceChildren(...rows.map((r) => r.row));
  }

  function update(names, conf, mode) {
    const explorer = mode === 'explorer';
    ensureRows(names, explorer);
    let top = 0;
    conf.forEach((c, i) => { if (c > conf[top]) top = i; });
    rows.forEach((r, i) => {
      r.fill.style.width = `${Math.round(conf[i] * 100)}%`;
      if (explorer) r.pct.textContent = `${Math.round(conf[i] * 100)}%`;
      r.row.classList.toggle('top', i === top);
    });

    const p = conf[top];
    let emoji, text;
    if (p >= SURE) { emoji = '😀'; text = `I’m sure! It’s ${names[top]}.`; }
    else if (p >= THINK) { emoji = '🙂'; text = `I think it’s ${names[top]}.`; }
    else { emoji = '🤔'; text = 'I’m not sure…'; }
    face.textContent = emoji;
    sentence.textContent = explorer ? `Best guess: ${names[top]} (${Math.round(p * 100)}% sure)` : text;

    // Tell screen readers about changes, but not too often.
    const spoken = text;
    const now = Date.now();
    if (spoken !== lastSpoken && now - lastSpokenAt > 2000) {
      announce(spoken);
      lastSpoken = spoken;
      lastSpokenAt = now;
    }
  }

  return { el, update };
}
