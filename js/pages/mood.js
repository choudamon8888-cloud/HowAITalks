// Game 3 — Mood Bot. Play: the AI reads a sentence and guesses 😀 or 😢 by
// counting "happy" and "sad" words. Program: edit the two word lists and watch a
// sentence flip. Ties back to the image classifier: AI decides by matching, not
// by understanding.

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';
import { art, card, codeBox, line, kw, com, val, runBtn, out, note, challenge } from '../ui/codelab.js';

const SENTENCES = [
  'I love sunny days and ice cream!',
  'This homework is boring and I feel sad.',
  'My puppy is the best, so much fun!',
  'The rain ruined my awful, terrible day.',
];

function words(input, fallback) {
  const txt = (input.value || '').toLowerCase();
  const list = txt.split(',').map((w) => w.trim()).filter(Boolean);
  return list.length ? list : fallback;
}

export function render(root) {
  // Editable word lists (shared by play + code).
  const goodBox = val('love, fun, best, happy, sunny', { width: '100%', aria: 'happy words', max: 80 });
  const badBox = val('sad, boring, awful, terrible, hate', { width: '100%', aria: 'sad words', max: 80 });

  const sentenceBox = val(SENTENCES[0], { width: '100%', aria: 'sentence to check', max: 80 });
  const result = out();

  function check() {
    const good = words(goodBox, ['love']);
    const bad = words(badBox, ['sad']);
    const text = (sentenceBox.value || '').toLowerCase();
    const foundGood = good.filter((w) => text.includes(w));
    const foundBad = bad.filter((w) => text.includes(w));
    let face = '🤔', verdict = 'Not sure!';
    if (foundGood.length > foundBad.length) { face = '😀'; verdict = 'Happy!'; }
    else if (foundBad.length > foundGood.length) { face = '😢'; verdict = 'Sad!'; }
    result.textContent = '';
    result.append(
      h('div', { class: 'mood-face' }, face + ' ' + verdict),
      h('p', { class: 'mood-why' },
        'Happy words found: ', h('b', null, foundGood.join(', ') || 'none'),
        ' · Sad words found: ', h('b', null, foundBad.join(', ') || 'none')));
  }

  const checkBtn = runBtn('Check the mood', check);
  const presets = h('div', { class: 'pick-row' },
    ...SENTENCES.map((s) => {
      const b = h('button', { type: 'button', class: 'pick pick-sm' }, '“' + s.slice(0, 22) + '…”');
      b.addEventListener('click', () => { sentenceBox.value = s; check(); });
      return b;
    }));

  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('mood')),
    h('h1', { tabindex: '-1' }, 'Mood Bot: how AI sorts things'),

    h('section', { class: 'mi-hero', 'aria-labelledby': 'm-hero-h' },
      h('div', null,
        h('h2', { id: 'm-hero-h' }, 'AI guesses your mood by counting words.'),
        h('p', null, 'The apple-vs-tomato camera sorted pictures. This AI sorts ', h('b', null, 'sentences'), ' into happy or sad. It never feels anything — it just counts which words show up. Try it, then change the words it looks for.')),
      art(`<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg"><g font-size="64" text-anchor="middle"><text x="90" y="110">😀</text><text x="210" y="110">😢</text></g><line x1="150" y1="30" x2="150" y2="150" stroke="#c7c7cc" stroke-width="3" stroke-dasharray="6 6"/></svg>`)),

    h('section', { class: 'panel', 'aria-labelledby': 'play-h' },
      h('h2', { id: 'play-h', class: 'hd' }, chip('mood-smile'), 'Play: read a sentence'),
      h('p', null, 'Pick a sentence (or type your own), then let the AI guess the mood.'),
      presets,
      h('label', { class: 'mood-label', for: 'mood-sent' }, 'Sentence:'),
      (() => { sentenceBox.id = 'mood-sent'; return sentenceBox; })(),
      checkBtn, result),

    card('prog-h', 'keyboard', 'Now program the word lists',
      h('p', null, 'The AI’s “brain” is just two lists. Add or change words (comma between each), then press ', h('b', null, 'Check the mood'), ' above again.'),
      codeBox(
        com('# words that mean HAPPY'),
        line(kw('good_words'), ' = [ ', goodBox, ' ]'),
        com('# words that mean SAD'),
        line(kw('bad_words'), ' = [ ', badBox, ' ]')),
      note('This is exactly how spam filters and review sorters work — a list of words to watch for. Change the list, change what the AI thinks.'),

      challenge(
        h('p', null, 'Make the AI think ', h('b', null, '“homework”'), ' is happy: add the word ', h('code', null, 'homework'), ' to the happy list, then check “This homework is boring and I feel sad.” What happens? Now add ', h('code', null, 'boring'), ' too — who wins?'))),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'The AI can be ', h('b', null, 'tricked'), '. If a happy word and a sad word are both in a sentence, it just counts — it can’t tell you were being sarcastic. Matching is not the same as understanding.'),
      h('a', { class: 'btn', href: '#/chatbot' }, icon('arrow-right'), ' Next game: Chatbot')),
  ));
  check();
  return { title: 'Mood Bot', focus: 'h1' };
}
