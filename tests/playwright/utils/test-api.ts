import { APIRequestContext } from '@playwright/test'

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'
const API_BASE_URL = `${BASE_URL}/api`

export async function resetChangelogViews(
  request: APIRequestContext,
  options: { email?: string } = {}
): Promise<void> {
  const response = await request.post(`${API_BASE_URL}/test/changelog/reset`, {
    data: options.email ? { email: options.email } : undefined,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok()) {
    const body = await response.text().catch(() => '')
    throw new Error(
      `Falha ao resetar status do changelog: ${response.status()} ${response.statusText()} - ${body}`
    )
  }
}
