import axios from 'axios'
import { configureAxiosAuth } from './utils/axiosAuth'

if (typeof window !== 'undefined') {
  window.axios = axios
  window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'
  configureAxiosAuth(window.axios)
}
