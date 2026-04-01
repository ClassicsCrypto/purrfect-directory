import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import Link from 'next/link'

interface Collector {
  conviction_rank: number
  wallet: string
  ens_name: string | null
  twitter: string | null
  conviction_score: number
  badge: {
    name: string
    emoji: string
    color: string
  }
  buy_count: number
  never_sold: boolean
  net_usd: number
  sell_ratio: number
}

function getBadgeColor(badge: string): string {
  const colors: Record<string, string> = {
    'Legendary': '#f59e0b',
    'Curator': '#06b6d4',
    'Collector': '#8b5cf6',
    'Observer': '#3b82f6',
    'Lurker': '#6b7280',
  }
  return colors[badge] || '#6b7280'
}

export async function generateStaticParams() {
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(collectorsPath)) {
    return []
  }

  try {
    const collectors = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
    // Generate static params for top 100 only
    return collectors.slice(0, 100).map((c: any) => ({
      wallet: c.wallet
    }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Promise<{ wallet: string }> }) {
  const { wallet } = await params
  const indexPath = path.join(process.cwd(), 'data/leaderboard/collectors-index.json')
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(indexPath) || !existsSync(collectorsPath)) {
    return {
      title: 'Wallet Not Found | purrfect.directory',
    }
  }

  try {
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'))
    const collectors: Collector[] = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
    const rank = index[wallet.toLowerCase()]

    if (!rank) {
      return {
        title: 'Wallet Not Found | purrfect.directory',
      }
    }

    const collector = collectors[rank - 1]

    return {
      title: `${collector.ens_name || wallet.slice(0, 6) + '...' + wallet.slice(-4)} - Rank #${rank} | purrfect.directory`,
      description: `Conviction Score: ${collector.conviction_score} ${collector.badge.emoji}. View full collector profile and stats.`,
    }
  } catch {
    return {
      title: 'Wallet Not Found | purrfect.directory',
    }
  }
}

export default async function WalletProfilePage({ params }: { params: Promise<{ wallet: string }> }) {
  const { wallet } = await params
  const indexPath = path.join(process.cwd(), 'data/leaderboard/collectors-index.json')
  const collectorsPath = path.join(process.cwd(), 'data/leaderboard/collectors.json')

  if (!existsSync(indexPath) || !existsSync(collectorsPath)) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Leaderboard Not Available</h1>
          <p className="text-gray-400">Run compute-conviction.ts to generate rankings.</p>
        </div>
      </main>
    )
  }

  try {
    const index = JSON.parse(readFileSync(indexPath, 'utf-8'))
    const collectors: Collector[] = JSON.parse(readFileSync(collectorsPath, 'utf-8'))
    const rank = index[wallet.toLowerCase()]

    if (!rank) {
      return (
        <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Wallet Not Ranked</h1>
            <p className="text-gray-400">This wallet is not in the top 25,000 collectors.</p>
          </div>
        </main>
      )
    }

    const collector = collectors[rank - 1]
    const badgeColor = collector.badge.color

    // Share on X text
    const shareUrl = `https://web3-directory.vercel.app/leaderboard/collectors/${wallet}`
    const shareText = `I ranked #${rank} of 25,000 NFT collectors on purrfect.directory with a ${collector.badge.name} Conviction Score of ${collector.conviction_score} 🐱`
    const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`

    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back Link */}
          <Link href="/leaderboard/collectors" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-8 transition-colors">
            ← Back to Leaderboard
          </Link>

          {/* Profile Card */}
          <div className="rounded-2xl p-8 border" style={{ background: '#0d0d2b', borderColor: 'rgba(255,255,255,0.1)' }}>
            {/* Rank Badge */}
            <div className="text-center mb-6">
              <div className="text-5xl mb-2">{collector.badge.emoji}</div>
              <div className="text-sm text-white/50 mb-1">Rank</div>
              <div className="text-6xl font-bold mb-3" style={{ color: '#f59e0b' }}>#{rank}</div>
              <div className="text-lg font-semibold" style={{ color: badgeColor }}>
                {collector.badge.name}
              </div>
            </div>

            {/* Wallet Address */}
            <div className="text-center mb-8">
              <div className="text-2xl font-bold mb-2">
                {collector.ens_name || `${wallet.slice(0, 6)}...${wallet.slice(-4)}`}
              </div>
              {collector.ens_name && (
                <div className="text-sm text-white/40 font-mono">
                  {wallet.slice(0, 6)}...{wallet.slice(-4)}
                </div>
              )}
            </div>

            {/* Conviction Score - Large Display */}
            <div className="text-center mb-8 p-6 rounded-xl" style={{ background: 'rgba(124,58,237,0.1)' }}>
              <div className="text-sm text-white/60 mb-2">Conviction Score</div>
              <div className="text-7xl font-bold" style={{ color: badgeColor }}>
                {collector.conviction_score}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="text-sm text-white/50 mb-1">Total Buys</div>
                <div className="text-2xl font-bold">{collector.buy_count.toLocaleString()}</div>
              </div>
              <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="text-sm text-white/50 mb-1">Diamond Hands</div>
                <div className="text-2xl font-bold">
                  {collector.never_sold ? <span style={{ color: '#10b981' }}>✓ Yes</span> : <span className="text-white/30">No</span>}
                </div>
              </div>
              <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="text-sm text-white/50 mb-1">Net USD</div>
                <div className="text-2xl font-bold">
                  {collector.net_usd >= 0 ? '+' : ''}{collector.net_usd.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </div>
              </div>
              <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <div className="text-sm text-white/50 mb-1">Sell Ratio</div>
                <div className="text-2xl font-bold">
                  {(collector.sell_ratio * 100).toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Share Button */}
            <a
              href={twitterShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-4 rounded-xl font-semibold text-center transition-colors"
              style={{ background: '#1DA1F2', color: '#fff' }}
            >
              Share on X →
            </a>
          </div>
        </div>
      </main>
    )
  } catch (e) {
    console.error('Error loading wallet:', e)
    notFound()
  }
}
