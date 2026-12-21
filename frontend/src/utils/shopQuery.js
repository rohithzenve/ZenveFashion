const list = (sp, key) => (sp.get(key) || '').split(',').filter(Boolean)

// the URL is the single source of truth, so refresh and share links keep the filters
export const readFilters = (sp) => ({
  audience: sp.get('audience') || 'all',
  twinFor: sp.get('twinFor') || 'all',
  petType: sp.get('petType') || 'all',
  petGender: sp.get('petGender') || '',
  season: sp.get('season') || '',
  category: list(sp, 'category'),
  brands: list(sp, 'brands'),
  sizes: list(sp, 'sizes'),
  colours: list(sp, 'colours'),
  minPrice: sp.get('minPrice') || '',
  maxPrice: sp.get('maxPrice') || '',
  minRating: sp.get('minRating') || '',
  sort: sp.get('sort') || 'featured',
  page: Number(sp.get('page')) || 1,
})

export const countActive = (f) =>
  f.category.length + f.brands.length + f.sizes.length + f.colours.length +
  (f.season ? 1 : 0) + (f.petGender ? 1 : 0) + (f.minRating ? 1 : 0) +
  (f.minPrice || f.maxPrice ? 1 : 0)

export const applyChanges = (prev, changes) => {
  const next = new URLSearchParams(prev)
  for (const [key, value] of Object.entries(changes)) {
    const empty = value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)
    if (empty) next.delete(key)
    else next.set(key, Array.isArray(value) ? value.join(',') : String(value))
  }
  if (!('page' in changes)) next.delete('page')
  return next
}

export const FILTER_KEYS = ['category', 'brands', 'sizes', 'colours', 'season', 'petGender', 'minPrice', 'maxPrice', 'minRating']
