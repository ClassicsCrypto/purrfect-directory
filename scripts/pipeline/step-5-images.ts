import * as fs from 'fs'
import * as path from 'path'
import { verifyImageWithVision } from '../src/lib/anthropic'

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

function extractImageUrls(markdown: string): string[] {
  const imageRegex = /!\[.*?\]\((.*?)\)/g
  const matches = [...markdown.matchAll(imageRegex)]
  return matches.map(m => m[1]).slice(0, 3) // Max 3 images
}

async function processImages() {
  console.log('=== Step 5: Process Images with Vision ===\n')

  for (const category of categories) {
    const enrichedPath = path.join(ENRICHED_DIR, `${category}.json`)

    if (!fs.existsSync(enrichedPath)) {
      console.log(`⚠️  ${category}.json not found, skipping`)
      continue
    }

    const rawData = fs.readFileSync(enrichedPath, 'utf-8')
    const entries = JSON.parse(rawData)

    const processedEntries = []

    for (const [index, entry] of entries.entries()) {
      if (!entry._scraped || entry._skip) {
        processedEntries.push(entry)
        continue
      }

      try {
        console.log(`  [${index + 1}/${entries.length}] Processing images for ${entry.name}...`)

        const imageUrls = extractImageUrls(entry._scraped)

        if (imageUrls.length === 0) {
          console.log(`    ℹ️  No images found`)
          processedEntries.push(entry)
          continue
        }

        const verifiedImages = []

        for (const imageUrl of imageUrls) {
          try {
            // Fetch image and convert to base64
            const response = await fetch(imageUrl)
            if (!response.ok) continue

            const buffer = await response.arrayBuffer()
            const base64 = Buffer.from(buffer).toString('base64')

            const contentType = response.headers.get('content-type') || 'image/jpeg'
            const mediaType = contentType.split(';')[0]

            // Verify with vision
            const verification = await verifyImageWithVision(base64, mediaType)

            if (verification.keep) {
              verifiedImages.push({
                url: imageUrl,
                type: verification.type,
                alt_text: verification.alt_text,
              })
            }
          } catch (imgError: any) {
            console.log(`    ⚠️  Image fetch failed: ${imgError.message}`)
          }
        }

        processedEntries.push({
          ...entry,
          images: verifiedImages,
        })

        console.log(`    ✓ Verified ${verifiedImages.length} images`)
      } catch (error: any) {
        console.error(`  ❌ Error: ${error.message}`)
        processedEntries.push(entry)
      }
    }

    fs.writeFileSync(enrichedPath, JSON.stringify(processedEntries, null, 2))

    console.log(`✓ Processed images for ${category}\n`)
  }

  console.log('✅ Step 5 complete')
}

processImages().catch(console.error)
