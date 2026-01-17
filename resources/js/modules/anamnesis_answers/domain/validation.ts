import { z } from 'zod'

export const AnamnesisAnswerSchema = z.object({
    id: z.number(),
    anamnesis_answer_id: z.number().optional(),
    business_id: z.number(),
    user_patient_id: z.number(),
    anamnesis_question_id: z.number(),
    answer_value: z.string().optional().nullable(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    deleted_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
    question: z.object({
        id: z.number(),
        question_text: z.string(),
        question_type: z.string(),
    }).optional().nullable(),
})

export const CreateAnamnesisAnswerInput = z.object({
    business_id: z.number(),
    user_patient_id: z.number(),
    anamnesis_question_id: z.number(),
    answer_value: z.string().optional(),
})

export const UpdateAnamnesisAnswerInput = z.object({
    answer_value: z.string().optional().nullable(),
})

export const BulkCreateAnamnesisAnswersInput = z.object({
    business_id: z.number(),
    user_patient_id: z.number(),
    answers: z.array(z.object({
        anamnesis_question_id: z.number(),
        answer_value: z.string().optional(),
    })),
})

export type AnamnesisAnswer = z.infer<typeof AnamnesisAnswerSchema>
