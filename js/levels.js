// ──────────────────────────────────────────────────────────────────────
// ADD A NEW LEVEL HERE.
// Copy one object below, change the words, and save. That's it!
// The progress bar, lock order, level page, journal, Reflect page and
// printable challenge cards all read from this list.
//
//   id        short lowercase word, used in the web address (#/level/<id>)
//   short     label shown in the progress bar
//   icon      the name of an icon in js/ui/icons.js (for example 'bulb')
//   title     big heading on the level page
//   mission   one sentence challenge (grade 3–5 reading level)
//   steps     what to try, in order
//   think     a hint about what to look for
//   idea      (optional) a "Big idea" box that explains the AI concept
//   cards     which printable cards to use
//   prompts   journal questions: { id, text }  (id must be unique in the level)
// ──────────────────────────────────────────────────────────────────────

// The "fool the camera" challenges (Lighting, Angles, Clutter, Never Seen) were
// retired — the course now moves from Teach straight into the AI games. Leaving
// this list empty keeps the nav/flow working; add a level object here to bring
// a challenge back.
export const LEVELS = [];
