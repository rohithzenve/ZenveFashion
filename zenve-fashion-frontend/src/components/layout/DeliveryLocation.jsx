import { useCallback, useState } from 'react'
import { MapPin } from 'lucide-react'
import useAddresses from '../../hooks/useAddresses'
import AddressDrawer from '../address/AddressDrawer'

function DeliveryLocation() {
  const { selectedAddress } = useAddresses()
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), [])

  return (
    <>
      <button
        type="button"
        onClick={() => setIsDrawerOpen(true)}
        className="flex items-center gap-2 text-left"
      >
        <MapPin size={20} className="shrink-0 text-gold-400" />
        <span className="max-w-[170px] leading-tight">
          <span className="block truncate text-[11px] text-muted">
            {selectedAddress
              ? `Deliver to ${selectedAddress.fullName}`
              : 'Deliver to'}
          </span>
          <span className="block truncate text-sm font-medium text-forest-900">
            {selectedAddress
              ? `${selectedAddress.city} ${selectedAddress.pincode}`
              : 'Add address'}
          </span>
        </span>
      </button>

      {isDrawerOpen && <AddressDrawer onClose={closeDrawer} />}
    </>
  )
}

export default DeliveryLocation