# Softlend — Credit Dashboard

A React 18 frontend built for the **Softlend Intern Evaluation Activity (Role 1 — Frontend)**.

---

## How to Install & Run

```bash
# 1. Clone / extract the project
cd softlend

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
# Opens at http://localhost:3000
```

To create a production build:
```bash
npm run build
```

---

## Features

### Credit Dashboard (Screen 1)
- Customer profile card — name, ID, score update date
- **Animated SVG circular gauge** — red < 650 · amber 650–749 · green ≥ 750
- Credit Health Summary — Current Score, Potential Score, total gain
- **Improvement Cards** — one per factor, with impact badge (HIGH / MEDIUM / LOW), current → ideal values, score gain, and action
- **Score Simulator (Bonus)** — checkboxes to toggle which actions you'll take; see projected score live; locked offers dynamically unlock as score threshold is crossed

### Loan Offers (Screen 2)
- Unlocked cards (min score ≤ 620) — full card with glowing Accept button
- Locked cards (min score > 620) — greyed out, red lock banner, score gap shown
- **Accept → Confirmation Modal** — shows full offer details, Cancel / Confirm
- **Filter** — All / Unlocked / Locked with glowing active tab
- **Search** — lender name with 300 ms debounce (`useDebounce` hook)
- **Empty states** — loading spinner + shimmer, "No offers available" if all locked, "No results" on empty filter/search

### UI/UX
- **Light / Dark theme toggle** — persisted in localStorage, smooth transitions
- Glow effects on every interactive element (buttons, cards, badges) on hover
- Animated score ring — 1.3 s spring animation on mount
- Fade-up entrance animations on cards with staggered delays
- Sticky sidebar on dashboard
- Fully responsive (stacks to single column on ≤ 960 px)

---

## Component Structure

```
src/
├── context/
│   └── ThemeContext.js          ← Light/Dark state + localStorage
├── data/
│   └── data.json                ← Customer, score factors, loan offers
├── hooks/
│   └── useData.js               ← Async load with loading / error states
├── components/
│   ├── Navbar.js                ← Sticky nav, tab switcher, theme toggle
│   ├── ScoreGauge.js            ← Animated SVG circular gauge
│   ├── ImprovementCard.js       ← Per-factor card with impact badge
│   ├── ScoreSimulator.js        ← BONUS: What-If checkbox simulator
│   ├── LoanOfferCard.js         ← Locked / Unlocked offer cards + modal trigger
│   ├── Modal.js                 ← Accept confirmation modal
│   └── Spinner.js               ← Loading spinner
├── pages/
│   ├── CreditDashboard.js       ← Screen 1
│   └── LoanOffers.js            ← Screen 2
├── App.js                       ← Root: loading / error / routing
└── index.css                    ← CSS variables (dark + light themes), animations
```

---

## Data

All data is in `src/data/data.json` — no backend required.
The `useData` hook simulates a 1.4 s network fetch so the loading state is visible.

Customer score is **620**:
- **Bajaj Finserv** (min 620) → ✅ unlocked
- **HDFC Bank** (min 700) → 🔒 locked, need +80 pts
- **ICICI Bank** (min 720) → 🔒 locked, need +100 pts
