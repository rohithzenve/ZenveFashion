import httpClient from './httpClient'
import {
  AUTH_ENDPOINTS,
  buildLoginPayload,
  buildRegisterPayload,
  buildVerifyLoginPayload,
} from './contracts/authContract'
import {
  mockRegisterUser,
  mockRequestLoginOtp,
  mockVerifyLoginOtp,
} from './mock/mockAuthApi'

const shouldUseMockData = import.meta.env.VITE_USE_MOCK !== 'false'

const extractErrorMessage = (error, fallbackMessage) => {
  if (!error?.response) {
    return 'Unable to reach the server. Please check your connection and try again.'
  }

  const data = error.response.data

  if (typeof data === 'string' && data.trim()) {
    return data
  }

  return data?.message || fallbackMessage
}

export const registerUser = async (payload) => {
  const body = buildRegisterPayload(payload)

  if (shouldUseMockData) {
    return mockRegisterUser(body)
  }

  try {
    const response = await httpClient.post(AUTH_ENDPOINTS.register, body)
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Registration failed.'))
  }
}

export const requestLoginOtp = async (payload) => {
  const body = buildLoginPayload(payload)

  if (shouldUseMockData) {
    return mockRequestLoginOtp(body)
  }

  try {
    const response = await httpClient.post(AUTH_ENDPOINTS.login, body)
    return response.data
  } catch (error) {
    throw new Error(
      extractErrorMessage(
        error,
        'Email is not registered or unable to send OTP.',
      ),
    )
  }
}

export const verifyLoginOtp = async (payload) => {
  const body = buildVerifyLoginPayload(payload)

  if (shouldUseMockData) {
    return mockVerifyLoginOtp(body)
  }

  try {
    const response = await httpClient.post(AUTH_ENDPOINTS.verifyLogin, body)
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Invalid or expired OTP.'))
  }
}