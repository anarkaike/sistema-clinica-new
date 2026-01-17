import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Permission } from '../domain/model'

export const usePermissionsCatalog = defineStore('permissions-catalog', () => {
    const records = ref<Map<number, Permission>>(new Map())
    const lastSync = ref<string | null>(null)

    const all = computed(() => Array.from(records.value.values()))
    const byId = (id: number) => records.value.get(id)
    const count = computed(() => records.value.size)

    function upsert(permission: Permission) {
        const id = permission.id || permission.permission_id
        if (id) {
            records.value.set(id, { ...permission, id })
        }
    }

    function upsertMany(permissions: Permission[]) {
        permissions.forEach(upsert)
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
