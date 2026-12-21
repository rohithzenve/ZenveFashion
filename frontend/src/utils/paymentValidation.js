export const formatCardNumber = (value) =>
  value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()

export const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 4)

  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

const validateUpiId = (value) =>
  /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(value.trim())
    ? ''
    : 'Enter a valid UPI ID, for example name@bank'

const validateExpiry = (value) => {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
    return 'Enter the expiry as MM/YY'
  }

  const [month, year] = value.split('/').map(Number)
  const lastDayOfMonth = new Date(2000 + year, month, 0, 23, 59, 59)

  return lastDayOfMonth < new Date() ? 'This card has expired' : ''
}

const validateCard = (card) => {
  const errors = {}

  if (card.number.replace(/\s/g, '').length !== 16) {
    errors.number = 'Enter a valid 16 digit card number'
  }
  if (!card.name.trim()) {
    errors.name = 'Enter the name on the card'
  }

  const expiryError = validateExpiry(card.expiry)
  if (expiryError) errors.expiry = expiryError

  if (!/^\d{3}$/.test(card.cvv)) {
    errors.cvv = 'Enter a valid 3 digit CVV'
  }

  return errors
}

export const validatePayment = (method, { upiId, card }) => {
  if (method === 'upi') {
    const message = validateUpiId(upiId)
    return message ? { upiId: message } : {}
  }

  if (method === 'card') {
    return validateCard(card)
  }

  return {}
}