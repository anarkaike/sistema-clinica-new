import { postJSON } from '@services/http'
import type { ExportRequest, ExportResult } from '../domain/model'

export async function exportEntity(req: Omit<ExportRequest, 'type'>): Promise<ExportResult> {
  const payload = { ...req, type: 'entity' as const }
  const data = await postJSON('/v1/exports/entity', payload)
  return data as ExportResult
}

export async function exportBusiness(req: Omit<ExportRequest, 'type'>): Promise<ExportResult> {
  const payload = { ...req, type: 'business' as const }
  const data = await postJSON('/v1/exports/business', payload)
  return data as ExportResult
}

