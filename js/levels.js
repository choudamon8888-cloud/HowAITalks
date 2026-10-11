// ──────────────────────────────────────────────────────────────────────
// ADD A NEW LEVEL HERE.
// Copy one object below, change the words, and save. That's it!
// The progress bar, lock order, level page, journal, Reflect page and
// printable challenge cards all read from this list.
//
//   id        short lowercase word, used in the web address (#/level/<id>)
//   short     label shown in the progress bar
//   icon      one emoji
//   title     big heading on the level page
//   mission   one sentence challenge (grade 3–5 reading level)
//   steps     what to try, in order
//   think     a hint about what to look for
//   cards     which printable cards to use
//   prompts   journal questions: { id, text }  (id must be unique in the level)
// ──────────────────────────────────────────────────────────────────────

export const LEVELS = [
  {
    id: 'lighting',
    short: 'Lighting',
    icon: '💡',
    title: 'Level 1: Lighting',
    mission: 'Can you fool the computer by changing the light?',
    steps: [
      'Hold up a card the computer already knows. Check that it guesses right.',
      'Now change the light. Turn the room lights down, make a shadow with your hand, or shine a phone flashlight on the card.',
      'Watch the bars. Does the computer still pick the right card?',
    ],
    think: 'Remember the light in the room when you took your training pictures.',
    cards: 'Sun and Fish cards',
    prompts: [
      { id: 'changed', text: 'What did you change about the light?' },
      { id: 'result', text: 'What did the computer guess?' },
      { id: 'why', text: 'Why do you think it got confused?' },
      { id: 'fix', text: 'How could you help the computer? (Hint: go back to Teach and add more pictures.)' },
    ],
  },
  {
    id: 'angles',
    short: 'Angles',
    icon: '🔄',
    title: 'Level 2: Angles',
    mission: 'Can you fool the computer by turning the card?',
    steps: [
      'Tilt the card sideways. Then turn it upside down.',
      'Hold the card very close to the camera. Then hold it far away.',
      'Cover half of the card with your hand.',
      'Which one confuses the computer the most?',
    ],
    think: 'Did you ever show the computer the card tilted, far away, or half hidden?',
    cards: 'Sun and Fish cards',
    prompts: [
      { id: 'changed', text: 'Which angle or distance did you try?' },
      { id: 'result', text: 'What did the computer guess?' },
      { id: 'why', text: 'Why do you think it got confused?' },
      { id: 'fix', text: 'What pictures could you add to help it?' },
    ],
  },
  {
    id: 'clutter',
    short: 'Clutter',
    icon: '🧸',
    title: 'Level 3: Clutter',
    mission: 'Can you fool the computer with a messy background?',
    steps: [
      'Put the Busy Background sheet behind your card. Or put toys, books and pencils around it.',
      'Hold up the Sun card. Then the Fish card.',
      'Watch the bars. What does the computer look at?',
    ],
    think: 'Was the background plain when you taught the computer?',
    cards: 'Sun and Fish cards, plus the Busy Background sheet',
    prompts: [
      { id: 'changed', text: 'What was in the background?' },
      { id: 'result', text: 'What did the computer guess?' },
      { id: 'why', text: 'Why do you think the background confused it?' },
      { id: 'fix', text: 'How could you teach it to ignore the clutter?' },
    ],
  },
  {
    id: 'neverseen',
    short: 'Never Seen',
    icon: '🚀',
    title: 'Level 4: Never Seen It',
    mission: 'What does the computer say about something it has never seen?',
    steps: [
      'Hold up the Rocket card. Then the Moon card. The computer has never seen them!',
      'Now try the Yellow Fish card and the Blue Sun card.',
      'Watch the bars. Does the computer ever say “I don’t know”?',
    ],
    think: 'The computer can only choose from the cards it learned. What clues might it use?',
    cards: 'Mystery cards (Rocket, Moon, Yellow Fish, Blue Sun)',
    prompts: [
      { id: 'guess', text: 'What did the computer say about the Rocket and Moon cards?' },
      { id: 'colour', text: 'What happened with the Yellow Fish and Blue Sun cards?' },
      { id: 'why', text: 'Why do you think the computer made those guesses?' },
      { id: 'bias', text: 'Imagine a real computer that only learned from some kinds of people or places. Who might it treat unfairly?' },
    ],
  },
];
