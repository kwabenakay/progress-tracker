export type SectorSlug =
  | 'health'
  | 'energy'
  | 'education'
  | 'economy'
  | 'infrastructure'
  | 'water'
  | 'environment'
  | 'agriculture'
  | 'transport'
  | 'ict'
  | 'governance'

export type Indicator = {
  id: string
  name: string
  unit?: string
  description?: string
  source: string
  fetch: {
    kind: 'worldbank' | 'csv' | 'json' | 'api' | 'geojson'
    url?: string
    indicatorCode?: string
    country?: string
    revalidateSeconds?: number
  }
}

export type Sector = {
  slug: SectorSlug
  title: string
  indicators: Indicator[]
}

export type TimeSeriesPoint = {
  date: string
  value: number | null
}

export type NormalizedSeries = {
  id: string
  name: string
  unit?: string
  points: TimeSeriesPoint[]
}

// GeoJSON types for map data
export type GeoFeatureProperties = {
  id?: string
  name: string
  description?: string
  value?: number | string
  [key: string]: unknown
}

export type GeoFeature = {
  type: 'Feature'
  geometry: {
    type: 'Point' | 'LineString' | 'Polygon' | 'MultiPoint' | 'MultiLineString' | 'MultiPolygon'
    coordinates: number[] | number[][] | number[][][]
  }
  properties: GeoFeatureProperties
}

export type GeoJsonData = {
  type: 'FeatureCollection'
  features: GeoFeature[]
}
