import{ useAuthStore }  from '../../../stores/auth'
import { pinia }          from '../../../stores'

export interface User {
  id:                 number
  name?:              string
  email?:             string
  business_id?:       number | null
  business_unit_id?:  number | null
  role?:              string | null
}

export interface Business {
  business_id:        number
  name?:              string
  domain?:            string | null
  slug?:              string | null
}

export interface BusinessUnit {
  business_unit_id:   number
  business_id?:       number
  name?:              string
  email?:             string | null
  timezone?:          string | null
}
export function currentUser(): User | null {
  const auth = useAuthStore(pinia)
  const u = auth.user as any
  if (!u || typeof u !== 'object') return null
  return {
    id:               Number(u.id),
    name:             u.name || undefined,
    email:            u.email || undefined,
    business_id:      u.business_id != null ? Number(u.business_id) : null,
    business_unit_id: u.business_unit_id != null ? Number(u.business_unit_id) : null,
    role:             u.role || null
  }
}

export function currentBusiness(): Business | null {
  const u = currentUser()
  if (!u || u.business_id == null) {
    return null
  }
  return { 
    business_id: Number(u.business_id) 
  }
}

export function currentBusinessUnit(): BusinessUnit | null {
  const u = currentUser()
  if (!u || u.business_unit_id == null) {
    return null
  }
  return { 
    business_unit_id: Number(u.business_unit_id), 
    business_id: u.business_id ?? undefined 
  }
}

