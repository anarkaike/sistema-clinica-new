import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { scheduleOverrideKeys } from './keys'
import { listScheduleOverrides, getScheduleOverrideById, createScheduleOverride, updateScheduleOverride, removeScheduleOverride } from './api'
import type { ScheduleOverride } from '../domain/model'

export function useListScheduleOverrides(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => scheduleOverrideKeys.list(businessId.value, params.value)),
        queryFn: () => listScheduleOverrides({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function useScheduleOverrideById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => scheduleOverrideKeys.detail(businessId.value, id.value)),
        queryFn: () => getScheduleOverrideById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreateScheduleOverride() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createScheduleOverride(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: scheduleOverrideKeys.lists() })
        },
    })
}

export function useUpdateScheduleOverride() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateScheduleOverride(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: scheduleOverrideKeys.lists() })
        },
    })
}

export function useRemoveScheduleOverride() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeScheduleOverride(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: scheduleOverrideKeys.lists() })
        },
    })
}
