import type { Indicator } from '@/lib/types'
import { fetchWorldBankSeries } from '@/lib/fetchers/worldBank'
import LineChart from '@/components/charts/LineChart'

export async function ChartCard({ indicator }: { readonly indicator: Indicator }) {
  let content: React.ReactNode = null

  if (indicator.fetch.kind === 'worldbank') {
    const series = await fetchWorldBankSeries({
      country: indicator.fetch.country ?? 'GHA',
      indicatorCode: indicator.fetch.indicatorCode ?? indicator.id,
    })
    content = <LineChart series={series} />
  } else {
    content = (
      <div className="text-sm text-gray-500">
        Fetcher for kind {indicator.fetch.kind} not yet implemented.
      </div>
    )
  }

  return (
    <div className="card">
      <div className="card-header">{indicator.name}</div>
      <div className="card-body">{content}</div>
    </div>
  )
}
