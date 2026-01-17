import { z } from 'zod'

export const TaxonomySchema: z.ZodType<any> = z.lazy(() => z.object({
    id: z.number(),
    taxonomy_id: z.number().optional(),
    taxable_type: z.string().optional().nullable(),
    taxable_id: z.number().optional().nullable(),
    market_vertical_id: z.number().optional().nullable(),
    name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().optional().nullable(),
    type: z.string().optional().nullable(),
    parent_id: z.number().optional().nullable(),
    display_order: z.number().optional().nullable(),
    is_global: z.boolean(),
    created_by: z.number().optional().nullable(),
    updated_by: z.number().optional().nullable(),
    deleted_by: z.number().optional().nullable(),
    created_at: z.string().optional().nullable(),
    updated_at: z.string().optional().nullable(),
    deleted_at: z.string().optional().nullable(),
    parent: z.lazy(() => TaxonomySchema).optional().nullable(),
    children: z.array(z.lazy(() => TaxonomySchema)).optional(),
}))

export const CreateTaxonomyInput = z.object({
    taxable_type: z.string().optional(),
    taxable_id: z.number().optional(),
    market_vertical_id: z.number().optional().nullable(),
    name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().optional(),
    type: z.string().optional(),
    parent_id: z.number().optional().nullable(),
    display_order: z.number().optional(),
    is_global: z.boolean().optional(),
})

export const UpdateTaxonomyInput = z.object({
    name: z.string().min(1).optional(),
    slug: z.string().min(1).optional(),
    description: z.string().optional().nullable(),
    type: z.string().optional().nullable(),
    parent_id: z.number().optional().nullable(),
    display_order: z.number().optional().nullable(),
    is_global: z.boolean().optional(),
})

export type Taxonomy = z.infer<typeof TaxonomySchema>
