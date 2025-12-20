import { computed, watch, type ComputedRef } from 'vue'
import { useRolesCatalog } from '../../../modules/roles/catalog/roles.store'
import { useListRoles } from '../../../modules/roles/data/queries'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useAuthStore } from '../../../stores/auth'
import type { Role } from '../../../modules/roles/domain/model'
import type { FilterProvider } from '../types/FilterProvider'
import type { FilterOption } from '../types/FilterCategory'

/**
 * Provider centralizado para filtros de perfis de usuários (roles)
 *
 * Centraliza TODA a lógica de negócio relacionada a roles:
 * - Como buscar (catálogo + query)
 * - Como formatar (slug, role_name)
 * - Labels e traduções
 * - Configurações padrão
 */
export class RoleFilterProvider implements FilterProvider {
  private businessId: ComputedRef<number>
  private rolesQuery: ReturnType<typeof useListRoles>
  private catalogOptions: ComputedRef<FilterOption[]>

  constructor(businessId: ComputedRef<number>) {
    this.businessId = businessId

    // Configuração padrão para buscar roles
    const rolesParams = computed(() => ({
      search: '',
      page: 1,
      per_page: 100,
      filters: {}
    }))

    // Roles são globais (businessFilterEnabled retorna false no backend)
    // Mas useListRoles precisa de um businessId para criar o queryKey
    // Como roles são globais, podemos usar qualquer businessId válido
    // Usamos o businessId real quando disponível, ou 1 como fallback
    // IMPORTANTE: Usamos 1 como fallback porque roles são globais e qualquer businessId funciona
    const initialBusinessId = this.businessId.value > 0 ? this.businessId.value : 1

    // Cria o query com o businessId inicial
    // O queryKey dentro do useListRoles é computed, então ele será atualizado quando necessário
    this.rolesQuery = useListRoles(initialBusinessId, rolesParams)

    // Força o refetch quando o businessId mudar para garantir que os dados sejam carregados
    // Isso é necessário porque o queryKey muda quando businessId muda
    watch(() => this.businessId.value, (newId, oldId) => {
      const effectiveNewId = newId > 0 ? newId : 1
      const effectiveOldId = (oldId ?? 0) > 0 ? oldId : 1

      console.log('[RoleFilterProvider] businessId mudou:', {
        oldId: effectiveOldId,
        newId: effectiveNewId,
        hasRefetch: !!this.rolesQuery.refetch
      })

      if (this.rolesQuery.refetch && effectiveNewId !== effectiveOldId) {
        // Usa setTimeout para garantir que seja executado após o ciclo de renderização
        setTimeout(() => {
          console.log('[RoleFilterProvider] Executando refetch após mudança de businessId...')
          this.rolesQuery.refetch().then(() => {
            console.log('[RoleFilterProvider] Refetch concluído com sucesso')
          }).catch((e) => {
            console.error('[RoleFilterProvider] Erro no refetch:', e)
          })
        }, 100)
      }
    }, { immediate: true })

    // Força execução inicial do query se ainda não foi executado
    // Isso garante que os dados sejam carregados mesmo se o watch não disparar
    setTimeout(() => {
      if (this.rolesQuery.refetch) {
        const hasData = !!this.rolesQuery.data?.value
        const isLoading = this.rolesQuery.isLoading?.value
        const isError = this.rolesQuery.isError?.value

        console.log('[RoleFilterProvider] Estado inicial do query:', {
          hasData,
          isLoading,
          isError,
          businessId: initialBusinessId,
          queryData: this.rolesQuery.data?.value ? {
            hasRows: !!this.rolesQuery.data.value.rows,
            rowsLength: Array.isArray(this.rolesQuery.data.value.rows) ? this.rolesQuery.data.value.rows.length : 0,
            hasIds: !!this.rolesQuery.data.value.ids,
            idsLength: Array.isArray(this.rolesQuery.data.value.ids) ? this.rolesQuery.data.value.ids.length : 0
          } : null
        })

        if (!hasData && !isLoading && !isError) {
          console.log('[RoleFilterProvider] Forçando execução inicial do query...')
          this.rolesQuery.refetch().then(() => {
            console.log('[RoleFilterProvider] Execução inicial concluída')
          }).catch((e) => {
            console.error('[RoleFilterProvider] Erro na execução inicial:', e)
          })
        }
      }
    }, 300)

    // Busca opções do catálogo
    const store = useRolesCatalog(pinia)
    const { records } = storeToRefs(store)

    this.catalogOptions = computed(() => {
      const auth = useAuthStore(pinia)
      const userRole = auth.user?.role || auth.membership?.role || null
      const isAdminSaas = userRole === 'admin-saas'

      const roles = Array.from(records.value.values())
      return roles
        .filter((role: Role) => {
          // Filtra roles admin-saas se o usuário não for admin-saas
          if (!isAdminSaas && role.is_admin_saas) {
            return false
          }
          return role.slug && role.role_name
        })
        .map((role: Role) => ({
          value: role.slug,
          label: role.role_name,
          id: role.id,
          description: role.description
        }))
        .sort((a, b) => a.label.localeCompare(b.label))
    })
  }

  /**
   * Busca opções de forma assíncrona
   */
  async getOptions(): Promise<FilterOption[]> {
    // Primeiro tenta usar dados do catálogo (mais rápido)
    const catalogOptions = this.catalogOptions.value
    if (catalogOptions.length > 0) {
      return catalogOptions
    }

    // Se catálogo vazio, tenta usar dados do query diretamente
    const queryData = this.rolesQuery.data?.value
    const queryRows = queryData?.rows || []

    if (Array.isArray(queryRows) && queryRows.length > 0) {
      const auth = useAuthStore(pinia)
      const userRole = auth.user?.role || auth.membership?.role || null
      const isAdminSaas = userRole === 'admin-saas'

      return queryRows
        .filter((role: any) => {
          // Filtra roles admin-saas se o usuário não for admin-saas
          if (!isAdminSaas && role?.is_admin_saas) {
            return false
          }
          return role?.slug && role?.role_name
        })
        .map((role: any) => ({
          value: role.slug,
          label: role.role_name,
          id: role.id,
          description: role.description
        }))
        .sort((a, b) => a.label.localeCompare(b.label))
    }

    return []
  }

  /**
   * Busca opções de forma reativa (computed)
   */
  getOptionsReactive(): ComputedRef<FilterOption[]> {
    return computed(() => {
      // Primeiro tenta usar dados do catálogo (mais rápido e reativo)
      const catalogOptions = this.catalogOptions.value
      if (catalogOptions.length > 0) {
        console.log('[RoleFilterProvider] ✅ Usando dados do catálogo:', catalogOptions.length, 'perfis', catalogOptions.map(r => r.label))
        return catalogOptions
      }

      // Se catálogo vazio, tenta usar dados do query diretamente
      const queryData = this.rolesQuery.data?.value
      const isLoading = this.rolesQuery.isLoading?.value
      const isError = this.rolesQuery.isError?.value
      const error = this.rolesQuery.error?.value

      console.log('[RoleFilterProvider] 📊 Estado do query:', {
        hasData: !!queryData,
        isLoading,
        isError,
        error: error ? String(error) : null,
        businessId: this.businessId.value,
        queryDataStructure: queryData ? {
          keys: Object.keys(queryData),
          hasRows: !!queryData.rows,
          rowsType: Array.isArray(queryData.rows) ? 'array' : typeof queryData.rows,
          rowsLength: Array.isArray(queryData.rows) ? queryData.rows.length : 'N/A',
          hasIds: !!queryData.ids,
          idsLength: Array.isArray(queryData.ids) ? queryData.ids.length : 'N/A'
        } : null
      })

      // Tenta acessar os dados do query de diferentes formas
      let queryRows: any[] = []

      if (queryData) {
        // Primeiro tenta usar rows diretamente
        if (Array.isArray(queryData.rows)) {
          queryRows = queryData.rows
        }
        // Se não tem rows, tenta usar ids para buscar no catálogo
        else if (Array.isArray(queryData.ids) && queryData.ids.length > 0) {
          const store = useRolesCatalog(pinia)
          queryRows = queryData.ids
            .map((id: number) => store.records.get(id))
            .filter(Boolean)
        }
      }

      if (Array.isArray(queryRows) && queryRows.length > 0) {
        console.log('[RoleFilterProvider] ✅ Usando dados do query:', queryRows.length, 'perfis', queryRows.map((r: any) => r?.role_name || r?.label))

        const auth = useAuthStore(pinia)
        const userRole = auth.user?.role || auth.membership?.role || null
        const isAdminSaas = userRole === 'admin-saas'

        const options = queryRows
          .filter((role: any) => {
            // Filtra roles admin-saas se o usuário não for admin-saas
            if (!isAdminSaas && role?.is_admin_saas) {
              return false
            }
            return role?.slug && role?.role_name
          })
          .map((role: any) => ({
            value: role.slug,
            label: role.role_name,
            id: role.id,
            description: role.description
          }))
          .sort((a, b) => a.label.localeCompare(b.label))
        console.log('[RoleFilterProvider] ✅ Opções filtradas:', options.length, options.map(o => o.label))
        return options
      }

      // Se está carregando, retorna array vazio (será atualizado quando carregar)
      if (isLoading) {
        console.log('[RoleFilterProvider] ⏳ Query ainda carregando...')
        return []
      }

      // Se há erro, loga e retorna vazio
      if (isError) {
        console.error('[RoleFilterProvider] ❌ Erro no query:', error)
        return []
      }

      console.log('[RoleFilterProvider] ⚠️ Nenhuma opção disponível - catálogo vazio e query sem dados')
      return []
    })
  }

  /**
   * Obtém o label para um valor específico (slug)
   */
  getLabel(value: any): string {
    const options = this.getOptionsReactive().value
    const option = options.find(opt => opt.value === value)
    return option?.label || String(value)
  }

  /**
   * Verifica se está carregando
   */
  isLoading(): boolean {
    return this.rolesQuery.isLoading?.value || false
  }

  /**
   * Verifica se houve erro
   */
  hasError(): boolean {
    return this.rolesQuery.isError?.value || false
  }
}

