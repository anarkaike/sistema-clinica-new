export type ExportTarget = 'pdf_a4' | 'pdf_ticket' | 'html_email' | 'markdown_whatsapp' | 'image_png'

export type ExportType = 'entity' | 'business'

export interface ExportRequest {
  type: ExportType
  key: string
  target: ExportTarget
  params: Record<string, any>
  business_id: number
  locale?: string
  options?: Record<string, any>
}

export interface ExportResult {
  mime: string
  filename: string
  contents: string
  meta?: Record<string, any>
}

