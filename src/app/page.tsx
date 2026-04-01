'use client'

import { useState } from 'react'
import Link from 'next/link'
import ChaosHero from '@/components/animations/ChaosHero'
import CounterNumber from '@/components/animations/CounterNumber'
import CategoryGrid from '@/components/directory/CategoryGrid'

const CATEGORIES = [
  { name: 'Exchanges', slug: 'exchanges', icon: '💱', description: 'DEXs and centralized exchanges', count: 15 },
  { name: 'NFT IPs', slug: 'nft-ips', icon: '🎨', description: 'Blue-chip NFT collections', count: 20 },
  { name: 'Games', slug: 'games', icon: '🎮', description: 'Web3 gaming platforms', count: 15 },
  { name: 'Metaverses', slug: 'metaverses', icon: '🌐', description: 'Virtual worlds', count: 10 },
  { name: 'Analytics', slug: 'analytics', icon: '📊', description: 'Data and analytics', count: 12 },
  { name: 'Events', slug: 'events', icon: '📅', description: 'Conferences', count: 12 },
  { name: 'Dev Resources', slug: 'developer-resources', icon: '🛠️', description: 'Tools for builders', count: 15 },
  { name: 'Gambling', slug: 'gambling', icon: '🎲', description: 'Betting platforms', count: 8 },
  { name: 'Wallets', slug: 'wallets', icon: '👛', description: 'Crypto wallets', count: 12 },
  { name: 'Bridges', slug: 'bridges', icon: '🌉', description: 'Cross-chain bridges', count: 12 },
]

export default function HomePage() {
  const [searchValue, setSearchValue] = useState('')

  return (
    <main className="bg-[#0a0a1a] text-[#f8fafc]">
      {/* Section 1: Chaos to Clarity Hero */}
      <ChaosHero />

      {/* Section 2: Stats Bar with Animated Numbers */}
      <section className="py-16 px-8 bg-[#7c3aed]/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold text-[#f59e0b] mb-2">
              <CounterNumber target={25000} suffix="+" />
            </div>
            <div className="text-lg text-gray-400">Collectors Ranked</div>
          </div>
          <div>
            <div className="text-5xl font-bold text-[#06b6d4] mb-2">
              <CounterNumber target={1000} suffix="+" />
            </div>
            <div className="text-lg text-gray-400">Web3 Listings</div>
          </div>
          <div>
            <div className="text-5xl font-bold text-[#7c3aed] mb-2">
              <CounterNumber target={10} />
            </div>
            <div className="text-lg text-gray-400">Categories</div>
          </div>
        </div>
      </section>

      {/* Section 3: Categories Section */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Browse by Category</h2>
          <CategoryGrid categories={CATEGORIES} />
        </div>
      </section>

      {/* Section 4: Find Your Wallet Section */}
      <section className="py-20 px-8 bg-gray-900/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Find Your Conviction Score</h2>
          <p className="text-xl text-gray-400 mb-8">
            Enter your wallet address or ENS name to see your collector rank
          </p>
          <div className="flex gap-4">
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Enter 0x address or ENS name..."
              className="flex-1 px-6 py-4 bg-gray-900 border border-[#7c3aed]/30 rounded-lg text-lg focus:outline-none focus:border-[#7c3aed]"
            />
            <Link
              href={`/leaderboard/collectors/${searchValue}`}
              className="px-8 py-4 bg-[#f59e0b] hover:bg-[#f59e0b]/80 text-[#0a0a1a] font-semibold rounded-lg transition-colors"
            >
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Leaderboard Preview */}
      <section className="py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Top NFT Collectors</h2>
          <div className="bg-gray-900 rounded-xl p-8">
            <div className="space-y-4">
              {[
                { rank: 1, badge: '🌕', wallet: '0x1234...5678', score: 847 },
                { rank: 2, badge: '🌕', wallet: 'vitalik.eth', score: 823 },
                { rank: 3, badge: '🌕', wallet: '0xabcd...ef01', score: 801 },
                { rank: 4, badge: '🌔', wallet: 'punk6529.eth', score: 765 },
                { rank: 5, badge: '🌔', wallet: '0x9876...5432', score: 742 },
              ].map((collector) => (
                <div
                  key={collector.rank}
                  className="flex items-center justify-between p-4 bg-[#0a0a1a]/50 rounded-lg hover:bg-[#0a0a1a]/70 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-[#f59e0b] w-8">#{collector.rank}</span>
                    <span className="text-2xl">{collector.badge}</span>
                    <span className="font-mono">{collector.wallet}</span>
                  </div>
                  <span className="text-2xl font-bold text-[#7c3aed]">{collector.score}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/leaderboard/collectors"
                className="inline-block px-8 py-4 bg-[#7c3aed] hover:bg-[#7c3aed]/80 rounded-lg font-semibold transition-colors"
              >
                See all 25,000 collectors →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
