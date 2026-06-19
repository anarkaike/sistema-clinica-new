export interface Membership {
  membership_id: number
  business_id: number
  business_unit_id?: number | null
  role_id: number
  status?: string | null
  status_lookup_id?: number | null
  role?: {
    id: number
    role_name: string
    slug: string
    description?: string | null
    is_admin_saas?: boolean
  } | null
  business_unit?: {
    id: number
    business_id: number
    name: string
    email?: string | null
    phone?: string | null
  } | null
}

export interface User {
  id: number
  business_id: number
  name: string
  email: string
  password?: string | null
  password_confirmation?: string | null
  phone?: string | null
  full_name?: string | null
  cpf?: string | null
  birth_date?: string | null
  avatar_url?: string | null
  is_active?: boolean
  status?: string | null
  role_id?: number | null
  /** Campo legado de perfil (string). Preferir `membership.role.slug`. */
  role?: string | null
  initials?: string | null
  created_at?: string | null
  updated_at?: string | null
  // Membership data para o business atual (via relacionamento memberships)
  membership?: Membership | null
  // ⚠️ NOTA: users NÃO têm business_id diretamente - use membership.business_id
  work_schedules?: any[]
}
