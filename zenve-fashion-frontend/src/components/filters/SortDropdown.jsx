import { ChevronDown } from 'lucide-react'
import { sortOptions } from '../../data/filterOptions'

function SortDropdown({ selectedSort, onSortChange }) {
  return (
    <div className="relative">
      <select
        value={selectedSort}
        onChange={(event) => onSortChange(event.target.value)}
        className="w-full appearance-none rounded-lg border border-white/20 bg-forest-900 py-2.5 pl-4 pr-10 text-sm text-white outline-none transition focus:border-gold-400 sm:w-52"
      >
        {sortOptions.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-forest-900 text-white"
          >
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
      />
    </div>
  )
}

export default SortDropdown