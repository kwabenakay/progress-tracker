'use client'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { NormalizedSeries } from '@/lib/types'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler)

type Props = Readonly<{
  series: NormalizedSeries
}>

export default function LineChart({ series }: Props) {
  const labels = series.points.map((p) => p.date)
  const data = {
    labels,
    datasets: [
      {
        label: series.name,
        data: series.points.map((p) => p.value),
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        fill: true,
        tension: 0.3,
        spanGaps: true,
      },
    ],
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { autoSkip: true, maxTicksLimit: 8 } },
      y: { beginAtZero: false },
    },
  }
  return (
    <div className="h-64">
      <Line data={data} options={options} />
    </div>
  )
}
