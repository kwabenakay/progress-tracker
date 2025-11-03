import fetch from 'cross-fetch'

export async function fetchCsv(url: string): Promise<string[][]> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`CSV fetch failed ${res.status}`)
  const text = await res.text()
  // Naive CSV parse: split lines and commas; does not support quoted commas.
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split(','))
}
