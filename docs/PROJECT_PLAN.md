# AI Explorers: Project Plan (updated)

Glocal Foundation of Canada, AI Literacy Challenge. Owner: Damon. Status date: 2026-10-24.

This plan replaces the early build plan in [PLAN.md](PLAN.md). That plan covered building the How AI Sees app, which is now built. This one covers the whole project: the proposal submission, the tech infrastructure, the workshop materials, the December 17 pilot, and the January 8 retrospective.

## 1. Key dates

| Date | What |
| --- | --- |
| **Sun Oct 25, 2026** | **Your target to submit the grant application.** (Funding is rolling, so this is your own deadline, not GLOCAL's.) |
| Mon Oct 26 to Sun Nov 8 | Tech infrastructure (Phase 1), after the proposal is in |
| Fri Dec 4 | Content freeze: no new features or wording changes after this |
| Mon Dec 7 to Wed Dec 9 | Dry run on a real library laptop, then fix only |
| Mon Dec 14 | Print everything, prepare feedback cards and forms |
| **Thu Dec 17, 2026** | Pilot workshop (1 hour, in the library). The before and after questions, the class charter and the promise cards all happen this day |
| Late Dec 2026 to early Jan 2027 | 20/200 low-vision accessibility test with one young tester (see section 3A) |
| **Fri Jan 8, 2027** | **National award consideration deadline.** Submit the completed Challenge project (pilot + retrospective) by this date |
| Spring 2027 | Full program: run all 12 workshops at the library (after the award submission) |
| **Tue Mar 31, 2027** | **Final project completion deadline** (per the GLOCAL guidelines) |

Funding is on a rolling basis, so the grant application itself has no fixed due date; receiving funding is not required to qualify for a national award.

## 2. The program in brief

**Format (the same every workshop, 1 hour):** welcome and plan for the day (5 min), hands-on activity or game (25 to 30 min), a responsible AI question (5 to 10 min), wrap-up (5 min). Kids work in pairs. A librarian or volunteer leads from a printed guide.

**Structure: one pilot, then the full program.**

| Part | Sessions | When |
| --- | --- | --- |
| **Pilot** | 1 | **Thu Dec 17, 2026** — a one-hour preview, a preliminary test of the program |
| **Award submission** | — | **Jan 8, 2027** — submit the pilot plus the retrospective for national award consideration |
| **Full program** | 12 | **Spring 2027** — run all 12 workshops (the full catalogue in section 4), completing by the March 31, 2027 final deadline |

**The pilot is one session.** It is a preliminary test, not the full series. The pilot, the proposal and the retrospective are what get submitted by Jan 8. The full 12-workshop program runs in spring 2027, after the award submission, and finishes by March 31, 2027.

**The library provides:** a program room, laptops with Chrome (webcams for How AI Sees, tested and working), promotion to families, consent forms, anonymous feedback cards.

**We provide:** the AI Explorers website and games, a facilitator guide per workshop, large-print and tactile materials, a guardian note, and the feedback tools.

**How it spreads:** the website and guides are free and need no AI background, so any library can run the workshops without Damon there. This is a design requirement, and section 6 tests it.

## 3. What exists today, and what does not

| Built and working | Not built yet |
| --- | --- |
| How AI Sees app: Teach Station, four levels, journal, Reflect page, Model Card, one-page print | An AI Explorers hub that holds several games |
| Keyboard-only recording, focus outlines, screen-reader announcements, reduced motion | "Is It AI?" activity |
| Icon chips design, Beginner and Explorer modes | The four responsible-AI activities (Who's Missing?, Sure but Wrong, My Data My Choice, The AI Builder's Promise) |
| Printable picture cards and challenge cards | **No-camera mode, large-print mode, calm mode** (the measurement plan counts kids using these) |
| One facilitator guide (written for 60 to 75 minutes) | A guide per workshop in the fixed 1-hour format |
| Privacy by design: runs in the browser, no accounts, nothing saved except journal text and picture counts | Consent form, guardian note, feedback cards, pre and post question sheet, large-print and tactile materials |
| Live on GitHub Pages | A single canonical repo and a formal release process (section 5) |

## 3A. Accessibility validation with a low-vision tester

A real test of the access features, not just a checklist. We will test with **one young tester who has about 20/200 vision** (low vision / legally blind) to confirm a low-vision child can take part independently.

- **When:** after the pilot build is frozen, in the window late Dec 2026 to early Jan 2027, so the result can go in the retrospective.
- **What we check:** large-print and high-contrast handouts are readable; the tactile tiles and puffy-paint cards convey the pictures by touch; calm mode and no-camera mode work; the website is usable with the keyboard and a screen reader at a large zoom.
- **How:** the tester tries the materials and one activity. We write down what worked, what was too small or low-contrast, and what to change. We make the changes and note them.
- **Consent and privacy:** the tester's parent or guardian gives consent first. No name, photo or personal detail is recorded, only notes about the materials. This mirrors the no-data rule for the workshops.
- **Why it matters:** the impact plan counts which access options kids use. Testing with a real low-vision tester is stronger evidence than a self-check, and it fits GLOCAL's focus on real impact.

## 4. Game catalogue (implementable)

The twelve games. **How AI Sees is built.** The rest are specified so they can be built one at a time, each as a small module like adding a level.

**Shared engine (so each game is small to build):**
- Same stack as How AI Sees: plain HTML/CSS/JS, the already-bundled MobileNet + KNN, no server, no build step.
- Each on-screen game is a folder with one `game.js` and a small `data.json` (its items, answers and explanations). Adding a game is adding a folder plus one line in the hub list.
- Same rules for all: runs in the browser, no accounts, nothing uploaded, keyboard-only playable, high contrast, works offline once loaded. On-screen games must also run in **no-camera, large-print and calm** modes.
- Because webcam frames are never stored, any game that shows "example images" uses a small **prepared picture set** shipped with the game (this also makes it work with no camera).

### Unit 1 — How AI learns

**1. Is It AI?** · on-screen quiz · *pilot welcome*
- Show everyday things one at a time (toaster, spam filter, calculator, voice assistant, light switch, photo face-tagging, vending machine, video recommendations). Kid taps **AI** or **Not AI**, then sees a one-line "why".
- Build: a tap-two-buttons quiz reading ~15 items from `data.json` (each: name, icon, answer, one-line reason); running score; no timer (calm-friendly).
- Point: AI is a system that **learns from examples**; not every machine is AI.

**2. How AI Sees** · on-screen, webcam · **BUILT** · *pilot main activity*
- Teach a webcam classifier with picture cards, then try to fool it (lighting, angles, clutter, never-seen). Already done, including no-camera fallback to add.

### Unit 2 — Using AI responsibly

**3. Who's Missing?** · on-screen demo · *pilot ethics option*
- A classifier is pre-trained on a **narrow** set (shown as thumbnails, e.g. only red shapes). Kid tests new items; things unlike the training set fail. Reveal what was left out.
- Build: a fixed biased sample set + a "test these" tray; no webcam needed. Reuses the How AI Sees engine with a baked dataset.
- Point: sampling bias — who gets left out of the examples gets the worst results.

**4. Sure but Wrong** · on-screen · *pilot ethics option*
- Show an AI's **confident** answer that is wrong (a made-up animal at "99% cat", a blurry photo). Kid votes "right or wrong?", then sees the truth and the confidence side by side.
- Build: a slideshow of ~8 prepared cases from `data.json`, a confidence meter, a vote button, a reveal.
- Point: sounding sure is not the same as being correct.

**5. My Data, My Choice** · unplugged + on-screen
- "Free app" cards ask for permissions (camera, location, contacts, voice). Kids sort each into **needed / nice / no way**, then a twist card says the company keeps the data to train its AI.
- Build: printable app cards and permission cards, plus an on-screen version that taps permissions into three bins and shows the twist.
- Point: privacy, consent, and the data "trade".

**6. The AI Builder's Promise** · unplugged + on-screen
- Kids write a **class charter** and personal **promise cards** ("I will check if an AI could be unfair to someone").
- Build: printable promise-card and charter-poster templates, plus a small on-screen "pick your promises" page that prints.
- Point: being a responsible builder and user.

### Unit 3 — How machines learn

**7. Teach by Example** · on-screen, webcam or no-camera
- A simpler teach-and-guess: show two classes, watch it learn from only a few examples, add more and watch it improve.
- Build: a stripped-down teach step reusing the How AI Sees classifier; works with the prepared picture set when there is no camera.
- Point: more and more varied examples make it better.

**8. What Does It Notice?** · on-screen
- Show two near-identical cards that differ in one thing (same shape, different colour, or object vs background). Kid predicts what the AI keys on, then tests.
- Build: prepared card pairs + a predict-then-reveal flow.
- Point: models latch onto features, sometimes the wrong one (the background, not the object).

**9. The 20 Questions Machine** · on-screen + unplugged
- Kid thinks of an animal from a shown list; the machine asks yes/no questions and narrows it down, then shows the question tree it used.
- Build: a hardcoded **decision tree** over ~15 animals in `data.json`; reveal the tree at the end. The **masking-tape floor decision tree** is the unplugged twin.
- Point: how rules split things step by step (decision trees).

**10. Learning or Memorising?** · on-screen
- Train on a few cards, then test on (a) a card it already saw and (b) a brand-new one. If it only aces the seen ones, it memorised instead of learned.
- Build: a demo that shows "seen" accuracy vs "new" accuracy with the prepared set.
- Point: memorising vs truly learning (overfitting).

**11. How Sure Is It?** · on-screen
- Show inputs from very clear to very fuzzy; kid predicts the confidence bar, then sees the real one.
- Build: prepared inputs ordered by clarity + a predict-the-bar then reveal; reuses the How AI Sees confidence bars.
- Point: confidence and uncertainty.

**12. Why Did It Pick That?** · on-screen, no-camera
- The machine guesses, then shows the **closest examples it matched** ("I picked Cat because it looked like these"). Natural with KNN, which matches nearest neighbours.
- Build: extend the engine to show the nearest prepared example thumbnails. Uses the prepared set, **not** webcam frames, because we never store webcam images.
- Point: explainability — why an AI made its choice.

### Build order (fits the weekly plan)
1. How AI Sees no-camera fallback (needed for Week 3 access modes).
2. Is It AI?, Who's Missing?, Sure but Wrong — the pilot games (Weeks 3–4).
3. My Data My Choice + The AI Builder's Promise — mostly printables (Week 5).
4. The six Unit 3 games — after the pilot, for the later sessions.

## 5. Hard constraint: formalize the tech infrastructure

**Decision: GitHub Pages is the only hosting.** Wherever any document, proposal or budget would say "website hosting", it says **GitHub Pages (free static hosting)** instead. That means no hosting fee, no server, no accounts, no CDN, no analytics. The $210 request carries no hosting cost.

| Part | Standard |
| --- | --- |
| Host | GitHub Pages, deployed from `main`, root folder, with `.nojekyll` |
| Canonical repo | One repo is the source of truth (Q2). Other copies get a README that points to it. v1 stays as an archive, untouched |
| Changes | Work on a branch, check, then merge to `main`. After the Dec 4 freeze, only bug fixes |
| Releases | Tag the pilot build `pilot-2026-12-17` and publish a GitHub Release. Rollback = redeploy the previous tag |
| Privacy rules (never break) | No external requests (all AI files bundled), strict Content-Security-Policy, no cookies, no analytics, no uploads, camera frames never saved. Only journal text and picture counts live in `localStorage`, erased by "Start over" |
| Automated checks | A GitHub Actions workflow that fails the build on: broken internal links, any request to another site, missing Content-Security-Policy, emoji in the page, files over 25 MB |
| Offline fallback | The single-file build (`googleSitesTest/build.py`) or a zip on a USB stick, for a library network failure on the day |
| Browser | Chrome on the library laptops. Built-in webcams tested and working |
| Documentation | `README.md` (how to run it), `PRIVACY.md` (what is and is not stored), a one-page "Run it at your library" guide, `LICENSE` and `THIRD_PARTY_NOTICES.md` |

## 6. Task breakdown: what the agent does, what you verify

**How to use this.** Give the agent one task at a time, in order. Each task ends with the agent's work on a branch or in a document, never straight onto `main`. You run the check in the last column, then say "approved" or send fixes. Do not start the next task until the current one is approved. Dates are targets, counted back from Dec 17.

### Phase 0: Decisions (week of Oct 26)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| D1 | Close the remaining open questions | Lists what is left in section 11 and a recommended answer for each | You answer each question in one line |
| D2 | Pick the canonical repo and the final site name | Compares the three repos, recommends one, drafts the plan to point the others at it. Working title is **How Does AI Work?** | You approve the name and the final URL. **Do not print the web address on anything until this is final.** Renaming a repo changes its GitHub Pages address, and the old address stops working |

### Phase 1: Tech infrastructure (Oct 26 to Nov 8)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| T1 | Consolidate to one repo on GitHub Pages | Moves content, adds pointer READMEs to the other copies, confirms Pages is on | The final URL loads in Chrome on a library laptop |
| T2 | Repo structure and docs | Writes `README.md`, `PRIVACY.md`, "Run it at your library" one-pager, updates licence notices | A person who has never seen it can follow the README to open the site |
| T3 | Automated checks | Writes the GitHub Actions workflow from section 5 | You add a broken link on a test branch and the check fails |
| T4 | Privacy verification | Writes a short test script and report: no external requests, nothing stored but journal text and counts | You open DevTools, Network tab, and see only the site's own files |
| T5 | Release and rollback | Adds the tag and release steps and a one-page rollback guide | You practise a rollback once |
| T6 | Offline fallback | Rebuilds the single-file version, adds a USB-stick instruction sheet | It opens and trains on a laptop with the Wi-Fi off |

### Phase 2: Proposal submission package (submit by Sun Oct 25)

You are submitting tomorrow, so this is a short sprint. The full draft, mapped to every form field, is in [PROPOSAL_DRAFT.md](PROPOSAL_DRAFT.md). What's left is yours: fill the [brackets] and submit. Suggested order: P1, P3, P2, P4, P5, P6, P7, then P8. The agent can draft everything below from this document. It cannot log in to the submission portal, sign, or make commitments for you.

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| P1 | Project summary (150 words, grade 10) | Adapts the program paragraph already written | Every claim is true and matches what you will run |
| P2 | Full proposal narrative | Problem, audience, program model, workshop format, units and timeline, how it spreads | Names, dates, partner details and the library's role are correct |
| P3 | Budget and justification | Builds the table from section 10 (your real figures) and states no hosting cost because the site is on GitHub Pages | Every figure matches a receipt or quote. The request is the exact total, **$216.67** (decided Oct 24) |
| P4 | Impact measurement plan | Turns the table in section 9 into proposal wording, with the GLOCAL idea that impact "is not measured only by the number of people reached" | It matches what you will really collect |
| P5 | Inclusion and accessibility statement | Describes the access options (no-camera, large print, calm mode, quiet corner) | Each option really exists by Dec 17 |
| P6 | Privacy and consent documents | Drafts the consent form, guardian note and data statement: no names, photos or personal details | A librarian or guardian reads them and finds nothing confusing |
| P7 | Risks and mitigation | Network failure, camera permission, low attendance, kids absent for the post-test | You add any risk you know about |
| P8 | Final package check | Cross-checks the whole package against the submission requirements and flags gaps | **You submit it yourself** |

### Phase 3: Workshop product (Nov 9 to Dec 4)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| W1 | Pilot run sheet | Writes the exact 60 minutes for Dec 17 using the 5 / 25 to 30 / 5 to 10 / 5 format (see Q1) | You time it out loud |
| W2 | Facilitator guide for the pilot | Rewrites the existing guide for the fixed 1-hour format, in plain language for a volunteer with no AI background | A librarian reads it cold and can lead the session |
| W3 | Access options in the app | Builds **no-camera mode** (built-in sample pictures instead of the webcam), **large-print mode** and **calm mode** (no motion, softer colours) | You test each one by keyboard and with a screen reader, and they never need the webcam |
| W4 | Ethics activities for the pilot | Writes the printable cards and prompts for the responsible AI question (from Who's Missing?, Sure but Wrong, My Data My Choice, The AI Builder's Promise) | You try one with a friend. It takes 5 to 10 minutes |
| W5 | Large-print and tactile materials | Produces large-print versions of every handout and a spec for tactile cards (raised outlines, textured shapes) | You print one set and check legibility. Tactile cards are made by hand |
| W6 | Pre and post question sheet | Prints the three anonymous questions, before and after (see section 9) | Reading level is fine for 9 to 12 |
| W7 | Feedback cards and librarian form | Anonymous kid feedback card and a short librarian form | No question collects a name or a personal detail |
| W8 | Tally tool | A simple spreadsheet or page where you type in the paper answers and it totals them | You enter 5 fake sheets and the totals are right |

### Phase 4: Pilot readiness (Dec 4 to Dec 16)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| R1 | Content freeze and release | Tags `pilot-2026-12-17`, publishes the release, builds the offline copy | The tagged site is the one you will use |
| R2 | Dry run | Writes a test script for a real library laptop (camera, keyboard-only run, print, calm and no-camera modes) | You run it on the actual hardware and write down every problem |
| R3 | Fixes only | Fixes the problems from R2 | You re-run the failing steps |
| R4 | Promotion and consent pack | Flyer for families, consent forms, guardian note, ready to print | The library approves the flyer |
| R6 | Low-vision test (20/200) | Writes the test script and the notes template for the session in section 3A | You run it with the tester (guardian consent first); we apply the fixes |
| R5 | Day-of checklist | One page: setup, who does what, what to do if the camera, network or print fails | You walk through it once |

### Phase 5: Workshop day, Thursday Dec 17

The agent has no role in the room. You (and the librarian) run the session from the printed guide, hand out the before and after sheets, and collect the feedback cards.

### Phase 6: Retrospective (Dec 18 to Jan 8)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| X1 | Data entry check | Helps design the entry sheet; you type in the paper results | Totals match the paper |
| X2 | Analysis | Before and after change for each question, access options used, barriers seen, librarian feedback | Every number traces back to the paper |
| X3 | Retrospective draft | Findings, what worked, what to change, what spreads | The conclusions are honest, including what did not work |
| X4 | Spread outreach | Drafts a short email and one-pager for other libraries and schools who might try it | You send the emails |
| X5 | Final submission | Packages the retrospective | **You submit it by Jan 8** |

## 7. Rules for working with the agent

1. One task at a time, in order. Nothing starts until the last task is approved.
2. The agent proposes; you decide. It never merges to `main`, submits a form, signs anything, or contacts anyone for you.
3. It never invents facts. If it does not have a price, a name, a date or a number, it writes "TBC" and asks.
4. It never collects real data. All testing uses fake data, with no photos, names or personal details.
5. Every change keeps the privacy rules in section 5.
6. Every task ends with a short report: what changed, how it was tested, and what still needs your eyes.

## 8. What only you can do

- Submit the proposal and the retrospective.
- Confirm the library's role, dates and room, and who the librarian or volunteer is.
- Approve all budget figures.
- Get a librarian to read the guide cold.
- Run the dry run and the workshop on real hardware.
- Print, cut and make the tactile cards.
- Handle consent forms and guardians.
- Type in the paper results.

## 9. Impact measurement

We measure whether kids' understanding changed, not just how many came.

| What we measure | How | When |
| --- | --- | --- |
| Understanding of AI and ethics | Three anonymous questions before and after: "Can AI be wrong if it sounds sure?", "Why might AI work for some people and not others?", "What makes AI better?" | Dec 17, 2026 |
| Kids' own ideas about responsible AI | Class charter and promise cards (no names) | Dec 17, 2026 |
| Inclusion | Which access options kids used (no-camera, large print, calm mode, quiet corner) and any barriers seen | Each workshop |
| Low-vision accessibility | One-on-one test with a 20/200 tester: what was readable or usable, what was fixed (no personal data) | Late Dec 2026 to early Jan 2027 |
| Partner view | Short feedback form from the librarians | After each workshop |
| Reach and effort | Number of kids, workshops run, Damon's service hours | Ongoing |
| Spread | Libraries or schools that agree to try the program | By Jan 8, 2027 |

No names, photos or personal details are collected.

## 10. Budget

Figures supplied by Damon on Oct 24, 2026. Totals below are calculated from those figures.

| Item | Cost | Purpose |
| --- | --- | --- |
| Claude Pro subscription | $84.00 ($28 per month, 3 months) | Bounce ideas, code the website, organize thoughts, and test ideas to make them more realistic |
| Large-print colour handouts | $12.80 (32 pages at $0.40) | Large-print, high-contrast handouts so low-vision kids can take part independently |
| 3D-printed tactile tiles, RPL Launch Pad | $16.00 | Texture tiles so kids who cannot see the screen can feel pictures and diagrams. *Inferred breakdown, please confirm: 100 g at $0.10 per gram = $10, 4 hours at $1 per hour = $4, plus a $2 fee* |
| Cardstock, 250 sheets | $19.99 | Thick cards for tactile aids, sorting cards and promise cards, used across the workshops |
| Masking tape, 2 rolls | $9.98 | Floor decision tree: teaches how a computer follows rules |
| Chart paper | $21.49 | Class charter |
| Markers, 8-pack | $14.29 | Class rules, drawing on cards, confidence guessing games. Bold markers help low-vision kids read |
| Lamination | $12.99 | Protects the cards so they last across sessions |
| Puffy paint | $14.00 | Dries hard, so it makes tactile aids |
| **Subtotal** | **$205.54** | |
| BC tax (12%) | $11.13 | Equals 12% of $92.74 (tape, cardstock and the workshop supplies). The subscription, printing and 3D tiles appear not to be taxed. Please confirm |
| **Total** | **$216.67** | |

**Hosting: $0.** The site runs on GitHub Pages (free static hosting), so there is no hosting line.

**Decided Oct 24:** the request is the exact total, **$216.67** (not the earlier $210). How the tax was split does not matter, so the calculated figure stands. Per the brief, GLOCAL offers need-based support up to $500, and funding is not required to win an award.

**To keep in mind:**
- **The Claude Pro subscription is the biggest line (about 39%).** A reviewer may ask why. The proposal should tie it to concrete deliverables: the website, the guides, the access modes and the retrospective analysis.
- **Do not describe any cost as "website hosting".** If a reviewer asks about hosting, the answer is GitHub Pages at no cost.

## 11. Open questions

**Answered on Oct 24:**

| Was | Answer |
| --- | --- |
| Proposal deadline | Today, Oct 24, 2026 |
| How the pilot and full run fit together | One pilot (Dec 17), then the full 12-workshop program in spring 2027 |
| Date of the class charter and promise cards | Dec 17, 2026 (same day as the pilot) |
| Budget lines | Supplied. See section 10 |
| Request amount | Exact total, $216.67 |
| Which items were taxed | Does not matter; the calculated figure stands |
| Site name | Working title **How Does AI Work?**, may change |

**Still open:**

| # | Question | Recommended answer |
| --- | --- | --- |
| Q1 | What exactly runs in the one-hour pilot? | A preview of the program: How AI Sees as the 25 to 30 minute activity, one responsible AI question (Sure but Wrong or Who's Missing?), and the three before and after questions |
| Q2 | In the pilot hour, which responsible-AI game runs — Sure but Wrong or Who's Missing? | Pick one; both are specified in section 4 |
| Q3 | Which repo is canonical, and what is the final name? | Keep `theniceversion` as canonical until the name is final, then rename once, before anything with the web address is printed |
| Q4 | How many kids and pairs, and how many laptops, in the pilot? | Confirm with the library |

## 12. Risks

| Risk | What we do |
| --- | --- |
| Library network or Wi-Fi fails | Offline single-file copy and a USB stick |
| Camera permission blocked on a laptop | Allow the camera during setup. No-camera mode is the fallback |
| Low attendance | Promotion starts early. The pilot is a preliminary test, so small numbers are acceptable |
| Kids miss the post-test | The post-test is the last 5 minutes of the same session |
| Volunteer is not comfortable with AI | The guide is written for a cold read. A librarian tests it in week 4 |
| A change breaks the site after the freeze | Tags and a rollback guide. Only bug fixes after Dec 4 |
| Privacy mistake | Automated checks and the Network-tab test in T4 |
| Budget questioned (large software line) | Tie each line to a deliverable, as the draft does |
| Renaming the repo breaks printed links | Do not print the web address until the name is final (D2) |
