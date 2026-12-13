// Game 4 — Chatbot. Play: chat with a bot that replies using IF-keyword→THEN-reply
// rules. Program: add your own rule and watch the bot use it. Teaches that simple
// bots follow rules a human wrote (and that AI only answers what it was set up for).

import { h } from '../dom.js';
import { icon, chip } from '../ui/icons.js';
import { stepLabel } from '../flow.js';
import { art, card, codeBox, line, kw, com, val, runBtn, note, challenge } from '../ui/codelab.js';

export function render(root) {
  const rules = [
    { kw: 'hello', reply: 'Hi there! 👋 Try saying "joke" or "name".' },
    { kw: 'hi', reply: 'Hey! 😄' },
    { kw: 'name', reply: 'I am Chatbot. A human wrote all my rules!' },
    { kw: 'joke', reply: 'Why did the robot cross the road? To charge on the other side! ⚡' },
    { kw: 'bye', reply: 'Goodbye! 👋' },
  ];
  const FALLBACK = '🤖 I don’t have a rule for that yet. Add one in the code box below!';

  const log = h('div', { class: 'chat-log', role: 'log', 'aria-live': 'polite' },
    h('div', { class: 'chat-msg bot' }, '🤖 Hi! I only know a few words. Say "hello", "joke", or "name".'));
  const input = h('input', { type: 'text', class: 'chat-input', placeholder: 'Type a word and press Send…', 'aria-label': 'message to the chatbot', maxlength: '40' });

  function reply(text) {
    const low = text.toLowerCase();
    const hit = rules.find((r) => r.kw && low.includes(r.kw.toLowerCase()));
    return hit ? '🤖 ' + hit.reply : FALLBACK;
  }
  function send() {
    const text = input.value.trim();
    if (!text) return;
    log.append(h('div', { class: 'chat-msg me' }, text));
    log.append(h('div', { class: 'chat-msg bot' }, reply(text)));
    input.value = '';
    log.scrollTop = log.scrollHeight;
    input.focus();
  }
  const sendBtn = h('button', { type: 'button', class: 'btn' }, 'Send');
  sendBtn.addEventListener('click', send);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });

  // Program: add a rule.
  const kwBox = val('weather', { width: '7em', aria: 'the word to listen for' });
  const replyBox = val('It is always sunny in here! ☀️', { width: '100%', aria: 'what the bot says back', max: 60 });
  const addOut = h('div', { class: 'at-output', role: 'status', 'aria-live': 'polite' });
  const addBtn = runBtn('Add this rule', () => {
    const k = kwBox.value.trim().toLowerCase();
    const r = replyBox.value.trim();
    if (!k || !r) { addOut.textContent = '⚠️ Fill in both boxes first.'; return; }
    rules.unshift({ kw: k, reply: r });
    addOut.textContent = '✅ Rule added! Now type “' + k + '” in the chat above and press Send.';
  });

  root.append(h('div', { class: 'page fade' },
    h('div', { class: 'eyebrow' }, stepLabel('chatbot')),
    h('h1', { tabindex: '-1' }, 'Chatbot: AI follows rules'),

    h('section', { class: 'mi-hero', 'aria-labelledby': 'c-hero-h' },
      h('div', null,
        h('h2', { id: 'c-hero-h' }, 'A simple chatbot just follows rules.'),
        h('p', null, 'Many chatbots work with ', h('b', null, 'IF → THEN'), ' rules: IF you say a certain word, THEN reply with this. A person writes every rule. Chat with one, then write a rule yourself.')),
      art(`<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="40" width="150" height="40" rx="12" fill="#e8f0ff" stroke="#1d1d1f" stroke-width="3"/><text x="58" y="66" font-family="sans-serif" font-size="16" font-weight="700">hello 👋</text><rect x="110" y="100" width="150" height="40" rx="12" fill="#1d1d1f"/><text x="128" y="126" font-family="sans-serif" font-size="16" font-weight="700" fill="#fff">Hi there!</text></svg>`)),

    h('section', { class: 'panel', 'aria-labelledby': 'play-h' },
      h('h2', { id: 'play-h', class: 'hd' }, chip('keyboard'), 'Play: talk to the bot'),
      log,
      h('div', { class: 'chat-row' }, input, sendBtn)),

    card('prog-h', 'keyboard', 'Now add your own rule',
      h('p', null, 'Teach the bot a new word. Pick the word it listens for and what it says back, then press the button.'),
      codeBox(
        com('# IF the person says this word…'),
        line(kw('if_you_say'), ' = "', kwBox, '"'),
        com('# …THEN the bot replies this'),
        line(kw('bot_says'), ' = "', replyBox, '"')),
      addBtn, addOut,
      note('Real rule-based bots (phone menus, help bots) are just BIG piles of these rules. If no rule matches, the bot is stuck — that is why it says “I don’t know that one”.'),

      challenge(
        h('p', null, 'Add a rule for your ', h('b', null, 'name'), ': make ', h('code', null, 'if_you_say'), ' your name, and ', h('code', null, 'bot_says'), ' something like “That’s a cool name!”. Then say your name in the chat.'))),

    card('idea-h', 'bulb', 'The big idea',
      h('p', null, 'The bot never understood you — it just matched a word to a rule. Big AIs feel smarter because they have ', h('b', null, 'millions'), ' of patterns, but underneath it is still matching, not understanding.'),
      h('a', { class: 'btn', href: '#/patterns' }, icon('arrow-right'), ' Next game: Pattern Bot')),
  ));
  return { title: 'Chatbot', focus: 'h1' };
}
