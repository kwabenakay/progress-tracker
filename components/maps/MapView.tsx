'use client'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { GeoJsonData, GeoFeature } from '@/lib/types'

// Fix for default marker icons in Leaflet with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

type Props = Readonly<{
  data: GeoJsonData
  center?: [number, number]
  zoom?: number
  height?: string
}>

function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [map, center, zoom])
  return null
}

function getMarkerColor(feature: GeoFeature): string {
  const type = feature.properties.type
  if (type === 'road' || type === 'bridge' || type === 'rail') return '#3b82f6' // blue
  if (type === 'airport') return '#8b5cf6' // purple
  if (type === 'water') return '#0ea5e9' // cyan
  if (type === 'digital') return '#06b6d4' // teal
  if (type === 'air_quality') return '#f59e0b' // amber
  if (type === 'forest') return '#10b981' // green
  if (type === 'waste') return '#ef4444' // red
  if (type === 'climate') return '#6366f1' // indigo
  return '#6b7280' // gray
}

function createColoredIcon(color: string): L.DivIcon {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

export default function MapView({
  data,
  center = [7.9465, -1.0232],
  zoom = 7,
  height = '500px',
}: Props) {
  return (
    <div style={{ height, width: '100%' }}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', borderRadius: '8px' }}
      >
        <MapUpdater center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {data.features
          .filter((f) => f.geometry.type === 'Point')
          .map((feature, idx) => {
            const coords = feature.geometry.coordinates as [number, number]
            const latLng: [number, number] = [coords[1], coords[0]] // Leaflet uses [lat, lng]
            const color = getMarkerColor(feature)
            const icon = createColoredIcon(color)

            return (
              <Marker key={feature.properties.id || idx} position={latLng} icon={icon}>
                <Popup>
                  <div className="text-sm">
                    <h3 className="font-semibold text-gray-800 mb-1">{feature.properties.name}</h3>
                    {feature.properties.description && (
                      <p className="text-gray-600 text-xs mb-2">{feature.properties.description}</p>
                    )}
                    <div className="space-y-1">
                      {Object.entries(feature.properties)
                        .filter(([key]) => !['id', 'name', 'description', 'type'].includes(key))
                        .map(([key, value]) => (
                          <div key={key} className="flex justify-between text-xs">
                            <span className="text-gray-500 capitalize">
                              {key.replaceAll('_', ' ')}:
                            </span>
                            <span className="font-medium text-gray-700">{String(value)}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </Popup>
              </Marker>
            )
          })}
      </MapContainer>
    </div>
  )
}
