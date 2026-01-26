import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { http } from '@/services/http'
import type { Ref } from 'vue'
import { computed } from 'vue'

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
    return useQuery({
        queryKey: ['userWorkSchedules', userId],
        queryFn: async () => {
            const id = typeof userId === 'number' ? userId : userId.value
            if (!id) return []

            const response = await http.get(`/v1/users/${id}/work-schedules`)
            return response.data as WorkSchedule[]
        },
        enabled: computed(() => {
            const id = typeof userId === 'number' ? userId : userId.value
            return !!id
        })
    })
}

export const useSaveWorkSchedules = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ userId, schedules }: { userId: number; schedules: WorkSchedule[] }) => {
            const response = await http.post(`/v1/users/${userId}/work-schedules`, { schedules })
            return response.data
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['userWorkSchedules', variables.userId] })
        }
    })
}
