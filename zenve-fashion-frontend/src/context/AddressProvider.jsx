import { useEffect, useState } from 'react'
import { AddressContext } from './addressContext'

const addressesKey = 'savedAddresses'
const selectedAddressKey = 'selectedAddressId'

const readStoredValue = (key, fallback) => {
  try {
    const storedValue = localStorage.getItem(key)
    return storedValue ? JSON.parse(storedValue) : fallback
  } catch {
    return fallback
  }
}

const writeStoredValue = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    return
  }
}

function AddressProvider({ children }) {
  const [addresses, setAddresses] = useState(() =>
    readStoredValue(addressesKey, []),
  )
  const [selectedAddressId, setSelectedAddressId] = useState(() =>
    readStoredValue(selectedAddressKey, null),
  )

  useEffect(() => {
    writeStoredValue(addressesKey, addresses)
  }, [addresses])

  useEffect(() => {
    writeStoredValue(selectedAddressKey, selectedAddressId)
  }, [selectedAddressId])

  const selectedAddress =
    addresses.find((address) => address.id === selectedAddressId) ||
    addresses[0] ||
    null

  const addAddress = (values) => {
    const newAddress = { ...values, id: Date.now().toString() }
    setAddresses((previous) => [...previous, newAddress])
    setSelectedAddressId(newAddress.id)
  }

  const updateAddress = (addressId, values) => {
    setAddresses((previous) =>
      previous.map((address) =>
        address.id === addressId ? { ...address, ...values } : address,
      ),
    )
  }

  const deleteAddress = (addressId) => {
    setAddresses((previous) =>
      previous.filter((address) => address.id !== addressId),
    )
  }

  const selectAddress = (addressId) => setSelectedAddressId(addressId)

  const value = {
    addresses,
    selectedAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    selectAddress,
  }

  return (
    <AddressContext.Provider value={value}>{children}</AddressContext.Provider>
  )
}

export default AddressProvider