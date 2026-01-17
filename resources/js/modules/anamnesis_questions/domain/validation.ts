import { z } from 'zod'

export const QuestionTypeEnum = z.enum(['text', 'number', 'select', 'multiselect', 'boolean', 'date', 'textarea'])

export const AnamnesisQuestionSchema = z.object({
    id: z.number(),
    anamnesis_question_id: z.number().optional(),
    market_vertical_id: z.number().optional().nullable(),
    created_by_business_id: z.number().optional().nullable(),
    created_by_business_unit_id: z.number().optional().nullable(),
    question_text: z.string().min(1),
    question_type: QuestionTypeEnum,
    options: z.array(z.string()).optional().nullable(),
    display_order: z.number().optional().nullable(),
    is_required: z.boolean(),
    is_active: z.boolean(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    deleted_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
    market_vertical: z.object({
        id: z.number(),
        name: z.string(),
    }).optional().nullable(),
})

export const CreateAnamnesisQuestionInput = z.object({
    market_vertical_id: z.number().optional().nullable(),
    created_by_business_id: z.number().optional().nullable(),
    created_by_business_unit_id: z.number().optional().nullable(),
    question_text: z.string().min(1),
    question_type: QuestionTypeEnum,
    options: z.array(z.string()).optional(),
    display_order: z.number().optional(),
    is_required: z.boolean().optional(),
    is_active: z.boolean().optional(),
})

export const UpdateAnamnesisQuestionInput = z.object({
    question_text: z.string().min(1).optional(),
    question_type: QuestionTypeEnum.optional(),
    options: z.array(z.string()).optional().nullable(),
    display_order: z.number().optional().nullable(),
    is_required: z.boolean().optional(),
    is_active: z.boolean().optional(),
})

export type AnamnesisQuestion = z.infer<typeof AnamnesisQuestionSchema>
export type QuestionType = z.infer<typeof QuestionTypeEnum>
