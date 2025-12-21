export interface ApiKey {
  id: number
  business_id: number
  name: string
  last_four: string
  scopes?: string[] | null
  last_used_at?: string | null
  expires_at?: string | null
  revoked_at?: string | null
  created_at?: string
  updated_at?: string
  secret?: string // Chave plain text - apenas retornada na criação
}

