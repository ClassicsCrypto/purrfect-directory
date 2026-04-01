'use client'

import ConvictionBar from './ConvictionBar'
import Badge from '../ui/Badge'

interface Collector {
  wallet: string
  ens_name?: string | null
  ens?: string
  conviction_score?: number
  convictionScore?: number
  badge: {
    name: string
    emoji: string
    color: string
  }
  buy_count: number
  buyCount?: number
  sell_count: number
  sellCount?: number
  never_sold: boolean
  neverSold?: boolean
  unique_collections?: number
  uniqueCollections?: number
  twitter?: string | null
}

interface Props {
  collector: Collector
}

export default function WalletCard({ collector }: Props) {
  const shareToTwitter = () => {
    const score = collector.convictionScore || collector.conviction_score || 0
    const text = `I scored ${score} ${collector.badge.emoji} on the @purrfect_dir Conviction Leaderboard!`
    const url = `https://purrfect.directory/leaderboard/collectors/${collector.wallet}`
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
  }

  return (
    <div className="max-w-2xl mx-auto bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-purple-500/30">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-7xl mb-4">{collector.badge.emoji}</div>
        <h1 className="text-5xl font-bold text-purple-400 mb-2">{collector.convictionScore || collector.conviction_score || 0}</h1>
        <Badge tier={collector.badge.name} emoji={collector.badge.emoji} score={collector.convictionScore || collector.conviction_score || 0} />
        <p className="text-xl font-mono mt-4 text-gray-300">
          {collector.ens_name || collector.ens || `${collector.wallet.slice(0, 6)}...${collector.wallet.slice(-4)}`}
        </p>
      </div>

      {/* Score Bar */}
      <div className="mb-8">
        <ConvictionBar score={collector.convictionScore || collector.conviction_score || 0} />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Total Buys</div>
          <div className="text-2xl font-bold">{collector.buy_count || collector.buyCount || 0}</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Total Sells</div>
          <div className="text-2xl font-bold">{collector.sell_count || collector.sellCount || 0}</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Collections</div>
          <div className="text-2xl font-bold">{collector.unique_collections || collector.uniqueCollections || 0}</div>
        </div>
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Never Sold</div>
          <div className="text-2xl font-bold">{collector.never_sold || collector.neverSold ? 'Yes ✓' : 'No'}</div>
        </div>
      </div>

      {/* Share Button */}
      <button
        onClick={shareToTwitter}
        className="w-full py-4 bg-[#1DA1F2] hover:bg-[#1a8cd8] rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
      >
        <span>🐦</span>
        Share to Twitter
      </button>
    </div>
  )
}
