'use client'

import { useState, useEffect } from 'react'

export default function IPLeaderboardPage() {
  const [ips, setIps] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState<string>('totalScore')

  useEffect(() => {
    fetch('/data/leaderboard/ips.json')
      .then(res => res.ok ? res.json() : [])
      .then(data => {
        setIps(data)
        setLoading(false)
      })
      .catch(() => {
        setIps([])
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xl">Loading IP leaderboard...</p>
        </div>
      </main>
    )
  }

  if (ips.length === 0) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">IP Leaderboard</h1>
          <p className="text-xl text-gray-400">No IP scores yet. Run compute-ip-scores.ts to generate rankings.</p>
        </div>
      </main>
    )
  }

  const sortedIps = [...ips].sort((a, b) => {
    return (b[sortBy] || 0) - (a[sortBy] || 0)
  })

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">NFT IP Leaderboard</h1>
        <p className="text-xl text-gray-400 mb-8">Ranked by ecosystem strength and community impact</p>

        {/* Sort Options */}
        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setSortBy('totalScore')}
            className={`px-4 py-2 rounded-lg ${sortBy === 'totalScore' ? 'bg-[#7c3aed]' : 'bg-gray-800'}`}
          >
            Total Score
          </button>
          <button
            onClick={() => setSortBy('holders')}
            className={`px-4 py-2 rounded-lg ${sortBy === 'holders' ? 'bg-[#7c3aed]' : 'bg-gray-800'}`}
          >
            Holders
          </button>
          <button
            onClick={() => setSortBy('volume')}
            className={`px-4 py-2 rounded-lg ${sortBy === 'volume' ? 'bg-[#7c3aed]' : 'bg-gray-800'}`}
          >
            Volume
          </button>
        </div>

        {/* Table */}
        <div className="bg-gray-900 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-4 text-left">Rank</th>
                <th className="px-6 py-4 text-left">Project</th>
                <th className="px-6 py-4 text-left">Total Score</th>
                <th className="px-6 py-4 text-left">Holders</th>
                <th className="px-6 py-4 text-left">Volume</th>
                <th className="px-6 py-4 text-left">Floor Price</th>
              </tr>
            </thead>
            <tbody>
              {sortedIps.map((ip, index) => (
                <tr key={ip.slug} className="border-t border-gray-800 hover:bg-gray-800/50">
                  <td className="px-6 py-4 font-bold text-[#f59e0b]">#{index + 1}</td>
                  <td className="px-6 py-4 font-semibold">{ip.name}</td>
                  <td className="px-6 py-4 text-[#7c3aed] font-bold">{ip.totalScore || 0}</td>
                  <td className="px-6 py-4">{ip.holders?.toLocaleString() || '-'}</td>
                  <td className="px-6 py-4">{ip.volume ? `${ip.volume.toFixed(0)} ETH` : '-'}</td>
                  <td className="px-6 py-4">{ip.floorPrice ? `${ip.floorPrice} ETH` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
