import type { FilterProvider } from '../types/FilterProvider'
import type { ComputedRef } from 'vue'

/**
 * Registry para registro e reutilização de FilterProviders
 * 
 * Permite registrar providers uma vez e reutilizá-los em qualquer lugar
 */
class FilterProviderRegistryClass {
  private providers: Map<string, () => FilterProvider> = new Map()

  /**
   * Registra um provider factory
   * @param key Chave única para identificar o provider
   * @param factory Função que cria o provider (pode receber dependências como businessId)
   */
  register(key: string, factory: () => FilterProvider): void {
    this.providers.set(key, factory)
  }

  /**
   * Registra um provider factory que precisa de businessId
   */
  registerWithBusinessId(
    key: string,
    factory: (businessId: ComputedRef<number>) => FilterProvider
  ): void {
    // Cria uma factory que será chamada com businessId quando necessário
    this.providers.set(key, () => {
      throw new Error(
        `Provider "${key}" requires businessId. Use getWithBusinessId() instead.`
      )
    })
    // Armazena a factory original separadamente
    ;(this as any)[`_factory_${key}`] = factory
  }

  /**
   * Obtém um provider registrado
   */
  get(key: string): FilterProvider | null {
    const factory = this.providers.get(key)
    if (!factory) {
      return null
    }
    return factory()
  }

  /**
   * Obtém um provider que precisa de businessId
   */
  getWithBusinessId(key: string, businessId: ComputedRef<number>): FilterProvider | null {
    const factory = (this as any)[`_factory_${key}`]
    if (!factory) {
      // Tenta obter sem businessId
      return this.get(key)
    }
    return factory(businessId)
  }

  /**
   * Verifica se um provider está registrado
   */
  has(key: string): boolean {
    return this.providers.has(key) || !!(this as any)[`_factory_${key}`]
  }

  /**
   * Remove um provider do registry
   */
  unregister(key: string): void {
    this.providers.delete(key)
    delete (this as any)[`_factory_${key}`]
  }

  /**
   * Lista todas as chaves registradas
   */
  listKeys(): string[] {
    return Array.from(this.providers.keys())
  }
}

export const FilterProviderRegistry = new FilterProviderRegistryClass()

