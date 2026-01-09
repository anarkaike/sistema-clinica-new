import { config } from '@vue/test-utils'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import Antd from 'ant-design-vue'
import { i18n } from '../i18n'
import { pinia } from '../stores'
import { vi } from 'vitest'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } }
})

config.global.plugins = [
  [VueQueryPlugin, { queryClient }],
  Antd,
  i18n,
  pinia
]

function createStorageMock() {
  const store = new Map<string, string>()
  return {
    getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
    setItem: (key: string, value: string) => { store.set(key, String(value)) },
    removeItem: (key: string) => { store.delete(key) },
    clear: () => { store.clear() },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size
    }
  }
}

if (typeof globalThis.window === 'undefined') {
  // @ts-ignore
  globalThis.window = {} as Window
}

if (typeof globalThis.document === 'undefined') {
  // @ts-ignore
  globalThis.document = {
    createElement: () => ({ style: {} })
  } as Document
}

if (typeof window.localStorage === 'undefined') {
  // @ts-ignore
  window.localStorage = createStorageMock()
}

if (typeof window.sessionStorage === 'undefined') {
  // @ts-ignore
  window.sessionStorage = createStorageMock()
}

if (typeof window.location === 'undefined') {
  window.location = {
    href: 'http://localhost',
    pathname: '/',
    assign: vi.fn(),
    replace: vi.fn(),
  } as any
}

// Polyfill para matchMedia exigido pelo Ant Design Vue
if (typeof window !== 'undefined' && !window.matchMedia) {
  // @ts-ignore
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    addListener: () => { },
    removeListener: () => { },
    addEventListener: () => { },
    removeEventListener: () => { },
    dispatchEvent: () => false,
  })
}

// Intl fallbacks usados pelos componentes de i18n
if (typeof globalThis.Intl === 'undefined') {
  // @ts-ignore
  globalThis.Intl = {}
}

if (!Intl.DateTimeFormat) {
  const MockDateTimeFormat = class {
    constructor(locale?: string, options?: any) {
      this.locale = locale || 'en'
      this.options = options || {}
    }
    locale
    options
    format(date: number | Date) {
      const d = typeof date === 'number' ? new Date(date) : date
      return d.toISOString()
    }
    formatToParts(date: number | Date) {
      return [{ type: 'literal', value: this.format(date) }]
    }
    resolvedOptions() {
      return {
        locale: this.locale,
        calendar: 'gregory',
        numberingSystem: 'latn',
        timeZone: this.options?.timeZone || 'UTC',
        now: () => Date.now()
      }
    }
  }

  Object.defineProperty(Intl, 'DateTimeFormat', {
    configurable: true,
    writable: true,
    value: MockDateTimeFormat as unknown as typeof Intl.DateTimeFormat
  })
}

if (!Intl.NumberFormat) {
  const MockNumberFormat = class {
    constructor(locale?: string, options?: any) {
      this.locale = locale || 'en'
      this.options = options || {}
    }
    locale
    options
    format(value: number) {
      return String(value)
    }
    resolvedOptions() {
      return {
        locale: this.locale,
        numberingSystem: 'latn'
      }
    }
  }

  Object.defineProperty(Intl, 'NumberFormat', {
    configurable: true,
    writable: true,
    value: MockNumberFormat as unknown as typeof Intl.NumberFormat
  })
}

if (!Intl.RelativeTimeFormat) {
  const MockRelativeTimeFormat = class {
    constructor(locale?: string, options?: any) {
      this.locale = locale
      this.options = options
    }
    locale
    options
    format(value: number, unit: Intl.RelativeTimeFormatUnit) {
      return `${value} ${unit}`
    }
    formatToParts(value: number, unit: Intl.RelativeTimeFormatUnit) {
      return [{ type: 'literal', value: this.format(value, unit) }]
    }
    resolvedOptions() {
      return {
        locale: this.locale,
        numberingSystem: 'latn',
        style: this.options?.style || 'long'
      }
    }
  }

  Object.defineProperty(Intl, 'RelativeTimeFormat', {
    configurable: true,
    writable: true,
    value: MockRelativeTimeFormat as unknown as typeof Intl.RelativeTimeFormat
  })
}

// Mock global de IndexedDB para ambiente de teste (jsdom não tem IndexedDB nativo)
if (typeof window !== 'undefined' && !window.indexedDB) {
  const stores = new Map<string, Map<string, any>>()

  // @ts-ignore
  window.indexedDB = {
    open: vi.fn((dbName: string) => {
      const request = {
        result: {
          objectStoreNames: {
            contains: vi.fn(() => true),
            length: 0
          },
          createObjectStore: vi.fn((storeName: string) => {
            if (!stores.has(storeName)) {
              stores.set(storeName, new Map())
            }
            return {
              add: vi.fn((value: any, key?: string) => {
                const store = stores.get(storeName)!
                store.set(key || value, value)
                return Promise.resolve()
              }),
              put: vi.fn((value: any, key?: string) => {
                const store = stores.get(storeName)!
                store.set(key || value, value)
                return Promise.resolve()
              }),
              get: vi.fn((key: string) => {
                const store = stores.get(storeName)!
                return Promise.resolve(store.get(key))
              }),
              delete: vi.fn((key: string) => {
                const store = stores.get(storeName)!
                store.delete(key)
                return Promise.resolve()
              }),
              clear: vi.fn(() => {
                const store = stores.get(storeName)!
                store.clear()
                return Promise.resolve()
              })
            }
          }),
          transaction: vi.fn((storeNames: string | string[]) => {
            const names = Array.isArray(storeNames) ? storeNames : [storeNames]
            return {
              objectStore: vi.fn((name: string) => {
                if (!stores.has(name)) {
                  stores.set(name, new Map())
                }
                return {
                  add: vi.fn((value: any, key?: string) => {
                    const store = stores.get(name)!
                    store.set(key || value, value)
                    return Promise.resolve()
                  }),
                  put: vi.fn((value: any, key?: string) => {
                    const store = stores.get(name)!
                    store.set(key || value, value)
                    return Promise.resolve()
                  }),
                  get: vi.fn((key: string) => {
                    const store = stores.get(name)!
                    return Promise.resolve(store.get(key))
                  }),
                  delete: vi.fn((key: string) => {
                    const store = stores.get(name)!
                    store.delete(key)
                    return Promise.resolve()
                  })
                }
              })
            }
          })
        },
        onsuccess: null,
        onerror: null,
        onupgradeneeded: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => true)
      } as any

      // Simula abertura bem-sucedida
      setTimeout(() => {
        if (request.onsuccess) {
          request.onsuccess({} as any)
        }
      }, 0)

      return request
    }),
    deleteDatabase: vi.fn(() => ({
      onsuccess: null,
      onerror: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    }))
  } as any
}

// Mock global de idb-keyval para evitar erros de IndexedDB não definido
// Este mock simula o comportamento de idb-keyval usando Map em memória
const idbStores = new Map<string, Map<string, any>>()

// Função auxiliar para obter ou criar um store
function getStore(store?: any): Map<string, any> {
  // Se store foi passado, usa o identificador do store
  // Caso contrário, usa 'default'
  const storeKey = store?.store || store?.name || 'default'

  if (!idbStores.has(storeKey)) {
    idbStores.set(storeKey, new Map())
  }

  return idbStores.get(storeKey)!
}

vi.mock('idb-keyval', () => {
  return {
    createStore: vi.fn((dbName: string, storeName: string) => {
      const storeKey = `${dbName}-${storeName}`
      if (!idbStores.has(storeKey)) {
        idbStores.set(storeKey, new Map())
      }
      return { name: dbName, store: storeKey }
    }),
    get: vi.fn(async (key: string, store?: any) => {
      const storeMap = getStore(store)
      return storeMap.get(key) ?? null
    }),
    set: vi.fn(async (key: string, value: any, store?: any) => {
      const storeMap = getStore(store)
      storeMap.set(key, value)
    }),
    del: vi.fn(async (key: string, store?: any) => {
      const storeMap = getStore(store)
      storeMap.delete(key)
    }),
    clear: vi.fn(async (store?: any) => {
      const storeMap = getStore(store)
      storeMap.clear()
    })
  }
})
