import CancelOrderModal from './CancelOrderModal'
import ChangeAddressModal from './ChangeAddressModal'
import ReturnRequestModal from './ReturnRequestModal'
import WriteReviewModal from './WriteReviewModal'

function OrderActionModals({ modal, onClose, onDone }) {
  if (!modal) {
    return null
  }

  const handleDone = () => {
    onDone()
    onClose()
  }

  const props = {
    order: modal.order,
    item: modal.item,
    onClose,
    onDone: handleDone,
  }

  if (modal.type === 'cancel') return <CancelOrderModal {...props} />
  if (modal.type === 'address') return <ChangeAddressModal {...props} />
  if (modal.type === 'return') return <ReturnRequestModal {...props} />
  if (modal.type === 'review') return <WriteReviewModal {...props} />

  return null
}

export default OrderActionModals