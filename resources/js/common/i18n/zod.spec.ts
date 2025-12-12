import { describe, it, expect, beforeAll } from 'vitest'
import { translateIssue, translateIssues } from './zod'
import type { ZodIssue } from 'zod'
import { i18n } from '../../i18n'
const tg: any = (i18n.global as any).t

describe('translateIssue(s)', () => {
beforeAll(() => { (i18n.global.locale as any).value = 'pt-BR' })

  it('traduz email inválido', () => {
    const issue: ZodIssue = { code: 'invalid_string', validation: 'email', path: [], message: '' } as any
    expect(translateIssue(issue)).toBe(String(tg('validation.email')))
  })

  it('traduz minChars com count', () => {
    const issue: ZodIssue = { code: 'too_small', type: 'string', minimum: 3, inclusive: true, exact: false, path: [], message: '' } as any
    expect(translateIssue(issue)).toBe(String(tg('validation.minChars', { count: 3 })))
  })

  it('mapeia lista de issues', () => {
    const issues: ZodIssue[] = [
      { code: 'invalid_type', expected: 'number', received: 'string', path: [], message: '' } as any,
      { code: 'too_big', type: 'array', maximum: 5, inclusive: true, exact: false, path: [], message: '' } as any
    ]
    const msgs = translateIssues(issues)
    expect(msgs[0]).toBe(String(tg('validation.invalidNumber')))
    expect(msgs[1]).toBe(String(tg('validation.maxItems', { count: 5 })))
  })
})
