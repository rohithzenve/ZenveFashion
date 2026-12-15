import mockProducts from './mockProducts'
import { getFinalPrice } from '../../utils/priceUtils'

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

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

export const getMockProducts = async ({
  page,
  size,
  category,
  audience,
  sort,
}) => {
  await wait(400)

  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const matchesAudience = audience === 'all' || product.audience === audience
    return matchesCategory && matchesAudience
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