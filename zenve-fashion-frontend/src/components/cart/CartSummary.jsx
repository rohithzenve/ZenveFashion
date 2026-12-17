import { useState } from 'react'
import { Tag } from 'lucide-react'
import { formatPrice } from '../../utils/priceUtils'
import { freeDeliveryThreshold } from '../../utils/cartUtils'
import { primaryButton } from '../../utils/uiStyles'
import SummaryRows from './SummaryRows'

const messageClasses = {
  success: 'text-emerald-700',
  error: 'text-red-600',
}

function CartSummary({
  summary,
  appliedPromoCode,
  onApplyPromo,
  onRemovePromo,
  onCheckout,
}) {
  const [promoInput, setPromoInput] = useState('')
  const [promoMessage, setPromoMessage] = useState({ type: '', text: '' })

  const amountForFreeDelivery = freeDeliveryThreshold - summary.subtotal
  const isPromoInactive = Boolean(appliedPromoCode) && !summary.promoCode

  const handleApply = () => {
    if (!promoInput.trim()) return

    const result = onApplyPromo(promoInput)
    setPromoMessage({
      type: result.success ? 'success' : 'error',
      text: result.message,
    })

    if (result.success) setPromoInput('')
  }

  const handleRemove = () => {
    onRemovePromo()
    setPromoMessage({ type: '', text: '' })
  }

  return (
    <aside className="h-fit border border-line bg-ivory p-6 lg:sticky lg:top-40">
      <h2 className="font-display text-2xl font-semibold text-forest-900">
        Order summary
      </h2>

      <div className="mt-5">
        {appliedPromoCode ? (
          <div className="flex items-center justify-between border border-dashed border-gold-400 bg-white px-3 py-2.5">
            <span className="flex items-center gap-2 text-sm font-medium text-forest-900">
              <Tag size={16} className="text-gold-400" />
              {appliedPromoCode}
            </span>
            <button
              type="button"
              onClick={handleRemove}
              className="text-sm text-muted transition hover:text-red-600"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={promoInput}
              onChange={(event) => setPromoInput(event.target.value)}
              placeholder="Promo code"
              className="w-full rounded-sm border border-line bg-white px-3 py-2.5 text-sm uppercase outline-none transition placeholder:normal-case focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
            />
            <button
              type="button"
              onClick={handleApply}
              className="rounded-sm bg-forest-900 px-5 text-sm text-white transition hover:bg-forest-800"
            >
              Apply
            </button>
          </div>
        )}

        {promoMessage.text && (
          <p className={`mt-2 text-xs ${messageClasses[promoMessage.type]}`}>
            {promoMessage.text}
          </p>
        )}

        {isPromoInactive && (
          <p className="mt-2 text-xs text-amber-700">
            {appliedPromoCode} is not applicable for the current bag value.
          </p>
        )}
      </div>

      <div className="mt-6">
        <SummaryRows summary={summary} />
      </div>

      {amountForFreeDelivery > 0 && (
        <p className="mt-3 text-xs text-muted">
          Add {formatPrice(amountForFreeDelivery)} more to get complimentary
          delivery.
        </p>
      )}

      <button
        type="button"
        onClick={onCheckout}
        className={`${primaryButton} mt-6 w-full`}
      >
        Proceed to checkout
      </button>
    </aside>
  )
}

export default CartSummary