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
  - What is false information? (misinformation vs. disinformation)
  - AI makes fakes easy (generative AI)
  - Deepfakes: fake people (impersonation + a safety "Careful" callout)
  - How to spot a fake (5 checks)
  - **Real or fake? You decide** — four click-to-reveal examples (uses native
    `<details>`, so it is keyboard-accessible with no extra JS)
  - The big idea (ties back to the "buckets" lesson)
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
