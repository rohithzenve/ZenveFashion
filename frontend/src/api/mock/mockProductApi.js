import mockProducts from './mockProducts'
import { getFinalPrice } from '../../utils/priceUtils'
import { normaliseProduct } from '../../utils/productUtils'

const defaultMockStockBySize = {
  XS: 4,
  S: 7,
  M: 12,
  L: 5,
  XL: 3,
  XXL: 6,
}

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

const toList = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean)
  if (typeof value === 'string' && value.trim() && value !== 'all') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return []
}

const sortProducts = (products, sort) => {
  const sortedProducts = [...products]

  if (sort === 'newest') {
    sortedProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } else if (sort === 'priceLowToHigh') {
    sortedProducts.sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
  } else if (sort === 'priceHighToLow') {
    sortedProducts.sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
  }

  return sortedProducts
}

const getDetailImage = (productId, number) =>
  `https://picsum.photos/seed/product-${productId}-${number}/600/750`

const buildSizeStocks = (product) => {
  if (product.sizeStocks.length > 0) return product.sizeStocks

  const colors = product.colors || []
  const colorList = colors.length > 0 ? colors : [{ name: '' }]
  const list = []

  if (product.humanSizes.length > 0 && product.petSizes.length > 0) {
    colorList.forEach((colorItem, colorIndex) => {
      product.humanSizes.forEach((humanSize) => {
        product.petSizes.forEach((petSize) => {
          const base = Math.min(
            defaultMockStockBySize[humanSize] ?? 8,
            defaultMockStockBySize[petSize] ?? 8,
          )
          list.push({
            color: colorItem.name,
            humanSize,
            petSize,
            stock: Math.max(1, base - colorIndex),
          })
        })
      })
    })
    return list
  }

  const allSizes = [...new Set([...product.humanSizes, ...product.petSizes])]
  colorList.forEach((colorItem, colorIndex) => {
    allSizes.forEach((size) => {
      const base = defaultMockStockBySize[size] ?? 8
      list.push({
        color: colorItem.name,
        size,
        stock: Math.max(1, base - colorIndex * 2),
      })
    })
  })

  return list
}

const buildProductDetail = (rawProduct) => {
  const product = normaliseProduct(rawProduct)
  const images =
    product.images.length > 1
      ? product.images
      : [
          product.image,
          getDetailImage(product.id, 2),
          getDetailImage(product.id, 3),
          getDetailImage(product.id, 4),
        ]

  return {
    ...product,
    images,
    sizeStocks: buildSizeStocks(product),
    description:
      product.description ||
      'A carefully finished piece made in limited runs. Soft on skin, easy to layer and made to last through the season.',
  }
}

export const getMockProducts = async ({
  page = 1,
  size = 20,
  category = 'all',
  audience = 'all',
  twinFor = 'all',
  petType = 'all',
  brands,
  sizes,
  colours,
  minPrice,
  maxPrice,
  minRating,
  sort = 'featured',
} = {}) => {
  await wait(400)

  const categoryList = toList(category).map((c) => c.toLowerCase())
  const brandList = toList(brands).map((b) => b.toLowerCase())
  const sizeList = toList(sizes).map((s) => s.toUpperCase())
  const colourList = toList(colours).map((c) => c.toLowerCase())
  const activeAudience = audience || 'all'
  const activeTwinFor = twinFor || 'all'
  const activePetType = petType || 'all'

  const filteredProducts = mockProducts
    .map(normaliseProduct)
    .filter((product) => {
      const matchesCategory =
        categoryList.length === 0 ||
        categoryList.includes((product.category || '').toLowerCase())
      const matchesAudience =
        activeAudience === 'all' || product.audience === activeAudience
      const matchesTwinFor =
        activeTwinFor === 'all' || product.twinFor === activeTwinFor
      const matchesPetType =
        activePetType === 'all' || product.petType === activePetType
      const matchesBrand =
        brandList.length === 0 ||
        brandList.includes((product.brand || '').toLowerCase())

      const productSizes = [
        ...(product.humanSizes || []),
        ...(product.petSizes || []),
      ].map((s) => s.toUpperCase())
      const matchesSize =
        sizeList.length === 0 || sizeList.some((s) => productSizes.includes(s))

      const productColours = (product.colors || []).map((c) =>
        (c.name || '').toLowerCase(),
      )
      const matchesColour =
        colourList.length === 0 ||
        colourList.some((c) => productColours.includes(c))

      const finalPrice = getFinalPrice(product)
      const matchesMinPrice =
        minPrice === undefined ||
        minPrice === '' ||
        finalPrice >= Number(minPrice)
      const matchesMaxPrice =
        maxPrice === undefined ||
        maxPrice === '' ||
        finalPrice <= Number(maxPrice)
      const matchesRating =
        minRating === undefined ||
        minRating === '' ||
        product.rating >= Number(minRating)

      return (
        matchesCategory &&
        matchesAudience &&
        matchesTwinFor &&
        matchesPetType &&
        matchesBrand &&
        matchesSize &&
        matchesColour &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesRating
      )
    })

  const sortedProducts = sortProducts(filteredProducts, sort)
  const startIndex = (page - 1) * size

  return {
    items: sortedProducts.slice(startIndex, startIndex + size),
    totalItems: sortedProducts.length,
    totalPages: Math.ceil(sortedProducts.length / size),
    page,
  }
}

export const getMockProductById = async (productId) => {
  await wait(300)

  const product = mockProducts.find(
    (item) => String(item.id ?? item.product_id) === String(productId),
  )

  return product ? buildProductDetail(product) : null
}