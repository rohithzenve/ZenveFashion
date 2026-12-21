const getPlaceholder = (id) =>
  `https://picsum.photos/seed/category-${id}/200/200`

export const getCategoryImage = (id) => ({
  src: `/images/categories/${id}.jpg`,
  fallbackSrc: getPlaceholder(id),
})