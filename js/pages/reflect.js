import { h } from '../dom.js';
import { LEVELS } from '../levels.js';
import { getAnswer, getReflect, setReflect } from '../state.js';

export function render(root, { onStartOver }) {
  const sections = LEVELS.map((level) =>
    h('section', { class: 'card', 'aria-labelledby': `r-${level.id}` },
      h('h2', { id: `r-${level.id}` }, `${level.icon} ${level.title}`),
      level.prompts.map((p) => {
        const text = getAnswer(level.id, p.id).trim();
        return h('div', { class: 'answer' },
          h('p', { class: 'q' }, p.text),
          h('p', { class: text ? 'a' : 'a empty' }, text || '(no answer yet)'));
      }),
    ));

  const big = [
    { key: 'learned', text: 'What did you learn about how a computer learns?' },
    { key: 'bias', text: 'Where could bias cause problems for real people?' },
  ].map(({ key, text }) => {
    const id = `reflect-${key}`;
    const area = h('textarea', { id, rows: '4' });
    area.value = getReflect(key);
    area.addEventListener('input', () => setReflect(key, area.value));
    return h('div', { class: 'prompt' }, h('label', { for: id }, text), area);
  });

  root.append(
    h('h1', { tabindex: '-1' }, '📝 Reflect'),
    h('p', { class: 'print-only' }, 'Name: ', h('span', { class: 'name-line' })),
    h('p', null, 'Here is everything you wrote. Read it. What do you notice?'),
    h('div', { class: 'no-print done-row', style: { 'margin-bottom': '24px' } },
      h('button', { class: 'btn btn-big', type: 'button', onClick: () => window.print() }, '🖨️ Print'),
      h('button', { class: 'btn btn-outline', type: 'button', onClick: onStartOver }, '🔄 Start over'),
    ),
    ...sections,
    h('section', { class: 'card tint', 'aria-labelledby': 'big-h' }, h('h2', { id: 'big-h' }, '💡 The big ideas'), big),
  );
  return { title: 'Reflect', focus: 'h1' };
}
