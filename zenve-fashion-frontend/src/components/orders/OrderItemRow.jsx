import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { getItemOptionLabels } from '../../utils/cartUtils'
import { formatPrice } from '../../utils/priceUtils'
import {
  getItemReturn,
  getReturnSummary,
  isReturnWindowOpen,
} from '../../utils/orderUtils'
import { smallGoldButton, smallOutlineButton } from './orderButtonStyles'

function OrderItemRow({ order, item, onAction }) {
  const itemReturn = getItemReturn(order, item)
  const optionLabels = [`Qty ${item.quantity}`, ...getItemOptionLabels(item)]
  const isDelivered = order.status === 'delivered'
  const canReturn = isReturnWindowOpen(order) && !itemReturn
  const canBuyAgain = isDelivered || order.status === 'cancelled'

  return (
    <li className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <Link
        to={`/product/${item.productId}`}
        className="block w-20 shrink-0 sm:w-24"
      >
        <div className="aspect-[4/5] overflow-hidden bg-ivory">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          to={`/product/${item.productId}`}
          className="font-display text-xl font-medium leading-tight text-forest-900"
        >
          {item.name}
        </Link>
        <p className="mt-0.5 text-sm text-muted">{optionLabels.join(' · ')}</p>
        <p className="mt-1 text-sm font-semibold text-forest-900">
          {formatPrice(item.unitPrice * item.quantity)}
        </p>

        {itemReturn && (
          <p className="mt-2 text-sm text-amber-700">
            {getReturnSummary(itemReturn)}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {isDelivered && !item.isReviewed && (
            <button
              type="button"
              onClick={() => onAction('review', item)}
              className={smallGoldButton}
            >
              <Star size={14} />
              Write a review
            </button>
          )}
          {isDelivered && item.isReviewed && (
            <span className="text-sm text-emerald-700">Review submitted</span>
          )}
          {canReturn && (
            <button
              type="button"
              onClick={() => onAction('return', item)}
              className={smallOutlineButton}
            >
              Return or exchange
            </button>
          )}
          {canBuyAgain && (
            <Link
              to={`/product/${item.productId}`}
              className={smallOutlineButton}
            >
              Buy it again
            </Link>
          )}
        </div>
      </div>
    </li>
  )
}

export default OrderItemRow