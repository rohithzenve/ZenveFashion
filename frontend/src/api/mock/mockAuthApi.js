const usersStorageKey = 'mockRegisteredUsers'
const otpStorageKey = 'mockPendingOtps'
const otpExpiryMs = 5 * 60 * 1000

const defaultUsers = [
  {
    id: 1,
    fullName: 'Chandran',
    phone: '9876543220',
    email: 'chandran@gmail.com',
    role: 'user',
  },
  {
    id: 2,
    fullName: 'Admin',
    phone: '9876543210',
    email: 'admin@example.com',
    role: 'admin',
  },
]

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

const readUsers = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(usersStorageKey))
    if (Array.isArray(stored) && stored.length > 0) return stored
  } catch {
    return defaultUsers
  }
  return defaultUsers
}

const writeUsers = (users) => {
  try {
    localStorage.setItem(usersStorageKey, JSON.stringify(users))
  } catch {
    return
  }
}

const readOtps = () => {
  try {
    return JSON.parse(localStorage.getItem(otpStorageKey)) || {}
  } catch {
    return {}
  }
}

const writeOtps = (otps) => {
  try {
    localStorage.setItem(otpStorageKey, JSON.stringify(otps))
  } catch {
    return
  }
}

export const mockRegisterUser = async ({ fullName, phone, email }) => {
  await wait(400)

  const normalizedEmail = email.trim().toLowerCase()
  const users = readUsers()
  const existing = users.find((user) => user.email === normalizedEmail)

  if (existing) {
    throw new Error('An account with this email already exists. Please login.')
  }

  const newUser = {
    id: Date.now(),
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: normalizedEmail,
    role: 'user',
  }

  writeUsers([...users, newUser])

  return {
    token: `mock-token-${newUser.id}`,
    user: newUser,
  }
}

export const mockRequestLoginOtp = async ({ email }) => {
  await wait(400)

  const normalizedEmail = email.trim().toLowerCase()
  const users = readUsers()
  const existingUser = users.find((user) => user.email === normalizedEmail)

  if (!existingUser) {
    throw new Error('This email is not registered. Please register first.')
  }

  const otp = '490696'
  const otps = readOtps()
  otps[normalizedEmail] = {
    otp,
    expiresAt: Date.now() + otpExpiryMs,
  }
  writeOtps(otps)

  return {
    message: 'OTP sent successfully',
    expiresInSeconds: otpExpiryMs / 1000,
    devOtp: otp,
  }
}

export const mockVerifyLoginOtp = async ({ email, otp }) => {
  await wait(400)

  const normalizedEmail = email.trim().toLowerCase()
  const otps = readOtps()
  const record = otps[normalizedEmail]

  if (!record) {
    throw new Error('Please request a new OTP.')
  }

  if (Date.now() > record.expiresAt) {
    throw new Error('OTP expired. Please resend OTP.')
  }

  if (record.otp !== otp.trim()) {
    throw new Error('Invalid OTP. Please check and try again.')
  }

  const users = readUsers()
  const user = users.find((item) => item.email === normalizedEmail)

  if (!user) {
    throw new Error('Account not found.')
  }

  delete otps[normalizedEmail]
  writeOtps(otps)

  return {
    token: `mock-token-${user.id}`,
    user,
  }
}