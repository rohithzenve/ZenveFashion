import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import useProducts from '../../hooks/useProducts'
import ProductCard from './ProductCard'

function FeaturedCarousel() {
  const { products, isLoading } = useProducts({
    page: 1,
    size: 8,
    category: 'all',
    audience: 'all',
    sort: 'newest',
  })

  if (isLoading || products.length === 0) {
    return null
  }

  return (
    <section className="mb-12 animate-fade-in">
      <div className="mb-5">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-400">
          Just arrived
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-white">
          New arrivals
        </h2>
      </div>

      <Swiper
        modules={[Autoplay, Navigation]}
        navigation
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop={products.length > 5}
        spaceBetween={16}
        slidesPerView={1.6}
        breakpoints={{
          640: { slidesPerView: 2.6 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default FeaturedCarousel