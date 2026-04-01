'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import CollectorTable from '@/components/leaderboard/CollectorTable'
import Pagination from '@/components/ui/Pagination'
import SearchInput from '@/components/ui/SearchInput'

const PAGE_SIZE = 50

export default function CollectorsLeaderboardPage() {
  const [collectors, setCollectors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [searchValue, setSearchValue] = useState('')
  const [filter, setFilter] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Load collectors data
    fetch('/data/leaderboard/collectors.json')
      .then(res => res.ok ? res.json() : [])
      .then(data => {
        setCollectors(data)
        setLoading(false)
      })
      .catch(() => {
        setCollectors([])
        setLoading(false)
      })
  }, [])

  const handleSearch = () => {
    if (searchValue.trim()) {
      router.push(`/leaderboard/collectors/${searchValue.trim()}`)
    }
  }

  const filteredCollectors = filter
    ? collectors.filter(c => c.badge === filter)
    : collectors

  const paginatedCollectors = filteredCollectors.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const badges = ['🌕 Legendary', '🌔 Diamond', '🌓 Platinum', '🌒 Gold', '🌑 Collector']

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xl">Loading collectors...</p>
        </div>
      </main>
    )
  }

  if (collectors.length === 0) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Collector Leaderboard</h1>
          <p className="text-xl text-gray-400 mb-8">No leaderboard data yet. Run compute-conviction.ts to generate rankings.</p>
        </div>
      </main>
    )
  }

  const legendaryCount = collectors.filter(c => c.badge === 'Legendary').length

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">NFT Collector Leaderboard</h1>
        <div className="flex items-center gap-8 mb-8 text-gray-400">
          <div>
            <span className="text-3xl font-bold text-[#7c3aed]">{collectors.length.toLocaleString()}</span> ranked collectors
          </div>
          <div>
            <span className="text-3xl font-bold text-[#f59e0b]">{legendaryCount}</span> legendary
          </div>
        </div>

        {/* Search */}
        <div className="mb-8 flex gap-4">
          <SearchInput value={searchValue} onChange={setSearchValue} onSubmit={handleSearch} />
          <button
            onClick={handleSearch}
            className="px-8 py-4 bg-[#f59e0b] hover:bg-[#f59e0b]/80 text-[#0a0a1a] font-semibold rounded-lg transition-colors"
          >
            Search
          </button>
        </div>

        {/* Badge Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            onClick={() => setFilter(null)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              filter === null ? 'bg-[#7c3aed] text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            All
          </button>
          {badges.map(badge => (
            <button
              key={badge}
              onClick={() => setFilter(badge.split(' ')[1])}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                filter === badge.split(' ')[1] ? 'bg-[#7c3aed] text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {badge}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-gray-900 rounded-xl p-6 mb-8">
          <CollectorTable collectors={paginatedCollectors} page={page} onPageChange={setPage} />
        </div>

        {/* Pagination */}
        <Pagination total={filteredCollectors.length} page={page} pageSize={PAGE_SIZE} onChange={setPage} />
      </div>
    </main>
  )
}
