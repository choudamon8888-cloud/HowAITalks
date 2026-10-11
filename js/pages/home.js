import { h } from '../dom.js';

const HOW = [
  { icon: '🎓', title: '1. Teach', text: 'Show picture cards to the webcam. Hold a button to take pictures. The computer learns from them.' },
  { icon: '🕵️', title: '2. Test', text: 'Try to fool the computer! Change the light, turn the card, add clutter, or show something new.' },
  { icon: '📝', title: '3. Think', text: 'Write down why the computer got confused. Then print your detective journal.' },
];

const GLOSSARY = [
  ['Classifier', 'A computer program that sorts things into groups, like sorting socks by colour.'],
  ['Training data', 'The examples we show the computer so it can learn. Here, it is your camera pictures.'],
  ['Class', 'One group the computer can choose, like “Sun” or “Fish”.'],
  ['Confidence', 'How sure the computer is. 90% means “very sure”.'],
  ['Edge case', 'A tricky example that is not like the others, such as a card in the dark.'],
  ['Bias', 'When a computer is often wrong or unfair because the examples it learned from left some things out.'],
];

export function render(root) {
  root.append(
    h('section', { class: 'hero' },
      h('h1', null, '👁️ How AI Sees'),
      h('p', null,
        'Computers can look at pictures and guess what they are. But how do they learn? ' +
        'In this challenge you will teach a computer with your webcam. Then you will try to trick it! ' +
        'You will discover that a computer only knows what it has been shown. ' +
        'If the examples are too few or too much alike, the computer makes mistakes. That is called bias.'),
      h('p', null, h('a', { class: 'btn btn-big', href: '#/teach' }, '▶️ Start')),
    ),
    h('section', { 'aria-labelledby': 'how-h' },
      h('h2', { id: 'how-h' }, '🧭 How it works'),
      h('ol', { class: 'how' }, HOW.map((s) =>
        h('li', null, h('span', { class: 'big-icon', 'aria-hidden': 'true' }, s.icon), h('h3', null, s.title), h('p', null, s.text)))),
    ),
    h('section', { 'aria-labelledby': 'gloss-h' },
      h('h2', { id: 'gloss-h' }, '📖 Words to know'),
      h('dl', { class: 'glossary' }, GLOSSARY.map(([word, meaning]) =>
        h('div', null, h('dt', null, word), h('dd', null, meaning)))),
    ),
    h('p', { class: 'center', style: { 'margin-top': '32px' } }, h('a', { class: 'btn btn-big', href: '#/teach' }, '▶️ Start')),
  );
  return { title: 'How AI Sees', focus: 'h1' };
}
