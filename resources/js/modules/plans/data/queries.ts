import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { planKeys } from './keys'
import { listPlans, getPlanById, createPlan, updatePlan, removePlan } from './api'
import type { Plan } from '../domain/model'

export function useListPlans(
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => planKeys.list(params.value)),
        queryFn: () => listPlans(params.value),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function usePlanById(id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => planKeys.detail(id.value)),
        queryFn: () => getPlanById(id.value),
        enabled: computed(() => !!id.value && id.value > 0),
    })
}

export function useCreatePlan() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createPlan(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: planKeys.lists() })
        },
    })
}

export function useUpdatePlan() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updatePlan(id, payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: planKeys.lists() })
            queryClient.invalidateQueries({ queryKey: planKeys.detail(variables.id) })
        },
    })
}

export function useRemovePlan() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removePlan(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: planKeys.lists() })
        },
    })
}
