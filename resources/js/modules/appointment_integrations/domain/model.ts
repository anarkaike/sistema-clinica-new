export interface AppointmentIntegration {
    id: number
    appointment_integration_id: number
    business_id: number
    business_unit_id?: number | null
    appointment_id: number
    calendar_integration_id: number
    external_event_id?: string | null
    created_by?: number | null
    updated_by?: number | null
    deleted_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
}
