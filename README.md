# Portfolio

A paper-and-ink portfolio built with React and Vite. No router or animation library.

## Run it
Needs Node 20.19+ or 22.12+.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview   # serve the build
    npm run photos    # prepare your pictures (see below)

## Add your pictures
Put originals in these `photos-inbox/` folders (create any that are missing; the inbox is ignored by Git), then run `npm run photos`.

| Folder | Shows up |
|---|---|
| `photos-inbox/portrait/` | Home, in place of the placeholder (the first file by name; a 4:5 crop looks best) |
| `photos-inbox/gallery/` | The Photos page |
| `photos-inbox/away/trumpet/`, `dj/`, `running/`, `badminton/`, `camera/`, `games/`, `cars/` | The matching row under “Away from the editor” (first four by name) |

The script writes smaller WebP copies into `src/media/` without EXIF data, so GPS location isn't published. It doesn't hide anything visible in the picture. If an iPhone HEIC file is skipped, export it as JPG.

- Captions come from file names: `01-sunset-practice.jpg` shows “Sunset practice”. Camera names like `IMG_2041` get none. Captions also serve as image descriptions for screen readers, so name your files.
- To remove a picture, delete its copy in `src/media/`.
- After adding pictures, commit `src/media/` and push.
- Use pictures you took or have permission to use. Ask before showing other people, especially the athletes you coach.
- The Instagram links are in `socials`, `contact.rows` and `instagramUrl` in `src/content.js`.

The Photos page doesn't sync with Instagram. The old Basic Display API for personal accounts ended in December 2024; the remaining Instagram APIs are for business and creator accounts and need an access token, which this static site has no safe place to hold.


## Case studies and added motion
- Both featured projects have a page at `/projects/<slug>`. It uses the text in `featured`; add `story: ['paragraph', …]` to say more. To add one, give it a `slug` there, add the slug to `CASES` in `lib/router.js`, and set the same `slug` on its row in `projects` if it has one.
- For a real screenshot, put it in `photos-inbox/projects/<slug>/` and run `npm run photos`. It replaces the drawing everywhere.
- Between Home or Projects and a case study, the picture grows or shrinks and the page does not turn. This needs the View Transitions API and a loaded page; otherwise you get the turn (or the fade with reduced motion). If no matching picture is on screen, the pages cross-fade.
- On a wide screen with a mouse, project rows with a picture show a print that follows the pointer; click the row to open it. Elsewhere the picture sits in the row.
- Also: hand-drawn heading lines, the loader stroke becoming the title underline, stamped idea statuses, a flight trail that draws on, and swipe or pull-down in the photo viewer.

## Files

    index.html                 page shell, sets the theme before first paint
    vercel.json                Vercel: Vite preset + deep-link rewrites
    public/                    favicon, Netlify redirects
    scripts/photos.mjs         resizes pictures and drops their EXIF data
    src/media/                 pictures used on the site
    src/content.js             ALL text, links, projects, figures, offers
    src/App.jsx                routing, page-turn trigger, loading states
    src/lib/router.js          routes; array order decides turn direction
    src/lib/pageFlip.js        page turn and reduced-motion fade
    src/lib/morph.js           picture-to-case-study transition
    src/lib/pages.js           page chunks, loader timing
    src/lib/paper.js           draws the paper fibre texture
    src/lib/media.js           finds pictures in src/media
    src/lib/motion.js          springs, scroll reveals, magnetic buttons, tilt
    src/components/            Cursor, Portrait, AwayTabs, CountUp, InkLoader, Heading, Preview, ProjectArt, Concept, BottomNav, Link, Icons, Art
    src/pages/                 Home, Projects, Case, Me, Photos, Contact, Missing
    src/styles/                base (colours, type, nav), pages, effects, features

## Fix in your public repos
The redesign links to these, so visitors can compare them with the site. Checked from the code and saved notebook outputs (nothing was re-run) on 26 Nov 2026.
- **fraud-detection-project:** `model.pkl` holds logistic regression, not XGBoost. If a demo uses this file, take it down until fixed. See PROJECT_IDEAS.md, idea 1.
- **house-price-model:** the README says R² 0.87. The saved outputs I found show 0.490 (`notebook/EDA.ipynb`) and -2698.926 (`EDA.ipynb`). Correct the README, including the error and savings figures, unless you can reproduce them.
- **lagos-traffic-predictor:** `app.py` says "real Lagos traffic records"; the README says the data is simulated. The app also calls itself XGBoost-style but trains scikit-learn gradient boosting. It uses `delay_min` as an input; in the data, every Severe row has a delay of 22.6 to 70.9 minutes and every None row 2.6 or less, so it largely gives away the label. You wouldn't know the delay before predicting it. Remove it and re-measure.
- **laptop-sleep-timer:** the README says it monitors inactivity; `sleep_timer.py` runs a countdown. It also contains a path with your Windows user folder.

## Before you publish
- [ ] Add your photo and pictures (above). Until then the site shows placeholders.
- [ ] Read “About me”, “On my desk right now” and “Everything that pulls at me”. I wrote them in your voice from what I know about you, so fix anything that doesn't sound like you.
- [ ] “Where I’m headed” says publicly that you want industrial training at Terra in 2027, and what you're building for the capstone. Check each step is true, and that others reading it (including at your university) is fine.
- [ ] “On my mind” lists Saint Ines, Proof of Work, the endless runner and GamerKeys. Remove any you'd rather not announce. VeriHome and two of my suggested ideas are commented out in `src/content.js`.
- [ ] The skills, detour skills and courses: I built these from my notes on your projects. Keep only what you can discuss or show.
- [ ] WhatsApp isn't on your current site. This link would publish your phone number; remove it in `src/content.js` if you don't want that.
- [ ] The X link points to `@elvisflowai`. Your older live site used `@IfeanyiOs1`; confirm which you want.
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
| Photo movement | `MAX_SHIFT` and `REACH` in `components/Portrait.jsx` |
| Hover bubble text | `data-cursor="Title\|Note"` on the element; the nav notes are `NOTES` in `components/BottomNav.jsx` |
| Preview the loader | add `?ink=4000` to the URL |
| Colours | variables at the top of `styles/base.css`; the plates, art, favicon and `features.css` also use hex values directly |
| Hover label lag | the `55` in `components/Cursor.jsx` (higher is slower) |

## How it behaves
- The page turn is a 2D peel along a slanted fold, with shading and shadows. It isn't a 3D paper simulation.
- With reduced motion on: pages cross-fade, the loader is still, the hover label doesn't lag, the photo stays put, and the added animations are switched off.
- With a mouse or trackpad the cursor stays normal until it is over something with a note. There a purple dot opens into a bubble. The closed “Away from the editor” rows show a rounded “View” box instead. Touch screens get neither.
- “Away from the editor” rows open on click, tap or keyboard.
- On screens 380px wide or less, the email icon is left out of the bottom bar to keep the others easy to tap. Email is still on the Contact page.
- The photo moves opposite to the pointer, further as the pointer gets further away, up to a limit. On touch screens it responds while a finger is moving.
- The loader appears on first visit (held at least 900ms, by choice) and whenever a page file isn't ready yet. Other pages are fetched in the background unless the browser reports data saver or 2G (not every browser reports this).
- This is a client-rendered site, so link previews use the tags in `index.html` for every page.
