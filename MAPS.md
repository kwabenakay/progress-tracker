# Map Integration Guide

## Overview
The dashboard now supports interactive geospatial data visualization using Leaflet maps and GeoJSON data.

## Components Added

### 1. MapView Component (`components/maps/MapView.tsx`)
- Client-side React component using react-leaflet
- Displays GeoJSON features as color-coded markers
- Interactive popups showing all feature properties
- Dynamically loads OpenStreetMap tiles
- Color coding by feature type:
  - Infrastructure types (road, airport, bridge, rail, water, digital)
  - Environment types (air_quality, forest, waste, climate)

### 2. MapCard Component (`components/MapCard.tsx`)
- Server component that fetches GeoJSON data
- Wraps MapView with dynamic import (SSR disabled for Leaflet)
- Error handling and loading states
- Integrates with the indicator system

### 3. GeoJSON Fetcher (`lib/fetchers/geojson.ts`)
- Fetches and validates GeoJSON data
- Type-safe with GeoJsonData interface

## Data Files

### Infrastructure (`public/data/infrastructure.json`)
Contains 10 sample projects:
- Roads and highways
- Airports
- Bridges
- Digital infrastructure
- Water supply projects

Each feature includes:
- Location (coordinates)
- Project name and description
- Status (Planning, In Progress, Completed)
- Completion percentage
- Budget information
- Project type

### Environment (`public/data/environment.json`)
Contains 10 monitoring points:
- Air quality stations (PM2.5, PM10, NO2 levels)
- Forest reserves (coverage, deforestation rates)
- Waste management facilities
- Climate monitoring stations

## Usage

### In Sector Pages
Maps automatically render for indicators with `fetch.kind === 'geojson'`:

```typescript
{
  id: 'infrastructure_projects',
  name: 'Infrastructure Projects Map',
  source: 'Ministry of Roads & Highways',
  fetch: {
    kind: 'geojson',
    url: '/data/infrastructure.json',
  },
}
```

### Adding New Maps

1. Create a GeoJSON file in `public/data/`:
```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [longitude, latitude]
      },
      "properties": {
        "name": "Feature Name",
        "description": "Description",
        "type": "feature_type",
        "custom_field": "value"
      }
    }
  ]
}
```

2. Add indicator to `lib/datasources.ts`:
```typescript
{
  id: 'my_map',
  name: 'My Map Layer',
  source: 'Data Source',
  fetch: {
    kind: 'geojson',
    url: '/data/my_data.json',
  },
}
```

3. (Optional) Add color coding in MapView for your feature type

## Map Features

- **Zoom & Pan**: Standard map controls
- **Markers**: Color-coded by feature type
- **Popups**: Click markers to view all properties
- **Responsive**: Full-width cards on sector pages
- **OpenStreetMap**: Free tile provider (can be changed)

## Extending Maps

### Add Different Geometry Types
Current implementation focuses on Point features. To add Lines or Polygons:
1. Import `Polyline` or `Polygon` from react-leaflet
2. Filter features by geometry type
3. Render appropriate components

### Add Custom Layers
- Heatmaps (react-leaflet-heatmap-layer)
- Clustering (react-leaflet-markercluster)
- Custom tile providers (Mapbox, Google Maps)

### Connect to Live APIs
Replace static JSON files with API endpoints:
```typescript
fetch: {
  kind: 'geojson',
  url: 'https://api.ministry.gov.gh/infrastructure/projects.geojson',
  revalidateSeconds: 3600,
}
```

## Performance Notes

- Maps use dynamic imports to avoid SSR issues with Leaflet
- GeoJSON files are statically served (fast)
- For large datasets (>1000 features), consider marker clustering
- Leaflet CSS is included globally in MapView component

## Testing

View maps at:
- http://localhost:3000/sector/infrastructure
- http://localhost:3000/sector/environment

Click markers to see interactive popups with project/monitoring data.
