// Feedback: a short "how was it?" form at the end of the course. Stars + a few
// quick questions, saved on this device (no network — nothing is uploaded).

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { getReflect, setReflect } from '../state.js';
import { stepLabel } from '../flow.js';

export function render(root, { onStartOver }) {
  // ── Star rating ──
  let rating = Number(getReflect('fb_rating')) || 0;
  const starBtns = [];
  const stars = h('div', { class: 'fb-stars', role: 'group', 'aria-label': 'Rate it from 1 to 5 stars' });
  const paint = () => starBtns.forEach((b, i) => b.classList.toggle('on', i < rating));
  for (let i = 1; i <= 5; i++) {
    const b = h('button', { type: 'button', class: 'fb-star', 'aria-label': i + (i > 1 ? ' stars' : ' star') }, '★');
    b.addEventListener('click', () => { rating = i; setReflect('fb_rating', String(i)); paint(); });
    starBtns.push(b);
    stars.append(b);
  }
  paint();

  // ── Short text questions (saved as you type) ──
  const textQ = (key, label) => {
    const id = 'fb-' + key;
    const area = h('textarea', { id, rows: '3' });
    area.value = getReflect(key);
    area.addEventListener('input', () => setReflect(key, area.value));
    return h('div', { class: 'prompt' }, h('label', { for: id }, label), area);
  };

  const thanks = h('p', { class: 'fb-thanks', role: 'status', hidden: true }, '🎉 Thanks for your feedback!');
  const send = h('button', { class: 'btn btn-big', type: 'button' }, [icon('check'), ' Send feedback']);
  send.addEventListener('click', () => {
    thanks.hidden = false;
    thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('reflect')),
    h('h1', { tabindex: '-1' }, 'Tell us what you think'),
    h('p', { class: 'lead' }, 'You made it to the end — nice work! Just a few quick questions before you go.'),

    h('section', { class: 'panel', 'aria-labelledby': 'fb-h' },
      h('h2', { id: 'fb-h', class: 'hd' }, chip('mood-happy'), 'How was it?'),
      h('p', { class: 'fb-q' }, 'How much did you enjoy it?'),
      stars,
      textQ('fb_best', 'What did you like best?'),
      textQ('fb_learned', 'What is one thing you learned about AI?'),
      textQ('fb_hard', 'Was anything confusing or too hard? (You can leave this blank.)'),
      send,
      thanks,
    ),

    h('div', { class: 'cta-row no-print', style: { 'margin-top': '16px' } },
      h('button', { class: 'btn btn-ghost', type: 'button', onClick: onStartOver }, [icon('refresh'), ' Start over'])),
  ));
  return { title: 'Feedback', focus: 'h1' };
}
