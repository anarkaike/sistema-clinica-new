import { computed, Ref } from 'vue';

interface FilterCategory {
  type: string;
  field?: string;
  key: string;
  options?: Array<{ value: any; label: string }>;
}

interface FilterOptions {
  search: Ref<string>;
  filters: Ref<Record<string, any>>;
  records: Ref<Map<any, any> | Array<any>>; // Pode ser Map ou Array
  businessId: Ref<number>;
  filterCategories: Ref<FilterCategory[]>;
  matchFunction: (item: any, searchTerm: string) => boolean; // Ex: serviceMatches ou scheduleMatches
  summaryKeyGenerator?: (businessId: number, params: { search: string; filters: Record<string, any> }) => string; // Opcional, para resumo baseado em store
  store?: any; // Opcional, se estiver usando um store para resumo
  scopeFunction?: (allRecords: Array<any>, businessId: string) => Array<any>; // Opcional, ex: scopeByBusiness
}

export function useFilterCounts(options: FilterOptions) {
  const {
    search,
    filters,
    records,
    businessId,
    filterCategories,
    matchFunction,
    summaryKeyGenerator,
    store,
    scopeFunction
  } = options;

  const filterCounts = computed(() => {
    // Tenta obter do resumo do store se disponível
    if (summaryKeyGenerator && store) {
      const sumKey = summaryKeyGenerator(businessId.value, { search: search.value, filters: filters.value });
      const summary = store.getSummary(sumKey);
      const fromSummary = summary?.counts;
      if (fromSummary && typeof fromSummary === 'object') return fromSummary;
    }

    const all = Array.isArray(records.value) ? records.value : Array.from(records.value.values());
    const scoped = scopeFunction ? scopeFunction(all, String(businessId.value)) : all;
    const filtered = search.value ? scoped.filter(u => matchFunction(u, search.value)) : scoped;

    const result: Record<string, Record<string, number>> = {};
    (Array.isArray(filterCategories.value) ? filterCategories.value : []).forEach(cat => {
      if (cat.type !== 'options') return;
      const field = cat.field || cat.key;
      result[cat.key] = {};
      const opts = Array.isArray(cat.options) ? cat.options : [];
      opts.forEach(o => { result[cat.key][o.value] = 0; });
      filtered.forEach((u: any) => {
        const val = String(u?.[field] || '').toLowerCase();
        const match = opts.find(o => String(o.value).toLowerCase() === val);
        if (match) result[cat.key][match.value] = (result[cat.key][match.value] || 0) + 1;
      });
    });
    return result;
  });

  return { filterCounts };
}
