# How AI Sees — AI Literacy Challenge (Glocal Foundation of Canada)

## Context
Kids aged 9–12 in a library coding club train a webcam image classifier, then try to make it fail (lighting, angles, clutter, never-seen objects) and journal why. Lesson: AI only learns from the examples it's given; narrow examples cause errors and bias. The repo is empty (just README.md), so this is a greenfield build.

Hard constraints: 100% in-browser, no server/login/analytics, webcam frames never saved or uploaded, journal in localStorage only with a "Start over" button. Chrome on Windows library laptops, keyboard accessible, static site on GitHub Pages, easy to add new levels.

Decisions made:
- **No build step.** Plain HTML + CSS + ES modules, so the user can edit files directly and GitHub Pages serves the repo as-is.
- **Bundle all AI files in the repo** (TF.js, MobileNet v2 weights, KNN classifier) → zero third-party network requests, works on locked-down library Wi-Fi.
- **Printed picture cards are the training subjects** (kids point the webcam at colour-printed images, not real objects). Creating those cards is deferred (Task 12).

## File layout
```
index.html              single page app shell (hash routing)
css/style.css           tokens: white bg, near-black text, one accent; big buttons; focus rings; print styles
js/app.js               router (#/home, #/teach, #/level/lighting, #/reflect, #/educator), progress bar
js/state.js             localStorage wrapper (mode, unlocked levels, journal answers, class names), startOver()
js/camera.js            enumerateDevices → webcam dropdown, getUserMedia, stop tracks on leave
js/classifier.js        load bundled MobileNet + KNN, addExample(classIdx), predict() loop, reset()
js/levels.js            LEVELS array — the ONE place to add a level (id, title, icon, challenge text, tips, journal prompts)
js/pages/*.js           home, teach, level (generic, renders any LEVELS entry), reflect, educator
js/ui/*.js              confidenceBars (emoji vs % mode), progressBar, glossary
vendor/tfjs/…           tf.min.js, mobilenet, knn-classifier (pinned versions)
models/mobilenet/…      model.json + weight shards
printables/             placeholder folder + README for future cards/guide
LICENSE                 CC BY 4.0 (content)  + note on code license
README.md               how to run locally, deploy, and add a level
```

## Tasks
1. **Scaffold & design system** — `index.html`, `css/style.css` with colour tokens (white, #1a1a1a text, one accent passing WCAG AA), 48px+ buttons, emoji/SVG icons beside every button label, visible `:focus-visible` rings, skip link, print stylesheet.
2. **Vendor AI libraries** — download pinned `@tensorflow/tfjs`, `@tensorflow-models/mobilenet`, `@tensorflow-models/knn-classifier` and MobileNet v2 weights into `vendor/` and `models/`; point `mobilenet.load({modelUrl})` at the local copy. Verify DevTools Network shows no external requests.
3. **State & privacy layer** (`state.js`) — localStorage keys for mode, progress, journal; "Start over" clears storage + KNN + stops camera, with a confirm dialog. No images ever stored: KNN keeps only MobileNet activations in memory, gone on reload.
4. **Router + progress bar** — hash routes; top bar Teach → Lighting → Angles → Clutter → Never Seen → Reflect, locked steps shown with 🔒 and `aria-disabled`, current step `aria-current="step"`. Beginner/Explorer toggle in the header.
5. **Homepage** — title, one-paragraph mission, "How it works" in 3 steps, glossary (classifier, training data, class, confidence, edge case, bias) at grade 3–5 reading level, big Start button.
6. **Camera module** — device dropdown (labels appear after first permission), switch cameras for USB webcams, friendly errors (no camera / permission denied / in use), mirrored preview, stop on route change.
7. **Teach station** — 2 classes (3 in Explorer), editable class names, "hold to record" buttons that work with mouse, touch, AND Space/Enter held down; picture counts (Explorer shows numbers, Beginner shows a filling meter); Train button enabled when each class has ≥10 examples; live confidence bars. Finishing unlocks Level 1.
8. **Confidence display** — Beginner: emoji + words ("😀 Pretty sure it's Cat", "🤔 Not sure"); Explorer: exact % bars and per-class counts. `aria-live="polite"` text, throttled so screen readers aren't flooded.
9. **Generic level page driven by `LEVELS`** — challenge card, live test view (reuses camera + classifier + bars), journal prompts (textarea, autosaved), "Next level" unlocks the next entry in order. Write content for Lighting, Angles, Clutter, Never Seen It.
10. **Reflect page** — lists all journal answers by level plus a closing "what did you learn about bias?" prompt; Print button (`window.print()` with clean print CSS); Start over button.
11. **Educator page** — workshop overview, links into `printables/`, privacy statement, CC BY 4.0 notice with attribution to Glocal Foundation of Canada.
12. **[LATER] Printable picture cards & guide** — colour-printable image cards that kids show to the webcam as training data (e.g. sets per level designed to expose lighting/angle/clutter/novelty failures), plus a facilitator guide. For now: placeholder folder + links.
13. **Accessibility & copy pass** — tab through every page, check contrast, alt text, labels, reading level of all text.
14. **Docs & deploy** — README: run locally (`python3 -m http.server`), GitHub Pages setup (deploy from `main` root), "How to add a level" (append one object to `js/levels.js`).

## Verification
- Serve locally with `python3 -m http.server 8000` and open in the built-in browser; walk the full flow: Home → Teach (record 2 classes, train) → each level → Reflect → Print preview.
- DevTools Network: after load, only same-origin requests; nothing sent while recording/predicting.
- Reload mid-way: progress + journal persist, trained model is gone (expected, explained in UI). Start over clears everything.
- Keyboard-only run-through (Tab/Shift-Tab/Space/Enter, including hold-to-record).
- Toggle Beginner/Explorer and confirm emoji vs % display and 2 vs 3 classes.
- Add a dummy 5th level to `levels.js` and confirm it appears in the progress bar and unlocks correctly, then remove it.
