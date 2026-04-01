import * as fs from 'fs'
import * as path from 'path'
import { parse } from 'csv-parse/sync'
import { minMaxNormalize, identityScore, computeConvictionScore, getBadge } from '../../src/lib/scoring'

const CSV_PATH = 'C:\\Users\\HENRI\\.openclaw\\workspace\\opensea-data\\dune_global_collectors_v2.csv'
const OUTPUT_PATH = path.join(process.cwd(), 'data', 'leaderboard', 'collectors.json')
const INDEX_PATH = path.join(process.cwd(), 'data', 'leaderboard', 'collectors-index.json')

interface CollectorRow {
  rank: string
  wallet: string
  ens_name: string
  twitter: string
  opensea_username: string
  buy_count: string
  sell_count: string
  net_txns: string
  usd_spent: string
  usd_earned: string
  net_usd: string
  sell_ratio: string
  never_sold: string
  website: string
  bio: string
}

interface CollectorEntry {
  wallet: string
  ens_name: string | null
  twitter: string | null
  opensea_username: string | null
  buy_count: number
  sell_count: number
  net_txns: number
  usd_spent: number
  usd_earned: number
  net_usd: number
  sell_ratio: number
  never_sold: boolean
  website: string | null
  bio: string | null
  identity_score: number
  conviction_score: number
  conviction_rank: number
  badge: {
    name: string
    emoji: string
    color: string
  }
}

async function computeConviction() {
  console.log('=== Computing Conviction Scores ===\n')

  // Step 1: Parse CSV
  console.log(`Reading CSV from ${CSV_PATH}...`)
  const csvContent = fs.readFileSync(CSV_PATH, 'utf-8')
  const rows: CollectorRow[] = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  })

  console.log(`Parsed ${rows.length} collector records\n`)

  // Step 2: Parse numeric fields
  const collectors = rows.map(row => ({
    wallet: row.wallet.toLowerCase(),
    ens_name: row.ens_name || null,
    twitter: row.twitter || null,
    opensea_username: row.opensea_username || null,
    buy_count: parseInt(row.buy_count) || 0,
    sell_count: parseInt(row.sell_count) || 0,
    net_txns: parseInt(row.net_txns) || 0,
    usd_spent: parseFloat(row.usd_spent) || 0,
    usd_earned: parseFloat(row.usd_earned) || 0,
    net_usd: parseFloat(row.net_usd) || 0,
    sell_ratio: parseFloat(row.sell_ratio) || 0,
    never_sold: row.never_sold === 'true' || row.never_sold === '1',
    website: row.website || null,
    bio: row.bio || null,
  }))

  // Step 3: Compute normalized arrays
  console.log('Computing normalized metrics...')

  const net_usd_values = collectors.map(c => c.net_usd)
  const inv_sell_ratio_values = collectors.map(c => 1 - c.sell_ratio)
  const net_txns_values = collectors.map(c => c.net_txns)

  const norm_net_usd = minMaxNormalize(net_usd_values)
  const norm_inv_sell_ratio = minMaxNormalize(inv_sell_ratio_values)
  const norm_net_txns = minMaxNormalize(net_txns_values)

  // Step 4: Compute conviction scores for each wallet
  console.log('Computing conviction scores...')

  const collectorsWithScores: CollectorEntry[] = collectors.map((c, i) => {
    const identity_raw = identityScore(c.ens_name, c.twitter, c.bio)

    const conviction_score = computeConvictionScore({
      norm_net_usd: norm_net_usd[i],
      never_sold: c.never_sold,
      norm_inv_sell_ratio: norm_inv_sell_ratio[i],
      norm_net_txns: norm_net_txns[i],
      identity_raw,
    })

    const badge = getBadge(conviction_score)

    return {
      ...c,
      identity_score: identity_raw,
      conviction_score,
      conviction_rank: 0, // Will be set after sorting
      badge,
    }
  })

  // Step 5: Sort by conviction_score DESC and assign ranks
  console.log('Assigning ranks...')

  collectorsWithScores.sort((a, b) => b.conviction_score - a.conviction_score)

  collectorsWithScores.forEach((c, i) => {
    c.conviction_rank = i + 1
  })

  // Step 6: Write full array to collectors.json
  console.log(`Writing ${collectorsWithScores.length} entries to ${OUTPUT_PATH}...`)

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(collectorsWithScores, null, 2))

  // Step 7: Create wallet index
  console.log(`Creating wallet index at ${INDEX_PATH}...`)

  const index: Record<string, number> = {}
  collectorsWithScores.forEach(c => {
    index[c.wallet] = c.conviction_rank
  })

  fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2))

  // Step 8: Summary stats
  const legendaryCount = collectorsWithScores.filter(c => c.badge.name === 'Legendary').length
  const diamondHandsCount = collectorsWithScores.filter(c => c.never_sold).length

  console.log('\n=== Summary ===')
  console.log(`Total collectors: ${collectorsWithScores.length}`)
  console.log(`Legendary tier: ${legendaryCount}`)
  console.log(`Diamond hands (never sold): ${diamondHandsCount}`)
  console.log(`\n✅ Conviction scores computed successfully!`)
}

computeConviction().catch(console.error)
