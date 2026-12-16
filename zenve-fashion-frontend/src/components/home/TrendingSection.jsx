import useProducts from '../../hooks/useProducts'
import ProductCard from '../product/ProductCard'
import ProductCardSkeleton from '../product/ProductCardSkeleton'
import SectionHeading from '../common/SectionHeading'

const trendingCount = 4

function TrendingSection() {
  const { products, isLoading } = useProducts({
    page: 1,
    size: trendingCount,
    category: 'all',
    audience: 'all',
    sort: 'featured',
  })

  return (
    <section className="bg-ivory py-20 md:py-[88px]">
      <div className="mx-auto max-w-[1280px] px-4 md:px-14">
        <SectionHeading
          title="Trending this season"
          actionLabel="View all"
          actionTo="/shop"
        />

        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: trendingCount }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))
            : products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index}
                />
              ))}
        </div>
      </div>
    </section>
  )
}

export default TrendingSection