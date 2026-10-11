# 👁️ How AI Sees

An AI literacy challenge for kids aged 9–12, made for a library coding-club workshop (Glocal Foundation of Canada).

Learners train a small image classifier with a webcam, then try to make it fail with bad lighting, odd angles, clutter, and things it has never seen. They write down *why*. The lesson: **AI only learns from the examples it is given, so narrow examples cause errors and bias.**

## Privacy (non-negotiable)

- Runs 100% in the browser. No server, login or analytics.
- Webcam pictures are never saved or uploaded. Only numbers about each picture are kept in memory, and they disappear when the page reloads.
- Journal answers live only in `localStorage`. The **Start over** button erases them.
- `index.html` has a Content-Security-Policy that makes the browser refuse to contact any other website. All AI files are bundled in this repo.

## Run it on your computer

Browsers block ES modules and the webcam on plain `file://` pages, so use a tiny local server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (`localhost` is allowed to use the webcam.) On Windows use `py -m http.server 8000`.

## Put it on GitHub Pages

1. Make the repo public (free GitHub Pages needs that).
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `main` and `/ (root)`, then Save.
3. After a minute the site is at `https://<your-username>.github.io/HowAISees/`. It is served over https, which Chrome needs for the webcam.

All links are relative, so it works from that sub-folder. There is no build step: what you see in the repo is what gets served.

## Before each workshop

See the [facilitator guide](printables/guide.html). Short version:

1. Print [`printables/cards.html`](printables/cards.html) **in colour** and cut out the cards.
2. Open the site once on every laptop (this downloads and caches the ~15 MB of AI files).
3. Allow the camera, check USB webcams show up, then press **Start over** on each laptop.

## How the code is organised

```
index.html            the page shell (header, progress bar, footer, privacy policy)
css/style.css         colours, big buttons, focus rings, print styles
css/sheets.css        extra styles for the printable pages
js/app.js             router + Start over + Beginner/Explorer toggle
js/levels.js          ⭐ the list of levels. Add new levels here.
js/flow.js            order and locking of steps (built from levels.js)
js/config.js          numbers you can tweak (pictures needed, thresholds, …)
js/state.js           everything saved in localStorage
js/classifier.js      MobileNet + KNN (loads the bundled files)
js/camera.js          webcam helpers and friendly error messages
js/pages/             home, teach, level, reflect, educator
js/ui/                progress bar, camera box, confidence bars
printables/           cards, challenge cards, facilitator guide
vendor/tfjs/          TensorFlow.js, MobileNet and KNN libraries (pinned versions)
models/mobilenet_v2/  MobileNet V2 weights
```

## Add a new level

Open [`js/levels.js`](js/levels.js), copy one of the objects in the `LEVELS` list, and change the words:

```js
{
  id: 'colours',                // used in the web address: #/level/colours
  short: 'Colours',             // label in the progress bar
  icon: '🎨',
  title: 'Level 5: Colours',
  mission: 'Can you fool the computer with coloured paper?',
  steps: ['Hold coloured paper behind the card.', '…'],
  think: 'What colour was the background when you taught it?',
  cards: 'Sun and Fish cards',
  prompts: [
    { id: 'changed', text: 'What did you change?' },
    { id: 'why', text: 'Why did it get confused?' },
  ],
}
```

Save, reload, and the new level appears in the progress bar, unlocks after the one before it, shows up on the Reflect page, and gets a printable challenge card. No other file needs to change.

## Add a new picture card

In [`printables/cards.js`](printables/cards.js), write a function that returns SVG shapes (see `sun`, `fish`, `rocket`) and add it to a sheet in `SHEETS`.

## Browser support

Built and tested for Chrome. It uses WebGL, so Chrome on Windows library laptops works without extra setup.

## Keyboard use

Everything works with the keyboard. To record pictures, Tab to **Hold to record** and hold down <kbd>Space</kbd> or <kbd>Enter</kbd>.

## Licence

Lesson text, cards and guide: [CC BY 4.0](LICENSE). Third-party libraries: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
