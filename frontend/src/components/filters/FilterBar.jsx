import AudienceTabs from './AudienceTabs'
import CategoryTabs from './CategoryTabs'
import SortDropdown from './SortDropdown'

function FilterBar({
  audienceChips,
  selectedFilters,
  selectedCategory,
  selectedSort,
  onAudienceSelect,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-xs text-muted">Shop for</p>
          <AudienceTabs
            options={audienceChips}
            selectedFilters={selectedFilters}
            onSelect={onAudienceSelect}
          />
        </div>

        <div>
          <p className="mb-2 text-xs text-muted">Sort by</p>
          <SortDropdown
            selectedSort={selectedSort}
            onSortChange={onSortChange}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs text-muted">Category</p>
        <CategoryTabs
          selectedCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
        />
      </div>
    </div>
  )
}

export default FilterBar