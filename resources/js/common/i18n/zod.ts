import type { ZodIssue } from 'zod'
import { i18n } from '@/i18n'
const i18nAny: any = i18n

export function translateIssue(issue: ZodIssue): string {
  const t = i18nAny.global.t as (key: string, params?: any) => string
  const code = issue.code
  switch (code) {
    case 'invalid_type': {
      if (issue.received === 'undefined' || issue.received === 'null') return t('validation.required') as string
      if (issue.expected === 'string' && issue.received !== 'string') return t('validation.invalidString') as string
      if (issue.expected === 'number' && issue.received !== 'number') return t('validation.invalidNumber') as string
      return t('validation.invalidType') as string
    }
    case 'invalid_string': {
      if (issue.validation === 'email') return t('validation.email') as string
      if (issue.validation === 'url') return t('validation.url') as string
      return t('validation.invalidString') as string
    }
    case 'too_small': {
      if (issue.type === 'string' && typeof issue.minimum === 'number') return t('validation.minChars', { count: issue.minimum }) as string
      if (issue.type === 'array' && typeof issue.minimum === 'number') return t('validation.minItems', { count: issue.minimum }) as string
      return t('validation.tooSmall') as string
    }
    case 'too_big': {
      if (issue.type === 'string' && typeof issue.maximum === 'number') return t('validation.maxChars', { count: issue.maximum }) as string
      if (issue.type === 'array' && typeof issue.maximum === 'number') return t('validation.maxItems', { count: issue.maximum }) as string
      return t('validation.tooBig') as string
    }
    case 'custom': {
      if (issue.message && issue.message.startsWith('validation.')) {
        return t(issue.message) as string
      }
      return (issue.message || (t('validation.invalid') as string))
    }
    default:
      return t('validation.invalid') as string
  }
}

export function translateIssues(issues: ZodIssue[]): string[] { return issues.map(translateIssue) }
