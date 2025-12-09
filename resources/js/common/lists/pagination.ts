export function computePages(total: number, pageSize: number) {
  const per = Number(pageSize || 10)
  const t = Number(total || 0)
  return Math.max(1, Math.ceil(t / per))
}
