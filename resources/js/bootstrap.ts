import axios, { AxiosInstance } from 'axios'
import { configureAxiosAuth } from './utils/axiosAuth'

declare global {
  interface Window { axios: AxiosInstance }
}

if (typeof window !== 'undefined') {
  window.axios = axios
  window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'
  configureAxiosAuth(window.axios)
}
