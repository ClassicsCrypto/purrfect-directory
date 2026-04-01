const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY!

export async function scrapeUrl(url: string): Promise<{ success: boolean; markdown: string; error?: string }> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000) // 15s timeout

    const response = await fetch('https://api.firecrawl.dev/v1/scrape', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${FIRECRAWL_API_KEY}`,
      },
      body: JSON.stringify({
        url,
        formats: ['markdown'],
        onlyMainContent: true,
      }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      // Retry once on failure
      await new Promise(resolve => setTimeout(resolve, 2000))

      const retryResponse = await fetch('https://api.firecrawl.dev/v1/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${FIRECRAWL_API_KEY}`,
        },
        body: JSON.stringify({
          url,
          formats: ['markdown'],
          onlyMainContent: true,
        }),
      })

      if (!retryResponse.ok) {
        return { success: false, markdown: '', error: `HTTP ${retryResponse.status}` }
      }

      const retryData = await retryResponse.json()
      const markdown = retryData.data?.markdown || ''
      return { success: true, markdown: markdown.slice(0, 3000) }
    }

    const data = await response.json()
    const markdown = data.data?.markdown || ''
    return { success: true, markdown: markdown.slice(0, 3000) }

  } catch (error: any) {
    return { success: false, markdown: '', error: error.message }
  }
}
