import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { computed, type Ref, type ComputedRef } from 'vue'
import { permissionKeys } from './keys'
import { listPermissions, getPermissionById, createPermission, updatePermission, removePermission } from './api'
import type { Permission } from '../domain/model'

export function useListPermissions(
    params: Ref<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }> | ComputedRef<{ search?: string; page?: number; per_page?: number; filters?: Record<string, any> }>
) {
    return useQuery({
        queryKey: computed(() => permissionKeys.list(params.value)),
        queryFn: () => listPermissions(params.value),
        staleTime: 1000 * 60 * 5,
    })
}

export function usePermissionById(id: Ref<number> | ComputedRef<number>) {
    return useQuery({
        queryKey: computed(() => permissionKeys.detail(id.value)),
        queryFn: () => getPermissionById(id.value),
        enabled: computed(() => !!id.value && id.value > 0),
    })
}

export function useCreatePermission() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (payload: any) => createPermission(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: permissionKeys.lists() })
        },
    })
}

export function useUpdatePermission() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: any }) => updatePermission(id, payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: permissionKeys.lists() })
            queryClient.invalidateQueries({ queryKey: permissionKeys.detail(variables.id) })
        },
    })
}

export function useRemovePermission() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => removePermission(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: permissionKeys.lists() })
        },
    })
}
