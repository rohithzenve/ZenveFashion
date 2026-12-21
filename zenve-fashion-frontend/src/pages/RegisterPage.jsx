import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Mail, Phone, User } from 'lucide-react'
import { registerUser } from '../api/authApi'
import useAuth from '../hooks/useAuth'
import { primaryButton } from '../utils/uiStyles'
import AuthField from '../components/auth/AuthField'
import AuthLayout from '../components/auth/AuthLayout'
import AuthMessage from '../components/auth/AuthMessage'
import AuthTabs from '../components/auth/AuthTabs'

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
      const hasSession = Boolean(data?.token || data?.accessToken)

      setSession(data, {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim().toLowerCase(),
      })
      navigate(hasSession ? '/' : '/login', { replace: true })
    } catch (error) {
      setApiError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <AuthTabs />

      <h1 className="font-display text-5xl font-medium leading-none text-forest-900">
        Create your account
      </h1>
      <p className="mb-8 mt-3 text-muted">
        Sign up once and start shopping right away.
      </p>
       <div className="mb-6 flex gap-3">
  <Link
    to="/register"
    className="flex-1 rounded-lg border border-forest-900 px-4 py-2.5 text-center font-medium text-forest-900 transition hover:bg-forest-50"
  >
    Create account
  </Link>

  <Link
  to="/login"
  aria-current="page"
  className={`${primaryButton} flex-1 text-center`}
>
  Sign in
</Link>
</div>
     <h1 className="mt-2 mb-8 font-display text-5xl font-medium leading-tight text-forest-900">
  Join With your pet
</h1>

<form onSubmit={handleSubmit} className="space-y-6">
        <AuthField
  id="register-fullName"
  name="fullName"
  icon={User}
  type="text"
  autoComplete="name"
  autoFocus
  placeholder="Enter your full name"
  value={values.fullName}
  onChange={handleChange}
  error={errors.fullName}
/>


        <AuthField
          id="register-phone"
          name="phone"
       //   label="Phone number"
          icon={Phone}
          type="text"
          inputMode="numeric"
          autoComplete="tel"
          maxLength={10}
          placeholder="10 digit phone number"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />

        <AuthField
          id="register-email"
          name="email"
       //   label="Email address"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />

        {apiError && <AuthMessage>{apiError}</AuthMessage>}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`${primaryButton} w-full disabled:opacity-60`}
        >
          {isSubmitting ? 'Creating account...' : 'Send OTP'}
          
        </button>
      </form>

      
    </AuthLayout>
  )
}

export default RegisterPage