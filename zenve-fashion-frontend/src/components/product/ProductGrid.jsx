import ProductCard from './ProductCard'
import ProductCardSkeleton from './ProductCardSkeleton'

const skeletonCount = 10
const gridClasses =
  'grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5'

function ProductGrid({ products, isLoading, errorMessage }) {
  if (errorMessage) {
    return (
      <p className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-600">
        {errorMessage}
      </p>
    )
  }

  if (isLoading) {
    return (
      <div className={gridClasses}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="animate-fade-in rounded-xl border border-slate-200 bg-white p-12 text-center">
        <h3 className="font-display text-xl font-semibold text-slate-900">
          No designs found
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Try changing the filters to see more pieces.
        </p>
      </div>
    )
  }

  return (
    <div className={gridClasses}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  )
}

export default ProductGrid