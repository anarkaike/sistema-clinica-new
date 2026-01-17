export interface AnamnesisAnswer {
    id: number
    anamnesis_answer_id: number
    business_id: number
    user_patient_id: number
    anamnesis_question_id: number
    answer_value?: string | null
    created_by?: number | null
    updated_by?: number | null
    deleted_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
    // Relacionamentos
    question?: {
        id: number
        question_text: string
        question_type: string
    } | null
}
