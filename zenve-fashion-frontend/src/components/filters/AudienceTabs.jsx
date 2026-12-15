import { audienceOptions } from '../../data/filterOptions'

const options = [{ value: 'all', label: 'All' }, ...audienceOptions]

function AudienceTabs({ selectedAudience, onAudienceChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => {
        const isActive = selectedAudience === option.value

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onAudienceChange(option.value)}
            className={`rounded-lg border px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] transition duration-300 active:scale-95 ${
              isActive
                ? 'border-gold-400 bg-gold-400 text-forest-950'
                : 'border-white/20 text-white/80 hover:border-gold-400 hover:text-gold-300'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default AudienceTabs