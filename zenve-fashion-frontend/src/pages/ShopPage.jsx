import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useProducts from '../hooks/useProducts'
import { getAudienceChips, getShopHeading } from '../utils/shopFilterUtils'
import FeaturedCarousel from '../components/product/FeaturedCarousel'
import FilterBar from '../components/filters/FilterBar'
import ProductGrid from '../components/product/ProductGrid'
import Pagination from '../components/common/Pagination'

const pageSize = 20

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')

  const audience = searchParams.get('audience') || 'all'
  const twinFor = searchParams.get('twinFor') || 'all'
  const petType = searchParams.get('petType') || 'all'
  const selectedFilters = { audience, twinFor, petType }

  const filterKey = `${searchParams.toString()}|${category}|${sort}`
  const [pageState, setPageState] = useState({ filterKey, page: 1 })
  const page = pageState.filterKey === filterKey ? pageState.page : 1

  const showCarousel = audience === 'all'
  const audienceChips = getAudienceChips(selectedFilters)
  const { heading, description } = getShopHeading(selectedFilters)

  const { products, totalPages, totalItems, isLoading, errorMessage } =
    useProducts({
      page,
      size: pageSize,
      category,
      audience,
      sort,
      twinFor,
      petType,
    })

  const handleAudienceSelect = (chip) => {
    setSearchParams(chip.params)
  }

  const handlePageChange = (newPage) => {
    setPageState({ filterKey, page: newPage })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="mx-auto max-w-[1280px]  px-4 pb-24 pt-10 md:px-14 md:pt-14">
      {showCarousel && <FeaturedCarousel />}

      <header className={`mb-8 animate-fade-in ${showCarousel ? 'mt-8' : ''}`}>
        <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">
          {heading}
        </h1>
        <p className="mt-1.5 text-muted">{description}</p>
      </header>

      <FilterBar
        audienceChips={audienceChips}
        selectedFilters={selectedFilters}
        selectedCategory={category}
        selectedSort={sort}
        onAudienceSelect={handleAudienceSelect}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />

      <p className="mb-6 mt-8 text-muted">{totalItems} styles</p>

      <ProductGrid
        products={products}
        isLoading={isLoading}
        errorMessage={errorMessage}
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </main>
  )
}

export default ShopPage