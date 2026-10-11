// The progress bar across the top: Teach → Lighting → Angles → Clutter → Never Seen → Reflect

import { h } from '../dom.js';
import { steps, isUnlocked } from '../flow.js';

export function renderProgress(nav, currentKey) {
  const items = steps().map((s) => {
    const unlocked = isUnlocked(s.key);
    const done = s.isDone();
    const current = s.key === currentKey;
    const icon = !unlocked ? '🔒' : done ? '✅' : s.icon;
    const cls = ['step', current && 'current', done && !current && 'done', !unlocked && 'locked'].filter(Boolean).join(' ');
    const label = [h('span', { 'aria-hidden': 'true' }, icon), h('span', null, s.label)];
    const status = !unlocked ? ' (locked)' : done ? ' (finished)' : '';
    const el = unlocked
      ? h('a', { class: cls, href: s.href, 'aria-current': current ? 'step' : null }, label)
      : h('span', { class: cls, 'aria-disabled': 'true' }, label);
    el.append(h('span', { class: 'sr-only' }, status));
    return h('li', null, el);
  });
  nav.replaceChildren(h('ol', null, items));
}
