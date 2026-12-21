import { X } from 'lucide-react'

function ActiveFilters({ filters, onChange, onClear }) {
  const chips = []
  for (const key of ['category', 'brands', 'sizes', 'colours']) {
    filters[key].forEach((v) => chips.push({ id: key + v, label: v, remove: () => onChange({ [key]: filters[key].filter((x) => x !== v) }) }))
  }
  if (filters.season) chips.push({ id: 'season', label: filters.season, remove: () => onChange({ season: '' }) })
  if (filters.petGender) chips.push({ id: 'pg', label: filters.petGender === 'M' ? 'Male' : 'Female', remove: () => onChange({ petGender: '' }) })
  if (filters.minRating) chips.push({ id: 'rt', label: `${filters.minRating}★ & above`, remove: () => onChange({ minRating: '' }) })
  if (filters.minPrice || filters.maxPrice) {
    chips.push({ id: 'pr', label: `₹${filters.minPrice || 0} to ${filters.maxPrice ? '₹' + filters.maxPrice : 'any'}`, remove: () => onChange({ minPrice: '', maxPrice: '' }) })
  }
  if (!chips.length) return null

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <button key={c.id} type="button" onClick={c.remove} className="inline-flex items-center gap-1.5 rounded-full border border-forest-900 px-3 py-1 text-sm">
          {c.label} <X size={14} aria-label="Remove filter" />
        </button>
      ))}
      <button type="button" onClick={onClear} className="text-sm text-muted underline">Clear all</button>
    </div>
  )
}

export default ActiveFilters
