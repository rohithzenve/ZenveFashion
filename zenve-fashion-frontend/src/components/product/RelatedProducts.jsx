import useProducts from '../../hooks/useProducts'
import SectionHeading from '../common/SectionHeading'
import ProductCard from './ProductCard'
import ProductCardSkeleton from './ProductCardSkeleton'

const relatedCount = 4

function RelatedProducts({ product }) {
  const { products, isLoading } = useProducts({
    page: 1,
    size: relatedCount + 1,
    category: 'all',
    audience: product.audience,
    sort: 'featured',
  })

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, relatedCount)

  if (!isLoading && relatedProducts.length === 0) {
    return null
  }

  return (
    <section className="mt-20">
      <SectionHeading
        title="You may also like"
        actionLabel="View all"
        actionTo={`/shop?audience=${product.audience}`}
      />

      <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: relatedCount }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : relatedProducts.map((item, index) => (
              <ProductCard key={item.id} product={item} index={index} />
            ))}
      </div>
    </section>
  )
}

export default RelatedProducts