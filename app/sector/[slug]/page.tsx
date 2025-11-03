import { notFound } from 'next/navigation'
import { sectors } from '@/lib/datasources'
import { ChartCard } from '@/components/ChartCard'
import { MapCard } from '@/components/MapCard'
import { DataTable } from '@/components/DataTable'

export default async function SectorPage({ params }: { readonly params: { slug: string } }) {
  const { slug } = params
  const sector = sectors.find((s) => s.slug === slug)
  if (!sector) return notFound()

  return (
    <div className="container space-y-6">
      <h2 className="text-xl font-semibold">{sector.title}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sector.indicators.map((ind) => {
          if (ind.fetch.kind === 'geojson') {
            return (
              <div key={ind.id} className="md:col-span-2">
                <MapCard indicator={ind} />
              </div>
            )
          }
          return <ChartCard key={ind.id} indicator={ind} />
        })}
      </div>

      <DataTable indicators={sector.indicators.filter((i) => i.fetch.kind !== 'geojson')} />
    </div>
  )
}
