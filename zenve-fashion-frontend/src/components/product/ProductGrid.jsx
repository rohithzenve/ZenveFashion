import ProductCard from './ProductCard'
import ProductCardSkeleton from './ProductCardSkeleton'

const skeletonCount = 8
const gridClasses =
  'grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 xl:grid-cols-4'

function ProductGrid({ products, isLoading, errorMessage }) {
  if (errorMessage) {
    return (
      <p className="border border-red-300 bg-red-50 p-6 text-center text-red-700">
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
      <div className="animate-fade-in border border-line bg-ivory p-12 text-center">
        <h3 className="font-display text-3xl font-medium text-forest-900">
          No styles found
        </h3>
        <p className="mt-2 text-sm text-muted">
          Try another filter to see more pieces.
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