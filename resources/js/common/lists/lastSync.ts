import dayjs from 'dayjs'

export function formatLastSync(meta: any) {
  const t = meta?.lastSyncAt
  if (!t) return '—'
  try { return dayjs(t).format('DD/MM/YYYY HH:mm') } catch { return '—' }
}
