import AudienceTabs from './AudienceTabs'
import CategoryTabs from './CategoryTabs'
import SortDropdown from './SortDropdown'

function FilterBar({
  selectedAudience,
  selectedCategory,
  selectedSort,
  onAudienceChange,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <div className="space-y-5">
      <AudienceTabs
        selectedAudience={selectedAudience}
        onAudienceChange={onAudienceChange}
      />

      <div className="flex flex-col gap-4 border-y border-white/10 py-4 lg:flex-row lg:items-start lg:justify-between">
        <CategoryTabs
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
        />
        <SortDropdown
          selectedSort={selectedSort}
          onSortChange={onSortChange}
        />
      </div>
    </div>
  )
}

export default FilterBar