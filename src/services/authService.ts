import axios from 'axios'

const API_BASE_URL = 'http://localhost:7070/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add interceptor to add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

export const authService = {
  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data)
    return response.data
  },
  
  register: async (data: {
    firstName: string
    lastName: string
    email: string
    phone: string
    password: string
  }) => {
    const response = await api.post('/auth/register', data)
    return response.data
  },
  
  refreshToken: async (refreshToken: string) => {
    const response = await api.post('/auth/refresh-token', null, {
      headers: { Authorization: `Bearer ${refreshToken}` }
    })
    return response.data
  },
  
  getCurrentUser: async () => {
    const response = await api.get('/users/me')
    return response.data
  },
}

export default api