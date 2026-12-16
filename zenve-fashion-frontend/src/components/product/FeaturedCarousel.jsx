import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Star } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import useProducts from '../../hooks/useProducts'
import { formatPrice, getFinalPrice } from '../../utils/priceUtils'
import { primaryButton } from '../../utils/uiStyles'

const slideDelay = 3500

function CarouselCard({ product }) {
  const hasDiscount = product.discountPercent > 0

  return (
    <article className="flex overflow-hidden rounded-sm border border-line bg-white">
      <div className="relative min-h-[230px] w-2/5 shrink-0 bg-ivory sm:w-1/3 md:w-[28%]">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full border border-gold-400 bg-forest-950/80 px-3 py-0.5 text-[11px] uppercase tracking-wider text-gold-400">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2 p-4 md:gap-3 md:p-10">
        <p className="text-xs uppercase tracking-[0.15em] text-muted">
          {product.brand} · {product.category}
        </p>

        <h3 className="font-display text-2xl font-medium leading-tight text-forest-900 md:text-4xl">
          {product.name}
        </h3>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white">
            {product.rating}
            <Star size={11} className="fill-white" />
          </span>
          <span className="text-sm text-muted">
            {product.colourCount} colours
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-2xl font-semibold text-forest-900 md:text-3xl">
            {formatPrice(getFinalPrice(product))}
          </span>
          {hasDiscount && (
            <>
              <span className="text-sm text-muted line-through md:text-base">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm font-semibold text-emerald-700 md:text-base">
                {product.discountPercent}% off
              </span>
            </>
          )}
        </div>

        <p className="hidden text-sm text-muted sm:block">
          Complimentary delivery above ₹3,000
        </p>

        <div className="mt-1">
          <Link to={`/product/${product.id}`} className={primaryButton}>
            View details
          </Link>
        </div>
      </div>
    </article>
  )
}

function FeaturedCarousel() {
  const { products, isLoading } = useProducts({
    page: 1,
    size: 6,
    category: 'all',
    audience: 'all',
    sort: 'newest',
  })

  if (isLoading) {
    return <div className="h-60 animate-pulse bg-ivory" />
  }

  if (products.length === 0) {
    return null
  }

  return (
    <section className="animate-fade-in">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={products.length > 1}
        autoplay={{ delay: slideDelay, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="pb-10"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <CarouselCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default FeaturedCarousel