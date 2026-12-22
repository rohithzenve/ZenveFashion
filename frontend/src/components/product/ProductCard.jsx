// import { Link } from 'react-router-dom'
// import { formatPrice, getFinalPrice } from '../../utils/priceUtils'

// function ProductCard({ product, index = 0 }) {
//   const hasDiscount = product.discountPercent > 0

//   return (
//     <div
//       className="animate-fade-up"
//       style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
//     >
//       <Link to={`/product/${product.id}`} className="group block">
//         <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
//           <img
//             src={product.image}
//             alt={product.name}
//             loading="lazy"
//             className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
//           />

//           {product.badge && (
//             <span className="absolute left-3 top-3 rounded-full border border-gold-400 bg-forest-950/80 px-3 py-0.5 text-[11px] uppercase tracking-wider text-gold-400">
//               {product.badge}
//             </span>
//           )}

//           {hasDiscount && (
//             <span className="absolute right-3 top-3 rounded-sm bg-gold-400 px-2 py-0.5 text-[11px] font-semibold text-forest-950">
//               {product.discountPercent}% off
//             </span>
//           )}

//           <div className="absolute inset-x-0 bottom-0 translate-y-full bg-forest-900 py-3 text-center text-[13px] text-gold-400 transition duration-300 group-hover:translate-y-0">
//             View details
//           </div>
//         </div>

//         <h3 className="mt-3.5 truncate font-display text-[22px] font-medium leading-tight text-forest-900">
//           {product.name}
//         </h3>
//         <p className="text-sm text-muted">
//           <span className="font-medium text-forest-900">
//             {formatPrice(getFinalPrice(product))}
//           </span>
//           {hasDiscount && (
//             <span className="ml-2 line-through">
//               {formatPrice(product.price)}
//             </span>
//           )}
//         </p>
//       </Link>
//     </div>
//   )
// }

// export default ProductCard

import { Link } from 'react-router-dom'
import { formatPrice, getFinalPrice } from '../../utils/priceUtils'

function ProductCard({ product, index = 0 }) {
  const hasDiscount = product.discountPercent > 0
  const colors = product.colors || []

  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full border border-gold-400 bg-forest-950/80 px-3 py-0.5 text-[11px] uppercase tracking-wider text-gold-400">
              {product.badge}
            </span>
          )}

          {hasDiscount && (
            <span className="absolute right-3 top-3 rounded-sm bg-gold-400 px-2 py-0.5 text-[11px] font-semibold text-forest-950">
              {product.discountPercent}% off
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-forest-900 py-3 text-center text-[13px] text-gold-400 transition duration-300 group-hover:translate-y-0">
            View details
          </div>
        </div>

        <h3 className="mt-3.5 truncate font-display text-[22px] font-medium leading-tight text-forest-900">
          {product.name}
        </h3>
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted">
            <span className="font-medium text-forest-900">
              {formatPrice(getFinalPrice(product))}
            </span>
            {hasDiscount && (
              <span className="ml-2 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </p>

          {colors.length > 0 && (
            <div className="flex items-center gap-1">
              {colors.slice(0, 4).map((colorItem) => (
                <span
                  key={colorItem.name}
                  title={colorItem.name}
                  className="h-3 w-3 rounded-full border border-line"
                  style={{ backgroundColor: colorItem.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </div>
  )
}

export default ProductCard