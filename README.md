# Simplify Money — Markets Dashboard

A responsive React web app that displays live precious metals prices and currency exchange rates. Built for **Simplify Money** as a reference implementation for a React Native port.

---

## Features

- Live prices for **Gold, Silver, Platinum, Palladium** via [GoldAPI.io](https://www.goldapi.io)
- Live exchange rates for **EUR, GBP, JPY, INR, CAD, AUD, CHF** via [Frankfurter API](https://www.frankfurter.app)
- Real **change and change %** computed from yesterday vs today's rate
- Per-item shimmer loading states and error handling
- Detail screen per metal: prev close, prev open, high/low, day range bar
- Detail screen per currency: prev close, high/low, change
- **Responsive layout** — mobile (≤540px) horizontal currency swiper, desktop (≥541px) vertical sidebar
- Manual refresh button — no auto-refresh to preserve API quota

---

## Project Structure

```
src/
├── App.jsx                      # Root component, all fetch logic, screen routing
├── constants.js                 # METALS and CURRENCIES config arrays
├── components/
│   ├── CurrencyPanel.jsx        # CurrencySwiper (mobile) + CurrencySidebar (desktop)
│   └── MarketDashboard.jsx      # Header, metal cards, footer
├── setupProxy.js                # Dev proxy → goldapi.io (injects API key server-side)
├── App.css                      # All responsive styles, animations, dark theme
└── index.js                     # React entry point
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```env
REACT_APP_GOLDAPI_KEY=your_goldapi_key_here
```

> The Frankfurter API (currencies) requires no key.

### 3. Run in development

```bash
npm start
```

The dev server proxies `/api/*` → `https://www.goldapi.io` via `setupProxy.js`, injecting your API key server-side so it is never exposed in the browser.

### 4. Build for production

```bash
npm run build
```

In production, API calls go directly to `https://www.goldapi.io` with the key sent in the request header. **Do not commit your `.env` file.**

---

## API Details

### Metals — GoldAPI.io

| Plan | Calls/month | Notes |
|---|---|---|
| Free | 100 | Manual refresh only — no interval |

**Endpoint:** `GET https://www.goldapi.io/api/{symbol}/USD`
**Header:** `x-access-token: YOUR_KEY`

Symbols: `XAU` (Gold), `XAG` (Silver), `XPT` (Platinum), `XPD` (Palladium)

Fields used: `price`, `prev_close_price`, `open_price`, `high_price`, `low_price`, `ch` (change), `chp` (change %)

### Currencies — Frankfurter API

Free, no key, no rate limits.

**How change % is calculated:** Two parallel calls are made — `latest` and `{yesterday}` — and the diff is computed client-side:

```
change    = todayRate - yesterdayRate
changePct = (change / yesterdayRate) × 100
```

---

## API Quota Warning

GoldAPI free tier gives **100 calls/month**. Each full refresh = **4 calls** (one per metal).

- **Do not add `setInterval`** — 9 full refreshes is your entire monthly budget
- The Refresh button is intentionally manual
- Frankfurter (currencies) has no limit

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `REACT_APP_GOLDAPI_KEY` | ✅ Yes | Your GoldAPI.io access token |

---

## Tech Stack

- React 19
- Create React App (react-scripts 5)
- Frankfurter API (currencies, free)
- GoldAPI.io (metals, API key required)
- `http-proxy-middleware` for dev proxy

---

## Roadmap / React Native Port

This web app is a reference implementation. When porting to React Native:

| Web | React Native |
|---|---|
| `<div>` | `<View>` |
| `<span>` / `<p>` | `<Text>` |
| `onClick` | `onPress` |
| CSS classes | `StyleSheet.create()` |
| Horizontal scroll div | `<ScrollView horizontal>` |
| React Router / state screens | `@react-navigation/native` |
| `fetch()` | `fetch()` (same) |

---

## License

- Private — Pranav Trivedi @ Simplify Money. 
- All rights reserved.