import { useState } from 'react'
import FilterChip from '../filters/FilterChip'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'

const emptyAddress = {
  type: 'home',
  fullName: '',
  phone: '',
  pincode: '',
  addressLine: '',
  city: '',
  state: '',
}

const typeOptions = [
  { value: 'home', label: 'Home' },
  { value: 'work', label: 'Work' },
  { value: 'other', label: 'Other' },
]

const fields = [
  { name: 'fullName', label: 'Full name' },
  { name: 'phone', label: 'Phone number', inputMode: 'numeric', maxLength: 10 },
  { name: 'pincode', label: 'Pincode', inputMode: 'numeric', maxLength: 6 },
  { name: 'addressLine', label: 'House number, street and area' },
  { name: 'city', label: 'City' },
  { name: 'state', label: 'State' },
]

const numericFields = ['phone', 'pincode']

const validate = (values) => {
  const errors = {}

  if (!values.fullName.trim()) errors.fullName = 'Enter the full name'
  if (!/^\d{10}$/.test(values.phone)) {
    errors.phone = 'Enter a valid 10 digit phone number'
  }
  if (!/^\d{6}$/.test(values.pincode)) {
    errors.pincode = 'Enter a valid 6 digit pincode'
  }
  if (!values.addressLine.trim()) errors.addressLine = 'Enter the address'
  if (!values.city.trim()) errors.city = 'Enter the city'
  if (!values.state.trim()) errors.state = 'Enter the state'

  return errors
}

function AddressForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues || emptyAddress)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValue = numericFields.includes(name)
      ? value.replace(/\D/g, '')
      : value

    setValues((previous) => ({ ...previous, [name]: nextValue }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    onSubmit({
      ...values,
      fullName: values.fullName.trim(),
      addressLine: values.addressLine.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className="mb-1.5 block text-sm font-medium text-forest-900"
          >
            {field.label}
          </label>
          <input
            id={field.name}
            name={field.name}
            type="text"
            inputMode={field.inputMode}
            maxLength={field.maxLength}
            value={values[field.name]}
            onChange={handleChange}
            className={`w-full rounded-sm border px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 ${
              errors[field.name] ? 'border-red-400' : 'border-line'
            }`}
          />
          {errors[field.name] && (
            <p className="mt-1 text-xs text-red-600">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <div>
        <p className="mb-1.5 text-sm font-medium text-forest-900">
          Address type
        </p>
        <div className="flex gap-2">
          {typeOptions.map((option) => (
            <FilterChip
              key={option.value}
              label={option.label}
              isActive={values.type === option.value}
              onClick={() =>
                setValues((previous) => ({ ...previous, type: option.value }))
              }
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <button type="submit" className={`${primaryButton} w-full`}>
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className={`${outlineDarkButton} w-full`}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default AddressForm