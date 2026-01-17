import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { usePlansCatalog } from './plans.store'
import { pinia } from '@/stores'

export function usePlansSelectors() {
    const store = usePlansCatalog(pinia)
    const { all, count, lastSync } = storeToRefs(store)

    const activePlans = computed(() => all.value.filter((p) => p.is_active !== false))
    const inactivePlans = computed(() => all.value.filter((p) => p.is_active === false))

    const planOptions = computed(() =>
        activePlans.value.map((p) => ({
            value: p.id,
            label: p.name,
            description: p.description,
            price: p.price,
        }))
    )

    return {
        all,
        count,
        lastSync,
        activePlans,
        inactivePlans,
        planOptions,
        byId: store.byId,
    }
}
