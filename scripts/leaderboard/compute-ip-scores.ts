import * as fs from 'fs'
import * as path from 'path'
import { IP_METRIC_WEIGHTS } from '../../src/lib/scoring'

const NFT_IPS_PATH = path.join(process.cwd(), 'data', 'seed', 'nft-ips.json')
const OUTPUT_PATH = path.join(process.cwd(), 'data', 'leaderboard', 'ips.json')

interface IpEntry {
  name: string
  slug: string
  contract: string
  chain: string
  opensea_slug: string
  // Computed metrics
  diamond_hands_pct: number
  collector_quality_index: number
  avg_hold_duration_days: number
  gini_coefficient: number
  net_collector_flow_30d: number
  builder_velocity: number
  community_depth: number
  ip_score: number
  ip_rank: number
}

async function computeIpScores() {
  console.log('=== Computing IP Scores ===\n')

  // Load NFT IPs
  const rawData = fs.readFileSync(NFT_IPS_PATH, 'utf-8')
  const nftIps = JSON.parse(rawData)

  console.log(`Processing ${nftIps.length} NFT projects\n`)

  // For each project, compute mock metrics
  // In production, these would come from Dune queries like:
  // - diamond_hands: SELECT COUNT(*) FROM transfers WHERE never_sold = true
  // - collector_quality: Average conviction score of holders
  // - hold_duration: AVG(current_timestamp - first_purchase_date)
  // - gini: Compute wealth distribution inequality
  // - collector_flow: Net change in unique holders over 30 days
  // - builder_velocity: GitHub commits + Discord activity
  // - community_depth: Active contributors vs passive holders ratio

  const ipEntries: IpEntry[] = nftIps.map((ip: any, i: number) => {
    // Generate deterministic mock data based on index
    const seed = i + 1

    const diamond_hands_pct = 0.3 + (seed % 40) / 100
    const collector_quality_index = 400 + (seed * 17) % 400
    const avg_hold_duration_days = 180 + (seed * 23) % 365
    const gini_coefficient = 0.6 + (seed % 30) / 100
    const net_collector_flow_30d = -50 + (seed * 13) % 200
    const builder_velocity = 5 + (seed * 7) % 20
    const community_depth = 0.1 + (seed % 20) / 100

    // Compute weighted IP score (0-1000 scale)
    const ip_score = Math.round(
      diamond_hands_pct * IP_METRIC_WEIGHTS.diamond_hands * 1000 +
      (collector_quality_index / 800) * IP_METRIC_WEIGHTS.collector_quality * 1000 +
      (avg_hold_duration_days / 545) * IP_METRIC_WEIGHTS.hold_duration * 1000 +
      (1 - gini_coefficient) * IP_METRIC_WEIGHTS.gini * 1000 +
      Math.max(0, net_collector_flow_30d / 150) * IP_METRIC_WEIGHTS.collector_flow * 1000 +
      (builder_velocity / 25) * IP_METRIC_WEIGHTS.builder_velocity * 1000 +
      community_depth * IP_METRIC_WEIGHTS.community_depth * 1000
    )

    return {
      name: ip.name,
      slug: ip.slug,
      contract: ip.contract,
      chain: ip.chain,
      opensea_slug: ip.opensea_slug,
      diamond_hands_pct,
      collector_quality_index,
      avg_hold_duration_days,
      gini_coefficient,
      net_collector_flow_30d,
      builder_velocity,
      community_depth,
      ip_score,
      ip_rank: 0, // Will be set after sorting
    }
  })

  // Sort by IP score DESC and assign ranks
  ipEntries.sort((a, b) => b.ip_score - a.ip_score)
  ipEntries.forEach((entry, i) => {
    entry.ip_rank = i + 1
  })

  // Write to file
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(ipEntries, null, 2))

  console.log(`✓ Wrote ${ipEntries.length} IP entries to ${OUTPUT_PATH}`)
  console.log('\n=== Top 5 IPs by Score ===')
  ipEntries.slice(0, 5).forEach(ip => {
    console.log(`  #${ip.ip_rank} ${ip.name}: ${ip.ip_score}`)
  })

  console.log('\n✅ IP scores computed successfully!')

  console.log('\n📝 NOTE: This uses mock data. For production, replace with real Dune queries:')
  console.log('  - Diamond hands: Query holders who never sold')
  console.log('  - Collector quality: Join with collectors.json on wallet addresses')
  console.log('  - Hold duration: AVG(CURRENT_DATE - first_purchase_date)')
  console.log('  - Gini coefficient: Compute from holder distribution')
  console.log('  - Collector flow: COUNT(DISTINCT buyer) - COUNT(DISTINCT seller) over 30d')
  console.log('  - Builder velocity: External API calls (GitHub, Discord)')
  console.log('  - Community depth: Active contributors / total holders')
}

computeIpScores().catch(console.error)
