import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Plan } from '../domain/model'

export const usePlansCatalog = defineStore('plans-catalog', () => {
    const records = ref<Map<number, Plan>>(new Map())
    const lastSync = ref<string | null>(null)

    const all = computed(() => Array.from(records.value.values()))
    const byId = (id: number) => records.value.get(id)
    const count = computed(() => records.value.size)

    function upsert(plan: Plan) {
        const id = plan.id || plan.plan_id
        if (id) {
            records.value.set(id, { ...plan, id })
        }
    }

    function upsertMany(plans: Plan[]) {
        plans.forEach(upsert)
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
        count,
        upsert,
        upsertMany,
        remove,
        clear,
        setLastSync,
    }
})
