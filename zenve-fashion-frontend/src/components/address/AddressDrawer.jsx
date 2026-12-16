import { useEffect, useState } from 'react'
import { ArrowLeft, MapPin, Plus, X } from 'lucide-react'
import useAddresses from '../../hooks/useAddresses'
import { primaryButton } from '../../utils/uiStyles'
import AddressCard from './AddressCard'
import AddressForm from './AddressForm'

function AddressDrawer({ onClose }) {
  const {
    addresses,
    selectedAddress,
    addAddress,
    updateAddress,
    deleteAddress,
    selectAddress,
  } = useAddresses()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const openNewForm = () => {
    setEditingAddress(null)
    setIsFormOpen(true)
  }

  const openEditForm = (address) => {
    setEditingAddress(address)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setEditingAddress(null)
    setIsFormOpen(false)
  }

  const handleFormSubmit = (values) => {
    if (editingAddress) {
      updateAddress(editingAddress.id, values)
    } else {
      addAddress(values)
    }
    closeForm()
  }

  const handleSelect = (addressId) => {
    selectAddress(addressId)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close address panel"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in cursor-default bg-forest-950/50"
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-3">
            {isFormOpen && (
              <button
                type="button"
                aria-label="Back to saved addresses"
                onClick={closeForm}
                className="text-forest-900"
              >
                <ArrowLeft size={20} />
              </button>
            )}
            <div>
              <h2 className="font-display text-2xl font-semibold text-forest-900">
                {isFormOpen
                  ? editingAddress
                    ? 'Edit address'
                    : 'Add new address'
                  : 'Delivery address'}
              </h2>
              {!isFormOpen && (
                <p className="text-xs text-muted">
                  Select where we should deliver your order.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="text-forest-900"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {isFormOpen ? (
            <AddressForm
              initialValues={editingAddress}
              submitLabel={editingAddress ? 'Update address' : 'Save address'}
              onSubmit={handleFormSubmit}
              onCancel={closeForm}
            />
          ) : addresses.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <MapPin size={32} className="text-gold-400" />
              <p className="mt-3 font-display text-2xl text-forest-900">
                No saved addresses yet
              </p>
              <p className="mt-1 text-sm text-muted">
                Add an address to see delivery details.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  isSelected={selectedAddress?.id === address.id}
                  onSelect={() => handleSelect(address.id)}
                  onEdit={() => openEditForm(address)}
                  onDelete={() => deleteAddress(address.id)}
                />
              ))}
            </ul>
          )}
        </div>

        {!isFormOpen && (
          <div className="border-t border-line p-4">
            <button
              type="button"
              onClick={openNewForm}
              className={`${primaryButton} w-full`}
            >
              <Plus size={16} className="mr-2 inline" />
              Add new address
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

export default AddressDrawer