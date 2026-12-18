import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import useOrders from '../hooks/useOrders'
import { orderFilterOptions } from '../data/orderOptions'
import { matchesOrderFilter, matchesOrderSearch } from '../utils/orderUtils'
import { primaryButton } from '../utils/uiStyles'
import FilterChip from '../components/filters/FilterChip'
import OrderActionModals from '../components/orders/OrderActionModals'
import OrderCard from '../components/orders/OrderCard'

function OrdersPage() {
  const { orders, isLoading, errorMessage, reload } = useOrders()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(null)

  const closeModal = useCallback(() => setModal(null), [])

  const visibleOrders = orders.filter(
    (order) =>
      matchesOrderFilter(order, filter) && matchesOrderSearch(order, query),
  )

  const renderOrders = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          {[1, 2].map((key) => (
            <div key={key} className="h-56 animate-pulse bg-ivory" />
          ))}
        </div>
      )
    }

    if (errorMessage) {
      return (
        <p className="border border-red-300 bg-red-50 p-6 text-center text-red-700">
          {errorMessage}
        </p>
      )
    }

    if (orders.length === 0) {
      return (
        <div className="py-20 text-center">
          <h2 className="font-display text-4xl font-medium text-forest-900">
            No orders yet
          </h2>
          <p className="mb-8 mt-2 text-muted">
            When you place an order, it will show up here.
          </p>
          <Link to="/shop" className={primaryButton}>
            Start shopping
          </Link>
        </div>
      )
    }

    if (visibleOrders.length === 0) {
      return (
        <p className="border border-line bg-ivory p-10 text-center text-muted">
          No orders match your search or filter.
        </p>
      )
    }

    return (
      <div className="space-y-5">
        {visibleOrders.map((order) => (
          <OrderCard
            key={order.orderId}
            order={order}
            onAction={(type, item) => setModal({ type, order, item })}
          />
        ))}
      </div>
    )
  }

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-10 md:px-8 md:py-14">
      <header className="mb-6">
        <h1 className="font-display text-5xl font-medium leading-[1.05] text-forest-900 md:text-[54px]">
          My orders
        </h1>
        <p className="mt-1.5 text-muted">
          Track, return or buy things again from your past orders.
        </p>
      </header>

      <div className="mb-6 space-y-4">
        <div className="relative max-w-md">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by product name or order ID"
            className="w-full rounded-sm border border-line py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {orderFilterOptions.map((option) => (
            <FilterChip
              key={option.value}
              label={option.label}
              isActive={filter === option.value}
              onClick={() => setFilter(option.value)}
            />
          ))}
        </div>
      </div>

      {renderOrders()}

      <OrderActionModals modal={modal} onClose={closeModal} onDone={reload} />
    </main>
  )
}

export default OrdersPage