import * as notify from './notify'
import { i18n } from '../../i18n'
const i18nAny: any = i18n

type Params = Record<string, any>

function resolve(messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  return { message, description }
}

export function openT(messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  notify.open({ message, description })
}
export function successT(messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  notify.success({ message, description })
}
export function infoT(messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  notify.info({ message, description })
}
export function warningT(messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  notify.warning({ message, description })
}
export function errorT(messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  notify.error({ message, description })
}
export function updateByKeyT(key: string, messageKey: string, descriptionKey?: string, params?: Params){
  const message = i18nAny.global.t(messageKey, params || {}) as string
  const description = descriptionKey ? (i18nAny.global.t(descriptionKey, params || {}) as string) : undefined
  notify.updateByKey(key, { message, description })
}

export function successRaw(message: string, description?: string){
  notify.success({ message, description })
}
export function errorRaw(message: string, description?: string){
  notify.error({ message, description })
}
