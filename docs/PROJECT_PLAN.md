# AI Explorers: Project Plan (updated)

Glocal Foundation of Canada, AI Literacy Challenge. Owner: Damon. Status date: 2026-10-24.

This plan replaces the early build plan in [PLAN.md](PLAN.md). That plan covered building the How AI Sees app, which is now built. This one covers the whole project: the proposal submission, the tech infrastructure, the workshop materials, the December 17 pilot, and the January 8 retrospective.

## 1. Key dates

| Date | What |
| --- | --- |
| Sat Oct 24, 2026 | This plan written |
| **TBC** | **Proposal submission deadline. Confirm with GLOCAL and put it here. Everything in section 5 works back from it.** |
| Fri Dec 4 | Content freeze: no new features or wording changes after this |
| Mon Dec 7 to Wed Dec 9 | Dry run on a real library laptop, then fix only |
| Fri Dec 11 | Class charter and promise cards (from the measurement plan; see open question Q4) |
| Mon Dec 14 | Print everything, prepare feedback cards and forms |
| **Thu Dec 17, 2026** | **Project due. Pilot workshop (1 hour, in the library)** |
| **Fri Jan 8, 2027** | **Retrospective due (judging submission and evaluation)** |

## 2. The program in brief

**Format (the same every workshop, 1 hour):** welcome and plan for the day (5 min), hands-on activity or game (25 to 30 min), a responsible AI question (5 to 10 min), wrap-up (5 min). Kids work in pairs. A librarian or volunteer leads from a printed guide.

| Unit | Workshops | When |
| --- | --- | --- |
| 1. How AI learns | Is It AI?; How AI Sees | Pilot: Dec 17, 2026 |
| 2. Using AI responsibly | Who's Missing?; Sure but Wrong; My Data, My Choice; The AI Builder's Promise | Ethics activities run inside the pilot; full unit from early 2027 |
| 3. How machines learn | Teach by Example; What Does It Notice?; The 20 Questions Machine; Learning or Memorising?; How Sure Is It?; Why Did It Pick That? | Spring 2027 |

**The pilot is one session.** It is a preliminary test, not a workshop series. See Q1 for how to fit Unit 1 and the ethics activities into one hour.

**The library provides:** a program room, laptops with Chrome (webcams for How AI Sees, tested and working), promotion to families, consent forms, anonymous feedback cards.

**We provide:** the AI Explorers website and games, a facilitator guide per workshop, large-print and tactile materials, a guardian note, and the feedback tools.

**How it spreads:** the website and guides are free and need no AI background, so any library can run the workshops without Damon there. This is a design requirement, and section 5 tests it.

## 3. What exists today, and what does not

| Built and working | Not built yet |
| --- | --- |
| How AI Sees app: Teach Station, four levels, journal, Reflect page, Model Card, one-page print | An AI Explorers hub that holds several games |
| Keyboard-only recording, focus outlines, screen-reader announcements, reduced motion | "Is It AI?" activity |
| Icon chips design, Beginner and Explorer modes | The four responsible-AI activities (Who's Missing?, Sure but Wrong, My Data My Choice, The AI Builder's Promise) |
| Printable picture cards and challenge cards | **No-camera mode, large-print mode, calm mode** (the measurement plan counts kids using these) |
| One facilitator guide (written for 60 to 75 minutes) | A guide per workshop in the fixed 1-hour format |
| Privacy by design: runs in the browser, no accounts, nothing saved except journal text and picture counts | Consent form, guardian note, feedback cards, pre and post question sheet, large-print and tactile materials |
| Live on GitHub Pages | A single canonical repo and a formal release process (section 4) |

## 4. Hard constraint: formalize the tech infrastructure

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

## 5. Task breakdown: what the agent does, what you verify

**How to use this.** Give the agent one task at a time, in order. Each task ends with the agent's work on a branch or in a document, never straight onto `main`. You run the check in the last column, then say "approved" or send fixes. Do not start the next task until the current one is approved. Dates are targets, counted back from Dec 17.

### Phase 0: Decisions (week of Oct 26)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| D1 | Confirm the facts the plan depends on | Lists every open question in section 9 and a recommended answer for each | You answer each question in one line |
| D2 | Pick the canonical repo and site name | Compares the three repos, recommends one, drafts the plan to point the others at it | You approve the name and the final URL |

### Phase 1: Tech infrastructure (Oct 26 to Nov 8)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| T1 | Consolidate to one repo on GitHub Pages | Moves content, adds pointer READMEs to the other copies, confirms Pages is on | The final URL loads in Chrome on a library laptop |
| T2 | Repo structure and docs | Writes `README.md`, `PRIVACY.md`, "Run it at your library" one-pager, updates licence notices | A person who has never seen it can follow the README to open the site |
| T3 | Automated checks | Writes the GitHub Actions workflow from section 4 | You add a broken link on a test branch and the check fails |
| T4 | Privacy verification | Writes a short test script and report: no external requests, nothing stored but journal text and counts | You open DevTools, Network tab, and see only the site's own files |
| T5 | Release and rollback | Adds the tag and release steps and a one-page rollback guide | You practise a rollback once |
| T6 | Offline fallback | Rebuilds the single-file version, adds a USB-stick instruction sheet | It opens and trains on a laptop with the Wi-Fi off |

### Phase 2: Proposal submission package (Nov 2 to Nov 20; adjust to the real deadline)

The agent can draft everything below from this document. It cannot log in to the submission portal, sign, or make commitments for you.

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| P1 | Project summary (150 words, grade 10) | Adapts the program paragraph already written | Every claim is true and matches what you will run |
| P2 | Full proposal narrative | Problem, audience, program model, workshop format, units and timeline, how it spreads | Names, dates, partner details and the library's role are correct |
| P3 | Budget and justification for $210 | Builds the table from your real quotes. Marks every number it does not have as "TBC" and states no hosting cost because it is on GitHub Pages | Every figure matches a real price. Mention that GLOCAL offers need-based support up to $500 only if it helps |
| P4 | Impact measurement plan | Turns the table in section 8 into proposal wording, with the GLOCAL idea that impact "is not measured only by the number of people reached" | It matches what you will really collect |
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
| W6 | Pre and post question sheet | Prints the three anonymous questions, before and after (see section 8) | Reading level is fine for 9 to 12 |
| W7 | Feedback cards and librarian form | Anonymous kid feedback card and a short librarian form | No question collects a name or a personal detail |
| W8 | Tally tool | A simple spreadsheet or page where you type in the paper answers and it totals them | You enter 5 fake sheets and the totals are right |

### Phase 4: Pilot readiness (Dec 4 to Dec 16)

| ID | Task | Agent does | You verify |
| --- | --- | --- | --- |
| R1 | Content freeze and release | Tags `pilot-2026-12-17`, publishes the release, builds the offline copy | The tagged site is the one you will use |
| R2 | Dry run | Writes a test script for a real library laptop (camera, keyboard-only run, print, calm and no-camera modes) | You run it on the actual hardware and write down every problem |
| R3 | Fixes only | Fixes the problems from R2 | You re-run the failing steps |
| R4 | Promotion and consent pack | Flyer for families, consent forms, guardian note, ready to print | The library approves the flyer |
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

## 6. Rules for working with the agent

1. One task at a time, in order. Nothing starts until the last task is approved.
2. The agent proposes; you decide. It never merges to `main`, submits a form, signs anything, or contacts anyone for you.
3. It never invents facts. If it does not have a price, a name, a date or a number, it writes "TBC" and asks.
4. It never collects real data. All testing uses fake data, with no photos, names or personal details.
5. Every change keeps the privacy rules in section 4.
6. Every task ends with a short report: what changed, how it was tested, and what still needs your eyes.

## 7. What only you can do

- Submit the proposal and the retrospective.
- Confirm the library's role, dates and room, and who the librarian or volunteer is.
- Approve all budget figures.
- Get a librarian to read the guide cold.
- Run the dry run and the workshop on real hardware.
- Print, cut and make the tactile cards.
- Handle consent forms and guardians.
- Type in the paper results.

## 8. Impact measurement

We measure whether kids' understanding changed, not just how many came.

| What we measure | How | When |
| --- | --- | --- |
| Understanding of AI and ethics | Three anonymous questions before and after: "Can AI be wrong if it sounds sure?", "Why might AI work for some people and not others?", "What makes AI better?" | Dec 17, 2026 |
| Kids' own ideas about responsible AI | Class charter and promise cards (no names) | Dec 11, 2026 (see Q4) |
| Inclusion | Which access options kids used (no-camera, large print, calm mode, quiet corner) and any barriers seen | Each workshop |
| Partner view | Short feedback form from the librarians | After each workshop |
| Reach and effort | Number of kids, workshops run, Damon's service hours | Ongoing |
| Spread | Libraries or schools that agree to try the program | By Jan 8, 2027 |

No names, photos or personal details are collected.

## 9. Open questions

| # | Question | Recommended answer |
| --- | --- | --- |
| Q1 | The pilot is one hour but lists two workshops (Is It AI?, How AI Sees) plus ethics activities. What runs? | Run **How AI Sees** as the 25 to 30 minute activity. Use a short "Is It AI?" quiz as the 5-minute welcome. Use one ethics prompt (Sure but Wrong or Who's Missing?) for the responsible AI question |
| Q2 | Which repo is the canonical one, and what is the site called? The brief says "AI Explorers"; the app says "How AI Sees" | One repo, one hub called AI Explorers, with How AI Sees as the first game |
| Q3 | What is the proposal submission deadline? | Fill in the table in section 1 |
| Q4 | Class charter and promise cards are dated Dec 11, before the Dec 17 workshop. Is that a separate session? | Confirm whether it happens in a school or club session, or move it into the pilot |
| Q5 | Which budget lines make up the $210? | Printing, large-print and tactile materials, feedback cards. Confirm the real amounts. There is no hosting cost |
| Q6 | How many kids and pairs, and how many laptops? | Confirm with the library |

## 10. Risks

| Risk | What we do |
| --- | --- |
| Library network or Wi-Fi fails | Offline single-file copy and a USB stick |
| Camera permission blocked on a laptop | Allow the camera during setup. No-camera mode is the fallback |
| Low attendance | Promotion starts early. The pilot is a preliminary test, so small numbers are acceptable |
| Kids miss the post-test | The post-test is the last 5 minutes of the same session |
| Volunteer is not comfortable with AI | The guide is written for a cold read. A librarian tests it in week 4 |
| A change breaks the site after the freeze | Tags and a rollback guide. Only bug fixes after Dec 4 |
| Privacy mistake | Automated checks and the Network-tab test in T4 |
