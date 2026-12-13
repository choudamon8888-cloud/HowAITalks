// The order of the whole challenge: Teach → each level → Reflect.
// Built from LEVELS, so adding a level adds a step automatically.

import { LEVELS } from './levels.js';
import { isTeachDone, isLevelDone } from './state.js';

// The "False Info" reading tab sits after the last level. It has no task to
// finish, so it mirrors the last level's done-state. That keeps the Reflect
// step unlocking exactly when it did before (right after the final level).
const lastLevelDone = () =>
  LEVELS.length === 0 || isLevelDone(LEVELS[LEVELS.length - 1].id);

export function steps() {
  return [
    { key: 'teach', href: '#/teach', label: 'Teach', icon: 'school', isDone: isTeachDone },
    ...LEVELS.map((l) => ({
      key: l.id, href: `#/level/${l.id}`, label: l.short, icon: l.icon, isDone: () => isLevelDone(l.id),
    })),
    // `open: true` means this tab is reachable any time (not gated). It still
    // reports isDone = lastLevelDone so the Reflect step after it keeps its
    // original unlock condition (open only after the final level).
    { key: 'aitalks', href: '#/aitalks', label: 'AI Talks', icon: 'robot', isDone: lastLevelDone, open: true },
    { key: 'falseinfo', href: '#/falseinfo', label: 'False Info', icon: 'alert-triangle', isDone: lastLevelDone, open: true },
    { key: 'reflect', href: '#/reflect', label: 'Feedback', icon: 'pencil', isDone: () => false },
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
