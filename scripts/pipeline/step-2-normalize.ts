import * as fs from 'fs'
import * as path from 'path'
import { normalizeWithLLM } from '../src/lib/anthropic'

const SEED_DIR = path.join(process.cwd(), 'data', 'seed')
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

async function normalizeData() {
  console.log('=== Step 2: Normalize with LLM ===\n')

  // Ensure enriched directory exists
  if (!fs.existsSync(ENRICHED_DIR)) {
    fs.mkdirSync(ENRICHED_DIR, { recursive: true })
  }

  for (const category of categories) {
    const seedPath = path.join(SEED_DIR, `${category}.json`)

    if (!fs.existsSync(seedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(seedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    const normalizedEntries = []

    for (const [index, entry] of entries.entries()) {
      try {
        console.log(`  [${index + 1}/${entries.length}] Normalizing ${entry.name || entry.slug}...`)

        const normalized = await normalizeWithLLM(entry)

        normalizedEntries.push({
          ...entry,
          ...normalized,
          status: 'normalized',
        })
      } catch (error: any) {
        console.error(`  ❌ Failed to normalize: ${error.message}`)

        normalizedEntries.push({
          ...entry,
          _error: 'normalize_failed',
          _skip: true,
        })
      }
    }

    // Write to enriched directory
    const enrichedPath = path.join(ENRICHED_DIR, `${category}.json`)
    fs.writeFileSync(enrichedPath, JSON.stringify(normalizedEntries, null, 2))

    console.log(`✓ Normalized ${normalizedEntries.length} entries for ${category}\n`)
  }

  console.log('✅ Step 2 complete')
}

normalizeData().catch(console.error)
