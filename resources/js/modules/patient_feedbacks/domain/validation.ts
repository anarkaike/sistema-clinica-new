import { z } from 'zod'

export const PatientFeedbackSchema = z.object({
    id: z.number(),
    patient_feedback_id: z.number().optional(),
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    appointment_id: z.number().optional().nullable(),
    user_patient_id: z.number().optional().nullable(),
    rating: z.number().min(1).max(5),
    comment: z.string().optional().nullable(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    deleted_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
    appointment: z.object({
        id: z.number(),
        scheduled_at: z.string().optional().nullable(),
    }).optional().nullable(),
})

export const CreatePatientFeedbackInput = z.object({
    business_id: z.number(),
    business_unit_id: z.number().optional().nullable(),
    appointment_id: z.number().optional().nullable(),
    user_patient_id: z.number().optional().nullable(),
    rating: z.number().min(1).max(5),
    comment: z.string().optional(),
})

export type PatientFeedback = z.infer<typeof PatientFeedbackSchema>
