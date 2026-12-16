import { ChevronDown } from 'lucide-react'
import { sortOptions } from '../../data/filterOptions'

function SortDropdown({ selectedSort, onSortChange }) {
  return (
    <div className="relative">
      <select
        value={selectedSort}
        onChange={(event) => onSortChange(event.target.value)}
        className="w-full appearance-none rounded-sm border border-[#d6d2c0] bg-white py-2.5 pl-4 pr-10 text-sm text-forest-950 outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 sm:w-56"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
      />
    </div>
  )
}

export default SortDropdown