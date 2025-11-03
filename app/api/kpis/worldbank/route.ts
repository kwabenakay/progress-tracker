import { NextRequest, NextResponse } from 'next/server'
import { fetchWorldBankSeries } from '@/lib/fetchers/worldBank'

export const revalidate = 86400 // default 24h, can be overridden via query

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const indicator = searchParams.get('indicator')
  const country = searchParams.get('country') ?? 'GHA'
  const revalidateSeconds = parseInt(searchParams.get('revalidate') ?? `${revalidate}`, 10)

  if (!indicator) {
    return NextResponse.json({ error: 'Missing indicator param' }, { status: 400 })
  }

  try {
    const series = await fetchWorldBankSeries({ country, indicatorCode: indicator })
    const res = NextResponse.json(series, { status: 200 })
    if (revalidateSeconds > 0) {
      res.headers.set(
        'Cache-Control',
        `public, s-maxage=${revalidateSeconds}, stale-while-revalidate=${revalidateSeconds}`
      )
    }
    return res
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
