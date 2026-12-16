import { isChipActive } from '../../utils/shopFilterUtils'
import FilterChip from './FilterChip'

function AudienceTabs({ options, selectedFilters, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <FilterChip
          key={option.id}
          label={option.label}
          isActive={isChipActive(option, selectedFilters)}
          onClick={() => onSelect(option)}
        />
      ))}
    </div>
  )
}

export default AudienceTabs