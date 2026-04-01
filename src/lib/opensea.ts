const OPENSEA_API_KEY = process.env.OPENSEA_API_KEY!
const BASE = 'https://api.opensea.io/api/v2'
const RATE_LIMIT_MS = 230 // Sleep 230ms between calls

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function getCollectionStats(slug: string): Promise<any> {
  await sleep(RATE_LIMIT_MS)

  const response = await fetch(`${BASE}/collections/${slug}/stats`, {
    headers: {
      'X-API-KEY': OPENSEA_API_KEY,
      'Accept': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`OpenSea API error: ${response.statusText}`)
  }

  return response.json()
}

export async function getAccountProfile(address: string): Promise<any> {
  await sleep(RATE_LIMIT_MS)

  const response = await fetch(`${BASE}/accounts/${address}`, {
    headers: {
      'X-API-KEY': OPENSEA_API_KEY,
      'Accept': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`OpenSea API error: ${response.statusText}`)
  }

  return response.json()
}
