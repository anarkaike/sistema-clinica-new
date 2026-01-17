export interface SystemNotification {
    id: number
    notification_id: number
    business_id: number
    business_unit_id?: number | null
    user_id?: number | null
    title: string
    message: string
    type?: string | null
    status?: string | null
    status_lookup_id?: number | null
    category_lookup_id?: number | null
    subcategory_lookup_id?: number | null
    read_at?: string | null
    related_entity_type?: string | null
    related_entity_id?: number | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
}
