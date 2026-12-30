import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, Trash2 } from 'lucide-react'
import { formatPrice, getFinalPrice } from '../../utils/priceUtils'
import { getItemOptionLabels } from '../../utils/cartUtils'
import ConfirmDialog from '../common/ConfirmDialog'
import QuantityStepper from '../common/QuantityStepper'

function CartItemRow({ item, onQuantityChange, onRemove }) {
  const [isConfirmingRemove, setIsConfirmingRemove] = useState(false)
  const [stockAlert, setStockAlert] = useState('')
  const hasDiscount = item.discountPercent > 0
  const optionLabels = getItemOptionLabels(item)
  const hasStockLimit =
    item.stock !== undefined && item.stock !== null && Number(item.stock) > 0
  const maxStock = hasStockLimit ? Number(item.stock) : null

  const handleConfirmRemove = () => {
    setIsConfirmingRemove(false)
    onRemove(item.lineId)
  }

  const handleQuantityChange = (quantity) => {
    setStockAlert('')
    onQuantityChange(item.lineId, quantity)
  }

  const handleLimitReached = (limit) => {
    setStockAlert(`Only ${limit} products left in stock.`)
  }

  return (
    <li className="flex gap-4 border-b border-line py-6 first:pt-0 sm:gap-6">
      <Link
        to={`/product/${item.productId}`}
        className="block w-24 shrink-0 sm:w-32"
      >
        <div className="aspect-[4/5] overflow-hidden bg-ivory">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-[0.15em] text-muted">
          {item.brand}
        </p>
        <Link
          to={`/product/${item.productId}`}
          className="font-display text-xl font-medium leading-tight text-forest-900 sm:text-2xl"
        >
          {item.name}
        </Link>

        {optionLabels.length > 0 && (
          <p className="mt-1 text-sm text-muted">{optionLabels.join(' · ')}</p>
        )}

        <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <span className="font-semibold text-forest-900">
            {formatPrice(getFinalPrice(item))}
          </span>
          {hasDiscount && (
            <>
              <span className="text-sm text-muted line-through">
                {formatPrice(item.price)}
              </span>
              <span className="text-sm font-semibold text-emerald-700">
                {item.discountPercent}% off
              </span>
            </>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-4">
          <QuantityStepper
            value={item.quantity}
            max={maxStock}
            onChange={handleQuantityChange}
            onLimitReached={hasStockLimit ? handleLimitReached : undefined}
          />
          <button
            type="button"
            onClick={() => setIsConfirmingRemove(true)}
            className="flex items-center gap-1.5 text-sm text-muted transition hover:text-red-600"
          >
            <Trash2 size={16} />
            Remove
          </button>
        </div>

        {stockAlert && (
          <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
            <AlertCircle size={14} className="shrink-0" />
            <span>{stockAlert}</span>
          </p>
        )}
      </div>

      {isConfirmingRemove && (
        <ConfirmDialog
          title="Remove item"
          message={`Remove ${item.name} from your bag?`}
          confirmLabel="Remove"
          onConfirm={handleConfirmRemove}
          onCancel={() => setIsConfirmingRemove(false)}
        />
      )}
    </li>
  )
}

export default CartItemRow
