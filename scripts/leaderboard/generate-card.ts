interface CollectorEntry {
  wallet: string
  ens_name: string | null
  buy_count: number
  never_sold: boolean
  conviction_score: number
  conviction_rank: number
  badge: {
    name: string
    emoji: string
    color: string
  }
}

export function generateWalletCardSvg(collector: CollectorEntry): string {
  const displayName = collector.ens_name ||
    `${collector.wallet.slice(0, 6)}...${collector.wallet.slice(-4)}`

  // Generate random star positions (same seed for consistency)
  const stars = Array.from({ length: 50 }, (_, i) => {
    const x = (i * 37 + 17) % 1200
    const y = (i * 73 + 43) % 630
    const opacity = 0.2 + (i % 3) * 0.1
    return `<circle cx="${x}" cy="${y}" r="1" fill="#fff" opacity="${opacity}" />`
  }).join('\n')

  return `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="1200" height="630" fill="#0a0a1a" />

  <!-- Stars -->
  ${stars}

  <!-- Top left branding -->
  <text x="40" y="50" font-family="Arial, sans-serif" font-size="20" fill="#888">
    🐱 purrfect.directory
  </text>

  <!-- Center: Conviction Score -->
  <text x="600" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="120" font-weight="bold" fill="${collector.badge.color}">
    ${collector.conviction_score}
  </text>

  <!-- Badge emoji and name -->
  <text x="600" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="48">
    ${collector.badge.emoji} ${collector.badge.name}
  </text>

  <!-- Wallet address/ENS -->
  <text x="600" y="410" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#ccc">
    ${displayName}
  </text>

  <!-- Stats row -->
  <text x="600" y="470" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#999">
    ${collector.buy_count} buys • ${collector.never_sold ? 'Never Sold ✓' : 'Has Sold'} • Rank #${collector.conviction_rank.toLocaleString()} of 25,000
  </text>

  <!-- Bottom CTA -->
  <text x="600" y="570" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#666">
    Verify your rank at purrfect.directory/leaderboard/collectors
  </text>
</svg>
  `.trim()
}
