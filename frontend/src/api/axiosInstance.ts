import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Request interceptor ──────────────────────────────────────────────────────
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: AxiosError) => Promise.reject(error),
)

// ─── Response interceptor ─────────────────────────────────────────────────────
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<{ message?: string; statusCode?: number }>) => {
    const status = error.response?.status

    // 401 – token hết hạn hoặc không hợp lệ → logout
    if (status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
      return Promise.reject(error)
    }

    // 403 – không có quyền
    if (status === 403) {
      console.error('[API] Forbidden – insufficient permissions')
      return Promise.reject(error)
    }

    // 404 – không tìm thấy
    if (status === 404) {
      console.error('[API] Resource not found:', error.config?.url)
      return Promise.reject(error)
    }

    // 422 – validation error từ server
    if (status === 422) {
      console.error('[API] Validation error:', error.response?.data)
      return Promise.reject(error)
    }

    // 5xx – lỗi server
    if (status && status >= 500) {
      console.error('[API] Server error:', status, error.response?.data)
      return Promise.reject(error)
    }

    // Network error / timeout
    if (!error.response) {
      console.error('[API] Network error or timeout – check your connection')
    }

    return Promise.reject(error)
  },
)

export default axiosInstance
