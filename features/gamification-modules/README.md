# Feature: Gamification — shared-engine learning modules

**Status:** 📋 Planned
**Branch (when built):** `feature/game-engine` (engine), then one branch per game.

---

## 1. Goal (why)

Teach different AI concepts (bias, training data, confidence, edge cases,
privacy…) through **small games** instead of only reading. Each game is a short,
self-contained module so the catalogue can grow one workshop at a time without
the codebase getting heavier. This is your "combination of modules to teach
students about different concepts, gamified" idea — and the project already has a
plan for it.

## 2. Users

9–12 year-olds working in pairs during a ~1 hour library session, led by a
facilitator from a printed guide. Twelve workshops are planned for Spring 2027
(`docs/PROJECT_PLAN.md` §3).

## 3. Current state (what exists today)

- **How AI Sees** (the main app) is built: Teach station, four levels, journal,
  Reflect page, Model Card.
- `docs/PROJECT_PLAN.md` **§4 "Game catalogue (implementable)"** already specifies
  **twelve games** and a **shared engine**, but only How AI Sees is built so far.
- There is **no generic hub or game-loader module yet** — each game concept is
  specified on paper, not wired up.

## 4. Proposed approach (from PROJECT_PLAN §4)

A **shared engine** so each game is tiny to add:

- Each on-screen game is a **folder** with one `game.js` and a small `data.json`
  (its items, answers, and explanations).
- **Adding a game = adding a folder + one line in the hub list.**
- Same rules for all: runs in the browser, no accounts, nothing uploaded,
  keyboard-only, high contrast, works offline once loaded.
- On-screen games must also run in **no-camera, large-print, and calm** modes.
- Any game that shows "example images" uses a small **prepared picture set**
  shipped with the game (because webcam frames are never stored).

### Suggested build order

1. **The hub** — a page that lists available games and launches them (`#/hub` or
   home). The one shared loader every game plugs into.
2. **The engine contract** — define the `data.json` shape and the `game.js`
   interface (render into a container, report when done) once, so games are
   interchangeable.
3. **First pilot games** — per the plan: *Is It AI?*, *Who's Missing?*,
   *Sure but Wrong* (Weeks 3–4 pilot).
4. **Remaining Unit 3 games** — added one folder at a time after the pilot.

## 5. Scope

- **In (first slice):** the hub + the engine contract + **one** working pilot
  game, to prove the pattern end-to-end.
- **Out (for now):** all twelve games at once, scoring/leaderboards, saving
  progress across sessions, any networked multiplayer.

## 6. Constraints

Standard project rules (see `docs/CONTRIBUTING_FEATURES.md` §3): CSP privacy lock,
no uploads, keyboard-only, large-print + calm modes, offline, no build step,
prepared picture sets instead of stored camera frames.

## 7. Open questions

- **Scoring / rewards:** do we want points, stars, or a streak — or keep it
  pressure-free (calm mode suggests minimal scoring)? Decide before building the
  engine, since it shapes the `game.js` contract.
- **Hub placement:** new top-level hub, or fold into the current home page?
- **Which pilot game first?** `docs/PROJECT_PLAN.md` Q2 asks to pick between
  *Sure but Wrong* and *Who's Missing?* for the pilot hour.
- **Progress tracking:** per-session only (nothing stored) vs. `localStorage`
  like the current journal?

## 8. Acceptance criteria (done when)

- A hub lists games and launches them by keyboard and mouse.
- A new game can be added by dropping in a folder + one hub-list line (no engine
  edits).
- The first pilot game plays start to finish, offline, with no camera.
- Everything works in Beginner/Explorer and large-print/calm modes.

## 9. Related files / references

- `docs/PROJECT_PLAN.md` §4 — the full twelve-game catalogue and engine rules.
- `js/levels.js`, `js/flow.js` — current "add a level" pattern to mirror for
  "add a game".
- `js/app.js` — router to extend with a hub + game routes.
- `js/pages/` — where a `hub.js` and game pages would live.
