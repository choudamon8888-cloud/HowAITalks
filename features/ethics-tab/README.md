# Feature: Ethics tab

**Status:** 📋 Planned
**Branch (when built):** `feature/ethics-tab`

---

## 1. Goal (why)

Give the ethics/responsible-AI ideas a **visible home in the top navigation**, so
kids and facilitators can reach them directly instead of only stumbling on them
inside other pages. The workshop format reserves "a responsible AI question (5 to
10 min)" every session (`docs/PROJECT_PLAN.md`), so the content deserves a tab.

## 2. Users

9–12 year-olds and the librarian/volunteer leading the session, in a ~1 hour
library workshop. Must read well in both **Beginner** and **Explorer** modes.

## 3. Current state (what exists today)

There is **no standalone "Ethics" tab**. The ethics content currently lives
*inside* the **"For educators"** page:

- Route: `#/educator` (`js/pages/educator.js`).
- Reached only from a **footer link** ("For educators"), not the top nav.
- Contains three relevant blocks: **"Ethics built in"**, **"Privacy"**, and a
  reference to the **Model Card** on the Reflect page.

The top nav (`#progress` in `index.html`, rendered by `js/ui/progress.js`) shows
the **lesson steps**: Teach · Lighting · Angles · Clutter · Never Seen · Reflect.
It is a *progress* bar, not a general menu — so adding a non-step "Ethics" item
needs a deliberate decision (see Open questions).

> Note: earlier repos (`howaisees-v2`, `theniceversion`) were checked — none had a
> dedicated Ethics *tab* either. The ethics material has always been educator-page
> content. So this is a **new** feature, not a restore.

## 4. Proposed approach

Two viable options — pick one when we build:

- **A. Dedicated page + nav link (recommended).** Create `#/ethics`
  (`js/pages/ethics.js`), move/expand the ethics content there, and add an
  **"Ethics"** link in the header — either in the top nav or as a second header
  link next to the mode toggle. Leave "For educators" as the facilitator page.
- **B. Promote the educator page.** Simply surface the existing `#/educator`
  page in the top nav. Less new content, but mixes "for kids" and "for
  educators" framing.

## 5. Scope

- **In:** one reachable Ethics destination from the top of the page; kid-friendly
  wording; works in Beginner + Explorer; keyboard accessible.
- **Out (for now):** interactive ethics activities (those belong in the game
  engine — see the gamification brief), scoring, any new data collection.

## 6. Constraints

Standard project rules apply (see `docs/CONTRIBUTING_FEATURES.md` §3): CSP privacy
lock, no uploads, keyboard-only, large-print + calm modes, offline, no build step.

## 7. Open questions

- Should "Ethics" sit **inside** the progress nav (it isn't a lesson step) or be a
  **separate header link**? (Recommend: separate link, to keep the progress bar
  honest.)
- Is the audience the **kids**, the **facilitator**, or both? That changes the
  wording.
- Keep the content in "For educators" as well, or move it entirely?

## 8. Acceptance criteria (done when)

- An "Ethics" entry is visible at the top of every page.
- Clicking/keyboard-activating it opens the ethics content.
- It reads correctly in Beginner and Explorer modes and in large-print mode.
- Nothing else in the lesson-step progress flow changed.

## 9. Related files

- `index.html` — header (`<header class="top">`) and footer link to `#/educator`.
- `js/app.js` — router (`parseRoute`, the `page === 'educator'` branch).
- `js/pages/educator.js` — current home of the "Ethics built in" / "Privacy" cards.
- `js/ui/progress.js` — renders the top step nav.
