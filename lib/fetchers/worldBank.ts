import { z } from 'zod'
import fetch from 'cross-fetch'
import type { NormalizedSeries } from '../types'

const WorldBankResponseSchema = z.tuple([
  z.object({
    page: z.number(),
    pages: z.number(),
    per_page: z.union([z.string(), z.number()]),
    total: z.number(),
  }),
  z.array(
    z.object({
      indicator: z.object({ id: z.string(), value: z.string() }),
      country: z.object({ id: z.string(), value: z.string() }),
      value: z.number().nullable(),
      decimal: z.number().optional(),
      date: z.string(),
    })
  ),
])

type FetchOpts = {
  country: string
  indicatorCode: string
}

export async function fetchWorldBankSeries({
  country,
  indicatorCode,
}: FetchOpts): Promise<NormalizedSeries> {
  const url = `https://api.worldbank.org/v2/country/${encodeURIComponent(
    country
  )}/indicator/${encodeURIComponent(indicatorCode)}?format=json&per_page=2000`
  const res = await fetch(url, { headers: { accept: 'application/json' } })
  if (!res.ok) {
    throw new Error(`WorldBank API error ${res.status}`)
  }
  const json = await res.json()
  const parsed = WorldBankResponseSchema.safeParse(json)
  if (!parsed.success) {
    throw new Error('Unexpected World Bank response')
  }
  const [, data] = parsed.data
  const series: NormalizedSeries = {
    id: indicatorCode,
    name: data[0]?.indicator.value ?? indicatorCode,
    unit: undefined,
    points: data
      .map((d) => ({ date: d.date, value: d.value }))
      .sort((a, b) => a.date.localeCompare(b.date)),
  }
  return series
}
