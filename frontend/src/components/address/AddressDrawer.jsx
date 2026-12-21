// import { useEffect, useState } from 'react'
// import { ArrowLeft, MapPin, Plus, X } from 'lucide-react'
// import useAddresses from '../../hooks/useAddresses'
// import { primaryButton } from '../../utils/uiStyles'
// import AddressCard from './AddressCard'
// import AddressForm from './AddressForm'

// function AddressDrawer({ onClose }) {
//   const {
//     addresses,
//     selectedAddress,
//     addAddress,
//     updateAddress,
//     deleteAddress,
//     selectAddress,
//   } = useAddresses()
//   const [isFormOpen, setIsFormOpen] = useState(false)
//   const [editingAddress, setEditingAddress] = useState(null)

//   useEffect(() => {
//     const previousOverflow = document.body.style.overflow
//     document.body.style.overflow = 'hidden'

//     const handleKeyDown = (event) => {
//       if (event.key === 'Escape') onClose()
//     }
//     window.addEventListener('keydown', handleKeyDown)

//     return () => {
//       document.body.style.overflow = previousOverflow
//       window.removeEventListener('keydown', handleKeyDown)
//     }
//   }, [onClose])

//   const openNewForm = () => {
//     setEditingAddress(null)
//     setIsFormOpen(true)
//   }

//   const openEditForm = (address) => {
//     setEditingAddress(address)
//     setIsFormOpen(true)
//   }

//   const closeForm = () => {
//     setEditingAddress(null)
//     setIsFormOpen(false)
//   }

//   const handleFormSubmit = (values) => {
//     if (editingAddress) {
//       updateAddress(editingAddress.id, values)
//     } else {
//       addAddress(values)
//     }
//     closeForm()
//   }

//   const handleSelect = (addressId) => {
//     selectAddress(addressId)
//     onClose()
//   }

//   return (
//     <div className="fixed inset-0 z-50">
//       <button
//         type="button"
//         aria-label="Close address panel"
//         onClick={onClose}
//         className="absolute inset-0 animate-fade-in cursor-default bg-forest-950/50"
//       />

//       <aside className="absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-white shadow-2xl">
//         <div className="flex items-center justify-between border-b border-line px-5 py-4">
//           <div className="flex items-center gap-3">
//             {isFormOpen && (
//               <button
//                 type="button"
//                 aria-label="Back to saved addresses"
//                 onClick={closeForm}
//                 className="text-forest-900"
//               >
//                 <ArrowLeft size={20} />
//               </button>
//             )}
//             <div>
//               <h2 className="font-display text-2xl font-semibold text-forest-900">
//                 {isFormOpen
//                   ? editingAddress
//                     ? 'Edit address'
//                     : 'Add new address'
//                   : 'Delivery address'}
//               </h2>
//               {!isFormOpen && (
//                 <p className="text-xs text-muted">
//                   Select where we should deliver your order.
//                 </p>
//               )}
//             </div>
//           </div>

//           <button
//             type="button"
//             aria-label="Close"
//             onClick={onClose}
//             className="text-forest-900"
//           >
//             <X size={22} />
//           </button>
//         </div>

//         <div className="flex-1 overflow-y-auto p-5">
//           {isFormOpen ? (
//             <AddressForm
//               initialValues={editingAddress}
//               submitLabel={editingAddress ? 'Update address' : 'Save address'}
//               onSubmit={handleFormSubmit}
//               onCancel={closeForm}
//             />
//           ) : addresses.length === 0 ? (
//             <div className="flex h-full flex-col items-center justify-center text-center">
//               <MapPin size={32} className="text-gold-400" />
//               <p className="mt-3 font-display text-2xl text-forest-900">
//                 No saved addresses yet
//               </p>
//               <p className="mt-1 text-sm text-muted">
//                 Add an address to see delivery details.
//               </p>
//             </div>
//           ) : (
//             <ul className="space-y-3">
//               {addresses.map((address) => (
//                 <AddressCard
//                   key={address.id}
//                   address={address}
//                   isSelected={selectedAddress?.id === address.id}
//                   onSelect={() => handleSelect(address.id)}
//                   onEdit={() => openEditForm(address)}
//                   onDelete={() => deleteAddress(address.id)}
//                 />
//               ))}
//             </ul>
//           )}
//         </div>

//         {!isFormOpen && (
//           <div className="border-t border-line p-4">
//             <button
//               type="button"
//               onClick={openNewForm}
//               className={`${primaryButton} w-full`}
//             >
//               <Plus size={16} className="mr-2 inline" />
//               Add new address
//             </button>
//           </div>
//         )}
//       </aside>
//     </div>
//   )
// }

// export default AddressDrawer
import { useEffect, useState } from 'react'
import { ArrowLeft, LocateFixed, MapPin, Plus, X } from 'lucide-react'
import useAddresses from '../../hooks/useAddresses'
import {
  getCurrentLocationAddress,
  lookupPincode,
} from '../../utils/deliveryUtils'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'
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
  const [prefillAddress, setPrefillAddress] = useState(null)
  const [quickPincode, setQuickPincode] = useState('')
  const [pincodeResult, setPincodeResult] = useState(null)
  const [pincodeMessage, setPincodeMessage] = useState('')
  const [isLocating, setIsLocating] = useState(false)
  const [locationError, setLocationError] = useState('')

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
    setPrefillAddress(null)
    setIsFormOpen(true)
  }

  const openEditForm = (address) => {
    setEditingAddress(address)
    setPrefillAddress(null)
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setEditingAddress(null)
    setPrefillAddress(null)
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

  const handleCheckPincode = async (event) => {
    event.preventDefault()
    setPincodeMessage('')
    setPincodeResult(null)

    if (!/^\d{6}$/.test(quickPincode)) {
      setPincodeMessage('Enter a valid 6 digit pincode.')
      return
    }

    const result = await lookupPincode(quickPincode)
    if (!result) {
      setPincodeMessage('Could not find this pincode. Try another one.')
      return
    }

    setPincodeResult(result)
  }

  const handleAddFromPincode = () => {
    if (!pincodeResult) return

    setEditingAddress(null)
    setPrefillAddress({
      type: 'home',
      fullName: '',
      phone: '',
      pincode: pincodeResult.pincode,
      addressLine: pincodeResult.area,
      city: pincodeResult.city,
      state: pincodeResult.state,
    })
    setIsFormOpen(true)
  }

  const handleDetectLiveLocation = async () => {
    setLocationError('')
    setIsLocating(true)

    try {
      const detected = await getCurrentLocationAddress()
      setEditingAddress(null)
      setPrefillAddress({
        type: 'home',
        fullName: '',
        phone: '',
        pincode: detected.pincode,
        addressLine: detected.addressLine,
        city: detected.city,
        state: detected.state,
      })
      setIsFormOpen(true)
    } catch (error) {
      setLocationError(error.message)
    } finally {
      setIsLocating(false)
    }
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
              initialValues={editingAddress || prefillAddress}
              submitLabel={editingAddress ? 'Update address' : 'Save address'}
              onSubmit={handleFormSubmit}
              onCancel={closeForm}
            />
          ) : (
            <div className="space-y-4">
              <div className="space-y-3 rounded-sm border border-line bg-ivory/60 p-4">
               <button
  type="button"
  onClick={handleDetectLiveLocation}
  disabled={isLocating}
  className={`${outlineDarkButton} w-full bg-white`}
>
  <span className="flex items-center justify-center gap-2">
    <LocateFixed size={16} className="shrink-0 text-gold-400" />
    <span>
      {isLocating
        ? 'Detecting live location...'
        : 'Use current live location'}
    </span>
  </span>
</button>
                {locationError && (
                  <p className="text-xs text-red-600">{locationError}</p>
                )}

                <form onSubmit={handleCheckPincode} className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6 digit pincode"
                    value={quickPincode}
                    onChange={(event) =>
                      setQuickPincode(event.target.value.replace(/\D/g, ''))
                    }
                    className="flex-1 rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-forest-900"
                  />
                  <button type="submit" className={primaryButton}>
                    Check
                  </button>
                </form>

                {pincodeMessage && (
                  <p className="text-xs text-red-600">{pincodeMessage}</p>
                )}

                {pincodeResult && (
                  <div className="rounded-sm border border-emerald-700/30 bg-white p-3 text-xs">
                    <p className="font-semibold text-forest-900">
                      {pincodeResult.area}, {pincodeResult.city},{' '}
                      {pincodeResult.state} - {pincodeResult.pincode}
                    </p>
                    <p className="mt-1 text-emerald-700">
                      Estimated delivery by{' '}
                      {pincodeResult.estimate.formattedDate}
                    </p>
                    <button
  type="button"
  onClick={openNewForm}
  className={`${primaryButton} w-full`}
>
  <span className="flex items-center justify-center gap-2">
    <Plus size={16} className="shrink-0" />
    <span>Add new address</span>
  </span>
</button>
                  </div>
                )}
              </div>

              {addresses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <MapPin size={32} className="text-gold-400" />
                  <p className="mt-3 font-display text-2xl text-forest-900">
                    No saved addresses yet
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Add an address or use live location to see delivery details.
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