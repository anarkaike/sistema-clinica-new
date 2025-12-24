export interface Doc {
  id: number
  doc_id: number
  business_id?: number | null
  business_unit_id?: number | null
  market_vertical_id?: number | null
  owner_id?: number | null
  title: string
  content?: string | null
  excerpt?: string | null
  visibility_level: 'private' | 'unit' | 'business' | 'public_link'
  public_token?: string | null
  is_global: boolean
  created_at: string
  updated_at: string
  deleted_at?: string | null
  created_by?: number | null
  updated_by?: number | null
  deleted_by?: number | null
  // Relacionamentos
  users?: DocUser[]
  taxonomies?: Taxonomy[]
  business?: any
  business_unit?: any
  market_vertical?: any
  owner?: any
}

export interface DocUser {
  id: number
  doc_user_id: number
  doc_id: number
  user_id: number
  link_type_lookup_id: number
  created_at: string
  updated_at: string
  user?: {
    id: number
    name: string
    email: string
  }
  link_type?: {
    lookup_id: number
    type: string
    value: string
    label: string
  }
}

export interface Taxonomy {
  id: number
  taxonomy_id: number
  taxable_type: string
  taxable_id: number
  market_vertical_id?: number | null
  name: string
  slug?: string | null
  description?: string | null
  type?: string | null
  parent_id?: number | null
  display_order: number
  is_global: boolean
  created_at: string
  updated_at: string
  deleted_at?: string | null
  created_by?: number | null
  updated_by?: number | null
  deleted_by?: number | null
  parent?: Taxonomy | null
  children?: Taxonomy[]
}

