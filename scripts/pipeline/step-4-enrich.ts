import * as fs from 'fs'
import * as path from 'path'
import { enrichWithLLM } from '../src/lib/anthropic'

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

async function enrichData() {
  console.log('=== Step 4: Enrich with LLM ===\n')

  for (const category of categories) {
    const enrichedPath = path.join(ENRICHED_DIR, `${category}.json`)

    if (!fs.existsSync(enrichedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(enrichedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    const fullyEnrichedEntries = []

    for (const [index, entry] of entries.entries()) {
      // Only enrich verified entries with scraped content
      if (!entry.verified || !entry._scraped || entry._skip) {
        fullyEnrichedEntries.push(entry)
        continue
      }

      try {
        console.log(`  [${index + 1}/${entries.length}] Enriching ${entry.name}...`)

        const enrichment = await enrichWithLLM(entry, entry._scraped)

        fullyEnrichedEntries.push({
          ...entry,
          ...enrichment,
          status: 'enriched',
        })

        console.log(`    ✓ Enriched`)
      } catch (error: any) {
        console.error(`  ❌ Failed: ${error.message}`)

        fullyEnrichedEntries.push({
          ...entry,
          _enrichment_error: error.message,
        })
      }
    }

    fs.writeFileSync(enrichedPath, JSON.stringify(fullyEnrichedEntries, null, 2))

    const enrichedCount = fullyEnrichedEntries.filter(e => e.status === 'enriched').length
    console.log(`✓ Enriched ${enrichedCount}/${fullyEnrichedEntries.length} entries for ${category}\n`)
  }

  console.log('✅ Step 4 complete')
}

enrichData().catch(console.error)
