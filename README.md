# Portfolio

A paper-and-ink portfolio built with React and Vite. No router or animation library.

## Run it
Needs Node 20.19+ or 22.12+.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview   # serve the build

## Files

    index.html                 page shell, sets the theme before first paint
    vercel.json                Vercel: Vite preset + deep-link rewrites
    public/                    favicon, Netlify redirects
    src/content.js             ALL text, links, projects, figures, offers
    src/App.jsx                routing, page-turn trigger, loading states
    src/lib/router.js          routes; array order decides turn direction
    src/lib/pageFlip.js        page turn and reduced-motion fade
    src/lib/pages.js           page chunks, loader timing
    src/lib/paper.js           draws the paper fibre texture
    src/components/            Cursor, InkLoader, BottomNav, Link, Icons, Art
    src/pages/                 Home, Projects, Me, Contact, Missing
    src/styles/                base (colours, type, nav), pages, effects

## Fix in your public repos
The redesign links to these, so visitors can compare them with the site. Checked from the code and saved notebook outputs (nothing was re-run) on 26 Nov 2026.
- **fraud-detection-project:** `model.pkl` holds logistic regression, not XGBoost. If a demo uses this file, take it down until fixed. See PROJECT_IDEAS.md, idea 1.
- **house-price-model:** the README says R² 0.87. The saved outputs I found show 0.490 (`notebook/EDA.ipynb`) and -2698.926 (`EDA.ipynb`). Correct the README, including the error and savings figures, unless you can reproduce them.
- **lagos-traffic-predictor:** `app.py` says "real Lagos traffic records"; the README says the data is simulated. The app also calls itself XGBoost-style but trains scikit-learn gradient boosting. It uses `delay_min` as an input; in the data, every Severe row has a delay of 22.6 to 70.9 minutes and every None row 2.6 or less, so it largely gives away the label. You wouldn't know the delay before predicting it. Remove it and re-measure.
- **laptop-sleep-timer:** the README says it monitors inactivity; `sleep_timer.py` runs a countdown. It also contains a path with your Windows user folder.

## Before you publish
- [ ] WhatsApp isn't on your current site. This link would publish your phone number; remove it in `src/content.js` if you don't want that.
- [ ] The X link now matches your current site (`@IfeanyiOs1`).
- [ ] The skills list is copied from your current site. Keep only what you can discuss in an interview.
- [ ] Approve "Who can I help?" and "Ways to work together". The offer is a draft.
- [ ] Check project descriptions and statuses, especially work whose code I haven't seen (OjaBrain, DieselConnect, E-Ticket and others without a code link).
- [ ] The two featured pictures are labelled illustrations. Swap in real screenshots when ready.
- [ ] Add an `og:image` (1200x630) in `index.html` so shared links get a preview image.

## Deploy to Vercel (your existing setup)
Your current site auto-deploys from `0sinach1/portfolio_web-progress` on push to `main`, so work on a branch:

1. `git clone https://github.com/0sinach1/portfolio_web-progress && cd portfolio_web-progress`
2. `git switch -c redesign`
3. Replace the old Create React App files with the contents of this folder. Keep `.git`, and keep any assets you want (CV, images) by moving them into `public/`. This redesign doesn't carry over old code.
4. `npm install && npm run build`. Commit, including the new `package-lock.json`, and push the branch.
5. Open the Vercel preview URL for the branch and test on your phone.
6. If the preview build fails, check Project Settings: build command `npm run build`, output `dist`. Remove old CRA overrides.
7. Merge into `main` when happy.

**Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles deep links.

## Tuning
| Change | Where |
|---|---|
| Turn speed (600 to 900ms) | `FLIP_MS` in `lib/pageFlip.js` |
| First-visit loader length | `FIRST_VISIT_MIN_MS` in `lib/pages.js` (0 removes the hold) |
| Preview the loader | add `?ink=4000` to the URL |
| Colours | variables at the top of `styles/base.css`; the plates, art, cursor and favicon also use the hex values directly |
| Cursor lag | the `70` in `components/Cursor.jsx` (higher is slower) |

## How it behaves
- The page turn is a 2D peel along a slanted fold, with shading and shadows. It isn't a 3D paper simulation.
- With reduced motion on: pages cross-fade, the loader is still, the cursor doesn't lag.
- The custom cursor only appears with a mouse or trackpad.
- The loader appears on first visit (held at least 900ms, by choice) and whenever a page file isn't ready yet. Other pages are fetched in the background unless the browser reports data saver or 2G (not every browser reports this).
- This is a client-rendered site, so link previews use the tags in `index.html` for every page.
