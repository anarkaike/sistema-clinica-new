import { z } from 'zod'

export const ScheduleOverrideSchema = z.object({
    id: z.number(),
    schedule_override_id: z.number().optional(),
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    start_time: z.string(),
    end_time: z.string(),
    reason: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    user: z.object({
        id: z.number(),
        name: z.string(),
    }).optional().nullable(),
    business_unit: z.object({
        id: z.number(),
        name: z.string(),
    }).optional().nullable(),
})

export const CreateScheduleOverrideInput = z.object({
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    start_time: z.string(),
    end_time: z.string(),
    reason: z.string().optional(),
    notes: z.string().optional(),
})

export const UpdateScheduleOverrideInput = z.object({
    business_unit_id: z.number().optional().nullable(),
    user_id: z.number().optional().nullable(),
    start_time: z.string().optional(),
    end_time: z.string().optional(),
    reason: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
})

export type ScheduleOverride = z.infer<typeof ScheduleOverrideSchema>
