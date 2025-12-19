export function formatDuration(minutes: number): string {
  if (minutes < 0) {
    return 'N/A'
  }

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  let result = ''
  if (hours > 0) {
    result += `${hours}h`
  }
  if (remainingMinutes > 0) {
    result += `${hours > 0 ? ' ' : ''}${remainingMinutes}min`
  }

  if (result === '') {
    return '0min'
  }

  return result
}
