// False Information: a reading + examples page about misinformation and
// deepfakes, with simple hand-drawn SVG illustrations. No camera, no data
// collected — just text and pictures the learner reads, plus "Real or fake?"
// examples that reveal an answer when opened.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';

// Wrap an SVG string in a decorative span (screen readers skip it; the words
// around it carry the meaning). Same trick icons.js uses.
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

// ── Quiz ────────────────────────────────────────────────────────────────
const QUIZ = [
  {
    q: 'What is a deepfake?',
    options: [
      { t: 'A real photo of a famous person', ok: false },
      { t: 'A fake video or voice of a real person, made by AI', ok: true },
      { t: 'A kind of camera', ok: false },
    ],
    why: 'A deepfake copies a real person’s face or voice so it looks like they said or did something they never did.',
  },
  {
    q: 'A video of a famous person says, “Send me your password and I’ll give you a prize!” What should you do?',
    options: [
      { t: 'Send it — it looks like really them', ok: false },
      { t: 'Stop, and check with a trusted adult', ok: true },
      { t: 'Share the video with friends', ok: false },
    ],
    why: 'Faces and voices can be faked. No real prize needs your password. Always check with a grown-up you trust.',
  },
  {
    q: 'Which is a common giveaway that a picture was made by AI?',
    options: [
      { t: 'The sky is blue', ok: false },
      { t: 'A hand with six fingers, or melty writing', ok: true },
      { t: 'The picture is colourful', ok: false },
    ],
    why: 'AI often gets hands, teeth, ears, and background text wrong. Look closely at the little details.',
  },
  {
    q: 'You see shocking news that makes you really angry. What is the best first step?',
    options: [
      { t: 'Share it fast so everyone knows', ok: false },
      { t: 'Check if a trusted news site says the same thing', ok: true },
      { t: 'Believe it — it feels true', ok: false },
    ],
    why: 'Fakes often try to make you angry or scared so you share without thinking. Strong feelings are a signal to slow down and check.',
  },
];

function buildQuiz() {
  let answered = 0, score = 0;
  const scoreEl = h('p', { class: 'mi-quiz-score', role: 'status', 'aria-live': 'polite' });

  const blocks = QUIZ.map((item, qi) => {
    const why = h('p', { class: 'mi-why', hidden: true });
    let done = false;
    const opts = item.options.map((opt) => {
      const btn = h('button', { type: 'button', class: 'mi-opt' },
        h('span', { class: 'mi-opt-mark' }), h('span', null, opt.t));
      btn.addEventListener('click', () => {
        if (done) return;
        done = true;
        answered++;
        if (opt.ok) score++;
        opts.forEach((b, i) => { b.disabled = true; if (item.options[i].ok) b.classList.add('is-correct'); });
        if (!opt.ok) btn.classList.add('is-wrong');
        why.textContent = (opt.ok ? 'Correct! ' : 'Not quite. ') + item.why;
        why.hidden = false;
        if (answered === QUIZ.length) {
          scoreEl.textContent = `You scored ${score} out of ${QUIZ.length}. `
            + (score === QUIZ.length ? 'Fake-spotting champion! Now try the mission below.' : 'Good start — now try the mission below.');
        }
      });
      return btn;
    });
    return h('div', { class: 'mi-q' },
      h('p', { class: 'mi-q-text' }, `${qi + 1}. ${item.q}`),
      h('div', { class: 'mi-opts' }, opts),
      why);
  });

  return h('section', { class: 'panel mi-quiz', style: { 'margin-top': '20px' }, 'aria-labelledby': 'quiz-h' },
    h('h2', { id: 'quiz-h', class: 'hd' }, chip('target-arrow'), 'Quick quiz: are you fake-proof?'),
    h('p', null, 'Answer these four questions, then launch the mission.'),
    blocks,
    scoreEl);
}

// A "Real or fake?" example: question first, answer revealed on open.
const example = (iconName, chipClass, question, verdictClass, verdictLabel, answer) => {
  const ic = icon(iconName);
  ic.classList.add(chipClass);
  return h('details', { class: 'mi-ex' },
    h('summary', null, ic, h('span', null, question)),
    h('p', { class: 'mi-a' },
      h('span', { class: `mi-verdict ${verdictClass}` }, verdictLabel),
      answer));
};

// ── Illustrations ─────────────────────────────────────────────────────────
const HERO = `
<svg viewBox="0 0 440 300" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(-5 150 150)">
    <rect x="52" y="66" width="176" height="156" rx="16" fill="#fff" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="104" cy="118" r="18" fill="#fbbf24"/>
    <path d="M52 182 q42 -40 86 -12 t90 -6 v62 h-176 z" fill="#2563eb" opacity=".16"/>
    <path d="M52 182 q42 -40 86 -12 t90 -6" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
    <circle cx="210" cy="82" r="16" fill="#16a34a"/>
    <path d="M203 82 l5 5 l9 -10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g transform="rotate(7 300 170)">
    <rect x="214" y="92" width="176" height="156" rx="16" fill="#fff" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="300" cy="150" r="30" fill="#e8f0ff" stroke="#2563eb" stroke-width="3"/>
    <rect x="250" y="142" width="100" height="8" rx="4" fill="#f472b6"/>
    <rect x="260" y="166" width="82" height="8" rx="4" fill="#22d3ee"/>
    <rect x="300" y="202" width="66" height="26" rx="13" fill="#1d1d1f"/>
    <text x="333" y="220" fill="#fff" font-size="14" font-weight="700" text-anchor="middle" font-family="sans-serif">AI</text>
    <circle cx="372" cy="106" r="16" fill="#dc2626"/>
    <path d="M366 100 l12 12 M378 100 l-12 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g>
    <g opacity=".45" stroke="#2563eb" stroke-width="1.4">
      <line x1="272" y1="138" x2="330" y2="138"/><line x1="272" y1="152" x2="330" y2="152"/><line x1="272" y1="166" x2="330" y2="166"/>
      <line x1="286" y1="122" x2="286" y2="180"/><line x1="300" y1="122" x2="300" y2="180"/><line x1="314" y1="122" x2="314" y2="180"/>
    </g>
    <circle cx="300" cy="152" r="42" fill="none" stroke="#1d1d1f" stroke-width="5" opacity=".9"/>
    <line x1="332" y1="184" x2="366" y2="218" stroke="#1d1d1f" stroke-width="8" stroke-linecap="round" opacity=".9"/>
  </g>
</svg>`;

const DEEPFAKE = `
<svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg">
  <g>
    <rect x="34" y="26" width="168" height="158" rx="18" fill="#fff" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="118" cy="92" r="32" fill="#e8f0ff" stroke="#2563eb" stroke-width="3"/>
    <path d="M82 162 a38 30 0 0 1 72 0" fill="#e8f0ff" stroke="#2563eb" stroke-width="3"/>
    <rect x="98" y="16" width="40" height="22" rx="11" fill="#2563eb"/>
    <text x="118" y="32" fill="#fff" font-size="13" font-weight="700" text-anchor="middle" font-family="sans-serif">A</text>
  </g>
  <circle cx="230" cy="105" r="26" fill="#1d1d1f"/>
  <text x="230" y="116" fill="#fff" font-size="30" font-weight="800" text-anchor="middle" font-family="sans-serif">?</text>
  <g>
    <rect x="258" y="26" width="168" height="158" rx="18" fill="#fff" stroke="#1d1d1f" stroke-width="3"/>
    <circle cx="342" cy="92" r="32" fill="#e8f0ff" stroke="#2563eb" stroke-width="3"/>
    <path d="M306 162 a38 30 0 0 1 72 0" fill="#e8f0ff" stroke="#2563eb" stroke-width="3"/>
    <rect x="322" y="16" width="40" height="22" rx="11" fill="#f472b6"/>
    <text x="342" y="32" fill="#fff" font-size="13" font-weight="700" text-anchor="middle" font-family="sans-serif">B</text>
  </g>
</svg>`;

const HAND = `
<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
  <rect x="96" y="112" width="128" height="92" rx="30" fill="#ffd9b8" stroke="#1d1d1f" stroke-width="3"/>
  <g fill="#ffd9b8" stroke="#1d1d1f" stroke-width="3">
    <rect x="102" y="56" width="20" height="72" rx="10"/>
    <rect x="126" y="42" width="20" height="86" rx="10"/>
    <rect x="150" y="38" width="20" height="90" rx="10"/>
    <rect x="174" y="46" width="20" height="82" rx="10"/>
    <rect x="198" y="60" width="20" height="68" rx="10"/>
    <rect x="66" y="128" width="42" height="18" rx="9" transform="rotate(-32 87 137)"/>
  </g>
  <circle cx="208" cy="92" r="27" fill="none" stroke="#dc2626" stroke-width="4"/>
  <text x="160" y="216" fill="#dc2626" font-size="16" font-weight="800" text-anchor="middle" font-family="sans-serif">Six fingers?!</text>
</svg>`;

const STATION = `
<svg viewBox="0 0 220 200" xmlns="http://www.w3.org/2000/svg">
  <g fill="#9fb4ff">
    <circle cx="22" cy="30" r="2"/><circle cx="192" cy="22" r="1.6"/><circle cx="60" cy="16" r="1.4"/>
    <circle cx="202" cy="92" r="2"/><circle cx="28" cy="150" r="1.6"/><circle cx="182" cy="162" r="1.6"/><circle cx="110" cy="24" r="1.4"/>
  </g>
  <g stroke="#3b57c4" stroke-width="2" fill="#16204a">
    <rect x="18" y="80" width="48" height="36" rx="3"/>
    <rect x="154" y="80" width="48" height="36" rx="3"/>
  </g>
  <g stroke="#3b57c4" stroke-width="1" opacity=".8">
    <line x1="42" y1="80" x2="42" y2="116"/><line x1="18" y1="98" x2="66" y2="98"/>
    <line x1="178" y1="80" x2="178" y2="116"/><line x1="154" y1="98" x2="202" y2="98"/>
  </g>
  <rect x="66" y="94" width="88" height="6" rx="3" fill="#6b7bbf"/>
  <rect x="84" y="72" width="52" height="50" rx="15" fill="#e8f0ff" stroke="#fff" stroke-width="2"/>
  <circle cx="110" cy="97" r="11" fill="#22d3ee"/>
  <rect x="103" y="56" width="14" height="18" rx="5" fill="#9fb4ff"/>
</svg>`;

export function render(root) {
  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('falseinfo')),
    h('h1', { tabindex: '-1' }, 'Fakes and false information'),

    // Hero
    h('section', { class: 'mi-hero', 'aria-labelledby': 'mi-hero-h' },
      h('div', null,
        h('h2', { id: 'mi-hero-h' }, 'Not everything you see is real.'),
        h('p', null, 'The same clever computers you just played with can also make fake pictures, copy voices, and write made-up stories that look real. Learn how they work — and how to spot them.')),
      art(HERO)),

    card('what-h', 'alert-triangle', 'What is false information?',
      h('p', null, 'False information is something that is not true but looks true. It comes in two kinds:'),
      h('ul', null,
        h('li', null, h('strong', null, 'Misinformation: '), 'a mistake someone shares without knowing it is wrong.'),
        h('li', null, h('strong', null, 'Disinformation: '), 'a lie someone makes on purpose to trick you.'),
      ),
      h('p', null, 'Both can spread very fast on the internet.')),

    card('ai-h', 'robot', 'AI makes fakes easy',
      h('p', null, 'New AI tools can make a fake photo, copy a voice, or write a whole fake story in seconds.'),
      h('p', null, h('strong', null, 'For example: '), 'type “a photo of a cat riding a dinosaur” and the computer draws a picture of something that never happened — and it can look real.'),
      h('p', null, 'Because it is so fast and cheap, there are more fakes around than ever before.')),

    card('deep-h', 'id-badge-2', 'Deepfakes: fake people',
      h('p', null, 'A deepfake is a fake video or voice of a real person. The AI copies their face and voice, so it looks like they said or did something they never did.'),
      h('figure', { class: 'mi-figure' },
        art(DEEPFAKE),
        h('figcaption', { class: 'mi-figcap' }, 'One of these people is real. The other is a deepfake. Often you cannot tell just by looking — that is exactly why they are dangerous.')),
      h('p', null, 'Someone could pretend to be a famous singer, a world leader — or even a friend or family member.'),
      h('div', { class: 'callout', style: { 'margin-top': '14px' } },
        h('b', null, 'Careful'),
        h('span', null, 'If a video or message asks you to send money, a password, or to keep a secret, stop and check with a real adult you trust.'))),

    card('spot-h', 'search', 'How to spot a fake',
      h('figure', { class: 'mi-figure' },
        art(HAND),
        h('figcaption', { class: 'mi-figcap' }, 'A classic giveaway: AI often draws hands, teeth, ears, or background writing wrong. Look closely!')),
      h('ul', null,
        h('li', null, h('strong', null, 'Look closely. '), 'AI pictures often get hands, teeth, ears, or background writing wrong.'),
        h('li', null, h('strong', null, 'Check the source. '), 'Who posted it? Is it a place you already trust?'),
        h('li', null, h('strong', null, 'Look somewhere else. '), 'If it were true, would a trusted news site say the same thing?'),
        h('li', null, h('strong', null, 'Notice your feelings. '), 'Fakes often try to make you scared, angry, or excited so you share without thinking.'),
        h('li', null, h('strong', null, 'Ask a grown-up '), 'whenever you are not sure.'),
      )),

    card('quiz-h', 'eye', 'Real or fake? You decide',
      h('p', null, 'Read each one, make a guess in your head, then open it to see the answer.'),
      h('div', { class: 'mi-grid' },
        example('robot', 'mi-ch-red',
          'A video shows a famous singer saying, “Everyone should buy this new coin today!”',
          'mi-v-fake', 'Fake',
          'A face and voice can be copied. Real stars rarely rush you to buy something. Check a trusted news site before believing it.'),
        example('photo', 'mi-ch-amber',
          'A photo shows a shark swimming down a flooded city street during a storm.',
          'mi-v-fake', 'Fake',
          'This same photo turns up after every big storm. The shark and the street are usually edited together or AI-made.'),
        example('alert-circle', 'mi-ch-red',
          'A message from a friend’s account says, “I’m stuck — send me a gift-card code, fast!”',
          'mi-v-check', 'Check it',
          'Accounts get copied or hacked. Call your friend or ask them in person before doing anything.'),
        example('circle-check', 'mi-ch-green',
          'You type in your school’s website yourself, and it lists the date of the next holiday.',
          'mi-v-real', 'Real',
          'You went straight to a source you trust, not a surprise message. Going to the real source is one of the best checks there is.'))),

    // Quiz — a quick check before the game.
    buildQuiz(),

    // Game slot — launches the AI Explorers: Mission Control space-station game.
    h('section', { class: 'mi-game', 'aria-labelledby': 'game-h' },
      art(STATION),
      h('div', null,
        h('span', { class: 'mi-pill' }, 'Mini-game'),
        h('h2', { id: 'game-h' }, 'AI Explorers: Mission Control'),
        h('p', null, 'Step aboard the space station and explore its rooms. One of them puts what you just learned to the test — can you tell what is real from what an AI made up?'),
        h('a', { class: 'btn', href: 'games/mission-control.html', target: '_blank', rel: 'noopener' },
          [icon('player-play'), ' Launch the game']))),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'Earlier you watched a computer squeeze brand-new things into the only buckets it knew. AI can also build brand-new fakes that look real.'),
      h('p', null, 'So the rule is the same: do not believe something just because it looks sure, or looks real. Check it — and let a human you trust help decide.')),
  ));
  return { title: 'False Information', focus: 'h1' };
}
