import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      retry: 2
    }
  }
})

export function setupVueQuery(app: import('vue').App, fingerprint: string) {
  app.use(VueQueryPlugin, { queryClient })
  return {}
}
