# Portfolio projects to build next

Each hook is a first post. Replace anything in [brackets] with what you actually measure, and only post a claim once it's true. Reach on X can't be predicted; "why it works" is my judgement, not data.

## Suggested order

1. **Fraud model audit** (a weekend or two, uses work you already have)
2. **Payments webhook lab** (fits your Python back-end track)
3. **Data Cost Meter** (small, easy for others to try)
4. **Drone fault injector** (feeds your capstone and your Terra Industries goal)

The rest are for when those are out.

## 1. "I audited my own fraud model"
- **What the repo shows today:** the XGBoost notebook output at a 0.9 threshold is 99.0% recall, 51.4% precision (2,024 caught, 21 missed, 1,917 false alarms), ROC-AUC 0.9987.
- **Fix first:** `model.pkl` is saved from `pipeline`, which is the logistic regression baseline, yet `app.py` says XGBoost with 99% recall. Save the XGBoost model with its preprocessor, and test the saved file.
- **Then audit:** choose the threshold on a validation set, not the test set. The columns appear to match the public PaySim simulation; confirm your source. Test without the after-transaction balances, which may not exist when a payment has to be approved, and try a split by time (`step`, which the notebook drops).
- **Align the README:** it describes features such as recipient risk score that the notebook doesn't use, gives different recall and threshold figures in places, and quotes savings I found no calculation for in the notebook.
- **Skills:** Model evaluation, leakage checks, reproducibility, honest reporting.
- **Why it works:** Finding and fixing your own mistakes is a story with real stakes, and it shows judgement.
- **Hook:** "I audited my own fraud model and found my demo was saving the wrong one. Here's what else I checked."

## 2. Payments webhook lab
- **What:** A small FastAPI service that receives sandbox payment webhooks and survives duplicates, reordering, bad signatures and timeouts. Add a page with buttons that cause each failure. Start with one provider you used in E-Ticket (Flutterwave or Monnify).
- **Skills:** Idempotency, signature checks, database transactions, retries, tests.
- **Why it works:** A short clip of "one payment, five webhooks, one credit" is easy to grasp and speaks to fintech engineers.
- **Hook:** "What happens if your payment provider tells you about the same transfer five times? I built a button that does it."

## 3. Data Cost Meter
- **What:** Paste a URL and see the megabytes it loads and an estimated naira cost, using a per-GB price the visitor sets. Show the heaviest files. Block private network addresses on the server so it can't be used to probe internal systems.
- **Skills:** Headless browser automation, web performance, API design, input security.
- **Why it works:** People can test sites they know and share the result. It matches your focus on data costs. Run it on your own site first.
- **Hook:** "How much does it cost a Nigerian to open your homepage once? I built a meter. Mine costs ₦[amount]."

## 4. Drone fault injector
- **What:** A Streamlit demo of your capstone's degradation module: choose a fault, move a severity slider, watch simulated telemetry drift and see when the model notices. Label it as simulation.
- **Skills:** PX4 SITL, Gazebo, time-series ML, evaluation, data visualisation.
- **Why it works:** Moving charts and a simulated drone make good video. Check your university's rules on publishing capstone work first.
- **Hook:** "I can't afford to wear out real drone motors, so I'm wearing them out in simulation. Watch the model try to catch it."

## 5. Offline ledger that never loses a sale
- **What:** One slice of OjaBrain as an installable web app: record a sale offline, queue it, sync later without duplicates.
- **Skills:** Service workers, IndexedDB, sync and conflict handling, idempotent APIs.
- **Why it works:** The demo is physical: switch on airplane mode, record sales, reconnect.
- **Hook:** "Airplane mode on. Record three sales. Close the app. Reconnect. All three arrive exactly once."

## 6. RailPulse live trail
- **What:** Polish one route: the moving trail that follows path distance, clearly marked as simulated, scheduled or crowdsourced.
- **Skills:** Leaflet, GTFS, geospatial maths, real-time interfaces.
- **Why it works:** Local, visual and understandable with the sound off.
- **Hook:** "I'm building the live train map I want for Abuja. Here's the first train moving. [Say if it's simulated.]"

## 7. True cost of a loan
- **What:** Extend ClearTerms AI with a calculator: enter the amount received, fees, repayments and dates; see total repayment and the effective annual rate. Keep the maths in tested code, not in an AI model, and say it isn't financial advice.
- **Skills:** Financial maths, testing, plain-language interface design.
- **Why it works:** A worked example with a surprising gap between the quoted and effective rate is easy to share. Use invented examples rather than naming lenders.
- **Hook:** "'Only [x]% a month.' Here's what that example comes to over a year once the fees are in."

## 8. Run to the beat
- **What:** Turn a GPX run into an animated route that pulses to the tempo of a track. Use music you have the rights to, and trim the start and end of the route so it doesn't show where you live.
- **Skills:** GPX parsing, Web Audio, canvas, video export.
- **Why it works:** It joins running, Afro House and your editing, and gives runners something to try with their own routes. Good for short-video platforms as well as X.
- **Hook:** "I made my run move to Afro House. Same route, now it has a drop."

## Posting each one
- **Post 1:** the hook and a 15 to 30 second screen recording.
- **While building:** one thing that broke and how you fixed it.
- **At launch:** demo link and repo. On LinkedIn, add a short write-up; for 4 and 8, cut a vertical video.
- This site's page turn also makes a good short clip when you launch it. Say you built it with AI help, and read `src/lib/pageFlip.js` until you can explain the fold-line reflection.
