export function normalizeText(val: any) {
  const s = String(val ?? '').toLowerCase()
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}
