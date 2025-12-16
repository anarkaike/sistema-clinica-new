import { notification } from 'ant-design-vue'
import { i18n } from '../../i18n'

function translateIfKey(text: any): any {
  if (typeof text !== 'string') return text
  const t = (i18n.global as any).t(text)
  return typeof t === 'string' && t !== text ? t : text
}

function normalize(opts: any): any {
  const out = { ...(opts || {}) }
  out.message = translateIfKey(out.message)
  out.description = translateIfKey(out.description)
  return out
}

export function open(opts: any){ notification.open(normalize(opts) as any) }
export function success(opts: any){ notification.success(normalize(opts) as any) }
export function info(opts: any){ notification.info(normalize(opts) as any) }
export function warning(opts: any){ notification.warning(normalize(opts) as any) }
export function error(opts: any){ notification.error(normalize(opts) as any) }

export function updateByKey(key: string, opts: any){ notification.open({ key, ...normalize(opts) } as any) }
