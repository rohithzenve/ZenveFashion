import { useState } from 'react'
import { ChevronDown, SlidersHorizontal, Star } from 'lucide-react'

const SEASONS = ['Summer', 'Monsoon', 'Winter']
const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const RATINGS = [4, 3, 2, 1]
const HEX = {
  black: '#111', white: '#fff', burgundy: '#6d1a2b', 'sage green': '#9caf88', navy: '#1b2a49',
  beige: '#d9c7a3', red: '#c0392b', blue: '#2f6fb5', green: '#2f7a4d', pink: '#e8a0b4', grey: '#999', gray: '#999',
}

function Section({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-t border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 text-left font-semibold text-forest-950"
      >
        {title}
        <ChevronDown size={18} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  )
}

function CheckList({ options, selected, onToggle }) {
  if (!options.length) return <p className="text-sm text-muted">No options for this selection.</p>
  return options.map((o) => (
    <label key={o.value} className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[15px]">
      <input
        type="checkbox"
        checked={selected.includes(o.value)}
        onChange={() => onToggle(o.value)}
        className="size-4 accent-forest-900"
      />
      <span className="flex-1">{o.label}</span>
      {o.count != null && <span className="text-xs text-muted">{o.count}</span>}
    </label>
  ))
}

function PriceRange({ filters, bounds, onChange }) {
  const [min, setMin] = useState(filters.minPrice)
  const [max, setMax] = useState(filters.maxPrice)
  const bad = min !== '' && max !== '' && Number(min) > Number(max)

  const apply = () => {
    if (!bad) onChange({ minPrice: min, maxPrice: max })
  }
  const box = 'w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900'

  return (
    <div>
      <div className="flex items-center gap-2">
        <input type="number" min="0" inputMode="numeric" aria-label="Minimum price" placeholder={bounds.min ? `₹${bounds.min}` : 'Min'} value={min} onChange={(e) => setMin(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && apply()} className={box} />
        <span className="text-muted">to</span>
        <input type="number" min="0" inputMode="numeric" aria-label="Maximum price" placeholder={bounds.max ? `₹${bounds.max}` : 'Max'} value={max} onChange={(e) => setMax(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && apply()} className={box} />
      </div>
      {bad && <p className="mt-2 text-sm text-red-700">Minimum is higher than maximum.</p>}
      <button type="button" onClick={apply} disabled={bad} className="mt-3 w-full rounded-sm bg-forest-900 py-2 text-sm font-semibold text-gold-400 disabled:opacity-50">
        Apply
      </button>
    </div>
  )
}

function FilterSidebar({ filters, options, onChange, onClear, activeCount }) {
  const toggle = (key, value) => {
    const current = filters[key]
    onChange({ [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value] })
  }
  const sizeOptions = options.sizes.length ? options.sizes : SIZES.map((s) => ({ value: s, label: s }))
  const priceKey = `${filters.minPrice}-${filters.maxPrice}`

  return (
    <div className="rounded-md border border-line bg-white px-5 pt-4 shadow-sm">
      <div className="flex items-center justify-between pb-4">
        <h2 className="flex items-center gap-3 font-semibold tracking-wide text-forest-950">
          <SlidersHorizontal size={20} /> FILTERS
        </h2>
        {activeCount > 0 && (
          <button type="button" onClick={onClear} className="text-sm text-muted underline">Clear all ({activeCount})</button>
        )}
      </div>

      <Section title="Category" defaultOpen={filters.category.length > 0}>
        <CheckList options={options.categories} selected={filters.category} onToggle={(v) => toggle('category', v)} />
      </Section>

      <Section title="Brand" defaultOpen={filters.brands.length > 0}>
        <CheckList options={options.brands} selected={filters.brands} onToggle={(v) => toggle('brands', v)} />
      </Section>

      <Section title="Price range" defaultOpen={Boolean(filters.minPrice || filters.maxPrice)}>
        <PriceRange key={priceKey} filters={filters} bounds={options.price} onChange={onChange} />
      </Section>

      <Section title="Size" defaultOpen={filters.sizes.length > 0}>
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((o) => (
            <button
              key={o.value}
              type="button"
              aria-pressed={filters.sizes.includes(o.value)}
              onClick={() => toggle('sizes', o.value)}
              className={`min-w-11 rounded-sm border px-3 py-1.5 text-sm ${filters.sizes.includes(o.value) ? 'border-forest-900 bg-forest-900 text-white' : 'border-line hover:border-forest-900'}`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Colour" defaultOpen={filters.colours.length > 0}>
        {options.colours.length === 0 && <p className="text-sm text-muted">No options for this selection.</p>}
        <div className="flex flex-wrap gap-3">
          {options.colours.map((o) => {
            const on = filters.colours.includes(o.value)
            return (
              <button key={o.value} type="button" title={o.label} aria-label={o.label} aria-pressed={on} onClick={() => toggle('colours', o.value)} className="grid gap-1 text-center text-xs">
                <span className={`mx-auto size-8 rounded-full border-2 ${on ? 'border-gold-400 ring-2 ring-forest-900' : 'border-line'}`} style={{ background: o.hex || HEX[o.label.toLowerCase()] || '#ccc' }} />
                {o.label}
              </button>
            )
          })}
        </div>
      </Section>

      <Section title="Customer ratings" defaultOpen={Boolean(filters.minRating)}>
        {RATINGS.map((r) => (
          <label key={r} className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[15px]">
            <input type="radio" name="rating" checked={filters.minRating === String(r)} onChange={() => onChange({ minRating: r })} className="size-4 accent-forest-900" />
            {r}<Star size={14} className="fill-gold-400 text-gold-400" /> & above
          </label>
        ))}
      </Section>

      <Section title="Season" defaultOpen={Boolean(filters.season)}>
        <div className="flex flex-wrap gap-2">
          {SEASONS.map((s) => (
            <button key={s} type="button" aria-pressed={filters.season === s} onClick={() => onChange({ season: filters.season === s ? '' : s })}
              className={`rounded-sm border px-3 py-1.5 text-sm ${filters.season === s ? 'border-forest-900 bg-forest-900 text-white' : 'border-line hover:border-forest-900'}`}>
              {s}
            </button>
          ))}
        </div>
      </Section>

      {filters.audience === 'pets' && (
        <Section title="Pet gender" defaultOpen={Boolean(filters.petGender)}>
          {[['M', 'Male'], ['F', 'Female']].map(([v, label]) => (
            <label key={v} className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[15px]">
              <input type="radio" name="petGender" checked={filters.petGender === v} onChange={() => onChange({ petGender: v })} className="size-4 accent-forest-900" />
              {label}
            </label>
          ))}
        </Section>
      )}
    </div>
  )
}

export default FilterSidebar
