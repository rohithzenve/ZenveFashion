import { useContext } from 'react'
import { AddressContext } from '../context/addressContext'

function useAddresses() {
  const context = useContext(AddressContext)

  if (!context) {
    throw new Error('useAddresses must be used inside AddressProvider')
  }

  return context
}

export default useAddresses