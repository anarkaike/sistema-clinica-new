export interface Role {
  id: number
  role_name: string
  slug: string
  description?: string | null
  is_admin_saas?: boolean
  updated_at?: string | null
}
