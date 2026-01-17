import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { anamnesisQuestionKeys } from './keys'
import { listAnamnesisQuestions, getAnamnesisQuestionById, createAnamnesisQuestion, updateAnamnesisQuestion, removeAnamnesisQuestion } from './api'
import type { AnamnesisQuestion } from '../domain/model'

export function useListAnamnesisQuestions(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => anamnesisQuestionKeys.list(businessId.value, params.value)),
        queryFn: () => listAnamnesisQuestions({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function useAnamnesisQuestionById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => anamnesisQuestionKeys.detail(businessId.value, id.value)),
        queryFn: () => getAnamnesisQuestionById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreateAnamnesisQuestion() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createAnamnesisQuestion(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisQuestionKeys.lists() })
        },
    })
}

export function useUpdateAnamnesisQuestion() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateAnamnesisQuestion(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisQuestionKeys.lists() })
        },
    })
}

export function useRemoveAnamnesisQuestion() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeAnamnesisQuestion(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: anamnesisQuestionKeys.lists() })
        },
    })
}
