import { useCallback, useEffect, useState } from 'react'
import { fetchOrders } from '../api/orderApi'

const refreshInterval = 15000

function useOrders() {
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let isCancelled = false

    fetchOrders()
      .then((data) => {
        if (isCancelled) return
        setOrders(data)
        setErrorMessage('')
      })
      .catch(() => {
        if (isCancelled) return
        setErrorMessage('Unable to load your orders. Please try again.')
      })
      .finally(() => {
        if (isCancelled) return
        setIsLoading(false)
      })

    return () => {
      isCancelled = true
    }
  }, [reloadKey])

  useEffect(() => {
    const timer = setInterval(
      () => setReloadKey((previous) => previous + 1),
      refreshInterval,
    )

    return () => clearInterval(timer)
  }, [])

  const reload = useCallback(() => setReloadKey((previous) => previous + 1), [])

  return { orders, isLoading, errorMessage, reload }
}

export default useOrders