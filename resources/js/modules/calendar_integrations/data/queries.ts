import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { calendarIntegrationKeys } from './keys'
import { listCalendarIntegrations, getCalendarIntegrationById, createCalendarIntegration, updateCalendarIntegration, removeCalendarIntegration } from './api'

export function useListCalendarIntegrations(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ user_id?: number; provider?: string; is_active?: boolean; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ user_id?: number; provider?: string; is_active?: boolean; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => calendarIntegrationKeys.list(businessId.value, params.value)),
        queryFn: () => listCalendarIntegrations({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function useCalendarIntegrationById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => calendarIntegrationKeys.detail(businessId.value, id.value)),
        queryFn: () => getCalendarIntegrationById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreateCalendarIntegration() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createCalendarIntegration(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: calendarIntegrationKeys.lists() })
        },
    })
}

export function useUpdateCalendarIntegration() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateCalendarIntegration(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: calendarIntegrationKeys.lists() })
        },
    })
}

export function useRemoveCalendarIntegration() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeCalendarIntegration(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: calendarIntegrationKeys.lists() })
        },
    })
}
