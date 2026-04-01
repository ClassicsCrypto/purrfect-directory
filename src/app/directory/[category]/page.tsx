import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import ListingCard from '@/components/directory/ListingCard'
import Breadcrumbs from '@/components/ui/Breadcrumbs'

const CATEGORIES = ['exchanges', 'nft-ips', 'games', 'metaverses', 'analytics', 'events', 'developer-resources', 'gambling', 'wallets', 'bridges']

const CATEGORY_NAMES: Record<string, string> = {
  'exchanges': 'Exchanges',
  'nft-ips': 'NFT IPs',
  'games': 'Games',
  'metaverses': 'Metaverses',
  'analytics': 'Analytics',
  'events': 'Events',
  'developer-resources': 'Dev Resources',
  'gambling': 'Gambling',
  'wallets': 'Wallets',
  'bridges': 'Bridges',
}

export async function generateStaticParams() {
  return CATEGORIES.map(category => ({ category }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const categoryName = CATEGORY_NAMES[category] || category
  return {
    title: `${categoryName} - Web3 Directory | purrfect.directory`,
    description: `Browse all ${categoryName.toLowerCase()} in Web3. Compare features, chains, and find the best platforms.`,
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params

  if (!CATEGORIES.includes(category)) {
    notFound()
  }

  const seedPath = path.join(process.cwd(), `data/seed/${category}.json`)

  if (!existsSync(seedPath)) {
    return (
      <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">{CATEGORY_NAMES[category]}</h1>
          <p className="text-gray-400">No listings yet. Check back soon!</p>
        </div>
      </main>
    )
  }

  const listings = JSON.parse(readFileSync(seedPath, 'utf-8'))

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Directory', href: '/directory' },
          { label: CATEGORY_NAMES[category] }
        ]} />
        <h1 className="text-5xl font-bold mb-4">{CATEGORY_NAMES[category]}</h1>
        <p className="text-xl text-gray-400 mb-12">{listings.length} listings</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing: any) => (
            <ListingCard key={listing.slug} entry={listing} category={category} />
          ))}
        </div>
      </div>
    </main>
  )
}
