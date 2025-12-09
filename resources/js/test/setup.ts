import { config } from '@vue/test-utils'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import Antd from 'ant-design-vue'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } }
})

config.global.plugins = [
  [VueQueryPlugin, { queryClient }],
  Antd
]

// Polyfill para matchMedia exigido pelo Ant Design Vue
if (typeof window !== 'undefined' && !window.matchMedia) {
  // @ts-ignore
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  }) as any
}
