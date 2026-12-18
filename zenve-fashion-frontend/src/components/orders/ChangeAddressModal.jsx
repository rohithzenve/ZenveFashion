import { useState } from 'react'
import { Plus } from 'lucide-react'
import { updateOrderAddress } from '../../api/orderApi'
import useAddresses from '../../hooks/useAddresses'
import useSubmitAction from '../../hooks/useSubmitAction'
import { toOrderAddress } from '../../utils/orderUtils'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'
import Modal from '../common/Modal'
import AddressForm from '../address/AddressForm'

function ChangeAddressModal({ order, onClose, onDone }) {
  const { addresses, addAddress } = useAddresses()
  const [selectedId, setSelectedId] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(addresses.length === 0)
  const { submit, isSubmitting, errorMessage } = useSubmitAction(onDone)

  const selectedAddress = addresses.find((address) => address.id === selectedId)

  const handleUpdate = () => {
    submit(() =>
      updateOrderAddress(order.orderId, toOrderAddress(selectedAddress)),
    )
  }

  const handleNewAddress = (values) => {
    addAddress(values)
    submit(() => updateOrderAddress(order.orderId, toOrderAddress(values)))
  }

  return (
    <Modal title="Change delivery address" onClose={onClose}>
      <div className="mb-4 bg-ivory p-3 text-sm">
        <p className="text-xs text-muted">Current address</p>
        <p className="font-medium text-forest-900">{order.address.fullName}</p>
        <p className="text-muted">
          {order.address.addressLine}, {order.address.city},{' '}
          {order.address.state} - {order.address.pincode}
        </p>
      </div>

      {isFormOpen ? (
        <AddressForm
          submitLabel="Save and use this address"
          onSubmit={handleNewAddress}
          onCancel={() => setIsFormOpen(false)}
        />
      ) : (
        <>
          <ul className="space-y-2">
            {addresses.map((address) => {
              const isSelected = selectedId === address.id

              return (
                <li key={address.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(address.id)}
                    className={`flex w-full items-start gap-3 border p-3 text-left text-sm transition ${
                      isSelected
                        ? 'border-forest-900 bg-ivory'
                        : 'border-line hover:border-forest-900'
                    }`}
                  >
                    <span
                      className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        isSelected ? 'border-forest-900' : 'border-muted'
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-forest-900" />
                      )}
                    </span>
                    <span>
                      <span className="block font-medium text-forest-900">
                        {address.fullName}
                      </span>
                      <span className="block text-muted">
                        {address.addressLine}, {address.city}, {address.state} -{' '}
                        {address.pincode}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={() => setIsFormOpen(true)}
            className="mt-3 flex items-center gap-1.5 text-sm font-medium text-forest-900 underline"
          >
            <Plus size={14} />
            Add new address
          </button>

          {errorMessage && (
            <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
          )}

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              className={outlineDarkButton}
            >
              Close
            </button>
            <button
              type="button"
              disabled={!selectedAddress || isSubmitting}
              onClick={handleUpdate}
              className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {isSubmitting ? 'Updating...' : 'Update address'}
            </button>
          </div>
        </>
      )}

      {isFormOpen && errorMessage && (
        <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
      )}
    </Modal>
  )
}

export default ChangeAddressModal