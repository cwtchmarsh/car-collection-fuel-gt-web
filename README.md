# My Garage Telemetry Dashboard

Premium Gran Turismo-inspired automotive garage dashboard built with React + TypeScript + Vite.

## Features

- Cinematic garage grid with vehicle cards and quick telemetry overlays
- Vehicle detail telemetry dashboard with:
  - Fuel logging
  - Maintenance logging
  - Dynamic MPG / efficiency and ownership metrics
  - Cost breakdowns and trend charts
- Multi-car comparison mode
- Global analytics dashboard
- Theme toggle (Dark Garage / Light Studio)
- Unit toggle (imperial/metric + MPH/KPH)
- Fuel price preset management
- JSON export/import backup
- Sold vehicle profit/loss analytics
- localStorage persistence (no backend)
- PWA installable static app

## Stack

- React 18
- TypeScript
- Vite
- Recharts
- Framer Motion
- localStorage
- vite-plugin-pwa

## Project Structure

```text
src/
  components/
  pages/
  hooks/
  models/
  utils/
  charts/
  animations/
```

## Local Setup

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

This repo is configured with base path `/car-collection-fuel-gt-web/`.

### Manual deploy using `gh-pages`:

```bash
npm run deploy
```

### Recommended GitHub workflow

1. Push to `main`.
2. In GitHub: `Settings -> Pages`.
3. Source: `Deploy from a branch`.
4. Branch: `gh-pages` and `/ (root)`.
5. Save.

The app is fully static and can be served directly from the generated `dist/` output.

## Notes

- Vehicle images are stored as base64 in `localStorage`.
- All analytics are dynamically computed from raw fuel and maintenance logs.
- Handles incomplete logs by skipping invalid/missing mileage deltas in MPG calculations.
