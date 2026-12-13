// Game 5 — Pattern Bot. Play: the AI continues a number pattern. Program: change
// the start and step numbers (variables) and watch the whole pattern change.
// Teaches that AI finds patterns in numbers, and that changing a variable changes
// everything that uses it.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';
import { art, card, codeBox, line, kw, com, num, runBtn, out, note, challenge } from '../ui/codelab.js';

function sequence(start, step, count = 6) {
  const list = [];
  for (let i = 0; i < count; i++) list.push(start + step * i);
  return list;
}

export function render(root) {
  // Play: reveal the next number.
  const revealOut = h('div', { class: 'at-output', role: 'status', 'aria-live': 'polite' }, '2, 4, 6, 8, … 🤔');
  const revealBtn = h('button', { type: 'button', class: 'btn' }, icon('player-play'), ' What comes next?');
  revealBtn.addEventListener('click', () => {
    revealOut.textContent = '🤖 2, 4, 6, 8, 10! The AI saw it was adding 2 each time.';
  });

  // Program: start + step.
  const startBox = num(2, { aria: 'start number', min: 0, max: 50 });
  const stepBox = num(2, { aria: 'step number', min: 1, max: 20 });
  const o1 = out();
  const run1 = runBtn('Run the pattern', () => {
    const start = Number(startBox.value) || 0;
    const step = Number(stepBox.value) || 1;
    o1.textContent = '🤖 ' + sequence(start, step).join(', ') + ', …';
  });

  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('patterns')),
    h('h1', { tabindex: '-1' }, 'Pattern Bot: AI loves patterns'),

    h('section', { class: 'mi-hero', 'aria-labelledby': 'pt-hero-h' },
      h('div', null,
        h('h2', { id: 'pt-hero-h' }, 'AI is a pattern-finding machine.'),
        h('p', null, 'Guessing the next word, the next pixel, the next number — it is all finding patterns. Here the AI continues number patterns. Then you will control it with two numbers called ', h('b', null, 'variables'), '.')),
      art(`<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"><g font-family="sans-serif" font-size="28" font-weight="800" fill="#1d1d1f"><text x="20" y="95">2</text><text x="70" y="95">4</text><text x="120" y="95">6</text><text x="170" y="95">8</text><text x="222" y="95" fill="#2563eb">?</text></g><g fill="none" stroke="#93c5fd" stroke-width="3"><path d="M30 60 q20 -25 40 0"/><path d="M80 60 q20 -25 40 0"/><path d="M130 60 q20 -25 40 0"/><path d="M180 60 q20 -25 40 0"/></g></svg>`)),

    h('section', { class: 'panel', 'aria-labelledby': 'play-h' },
      h('h2', { id: 'play-h', class: 'hd' }, chip('blocks'), 'Play: guess the pattern'),
      h('p', null, 'Look at the numbers. Can you guess the next one before the AI?'),
      revealBtn, revealOut),

    card('prog-h', 'keyboard', 'Now program the pattern',
      h('p', null, 'A ', h('b', null, 'variable'), ' is a box that holds a number. Change the two numbers and press Run — the whole pattern changes.'),
      codeBox(
        com('# where the pattern begins'),
        line(kw('start'), ' = ', startBox),
        com('# how much it jumps each time'),
        line(kw('step'), ' = ', stepBox),
        line(kw('pattern'), ' = count from ', kw('start'), ' by ', kw('step'))),
      run1, o1,
      note('Change just one number and six numbers change at once — that is the power of a variable. One box, used in lots of places.'),

      challenge(
        h('p', null, 'Make the Pattern Bot ', h('b', null, 'count by 5s'), ': set ', h('code', null, 'start = 5'), ' and ', h('code', null, 'step = 5'), ', then Run. You should get 5, 10, 15, 20, 25, 30. Now try counting by 10s!'))),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'Everything an AI does is finding and continuing patterns — in words, pictures, and numbers. Change the numbers it starts with, and you change what it makes. You just coded an AI! 🎉'),
      h('a', { class: 'btn', href: '#/falseinfo' }, icon('arrow-right'), ' Next: when AI makes things up')),
  ));
  return { title: 'Pattern Bot', focus: 'h1' };
}
