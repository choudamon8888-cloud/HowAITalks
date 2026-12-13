// The order of the whole course: Teach → the AI games → False Info → Feedback.
// The webcam "fool it" challenges were retired, so LEVELS is usually empty; it is
// still spread in here so a level can be added back without touching this file.

import { LEVELS } from './levels.js';
import { isTeachDone, isLevelDone } from './state.js';

export function steps() {
  return [
    { key: 'teach', href: '#/teach', label: 'Teach', icon: 'school', isDone: isTeachDone },
    ...LEVELS.map((l) => ({
      key: l.id, href: `#/level/${l.id}`, label: l.short, icon: l.icon, isDone: () => isLevelDone(l.id),
    })),
    // The AI games. Each is always reachable (open: true) so kids can roam.
    { key: 'aitalks', href: '#/aitalks', label: 'Word Bot', icon: 'robot', isDone: () => false, open: true },
    { key: 'personality', href: '#/personality', label: 'Persona', icon: 'mood-happy', isDone: () => false, open: true },
    { key: 'mood', href: '#/mood', label: 'Mood', icon: 'mood-smile', isDone: () => false, open: true },
    { key: 'chatbot', href: '#/chatbot', label: 'Chatbot', icon: 'keyboard', isDone: () => false, open: true },
    { key: 'patterns', href: '#/patterns', label: 'Patterns', icon: 'blocks', isDone: () => false, open: true },
    { key: 'falseinfo', href: '#/falseinfo', label: 'False Info', icon: 'alert-triangle', isDone: () => false, open: true },
    { key: 'reflect', href: '#/reflect', label: 'Feedback', icon: 'pencil', isDone: () => false, open: true },
  ];
}

// A step opens when the one before it is finished — unless it is marked `open`,
// which makes it always reachable.
export function isUnlocked(key) {
  const list = steps();
  const i = list.findIndex((s) => s.key === key);
  if (i >= 0 && list[i].open) return true;
  return i <= 0 || list[i - 1].isDone();
}

export function nextStep(key) {
  const list = steps();
  return list[list.findIndex((s) => s.key === key) + 1] || null;
}

// The first step that is open but not finished.
export function currentStep() {
  const list = steps();
  return list.find((s) => isUnlocked(s.key) && !s.isDone()) || list[list.length - 1];
}

// "Step N of M" for a page's eyebrow — computed, so reordering never breaks it.
export function stepLabel(key) {
  const list = steps();
  const i = list.findIndex((s) => s.key === key);
  return `Step ${i + 1} of ${list.length}`;
}
