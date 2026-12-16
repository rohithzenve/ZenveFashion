import FilterChip from '../filters/FilterChip'

function OptionSelector({ label, options, selectedValue, onChange }) {
  if (options.length === 0) {
    return null
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-forest-900">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <FilterChip
            key={option.value}
            label={option.label}
            isActive={selectedValue === option.value}
            onClick={() => onChange(option.value)}
          />
        ))}
      </div>
    </div>
  )
}

export default OptionSelector