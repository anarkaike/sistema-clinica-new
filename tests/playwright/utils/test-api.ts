import { APIRequestContext } from '@playwright/test'

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'
const API_BASE_URL = `${BASE_URL}/api`
const REQUEST_TIMEOUT = Number(process.env.PLAYWRIGHT_API_TIMEOUT ?? 10000)

export async function resetChangelogViews(
  request: APIRequestContext,
  options: { email?: string } = {}
): Promise<void> {
  try {
    const response = await request.post(`${API_BASE_URL}/test/changelog/reset`, {
      data: options.email ? { email: options.email } : undefined,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      timeout: REQUEST_TIMEOUT,
    })

    if (!response.ok()) {
      const body = await safeReadBody(response)
      console.warn(
        `[test-api] resetChangelogViews retornou ${response.status()} ${response.statusText()} - ${body}`
      )
    }
  } catch (error: any) {
    console.warn(`[test-api] resetChangelogViews ignorado: ${error?.message ?? error}`)
  }
}

async function safeReadBody(response: Awaited<ReturnType<APIRequestContext['post']>>) {
  try {
    return await response.text()
  } catch {
    return ''
  }
}
