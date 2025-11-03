type Props = Readonly<{
  title: string
  value: string | number
  subtitle?: string
}>

export function KpiCard({ title, value, subtitle }: Props) {
  return (
    <div className="card">
      <div className="card-header">{title}</div>
      <div className="card-body">
        <div className="text-3xl font-semibold">{value}</div>
        {subtitle ? <div className="text-xs text-gray-500 mt-1">{subtitle}</div> : null}
      </div>
    </div>
  )
}
