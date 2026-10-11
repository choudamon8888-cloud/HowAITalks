import { h } from '../dom.js';

export function render(root) {
  const link = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text);
  root.append(
    h('h1', { tabindex: '-1' }, '🍎 For Educators'),
    h('p', null, 'How AI Sees is a 60–75 minute workshop for learners aged 9–12. Students teach a webcam classifier, then try to make it fail and explain why. The big idea: AI only learns from the examples it is given, so narrow examples cause errors and bias.'),
    h('section', { class: 'card', 'aria-labelledby': 'print-h' },
      h('h2', { id: 'print-h' }, '🖨️ Printables'),
      h('p', null, 'These open in a new tab. Print the cards in colour on Letter paper.'),
      h('ul', null,
        h('li', null, link('printables/guide.html', '📘 Facilitator guide'), ' — setup, timing, questions, troubleshooting'),
        h('li', null, link('printables/cards.html', '🃏 Picture cards'), ' — the training and mystery cards the webcam looks at, plus the Busy Background sheet'),
        h('li', null, link('printables/challenges.html', '🎯 Challenge cards'), ' — one per level, with lines to write answers on paper'),
      ),
    ),
    h('section', { class: 'card', 'aria-labelledby': 'priv-h' },
      h('h2', { id: 'priv-h' }, '🔒 Privacy'),
      h('ul', null,
        h('li', null, 'Everything runs in the browser. There is no server, login or analytics.'),
        h('li', null, 'Webcam pictures are never uploaded or saved. The computer keeps only numbers about each picture, in memory, until the page is closed.'),
        h('li', null, 'Journal answers are saved in this browser’s localStorage only. The “Start over” button erases them.'),
        h('li', null, 'The page’s security rules (Content-Security-Policy) block it from contacting any other website.'),
      ),
      h('p', null, h('strong', null, 'Shared laptops: '), 'ask each new group to press “Start over” before they begin.'),
    ),
    h('section', { class: 'card', 'aria-labelledby': 'lic-h' },
      h('h2', { id: 'lic-h' }, '📄 License'),
      h('p', null, 'The lesson text, cards and guide are licensed under ',
        h('a', { href: 'https://creativecommons.org/licenses/by/4.0/', target: '_blank', rel: 'noopener noreferrer' }, 'Creative Commons Attribution 4.0 (CC BY 4.0)'),
        '. You may share and adapt them, even commercially, if you give credit.'),
      h('p', null, h('strong', null, 'Suggested credit: '), '“How AI Sees” — Glocal Foundation of Canada AI Literacy Challenge, CC BY 4.0.'),
      h('p', { class: 'small' }, 'Built with TensorFlow.js, MobileNet and the KNN classifier (Apache 2.0). See THIRD_PARTY_NOTICES.md.'),
    ),
  );
  return { title: 'For Educators', focus: 'h1' };
}
