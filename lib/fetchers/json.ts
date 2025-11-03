import fetch from 'cross-fetch'

export async function fetchJson<T = unknown>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`JSON fetch failed ${res.status}`)
  return (await res.json()) as T
}
