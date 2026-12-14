// Feedback: the last step. We send kids to a short, anonymous Google Form
// (no sign-in, no name, no email). Responses collect in the owner's Google Sheet.
// It's just a link that opens in a new tab, so no network calls happen on this
// site and the strict CSP stays untouched.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';

const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSepXSCdmrBkYyYAeJhPSPgKLvbF4HjyjVmcEF-qPzdEbWx13w/viewform';

export function render(root, { onStartOver }) {
  const openBtn = h('a', {
    class: 'btn btn-big',
    href: FORM_URL,
    target: '_blank',
    rel: 'noopener noreferrer',
  }, [icon('pencil'), ' Open the feedback form']);

  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('reflect')),
    h('h1', { tabindex: '-1' }, 'Tell us what you think'),
    h('p', { class: 'lead' }, 'You made it to the end — nice work! One last thing: a few quick questions so we can make this better.'),

    h('section', { class: 'panel', 'aria-labelledby': 'fb-h' },
      h('h2', { id: 'fb-h', class: 'hd' }, chip('mood-happy'), 'Share your feedback'),
      h('p', { class: 'fb-q' }, 'It takes about a minute. No sign-in, no name — your answers are anonymous.'),
      openBtn,
      h('p', { class: 'at-note', style: { 'margin-top': '14px' } }, 'The form opens in a new tab.'),
    ),

    h('div', { class: 'cta-row no-print', style: { 'margin-top': '16px' } },
      h('button', { class: 'btn btn-ghost', type: 'button', onClick: onStartOver }, [icon('refresh'), ' Start over'])),
  ));
  return { title: 'Feedback', focus: 'h1' };
}
