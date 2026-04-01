import { readFileSync, existsSync } from 'fs'
import path from 'path'
import CategoryGrid from '@/components/directory/CategoryGrid'

const CATEGORIES = [
  { name: 'Exchanges', slug: 'exchanges', icon: '💱', description: 'DEXs and centralized exchanges' },
  { name: 'NFT IPs', slug: 'nft-ips', icon: '🖼️', description: 'Blue-chip NFT collections' },
  { name: 'Games', slug: 'games', icon: '🎮', description: 'Web3 gaming platforms' },
  { name: 'Metaverses', slug: 'metaverses', icon: '🌐', description: 'Virtual worlds and platforms' },
  { name: 'Analytics', slug: 'analytics', icon: '📊', description: 'Data and analytics tools' },
  { name: 'Events', slug: 'events', icon: '📅', description: 'Conferences and meetups' },
  { name: 'Dev Resources', slug: 'developer-resources', icon: '🛠️', description: 'Tools for builders' },
  { name: 'Gambling', slug: 'gambling', icon: '🎲', description: 'Betting and casino platforms' },
  { name: 'Wallets', slug: 'wallets', icon: '👛', description: 'Crypto wallets and custody' },
  { name: 'Bridges', slug: 'bridges', icon: '🌉', description: 'Cross-chain bridges' },
]

function getCategoryCount(slug: string): number {
  const seedPath = path.join(process.cwd(), `data/seed/${slug}.json`)
  if (!existsSync(seedPath)) return 0
  try {
    const data = JSON.parse(readFileSync(seedPath, 'utf-8'))
    return Array.isArray(data) ? data.length : 0
  } catch {
    return 0
  }
}

export const metadata = {
  title: 'Web3 Directory - All Categories | purrfect.directory',
  description: 'Browse the complete Web3 directory with exchanges, NFT IPs, games, metaverses, analytics, and more.',
}

export default function DirectoryPage() {
  const categoriesWithCount = CATEGORIES.map(cat => ({
    ...cat,
    count: getCategoryCount(cat.slug)
  }))

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4">Web3 Directory</h1>
        <p className="text-xl text-center text-gray-400 mb-12">
          Explore {categoriesWithCount.reduce((sum, cat) => sum + cat.count, 0)} listings across 10 categories
        </p>
        <CategoryGrid categories={categoriesWithCount} />
      </div>
    </main>
  )
}
