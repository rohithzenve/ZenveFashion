import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Mail, ShieldCheck } from 'lucide-react'
import { requestLoginOtp, verifyLoginOtp } from '../api/authApi'
import useAuth from '../hooks/useAuth'
import { outlineDarkButton, primaryButton } from '../utils/uiStyles'

const OTP_EXPIRY_SECONDS = 300
const RESEND_COOLDOWN_SECONDS = 30

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

const maskEmail = (email) => {
  const parts = email.trim().split('@')
  if (parts.length !== 2) return email

  const [name, domain] = parts
  const visible = name.length <= 2 ? name.slice(0, 1) : name.slice(0, 2)
  return `${visible}*****@${domain}`
}

const formatTimer = (totalSeconds) => {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

function LoginPage() {
  const navigate = useNavigate()
  const { isAuthenticated, setSession } = useAuth()

  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [secondsLeft, setSecondsLeft] = useState(OTP_EXPIRY_SECONDS)
  const [resendCooldown, setResendCooldown] = useState(RESEND_COOLDOWN_SECONDS)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [infoMessage, setInfoMessage] = useState('')
  const [demoOtp, setDemoOtp] = useState('')

  useEffect(() => {
    if (step !== 'otp') return

    const timerId = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0))
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timerId)
  }, [step])

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleSendOtp = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setInfoMessage('')

    if (!isValidEmail(email)) {
      setErrorMessage('Enter a valid registered email address.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await requestLoginOtp({ email })
      setDemoOtp(response?.devOtp || '')
      setSecondsLeft(OTP_EXPIRY_SECONDS)
      setResendCooldown(RESEND_COOLDOWN_SECONDS)
      setOtp('')
      setStep('otp')
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isSubmitting) return

    setErrorMessage('')
    setInfoMessage('')
    setIsSubmitting(true)

    try {
      const response = await requestLoginOtp({ email })
      setDemoOtp(response?.devOtp || '')
      setSecondsLeft(OTP_EXPIRY_SECONDS)
      setResendCooldown(RESEND_COOLDOWN_SECONDS)
      setOtp('')
      setInfoMessage('A new OTP has been sent to your email.')
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleVerifyOtp = async (event) => {
    event.preventDefault()
    setErrorMessage('')
    setInfoMessage('')

    if (secondsLeft === 0) {
      setErrorMessage('OTP expired. Please resend OTP.')
      return
    }

    if (!/^\d{6}$/.test(otp.trim())) {
      setErrorMessage('Enter the 6 digit OTP.')
      return
    }

    setIsSubmitting(true)

    try {
      const data = await verifyLoginOtp({ email, otp })
      setSession(data, { email: email.trim().toLowerCase() })
      navigate('/', { replace: true })
    } catch (error) {
      setErrorMessage(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChangeEmail = () => {
    setStep('email')
    setOtp('')
    setErrorMessage('')
    setInfoMessage('')
    setDemoOtp('')
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-12 md:px-14 md:py-16">
      <div className="mx-auto max-w-md border border-line bg-white p-7 md:p-9">
        {step === 'email' ? (
          <>
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Account access
              </p>
              <h1 className="mt-2 font-display text-4xl font-medium text-forest-900">
                Sign in
              </h1>
              <p className="mt-1.5 text-sm text-muted">
                Enter your registered email to receive a one-time passcode.
              </p>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-sm font-medium text-forest-900"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                  />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-sm border border-line py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
                  />
                </div>
              </div>

              {errorMessage && (
                <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`${primaryButton} w-full`}
              >
                {isSubmitting ? 'Sending OTP...' : 'Send OTP'}
              </button>
            </form>

            <p className="mt-6 border-t border-line pt-5 text-center text-sm text-muted">
              New to Zenve?{' '}
              <Link
                to="/register"
                className="font-medium text-forest-900 underline"
              >
                Create an account
              </Link>
            </p>
          </>
        ) : (
          <>
            <div className="mb-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-forest-900">
                <ShieldCheck size={20} className="text-gold-400" />
              </div>
              <h1 className="mt-3 font-display text-3xl font-medium text-forest-900">
                Verify OTP
              </h1>
              <p className="mt-1.5 text-sm text-muted">
                OTP sent to{' '}
                <span className="font-semibold text-forest-900">
                  {maskEmail(email)}
                </span>
              </p>
              <button
                type="button"
                onClick={handleChangeEmail}
                className="mt-1 text-xs font-medium text-forest-900 underline"
              >
                Change email
              </button>
            </div>

            {demoOtp && (
              <p className="mb-4 rounded-sm border border-gold-400/50 bg-ivory px-3 py-2 text-xs text-forest-900">
                Mock test OTP: <span className="font-semibold">{demoOtp}</span>
              </p>
            )}

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="login-otp"
                    className="text-sm font-medium text-forest-900"
                  >
                    Enter 6-digit OTP
                  </label>
                  <span
                    className={`text-xs font-semibold ${
                      secondsLeft === 0 ? 'text-red-600' : 'text-emerald-700'
                    }`}
                  >
                    {secondsLeft === 0
                      ? 'Expired'
                      : `Expires in ${formatTimer(secondsLeft)}`}
                  </span>
                </div>
                <input
                  id="login-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="490696"
                  value={otp}
                  onChange={(event) =>
                    setOtp(event.target.value.replace(/\D/g, ''))
                  }
                  className="w-full rounded-sm border border-line px-3 py-2.5 text-center text-lg font-semibold tracking-[0.35em] outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
                />
              </div>

              {infoMessage && (
                <p className="rounded-sm border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                  {infoMessage}
                </p>
              )}

              {errorMessage && (
                <p className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting || secondsLeft === 0}
                className={`${primaryButton} w-full disabled:opacity-50`}
              >
                {isSubmitting ? 'Verifying...' : 'Verify & Sign in'}
              </button>

              <button
                type="button"
                disabled={resendCooldown > 0 || isSubmitting}
                onClick={handleResendOtp}
                className={`${outlineDarkButton} w-full disabled:opacity-50`}
              >
                {resendCooldown > 0
                  ? `Resend OTP in ${formatTimer(resendCooldown)}`
                  : 'Resend OTP'}
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  )
}

export default LoginPage