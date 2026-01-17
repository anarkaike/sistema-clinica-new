import { z } from 'zod'

export const AppointmentIntegrationSchema = z.object({
    id: z.number(),
    appointment_integration_id: z.number().optional(),
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    appointment_id: z.number(),
    calendar_integration_id: z.number(),
    external_event_id: z.string().optional().nullable(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    deleted_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
})

export const CreateAppointmentIntegrationInput = z.object({
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    appointment_id: z.number(),
    calendar_integration_id: z.number(),
    external_event_id: z.string().optional(),
})

export const UpdateAppointmentIntegrationInput = z.object({
    external_event_id: z.string().optional().nullable(),
})

export type AppointmentIntegration = z.infer<typeof AppointmentIntegrationSchema>
