import { isChipActive } from '../../utils/shopFilterUtils'

function AudienceTabs({ options, selectedFilters, onSelect }) {
  return (
    <div className="flex flex-wrap gap-x-2 border-b border-line">
      {options.map((option) => {
        const Icon = option.icon
        const isActive = isChipActive(option, selectedFilters)

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option)}
            className="group relative flex min-w-[88px] flex-col items-center gap-2 px-3 pb-3 pt-2"
          >
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-2xl transition duration-300 ${
                isActive
                  ? 'bg-[#dcebe1] text-forest-900'
                  : 'bg-ivory text-forest-800 group-hover:bg-[#e8f1ec]'
              }`}
            >
              <Icon size={26} />
            </span>
            <span
              className={`text-sm transition ${
                isActive
                  ? 'font-semibold text-forest-900'
                  : 'text-muted group-hover:text-forest-900'
              }`}
            >
              {option.label}
            </span>
            {isActive && (
              <span className="absolute inset-x-2 -bottom-px h-[3px] rounded-full bg-forest-900" />
            )}
          </button>
        )
      })}
    </div>
  )
}

export default AudienceTabs