export const COLLECTOR_WEIGHTS = {
  net_usd: 0.30,
  never_sold: 0.25,
  sell_ratio: 0.20,
  net_txns: 0.15,
  identity: 0.10,
}

export function minMaxNormalize(values: number[]): number[] {
  const min = Math.min(...values)
  const max = Math.max(...values)
  if (max === min) return values.map(() => 0)
  return values.map(v => (v - min) / (max - min))
}

export function identityScore(ens: string | null, twitter: string | null, bio: string | null): number {
  return (ens ? 50 : 0) + (twitter ? 30 : 0) + (bio ? 20 : 0)
}

export function computeConvictionScore(params: {
  norm_net_usd: number
  never_sold: boolean
  norm_inv_sell_ratio: number
  norm_net_txns: number
  identity_raw: number
}): number {
  return Math.round(
    params.norm_net_usd * 300 +
    (params.never_sold ? 250 : 0) +
    params.norm_inv_sell_ratio * 200 +
    params.norm_net_txns * 150 +
    (params.identity_raw / 100) * 100
  )
}

export function getBadge(score: number): { name: string; emoji: string; color: string } {
  if (score >= 800) return { name: 'Legendary', emoji: '🌕', color: '#f59e0b' }
  if (score >= 600) return { name: 'Curator', emoji: '🌔', color: '#06b6d4' }
  if (score >= 400) return { name: 'Collector', emoji: '🌓', color: '#8b5cf6' }
  if (score >= 200) return { name: 'Observer', emoji: '🌒', color: '#3b82f6' }
  return { name: 'Lurker', emoji: '🌑', color: '#6b7280' }
}

export const IP_METRIC_WEIGHTS = {
  diamond_hands: 0.20,
  collector_quality: 0.20,
  hold_duration: 0.15,
  gini: 0.15,
  collector_flow: 0.15,
  builder_velocity: 0.10,
  community_depth: 0.05,
}
