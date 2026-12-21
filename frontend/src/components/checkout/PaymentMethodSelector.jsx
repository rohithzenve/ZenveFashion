import { paymentMethods } from '../../data/paymentMethods'
import {
  formatCardNumber,
  formatExpiry,
} from '../../utils/paymentValidation'

function PaymentField({ id, label, value, onChange, error, ...inputProps }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-forest-900"
      >
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={onChange}
        {...inputProps}
        className={`w-full rounded-sm border bg-white px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 ${
          error ? 'border-red-400' : 'border-line'
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}

function PaymentMethodSelector({
  method,
  onMethodChange,
  upiId,
  onUpiIdChange,
  card,
  onCardChange,
  errors,
}) {
  const handleCardInput = (field) => (event) => {
    let value = event.target.value

    if (field === 'number') value = formatCardNumber(value)
    if (field === 'expiry') value = formatExpiry(value)
    if (field === 'cvv') value = value.replace(/\D/g, '').slice(0, 3)

    onCardChange(field, value)
  }

  return (
    <div className="space-y-3">
      {paymentMethods.map((option) => {
        const Icon = option.icon
        const isSelected = method === option.value

        return (
          <div
            key={option.value}
            className={`border transition ${
              isSelected ? 'border-forest-900 bg-ivory' : 'border-line bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => onMethodChange(option.value)}
              className="flex w-full items-center gap-4 p-4 text-left"
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  isSelected ? 'border-forest-900' : 'border-muted'
                }`}
              >
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-forest-900" />
                )}
              </span>
              <Icon size={22} className="shrink-0 text-gold-400" />
              <span>
                <span className="block text-sm font-semibold text-forest-900">
                  {option.label}
                </span>
                <span className="block text-xs text-muted">
                  {option.description}
                </span>
              </span>
            </button>

            {isSelected && option.value === 'upi' && (
              <div className="border-t border-line p-4">
                <PaymentField
                  id="upiId"
                  label="UPI ID"
                  value={upiId}
                  onChange={(event) => onUpiIdChange(event.target.value)}
                  error={errors.upiId}
                  placeholder="name@bank"
                  autoComplete="off"
                />
              </div>
            )}

            {isSelected && option.value === 'card' && (
              <div className="space-y-4 border-t border-line p-4">
                <PaymentField
                  id="cardNumber"
                  label="Card number"
                  value={card.number}
                  onChange={handleCardInput('number')}
                  error={errors.number}
                  placeholder="1234 5678 9012 3456"
                  inputMode="numeric"
                  autoComplete="cc-number"
                />
                <PaymentField
                  id="cardName"
                  label="Name on card"
                  value={card.name}
                  onChange={handleCardInput('name')}
                  error={errors.name}
                  autoComplete="cc-name"
                />
                <div className="grid grid-cols-2 gap-4">
                  <PaymentField
                    id="cardExpiry"
                    label="Expiry (MM/YY)"
                    value={card.expiry}
                    onChange={handleCardInput('expiry')}
                    error={errors.expiry}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                  />
                  <PaymentField
                    id="cardCvv"
                    label="CVV"
                    value={card.cvv}
                    onChange={handleCardInput('cvv')}
                    error={errors.cvv}
                    placeholder="123"
                    inputMode="numeric"
                    type="password"
                    autoComplete="cc-csc"
                  />
                </div>
              </div>
            )}

            {isSelected && option.value === 'cod' && (
              <p className="border-t border-line p-4 text-sm text-muted">
                Keep the exact amount ready when your order is delivered.
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default PaymentMethodSelector