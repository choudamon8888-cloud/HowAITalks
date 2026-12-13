// Game 1 — the Word Machine. Play: tap the AI's suggested next word and build a
// silly sentence (confidence bars like the classifier). Program: change a word,
// edit the AI's word list, then a build challenge. Teaches that a chatbot just
// guesses the next word from patterns — and that its "brain" is a list you can edit.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';
import { art, card, codeBox, line, kw, fn, com, val, runBtn, out, note, challenge } from '../ui/codelab.js';

// ── The tap-to-build word graph ──
const START = 'My robot likes to';
const WM = {
  v: [{ w: 'eat', pct: 58, go: 'eat' }, { w: 'dance', pct: 27, go: 'dance' }, { w: 'explode', pct: 15, go: 'explode' }],
  eat: [{ w: 'pizza', pct: 55, go: 'pizza' }, { w: 'socks', pct: 28, go: 'socks' }, { w: 'homework', pct: 17, go: 'homework' }],
  dance: [{ w: 'wildly', pct: 50, go: 'wildly' }, { w: 'in space', pct: 30, go: 'space' }, { w: 'with a goat', pct: 20, go: 'goat' }],
  explode: [{ w: 'into glitter', pct: 52, go: 'glitter' }, { w: 'loudly', pct: 30, go: 'loudly' }, { w: 'politely', pct: 18, go: 'politely' }],
  pizza: [{ w: 'for breakfast', pct: 60, go: null }, { w: 'on Mars', pct: 25, go: null }, { w: 'again', pct: 15, go: null }],
  socks: [{ w: 'very fast', pct: 54, go: null }, { w: 'forever', pct: 28, go: null }, { w: 'sadly', pct: 18, go: null }],
  homework: [{ w: 'by mistake', pct: 50, go: null }, { w: 'happily', pct: 30, go: null }, { w: 'with cheese', pct: 20, go: null }],
  wildly: [{ w: 'all night', pct: 55, go: null }, { w: 'on the moon', pct: 27, go: null }, { w: 'anyway', pct: 18, go: null }],
  space: [{ w: 'with aliens', pct: 52, go: null }, { w: 'quietly', pct: 30, go: null }, { w: 'somehow', pct: 18, go: null }],
  goat: [{ w: 'at noon', pct: 50, go: null }, { w: 'loudly', pct: 30, go: null }, { w: 'of course', pct: 20, go: null }],
  glitter: [{ w: 'everywhere', pct: 58, go: null }, { w: 'again', pct: 24, go: null }, { w: 'sadly', pct: 18, go: null }],
  loudly: [{ w: 'all day', pct: 54, go: null }, { w: 'on Tuesdays', pct: 28, go: null }, { w: 'somehow', pct: 18, go: null }],
  politely: [{ w: 'as always', pct: 52, go: null }, { w: 'of course', pct: 30, go: null }, { w: 'weirdly', pct: 18, go: null }],
};

function buildWordMachine() {
  const picked = [];
  const words = h('span', { class: 'wm-words' });
  const caret = h('span', { class: 'wm-caret' });
  const sentence = h('p', { class: 'wm-sentence' }, h('span', { class: 'wm-start' }, START + ' '), words, caret);
  const opts = h('div', { class: 'wm-opts' });
  const finish = h('div', { class: 'wm-finish', hidden: true });

  function optionButton(opt) {
    const btn = h('button', { type: 'button', class: 'wm-opt' },
      h('span', { class: 'wm-opt-top' }, h('span', { class: 'wm-word' }, opt.w), h('span', { class: 'wm-pct' }, opt.pct + '%')),
      h('span', { class: 'wm-bar' }, h('span', { class: 'wm-bar-fill', style: { width: opt.pct + '%' } })));
    btn.addEventListener('click', () => { picked.push(opt.w); words.textContent = picked.join(' ') + ' '; renderOpts(opt.go); });
    return btn;
  }
  function renderOpts(nodeId) {
    opts.textContent = '';
    const node = nodeId && WM[nodeId];
    if (!node) { showFinish(); return; }
    opts.append(h('p', { class: 'wm-prompt' }, 'The AI guesses the next word. Tap one:'));
    node.forEach((opt) => opts.append(optionButton(opt)));
  }
  function showFinish() {
    caret.hidden = true; opts.hidden = true; finish.textContent = '';
    finish.append(
      h('p', { class: 'wm-finish-say' }, '🤖 “' + START + ' ' + picked.join(' ') + '.”'),
      h('p', { class: 'wm-finish-why' }, h('b', null, 'That is all ChatGPT does. '),
        'It never knew what a robot IS — it just kept picking words that usually come next.'),
      (() => { const b = h('button', { type: 'button', class: 'btn wm-again' }, icon('rotate-2'), ' Build another one'); b.addEventListener('click', reset); return b; })());
    finish.hidden = false;
  }
  function reset() { picked.length = 0; words.textContent = ''; caret.hidden = false; finish.hidden = true; opts.hidden = false; renderOpts('v'); }
  renderOpts('v');

  return h('section', { class: 'panel wm', 'aria-labelledby': 'wm-h' },
    h('h2', { id: 'wm-h', class: 'hd' }, chip('brain'), 'Play: the Word Machine'),
    h('p', null, 'Build a sentence with the AI. Each time it shows the words it thinks could come next — longer bar means “more likely”. Pick any one.'),
    h('div', { class: 'wm-screen' }, sentence),
    opts, finish);
}

// ── Program it (gentle coding) ──
function buildProgram() {
  // Mini 1 — change one value.
  const w1 = val('pizza', { aria: 'the thing the robot likes' });
  const o1 = out();
  const run1 = runBtn('Run it', () => { o1.textContent = '🤖 “My robot likes ' + (w1.value.trim() || 'pizza') + '!”'; });
  w1.addEventListener('keydown', (e) => { if (e.key === 'Enter') run1.click(); });

  // Mini 2 — edit the AI's word list.
  const a = val('eat', { width: '6em' }), b = val('dance', { width: '6em' }), c = val('nap', { width: '6em' });
  const o2 = out();
  const run2 = runBtn('Run the list', () => {
    const list = [a.value.trim() || 'eat', b.value.trim() || 'dance', c.value.trim() || 'nap'];
    o2.textContent = '🤖 “My robot likes to ' + list.join(', ') + '!”';
  });

  // Challenge — add your own words.
  const you = val('zoom', { aria: 'your own word' });
  const oc = out();
  const runC = runBtn('Try it', () => {
    const word = you.value.trim() || 'zoom';
    oc.textContent = '🤖 “My robot likes to ' + word + ' with my pet!”';
  });

  return card('prog-h', 'keyboard', 'Now program the AI',
    h('p', null, 'An AI is just code — instructions a person wrote. Change the words in the boxes and press the buttons.'),

    h('p', { class: 'at-step' }, '1. Change one word:'),
    codeBox(
      line(kw('likes'), ' = "', w1, '"'),
      line(fn('robot.say'), '("My robot likes " + ', kw('likes'), ')')),
    run1, o1,

    h('p', { class: 'at-step' }, '2. Edit the AI’s word list — the words it can choose from:'),
    codeBox(
      com('# the robot’s brain: a list of words'),
      line(kw('words'), ' = ["', a, '", "', b, '", "', c, '"]')),
    run2, o2,
    note('Change a word in the list and run it again. The AI can only say words that are in its list — just like a real one can only use words it has seen.'),

    challenge(
      h('p', null, 'Add your ', h('b', null, 'own'), ' word so the robot can talk about your pet:'),
      codeBox(line(kw('my_word'), ' = "', you, '"')),
      runC, oc));
}

const HERO = `
<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
  <g>
    <line x1="78" y1="92" x2="78" y2="64" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="78" cy="58" r="8" fill="#fbbf24" stroke="#1d1d1f" stroke-width="3"/>
    <rect x="30" y="92" width="96" height="84" rx="18" fill="#e8f0ff" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="58" cy="126" r="10" fill="#1d1d1f"/><circle cx="98" cy="126" r="10" fill="#1d1d1f"/>
    <circle cx="61" cy="123" r="3" fill="#fff"/><circle cx="101" cy="123" r="3" fill="#fff"/>
    <path d="M54 152 q24 16 48 0" fill="none" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/>
  </g>
  <path d="M150 42 h278 a16 16 0 0 1 16 16 v108 a16 16 0 0 1 -16 16 h-242 l-30 26 v-26 h-6 a16 16 0 0 1 -16 -16 v-108 a16 16 0 0 1 16 -16 z" fill="#fff" stroke="#1d1d1f" stroke-width="3"/>
  <text x="172" y="82" font-family="sans-serif" font-size="22" font-weight="800" fill="#1d1d1f">The cat sat on the...</text>
  <g font-family="sans-serif" font-size="13" font-weight="700">
    <g transform="translate(172,100)"><rect width="248" height="20" rx="6" fill="#eef1f6"/><rect width="174" height="20" rx="6" fill="#2563eb"/><text x="10" y="15" fill="#fff">mat</text><text x="224" y="15" fill="#fff" text-anchor="end">70%</text></g>
    <g transform="translate(172,126)"><rect width="248" height="20" rx="6" fill="#eef1f6"/><rect width="60" height="20" rx="6" fill="#60a5fa"/><text x="10" y="15" fill="#1d1d1f">moon</text><text x="238" y="15" fill="#5f5f66" text-anchor="end">18%</text></g>
    <g transform="translate(172,152)"><rect width="248" height="20" rx="6" fill="#eef1f6"/><rect width="34" height="20" rx="6" fill="#93c5fd"/><text x="10" y="15" fill="#1d1d1f">pizza</text><text x="238" y="15" fill="#5f5f66" text-anchor="end">12%</text></g>
  </g>
</svg>`;

export function render(root) {
  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('aitalks')),
    h('h1', { tabindex: '-1' }, 'Word Bot: how AI talks'),

    h('section', { class: 'mi-hero', 'aria-labelledby': 'at-hero-h' },
      h('div', null,
        h('h2', { id: 'at-hero-h' }, 'A chatbot is a guessing machine.'),
        h('p', null, 'Chatbots like ChatGPT do not really “understand” you. They read a huge pile of writing, then guess which word should come next — over and over. Play with it, then change the code that makes it work.')),
      art(HERO)),

    buildWordMachine(),
    buildProgram(),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'The AI never knew what the words ', h('em', null, 'mean'), '. It just picked words that usually go together, from a list a human gave it. That is powerful — and it is also why it can be wrong.'),
      h('a', { class: 'btn', href: '#/personality' }, icon('arrow-right'), ' Next game: Persona Bot')),
  ));
  return { title: 'Word Bot', focus: 'h1' };
}
