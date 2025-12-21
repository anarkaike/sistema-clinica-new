import type { ApiKey } from '../domain/model'
import { normalizeText } from '../../../utils/text'

export function apiKeyMatches(apiKey: ApiKey, term: string): boolean {
  const normalized = normalizeText(term)
  const name = normalizeText(apiKey?.name)
  return name.includes(normalized)
}

export function scopeByBusiness(apiKeys: ApiKey[], businessId: number): ApiKey[] {
  return apiKeys.filter((apiKey) => apiKey.business_id === businessId)
}

