import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { systemNotificationKeys } from './keys'
import { listSystemNotifications, getSystemNotificationById, markAsRead, markAllAsRead } from './api'

export function useListSystemNotifications(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => systemNotificationKeys.list(businessId.value, params.value)),
        queryFn: () => listSystemNotifications({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 2, // 2 minutes
    })
}

export function useSystemNotificationById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => systemNotificationKeys.detail(businessId.value, id.value)),
        queryFn: () => getSystemNotificationById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useMarkNotificationAsRead() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => markAsRead(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: systemNotificationKeys.lists() })
        },
    })
}

export function useMarkAllNotificationsAsRead() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (businessId: number) => markAllAsRead(businessId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: systemNotificationKeys.lists() })
        },
    })
}
