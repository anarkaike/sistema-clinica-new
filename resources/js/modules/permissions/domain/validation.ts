import { z } from 'zod'

export const PermissionSchema = z.object({
    id: z.number(),
    permission_id: z.number().optional(),
    permission_name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
})

export const CreatePermissionInput = z.object({
    permission_name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().optional(),
})

export const UpdatePermissionInput = z.object({
    permission_name: z.string().min(1).optional(),
    slug: z.string().min(1).optional(),
    description: z.string().optional().nullable(),
})

export type Permission = z.infer<typeof PermissionSchema>
