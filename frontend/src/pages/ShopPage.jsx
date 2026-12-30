// import { useState } from 'react'
// import { useSearchParams } from 'react-router-dom'
// import { SlidersHorizontal, X } from 'lucide-react'
// import useProducts from '../hooks/useProducts'
// import useFilterOptions from '../hooks/useFilterOptions'
// import { applyChanges, countActive, FILTER_KEYS, readFilters } from '../utils/shopQuery'
// import { getAudienceChips, getShopHeading } from '../utils/shopFilterUtils'
// import FeaturedCarousel from '../components/product/FeaturedCarousel'
// import AudienceTabs from '../components/filters/AudienceTabs'
// import SortDropdown from '../components/filters/SortDropdown'
// import FilterSidebar from '../components/filters/FilterSidebar'
// import ActiveFilters from '../components/filters/ActiveFilters'
// import ProductGrid from '../components/product/ProductGrid'
// import Pagination from '../components/common/Pagination'

// function ShopPage() {
//   const [searchParams, setSearchParams] = useSearchParams()
//   const [drawerOpen, setDrawerOpen] = useState(false)

//   const filters = readFilters(searchParams)
//   const activeCount = countActive(filters)
//   const options = useFilterOptions(filters)
//   const { products, totalPages, totalItems, isLoading, errorMessage } = useProducts(filters)

//   const { heading, description } = getShopHeading(filters)
//   const showCarousel = filters.audience === 'all' && activeCount === 0

//   const update = (changes) => setSearchParams((prev) => applyChanges(prev, changes))
//   const clearAll = () => update(Object.fromEntries(FILTER_KEYS.map((k) => [k, ''])))
//   const changeAudience = (chip) => setSearchParams(chip.params)
//   const changePage = (page) => {
//     update({ page })
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   const sidebar = (
//     <FilterSidebar filters={filters} options={options} onChange={update} onClear={clearAll} activeCount={activeCount} />
//   )

//   return (
//     <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-10 md:px-14 md:pt-14">
//       {showCarousel && <FeaturedCarousel />}

//       <header className={`mb-6 animate-fade-in ${showCarousel ? 'mt-8' : ''}`}>
//         <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">{heading}</h1>
//         <p className="mt-1.5 text-muted">{description}</p>
//       </header>

//       <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//         <div>
//           <p className="mb-2 text-xs text-muted">Shop for</p>
//           <AudienceTabs options={getAudienceChips(filters)} selectedFilters={filters} onSelect={changeAudience} />
//         </div>
//         <div>
//           <p className="mb-2 text-xs text-muted">Sort by</p>
//           <SortDropdown selectedSort={filters.sort} onSortChange={(sort) => update({ sort })} />
//         </div>
//       </div>

//       <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
//         <aside className="hidden lg:block">
//           <div className="sticky top-32">{sidebar}</div>
//         </aside>

//         <section>
//           <div className="flex items-center justify-between">
//             <p className="text-muted">{isLoading ? 'Loading styles' : `${totalItems} styles`}</p>
//             <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex items-center gap-2 rounded-sm border border-forest-900 px-4 py-2 text-sm lg:hidden">
//               <SlidersHorizontal size={16} /> Filters{activeCount > 0 && ` (${activeCount})`}
//             </button>
//           </div>
//           <ActiveFilters filters={filters} onChange={update} onClear={clearAll} />
//           <div className="mt-6">
//             <ProductGrid products={products} isLoading={isLoading} errorMessage={errorMessage} />
//           </div>
//           <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={changePage} />
//         </section>
//       </div>

//       {drawerOpen && (
//         <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
//           <button type="button" aria-label="Close filters" className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
//           <div className="h-full w-[88%] max-w-sm overflow-y-auto bg-white p-4 animate-slide-in">
//             <button type="button" aria-label="Close" onClick={() => setDrawerOpen(false)} className="mb-3 ml-auto block"><X size={22} /></button>
//             {sidebar}
//             <button type="button" onClick={() => setDrawerOpen(false)} className="mt-4 w-full rounded-sm bg-gold-400 py-3 font-semibold text-forest-950">
//               Show {totalItems} styles
//             </button>
//           </div>
//         </div>
//       )}
//     </main>
//   )
// }

// export default ShopPage
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, SlidersHorizontal, X } from 'lucide-react'
import useProducts from '../hooks/useProducts'
import useFilterOptions from '../hooks/useFilterOptions'
import { applyChanges, countActive, FILTER_KEYS, readFilters } from '../utils/shopQuery'
import { getAudienceChips, getShopHeading } from '../utils/shopFilterUtils'
import FeaturedCarousel from '../components/product/FeaturedCarousel'
import AudienceTabs from '../components/filters/AudienceTabs'
import SortDropdown from '../components/filters/SortDropdown'
import FilterSidebar from '../components/filters/FilterSidebar'
import ActiveFilters from '../components/filters/ActiveFilters'
import ProductGrid from '../components/product/ProductGrid'
import Pagination from '../components/common/Pagination'

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const filters = readFilters(searchParams)
  const activeCount = countActive(filters)
  const options = useFilterOptions(filters)
  const { products, totalPages, totalItems, isLoading, errorMessage } = useProducts(filters)

  const { heading, description } = getShopHeading(filters)
  const showCarousel = filters.audience === 'all' && activeCount === 0

  const update = (changes) => setSearchParams((prev) => applyChanges(prev, changes))
  const clearAll = () => update(Object.fromEntries(FILTER_KEYS.map((k) => [k, ''])))
  const changeAudience = (chip) => setSearchParams(chip.params)
  const changePage = (page) => {
    update({ page })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const sidebar = (
    <FilterSidebar filters={filters} options={options} onChange={update} onClear={clearAll} activeCount={activeCount} />
  )

  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-10 md:px-14 md:pt-14">
      {showCarousel && <FeaturedCarousel />}

      <header className={`mb-6 animate-fade-in ${showCarousel ? 'mt-8' : ''}`}>
        {filters.audience !== 'all' && (
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-forest-900"
          >
            <ArrowLeft size={15} />
            <span>All designs</span>
          </button>
        )}
        <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">{heading}</h1>
        <p className="mt-1.5 text-muted">{description}</p>
      </header>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-xs text-muted">Shop for</p>
          <AudienceTabs options={getAudienceChips(filters)} selectedFilters={filters} onSelect={changeAudience} />
        </div>
        <div>
          <p className="mb-2 text-xs text-muted">Sort by</p>
          <SortDropdown selectedSort={filters.sort} onSortChange={(sort) => update({ sort })} />
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-32">{sidebar}</div>
        </aside>

        <section>
          <div className="flex items-center justify-between">
            <p className="text-muted">{isLoading ? 'Loading styles' : `${totalItems} styles`}</p>
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex items-center gap-2 rounded-sm border border-forest-900 px-4 py-2 text-sm lg:hidden">
              <SlidersHorizontal size={16} /> Filters{activeCount > 0 && ` (${activeCount})`}
            </button>
          </div>
          <ActiveFilters filters={filters} onChange={update} onClear={clearAll} />
          <div className="mt-6">
            <ProductGrid products={products} isLoading={isLoading} errorMessage={errorMessage} />
          </div>
          <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={changePage} />
        </section>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" aria-label="Close filters" className="flex-1 bg-black/40" onClick={() => setDrawerOpen(false)} />
          <div className="h-full w-[88%] max-w-sm overflow-y-auto bg-white p-4 animate-slide-in">
            <button type="button" aria-label="Close" onClick={() => setDrawerOpen(false)} className="mb-3 ml-auto block"><X size={22} /></button>
            {sidebar}
            <button type="button" onClick={() => setDrawerOpen(false)} className="mt-4 w-full rounded-sm bg-gold-400 py-3 font-semibold text-forest-950">
              Show {totalItems} styles
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default ShopPage