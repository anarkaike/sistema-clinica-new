export interface PatientFeedback {
    id: number
    patient_feedback_id: number
    business_id: number
    business_unit_id?: number | null
    appointment_id?: number | null
    user_patient_id?: number | null
    rating: number
    comment?: string | null
    created_by?: number | null
    updated_by?: number | null
    deleted_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
    // Relacionamentos
    appointment?: {
        id: number
        scheduled_at?: string | null
    } | null
}
