export interface Permission {
    id: number
    permission_id: number
    permission_name: string
    slug: string
    description?: string | null
    created_at?: string | null
    updated_at?: string | null
    deleted_at?: string | null
}
