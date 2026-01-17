export interface ScheduleOverride {
    id: number
    schedule_override_id: number
    business_id: number
    business_unit_id?: number | null
    user_id?: number | null
    start_time: string
    end_time: string
    reason?: string | null
    notes?: string | null
    created_by?: number | null
    updated_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    // Relacionamentos
    user?: {
        id: number
        name: string
    } | null
    business_unit?: {
        id: number
        name: string
    } | null
}
