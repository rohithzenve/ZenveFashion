// import mockProducts from './mockProducts'
// import { getFinalPrice } from '../../utils/priceUtils'

// const humanSizes = ['S', 'M', 'L', 'XL', 'XXL']
// const dogSizes = ['XS', 'S', 'M', 'L']
// const kittenSizes = ['XS', 'S', 'M']
// const petCuts = ['male', 'female']

// const wait = (milliseconds) =>
//   new Promise((resolve) => setTimeout(resolve, milliseconds))

// const sortProducts = (products, sort) => {
//   const sortedProducts = [...products]

//   if (sort === 'newest') {
//     sortedProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//   } else if (sort === 'priceLowToHigh') {
//     sortedProducts.sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
//   } else if (sort === 'priceHighToLow') {
//     sortedProducts.sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
//   }

//   return sortedProducts
// }

// const getDetailImage = (productId, number) =>
//   `https://picsum.photos/seed/product-${productId}-${number}/600/750`

// const buildProductDetail = (product) => {
//   const isHumanOnly = product.audience === 'men' || product.audience === 'women'
//   const isPetOnly = product.audience === 'pets'

//   return {
//     ...product,
//     images: [
//       product.image,
//       getDetailImage(product.id, 2),
//       getDetailImage(product.id, 3),
//       getDetailImage(product.id, 4),
//     ],
//     description:
//       'A carefully finished piece made in limited runs. Soft on skin, easy to layer and made to last through the season.',
//     humanSizes: isPetOnly ? [] : humanSizes,
//     petSizes: isHumanOnly
//       ? []
//       : product.petType === 'kitten'
//         ? kittenSizes
//         : dogSizes,
//     petCuts: isHumanOnly ? [] : petCuts,
//     highlights: [
//       'Hand-finished in limited runs',
//       'Skin-friendly, tested fabrics',
//       'Machine washable on a gentle cycle',
//     ],
//   }
// }

// export const getMockProducts = async ({
//   page,
//   size,
//   category,
//   audience,
//   twinFor,
//   petType,
//   sort,
// }) => {
//   await wait(400)

//   const filteredProducts = mockProducts.filter((product) => {
//     const matchesCategory = category === 'all' || product.category === category
//     const matchesAudience = audience === 'all' || product.audience === audience
//     const matchesTwinFor = twinFor === 'all' || product.twinFor === twinFor
//     const matchesPetType = petType === 'all' || product.petType === petType

//     return matchesCategory && matchesAudience && matchesTwinFor && matchesPetType
//   })

//   const sortedProducts = sortProducts(filteredProducts, sort)
//   const startIndex = (page - 1) * size

//   return {
//     items: sortedProducts.slice(startIndex, startIndex + size),
//     totalItems: sortedProducts.length,
//     totalPages: Math.ceil(sortedProducts.length / size),
//     page,
//   }
// }

// export const getMockProductById = async (productId) => {
//   await wait(300)

//   const product = mockProducts.find((item) => item.id === Number(productId))

//   return product ? buildProductDetail(product) : null
// }
import mockProducts from './mockProducts'
import { getFinalPrice } from '../../utils/priceUtils'

const humanSizes = ['S', 'M', 'L', 'XL', 'XXL']
const dogSizes = ['XS', 'S', 'M', 'L', 'XL']
const kittenSizes = ['XS', 'S', 'M']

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

const getDetailImage = (productId, number) =>
  `https://picsum.photos/seed/product-${productId}-${number}/600/750`

const buildSpecifications = (product) => {
  const specs = [
    { label: 'Brand', value: product.brand },
    { label: 'Occasion', value: product.category },
    { label: 'Fabric', value: 'Breathable handloom blend with soft lining' },
    { label: 'Wash care', value: 'Gentle cold wash, dry in shade' },
    { label: 'Country of origin', value: 'India' },
  ]

  if (product.audience === 'pets' || product.audience === 'twin') {
    specs.push({
      label: 'Pet tailoring',
      value: 'Cut to chest girth with adjustable comfort fit',
    })
  }

  return specs
}

const buildProductDetail = (product) => {
  const isHumanOnly = product.audience === 'men' || product.audience === 'women'
  const isPetOnly = product.audience === 'pets'

  return {
    ...product,
    images: [
      product.image,
      getDetailImage(product.id, 2),
      getDetailImage(product.id, 3),
      getDetailImage(product.id, 4),
    ],
    description:
      'A carefully finished piece made in limited runs. Soft on skin, easy to layer and made to last through the season.',
    humanSizes: isPetOnly ? [] : humanSizes,
    petSizes: isHumanOnly
      ? []
      : product.petType === 'kitten'
        ? kittenSizes
        : dogSizes,
    petCuts: [],
    highlights: [
      'Hand-finished in limited runs',
      'Skin-friendly, tested fabrics',
      'Machine washable on a gentle cycle',
    ],
    specifications: buildSpecifications(product),
  }
}

export const getMockProducts = async ({
  page,
  size,
  category,
  audience,
  twinFor,
  petType,
  sort,
}) => {
  await wait(400)

  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const matchesAudience = audience === 'all' || product.audience === audience
    const matchesTwinFor = twinFor === 'all' || product.twinFor === twinFor
    const matchesPetType = petType === 'all' || product.petType === petType

    return matchesCategory && matchesAudience && matchesTwinFor && matchesPetType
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

  const product = mockProducts.find((item) => item.id === Number(productId))

  return product ? buildProductDetail(product) : null
}