import type { Patient } from '../domain/model'
import { normalizeText } from '@utils/text'

export function normalize(val: any) {
  return normalizeText(val)
}

export function patientMatches(p: Patient, term: any) {
  const t = normalize(term)
  if (!t) return true
  const name = normalize(p?.name || p?.full_name)
  const email = normalize(p?.email)
  const phone = normalize(p?.phone)
  const cpf = normalize(p?.cpf)
  const emergencyContact = normalize(p?.emergency_contact_name)
  return name.includes(t) || email.includes(t) || phone.includes(t) || cpf.includes(t) || emergencyContact.includes(t)
}

/**
 * Filtra pacientes por business_id
 * 
 * ⚠️ IMPORTANTE: Patients são filtrados via user.memberships no backend.
 * Esta função apenas retorna todos os pacientes do catálogo, pois o backend
 * já aplicou o filtro de business_id via memberships.
 * 
 * @param patients Array de pacientes
 * @param businessId ID do business para filtrar (não usado diretamente, mas mantido para compatibilidade)
 * @returns Array de pacientes filtrados
 */
export function scopeByBusiness(patients: Patient[], businessId: number | null | undefined): Patient[] {
  // O backend já filtra via user.memberships, então retornamos todos os pacientes
  return patients
}

export function filterPatients(patients: any[], term: any) {
  if (!term) return patients
  return patients.filter((p: any) => patientMatches(p, term))
}





