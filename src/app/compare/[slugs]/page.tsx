import { readFileSync, existsSync } from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'

const CATEGORIES = ['exchanges', 'nft-ips', 'games', 'metaverses', 'analytics', 'events', 'developer-resources', 'gambling', 'wallets', 'bridges']

function findListing(slug: string) {
  for (const category of CATEGORIES) {
    const seedPath = path.join(process.cwd(), `data/seed/${category}.json`)
    if (existsSync(seedPath)) {
      try {
        const listings = JSON.parse(readFileSync(seedPath, 'utf-8'))
        const found = listings.find((l: any) => l.slug === slug)
        if (found) return { listing: found, category }
      } catch {}
    }
  }
  return null
}

export async function generateMetadata({ params }: { params: Promise<{ slugs: string }> }) {
  const { slugs: slugsParam } = await params
  const slugs = slugsParam.split('-vs-')
  if (slugs.length !== 2) {
    return { title: 'Invalid Comparison | purrfect.directory' }
  }

  const first = findListing(slugs[0])
  const second = findListing(slugs[1])

  if (!first || !second) {
    return { title: 'Comparison Not Found | purrfect.directory' }
  }

  return {
    title: `${first.listing.name} vs ${second.listing.name} | purrfect.directory`,
    description: `Compare ${first.listing.name} and ${second.listing.name} side by side. Features, chains, and more.`,
  }
}

export default async function ComparePage({ params }: { params: Promise<{ slugs: string }> }) {
  const { slugs: slugsParam } = await params
  const slugs = slugsParam.split('-vs-')

  if (slugs.length !== 2) {
    notFound()
  }

  const first = findListing(slugs[0])
  const second = findListing(slugs[1])

  if (!first || !second) {
    notFound()
  }

  const compareFields = [
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'url', label: 'Website' },
    { key: 'chains', label: 'Supported Chains' },
    { key: 'tags', label: 'Tags' },
  ]

  return (
    <main className="min-h-screen bg-[#0a0a1a] text-[#f8fafc] py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-12 text-center">
          {first.listing.name} <span className="text-[#7c3aed]">vs</span> {second.listing.name}
        </h1>

        <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="px-6 py-4 text-left bg-gray-800">Feature</th>
                <th className="px-6 py-4 text-left">{first.listing.name}</th>
                <th className="px-6 py-4 text-left">{second.listing.name}</th>
              </tr>
            </thead>
            <tbody>
              {compareFields.map((field) => {
                const val1 = first.listing[field.key]
                const val2 = second.listing[field.key]

                return (
                  <tr key={field.key} className="border-b border-gray-800">
                    <td className="px-6 py-4 font-semibold text-gray-400">{field.label}</td>
                    <td className="px-6 py-4">
                      {Array.isArray(val1) ? (
                        <div className="flex flex-wrap gap-2">
                          {val1.map((item: string) => (
                            <span key={item} className="px-2 py-1 bg-[#06b6d4]/20 text-[#06b6d4] rounded text-sm">
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : field.key === 'url' && val1 ? (
                        <a href={val1} target="_blank" rel="noopener noreferrer" className="text-[#06b6d4] hover:underline">
                          {val1}
                        </a>
                      ) : (
                        val1 || '-'
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {Array.isArray(val2) ? (
                        <div className="flex flex-wrap gap-2">
                          {val2.map((item: string) => (
                            <span key={item} className="px-2 py-1 bg-[#06b6d4]/20 text-[#06b6d4] rounded text-sm">
                              {item}
                            </span>
                          ))}
                        </div>
                      ) : field.key === 'url' && val2 ? (
                        <a href={val2} target="_blank" rel="noopener noreferrer" className="text-[#06b6d4] hover:underline">
                          {val2}
                        </a>
                      ) : (
                        val2 || '-'
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
