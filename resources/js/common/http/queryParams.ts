export function buildListParams({ search, page, per_page, filters }: { search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const flat = { ...(filters || {}) }
  if (search) flat.search = search
  if (page) flat.page = page
  if (per_page) flat.limit = per_page
  return flat
}
