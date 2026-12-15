import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useProducts from '../hooks/useProducts'
import FeaturedCarousel from '../components/product/FeaturedCarousel'
import FilterBar from '../components/filters/FilterBar'
import ProductGrid from '../components/product/ProductGrid'
import Pagination from '../components/common/Pagination'

const pageSize = 20

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('featured')

  const audience = searchParams.get('audience') || 'all'

  const { products, totalPages, totalItems, isLoading, errorMessage } =
    useProducts({ page, size: pageSize, category, audience, sort })

  const handleAudienceChange = (value) => {
    if (value === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ audience: value })
    }
    setPage(1)
  }

  const handleCategoryChange = (value) => {
    setCategory(value)
    setPage(1)
  }

  const handleSortChange = (value) => {
    setSort(value)
    setPage(1)
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <FeaturedCarousel />

      <header className="mb-6 animate-fade-in">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
          Showroom catalogue
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-white">
          All Designs
        </h1>
        <p className="mt-1 text-sm text-white/70">
          {totalItems} pieces available
        </p>
      </header>

      <FilterBar
        selectedAudience={audience}
        selectedCategory={category}
        selectedSort={sort}
        onAudienceChange={handleAudienceChange}
        onCategoryChange={handleCategoryChange}
        onSortChange={handleSortChange}
      />

      <section className="mt-6">
        <ProductGrid
          products={products}
          isLoading={isLoading}
          errorMessage={errorMessage}
        />
      </section>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </main>
  )
}

export default ShopPage