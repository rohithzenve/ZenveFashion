import { useRef } from 'react'

const otpLength = 6

function OtpInput({ value, onChange }) {
  const inputsRef = useRef([])
  const digits = Array.from({ length: otpLength }, (_, index) => value[index] || '')

  const focusInput = (index) => {
    inputsRef.current[index]?.focus()
  }

  const handleChange = (index, event) => {
    const digit = event.target.value.replace(/\D/g, '').slice(-1)
    const nextDigits = [...digits]
    nextDigits[index] = digit
    onChange(nextDigits.join(''))

    if (digit && index < otpLength - 1) {
      focusInput(index + 1)
    }
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      event.preventDefault()
      const nextDigits = [...digits]
      nextDigits[index - 1] = ''
      onChange(nextDigits.join(''))
      focusInput(index - 1)
    }

    if (event.key === 'ArrowLeft' && index > 0) focusInput(index - 1)
    if (event.key === 'ArrowRight' && index < otpLength - 1) focusInput(index + 1)
  }

  const handlePaste = (event) => {
    const pastedDigits = event.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, otpLength)

    if (!pastedDigits) return

    event.preventDefault()
    onChange(pastedDigits)
    focusInput(Math.min(pastedDigits.length, otpLength - 1))
  }

  return (
    <div className="flex justify-between gap-2">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputsRef.current[index] = element
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={1}
          value={digit}
          aria-label={`Digit ${index + 1}`}
          onChange={(event) => handleChange(index, event)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          onFocus={(event) => event.target.select()}
          className="h-13 w-full max-w-[3.25rem] rounded-sm border border-line bg-white text-center text-xl font-semibold text-forest-900 outline-none transition focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40"
        />
      ))}
    </div>
  )
}

export default OtpInput