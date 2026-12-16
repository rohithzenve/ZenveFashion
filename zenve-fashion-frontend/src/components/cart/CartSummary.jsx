import { formatPrice } from '../../utils/priceUtils'
import { freeDeliveryThreshold } from '../../utils/cartUtils'
import { primaryButton } from '../../utils/uiStyles'

function SummaryRow({ label, value, valueClassName = '' }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted">{label}</span>
      <span className={`font-medium text-forest-900 ${valueClassName}`}>
        {value}
      </span>
    </div>
  )
}

function CartSummary({ summary }) {
  return (
    <aside className="h-fit border border-line bg-ivory p-6 lg:sticky lg:top-40">
      <h2 className="font-display text-2xl font-semibold text-forest-900">
        Order summary
      </h2>

      <div className="mt-5 flex gap-2">
        <input
          type="text"
          placeholder="Promo code"
          className="w-full rounded-sm border border-line bg-white px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
        />
        <button
          type="button"
          className="rounded-sm bg-forest-900 px-5 text-sm text-white transition hover:bg-forest-800"
        >
          Apply
        </button>
      </div>

      <div className="mt-6 space-y-3 border-t border-line pt-5">
        <SummaryRow
          label={`Price (${summary.itemCount} items)`}
          value={formatPrice(summary.mrpTotal)}
        />
        <SummaryRow
          label="Discount"
          value={`- ${formatPrice(summary.discount)}`}
          valueClassName="text-emerald-700"
        />
        <SummaryRow
          label="Delivery"
          value={
            summary.deliveryFee === 0 ? 'Free' : formatPrice(summary.deliveryFee)
          }
          valueClassName={summary.deliveryFee === 0 ? 'text-emerald-700' : ''}
        />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
        <span className="font-semibold text-forest-900">Total</span>
        <span className="text-2xl font-semibold text-forest-900">
          {formatPrice(summary.total)}
        </span>
      </div>

      {summary.deliveryFee > 0 && (
        <p className="mt-3 text-xs text-muted">
          Add items worth more to reach {formatPrice(freeDeliveryThreshold)} and
          get complimentary delivery.
        </p>
      )}

      <button type="button" className={`${primaryButton} mt-6 w-full`}>
        Proceed to checkout
      </button>
    </aside>
  )
}

export default CartSummary