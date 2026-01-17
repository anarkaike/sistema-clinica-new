import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useScheduleOverridesCatalog } from './scheduleOverrides.store'
import { pinia } from '@/stores'

export function useScheduleOverridesSelectors() {
    const store = useScheduleOverridesCatalog(pinia)
    const { all, count, lastSync } = storeToRefs(store)

    const upcoming = computed(() => {
        const now = new Date().toISOString()
        return all.value.filter((o) => o.start_time > now)
    })

    const past = computed(() => {
        const now = new Date().toISOString()
        return all.value.filter((o) => o.end_time < now)
    })

    return {
        all,
        count,
        lastSync,
        upcoming,
        past,
        byId: store.byId,
        byDate: store.byDate,
        byUser: store.byUser,
    }
}
