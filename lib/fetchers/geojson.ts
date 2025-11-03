import type { GeoJsonData } from '../types'

export async function fetchGeoJson(url: string): Promise<GeoJsonData> {
  const res = await fetch(url, { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`GeoJSON fetch failed ${res.status}`)
  return (await res.json()) as GeoJsonData
}
