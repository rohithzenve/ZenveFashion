import axios from 'axios'
import { tokenStorageKey } from '../utils/authStorage'

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

httpClient.interceptors.request.use((config) => {
  if (config.url?.startsWith('/auth/')) {
    return config
  }

  try {
    const token = localStorage.getItem(tokenStorageKey)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch {
    return config
  }

  return config
})

export default httpClient