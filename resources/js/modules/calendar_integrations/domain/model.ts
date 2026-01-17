export interface CalendarIntegration {
    id: number
    calendar_integration_id: number
    business_id: number
    business_unit_id?: number | null
    user_id?: number | null
    integration_type?: string | null
    provider?: string | null
    access_token?: string | null
    refresh_token?: string | null
    token_expiry?: string | null
    calendar_id?: string | null
    last_sync_status?: string | null
    last_sync_error?: string | null
    is_active: boolean
    created_by?: number | null
    updated_by?: number | null
    deleted_by?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
}
