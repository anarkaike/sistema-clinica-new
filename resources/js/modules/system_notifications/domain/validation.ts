import { z } from 'zod'

export const SystemNotificationSchema = z.object({
    id: z.number(),
    notification_id: z.number().optional(),
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    title: z.string().min(1),
    message: z.string().min(1),
    type: z.string().optional().nullable(),
    status: z.string().optional().nullable(),
    status_lookup_id: z.number().optional().nullable(),
    category_lookup_id: z.number().optional().nullable(),
    subcategory_lookup_id: z.number().optional().nullable(),
    read_at: z.string().optional().nullable(),
    related_entity_type: z.string().optional().nullable(),
    related_entity_id: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
})

export type SystemNotification = z.infer<typeof SystemNotificationSchema>
