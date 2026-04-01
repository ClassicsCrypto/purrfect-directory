import Link from 'next/link'

interface Category {
  name: string
  slug: string
  icon: string
  description?: string
  count: number
}

interface Props {
  categories: Category[]
}

export default function CategoryGrid({ categories }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {categories.map((category, i) => (
        <Link
          key={category.slug}
          href={`/directory/${category.slug}`}
          className="group p-6 bg-gray-900 hover:bg-purple-900/20 rounded-xl border border-gray-800 hover:border-purple-500 transition-all transform hover:scale-105"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <div className="text-4xl mb-3">{category.icon}</div>
          <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
          {category.description && (
            <p className="text-gray-400 text-sm mb-2">{category.description}</p>
          )}
          <p className="text-cyan-400 text-sm">{category.count} listings</p>
        </Link>
      ))}
    </div>
  )
}
