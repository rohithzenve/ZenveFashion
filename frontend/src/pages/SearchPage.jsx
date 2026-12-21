import { useSearchParams } from 'react-router-dom'
import useSearchProducts from '../hooks/useSearchProducts'
import useFilterOptions from '../hooks/useFilterOptions'
import { applyChanges, countActive, FILTER_KEYS, readFilters } from '../utils/shopQuery'
import FilterSidebar from '../components/filters/FilterSidebar'
import ActiveFilters from '../components/filters/ActiveFilters'
import SortDropdown from '../components/filters/SortDropdown'
import ProductGrid from '../components/product/ProductGrid'
import Pagination from '../components/common/Pagination'

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const keyword = (searchParams.get('q') || '').trim()
  const filters = readFilters(searchParams)
  const options = useFilterOptions({ audience: 'all', twinFor: 'all', petType: 'all' })
  const { products, totalPages, totalItems, isLoading, errorMessage } = useSearchProducts(keyword, filters)
  const activeCount = countActive(filters)

  const update = (changes) => setSearchParams((prev) => applyChanges(prev, changes))
  const clearAll = () => update(Object.fromEntries(FILTER_KEYS.map((k) => [k, ''])))

  if (!keyword) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-24 text-center md:px-14">
        <h1 className="font-display text-5xl font-medium text-forest-900">Search</h1>
        <p className="mt-3 text-muted">Type something in the search bar to find products.</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-10 md:px-14 md:pt-14">
      <h1 className="font-display text-4xl font-medium text-forest-900 md:text-[48px]">
        {isLoading ? 'Searching' : `${totalItems} results`} for “{keyword}”
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <FilterSidebar filters={filters} options={options} onChange={update} onClear={clearAll} activeCount={activeCount} />
          </div>
        </aside>

        <section>
          <div className="flex justify-end">
            <SortDropdown selectedSort={filters.sort} onSortChange={(sort) => update({ sort })} />
          </div>
          <ActiveFilters filters={filters} onChange={update} onClear={clearAll} />
          <div className="mt-6">
            <ProductGrid products={products} isLoading={isLoading} errorMessage={errorMessage} />
          </div>
          <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={(page) => { update({ page }); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
        </section>
      </div>
    </main>
  )
}

export default SearchPage
