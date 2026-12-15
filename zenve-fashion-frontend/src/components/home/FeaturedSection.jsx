import useProducts from '../../hooks/useProducts'
import ProductCard from '../product/ProductCard'
import ProductCardSkeleton from '../product/ProductCardSkeleton'
import SectionHeading from '../common/SectionHeading'

const featuredCount = 8

function FeaturedSection() {
  const { products, isLoading } = useProducts({
    page: 1,
    size: featuredCount,
    category: 'all',
    audience: 'all',
    sort: 'featured',
  })

  return (
    <section className="mt-16">
      <SectionHeading
        eyebrow="Atelier picks"
        title="Featured designs"
        actionLabel="View all"
        actionTo="/shop"
      />

      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: featuredCount }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
      </div>
    </section>
  )
}

export default FeaturedSection