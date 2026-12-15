import { useState } from 'react'
import { Heart, Star } from 'lucide-react'
import { formatPrice, getFinalPrice } from '../../utils/priceUtils'

function ProductCard({ product, index = 0 }) {
  const [isLiked, setIsLiked] = useState(false)
  const hasDiscount = product.discountPercent > 0

  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
    >
      <article className="group cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-forest-900 transition duration-300 hover:-translate-y-1 hover:border-gold-400/60 hover:shadow-xl hover:shadow-black/40">
        <div className="relative aspect-[4/5] overflow-hidden bg-forest-800">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />

          {product.badge && (
            <span className="absolute left-2 top-2 rounded bg-gold-400 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest-950">
              {product.badge}
            </span>
          )}

          {hasDiscount && (
            <span className="absolute right-2 top-2 rounded border border-gold-400 bg-forest-950/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
              {product.discountPercent}% off
            </span>
          )}

          <button
            type="button"
            onClick={() => setIsLiked((previous) => !previous)}
            className="absolute bottom-2 right-2 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-forest-950/80 opacity-0 transition duration-300 hover:scale-110 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <Heart
              size={16}
              className={
                isLiked ? 'fill-gold-400 text-gold-400' : 'text-white'
              }
            />
          </button>
        </div>

        <div className="p-3">
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.15em] text-gold-400">
            {product.brand} · {product.category}
          </p>
          <h3 className="mt-0.5 truncate font-display text-sm font-medium text-white">
            {product.name}
          </h3>

          <div className="mt-1 flex items-center justify-between text-xs text-white/60">
            <span>{product.colourCount} colours</span>
            <span className="flex items-center gap-1">
              <Star size={12} className="fill-gold-400 text-gold-400" />
              {product.rating}
            </span>
          </div>

          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-sm font-semibold text-white">
              {formatPrice(getFinalPrice(product))}
            </span>
            {hasDiscount && (
              <span className="text-xs text-white/40 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}

export default ProductCard