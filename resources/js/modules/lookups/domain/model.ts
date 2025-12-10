export type Lookup = {
  lookup_id: number
  type: string
  value: string
  label: string
  display_order: number
  is_active: boolean
  metadata?: any
  color_hex?: string | null
}

export type LookupOption = {
  id?: number
  value: string | number
  label: string
  color?: string | null
}
