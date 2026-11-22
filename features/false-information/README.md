# Feature: False Information tab

**Status:** ✅ Shipped (on `restyle-dev`)
**Route:** `#/falseinfo` · **Nav label:** "False Info"

---

## 1. Goal (why)

Teach kids that the same kind of AI they just played with can also **make
convincing fakes** — fake pictures, copied voices (deepfakes), and made-up
stories — and give them simple habits for spotting them. It extends the course's
core idea ("AI can be fooled, and can fool you") from *the machine being wrong*
to *the machine being used to deceive*.

## 2. Users

9–12 year-olds and their facilitator, same as the rest of the app. Reading kept
to short, plain sentences (grade 3–5 level).

## 3. What was built

- A new **reading + examples page** at `js/pages/falseinfo.js` with sections:
  - A **hero** with an SVG illustration (a "real" photo vs. an AI "fake" under a
    magnifier)
  - What is false information? (misinformation vs. disinformation)
  - AI makes fakes easy (generative AI)
  - Deepfakes: fake people — with an **"A vs. B, which is real?"** SVG figure and
    a safety "Careful" callout
  - How to spot a fake — with a **six-fingered-hand** SVG figure and 5 checks
  - **Real or fake? You decide** — four click-to-reveal examples in a 2-col grid,
    each with a colored icon and a Fake / Check it / Real verdict badge (uses
    native `<details>`, so it is keyboard-accessible with no extra JS)
  - A **"Quick quiz: are you fake-proof?"** — four interactive multiple-choice
    questions with instant correct/incorrect feedback, per-answer explanations, and
    a running score, placed right before the game
  - An **"AI Explorers: Mission Control" mini-game card** (dark starfield card with
    a space-station SVG and a "Launch the game" button) that opens the game
  - The big idea (ties back to the "buckets" lesson)
- All illustrations are **inline SVG** authored in the page (CSP-safe, themeable,
  no external images). Supporting styles live in a "False Information page"
  section of `css/style.css`.

## 3a. The space-station mini-game

**AI Explorers: Mission Control** (a top-down space-station game with per-room
mini-games, one of which is a "real or fake?" challenge) is bundled at
`games/mission-control.html` and launched from the card on the False Info page
(opens in a new tab, like the printables).

- It is a standalone HTML document, so the main app's strict CSP does not apply to
  it (it has its own inline script/styles). The app's CSP sets `frame-src 'none'`,
  so it is **linked**, not iframed.
- The original referenced **Google Fonts**; that `<link>` was removed so the game
  stays fully offline/private like the rest of the site (it falls back to the
  system fonts already in each font stack).
- Source: a claude.ai chat, provided by the user as a downloaded `.html`.
- A **top-nav tab** placed **after "Never Seen" and before "Reflect"**
  (`js/flow.js`).
- **Router** wired for `#/falseinfo` (`js/app.js`).
- Step-count labels bumped from "of 6" to "of 7" (`teach.js`, `reflect.js`).

## 4. How it fits the flow / gating

The site's top nav is a *progress* bar: each step unlocks when the one before it
is finished. "False Info" is a reading tab with no task to "finish", so it is
marked **`open: true`** in `flow.js` (honored by `isUnlocked`), which makes it
**always reachable** — it is not gated behind the levels. Effect:

- It is **clickable from the start**, even before any level is done.
- It still reports `isDone = lastLevelDone`, so **"Reflect" keeps its original
  unlock condition** (open only after the final level) — the always-open tab does
  not let learners skip ahead to Reflect.

## 5. Constraints respected

No camera, no network, no stored data; works offline; keyboard-accessible;
uses only bundled Tabler icons and existing CSS classes (`panel`, `hd`, `lead`,
`callout`). No new third-party anything (CSP-safe).

## 6. Design choices / open questions

- **Placement:** put between "Never Seen" and "Reflect" (reads as "after the
  Never Seen thingy"). If you'd rather it be the very last tab, after Reflect,
  that's a one-line move in `flow.js`.
- **Examples are text-only.** We can't ship real deepfake images (and never store
  camera frames), so examples are described scenarios. A future version could add
  a small **prepared image set** of obvious AI tells (weird hands, etc.).
- **Always-open.** The tab is reachable from the start (`open: true`). If you ever
  want it gated like the levels instead, remove that flag in `flow.js`.

## 7. Related files

- `js/pages/falseinfo.js` — the page (new).
- `js/flow.js` — nav order + the `lastLevelDone` gating helper.
- `js/app.js` — router branch for `#/falseinfo`.
- `js/pages/teach.js`, `js/pages/reflect.js` — step-count labels.
