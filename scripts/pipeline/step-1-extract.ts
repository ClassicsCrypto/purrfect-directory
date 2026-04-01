import * as fs from 'fs'
import * as path from 'path'

const SEED_DIR = path.join(process.cwd(), 'data', 'seed')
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

async function extractSeedData() {
  console.log('=== Step 1: Extract Seed Data ===\n')

  for (const category of categories) {
    const seedPath = path.join(SEED_DIR, `${category}.json`)

    if (!fs.existsSync(seedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(seedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    // Add status: 'raw' to each entry
    const processedEntries = entries.map((entry: any) => ({
      ...entry,
      status: 'raw',
    }))

    console.log(`✓ Extracted ${processedEntries.length} entries from ${category}`)

    // Write back to same file (seed files now have status field)
    fs.writeFileSync(seedPath, JSON.stringify(processedEntries, null, 2))
  }

  console.log('\n✅ Step 1 complete')
}

extractSeedData().catch(console.error)
