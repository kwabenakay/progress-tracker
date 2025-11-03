# National Open-Data Dashboard (Next.js + TypeScript)

A public web platform to visualize government performance indicators (KPIs) using live or regularly updated data. Built with Next.js 14 (App Router), Tailwind CSS, Chart.js, and Leaflet maps.

## Features

- Sector pages (Health, Energy, Education, Infrastructure, Environment, etc.)
- World Bank KPI integration (normalized time series with interactive charts)
- Interactive maps with Leaflet for infrastructure projects and environmental monitoring
- GeoJSON support for geospatial data visualization
- KPI cards, line charts, and latest-values tables
- Type-safe data models with Zod validation
- Responsive design with Tailwind CSS

## Getting started (Windows PowerShell)

```powershell
# 1) Install dependencies
npm install

# 2) Run the dev server
npm run dev

# 3) Open http://localhost:3000
```

Optional:

```powershell
# Lint and type-check
npm run lint
npm run type-check

# Build production
npm run build
npm start
```

## Configuration

- No API keys required for World Bank indicators.
- Add any secrets to a local `.env` file (see `.env.example`).

## Data sources

- **World Bank Open Data** - Example indicators for Ghana (health, energy, education, economy)
- **Infrastructure Projects** - Sample GeoJSON data for roads, airports, bridges, and digital infrastructure (`/data/infrastructure.json`)
- **Environment & Climate** - Air quality monitoring stations, forest cover, waste management, climate data (`/data/environment.json`)
- You can add CSV/JSON/API loader functions under `lib/fetchers/` and plug them into `lib/datasources.ts`.

## Viewing maps

Navigate to:
- **/sector/infrastructure** - Interactive map showing 10 infrastructure projects across Ghana (roads, airports, water, digital)
- **/sector/environment** - Environmental monitoring data including air quality stations, forest areas, waste facilities, and climate stations

Maps use color-coded markers:
- Blue: Roads, bridges, rail
- Purple: Airports
- Cyan: Water projects
- Teal: Digital infrastructure
- Amber: Air quality stations
- Green: Forest/protected areas
- Red: Waste management
- Indigo: Climate monitoring

## Project structure

- `app/` Next.js App Router pages and API routes
- `components/` UI components (KPI cards, charts, maps, tables)
- `lib/` types, data sources, and fetchers
- `public/data/` Sample GeoJSON files for infrastructure and environment sectors

## Notes

- Charts are rendered client-side via `react-chartjs-2`.
- Maps are rendered client-side via `react-leaflet` with dynamic imports (SSR disabled).
- Server components fetch and normalize data, then pass series/GeoJSON into client components.
- Caching: World Bank route and server fetchers can be revalidated (default 24h).
- GeoJSON files are served statically from the `public/data/` directory.

## Adding more data

To add more sectors or data sources:

1. Add a new fetcher in `lib/fetchers/` (e.g., for DHIS2, EMIS, PPA)
2. Define indicators in `lib/datasources.ts` with appropriate `fetch.kind`
3. Update `components/ChartCard.tsx` or `components/MapCard.tsx` to handle new kinds
4. For GeoJSON data, place files in `public/data/` and reference with `/data/filename.json`
