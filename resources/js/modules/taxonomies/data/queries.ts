import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { taxonomyKeys } from './keys'
import { listTaxonomies, getTaxonomyById, createTaxonomy, updateTaxonomy, removeTaxonomy } from './api'

export function useListTaxonomies(
    params: Ref<{ type?: string; parent_id?: number | null; is_global?: boolean; market_vertical_id?: number; search?: string; page?: number; per_page?: number }> | ComputedRef<{ type?: string; parent_id?: number | null; is_global?: boolean; market_vertical_id?: number; search?: string; page?: number; per_page?: number }>
) {
    return useQuery({
        queryKey: computed(() => taxonomyKeys.list(params.value)),
        queryFn: () => listTaxonomies(params.value),
        staleTime: 1000 * 60 * 10, // 10 minutes (taxonomies change rarely)
    })
}

export function useTaxonomiesByType(type: Ref<string> | ComputedRef<string>) {
    return useQuery({
        queryKey: computed(() => taxonomyKeys.byType(type.value)),
        queryFn: () => listTaxonomies({ type: type.value }),
        enabled: computed(() => !!type.value),
        staleTime: 1000 * 60 * 10,
    })
}

export function useTaxonomyById(id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => taxonomyKeys.detail(id.value)),
        queryFn: () => getTaxonomyById(id.value),
        enabled: computed(() => !!id.value && id.value > 0),
    })
}

export function useCreateTaxonomy() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createTaxonomy(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: taxonomyKeys.lists() })
        },
    })
}

export function useUpdateTaxonomy() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateTaxonomy(id, payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: taxonomyKeys.lists() })
            queryClient.invalidateQueries({ queryKey: taxonomyKeys.detail(variables.id) })
        },
    })
}

export function useRemoveTaxonomy() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeTaxonomy(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: taxonomyKeys.lists() })
        },
    })
}
