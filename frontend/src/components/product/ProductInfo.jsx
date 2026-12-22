// import { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { Check, MapPin, Star, Truck } from 'lucide-react'
// import useCart from '../../hooks/useCart'
// import useAddresses from '../../hooks/useAddresses'
// import { fetchProductReviews } from '../../api/reviewApi'
// import { getDeliveryEstimate } from '../../utils/deliveryUtils'
// import { formatPrice, getFinalPrice } from '../../utils/priceUtils'
// import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'
// import OptionSelector from '../common/OptionSelector'
// import QuantityStepper from '../common/QuantityStepper'
// import AddressDrawer from '../address/AddressDrawer'
// import HumanSizeChart from './HumanSizeChart'
// import PetFitFinder from './PetFitFinder'
// import ProductReviewsSection from './ProductReviewsSection'

// const toOptions = (values) =>
//   values.map((value) => ({ value, label: value }))

// function ProductInfo({ product }) {
//   const navigate = useNavigate()
//   const { addItem } = useCart()
//   const { selectedAddress } = useAddresses()
//   const [humanSize, setHumanSize] = useState('')
//   const [petSize, setPetSize] = useState('')
//   const [petCut, setPetCut] = useState('')
//   const [quantity, setQuantity] = useState(1)
//   const [errors, setErrors] = useState({})
//   const [isAdded, setIsAdded] = useState(false)
//   const [isAddressDrawerOpen, setIsAddressDrawerOpen] = useState(false)
//   const [reviewData] = useState(() => fetchProductReviews(product))

//   const hasDiscount = product.discountPercent > 0
//   const deliveryEstimate = getDeliveryEstimate(selectedAddress?.pincode)
//   const petCutOptions = product.petCuts.map((cut) => ({
//     value: cut,
//     label: `${cut === 'male' ? 'Male' : 'Female'} ${product.petType}`,
//   }))

//   const selectOption = (setter, errorKey) => (value) => {
//     setter(value)
//     setIsAdded(false)
//     setErrors((previous) => ({ ...previous, [errorKey]: '' }))
//   }

//   const handleQuantityChange = (value) => {
//     setQuantity(value)
//     setIsAdded(false)
//   }

//   const validateSelection = () => {
//     const nextErrors = {}

//     if (product.humanSizes.length > 0 && !humanSize) {
//       nextErrors.humanSize = 'Select a size'
//     }
//     if (product.petSizes.length > 0 && !petSize) {
//       nextErrors.petSize = 'Select a pet size'
//     }
//     if (product.petCuts.length > 0 && !petCut) {
//       nextErrors.petCut = 'Select a pet cut'
//     }

//     setErrors(nextErrors)
//     return Object.keys(nextErrors).length === 0
//   }

//   const buildCartItem = () => ({
//     lineId: [product.id, humanSize, petSize, petCut].join('-'),
//     productId: product.id,
//     name: product.name,
//     brand: product.brand,
//     image: product.image,
//     price: product.price,
//     discountPercent: product.discountPercent,
//     quantity,
//     size: humanSize,
//     petSize,
//     petType: product.petType || '',
//     petCut,
//   })

//   const handleAddToBag = () => {
//     if (!validateSelection()) return

//     addItem(buildCartItem())
//     setIsAdded(true)
//   }

//   const handleBuyNow = () => {
//     if (!validateSelection()) return

//     addItem(buildCartItem())
//     navigate('/bag')
//   }

//   return (
//     <div>
//       <p className="text-xs uppercase tracking-[0.2em] text-muted">
//         {product.brand} · {product.category}
//       </p>

//       <h1 className="mt-2 font-display text-4xl font-medium leading-tight text-forest-900 md:text-[44px]">
//         {product.name}
//       </h1>

//       <div className="mt-3 flex flex-wrap items-center gap-3">
//         <a
//           href="#reviews"
//           className="inline-flex items-center gap-1 rounded-sm bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white"
//         >
//           {reviewData.summary.averageRating}
//           <Star size={11} className="fill-white" />
//         </a>
//         <a href="#reviews" className="text-sm text-forest-900 underline">
//           {reviewData.summary.totalReviews} reviews
//         </a>
//         <span className="text-sm text-muted">
//           · {product.colourCount} colours available
//         </span>
//       </div>

//       <div className="mt-5 flex flex-wrap items-baseline gap-x-3">
//         <span className="text-3xl font-semibold text-forest-900">
//           {formatPrice(getFinalPrice(product))}
//         </span>
//         {hasDiscount && (
//           <>
//             <span className="text-lg text-muted line-through">
//               {formatPrice(product.price)}
//             </span>
//             <span className="font-semibold text-emerald-700">
//               {product.discountPercent}% off
//             </span>
//           </>
//         )}
//       </div>
//       <p className="text-xs text-muted">Inclusive of all taxes</p>

//       <p className="mt-5 text-muted">{product.description}</p>

//       <div className="mt-6 space-y-5 border-t border-line pt-6">
//         {product.humanSizes.length > 0 && (
//           <div className="space-y-3">
//             <OptionSelector
//               label="Size"
//               options={toOptions(product.humanSizes)}
//               selectedValue={humanSize}
//               onChange={selectOption(setHumanSize, 'humanSize')}
//               errorMessage={errors.humanSize}
//             />
//             <HumanSizeChart
//               audience={product.audience}
//               twinFor={product.twinFor}
//             />
//           </div>
//         )}

//         {product.petSizes.length > 0 && (
//           <div className="space-y-4">
//             <OptionSelector
//               label="Pet size"
//               options={toOptions(product.petSizes)}
//               selectedValue={petSize}
//               onChange={selectOption(setPetSize, 'petSize')}
//               errorMessage={errors.petSize}
//             />
//             <PetFitFinder
//               availableSizes={product.petSizes}
//               selectedSize={petSize}
//               onUseSize={selectOption(setPetSize, 'petSize')}
//             />
//           </div>
//         )}

//         {product.petCuts.length > 0 && (
//           <OptionSelector
//             label="Pet cut"
//             options={petCutOptions}
//             selectedValue={petCut}
//             onChange={selectOption(setPetCut, 'petCut')}
//             errorMessage={errors.petCut}
//           />
//         )}

//         <div>
//           <p className="mb-2 text-sm font-medium text-forest-900">Quantity</p>
//           <QuantityStepper value={quantity} onChange={handleQuantityChange} />
//         </div>
//       </div>

//       <div className="mt-7 grid gap-3 sm:grid-cols-2">
//         <button
//           type="button"
//           onClick={handleAddToBag}
//           className={`${primaryButton} w-full`}
//         >
//           Add to bag
//         </button>
//         <button
//           type="button"
//           onClick={handleBuyNow}
//           className={`${outlineDarkButton} w-full`}
//         >
//           Buy now
//         </button>
//       </div>

//       {isAdded && (
//         <p className="mt-3 flex items-center gap-2 text-sm text-emerald-700">
//           <Check size={16} />
//           Added to your bag.
//           <Link to="/bag" className="font-medium underline">
//             View bag
//           </Link>
//         </p>
//       )}

//       <button
//         type="button"
//         onClick={() => setIsAddressDrawerOpen(true)}
//         className="mt-6 flex w-full items-start justify-between gap-3 rounded-sm border border-line bg-ivory/60 p-4 text-left transition hover:border-forest-900"
//       >
//         <div className="flex items-start gap-3">
//           <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" />
//           <div>
//             <p className="text-sm font-medium text-forest-900">
//               {selectedAddress
//                 ? `Deliver to ${selectedAddress.fullName} — ${selectedAddress.city}, ${selectedAddress.pincode}`
//                 : 'Select delivery location'}
//             </p>
//             <p className="mt-1 text-xs text-emerald-700">
//               Estimated delivery by {deliveryEstimate.formattedDate}
//             </p>
//           </div>
//         </div>
//         <span className="shrink-0 text-xs font-semibold text-forest-900 underline">
//           Change
//         </span>
//       </button>

//       <div className="mt-7 space-y-3 border-t border-line pt-6 text-sm">
//         <p className="flex items-center gap-3 text-forest-900">
//           <Truck size={18} className="text-gold-400" />
//           Complimentary delivery above ₹3,000
//         </p>
//         <ul className="space-y-2">
//           {product.highlights.map((highlight) => (
//             <li key={highlight} className="flex items-start gap-3 text-muted">
//               <Check size={16} className="mt-0.5 shrink-0 text-gold-400" />
//               {highlight}
//             </li>
//           ))}
//         </ul>
//       </div>

//       {product.specifications && (
//         <div className="mt-7 border-t border-line pt-6">
//           <h2 className="font-display text-2xl font-medium text-forest-900">
//             Product specifications
//           </h2>
//           <dl className="mt-3 divide-y divide-line border border-line bg-white text-sm">
//             {product.specifications.map((spec) => (
//               <div
//                 key={spec.label}
//                 className="grid grid-cols-3 gap-3 px-4 py-2.5"
//               >
//                 <dt className="text-muted">{spec.label}</dt>
//                 <dd className="col-span-2 font-medium text-forest-900">
//                   {spec.value}
//                 </dd>
//               </div>
//             ))}
//           </dl>
//         </div>
//       )}

//       <ProductReviewsSection product={product} reviewData={reviewData} />

//       {isAddressDrawerOpen && (
//         <AddressDrawer onClose={() => setIsAddressDrawerOpen(false)} />
//       )}
//     </div>
//   )
// }

// export default ProductInfo
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, MapPin, ShieldCheck, Star, Truck } from 'lucide-react'
import useCart from '../../hooks/useCart'
import useAddresses from '../../hooks/useAddresses'
import { fetchProductReviews } from '../../api/reviewApi'
import { getDeliveryEstimate } from '../../utils/deliveryUtils'
import { formatPrice, getFinalPrice } from '../../utils/priceUtils'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'
import OptionSelector from '../common/OptionSelector'
import QuantityStepper from '../common/QuantityStepper'
import AddressDrawer from '../address/AddressDrawer'
import HumanSizeChart from './HumanSizeChart'
import PetFitFinder from './PetFitFinder'
import ProductReviewsSection from './ProductReviewsSection'

const toOptions = (values) =>
  values.map((value) => ({ value, label: value }))

function ProductInfo({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { selectedAddress } = useAddresses()
  const colors = product.colors || []
  const [selectedColor, setSelectedColor] = useState(
    () => product.color || colors[0]?.name || '',
  )
  const [humanSize, setHumanSize] = useState('')
  const [petSize, setPetSize] = useState('')
  const [petCut, setPetCut] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [errors, setErrors] = useState({})
  const [isAdded, setIsAdded] = useState(false)
  const [isAddressDrawerOpen, setIsAddressDrawerOpen] = useState(false)
  const [localReviewData] = useState(() => fetchProductReviews(product))

  const reviewData = product.ratingSummary
    ? { reviews: localReviewData.reviews, summary: product.ratingSummary }
    : localReviewData

  const hasDiscount = product.discountPercent > 0
  const deliveryEstimate = getDeliveryEstimate(selectedAddress?.pincode)
  const petCutOptions = product.petCuts.map((cut) => ({
    value: cut,
    label: `${cut === 'male' ? 'Male' : 'Female'} ${product.petType}`,
  }))

  const selectOption = (setter, errorKey) => (value) => {
    setter(value)
    setIsAdded(false)
    setErrors((previous) => ({ ...previous, [errorKey]: '' }))
  }

  const handleQuantityChange = (value) => {
    setQuantity(value)
    setIsAdded(false)
  }

  const validateSelection = () => {
    const nextErrors = {}

    if (colors.length > 0 && !selectedColor) {
      nextErrors.color = 'Select a colour'
    }
    if (product.humanSizes.length > 0 && !humanSize) {
      nextErrors.humanSize = 'Select a size'
    }
    if (product.petSizes.length > 0 && !petSize) {
      nextErrors.petSize = 'Select a pet size'
    }
    if (product.petCuts.length > 0 && !petCut) {
      nextErrors.petCut = 'Select a pet cut'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const buildCartItem = () => ({
    lineId: [product.id, selectedColor, humanSize, petSize, petCut].join('-'),
    productId: product.id,
    name: product.name,
    brand: product.brand,
    image: product.image,
    price: product.price,
    discountPercent: product.discountPercent,
    quantity,
    color: selectedColor,
    size: humanSize,
    petSize,
    petType: product.petType || '',
    petCut,
  })

  const handleAddToBag = () => {
    if (!validateSelection()) return

    addItem(buildCartItem())
    setIsAdded(true)
  }

  const handleBuyNow = () => {
    if (!validateSelection()) return

    addItem(buildCartItem())
    navigate('/bag')
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {product.brand} · {product.category}
        </p>
        {product.assuredBadge && (
          <span className="inline-flex items-center gap-1 rounded-sm bg-forest-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
            <ShieldCheck size={11} />
            Zenve Assured
          </span>
        )}
      </div>

      <h1 className="mt-2 font-display text-4xl font-medium leading-tight text-forest-900 md:text-[44px]">
        {product.name}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <a
          href="#reviews"
          className="inline-flex items-center gap-1 rounded-sm bg-emerald-700 px-2 py-0.5 text-xs font-semibold text-white"
        >
          {reviewData.summary.averageRating}
          <Star size={11} className="fill-white" />
        </a>
        <a href="#reviews" className="text-sm text-forest-900 underline">
          {reviewData.summary.totalRatings
            ? `${reviewData.summary.totalRatings} ratings · ${reviewData.summary.totalReviews} reviews`
            : `${reviewData.summary.totalReviews} reviews`}
        </a>
        <span className="text-sm text-muted">
          · {product.colourCount} colours available
        </span>
      </div>

      {product.offerTag && (
        <p className="mt-3 inline-block rounded-sm bg-ivory px-2.5 py-1 text-xs font-semibold text-emerald-700">
          {product.offerTag}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-baseline gap-x-3">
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
        {colors.length > 0 && (
          <div>
            <p className="mb-2.5 text-sm font-medium text-forest-900">
              Colour:{' '}
              <span className="font-semibold text-forest-900">
                {selectedColor}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {colors.map((colorItem) => {
                const isSelected = selectedColor === colorItem.name
                return (
                  <button
                    key={colorItem.name}
                    type="button"
                    onClick={() =>
                      selectOption(setSelectedColor, 'color')(colorItem.name)
                    }
                    className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? 'border-forest-900 bg-ivory text-forest-900'
                        : 'border-line bg-white text-muted hover:border-forest-900'
                    }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-black/15"
                      style={{ backgroundColor: colorItem.hex }}
                    />
                    <span>{colorItem.name}</span>
                  </button>
                )
              })}
            </div>
            {errors.color && (
              <p className="mt-1.5 text-xs text-red-600">{errors.color}</p>
            )}
          </div>
        )}

        {product.humanSizes.length > 0 && (
          <div className="space-y-3">
            <OptionSelector
              label="Size"
              options={toOptions(product.humanSizes)}
              selectedValue={humanSize}
              onChange={selectOption(setHumanSize, 'humanSize')}
              errorMessage={errors.humanSize}
            />
            <HumanSizeChart
              audience={product.audience}
              twinFor={product.twinFor}
            />
          </div>
        )}

        {product.petSizes.length > 0 && (
          <div className="space-y-4">
            <OptionSelector
              label="Pet size"
              options={toOptions(product.petSizes)}
              selectedValue={petSize}
              onChange={selectOption(setPetSize, 'petSize')}
              errorMessage={errors.petSize}
            />
            <PetFitFinder
              availableSizes={product.petSizes}
              selectedSize={petSize}
              onUseSize={selectOption(setPetSize, 'petSize')}
            />
          </div>
        )}

        {product.petCuts.length > 0 && (
          <OptionSelector
            label="Pet cut"
            options={petCutOptions}
            selectedValue={petCut}
            onChange={selectOption(setPetCut, 'petCut')}
            errorMessage={errors.petCut}
          />
        )}

        <div>
          <p className="mb-2 text-sm font-medium text-forest-900">Quantity</p>
          <QuantityStepper value={quantity} onChange={handleQuantityChange} />
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleAddToBag}
          className={`${primaryButton} w-full`}
        >
          Add to bag
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          className={`${outlineDarkButton} w-full`}
        >
          Buy now
        </button>
      </div>

      {isAdded && (
        <p className="mt-3 flex items-center gap-2 text-sm text-emerald-700">
          <Check size={16} />
          Added to your bag.
          <Link to="/bag" className="font-medium underline">
            View bag
          </Link>
        </p>
      )}

      <button
        type="button"
        onClick={() => setIsAddressDrawerOpen(true)}
        className="mt-6 flex w-full items-start justify-between gap-3 rounded-sm border border-line bg-ivory/60 p-4 text-left transition hover:border-forest-900"
      >
        <div className="flex items-start gap-3">
          <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" />
          <div>
            <p className="text-sm font-medium text-forest-900">
              {selectedAddress
                ? `Deliver to ${selectedAddress.fullName} — ${selectedAddress.city}, ${selectedAddress.pincode}`
                : 'Select delivery location'}
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              Estimated delivery by {deliveryEstimate.formattedDate}
            </p>
          </div>
        </div>
        <span className="shrink-0 text-xs font-semibold text-forest-900 underline">
          Change
        </span>
      </button>

      <div className="mt-7 space-y-3 border-t border-line pt-6 text-sm">
        <p className="flex items-center gap-3 text-forest-900">
          <Truck size={18} className="text-gold-400" />
          {product.freeDelivery
            ? 'Free delivery on this item'
            : 'Complimentary delivery above ₹3,000'}
        </p>
        {product.sellerName && (
          <p className="text-xs text-muted">
            Sold by{' '}
            <span className="font-medium text-forest-900">
              {product.sellerName}
            </span>
            {product.sellerRating ? ` · ${product.sellerRating} ★ Seller` : ''}
            {product.codAvailable ? ' · Cash on Delivery available' : ''}
          </p>
        )}
        <ul className="space-y-2">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-3 text-muted">
              <Check size={16} className="mt-0.5 shrink-0 text-gold-400" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {product.specifications && (
        <div className="mt-7 border-t border-line pt-6">
          <h2 className="font-display text-2xl font-medium text-forest-900">
            Product specifications
          </h2>
          <dl className="mt-3 divide-y divide-line border border-line bg-white text-sm">
            {product.specifications.map((spec) => (
              <div
                key={spec.label}
                className="grid grid-cols-3 gap-3 px-4 py-2.5"
              >
                <dt className="text-muted">{spec.label}</dt>
                <dd className="col-span-2 font-medium text-forest-900">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <ProductReviewsSection product={product} reviewData={reviewData} />

      {isAddressDrawerOpen && (
        <AddressDrawer onClose={() => setIsAddressDrawerOpen(false)} />
      )}
    </div>
  )
}

export default ProductInfo