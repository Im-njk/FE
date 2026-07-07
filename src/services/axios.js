import axios from 'axios'
import brand from '@/config/brand'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(`${brand.name.toLowerCase()}-token`)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api
