import { Link, useNavigate } from 'react-router-dom'
import useCart from '../hooks/useCart'
import { outlineDarkButton } from '../utils/uiStyles'
import CartItemRow from '../components/cart/CartItemRow'
import CartSummary from '../components/cart/CartSummary'
import EmptyCart from '../components/cart/EmptyCart'
import CheckoutSteps from '../components/checkout/CheckoutSteps'

function CartPage() {
  const navigate = useNavigate()
  const {
    items,
    summary,
    promoCode,
    updateQuantity,
    removeItem,
    applyPromo,
    removePromo,
  } = useCart()

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
      {items.length === 0 ? (
        <>
          <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">
            Shopping bag
          </h1>
          <EmptyCart />
        </>
      ) : (
        <>
          <CheckoutSteps currentStep={0} />

          <header className="mb-8">
            <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">
              Shopping bag
            </h1>
            <p className="mt-1.5 text-muted">{summary.itemCount} items</p>
          </header>

          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <ul>
                {items.map((item) => (
                  <CartItemRow
                    key={item.lineId}
                    item={item}
                    onQuantityChange={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </ul>

              <Link to="/shop" className={`${outlineDarkButton} mt-8`}>
                Continue shopping
              </Link>
            </div>

            <CartSummary
              summary={summary}
              appliedPromoCode={promoCode}
              onApplyPromo={applyPromo}
              onRemovePromo={removePromo}
              onCheckout={() => navigate('/checkout/address')}
            />
          </div>
        </>
      )}
    </main>
  )
}

export default CartPage