import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '@/services/http'
import type { Ref } from 'vue'
import { computed } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { storeToRefs } from 'pinia'

export interface WorkSchedule {
    user_work_schedule_id?: number
    user_id: number
    business_id?: number
    business_unit_id?: number
    day_of_week: number
    period_type: string
    start_time: string
    end_time: string
}

export const useWorkSchedulesQuery = (userId: Ref<number> | number) => {
    const auth = useAuthStore(pinia)
    const { businessId } = storeToRefs(auth)
    const resolvedId = computed(() => {
        return typeof userId === 'number' ? userId : userId.value
    })
    return useQuery({
        queryKey: computed(() => ['userWorkSchedules', resolvedId.value, businessId.value]),
        queryFn: async () => {
            const id = resolvedId.value
            if (!id) return []

            const response = await http.get(`/v1/users/${id}/work-schedules`, {
                params: businessId.value > 0 ? { business_id: businessId.value } : undefined
            })
            return response.data as WorkSchedule[]
        },
        enabled: computed(() => {
            return !!resolvedId.value
        })
    })
}

export const useSaveWorkSchedules = () => {
    const queryClient = useQueryClient()
    const auth = useAuthStore(pinia)
    const { businessId } = storeToRefs(auth)

    return useMutation({
        mutationFn: async ({ userId, schedules }: { userId: number; schedules: WorkSchedule[] }) => {
            const response = await http.post(`/v1/users/${userId}/work-schedules`, {
                schedules,
                business_id: businessId.value > 0 ? businessId.value : undefined
            })
            return response.data
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['userWorkSchedules', variables.userId, businessId.value] })
        }
    })
}
