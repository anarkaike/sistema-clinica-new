export function getPasswordScore(pw) {
  let score = 0
  const s = String(pw || '')
  if (!s) return 0
  if (s.length >= 8) score++
  if (/[A-Z]/.test(s)) score++
  if (/[a-z]/.test(s)) score++
  if (/[0-9]/.test(s)) score++
  if (/[^A-Za-z0-9]/.test(s)) score++
  return Math.min(score, 5)
}

export function getStrengthPercent(score) {
  const s = Number(score || 0)
  return Math.max(0, Math.min(100, Math.round((s / 5) * 100)))
}

export function getStrengthColor(score) {
  const s = Number(score || 0)
  if (s <= 1) return 'bg-red-500'
  if (s === 2) return 'bg-yellow-500'
  if (s === 3) return 'bg-green-500'
  return 'bg-blue-500'
}