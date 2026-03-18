# Daily Wins

Clean, premium-feeling single-page app to capture a daily win.

## Features

- Big input + **Add Win**
- Wins list with **date**, **text**, and a **random positive emoji**
- **Dark mode** toggle (top-right) that persists via `localStorage`
- Mobile-responsive, minimal UI

## Run locally

1. Install Node.js (18+ recommended).
2. In this folder:

```bash
npm install
npm run dev
```

## Storage

- Wins: `localStorage["daily-wins:wins"]`
- Theme: `localStorage["daily-wins:theme"]`

