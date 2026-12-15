import { categoryOptions } from '../../data/filterOptions'

function CategoryTabs({ selectedCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-x-2 gap-y-2">
      {categoryOptions.map((option) => {
        const isActive = selectedCategory === option.value

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onCategoryChange(option.value)}
            className={`rounded-md px-4 py-1.5 text-sm transition duration-300 active:scale-95 ${
              isActive
                ? 'bg-forest-700 font-medium text-gold-300 ring-1 ring-gold-400/60'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryTabs