import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star } from 'lucide-react'
import useProductDetail from '../hooks/useProductDetail'
import { fetchProductReviews, sortAndFilterReviews } from '../api/reviewApi'
import { formatPrice, getFinalPrice } from '../utils/priceUtils'
import { outlineDarkButton } from '../utils/uiStyles'
import FilterChip from '../components/filters/FilterChip'

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'recent', label: 'Recent' },
  { value: 'highest', label: 'Highest rated' },
  { value: 'lowest', label: 'Lowest rated' },
]

const starFilters = [
  { value: 'all', label: 'All stars' },
  { value: '5', label: '5 ★' },
  { value: '4', label: '4 ★' },
  { value: '3', label: '3 ★' },
  { value: '2', label: '2 ★' },
  { value: '1', label: '1 ★' },
]

function ProductReviewsContent({ product }) {
  const [sort, setSort] = useState('newest')
  const [starFilter, setStarFilter] = useState('all')

  const { reviews, summary } = fetchProductReviews(product)
  const visibleReviews = sortAndFilterReviews(reviews, {
    sort,
    star: starFilter,
  })

  return (
    <>
      <Link
        to={`/product/${product.id}`}
        className="inline-flex items-center gap-2 text-sm text-forest-900 hover:underline"
      >
        <ArrowLeft size={16} />
        Back to product
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-line pb-6">
        <img
          src={product.image}
          alt={product.name}
          className="h-20 w-16 rounded-sm object-cover"
        />
        <div>
          <p className="text-xs uppercase tracking-wider text-muted">
            {product.brand}
          </p>
          <h1 className="font-display text-3xl font-medium text-forest-900">
            {product.name}
          </h1>
          <p className="text-sm font-semibold text-forest-900">
            {formatPrice(getFinalPrice(product))}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr]">
        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-sm border border-line bg-ivory/60 p-5">
            <div className="flex items-center gap-2">
              <span className="font-display text-5xl font-semibold text-forest-900">
                {summary.averageRating}
              </span>
              <Star size={24} className="fill-emerald-700 text-emerald-700" />
            </div>
            <p className="mt-1 text-sm text-muted">
              Based on {summary.totalReviews} customer reviews
            </p>

            <div className="mt-5 space-y-2">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = summary.counts[star] || 0
                const percent =
                  summary.totalReviews > 0
                    ? Math.round((count / summary.totalReviews) * 100)
                    : 0

                return (
                  <div key={star} className="flex items-center gap-2 text-xs">
                    <span className="w-8 text-forest-900">{star} ★</span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full bg-emerald-700"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-6 text-right text-muted">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </aside>

        <div>
          <div className="space-y-4 border-b border-line pb-5">
            <div>
              <p className="mb-2 text-xs text-muted">Sort reviews by</p>
              <div className="flex flex-wrap gap-2">
                {sortOptions.map((option) => (
                  <FilterChip
                    key={option.value}
                    label={option.label}
                    isActive={sort === option.value}
                    onClick={() => setSort(option.value)}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs text-muted">Filter by rating</p>
              <div className="flex flex-wrap gap-2">
                {starFilters.map((option) => (
                  <FilterChip
                    key={option.value}
                    label={option.label}
                    isActive={starFilter === option.value}
                    onClick={() => setStarFilter(option.value)}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm text-muted">
            Showing {visibleReviews.length} of {summary.totalReviews} reviews
          </p>

          {visibleReviews.length === 0 ? (
            <div className="mt-6 border border-line bg-ivory p-8 text-center">
              <p className="font-display text-2xl text-forest-900">
                No reviews for this rating
              </p>
              <button
                type="button"
                onClick={() => setStarFilter('all')}
                className={`${outlineDarkButton} mt-4`}
              >
                Show all stars
              </button>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-line">
              {visibleReviews.map((review) => (
                <article key={review.id} className="py-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white">
                      {review.rating}
                      <Star size={11} className="fill-white" />
                    </span>
                    <h3 className="text-base font-semibold text-forest-900">
                      {review.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {review.comment}
                  </p>
                  <p className="mt-2.5 text-xs text-muted">
                    {review.reviewerName} · {review.city} · {review.tag} ·{' '}
                    {review.createdAt}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

function ProductReviewsPage() {
  const { productId } = useParams()
  const { product, isLoading, errorMessage } = useProductDetail(productId)

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-8 md:px-14 md:py-12">
      {isLoading && <div className="h-64 animate-pulse bg-ivory" />}

      {!isLoading && (errorMessage || !product) && (
        <div className="py-20 text-center">
          <h1 className="font-display text-3xl text-forest-900">
            Reviews unavailable
          </h1>
          <Link to="/shop" className={`${outlineDarkButton} mt-6 inline-block`}>
            Back to shop
          </Link>
        </div>
      )}

      {!isLoading && product && (
        <ProductReviewsContent key={product.id} product={product} />
      )}
    </main>
  )
}

export default ProductReviewsPage