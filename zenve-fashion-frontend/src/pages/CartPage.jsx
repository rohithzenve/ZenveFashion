import { useState } from 'react'
import { sampleCartItems } from '../data/sampleCartItems'
import { calculateCartSummary } from '../utils/cartUtils'
import CartItemRow from '../components/cart/CartItemRow'
import CartSummary from '../components/cart/CartSummary'
import EmptyCart from '../components/cart/EmptyCart'

function CartPage() {
  const [items, setItems] = useState(sampleCartItems)

  const summary = calculateCartSummary(items)

  const handleQuantityChange = (itemId, quantity) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === itemId ? { ...item, quantity } : item,
      ),
    )
  }

  const handleRemove = (itemId) => {
    setItems((previous) => previous.filter((item) => item.id !== itemId))
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
      <header className="mb-8">
        <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">
          Shopping bag
        </h1>
        <p className="mt-1.5 text-muted">{summary.itemCount} items</p>
      </header>

      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <ul>
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemove}
              />
            ))}
          </ul>

          <CartSummary summary={summary} />
        </div>
      )}
    </main>
  )
}

export default CartPage