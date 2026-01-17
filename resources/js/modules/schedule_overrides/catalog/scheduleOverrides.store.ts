import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ScheduleOverride } from '../domain/model'

export const useScheduleOverridesCatalog = defineStore('schedule-overrides-catalog', () => {
    const records = ref<Map<number, ScheduleOverride>>(new Map())
    const lastSync = ref<string | null>(null)

    const all = computed(() => Array.from(records.value.values()))
    const byId = (id: number) => records.value.get(id)
    const count = computed(() => records.value.size)

    const byDate = (date: string) => all.value.filter((o) => {
        const overrideDate = o.start_time?.split('T')[0]
        return overrideDate === date
    })

    const byUser = (userId: number) => all.value.filter((o) => o.user_id === userId)

    function upsert(override: ScheduleOverride) {
        const id = override.id || override.schedule_override_id
        if (id) {
            records.value.set(id, { ...override, id })
        }
    }

    function upsertMany(overrides: ScheduleOverride[]) {
        overrides.forEach(upsert)
    }

    function remove(id: number) {
        records.value.delete(id)
    }

    function clear() {
        records.value.clear()
        lastSync.value = null
    }

    function setLastSync(time: string) {
        lastSync.value = time
    }

    return {
        records,
        lastSync,
        all,
        byId,
        byDate,
        byUser,
        count,
        upsert,
        upsertMany,
        remove,
        clear,
        setLastSync,
    }
})
