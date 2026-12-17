import { formatPrice } from '../../utils/priceUtils'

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

function SummaryRows({ summary }) {
  const isDeliveryFree = summary.deliveryFee === 0

  return (
    <div className="border-t border-line pt-5">
      <div className="space-y-3">
        <SummaryRow
          label={`Price (${summary.itemCount} items)`}
          value={formatPrice(summary.mrpTotal)}
        />

        {summary.discount > 0 && (
          <SummaryRow
            label="Discount"
            value={`- ${formatPrice(summary.discount)}`}
            valueClassName="text-emerald-700"
          />
        )}

        {summary.promoDiscount > 0 && (
          <SummaryRow
            label={`Promo (${summary.promoCode})`}
            value={`- ${formatPrice(summary.promoDiscount)}`}
            valueClassName="text-emerald-700"
          />
        )}

        <SummaryRow
          label="Delivery"
          value={isDeliveryFree ? 'Free' : formatPrice(summary.deliveryFee)}
          valueClassName={isDeliveryFree ? 'text-emerald-700' : ''}
        />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-5">
        <span className="font-semibold text-forest-900">Total</span>
        <span className="text-2xl font-semibold text-forest-900">
          {formatPrice(summary.total)}
        </span>
      </div>
    </div>
  )
}

export default SummaryRows