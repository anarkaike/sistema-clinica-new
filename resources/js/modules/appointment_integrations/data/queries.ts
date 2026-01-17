import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { appointmentIntegrationKeys } from './keys'
import { listAppointmentIntegrations, getAppointmentIntegrationById, createAppointmentIntegration, updateAppointmentIntegration, removeAppointmentIntegration } from './api'

export function useListAppointmentIntegrations(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ appointment_id?: number; calendar_integration_id?: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ appointment_id?: number; calendar_integration_id?: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => appointmentIntegrationKeys.list(businessId.value, params.value)),
        queryFn: () => listAppointmentIntegrations({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function useAppointmentIntegrationById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => appointmentIntegrationKeys.detail(businessId.value, id.value)),
        queryFn: () => getAppointmentIntegrationById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreateAppointmentIntegration() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createAppointmentIntegration(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: appointmentIntegrationKeys.lists() })
        },
    })
}

export function useUpdateAppointmentIntegration() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateAppointmentIntegration(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: appointmentIntegrationKeys.lists() })
        },
    })
}

export function useRemoveAppointmentIntegration() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeAppointmentIntegration(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: appointmentIntegrationKeys.lists() })
        },
    })
}
