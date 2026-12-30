import { useState } from "react";
import { ChevronDown, SlidersHorizontal, Star, X, Check } from "lucide-react";

const SEASONS = ["Summer", "Monsoon", "Winter"];
const SIZES = ["XS", "S", "M", "L", "XL"];
const RATINGS = [4, 3, 2, 1];

const HEX = {
  black: "#111111",
  white: "#ffffff",
  burgundy: "#6d1a2b",
  "sage green": "#9caf88",
  navy: "#1b2a49",
  beige: "#d9c7a3",
  red: "#c0392b",
  blue: "#2f6fb5",
  green: "#2f7a4d",
  pink: "#e8a0b4",
  grey: "#999999",
  gray: "#999999",
};

function Section({ title, children, defaultOpen = false, count = 0 }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[#eae7df] last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left"
      >
        <span className="flex items-center gap-2.5">
          <span className="text-[13px] font-semibold tracking-[0.04em] text-forest-900">
            {title}
          </span>

          {count > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-forest-900 px-1.5 text-[10px] font-semibold text-white">
              {count}
            </span>
          )}
        </span>

        <ChevronDown
          size={17}
          strokeWidth={1.7}
          className={`shrink-0 text-[#77776d] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function CheckList({ options, selected, onToggle }) {
  if (!options.length) {
    return <p className="py-2 text-sm text-muted">No options available.</p>;
  }

  return (
    <div className="space-y-1">
      {options.map((option) => {
        const checked = selected.includes(option.value);

        return (
          <label
            key={option.value}
            className="group flex cursor-pointer items-center gap-3 rounded-sm py-2 text-sm text-[#4d5049] transition hover:text-forest-900"
          >
            <span
              className={`flex size-[17px] shrink-0 items-center justify-center rounded-[3px] border transition ${
                checked
                  ? "border-forest-900 bg-forest-900 text-white"
                  : "border-[#c9c6bb] bg-white group-hover:border-forest-900"
              }`}
            >
              {checked && <Check size={12} strokeWidth={3} />}
            </span>

            <input
              type="checkbox"
              checked={checked}
              onChange={() => onToggle(option.value)}
              className="sr-only"
            />

            <span className="flex-1">{option.label}</span>

            {option.count != null && (
              <span className="text-xs text-[#99968d]">{option.count}</span>
            )}
          </label>
        );
      })}
    </div>
  );
}

function PriceRange({ filters, bounds, onChange }) {
  const [min, setMin] = useState(filters.minPrice);
  const [max, setMax] = useState(filters.maxPrice);

  const bad = min !== "" && max !== "" && Number(min) > Number(max);

  const apply = () => {
    if (!bad) {
      onChange({
        minPrice: min,
        maxPrice: max,
      });
    }
  };

  const inputStyle =
    "w-full min-w-0 rounded-sm border border-[#dedbd1] bg-[#faf9f5] px-3 py-3 text-sm text-forest-900 outline-none transition focus:border-forest-900 focus:bg-white";

  return (
    <div>
      <div className="mb-2 text-[11px] uppercase tracking-[0.12em] text-[#85847b]">
        Price in INR
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min="0"
          inputMode="numeric"
          aria-label="Minimum price"
          placeholder={bounds.min ? `₹${bounds.min}` : "Min"}
          value={min}
          onChange={(e) => setMin(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && apply()}
          className={inputStyle}
        />

        <span className="text-xs text-muted">to</span>

        <input
          type="number"
          min="0"
          inputMode="numeric"
          aria-label="Maximum price"
          placeholder={bounds.max ? `₹${bounds.max}` : "Max"}
          value={max}
          onChange={(e) => setMax(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && apply()}
          className={inputStyle}
        />
      </div>

      {bad && (
        <p className="mt-2 text-xs text-red-700">
          Minimum price cannot exceed maximum price.
        </p>
      )}

      <button
        type="button"
        onClick={apply}
        disabled={bad}
        className="mt-4 w-full cursor-pointer bg-forest-900 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#304d3b] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Apply price
      </button>
    </div>
  );
}

function FilterSidebar({ filters, options, onChange, onClear, activeCount }) {
  const toggle = (key, value) => {
    const current = filters[key];

    onChange({
      [key]: current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value],
    });
  };

  const sizeOptions = options.sizes.length
    ? options.sizes
    : SIZES.map((s) => ({ value: s, label: s }));

  const priceKey = `${filters.minPrice}-${filters.maxPrice}`;

  const selectedCount = (key) => filters[key].length;

  return (
    <aside
      aria-label="Product filters"
      className="
        relative flex min-h-0 flex-col
        overflow-hidden rounded-sm
        border border-[#e5e1d6]
        bg-[#fffefa]
        shadow-[0_3px_18px_rgba(40,45,35,0.04)]
        md:sticky md:top-24
        md:max-h-[calc(100vh-7rem)]
      "
    >
      {/* STICKY FILTER HEADER */}
      <div className="sticky top-0 z-20 shrink-0 border-b border-[#eae7df] bg-[#fffefa] px-5 py-5 md:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center bg-[#eeeee7] text-forest-900">
              <SlidersHorizontal size={17} strokeWidth={1.7} />
            </div>

            <div>
              <h2 className="font-display text-xl font-medium tracking-wide text-forest-900">
                Filters
              </h2>

              <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#929087]">
                Refine your selection
              </p>
            </div>
          </div>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#77776d] transition hover:text-forest-900"
            >
              <X size={13} />
              Clear ({activeCount})
            </button>
          )}
        </div>

        {activeCount > 0 && (
          <div className="mt-4 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#a68b52]" />

            <span className="text-xs text-muted">
              {activeCount} active filter{activeCount !== 1 ? "s" : ""}
            </span>
          </div>
        )}
      </div>

      {/* INDEPENDENT SCROLLABLE FILTER CONTENT */}
      <div
        className="
          min-h-0 flex-1
          overflow-y-auto overflow-x-hidden
          overscroll-contain
          px-5 pb-5 md:px-6
          [scrollbar-color:#c9c6bb_transparent]
          [scrollbar-width:thin]
        "
      >
        {/* CATEGORY */}
        <Section
          title="Category"
          defaultOpen={filters.category.length > 0}
          count={selectedCount("category")}
        >
          <CheckList
            options={options.categories}
            selected={filters.category}
            onToggle={(v) => toggle("category", v)}
          />
        </Section>

        {/* BRAND */}
        <Section
          title="Brand"
          defaultOpen={filters.brands.length > 0}
          count={selectedCount("brands")}
        >
          <CheckList
            options={options.brands}
            selected={filters.brands}
            onToggle={(v) => toggle("brands", v)}
          />
        </Section>

        {/* PRICE */}
        <Section
          title="Price range"
          defaultOpen={Boolean(filters.minPrice || filters.maxPrice)}
        >
          <PriceRange
            key={priceKey}
            filters={filters}
            bounds={options.price}
            onChange={onChange}
          />
        </Section>

        {/* SIZE */}
        <Section
          title="Size"
          defaultOpen={filters.sizes.length > 0}
          count={selectedCount("sizes")}
        >
          <div className="flex flex-wrap gap-2">
            {sizeOptions.map((option) => {
              const selected = filters.sizes.includes(option.value);

              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggle("sizes", option.value)}
                  className={`
                    flex min-w-11 cursor-pointer items-center justify-center
                    border px-3 py-2.5 text-xs font-semibold
                    transition-all duration-200
                    ${
                      selected
                        ? "border-forest-900 bg-forest-900 text-white"
                        : "border-[#dedbd1] bg-white text-[#55584f] hover:border-forest-900 hover:text-forest-900"
                    }
                  `}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </Section>

        {/* COLOUR */}
        <Section
          title="Colour"
          defaultOpen={filters.colours.length > 0}
          count={selectedCount("colours")}
        >
          {options.colours.length === 0 ? (
            <p className="text-sm text-muted">No colour options available.</p>
          ) : (
            <div className="grid grid-cols-4 gap-x-2 gap-y-4">
              {options.colours.map((option) => {
                const selected = filters.colours.includes(option.value);

                return (
                  <button
                    key={option.value}
                    type="button"
                    title={option.label}
                    aria-label={option.label}
                    aria-pressed={selected}
                    onClick={() => toggle("colours", option.value)}
                    className="group flex cursor-pointer flex-col items-center gap-2"
                  >
                    <span
                      className={`
                        flex size-9 items-center justify-center rounded-full
                        border transition-all duration-200
                        ${
                          selected
                            ? "border-forest-900 ring-2 ring-[#c9b77f] ring-offset-2"
                            : "border-[#e0ded5] group-hover:border-forest-900"
                        }
                      `}
                      style={{
                        background:
                          option.hex ||
                          HEX[option.label.toLowerCase()] ||
                          "#cccccc",
                      }}
                    >
                      {selected && (
                        <Check
                          size={15}
                          className={
                            ["white", "beige", "pink"].includes(
                              option.label.toLowerCase(),
                            )
                              ? "text-forest-900"
                              : "text-white"
                          }
                        />
                      )}
                    </span>

                    <span className="max-w-full truncate text-[10px] text-[#77776d]">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </Section>

        {/* RATINGS */}
        <Section
          title="Customer ratings"
          defaultOpen={Boolean(filters.minRating)}
        >
          <div className="space-y-1">
            {RATINGS.map((rating) => (
              <label
                key={rating}
                className="flex cursor-pointer items-center gap-3 rounded-sm py-2 text-sm text-[#55584f] transition hover:text-forest-900"
              >
                <input
                  type="radio"
                  name="rating"
                  checked={filters.minRating === String(rating)}
                  onChange={() => onChange({ minRating: String(rating) })}
                  className="size-4 accent-forest-900"
                />

                <span className="flex items-center gap-1">
                  {rating}

                  <Star size={14} className="fill-[#c6a85d] text-[#c6a85d]" />

                  <span className="text-muted">& above</span>
                </span>
              </label>
            ))}

            {filters.minRating && (
              <button
                type="button"
                onClick={() => onChange({ minRating: "" })}
                className="mt-2 cursor-pointer text-xs text-muted underline hover:text-forest-900"
              >
                Remove rating
              </button>
            )}
          </div>
        </Section>

        {/* SEASON */}
        <Section title="Season" defaultOpen={Boolean(filters.season)}>
          <div className="flex flex-wrap gap-2">
            {SEASONS.map((season) => {
              const selected = filters.season === season;

              return (
                <button
                  key={season}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    onChange({
                      season: selected ? "" : season,
                    })
                  }
                  className={`
                    cursor-pointer border px-3 py-2 text-xs
                    transition duration-200
                    ${
                      selected
                        ? "border-forest-900 bg-forest-900 text-white"
                        : "border-[#dedbd1] bg-white text-[#55584f] hover:border-forest-900"
                    }
                  `}
                >
                  {season}
                </button>
              );
            })}
          </div>
        </Section>

        {/* PET GENDER */}
        {filters.audience === "pets" && (
          <Section title="Pet gender" defaultOpen={Boolean(filters.petGender)}>
            <div className="space-y-2">
              {[
                ["M", "Male"],
                ["F", "Female"],
              ].map(([value, label]) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-[#55584f]"
                >
                  <input
                    type="radio"
                    name="petGender"
                    checked={filters.petGender === value}
                    onChange={() => onChange({ petGender: value })}
                    className="size-4 accent-forest-900"
                  />

                  {label}
                </label>
              ))}

              {filters.petGender && (
                <button
                  type="button"
                  onClick={() => onChange({ petGender: "" })}
                  className="mt-2 cursor-pointer text-xs text-muted underline hover:text-forest-900"
                >
                  Remove selection
                </button>
              )}
            </div>
          </Section>
        )}
      </div>
    </aside>
  );
}

export default FilterSidebar;
