// False Information: a reading + examples page about misinformation and
// deepfakes. No camera, no data collected — just text the learner reads, plus
// "Real or fake?" examples that reveal an answer when opened.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';

// A content panel with an icon chip in its heading (same look as the
// For-educators page).
const card = (id, name, title, ...body) =>
  h('section', { class: 'panel', style: { 'margin-top': '20px' }, 'aria-labelledby': id },
    h('h2', { id, class: 'hd' }, chip(name), title),
    body);

// A "Real or fake?" example. The question shows first; the answer appears when
// the learner opens it. <details> is keyboard-accessible with no extra code.
const example = (question, answer) =>
  h('details', { class: 'callout', style: { 'margin-top': '12px' } },
    h('summary', { style: { cursor: 'pointer', 'font-weight': '600' } }, question),
    h('p', { style: { 'margin-top': '8px' } }, answer));

export function render(root) {
  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, 'Step 6 of 7'),
    h('h1', { tabindex: '-1' }, 'Fakes and false information'),
    h('p', { class: 'lead' }, 'The same clever computers can also make fake pictures, voices and stories that look real. Here is how they work — and how to spot them.'),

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
      h('p', null, 'Someone could pretend to be a famous singer, a world leader — or even a friend or family member.'),
      h('div', { class: 'callout', style: { 'margin-top': '14px' } },
        h('b', null, 'Careful'),
        h('span', null, 'If a video or message asks you to send money, a password, or to keep a secret, stop and check with a real adult you trust.'))),

    card('spot-h', 'search', 'How to spot a fake',
      h('ul', null,
        h('li', null, h('strong', null, 'Look closely. '), 'AI pictures often get hands, teeth, ears, or background writing wrong.'),
        h('li', null, h('strong', null, 'Check the source. '), 'Who posted it? Is it a place you already trust?'),
        h('li', null, h('strong', null, 'Look somewhere else. '), 'If it were true, would a trusted news site say the same thing?'),
        h('li', null, h('strong', null, 'Notice your feelings. '), 'Fakes often try to make you scared, angry, or excited so you share without thinking.'),
        h('li', null, h('strong', null, 'Ask a grown-up '), 'whenever you are not sure.'),
      )),

    card('quiz-h', 'eye', 'Real or fake? You decide',
      h('p', null, 'Read each one, make a guess in your head, then open it to see the answer.'),
      example('A video shows a famous singer saying, “Everyone should buy this new coin today!”',
        'Likely FAKE. A face and voice can be copied. Real stars rarely rush you to buy something. Check a trusted news site before believing it.'),
      example('A photo shows a shark swimming down a flooded city street during a storm.',
        'Almost always FAKE. This same photo turns up after every big storm. The shark and the street are usually edited together or AI-made.'),
      example('A message from a friend’s account says, “I’m stuck — send me a gift-card code, fast!”',
        'Treat it as FAKE until you check. Accounts get copied or hacked. Call your friend or ask them in person before doing anything.'),
      example('You type in your school’s website yourself, and it lists the date of the next holiday.',
        'Probably REAL. You went straight to a source you trust, not a surprise message. Going to the real source is one of the best checks there is.')),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'Earlier you watched a computer squeeze brand-new things into the only buckets it knew. AI can also build brand-new fakes that look real.'),
      h('p', null, 'So the rule is the same: do not believe something just because it looks sure, or looks real. Check it — and let a human you trust help decide.')),
  ));
  return { title: 'False Information', focus: 'h1' };
}
