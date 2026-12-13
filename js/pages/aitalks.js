// How AI Talks: a reading + game page about language AI (the ChatGPT kind).
// Big idea: it does not "understand" — it guesses the next word from patterns.
// Two interactive pieces, both offline and CSP-safe (no network, no data saved):
//   1. The Word Machine — tap the AI's suggested next word and build a sentence,
//      with confidence bars like the Sun/Fish classifier.
//   2. "Now YOU program it" — change one value in a tiny program and run it, to
//      show that the computer just follows the exact words a human wrote.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';

// Decorative SVG wrapper (screen readers skip it; nearby words carry meaning).
const art = (markup, cls = 'mi-art') => {
  const span = document.createElement('span');
  span.className = cls;
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = markup;
  return span;
};

// A content panel with an icon chip in its heading.
const card = (id, name, title, ...body) =>
  h('section', { class: 'panel', style: { 'margin-top': '20px' }, 'aria-labelledby': id },
    h('h2', { id, class: 'hd' }, chip(name), title),
    body);

// ── The Word Machine ──────────────────────────────────────────────────────
// A tiny "next word" graph. Each node is a list of options; picking one moves
// to the node named in `go` (go: null ends the sentence). The percentages are
// the AI's pretend "how likely is this next word" — shown as bars.
const START = 'My robot likes to';
const WM = {
  v: [
    { w: 'eat', pct: 58, go: 'eat' },
    { w: 'dance', pct: 27, go: 'dance' },
    { w: 'explode', pct: 15, go: 'explode' },
  ],
  eat: [
    { w: 'pizza', pct: 55, go: 'pizza' },
    { w: 'socks', pct: 28, go: 'socks' },
    { w: 'homework', pct: 17, go: 'homework' },
  ],
  dance: [
    { w: 'wildly', pct: 50, go: 'wildly' },
    { w: 'in space', pct: 30, go: 'space' },
    { w: 'with a goat', pct: 20, go: 'goat' },
  ],
  explode: [
    { w: 'into glitter', pct: 52, go: 'glitter' },
    { w: 'loudly', pct: 30, go: 'loudly' },
    { w: 'politely', pct: 18, go: 'politely' },
  ],
  // Endings (go: null stops the sentence).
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
      h('span', { class: 'wm-opt-top' },
        h('span', { class: 'wm-word' }, opt.w),
        h('span', { class: 'wm-pct' }, opt.pct + '%')),
      h('span', { class: 'wm-bar' }, h('span', { class: 'wm-bar-fill', style: { width: opt.pct + '%' } })));
    btn.addEventListener('click', () => {
      picked.push(opt.w);
      words.textContent = picked.join(' ') + ' ';
      renderOpts(opt.go);
    });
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
    caret.hidden = true;
    opts.hidden = true;
    finish.textContent = '';
    finish.append(
      h('p', { class: 'wm-finish-say' }, '🤖 “' + START + ' ' + picked.join(' ') + '.”'),
      h('p', { class: 'wm-finish-why' },
        h('b', null, 'That is all ChatGPT does. '),
        'It never knew what a robot IS — it just kept picking words that usually come next. A really good guessing game!'),
      (() => {
        const again = h('button', { type: 'button', class: 'btn wm-again' }, icon('rotate-2'), ' Build another one');
        again.addEventListener('click', reset);
        return again;
      })());
    finish.hidden = false;
  }

  function reset() {
    picked.length = 0;
    words.textContent = '';
    caret.hidden = false;
    finish.hidden = true;
    opts.hidden = false;
    renderOpts('v');
  }

  renderOpts('v');

  return h('section', { class: 'panel wm', 'aria-labelledby': 'wm-h' },
    h('h2', { id: 'wm-h', class: 'hd' }, chip('brain'), 'Game: the Word Machine'),
    h('p', null, 'Build a sentence with the AI. Each time, it shows the words it thinks could come next — longer bar means “more likely”. Pick any one and watch what happens.'),
    h('div', { class: 'wm-screen' }, sentence),
    opts,
    finish);
}

// ── Change the code ───────────────────────────────────────────────────────
// A tiny program with ONE editable value. Run it and the robot "says" the line.
function buildCodeBox() {
  const input = h('input', {
    type: 'text', class: 'at-code-val', value: 'happy', maxlength: '14',
    spellcheck: 'false', 'aria-label': 'the feeling word',
  });
  const output = h('div', { class: 'at-output', role: 'status', 'aria-live': 'polite' });
  const note = h('p', { class: 'at-note', hidden: true },
    'You changed one value — and the robot said something new. That is all coding is: giving the computer the exact words to follow.');

  const run = h('button', { type: 'button', class: 'btn at-run' }, icon('player-play'), ' Run it');
  run.addEventListener('click', () => {
    const val = (input.value || '').trim() || 'happy';
    output.textContent = '🤖 “I feel ' + val + ' today!”';
    note.hidden = false;
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') run.click(); });

  return h('section', { class: 'panel', style: { 'margin-top': '20px' }, 'aria-labelledby': 'code-h' },
    h('h2', { id: 'code-h', class: 'hd' }, chip('keyboard'), 'Now YOU program it'),
    h('p', null, 'An AI is made of code — instructions a person wrote. Here is a tiny program. Change the word in the box, then press ', h('b', null, 'Run it'), '.'),
    h('div', { class: 'at-code' },
      h('div', { class: 'at-code-line' },
        h('span', { class: 'at-code-var' }, 'feeling'), ' = "', input, '"'),
      h('div', { class: 'at-code-line' },
        h('span', { class: 'at-code-fn' }, 'robot.say'), '("I feel " + ',
        h('span', { class: 'at-code-var' }, 'feeling'), ')')),
    run,
    output,
    note);
}

// ── Illustration ──────────────────────────────────────────────────────────
const HERO = `
<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
  <g>
    <line x1="78" y1="92" x2="78" y2="64" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="78" cy="58" r="8" fill="#fbbf24" stroke="#1d1d1f" stroke-width="3"/>
    <rect x="30" y="92" width="96" height="84" rx="18" fill="#e8f0ff" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="58" cy="126" r="10" fill="#1d1d1f"/>
    <circle cx="98" cy="126" r="10" fill="#1d1d1f"/>
    <circle cx="61" cy="123" r="3" fill="#fff"/>
    <circle cx="101" cy="123" r="3" fill="#fff"/>
    <path d="M54 152 q24 16 48 0" fill="none" stroke="#1d1d1f" stroke-width="3" stroke-linecap="round"/>
  </g>
  <path d="M150 42 h278 a16 16 0 0 1 16 16 v108 a16 16 0 0 1 -16 16 h-242 l-30 26 v-26 h-6 a16 16 0 0 1 -16 -16 v-108 a16 16 0 0 1 16 -16 z" fill="#fff" stroke="#1d1d1f" stroke-width="3"/>
  <text x="172" y="82" font-family="sans-serif" font-size="22" font-weight="800" fill="#1d1d1f">The cat sat on the...</text>
  <g font-family="sans-serif" font-size="13" font-weight="700">
    <g transform="translate(172,100)">
      <rect x="0" y="0" width="248" height="20" rx="6" fill="#eef1f6"/>
      <rect x="0" y="0" width="174" height="20" rx="6" fill="#2563eb"/>
      <text x="10" y="15" fill="#fff">mat</text><text x="224" y="15" fill="#fff" text-anchor="end">70%</text>
    </g>
    <g transform="translate(172,126)">
      <rect x="0" y="0" width="248" height="20" rx="6" fill="#eef1f6"/>
      <rect x="0" y="0" width="60" height="20" rx="6" fill="#60a5fa"/>
      <text x="10" y="15" fill="#1d1d1f">moon</text><text x="238" y="15" fill="#5f5f66" text-anchor="end">18%</text>
    </g>
    <g transform="translate(172,152)">
      <rect x="0" y="0" width="248" height="20" rx="6" fill="#eef1f6"/>
      <rect x="0" y="0" width="34" height="20" rx="6" fill="#93c5fd"/>
      <text x="10" y="15" fill="#1d1d1f">pizza</text><text x="238" y="15" fill="#5f5f66" text-anchor="end">12%</text>
    </g>
  </g>
</svg>`;

export function render(root) {
  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, 'Step 2 of 4'),
    h('h1', { tabindex: '-1' }, 'How AI talks'),

    h('section', { class: 'mi-hero', 'aria-labelledby': 'at-hero-h' },
      h('div', null,
        h('h2', { id: 'at-hero-h' }, 'The AI you chat with is a guessing machine.'),
        h('p', null, 'Chatbots like ChatGPT do not really “understand” you. They read a huge pile of writing, then guess which word should come next — over and over. Let us see it happen, then peek at the code that makes it work.')),
      art(HERO)),

    card('what-h', 'robot', 'What is it really doing?',
      h('p', null, 'When you type to a chatbot, it is not thinking like a person. It is playing a giant game of ', h('b', null, '“guess the next word.”')),
      h('p', null, 'It learned the game by reading billions of sentences, so it knows that after “peanut butter and” the word “jelly” is very likely. It picks likely words so fast that it ', h('em', null, 'sounds'), ' like it understands — but it is still just guessing.')),

    buildWordMachine(),

    buildCodeBox(),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'The AI never knew what the words ', h('em', null, 'mean'), '. It just picked words that usually go together. That is powerful — and it is also why it can be wrong.'),
      h('p', null, 'Sometimes it guesses words that sound sure and correct… but are totally made up. Up next, see what happens when AI uses that same trick to make ', h('b', null, 'fake information'), '.'),
      h('a', { class: 'btn', href: '#/falseinfo', style: { 'margin-top': '6px' } }, icon('arrow-right'), ' Go to False Info')),
  ));
  return { title: 'How AI talks', focus: 'h1' };
}
