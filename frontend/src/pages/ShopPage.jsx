import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";

import useProducts from "../hooks/useProducts";
import useFilterOptions from "../hooks/useFilterOptions";

import {
  applyChanges,
  countActive,
  FILTER_KEYS,
  readFilters,
} from "../utils/shopQuery";

import { getAudienceChips, getShopHeading } from "../utils/shopFilterUtils";

import FeaturedCarousel from "../components/product/FeaturedCarousel";
import AudienceTabs from "../components/filters/AudienceTabs";
import SortDropdown from "../components/filters/SortDropdown";
import FilterSidebar from "../components/filters/FilterSidebar";
import ActiveFilters from "../components/filters/ActiveFilters";
import ProductGrid from "../components/product/ProductGrid";
import Pagination from "../components/common/Pagination";

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filters = readFilters(searchParams);
  const activeCount = countActive(filters);

  const options = useFilterOptions(filters);

  const { products, totalPages, totalItems, isLoading, errorMessage } =
    useProducts(filters);

  const { heading, description } = getShopHeading(filters);

  const showCarousel = filters.audience === "all" && activeCount === 0;

  // Scroll to top when the main audience changes.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [filters.audience, filters.twinFor, filters.petType]);

  // Close mobile drawer using Escape.
  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const update = (changes) => {
    setSearchParams((previous) => applyChanges(previous, changes));
  };

  const clearAll = () => {
    update(Object.fromEntries(FILTER_KEYS.map((key) => [key, ""])));
  };

  const changeAudience = (chip) => {
    setSearchParams(chip.params);
  };

  const changePage = (page) => {
    update({ page });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const sidebar = (
    <FilterSidebar
      filters={filters}
      options={options}
      onChange={update}
      onClear={clearAll}
      activeCount={activeCount}
    />
  );

  return (
    <main className="mx-auto max-w-[1440px] px-4 pb-24 pt-8 md:px-8 lg:px-12">
      {/* FEATURED CAROUSEL */}
      {showCarousel && <FeaturedCarousel />}

      {/* PAGE HEADING */}
      <header className={`mb-7 animate-fade-in ${showCarousel ? "mt-8" : ""}`}>
        {filters.audience !== "all" && (
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-forest-900"
          >
            <ArrowLeft size={15} />
            <span>All designs</span>
          </button>
        )}

        <h1 className="font-display text-4xl font-medium leading-tight text-forest-900 md:text-5xl">
          {heading}
        </h1>

        <p className="mt-2 text-sm text-muted">{description}</p>
      </header>

      {/* AUDIENCE NAVIGATION */}
      <div className="mb-7 border-b border-line pb-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
          Shop by collection
        </p>

        <AudienceTabs
          options={getAudienceChips(filters)}
          selectedFilters={filters}
          onSelect={changeAudience}
        />
      </div>

      {/* MAIN PRODUCT LISTING */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[245px_minmax(0,1fr)]">
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden lg:block">{sidebar}</aside>

        {/* PRODUCT CONTENT */}
        <section className="min-w-0">
          {/* LISTING TOOLBAR */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium text-forest-900">
                {isLoading ? "Loading products..." : `${totalItems} products`}
              </p>

              <span className="hidden text-xs text-muted sm:inline">
                {activeCount > 0
                  ? `${activeCount} filters applied`
                  : "Explore the collection"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* MOBILE FILTER BUTTON */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 border border-line bg-white px-3 py-2.5 text-xs font-semibold text-forest-900 lg:hidden"
              >
                <SlidersHorizontal size={15} />
                Filters
                {activeCount > 0 && (
                  <span className="rounded-full bg-forest-900 px-2 py-0.5 text-[10px] text-white">
                    {activeCount}
                  </span>
                )}
              </button>

              {/* SORT DROPDOWN */}
              <div className="flex items-center gap-2">
                <span className="hidden text-xs text-muted sm:inline">
                  Sort by:
                </span>

                <SortDropdown
                  selectedSort={filters.sort}
                  onSortChange={(sort) => update({ sort })}
                />
              </div>
            </div>
          </div>

          {/* ACTIVE FILTER CHIPS */}
          <div className="mt-3">
            <ActiveFilters
              filters={filters}
              onChange={update}
              onClear={clearAll}
            />
          </div>

          {/* PRODUCT GRID */}
          <div className="mt-5">
            <ProductGrid
              products={products}
              isLoading={isLoading}
              errorMessage={errorMessage}
            />
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-12">
              <Pagination
                currentPage={filters.page}
                totalPages={totalPages}
                onPageChange={changePage}
              />
            </div>
          )}
        </section>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[100] flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          {/* BACKDROP */}
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="flex-1 cursor-pointer bg-black/50"
          />

          {/* DRAWER */}
          <div className="flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl animate-slide-in">
            {/* DRAWER HEADER */}
            <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="font-display text-xl text-forest-900">
                  Filters
                </h2>

                <p className="mt-1 text-xs text-muted">
                  {activeCount} filters selected
                </p>
              </div>

              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setDrawerOpen(false)}
                className="flex size-9 cursor-pointer items-center justify-center border border-line"
              >
                <X size={18} />
              </button>
            </div>

            {/* DRAWER FILTER CONTENT */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
              {sidebar}
            </div>

            {/* DRAWER FOOTER */}
            <div className="flex shrink-0 gap-3 border-t border-line bg-white p-4">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 border border-line py-3 text-xs font-semibold uppercase tracking-wider text-forest-900"
              >
                Clear all
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 bg-forest-900 py-3 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Show {totalItems} products
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default ShopPage;
