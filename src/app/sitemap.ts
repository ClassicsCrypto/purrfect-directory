import { MetadataRoute } from 'next'
import { readFileSync, existsSync } from 'fs'
import path from 'path'

const categories = ['exchanges', 'nft-ips', 'games', 'metaverses', 'analytics', 'events', 'developer-resources', 'gambling', 'wallets', 'bridges']

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://purrfect.directory'
  const entries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/directory`, lastModified: new Date() },
    { url: `${baseUrl}/leaderboard/collectors`, lastModified: new Date() },
    { url: `${baseUrl}/leaderboard/ips`, lastModified: new Date() },
    { url: `${baseUrl}/events`, lastModified: new Date() },
  ]

  // Category pages
  for (const cat of categories) {
    entries.push({ url: `${baseUrl}/directory/${cat}`, lastModified: new Date() })
    const seedPath = path.join(process.cwd(), `data/seed/${cat}.json`)
    if (existsSync(seedPath)) {
      const items = JSON.parse(readFileSync(seedPath, 'utf-8'))
      for (const item of items) {
        if (item.slug) entries.push({ url: `${baseUrl}/directory/${cat}/${item.slug}`, lastModified: new Date() })
      }
    }
  }

  return entries
}
