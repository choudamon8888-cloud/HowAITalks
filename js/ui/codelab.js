// Shared pieces for the "AI games" pages. Each game lets kids PLAY with a tiny
// AI, then PROGRAM it by editing small bits of real-looking code (change a word,
// a number, or a short list) and pressing Run. Everything is offline and
// CSP-safe — the "AI" is just hand-written rules in the page, no network.

import { h } from '../dom.js';
import { icon, chip } from './icons.js';

// Decorative SVG wrapper (screen readers skip it).
export const art = (markup, cls = 'mi-art') => {
  const s = document.createElement('span');
  s.className = cls;
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = markup;
  return s;
};

// A content panel with an icon chip in its heading.
export const card = (id, name, title, ...body) =>
  h('section', { class: 'panel', style: { 'margin-top': '20px' }, 'aria-labelledby': id },
    h('h2', { id, class: 'hd' }, chip(name), title),
    body);

// ── Dark code-block pieces ──
export const codeBox = (...lines) => h('div', { class: 'at-code' }, lines);
export const line = (...nodes) => h('div', { class: 'at-code-line' }, nodes);
export const kw = (t) => h('span', { class: 'at-code-var' }, t);   // blue token
export const fn = (t) => h('span', { class: 'at-code-fn' }, t);    // yellow token
export const com = (t) => h('div', { class: 'at-code-line at-code-com' }, t); // grey comment line

// Editable word box inside code.
export function val(value, opts = {}) {
  const attrs = {
    type: 'text', class: 'at-code-val', value, maxlength: String(opts.max || 16),
    spellcheck: 'false', 'aria-label': opts.aria || 'editable word',
  };
  if (opts.width) attrs.style = { width: opts.width };
  return h('input', attrs);
}

// Editable number box inside code.
export function num(value, opts = {}) {
  return h('input', {
    type: 'number', class: 'at-code-val at-code-num', value: String(value),
    min: String(opts.min ?? 0), max: String(opts.max ?? 99),
    'aria-label': opts.aria || 'editable number',
  });
}

export function runBtn(label, onClick) {
  const b = h('button', { type: 'button', class: 'btn at-run' }, icon('player-play'), ' ' + label);
  b.addEventListener('click', onClick);
  return b;
}

export const out = () => h('div', { class: 'at-output', role: 'status', 'aria-live': 'polite' });
export const note = (...kids) => h('p', { class: 'at-note' }, kids);

// A confidence/strength bar (same look as the Sun/Fish classifier).
export function bar(pct, label, strong) {
  return h('div', { class: 'wm-opt', style: { cursor: 'default' } },
    h('div', { class: 'wm-opt-top' },
      h('span', { class: 'wm-word' }, label),
      h('span', { class: 'wm-pct' }, pct + '%')),
    h('span', { class: 'wm-bar' },
      h('span', { class: 'wm-bar-fill', style: { width: pct + '%', background: strong ? 'var(--blue)' : '#93c5fd' } })));
}

// "Try this" challenge callout wrapper.
export const challenge = (...kids) =>
  h('div', { class: 'at-challenge' }, h('span', { class: 'at-chal-tag' }, icon('bulb'), ' Challenge'), kids);
