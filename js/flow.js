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
    { key: 'falseinfo', href: '#/falseinfo', label: 'False Info', icon: 'alert-triangle', isDone: lastLevelDone },
    { key: 'reflect', href: '#/reflect', label: 'Reflect', icon: 'pencil', isDone: () => false },
  ];
}

// A step opens when the one before it is finished.
export function isUnlocked(key) {
  const list = steps();
  const i = list.findIndex((s) => s.key === key);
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
