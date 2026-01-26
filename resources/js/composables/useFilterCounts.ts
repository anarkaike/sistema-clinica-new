import { computed, Ref } from 'vue';
import dayjs from 'dayjs';
import type { FilterCategory } from '@common/filters/types/FilterCategory';

interface FilterOptions {
  search: Ref<string>;
  filters: Ref<Record<string, any>>;
  records: Ref<Map<any, any> | Array<any>>; // Pode ser Map ou Array
  businessId: Ref<number>;
  filterCategories: Ref<any[]>;
  matchFunction: (item: any, searchTerm: string) => boolean; // Ex: serviceMatches ou scheduleMatches
  summaryKeyGenerator?: (businessId: number, params: { search: string; filters: Record<string, any> }) => string; // Opcional, para resumo baseado em store
  store?: any; // Opcional, se estiver usando um store para resumo
  scopeFunction?: (allRecords: Array<any>, businessId: number) => Array<any>; // Opcional, ex: scopeByBusiness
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
    const scoped = scopeFunction ? scopeFunction(all, businessId.value) : all;
    const filtered = search.value ? scoped.filter(u => matchFunction(u, search.value)) : scoped;

    const result: Record<string, Record<string, number>> = {};
    const categories = Array.isArray(filterCategories.value) ? filterCategories.value : [];

    categories.forEach(cat => {
      if (cat.type === 'options') {
        const field = cat.field || cat.key;
        result[cat.key] = {};
        const opts = Array.isArray(cat.options) ? cat.options : [];
        opts.forEach(o => { result[cat.key][o.value] = 0; });
        filtered.forEach((u: any) => {
          const rawValue = cat.valueMapper ? cat.valueMapper(u) : (u as any)?.[field];
          const val = String(rawValue || '').toLowerCase();
          const match = opts.find(o => String(o.value).toLowerCase() === val);
          if (match) result[cat.key][match.value] = (result[cat.key][match.value] || 0) + 1;
        });
        return;
      }

      if (cat.type === 'period' && 'predefinedPeriods' in cat && Array.isArray((cat as any).predefinedPeriods) && (cat as any).predefinedPeriods.length > 0) {
        const field = cat.field || cat.key;
        result[cat.key] = {};

        const presets = (cat as any).predefinedPeriods.map((p: any) => ({
          key: p.key,
          start: dayjs(p.startDate, 'YYYY-MM-DD'),
          end: dayjs(p.endDate, 'YYYY-MM-DD')
        }));

        presets.forEach(p => {
          result[cat.key][p.key] = 0;
        });

        filtered.forEach((u: any) => {
          const rawValue = (cat as any).valueMapper ? (cat as any).valueMapper(u) : (u as any)?.[field];
          if (!rawValue) return;
          const d = dayjs(String(rawValue).slice(0, 10));
          if (!d.isValid()) return;

          presets.forEach(p => {
            const inStart = d.isSame(p.start, 'day') || d.isAfter(p.start, 'day');
            const inEnd = d.isSame(p.end, 'day') || d.isBefore(p.end, 'day');
            if (inStart && inEnd) {
              result[cat.key][p.key] = (result[cat.key][p.key] || 0) + 1;
            }
          });
        });
      }
    });
    return result;
  });

  return { filterCounts };
}
