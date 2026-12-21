function ReasonList({ options, value, onChange }) {
  return (
    <ul className="space-y-2">
      {options.map((option) => {
        const isSelected = value === option

        return (
          <li key={option}>
            <button
              type="button"
              onClick={() => onChange(option)}
              className={`flex w-full items-center gap-3 border px-3 py-2.5 text-left text-sm transition ${
                isSelected
                  ? 'border-forest-900 bg-ivory'
                  : 'border-line hover:border-forest-900'
              }`}
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  isSelected ? 'border-forest-900' : 'border-muted'
                }`}
              >
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-forest-900" />
                )}
              </span>
              {option}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default ReasonList