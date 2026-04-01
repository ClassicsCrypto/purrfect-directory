import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import Link from 'next/link'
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
  const params: { category: string; slug: string }[] = []

  for (const category of CATEGORIES) {
    const seedPath = path.join(process.cwd(), `data/seed/${category}.json`)
    if (existsSync(seedPath)) {
      try {
        const listings = JSON.parse(readFileSync(seedPath, 'utf-8'))
        for (const listing of listings) {
          if (listing.slug) {
            params.push({ category, slug: listing.slug })
          }
        }
      } catch (e) {
        console.error(`Error reading ${category}:`, e)
      }
    }
  }

  return params
}

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const seedPath = path.join(process.cwd(), `data/seed/${category}.json`)

  if (!existsSync(seedPath)) {
    return { title: 'Not Found' }
  }

  try {
    const listings = JSON.parse(readFileSync(seedPath, 'utf-8'))
    const listing = listings.find((l: any) => l.slug === slug)

    if (!listing) {
      return { title: 'Not Found' }
    }

    return {
      title: `${listing.name} - ${category} | purrfect.directory`,
      description: listing.description || `Explore ${listing.name} on purrfect.directory`,
      openGraph: {
        title: listing.name,
        description: listing.description,
        url: `https://purrfect.directory/directory/${category}/${slug}`,
      },
    }
  } catch {
    return { title: 'Not Found' }
  }
}

export default async function ListingDetailPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params
  const seedPath = path.join(process.cwd(), `data/seed/${category}.json`)

  if (!existsSync(seedPath)) {
    notFound()
  }

  const listings = JSON.parse(readFileSync(seedPath, 'utf-8'))
  const listing = listings.find((l: any) => l.slug === slug)

  if (!listing) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: listing.name,
            url: listing.url,
            description: listing.description,
          }),
        }}
      />

      <div className="max-w-4xl mx-auto">
        <Breadcrumbs crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Directory', href: '/directory' },
          { label: CATEGORY_NAMES[category] || category, href: `/directory/${category}` },
          { label: listing.name }
        ]} />

        <h1 className="text-5xl font-bold mb-6">{listing.name}</h1>

        {listing.description && (
          <p className="text-xl text-gray-400 mb-8">{listing.description}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {listing.url && (
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="text-gray-400 text-sm mb-2">Website</div>
              <a href={listing.url} target="_blank" rel="noopener noreferrer" className="text-[#06b6d4] hover:underline">
                {listing.url}
              </a>
            </div>
          )}

          {listing.chains && listing.chains.length > 0 && (
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <div className="text-gray-400 text-sm mb-2">Supported Chains</div>
              <div className="flex flex-wrap gap-2">
                {listing.chains.map((chain: string) => (
                  <span key={chain} className="px-3 py-1 bg-[#06b6d4]/20 text-[#06b6d4] rounded-full text-sm">
                    {chain}
                  </span>
                ))}
              </div>
            </div>
          )}

          {listing.tags && listing.tags.length > 0 && (
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 md:col-span-2">
              <div className="text-gray-400 text-sm mb-2">Tags</div>
              <div className="flex flex-wrap gap-2">
                {listing.tags.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {listing.url && (
          <a
            href={listing.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-[#7c3aed] hover:bg-[#7c3aed]/80 rounded-lg font-semibold transition-colors"
          >
            Visit {listing.name} →
          </a>
        )}
      </div>
    </main>
  )
}
