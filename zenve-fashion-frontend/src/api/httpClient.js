import axios from 'axios'

const authTokenKey = 'authToken'

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  timeout: 10000,
})

httpClient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(authTokenKey)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch {
    return config
  }
  return config
})

export default httpClient