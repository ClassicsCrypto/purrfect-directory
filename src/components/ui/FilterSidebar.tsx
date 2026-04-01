'use client'

interface Filter {
  id: string
  label: string
  value: string
}

interface Props {
  filters: Filter[]
  activeFilters: string[]
  onChange: (filterId: string) => void
}

export default function FilterSidebar({ filters, activeFilters, onChange }: Props) {
  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h3 className="text-lg font-bold mb-4">Filters</h3>
      <div className="space-y-3">
        {filters.map((filter) => (
          <label key={filter.id} className="flex items-center gap-3 cursor-pointer hover:text-purple-400">
            <input
              type="checkbox"
              checked={activeFilters.includes(filter.id)}
              onChange={() => onChange(filter.id)}
              className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-purple-500 focus:ring-purple-500"
            />
            <span>{filter.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
