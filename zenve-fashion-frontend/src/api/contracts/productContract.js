export const PRODUCT_ENDPOINTS = {
  list: '/products',
}

export const PRODUCT_AUDIENCE_VALUES = ['people', 'pets', 'twin']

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

export const DEFAULT_PRODUCT_QUERY = {
  page: 1,
  size: 12,
  category: 'all',
  audience: 'all',
  sort: 'featured',
}

export const buildProductQuery = ({ page, size, category, audience, sort }) => {
  const params = { page, size, sort }

  if (category !== 'all') params.category = category
  if (audience !== 'all') params.audience = audience

  return params
}

export const sampleProductListResponse = {
  items: [
    {
      id: 1,
      name: 'Champagne Sequin Anarkali',
      brand: 'House of Kavya',
      image: 'https://example.com/images/product-1.jpg',
      price: 34999,
      discountPercent: 20,
      badge: 'new',
      category: 'wedding',
      audience: 'people',
      colourCount: 3,
      rating: 4.8,
      createdAt: '2026-12-05',
    },
  ],
  totalItems: 26,
  totalPages: 2,
  page: 1,
}