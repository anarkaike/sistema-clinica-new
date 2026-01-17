import { z } from 'zod'

export const NotificationSettingSchema = z.object({
    id: z.number(),
    notification_setting_id: z.number().optional(),
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    email_alerts: z.boolean(),
    msg_alerts: z.boolean(),
    appointment_reminders: z.boolean(),
    marketing_emails: z.boolean(),
    preferences: z.record(z.any()).optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
})

export const CreateNotificationSettingInput = z.object({
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    email_alerts: z.boolean().optional(),
    msg_alerts: z.boolean().optional(),
    appointment_reminders: z.boolean().optional(),
    marketing_emails: z.boolean().optional(),
    preferences: z.record(z.any()).optional(),
})

export const UpdateNotificationSettingInput = z.object({
    email_alerts: z.boolean().optional(),
    msg_alerts: z.boolean().optional(),
    appointment_reminders: z.boolean().optional(),
    marketing_emails: z.boolean().optional(),
    preferences: z.record(z.any()).optional().nullable(),
})

export type NotificationSetting = z.infer<typeof NotificationSettingSchema>
