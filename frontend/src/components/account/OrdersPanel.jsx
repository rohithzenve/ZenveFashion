import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";
import useOrders from "../../hooks/useOrders";
import { orderFilterOptions } from "../../data/orderOptions";
import { matchesOrderFilter, matchesOrderSearch } from "../../utils/orderUtils";
import { primaryButton } from "../../utils/uiStyles";
import FilterChip from "../filters/FilterChip";
import OrderActionModals from "../orders/OrderActionModals";
import OrderCard from "../orders/OrderCard";

function OrdersPanel() {
  const { orders = [], isLoading, errorMessage, reload } = useOrders();

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(null);

  const closeModal = useCallback(() => setModal(null), []);

  const totalOrders = orders.length;

  const visibleOrders = orders.filter(
    (order) =>
      matchesOrderFilter(order, filter) && matchesOrderSearch(order, query),
  );

  const renderOrders = () => {
    if (isLoading) {
      return (
        <div className="space-y-5">
          {[1, 2].map((key) => (
            <div
              key={key}
              className="h-52 animate-pulse rounded-sm border border-line bg-ivory"
            />
          ))}
        </div>
      );
    }

    if (errorMessage) {
      return (
        <div className="border border-red-200 bg-red-50 px-5 py-8 text-center">
          <p className="text-sm text-red-700">{errorMessage}</p>

          <button
            type="button"
            onClick={reload}
            className="mt-3 text-sm font-semibold text-forest-900 underline"
          >
            Try again
          </button>
        </div>
      );
    }

    if (totalOrders === 0) {
      return (
        <div className="border border-line bg-[#F7F6F0] px-5 py-16 text-center">
          <ShoppingBag
            size={34}
            strokeWidth={1.3}
            className="mx-auto mb-4 text-forest-900"
          />

          <h2 className="font-display text-3xl font-medium text-forest-900">
            Nothing here yet.
          </h2>

          <p className="mb-7 mt-2 text-sm text-muted">
            Your next favourite piece might be waiting for you.
          </p>

          <Link to="/shop" className={primaryButton}>
            Explore collection
          </Link>
        </div>
      );
    }

    if (visibleOrders.length === 0) {
      return (
        <div className="border border-line bg-[#F7F6F0] px-5 py-12 text-center">
          <Search
            size={28}
            strokeWidth={1.4}
            className="mx-auto mb-3 text-muted"
          />

          <h3 className="font-display text-2xl text-forest-900">
            No matching orders
          </h3>

          <p className="mt-2 text-sm text-muted">
            Try another search term or change your filter.
          </p>

          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-4 text-sm font-semibold text-forest-900 underline"
          >
            Clear filters
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-5">
        {visibleOrders.map((order) => (
          <OrderCard
            key={order.orderId ?? order.orderNumber ?? order.id}
            order={order}
            onAction={(type, item) => setModal({ type, order, item })}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="mx-auto w-full">
      <div className="mb-7 border-b border-line pb-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
              My account / Orders
            </p>

            <h1 className="font-display text-3xl font-medium tracking-tight text-forest-900 md:text-4xl">
              Your orders
            </h1>

            <p className="mt-2 text-sm text-muted">
              A little history of what you love.
            </p>
          </div>

          {!isLoading && totalOrders > 0 && (
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
              {visibleOrders.length} of {totalOrders} orders
            </p>
          )}
        </div>
      </div>
      <div className="mb-5">
        <div className="relative max-w-md">
          <Search
            size={17}
            strokeWidth={1.6}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products or order ID..."
            className="w-full rounded-sm border border-line bg-white py-3 pl-10 pr-4 text-sm text-forest-900 outline-none transition placeholder:text-muted/70 focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/20"
          />
        </div>
      </div>
      <div className="mb-7 flex flex-wrap items-center gap-2">
        {orderFilterOptions.map((option) => (
          <FilterChip
            key={option.value}
            label={option.label}
            isActive={filter === option.value}
            onClick={() => setFilter(option.value)}
          />
        ))}
      </div>
      {renderOrders()}
      <OrderActionModals modal={modal} onClose={closeModal} onDone={reload} />
    </div>
  );
}

export default OrdersPanel;
