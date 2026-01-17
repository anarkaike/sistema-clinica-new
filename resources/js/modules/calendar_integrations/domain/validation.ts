import { z } from 'zod'

export const CalendarIntegrationSchema = z.object({
    id: z.number(),
    calendar_integration_id: z.number().optional(),
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    integration_type: z.string().optional().nullable(),
    provider: z.string().optional().nullable(),
    access_token: z.string().optional().nullable(),
    refresh_token: z.string().optional().nullable(),
    token_expiry: z.string().optional().nullable(),
    calendar_id: z.string().optional().nullable(),
    last_sync_status: z.string().optional().nullable(),
    last_sync_error: z.string().optional().nullable(),
    is_active: z.boolean(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    deleted_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
})

export const CreateCalendarIntegrationInput = z.object({
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    integration_type: z.string(),
    provider: z.string(),
    access_token: z.string().optional(),
    refresh_token: z.string().optional(),
    calendar_id: z.string().optional(),
    is_active: z.boolean().optional(),
})

export const UpdateCalendarIntegrationInput = z.object({
    access_token: z.string().optional(),
    refresh_token: z.string().optional(),
    token_expiry: z.string().optional().nullable(),
    calendar_id: z.string().optional().nullable(),
    is_active: z.boolean().optional(),
})

export type CalendarIntegration = z.infer<typeof CalendarIntegrationSchema>
