import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { anamnesisAnswerKeys } from './keys'
import { listAnamnesisAnswers, getAnamnesisAnswerById, getPatientAnswers, createAnamnesisAnswer, bulkCreateAnamnesisAnswers, updateAnamnesisAnswer, removeAnamnesisAnswer } from './api'

export function useListAnamnesisAnswers(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ user_patient_id?: number; anamnesis_question_id?: number; search?: string; page?: number; per_page?: number }> | ComputedRef<{ user_patient_id?: number; anamnesis_question_id?: number; search?: string; page?: number; per_page?: number }>
) {
    return useQuery({
        queryKey: computed(() => anamnesisAnswerKeys.list(businessId.value, params.value)),
        queryFn: () => listAnamnesisAnswers({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function usePatientAnamnesisAnswers(businessId: Ref<number> | ComputedRef<number>, patientId: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => anamnesisAnswerKeys.byPatient(businessId.value, patientId.value)),
        queryFn: () => getPatientAnswers(businessId.value, patientId.value),
        enabled: computed(() => !!businessId.value && !!patientId.value && patientId.value > 0),
    })
}

export function useAnamnesisAnswerById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => anamnesisAnswerKeys.detail(businessId.value, id.value)),
        queryFn: () => getAnamnesisAnswerById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreateAnamnesisAnswer() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createAnamnesisAnswer(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisAnswerKeys.lists() })
        },
    })
}

export function useBulkCreateAnamnesisAnswers() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => bulkCreateAnamnesisAnswers(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisAnswerKeys.lists() })
        },
    })
}

export function useUpdateAnamnesisAnswer() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateAnamnesisAnswer(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisAnswerKeys.lists() })
        },
    })
}

export function useRemoveAnamnesisAnswer() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeAnamnesisAnswer(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisAnswerKeys.lists() })
        },
    })
}
