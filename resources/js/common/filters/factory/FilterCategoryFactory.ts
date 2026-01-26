import { computed, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'
import type { FilterCategory, FilterCategoryConfig, PredefinedPeriod, FilterOption } from '../types/FilterCategory'
import { FilterProviderRegistry } from '../registry/FilterProviderRegistry'
import { LookupFilterProvider } from '../providers/LookupFilterProvider'
import type { FilterProvider } from '../types/FilterProvider'
import { getPredefinedDatePeriods } from '../utils/datePeriods'
import { logger } from '@/utils/logger'

/**
 * Factory para criar categorias de filtros de forma simplificada
 * 
 * Usa Factory Pattern para abstrair a complexidade de criação de filtros
 */
export class FilterCategoryFactory {
  private businessId: ComputedRef<number>
  private t: ReturnType<typeof useI18n>['t']

  constructor(businessId: ComputedRef<number>) {
    this.businessId = businessId
    const { t } = useI18n()
    this.t = t
  }

  /**
   * Cria uma categoria de filtro a partir de uma configuração
   */
  create(config: FilterCategoryConfig): ComputedRef<FilterCategory> {
    // Inicializa provider se necessário (fora do computed para evitar recriação)
    let provider: FilterProvider | null = null
    let providerOptionsRef: ComputedRef<FilterOption[]> | null = null

    if (config.providerKey) {
      provider = FilterProviderRegistry.getWithBusinessId(
        config.providerKey,
        this.businessId
      )
      if (provider) {
        providerOptionsRef = provider.getOptionsReactive()
        logger.log('[FilterCategoryFactory] Provider criado:', {
          providerKey: config.providerKey,
          hasProvider: !!provider,
          hasOptionsRef: !!providerOptionsRef,
          initialOptionsCount: providerOptionsRef?.value?.length || 0
        })
      } else {
        logger.warn('[FilterCategoryFactory] Provider não encontrado:', config.providerKey)
      }
    } else if (config.lookupType) {
      logger.log('[FilterCategoryFactory] Criando LookupFilterProvider para:', config.lookupType)
      try {
        provider = new LookupFilterProvider(config.lookupType, {
          idMode: 'value'
        })
        providerOptionsRef = provider.getOptionsReactive()
      } catch (e) {
        logger.error('[FilterCategoryFactory] Erro ao criar LookupFilterProvider:', e)
        throw e
      }
    }

    return computed(() => {
      const baseCategory: FilterCategory = {
        key: config.key,
        label: config.label || '',
        title: config.title,
        icon: config.icon,
        type: 'options',
        selection: config.selection || 'single',
        searchable: config.searchable,
        searchPlaceholder: config.searchPlaceholder,
        field: config.field,
        valueMapper: config.valueMapper
      }

      // Se tem providerOptions reativo, usa ele (dentro do computed para ser reativo)
      if (providerOptionsRef) {
        // Acessa o valor dentro do computed para garantir reatividade
        const options = providerOptionsRef.value || []
        baseCategory.options = options
        logger.log('[FilterCategoryFactory] Opções do provider para', config.key + ':', {
          optionsCount: options.length,
          options: options.map((o: any) => ({ value: o.value, label: o.label }))
        })
      }
      // Se tem staticOptions, usa diretamente
      else if (config.staticOptions) {
        baseCategory.options = config.staticOptions
      }

      return baseCategory
    })
  }

  /**
   * Cria múltiplas categorias de uma vez
   */
  createMultiple(configs: FilterCategoryConfig[]): ComputedRef<FilterCategory[]> {
    return computed(() => {
      return configs.map(config => this.create(config).value)
    })
  }

  /**
   * Cria um filtro de lookup de forma simplificada
   */
  createLookupFilter(config: {
    key: string
    lookupType: string
    label?: string
    icon?: string
    field?: string
    valueMapper?: (item: any) => any
    selection?: 'single' | 'multiple'
  }): ComputedRef<FilterCategory> {
    return this.create({
      ...config,
      lookupType: config.lookupType
    })
  }

  /**
   * Cria um filtro de provider de forma simplificada
   */
  createProviderFilter(config: {
    key: string
    providerKey: string
    label?: string
    icon?: string
    field?: string
    searchable?: boolean
    searchPlaceholder?: string
    selection?: 'single' | 'multiple'
  }): ComputedRef<FilterCategory> {
    return this.create({
      ...config,
      providerKey: config.providerKey
    })
  }

  /**
   * Cria um filtro estático de forma simplificada
   */
  createStaticFilter(config: {
    key: string
    options: Array<{ value: any; label: string }>
    label?: string
    icon?: string
    field?: string
    selection?: 'single' | 'multiple'
    searchable?: boolean
    searchPlaceholder?: string
  }): ComputedRef<FilterCategory> {
    return this.create({
      ...config,
      staticOptions: config.options
    })
  }

  /**
   * Cria um filtro de período (date range) com períodos pré-definidos
   */
  createPeriodFilter(config: {
    key: string
    label: string
    title?: string
    icon?: string
    usePredefinedPeriods?: boolean
  }): FilterCategory {
    const periods: PredefinedPeriod[] = config.usePredefinedPeriods !== false
      ? getPredefinedDatePeriods().map((period) => {
        const labelKey = `period.${period.key}`
        const hintKey = this.getPeriodHintKey(period.key)
        return {
          key: period.key,
          label: this.t(labelKey) || period.key,
          hint: hintKey ? this.t(hintKey) : undefined,
          startDate: period.startDate,
          endDate: period.endDate
        }
      })
      : []

    return {
      key: config.key,
      label: config.label,
      title: config.title,
      icon: config.icon || 'Calendar',
      type: 'period',
      predefinedPeriods: periods.length > 0 ? periods : undefined,
      field: config.key
    }
  }

  /**
   * Retorna a chave de tradução para o hint do período
   */
  private getPeriodHintKey(periodKey: string): string | null {
    const hintMap: Record<string, string> = {
      today: 'period.oneDay',
      yesterday: 'period.oneDay',
      dayBeforeYesterday: 'period.oneDay',
      thisWeek: 'period.monSun',
      lastWeek: 'period.monSun',
      twoWeeksAgo: 'period.monSun',
      thisMonth: 'period.firstLast',
      lastMonth: 'period.firstLast',
      twoMonthsAgo: 'period.firstLast',
      thisYear: 'period.janDec',
      last3Days: 'period.threeDays',
      last5Days: 'period.fiveDays',
      last7Days: 'period.sevenDays',
      last15Days: 'period.fifteenDays',
      last30Days: 'period.thirtyDays',
      last60Days: 'period.sixtyDays',
      last90Days: 'period.ninetyDays'
    }
    return hintMap[periodKey] || null
  }

  /**
   * Cria um filtro de intervalo de tempo
   */
  createTimeRangeFilter(config: {
    key: string
    label: string
    title?: string
    icon?: string
  }): FilterCategory {
    return {
      key: config.key,
      label: config.label,
      title: config.title,
      icon: config.icon || 'Clock',
      type: 'time_range'
    }
  }
}
