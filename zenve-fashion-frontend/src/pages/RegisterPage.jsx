import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/authApi'
import useAuth from '../hooks/useAuth'
import { primaryButton } from '../utils/uiStyles'

const validate = (values) => {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Enter your full name'
  }
  if (!/^\d{10}$/.test(values.phone)) {
    errors.phone = 'Enter a valid 10 digit phone number'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address'
  }

  return errors
}

function RegisterPage() {
  const navigate = useNavigate()
  const { isAuthenticated, setSession } = useAuth()

  const [values, setValues] = useState({
    fullName: '',
    phone: '',
    email: '',
  })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValue = name === 'phone' ? value.replace(/\D/g, '') : value
    setValues((previous) => ({ ...previous, [name]: nextValue }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
    setApiError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    setApiError('')

    try {
      const data = await registerUser(values)
      setSession(data, {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim().toLowerCase(),
      })
      navigate('/', { replace: true })
    } catch (error) {
      setApiError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-14 md:py-16">
      <div className="mx-auto max-w-md border border-line bg-white p-7 md:p-9">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            Create account
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-forest-900">
            Register
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Sign up once and start shopping right away.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="register-fullName"
              className="mb-1.5 block text-sm font-medium text-forest-900"
            >
              Full name
            </label>
            <input
              id="register-fullName"
              name="fullName"
              type="text"
              placeholder="Chandran"
              value={values.fullName}
              onChange={handleChange}
              className={`w-full rounded-sm border px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 ${
                errors.fullName ? 'border-red-400' : 'border-line'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-phone"
              className="mb-1.5 block text-sm font-medium text-forest-900"
            >
              Phone number
            </label>
            <input
              id="register-phone"
              name="phone"
              type="text"
              inputMode="numeric"
              maxLength={10}
              placeholder="9876543220"
              value={values.phone}
              onChange={handleChange}
              className={`w-full rounded-sm border px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 ${
                errors.phone ? 'border-red-400' : 'border-line'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1.5 block text-sm font-medium text-forest-900"
            >
              Email address
            </label>
            <input
              id="register-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={handleChange}
              className={`w-full rounded-sm border px-3 py-2.5 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40 ${
                errors.email ? 'border-red-400' : 'border-line'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          {apiError && (
            <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {apiError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${primaryButton} w-full`}
          >
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 border-t border-line pt-5 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-forest-900 underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}

export default RegisterPage