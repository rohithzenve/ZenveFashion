import { outlineDarkButton } from '../../utils/uiStyles'
import { dangerButton } from '../orders/orderButtonStyles'
import Modal from './Modal'

function ConfirmDialog({
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel} size="sm">
      <p className="text-sm text-muted">{message}</p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" onClick={onCancel} className={outlineDarkButton}>
          {cancelLabel}
        </button>
        <button type="button" onClick={onConfirm} className={dangerButton}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog