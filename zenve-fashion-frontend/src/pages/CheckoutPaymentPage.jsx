import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { placeOrder } from '../api/orderApi'
import useAddresses from '../hooks/useAddresses'
import useCart from '../hooks/useCart'
import { formatPrice } from '../utils/priceUtils'
import { validatePayment } from '../utils/paymentValidation'
import { outlineDarkButton, primaryButton } from '../utils/uiStyles'
import EmptyCart from '../components/cart/EmptyCart'
import OrderSummary from '../components/cart/OrderSummary'
import CheckoutSteps from '../components/checkout/CheckoutSteps'
import PaymentMethodSelector from '../components/checkout/PaymentMethodSelector'

const emptyCard = { number: '', name: '', expiry: '', cvv: '' }

function CheckoutPaymentPage() {
  const navigate = useNavigate()
  const { items, summary, clearCart } = useCart()
  const { selectedAddress } = useAddresses()
  const [method, setMethod] = useState('upi')
  const [upiId, setUpiId] = useState('')
  const [card, setCard] = useState(emptyCard)
  const [errors, setErrors] = useState({})
  const [isPlacing, setIsPlacing] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleMethodChange = (value) => {
    setMethod(value)
    setErrors({})
  }

  const handleCardChange = (field, value) => {
    setCard((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => ({ ...previous, [field]: '' }))
  }

  const handleUpiIdChange = (value) => {
    setUpiId(value)
    setErrors((previous) => ({ ...previous, upiId: '' }))
  }

  const handlePlaceOrder = async () => {
    const validationErrors = validatePayment(method, { upiId, card })
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    setIsPlacing(true)
    setSubmitError('')

    try {
      const order = await placeOrder({
        items,
        address: selectedAddress,
        paymentMethod: method,
        promoCode: summary.promoCode,
        summary,
      })

      clearCart()
      navigate('/order-success', { replace: true, state: { order } })
    } catch {
      setSubmitError('Unable to place the order. Please try again.')
      setIsPlacing(false)
    }
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
        <EmptyCart />
      </main>
    )
  }

  if (!selectedAddress) {
    return <Navigate to="/checkout/address" replace />
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
      <CheckoutSteps currentStep={2} />

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <section>
          <h1 className="font-display text-4xl font-medium leading-[1.05] text-forest-900 md:text-[46px]">
            Payment
          </h1>

          <div className="mb-8 mt-6 border border-line bg-ivory p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold-400" />
                <div>
                  <p className="text-sm font-semibold text-forest-900">
                    Deliver to {selectedAddress.fullName}
                  </p>
                  <p className="text-sm text-muted">
                    {selectedAddress.addressLine}, {selectedAddress.city},{' '}
                    {selectedAddress.state} - {selectedAddress.pincode}
                  </p>
                  <p className="text-sm text-muted">
                    Phone: {selectedAddress.phone}
                  </p>
                </div>
              </div>
              <Link
                to="/checkout/address"
                className="shrink-0 text-sm font-medium text-forest-900 underline"
              >
                Change
              </Link>
            </div>
          </div>

          <h2 className="mb-4 font-display text-2xl font-semibold text-forest-900">
            Payment method
          </h2>

          <PaymentMethodSelector
            method={method}
            onMethodChange={handleMethodChange}
            upiId={upiId}
            onUpiIdChange={handleUpiIdChange}
            card={card}
            onCardChange={handleCardChange}
            errors={errors}
          />

          {submitError && (
            <p className="mt-4 text-sm text-red-600">{submitError}</p>
          )}

          <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <Link to="/checkout/address" className={outlineDarkButton}>
              Back to address
            </Link>
            <button
              type="button"
              disabled={isPlacing}
              onClick={handlePlaceOrder}
              className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {isPlacing
                ? 'Placing order...'
                : `Place order · ${formatPrice(summary.total)}`}
            </button>
          </div>
        </section>

        <OrderSummary items={items} summary={summary} />
      </div>
    </main>
  )
}

export default CheckoutPaymentPage