import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'

function AddressCard({ address, isSelected, onSelect, onEdit, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  return (
    <li
      className={`border p-4 transition ${
        isSelected ? 'border-forest-900 bg-ivory' : 'border-line bg-white'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex w-full items-start gap-3 text-left"
      >
        <span
          className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
            isSelected ? 'border-forest-900' : 'border-muted'
          }`}
        >
          {isSelected && <span className="h-2 w-2 rounded-full bg-forest-900" />}
        </span>

        <span className="block">
          <span className="flex items-center gap-2">
            <span className="text-sm font-semibold text-forest-900">
              {address.fullName}
            </span>
            <span className="rounded-full border border-gold-400 px-2 py-0.5 text-[10px] uppercase tracking-wider text-forest-900">
              {address.type}
            </span>
          </span>
          <span className="mt-1 block text-sm text-muted">
            {address.addressLine}, {address.city}, {address.state} -{' '}
            {address.pincode}
          </span>
          <span className="mt-1 block text-sm text-muted">
            Phone: {address.phone}
          </span>
        </span>
      </button>

      <div className="mt-3 flex items-center gap-5 pl-7 text-sm">
        {isConfirmingDelete ? (
          <>
            <span className="text-forest-900">Delete this address?</span>
            <button
              type="button"
              onClick={onDelete}
              className="font-medium text-red-600 hover:underline"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setIsConfirmingDelete(false)}
              className="text-muted hover:underline"
            >
              No
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onEdit}
              className="flex items-center gap-1.5 text-forest-900 transition hover:text-forest-800"
            >
              <Pencil size={14} />
              Edit
            </button>
            <button
              type="button"
              onClick={() => setIsConfirmingDelete(true)}
              className="flex items-center gap-1.5 text-red-600 transition hover:text-red-700"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default AddressCard