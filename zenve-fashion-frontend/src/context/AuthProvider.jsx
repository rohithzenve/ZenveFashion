import { useEffect, useState } from 'react'
import { AuthContext } from './authContext'
import { tokenStorageKey, userStorageKey } from '../utils/authStorage'

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem(userStorageKey)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const readStoredToken = () => {
  try {
    return localStorage.getItem(tokenStorageKey) || ''
  } catch {
    return ''
  }
}

const extractSession = (data, fallback = {}) => {
  const token = data?.token || data?.accessToken || ''
  const rawUser = data?.user || data || {}

  return {
    token,
    user: {
      id: rawUser.id || '',
      fullName: rawUser.fullName || fallback.fullName || '',
      email: rawUser.email || fallback.email || '',
      phone: rawUser.phone || fallback.phone || '',
      role: rawUser.role || 'user',
    },
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)
  const [token, setToken] = useState(readStoredToken)

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(userStorageKey, JSON.stringify(user))
      } else {
        localStorage.removeItem(userStorageKey)
      }
    } catch {
      return
    }
  }, [user])

  useEffect(() => {
    try {
      if (token) {
        localStorage.setItem(tokenStorageKey, token)
      } else {
        localStorage.removeItem(tokenStorageKey)
      }
    } catch {
      return
    }
  }, [token])

  const setSession = (data, fallback) => {
    const session = extractSession(data, fallback)
    setUser(session.user)
    setToken(session.token)
  }

  const logout = () => {
    setUser(null)
    setToken('')
  }

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user && token),
    setSession,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider