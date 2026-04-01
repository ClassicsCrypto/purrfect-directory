import * as fs from 'fs'
import * as path from 'path'
import { scrapeUrl } from '../src/lib/firecrawl'

const ENRICHED_DIR = path.join(process.cwd(), 'data', 'enriched')

const categories = [
  'exchanges',
  'nft-ips',
  'games',
  'metaverses',
  'analytics',
  'events',
  'developer-resources',
  'gambling',
  'wallets',
  'bridges',
]

async function verifyData() {
  console.log('=== Step 3: Verify with FireCrawl ===\n')

  for (const category of categories) {
    const enrichedPath = path.join(ENRICHED_DIR, `${category}.json`)

    if (!fs.existsSync(enrichedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(enrichedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    const verifiedEntries = []

    for (const [index, entry] of entries.entries()) {
      // Skip entries that are already marked for skipping
      if (entry._skip) {
        verifiedEntries.push(entry)
        continue
      }

      try {
        console.log(`  [${index + 1}/${entries.length}] Verifying ${entry.name} at ${entry.url}...`)

        const result = await scrapeUrl(entry.url)

        if (result.success) {
          verifiedEntries.push({
            ...entry,
            verified: true,
            _scraped: result.markdown.slice(0, 2000),
            status: 'verified',
          })
          console.log(`    ✓ Verified`)
        } else {
          verifiedEntries.push({
            ...entry,
            verified: false,
            active: false,
            _error: result.error || 'scrape_failed',
            status: 'verification_failed',
          })
          console.log(`    ❌ Failed: ${result.error}`)
        }
      } catch (error: any) {
        console.error(`  ❌ Error: ${error.message}`)

        verifiedEntries.push({
          ...entry,
          verified: false,
          active: false,
          _error: error.message,
          status: 'verification_failed',
        })
      }
    }

    fs.writeFileSync(enrichedPath, JSON.stringify(verifiedEntries, null, 2))

    const verifiedCount = verifiedEntries.filter(e => e.verified).length
    console.log(`✓ Verified ${verifiedCount}/${verifiedEntries.length} entries for ${category}\n`)
  }

  console.log('✅ Step 3 complete')
}

verifyData().catch(console.error)
