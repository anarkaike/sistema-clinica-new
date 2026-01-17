import { z } from 'zod'

export const ModuleSchema = z.object({
    id: z.number(),
    module_id: z.number().optional(),
    name: z.string(),
    slug: z.string(),
    description: z.string().optional().nullable(),
    icon: z.string().optional().nullable(),
    is_active: z.boolean().optional(),
})

export const PlanModuleSchema = z.object({
    id: z.number().optional(),
    plan_id: z.number(),
    module_id: z.number(),
    module: ModuleSchema.optional().nullable(),
})

export const PlanSchema = z.object({
    id: z.number(),
    plan_id: z.number().optional(),
    name: z.string().min(1),
    description: z.string().optional().nullable(),
    price: z.number(),
    billing_cycle: z.string().optional().nullable(),
    is_active: z.boolean().optional(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    modules: z.array(PlanModuleSchema).optional(),
})

export const CreatePlanInput = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    price: z.number().min(0),
    billing_cycle: z.string().optional(),
    is_active: z.boolean().optional(),
    module_ids: z.array(z.number()).optional(),
})

export const UpdatePlanInput = z.object({
    name: z.string().min(1).optional(),
    description: z.string().optional().nullable(),
    price: z.number().min(0).optional(),
    billing_cycle: z.string().optional().nullable(),
    is_active: z.boolean().optional(),
    module_ids: z.array(z.number()).optional(),
})

export type Plan = z.infer<typeof PlanSchema>
export type PlanModule = z.infer<typeof PlanModuleSchema>
export type Module = z.infer<typeof ModuleSchema>
