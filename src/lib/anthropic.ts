import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const RATE_LIMIT_MS = 1000 // 1 req/s

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function callWithRetry(
  fn: () => Promise<any>,
  maxRetries: number = 3
): Promise<any> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      await sleep(RATE_LIMIT_MS)
      return await fn()
    } catch (error: any) {
      if (error?.status === 429 && i < maxRetries - 1) {
        const backoff = Math.pow(2, i) * 1000
        await sleep(backoff)
        continue
      }
      throw error
    }
  }
}

export async function normalizeWithLLM(entry: any): Promise<any> {
  return callWithRetry(async () => {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `You are a Web3 data normalizer. Clean this listing and return strict JSON: { name: string, slug: string, description: string (1-2 sentences), url: string, chains: string[], category: string, tags: string[], verified: false }. Fix formatting, normalize chain names to lowercase slugs (e.g. 'Ethereum' → 'ethereum'). Input entry: ${JSON.stringify(entry)}`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    return JSON.parse(text)
  })
}

export async function enrichWithLLM(entry: any, scrapedContent: string): Promise<any> {
  return callWithRetry(async () => {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `Extract structured metadata from this Web3 project page. Return ONLY valid JSON with these fields: { chains_supported: string[], fees_description: string | null, audited: boolean, open_source: boolean, has_token: boolean, twitter_handle: string | null, monthly_active_users: string | null, tvl: string | null, founded_year: number | null, enriched_description: string }

Project data: ${JSON.stringify(entry)}

Scraped content: ${scrapedContent.slice(0, 2000)}`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    return JSON.parse(text)
  })
}

export async function verifyImageWithVision(imageBase64: string, mediaType: string): Promise<any> {
  return callWithRetry(async () => {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
                data: imageBase64,
              },
            },
            {
              type: 'text',
              text: `Is this a real product screenshot, logo, or genuine photo of a Web3 project? Return JSON: { type: 'screenshot'|'logo'|'team'|'product'|'stock'|'irrelevant', keep: boolean, alt_text: string }`,
            },
          ],
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    return JSON.parse(text)
  })
}

export async function generateTagsWithLLM(entry: any): Promise<any> {
  return callWithRetry(async () => {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `Generate category-appropriate boolean filter tags for this Web3 listing. Return JSON with boolean fields suitable for filtering. Entry: ${JSON.stringify(entry)}`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    return JSON.parse(text)
  })
}

export async function extractCoverageWithLLM(entry: any): Promise<any> {
  return callWithRetry(async () => {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      messages: [
        {
          role: 'user',
          content: `Extract coverage information. Return JSON: { chains_supported: string[], geo_restrictions: string[], is_global: boolean }. Entry: ${JSON.stringify(entry)}`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    return JSON.parse(text)
  })
}
