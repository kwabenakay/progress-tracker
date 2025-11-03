import type { Indicator } from '@/lib/types'
import { fetchWorldBankSeries } from '@/lib/fetchers/worldBank'

async function latestValue(ind: Indicator): Promise<string> {
  try {
    if (ind.fetch.kind === 'worldbank') {
      const series = await fetchWorldBankSeries({
        country: ind.fetch.country ?? 'GHA',
        indicatorCode: ind.fetch.indicatorCode ?? ind.id,
      })
      const last = [...series.points].reverse().find((p) => p.value !== null)
      if (!last) return '—'
      return String(last.value)
    }
    return '—'
  } catch {
    return '—'
  }
}

export async function DataTable({ indicators }: { readonly indicators: Indicator[] }) {
  const rows = await Promise.all(
    indicators.map(async (ind) => ({ id: ind.id, name: ind.name, value: await latestValue(ind) }))
  )
  return (
    <div className="card">
      <div className="card-header">Latest values</div>
      <div className="card-body">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="py-2 pr-4">Indicator</th>
                <th className="py-2">Latest</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
