import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { notificationSettingKeys } from './keys'
import { listNotificationSettings, getNotificationSettingById, createNotificationSetting, updateNotificationSetting, removeNotificationSetting } from './api'

export function useListNotificationSettings(
    businessId: Ref<number> | ComputedRef<number>,
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => notificationSettingKeys.list(businessId.value, params.value)),
        queryFn: () => listNotificationSettings({ business_id: businessId.value, ...params.value }),
        enabled: computed(() => !!businessId.value && businessId.value > 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function useNotificationSettingById(businessId: Ref<number> | ComputedRef<number>, id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => notificationSettingKeys.detail(businessId.value, id.value)),
        queryFn: () => getNotificationSettingById(businessId.value, id.value),
        enabled: computed(() => !!businessId.value && !!id.value && id.value > 0),
    })
}

export function useCreateNotificationSetting() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createNotificationSetting(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationSettingKeys.lists() })
        },
    })
}

export function useUpdateNotificationSetting() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updateNotificationSetting(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationSettingKeys.lists() })
        },
    })
}

export function useRemoveNotificationSetting() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removeNotificationSetting(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: notificationSettingKeys.lists() })
        },
    })
}
