import type { Indicator } from '@/lib/types'
import { fetchGeoJson } from '@/lib/fetchers/geojson'
import dynamic from 'next/dynamic'

const MapView = dynamic(() => import('@/components/maps/MapView'), { ssr: false })

export async function MapCard({ indicator }: { readonly indicator: Indicator }) {
  if (indicator.fetch.kind !== 'geojson' || !indicator.fetch.url) {
    return (
      <div className="card">
        <div className="card-header">{indicator.name}</div>
        <div className="card-body">
          <div className="text-sm text-gray-500">Map data not configured for this indicator.</div>
        </div>
      </div>
    )
  }

  try {
    const geoData = await fetchGeoJson(indicator.fetch.url)
    return (
      <div className="card">
        <div className="card-header">{indicator.name}</div>
        <div className="card-body p-0">
          <MapView data={geoData} />
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="card">
        <div className="card-header">{indicator.name}</div>
        <div className="card-body">
          <div className="text-sm text-red-500">
            Failed to load map data: {error instanceof Error ? error.message : 'Unknown error'}
          </div>
        </div>
      </div>
    )
  }
}
