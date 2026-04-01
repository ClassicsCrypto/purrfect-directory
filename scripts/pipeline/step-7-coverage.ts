import * as fs from 'fs'
import * as path from 'path'
import { extractCoverageWithLLM } from '../src/lib/anthropic'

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

async function extractCoverage() {
  console.log('=== Step 7: Extract Coverage ===\n')

  for (const category of categories) {
    const enrichedPath = path.join(ENRICHED_DIR, `${category}.json`)

    if (!fs.existsSync(enrichedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(enrichedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    const coverageEntries = []

    for (const [index, entry] of entries.entries()) {
      if (entry._skip) {
        coverageEntries.push(entry)
        continue
      }

      try {
        console.log(`  [${index + 1}/${entries.length}] Extracting coverage for ${entry.name}...`)

        const coverage = await extractCoverageWithLLM(entry)

        coverageEntries.push({
          ...entry,
          ...coverage,
        })

        console.log(`    ✓ Extracted coverage`)
      } catch (error: any) {
        console.error(`  ❌ Failed: ${error.message}`)
        coverageEntries.push(entry)
      }
    }

    fs.writeFileSync(enrichedPath, JSON.stringify(coverageEntries, null, 2))

    console.log(`✓ Extracted coverage for ${category}\n`)
  }

  console.log('✅ Step 7 complete - Pipeline finished!')
}

extractCoverage().catch(console.error)
