'use client'

import Link from 'next/link'
import ConvictionBar from './ConvictionBar'

interface Collector {
  rank?: number
  conviction_rank?: number
  wallet: string
  ens?: string
  ens_name?: string | null
  badge: {
    name: string
    emoji: string
    color: string
  }
  conviction_score?: number
  convictionScore?: number
  buy_count?: number
  buyCount?: number
  never_sold?: boolean
  neverSold?: boolean
}

interface Props {
  collectors: Collector[]
  page: number
  onPageChange: (page: number) => void
}

export default function CollectorTable({ collectors, page, onPageChange }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            <th className="px-4 py-3 text-left">Rank</th>
            <th className="px-4 py-3 text-left">Badge</th>
            <th className="px-4 py-3 text-left">Wallet</th>
            <th className="px-4 py-3 text-left">Conviction Score</th>
            <th className="px-4 py-3 text-left">Buys</th>
            <th className="px-4 py-3 text-left">Never Sold</th>
          </tr>
        </thead>
        <tbody>
          {collectors.map((collector) => (
            <tr key={collector.rank || collector.conviction_rank} className="border-b border-gray-800 hover:bg-gray-900/50 transition-colors">
              <td className="px-4 py-3 font-bold text-amber-500">#{collector.rank || collector.conviction_rank}</td>
              <td className="px-4 py-3 text-2xl">{collector.badge.emoji}</td>
              <td className="px-4 py-3">
                <Link href={`/leaderboard/collectors/${collector.wallet}`} className="font-mono hover:text-purple-400">
                  {collector.ens_name || collector.ens || `${collector.wallet.slice(0, 6)}...${collector.wallet.slice(-4)}`}
                </Link>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xl">{collector.conviction_score || collector.convictionScore || 0}</span>
                  <div className="w-32">
                    <ConvictionBar score={collector.conviction_score || collector.convictionScore || 0} />
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{collector.buy_count || collector.buyCount || 0}</td>
              <td className="px-4 py-3">{(collector.never_sold || collector.neverSold) ? '✓' : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
