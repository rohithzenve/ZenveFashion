import { useEffect, useState } from 'react'
import { fetchProductById } from '../api/productApi'

function useProductDetail(productId) {
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isCancelled = false

    setIsLoading(true)
    setErrorMessage('')
    setProduct(null)

    fetchProductById(productId)
      .then((data) => {
        if (isCancelled) return
        setProduct(data)
      })
      .catch(() => {
        if (isCancelled) return
        setErrorMessage('Unable to load this product. Please try again.')
      })
      .finally(() => {
        if (isCancelled) return
        setIsLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [productId])

  return { product, isLoading, errorMessage }
}

export default useProductDetail