export interface AnamnesisQuestion {
    id: number
    anamnesis_question_id: number
    market_vertical_id?: number | null
    created_by_business_id?: number | null
    created_by_business_unit_id?: number | null
    question_text: string
    question_type: 'text' | 'number' | 'select' | 'multiselect' | 'boolean' | 'date' | 'textarea'
    options?: string[] | null
    display_order?: number | null
    is_required: boolean
    is_active: boolean
    created_by?: number | null
    updated_by?: number | null
    deleted_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
    // Relacionamentos
    market_vertical?: {
        id: number
        name: string
    } | null
}
