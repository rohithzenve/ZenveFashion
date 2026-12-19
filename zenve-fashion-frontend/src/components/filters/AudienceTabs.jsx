import { getCategoryImage } from '../../data/categoryImages'
import { isChipActive } from '../../utils/shopFilterUtils'
import FallbackImage from '../common/FallbackImage'

function AudienceTabs({ options, selectedFilters, onSelect }) {
  return (
    <div className="flex flex-wrap gap-x-3 border-b border-line">
      {options.map((option) => {
        const image = getCategoryImage(option.id)
        const isActive = isChipActive(option, selectedFilters)

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option)}
            className="group relative flex min-w-[88px] flex-col items-center gap-2 px-2 pb-3 pt-2"
          >
            <span
              className={`block h-16 w-16 overflow-hidden rounded-2xl bg-[#dcebe1] transition duration-300 ${
                isActive
                  ? 'ring-2 ring-forest-900 ring-offset-2'
                  : 'group-hover:-translate-y-0.5 group-hover:shadow-md'
              }`}
            >
              <FallbackImage
                src={image.src}
                fallbackSrc={image.fallbackSrc}
                alt={option.label}
                className="h-full w-full object-cover"
              />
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