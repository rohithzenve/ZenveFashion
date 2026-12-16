import { categoryOptions } from '../../data/filterOptions'
import FilterChip from './FilterChip'

function CategoryTabs({ selectedCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categoryOptions.map((option) => (
        <FilterChip
          key={option.value}
          label={option.label}
          isActive={selectedCategory === option.value}
          onClick={() => onCategoryChange(option.value)}
        />
      ))}
    </div>
  )
}

export default CategoryTabs