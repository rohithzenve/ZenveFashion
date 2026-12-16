import { useEffect, useState } from 'react'
import { fetchProducts } from '../api/productApi'

function useProducts({
  page,
  size,
  category,
  audience,
  sort,
  twinFor = 'all',
  petType = 'all',
}) {
  const [products, setProducts] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [totalItems, setTotalItems] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isCancelled = false

    setIsLoading(true)
    setErrorMessage('')

    fetchProducts({ page, size, category, audience, sort, twinFor, petType })
      .then((data) => {
        if (isCancelled) return
        setProducts(data.items)
        setTotalPages(data.totalPages)
        setTotalItems(data.totalItems)
      })
      .catch(() => {
        if (isCancelled) return
        setErrorMessage('Unable to load products. Please try again.')
      })
      .finally(() => {
        if (isCancelled) return
        setIsLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [page, size, category, audience, sort, twinFor, petType])

  return { products, totalPages, totalItems, isLoading, errorMessage }
}

export default useProducts