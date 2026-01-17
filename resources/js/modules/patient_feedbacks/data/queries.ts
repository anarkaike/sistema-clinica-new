import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { patientFeedbackKeys } from './keys'
import { listPatientFeedbacks, getPatientFeedbackById, createPatientFeedback } from './api'

export function useListPatientFeedbacks(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => patientFeedbackKeys.list(businessId.value, params.value)),
        queryFn: () => listPatientFeedbacks({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function usePatientFeedbackById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => patientFeedbackKeys.detail(businessId.value, id.value)),
        queryFn: () => getPatientFeedbackById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreatePatientFeedback() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createPatientFeedback(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: patientFeedbackKeys.lists() })
        },
    })
}
