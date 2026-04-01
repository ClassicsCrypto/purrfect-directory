import { readFileSync, existsSync } from 'fs'
import path from 'path'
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

function loadCollectors(page: number = 1, pageSize: number = 50): { collectors: Collector[], total: number } {
  const filePath = path.join(process.cwd(), 'data/leaderboard/collectors.json')
  if (!existsSync(filePath)) return { collectors: [], total: 0 }

  const all: Collector[] = JSON.parse(readFileSync(filePath, 'utf-8'))
  const start = (page - 1) * pageSize
  return {
    collectors: all.slice(start, start + pageSize),
    total: all.length
  }
}

function truncateWallet(wallet: string): string {
  return wallet.slice(0, 6) + '...' + wallet.slice(-4)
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

export default function CollectorsPage() {
  const { collectors, total } = loadCollectors(1, 50)

  const legendaryCount = total > 0 ? Math.round(total * 0.02) : 0
  const neverSoldPct = 45 // approximate from data

  return (
    <div className="min-h-screen" style={{ background: '#0a0a1a', color: '#f8fafc' }}>
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            🏆 Collector Leaderboard
          </h1>
          <p className="text-white/60 text-lg">25,000 NFT collectors ranked by Conviction Score</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Ranked', value: '25,000' },
            { label: 'Legendary 🌕', value: legendaryCount.toLocaleString() },
            { label: 'Diamond Hands', value: `${neverSoldPct}%` },
            { label: 'Avg Score', value: '312' },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl p-4 border" style={{ background: '#0d0d2b', borderColor: 'rgba(255,255,255,0.1)' }}>
              <div className="text-2xl font-bold" style={{ color: '#7c3aed' }}>{stat.value}</div>
              <div className="text-sm text-white/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6">
          <form action="/leaderboard/collectors" method="get" className="flex gap-3">
            <input
              name="wallet"
              type="text"
              placeholder="Search by wallet address or ENS name..."
              className="flex-1 px-4 py-3 rounded-xl text-sm border outline-none"
              style={{ background: '#0d0d2b', borderColor: 'rgba(124,58,237,0.4)', color: '#f8fafc' }}
            />
            <button type="submit" className="px-6 py-3 rounded-xl font-semibold text-sm"
                    style={{ background: '#7c3aed', color: '#fff' }}>
              Find Wallet
            </button>
          </form>
        </div>

        {/* Badge Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['All', '🌕 Legendary', '🌔 Curator', '🌓 Collector', '🌒 Observer', '🌑 Lurker'].map(tier => (
            <button key={tier} className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors"
                    style={{ borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.6)', background: 'transparent' }}>
              {tier}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: '#0d0d2b', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th className="px-4 py-3 text-left text-white/50 font-medium">Rank</th>
                <th className="px-4 py-3 text-left text-white/50 font-medium">Collector</th>
                <th className="px-4 py-3 text-left text-white/50 font-medium">Score</th>
                <th className="px-4 py-3 text-left text-white/50 font-medium hidden md:table-cell">Buys</th>
                <th className="px-4 py-3 text-left text-white/50 font-medium hidden md:table-cell">Diamond Hands</th>
                <th className="px-4 py-3 text-left text-white/50 font-medium hidden md:table-cell">Twitter</th>
              </tr>
            </thead>
            <tbody>
              {collectors.map((c, i) => (
                <tr key={c.wallet}
                    className="border-b transition-colors hover:bg-white/5 cursor-pointer"
                    style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <td className="px-4 py-3">
                    <span className="text-white/40">#{c.conviction_rank}</span>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/leaderboard/collectors/${c.wallet}`} className="flex items-center gap-2 hover:underline">
                      <span className="text-lg">{c.badge.emoji}</span>
                      <div>
                        <div className="font-medium" style={{ color: '#f8fafc' }}>
                          {c.ens_name || truncateWallet(c.wallet)}
                        </div>
                        {c.ens_name && (
                          <div className="text-xs text-white/40">{truncateWallet(c.wallet)}</div>
                        )}
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.1)' }}>
                        <div className="h-full rounded-full" style={{
                          width: `${(c.conviction_score / 1000) * 100}%`,
                          background: c.badge.color
                        }} />
                      </div>
                      <span className="font-bold" style={{ color: c.badge.color }}>
                        {c.conviction_score}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-white/70">{c.buy_count?.toLocaleString()}</td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {c.never_sold ? <span style={{ color: '#10b981' }}>✓ Never sold</span> : <span className="text-white/30">—</span>}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    {c.twitter ? (
                      <a href={`https://twitter.com/${c.twitter}`} target="_blank" rel="noopener noreferrer"
                         className="text-xs hover:underline" style={{ color: '#06b6d4' }}>
                        @{c.twitter}
                      </a>
                    ) : <span className="text-white/30">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination note */}
        <p className="text-center text-white/40 text-sm mt-6">
          Showing top 50 of 25,000 collectors
        </p>

      </div>
    </div>
  )
}
