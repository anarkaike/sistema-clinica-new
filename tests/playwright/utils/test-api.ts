import { APIRequestContext } from '@playwright/test'

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:8000'
const API_BASE_URL = `${BASE_URL}/api`
const REQUEST_TIMEOUT = Number(process.env.PLAYWRIGHT_API_TIMEOUT ?? 10000)
const MAX_RETRIES = Number(process.env.PLAYWRIGHT_API_RETRIES ?? 3)
const RETRY_DELAY = Number(process.env.PLAYWRIGHT_API_RETRY_DELAY ?? 1000)

export async function resetChangelogViews(
  request: APIRequestContext,
  options: { email?: string } = {}
): Promise<void> {
  let attempt = 0

  while (attempt < MAX_RETRIES) {
    attempt += 1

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
          `[test-api] resetChangelogViews tentativa #${attempt} retornou ${response.status()} ${response.statusText()} - ${body}`
        )
      } else {
        return
      }
    } catch (error: any) {
      console.warn(
        `[test-api] resetChangelogViews tentativa #${attempt} ignorada: ${error?.message ?? error}`
      )
    }

    if (attempt < MAX_RETRIES) {
      await delay(RETRY_DELAY)
    }
  }

  console.warn('[test-api] resetChangelogViews falhou após todas as tentativas')
}

async function safeReadBody(response: Awaited<ReturnType<APIRequestContext['post']>>) {
  try {
    return await response.text()
  } catch {
    return ''
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
