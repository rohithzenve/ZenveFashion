import { useState } from 'react'
import { requestReturn } from '../../api/orderApi'
import { returnReasons, returnTypes } from '../../data/orderOptions'
import useSubmitAction from '../../hooks/useSubmitAction'
import { formatPrice } from '../../utils/priceUtils'
import {
  formatOrderDate,
  getReturnDeadline,
  returnWindowDays,
} from '../../utils/orderUtils'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'
import Modal from '../common/Modal'
import FilterChip from '../filters/FilterChip'
import ReasonList from './ReasonList'

function ReturnRequestModal({ order, item, onClose, onDone }) {
  const [type, setType] = useState('return')
  const [reason, setReason] = useState('')
  const [comment, setComment] = useState('')
  const [validationError, setValidationError] = useState('')
  const { submit, isSubmitting, errorMessage } = useSubmitAction(onDone)

  const refundAmount = item.unitPrice * item.quantity
  const refundMethod =
    order.paymentMethod === 'cod' ? 'your bank account' : 'the original payment method'

  const handleSubmit = () => {
    if (!reason) {
      setValidationError('Select a reason to continue')
      return
    }

    submit(() =>
      requestReturn(order.orderId, {
        itemId: item.itemId,
        type,
        reason,
        comment: comment.trim(),
      }),
    )
  }

  return (
    <Modal title="Return or exchange" onClose={onClose}>
      <div className="mb-4 flex gap-3 bg-ivory p-3">
        <div className="h-16 w-14 shrink-0 overflow-hidden bg-white">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="text-sm">
          <p className="font-medium text-forest-900">{item.name}</p>
          <p className="text-muted">
            Qty {item.quantity} · {formatPrice(refundAmount)}
          </p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {returnTypes.map((option) => (
          <FilterChip
            key={option.value}
            label={option.label}
            isActive={type === option.value}
            onClick={() => setType(option.value)}
          />
        ))}
      </div>

      <p className="mb-3 text-sm font-medium text-forest-900">
        Reason for {type === 'return' ? 'return' : 'exchange'}
      </p>
      <ReasonList
        options={returnReasons}
        value={reason}
        onChange={(value) => {
          setReason(value)
          setValidationError('')
        }}
      />
      {validationError && (
        <p className="mt-2 text-xs text-red-600">{validationError}</p>
      )}

      <textarea
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        rows={3}
        placeholder="Add more details (optional)"
        className="mt-4 w-full rounded-sm border border-line px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
      />

      <div className="mt-4 space-y-1 bg-ivory p-3 text-sm text-muted">
        <p>Pickup will be scheduled within 2 days of your request.</p>
        {type === 'return' ? (
          <p>
            Refund of {formatPrice(refundAmount)} will be sent to {refundMethod}{' '}
            within 5 to 7 business days after pickup.
          </p>
        ) : (
          <p>Your replacement will be shipped after we receive the item.</p>
        )}
        <p>
          Eligible until {formatOrderDate(getReturnDeadline(order))} (
          {returnWindowDays} days from delivery).
        </p>
      </div>

      {errorMessage && (
        <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" onClick={onClose} className={outlineDarkButton}>
          Close
        </button>
        <button
          type="button"
          disabled={isSubmitting}
          onClick={handleSubmit}
          className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {isSubmitting ? 'Submitting...' : 'Submit request'}
        </button>
      </div>
    </Modal>
  )
}

export default ReturnRequestModal