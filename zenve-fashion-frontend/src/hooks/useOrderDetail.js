import { useCallback, useEffect, useState } from 'react'
import { fetchOrderById } from '../api/orderApi'

const refreshInterval = 15000

function useOrderDetail(orderId) {
  const [order, setOrder] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let isCancelled = false

    fetchOrderById(orderId)
      .then((data) => {
        if (isCancelled) return
        setOrder(data)
        setErrorMessage('')
      })
      .catch(() => {
        if (isCancelled) return
        setErrorMessage('Unable to load this order. Please try again.')
      })
      .finally(() => {
        if (isCancelled) return
        setIsLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [orderId, reloadKey])

  useEffect(() => {
    const timer = setInterval(
      () => setReloadKey((previous) => previous + 1),
      refreshInterval,
    )

    return () => clearInterval(timer)
  }, [])

  const reload = useCallback(() => setReloadKey((previous) => previous + 1), [])

  return { order, isLoading, errorMessage, reload }
}

export default useOrderDetail