export const PRODUCT_ENDPOINTS = {
  list: '/products',
  detail: (productId) => `/products/${productId}`,
}

export const PRODUCT_AUDIENCE_VALUES = ['men', 'women', 'pets', 'twin']

export const PRODUCT_TWIN_FOR_VALUES = ['men', 'women']

export const PRODUCT_PET_TYPE_VALUES = ['dog', 'kitten']

export const PRODUCT_CATEGORY_VALUES = [
  'accessories',
  'evening',
  'everyday',
  'festive',
  'monsoon',
  'party',
  'resort',
  'wedding',
  'winter',
  'workwear',
]

export const PRODUCT_SORT_VALUES = [
  'featured',
  'newest',
  'priceLowToHigh',
  'priceHighToLow',
]

export const PRODUCT_BADGE_VALUES = ['new', 'bestseller', 'twin edit']

export const PRODUCT_PET_CUT_VALUES = ['male', 'female']

export const DEFAULT_PRODUCT_QUERY = {
  page: 1,
  size: 12,
  category: 'all',
  audience: 'all',
  twinFor: 'all',
  petType: 'all',
  sort: 'featured',
}

export const buildProductQuery = ({
  page,
  size,
  category,
  audience,
  twinFor,
  petType,
  sort,
}) => {
  const params = { page, size, sort }

  if (category !== 'all') params.category = category
  if (audience !== 'all') params.audience = audience
  if (twinFor !== 'all') params.twinFor = twinFor
  if (petType !== 'all') params.petType = petType

  return params
}

export const sampleProductListResponse = {
  items: [
    {
      id: 2,
      name: 'Twin Ivory Kurta Duo',
      brand: 'Rana & Sons',
      image: 'https://example.com/images/product-2.jpg',
      price: 17999,
      discountPercent: 22,
      badge: 'new',
      category: 'festive',
      audience: 'twin',
      twinFor: 'men',
      petType: 'dog',
      colourCount: 3,
      rating: 4.5,
      createdAt: '2026-12-04',
    },
  ],
  totalItems: 29,
  totalPages: 2,
  page: 1,
}

export const sampleProductDetailResponse = {
  id: 2,
  name: 'Twin Ivory Kurta Duo',
  brand: 'Rana & Sons',
  image: 'https://example.com/images/product-2.jpg',
  price: 17999,
  discountPercent: 22,
  badge: 'new',
  category: 'festive',
  audience: 'twin',
  twinFor: 'men',
  petType: 'dog',
  colourCount: 3,
  rating: 4.5,
  createdAt: '2026-12-04',
  images: [
    'https://example.com/images/product-2.jpg',
    'https://example.com/images/product-2-2.jpg',
  ],
  description: 'A carefully finished piece made in limited runs.',
  humanSizes: ['S', 'M', 'L', 'XL'],
  petSizes: ['XS', 'S', 'M', 'L'],
  petCuts: ['male', 'female'],
  highlights: ['Hand-finished in limited runs'],
}