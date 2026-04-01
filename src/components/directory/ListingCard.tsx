import Link from 'next/link'

interface Listing {
  name: string
  slug: string
  description?: string
  url?: string
  chains?: string[]
  tags?: string[]
  category?: string
}

interface Props {
  entry: Listing
  category: string
}

export default function ListingCard({ entry, category }: Props) {
  return (
    <Link
      href={`/directory/${category}/${entry.slug}`}
      className="block bg-gray-900 hover:bg-gray-800 rounded-lg p-6 border border-gray-800 hover:border-purple-500/50 transition-all"
    >
      <h3 className="text-xl font-bold mb-2 text-purple-400">{entry.name}</h3>
      {entry.description && (
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{entry.description}</p>
      )}
      <div className="flex flex-wrap gap-2 mb-3">
        {entry.chains?.slice(0, 3).map((chain) => (
          <span key={chain} className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded text-xs">
            {chain}
          </span>
        ))}
      </div>
      {entry.tags && entry.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entry.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-1 bg-gray-800 text-gray-400 rounded text-xs">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
