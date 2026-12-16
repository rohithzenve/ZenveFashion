import { useState } from 'react'
import { Check, Star, Truck } from 'lucide-react'
import { formatPrice, getFinalPrice } from '../../utils/priceUtils'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'
import OptionSelector from '../common/OptionSelector'
import QuantityStepper from '../common/QuantityStepper'

const toOptions = (values) =>
  values.map((value) => ({ value, label: value }))

function ProductInfo({ product }) {
  const [humanSize, setHumanSize] = useState('')
  const [petSize, setPetSize] = useState('')
  const [petCut, setPetCut] = useState('')
  const [quantity, setQuantity] = useState(1)

  const hasDiscount = product.discountPercent > 0
  const petCutOptions = product.petCuts.map((cut) => ({
    value: cut,
    label: `${cut === 'male' ? 'Male' : 'Female'} ${product.petType}`,
  }))

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-muted">
        {product.brand} · {product.category}
      </p>

      <h1 className="mt-2 font-display text-4xl font-medium leading-tight text-forest-900 md:text-[44px]">
        {product.name}
      </h1>

      <div className="mt-3 flex items-center gap-3">
        <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white">
          {product.rating}
          <Star size={11} className="fill-white" />
        </span>
        <span className="text-sm text-muted">
          {product.colourCount} colours available
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
        <span className="text-3xl font-semibold text-forest-900">
          {formatPrice(getFinalPrice(product))}
        </span>
        {hasDiscount && (
          <>
            <span className="text-lg text-muted line-through">
              {formatPrice(product.price)}
            </span>
            <span className="font-semibold text-emerald-700">
              {product.discountPercent}% off
            </span>
          </>
        )}
      </div>
      <p className="text-xs text-muted">Inclusive of all taxes</p>

      <p className="mt-5 text-muted">{product.description}</p>

      <div className="mt-6 space-y-5 border-t border-line pt-6">
        <OptionSelector
          label="Size"
          options={toOptions(product.humanSizes)}
          selectedValue={humanSize}
          onChange={setHumanSize}
        />
        <OptionSelector
          label="Pet size"
          options={toOptions(product.petSizes)}
          selectedValue={petSize}
          onChange={setPetSize}
        />
        <OptionSelector
          label="Pet cut"
          options={petCutOptions}
          selectedValue={petCut}
          onChange={setPetCut}
        />

        <div>
          <p className="mb-2 text-sm font-medium text-forest-900">Quantity</p>
          <QuantityStepper value={quantity} onChange={setQuantity} />
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button type="button" className={`${primaryButton} w-full`}>
          Add to bag
        </button>
        <button type="button" className={`${outlineDarkButton} w-full`}>
          Buy now
        </button>
      </div>

      <div className="mt-7 space-y-3 border-t border-line pt-6 text-sm">
        <p className="flex items-center gap-3 text-forest-900">
          <Truck size={18} className="text-gold-400" />
          Complimentary delivery above ₹3,000
        </p>
        <ul className="space-y-2">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3 text-muted">
              <Check size={16} className="mt-0.5 shrink-0 text-gold-400" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ProductInfo