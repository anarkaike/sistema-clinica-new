import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Lookup, LookupOption } from '../domain/model'

export const useLookupsCatalog = defineStore('lookups-catalog', () => {
    // Armazena lookups por tipo
    const recordsByType = ref<Map<string, Lookup[]>>(new Map())
    const lastSyncByType = ref<Map<string, string>>(new Map())

    // Computed para todos os lookups
    const all = computed(() => {
        const result: Lookup[] = []
        recordsByType.value.forEach((lookups) => {
            result.push(...lookups)
        })
        return result
    })

    const types = computed(() => Array.from(recordsByType.value.keys()))

    function byType(type: string): Lookup[] {
        return recordsByType.value.get(type) || []
    }

    function byId(lookupId: number): Lookup | undefined {
        for (const lookups of recordsByType.value.values()) {
            const found = lookups.find((l) => l.lookup_id === lookupId)
            if (found) return found
        }
        return undefined
    }

    function activeByType(type: string): Lookup[] {
        return byType(type).filter((l) => l.is_active)
    }

    function optionsByType(type: string, idMode: 'id' | 'value' = 'id'): LookupOption[] {
        return activeByType(type)
            .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
            .map((l) => ({
                id: l.lookup_id,
                value: idMode === 'id' ? l.lookup_id : l.value,
                label: l.label,
                color: l.color_hex,
            }))
    }

    function setLookupsForType(type: string, lookups: Lookup[]) {
        recordsByType.value.set(type, lookups)
        lastSyncByType.value.set(type, new Date().toISOString())
    }

    function upsertLookup(lookup: Lookup) {
        const type = lookup.type
        const existing = recordsByType.value.get(type) || []
        const index = existing.findIndex((l) => l.lookup_id === lookup.lookup_id)
        if (index >= 0) {
            existing[index] = lookup
        } else {
            existing.push(lookup)
        }
        recordsByType.value.set(type, existing)
    }

    function removeLookup(lookupId: number) {
        recordsByType.value.forEach((lookups, type) => {
            const filtered = lookups.filter((l) => l.lookup_id !== lookupId)
            recordsByType.value.set(type, filtered)
        })
    }

    function clearType(type: string) {
        recordsByType.value.delete(type)
        lastSyncByType.value.delete(type)
    }

    function clear() {
        recordsByType.value.clear()
        lastSyncByType.value.clear()
    }

    function getLastSync(type: string): string | null {
        return lastSyncByType.value.get(type) || null
    }

    return {
        recordsByType,
        lastSyncByType,
        all,
        types,
        byType,
        byId,
        activeByType,
        optionsByType,
        setLookupsForType,
        upsertLookup,
        removeLookup,
        clearType,
        clear,
        getLastSync,
    }
})
