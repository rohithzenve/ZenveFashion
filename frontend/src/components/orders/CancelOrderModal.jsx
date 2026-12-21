import { useState } from 'react'
import { cancelOrder } from '../../api/orderApi'
import { cancelReasons } from '../../data/orderOptions'
import useSubmitAction from '../../hooks/useSubmitAction'
import { formatPrice } from '../../utils/priceUtils'
import { outlineDarkButton } from '../../utils/uiStyles'
import Modal from '../common/Modal'
import ReasonList from './ReasonList'
import { dangerButton } from './orderButtonStyles'

function CancelOrderModal({ order, onClose, onDone }) {
  const [reason, setReason] = useState('')
  const [validationError, setValidationError] = useState('')
  const { submit, isSubmitting, errorMessage } = useSubmitAction(onDone)

  const refundText =
    order.paymentMethod === 'cod'
      ? 'No payment was collected for this order, so there is nothing to refund.'
      : `Your refund of ${formatPrice(order.summary.total)} will be sent to the original payment method within 5 to 7 business days.`

  const handleConfirm = () => {
    if (!reason) {
      setValidationError('Select a reason to continue')
      return
    }

    submit(() => cancelOrder(order.orderId, reason))
  }

  return (
    <Modal title="Cancel order" onClose={onClose}>
      <p className="mb-3 text-sm font-medium text-forest-900">
        Why do you want to cancel?
      </p>
      <ReasonList
        options={cancelReasons}
        value={reason}
        onChange={(value) => {
          setReason(value)
          setValidationError('')
        }}
      />

      {validationError && (
        <p className="mt-2 text-xs text-red-600">{validationError}</p>
      )}

      <p className="mt-4 bg-ivory p-3 text-sm text-muted">{refundText}</p>

      {errorMessage && (
        <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" onClick={onClose} className={outlineDarkButton}>
          Keep order
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={handleConfirm}
          className={dangerButton}
        >
          {isSubmitting ? 'Cancelling...' : 'Cancel order'}
        </button>
      </div>
    </Modal>
  )
}

export default CancelOrderModal