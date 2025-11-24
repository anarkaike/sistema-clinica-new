import { pinia } from '../stores'
import { useAuthStore } from '../stores/auth'

export function configureAxiosAuth(client, navigate) {
  client.interceptors.request.use((config) => {
    const auth = useAuthStore(pinia)
    const token = auth.token
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    } else if (config?.headers?.Authorization) {
      delete config.headers.Authorization
    }
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status
      if (status === 401) {
        try {
          useAuthStore(pinia).clearSession()
        } catch {}
        if (navigate) navigate('/login')
        else if (typeof window !== 'undefined') window.location = '/login'
      }
      return Promise.reject(error)
    }
  )
}