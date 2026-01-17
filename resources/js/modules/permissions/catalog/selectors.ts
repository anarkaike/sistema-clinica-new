import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { usePermissionsCatalog } from './permissions.store'
import { pinia } from '@/stores'

export function usePermissionsSelectors() {
    const store = usePermissionsCatalog(pinia)
    const { all, count, lastSync } = storeToRefs(store)

    const permissionOptions = computed(() =>
        all.value.map((p) => ({
            value: p.id,
            label: p.permission_name,
            slug: p.slug,
            description: p.description,
        }))
    )

    const bySlug = (slug: string) => all.value.find((p) => p.slug === slug)

    return {
        all,
        count,
        lastSync,
        permissionOptions,
        byId: store.byId,
        bySlug,
    }
}
