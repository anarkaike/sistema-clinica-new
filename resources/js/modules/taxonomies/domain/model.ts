export interface Taxonomy {
    id: number
    taxonomy_id: number
    taxable_type?: string | null
    taxable_id?: number | null
    market_vertical_id?: number | null
    name: string
    slug: string
    description?: string | null
    type?: string | null
    parent_id?: number | null
    display_order?: number | null
    is_global: boolean
    created_by?: number | null
    updated_by?: number | null
    deleted_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
    // Relacionamentos
    parent?: Taxonomy | null
    children?: Taxonomy[]
}
