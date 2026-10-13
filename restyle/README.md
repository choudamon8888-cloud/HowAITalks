# How AI Sees — restyle (v2)

A separate copy of the project with the new Apple-style design plus ethics and accessibility features. **v1 (the files in the repo root) is not changed by anything in this folder.** This folder has its own code, AI files and printables, so it works on its own.

On GitHub Pages it lives at `/HowAISees/restyle/`.

## Run locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/restyle/>.

## What is new compared with v1

**Design:** big type, lots of space, frosted header, soft shadows, a camera "stage" with a glass results panel, and an animated home-page demo (with a pause button).

**Accessibility (WCAG 2.1 AA)**
- Teach Station works with no mouse: `1` / `2` / `3` pick the active card, then hold `Space` or `Enter` to record. Space never scrolls the page. See `js/keyboard.js`.
- Blue focus outline (`3px solid #2563eb`, offset 2px) on every button, link, input, textarea and select.
- Skip link, labelled controls, screen-reader announcements, 44px+ targets, reduced-motion support, no horizontal scrolling on small screens.

**Ethics**
- Level 4 "Never Seen It": a "Big idea" box explaining that an AI does not know what it does not know, and a journal question about narrow examples being unfair or dangerous. Edit it in `js/levels.js` (the optional `idea` field works on any level).
- Reflect page **Model Card** (`js/ui/balance.js`): reads the saved picture counts and shows "Balanced Training Set" or an "Uneven Data" warning when one class has twice as many pictures as another (`BALANCE_RATIO` in `js/config.js`).
- Reflect page **human-in-the-loop** question.
- The Reflect page prints on one Letter sheet (see the `@media print` block at the end of `css/style.css`).

Only picture **counts** (numbers) are saved, in `localStorage` under a different key from v1. Pictures are never saved.

## Adding levels, cards

Same as v1: add an object to `js/levels.js`; add cards in `printables/cards.js`.
