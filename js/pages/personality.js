// Game 2 — Persona Bot. Play: pick a "brain" (what the AI was trained on) and
// hear how its personality changes. Program: edit a brain's word list, then make
// your own brain. Teaches that an AI only knows what it was trained on (data).

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';
import { art, card, codeBox, line, kw, com, val, runBtn, out, note, challenge } from '../ui/codelab.js';

const BRAINS = {
  pirate: { label: '🏴‍☠️ Pirate', lines: ['Arrr, ahoy matey!', 'Shiver me timbers — treasure ahead!', 'Yo-ho-ho, hoist the sails!'] },
  chef: { label: '🍳 Chef', lines: ['Add a pinch of salt, oui!', 'This soup needs more basil!', 'Bon appétit, my friend!'] },
  dino: { label: '🦕 Dino', lines: ['ROAAAR! Stomp stomp!', 'Me want big leafy snack!', 'Rawr means hello!'] },
};

function buildPlay() {
  const speech = h('div', { class: 'at-output', role: 'status', 'aria-live': 'polite' }, 'Pick a brain, then ask it something.');
  const pickRow = h('div', { class: 'pick-row' });
  Object.entries(BRAINS).forEach(([key, b]) => {
    const btn = h('button', { type: 'button', class: 'pick' }, b.label);
    btn.addEventListener('click', () => {
      pickRow.querySelectorAll('.pick').forEach((p) => p.classList.remove('on'));
      btn.classList.add('on');
      speech.textContent = '🤖 “' + b.lines[Math.floor(Math.random() * b.lines.length)] + '”';
    });
    pickRow.append(btn);
  });
  return h('section', { class: 'panel', 'aria-labelledby': 'play-h' },
    h('h2', { id: 'play-h', class: 'hd' }, chip('mood-happy'), 'Play: pick the AI’s brain'),
    h('p', null, 'The same robot sounds totally different depending on what it “read”. Tap a brain, then tap again for another answer.'),
    pickRow, speech);
}

function buildProgram() {
  // Edit the pirate brain's words.
  const a = val('arrr', { width: '6em' }), b = val('matey', { width: '6em' }), c = val('treasure', { width: '7em' });
  const o1 = out();
  const run1 = runBtn('Run the brain', () => {
    const list = [a.value.trim() || 'arrr', b.value.trim() || 'matey', c.value.trim() || 'treasure'];
    o1.textContent = '🏴‍☠️ “' + list[0] + '! I love ' + list[1] + ' and ' + list[2] + '!”';
  });

  // Make your own brain.
  const name = val('Space', { width: '7em', aria: 'brain name' });
  const w1 = val('zoom', { width: '6em' }), w2 = val('stars', { width: '6em' }), w3 = val('rocket', { width: '6em' });
  const oc = out();
  const runC = runBtn('Make it talk', () => {
    const n = name.value.trim() || 'Space';
    const list = [w1.value.trim() || 'zoom', w2.value.trim() || 'stars', w3.value.trim() || 'rocket'];
    oc.textContent = '🤖 ' + n + ' bot says: “' + list[0] + '! ' + list[1] + '? ' + list[2] + '!”';
  });

  return card('prog-h', 'keyboard', 'Now program a brain',
    h('p', null, 'A “brain” is really just a list of words the AI learned. Change the words and watch the personality change.'),

    h('p', { class: 'at-step' }, '1. Edit the pirate’s words:'),
    codeBox(
      com('# words the pirate brain knows'),
      line(kw('pirate'), ' = ["', a, '", "', b, '", "', c, '"]')),
    run1, o1,
    note('Swap “treasure” for “parrot” and run it again. The AI can only talk about words in its list — change the data, change the AI.'),

    challenge(
      h('p', null, 'Build your ', h('b', null, 'own'), ' brain — give it a name and three words:'),
      codeBox(
        line(kw('name'), ' = "', name, '"'),
        line(kw('words'), ' = ["', w1, '", "', w2, '", "', w3, '"]')),
      runC, oc));
}

const HERO = `
<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
  <g font-size="54" text-anchor="middle">
    <circle cx="90" cy="110" r="48" fill="#e8f0ff" stroke="#1d1d1f" stroke-width="3"/><text x="90" y="128">🏴‍☠️</text>
    <circle cx="210" cy="110" r="48" fill="#fef3c7" stroke="#1d1d1f" stroke-width="3"/><text x="210" y="128">🍳</text>
    <circle cx="330" cy="110" r="48" fill="#dcfce7" stroke="#1d1d1f" stroke-width="3"/><text x="330" y="128">🦕</text>
  </g>
</svg>`;

export function render(root) {
  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('personality')),
    h('h1', { tabindex: '-1' }, 'Persona Bot: AI learns from data'),

    h('section', { class: 'mi-hero', 'aria-labelledby': 'p-hero-h' },
      h('div', null,
        h('h2', { id: 'p-hero-h' }, 'An AI only knows what it read.' ),
        h('p', null, 'Feed an AI pirate books and it talks like a pirate. Feed it recipes and it talks like a chef. The stuff you train it on is called its ', h('b', null, 'data'), ' — and you can change it.')),
      art(HERO)),

    buildPlay(),
    buildProgram(),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'If an AI only ever reads about one kind of thing, that is all it can talk about — and it can be unfair when it meets something new. Good AI needs ', h('b', null, 'lots of different data'), '.'),
      h('a', { class: 'btn', href: '#/mood' }, icon('arrow-right'), ' Next game: Mood Bot')),
  ));
  return { title: 'Persona Bot', focus: 'h1' };
}
