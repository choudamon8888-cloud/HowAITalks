# How to ask Claude to build a new feature

A short, practical guide for **you** (the project owner) on how to prompt Claude
Code so that a new feature is planned well, built correctly, and lands in git
history as a clean, revertible commit.

Read this once. Then use the **template** at the bottom whenever you want
something new.

---

## 1. The idea in one sentence

A good feature request gives Claude enough to **write a plan without guessing**.
The failures happen when the request is vague ("add a game"), so Claude has to
assume the goal, the audience, and where the code goes — and assumptions are
where things go wrong.

So: spend 2 minutes describing the *what* and the *why*. Claude handles the *how*.

---

## 2. The six things a good plan needs

Every feature Claude plans well answers these six questions. If your prompt
covers them, you'll get a tight plan. If it doesn't, Claude will ask — which is
fine, but slower.

| # | Question | Example (for this project) |
|---|----------|----------------------------|
| 1 | **Goal — why?** What should be true after this ships? | "Kids can see *why* an AI is unfair, not just that it is." |
| 2 | **Users — who?** Who uses it and in what setting? | "9–12 year-olds, in pairs, in a library, 25 min, led by a librarian." |
| 3 | **Scope — what's in, what's out?** | "In: one new game screen. Out: scoring, accounts, leaderboards." |
| 4 | **Where it fits** — new page, new tab, change to an existing screen? | "A new top-nav tab called *Ethics*." |
| 5 | **Constraints** — the rules it must not break. | "Runs offline, no camera needed, keyboard-only, large-print mode." |
| 6 | **Done — how do we know it works?** | "The tab appears, opens a page, and reads correctly in both modes." |

You don't need perfect answers. "I'm not sure about scoring — you decide" is a
valid answer to #3. The point is to **say so**, not leave it silent.

---

## 3. Project rules every feature must respect

This project has hard constraints baked in. Claude already knows them, but
knowing them helps you write better requests. A feature that breaks one of these
is a bug, not a feature.

- **Privacy lock.** `index.html` has a Content-Security-Policy that blocks the
  browser from contacting any other website. No feature may fetch from the
  internet, add analytics, or load a third-party script. Everything ships in the
  repo.
- **No webcam images are ever stored.** Any screen that shows "example pictures"
  uses a small **prepared picture set** shipped with the feature — never saved
  camera frames.
- **Accessibility is not optional.** Keyboard-only playable, high contrast, works
  with no camera, large-print mode, and a calm (low-stimulation) mode.
- **Works offline** once the page has loaded.
- **No build step.** What's in the repo is what gets served. Plain HTML, CSS, and
  ES modules — no bundler, no framework.
- **Two audience modes.** The site has a *Beginner* and an *Explorer* mode
  (top-right toggle). New screens should behave in both.

---

## 4. The shared "module" pattern (important for games)

The project is designed so each new learning game is **small to add**. From
`docs/PROJECT_PLAN.md` section 4:

> Each on-screen game is a folder with one `game.js` and a small `data.json`
> (its items, answers and explanations). Adding a game is adding a folder plus
> one line in the hub list.

So when you ask for a new game/module, the ideal request is: *"a new module in the
shared engine"* — not a one-off page. That keeps every game consistent and cheap
to build. See the gamification brief in
[`features/gamification-modules/README.md`](../features/gamification-modules/README.md).

---

## 5. The workflow we follow (so you always have a safety net)

Every feature goes through the same loop, which is what gives you a **working
history you can revert**:

1. **Branch.** Work happens on a branch (e.g. `restyle-dev`, or a new
   `feature/ethics-tab`), never directly on `main`. Your stable version stays safe.
2. **Plan.** Claude writes the plan and (for anything non-trivial) shows it to
   you before building.
3. **Build + preview.** Claude edits the files and you view it at
   `http://localhost:8000/`.
4. **Commit.** Each feature becomes **its own commit** with a clear message, so
   you can revert that one thing without losing the rest.
5. **Push.** The branch goes to GitHub so the history is backed up off your laptop.
6. **Review / merge.** When you're happy, merge the branch into `main`.

### How to revert later

Because each feature is its own commit, you can undo one cleanly:

```bash
git log --oneline            # find the commit hash
git revert <hash>            # makes a NEW commit that undoes that one (safe)
```

`git revert` is the safe choice — it keeps history intact. Avoid `git reset
--hard` unless you really mean to throw work away.

---

## 6. A worked example — a gamified module

Here is the same idea written **badly** and then **well**, so you can see the
difference.

**Vague (Claude has to guess everything):**

> "Add a game that teaches bias."

**Good (Claude can plan it immediately):**

> "I want a new module in the shared game engine (its own folder with `game.js`
> and `data.json`). **Goal:** a 9–12 year-old sees that an AI trained on too few
> examples is unfair. **Flow:** show a biased 'training set' of prepared pictures,
> let the player test new pictures, and reveal which ones it got wrong and why.
> **In scope:** one screen, the engine's existing look. **Out of scope:** scoring
> and timers for now. **Constraints:** no camera, keyboard-only, works offline.
> **Done when:** it shows up in the hub list, plays start to finish, and explains
> each wrong answer in one sentence."

The good version maps straight onto the six questions in section 2. You don't
have to write that much prose — you can just fill in the template below.

---

## 7. Copy-paste template

```
Feature: <short name>

1. Goal (why): <what's true after this ships>
2. Users: <who, what age, what setting>
3. Scope:
   - In: <what you DO want>
   - Out: <what you explicitly do NOT want yet>
4. Where it fits: <new tab / new page / change to existing screen X>
5. Constraints: <anything beyond the standard project rules>
6. Done when: <how we'll both agree it works>

Notes / open questions: <anything you're unsure about — say "you decide" if so>
```

When you send that, Claude will: confirm the plan, build it on a branch, let you
preview it, then commit and push it as its own revertible step.

---

## 8. Where feature context lives

Each planned feature has its own folder under [`features/`](../features/) with a
`README.md` describing its context, approach, and open questions. Start a new one
by copying an existing brief. The two seeded so far:

- [`features/ethics-tab/`](../features/ethics-tab/README.md) — a top-nav Ethics tab.
- [`features/gamification-modules/`](../features/gamification-modules/README.md) —
  the shared-engine game modules.
