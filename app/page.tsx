import { KpiCard } from '@/components/KpiCard'
import { fetchWorldBankSeries } from '@/lib/fetchers/worldBank'

function format(num: number | null, unit?: string) {
  if (num === null || Number.isNaN(num)) return '—'
  const s = Math.abs(num) >= 100 ? num.toFixed(0) : num.toFixed(2)
  return unit === '%' ? `${s}%` : s
}

export default async function HomePage() {
  const [beds, access, enroll, gdp] = await Promise.all([
    fetchWorldBankSeries({ country: 'GHA', indicatorCode: 'SH.MED.BEDS.ZS' }),
    fetchWorldBankSeries({ country: 'GHA', indicatorCode: 'EG.ELC.ACCS.ZS' }),
    fetchWorldBankSeries({ country: 'GHA', indicatorCode: 'SE.PRM.ENRR' }),
    fetchWorldBankSeries({ country: 'GHA', indicatorCode: 'NY.GDP.MKTP.KD.ZG' }),
  ])

  const last = (series: typeof beds) =>
    [...series.points].reverse().find((p) => p.value !== null)?.value ?? null

  return (
    <div className="container space-y-6">
      <section>
        <h2 className="text-base font-semibold text-gray-700 mb-3">National Snapshot</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard title="Hospital Beds / 1k" value={format(last(beds))} subtitle="World Bank" />
          <KpiCard
            title="Electricity Access"
            value={format(last(access), '%')}
            subtitle="World Bank"
          />
          <KpiCard
            title="School Enrollment"
            value={format(last(enroll), '%')}
            subtitle="World Bank"
          />
          <KpiCard title="GDP Growth" value={format(last(gdp), '%')} subtitle="World Bank" />
        </div>
      </section>
    </div>
  )
}
