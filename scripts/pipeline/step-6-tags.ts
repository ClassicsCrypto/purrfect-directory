import * as fs from 'fs'
import * as path from 'path'
import { generateTagsWithLLM } from '../src/lib/anthropic'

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

async function generateTags() {
  console.log('=== Step 6: Generate Tags ===\n')

  for (const category of categories) {
    const enrichedPath = path.join(ENRICHED_DIR, `${category}.json`)

    if (!fs.existsSync(enrichedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(enrichedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    const taggedEntries = []

    for (const [index, entry] of entries.entries()) {
      if (entry._skip) {
        taggedEntries.push(entry)
        continue
      }

      try {
        console.log(`  [${index + 1}/${entries.length}] Generating tags for ${entry.name}...`)

        const tags = await generateTagsWithLLM(entry)

        taggedEntries.push({
          ...entry,
          filters: tags,
        })

        console.log(`    ✓ Generated tags`)
      } catch (error: any) {
        console.error(`  ❌ Failed: ${error.message}`)
        taggedEntries.push(entry)
      }
    }

    fs.writeFileSync(enrichedPath, JSON.stringify(taggedEntries, null, 2))

    console.log(`✓ Generated tags for ${category}\n`)
  }

  console.log('✅ Step 6 complete')
}

generateTags().catch(console.error)
