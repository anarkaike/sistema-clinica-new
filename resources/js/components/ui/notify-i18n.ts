import * as notify from './notify'
import { i18n } from '../../i18n'

type Params = Record<string, any>

function resolve(messageKey: string, descriptionKey?: string, params?: Params){
  const t = i18n.global.t
  const message = t(messageKey, params || {}) as string
  const description = descriptionKey ? (t(descriptionKey, params || {}) as string) : undefined
  return { message, description }
}

export function openT(messageKey: string, descriptionKey?: string, params?: Params){
  const { message, description } = resolve(messageKey, descriptionKey, params)
  notify.open({ message, description })
}
export function successT(messageKey: string, descriptionKey?: string, params?: Params){
  const { message, description } = resolve(messageKey, descriptionKey, params)
  notify.success({ message, description })
}
export function infoT(messageKey: string, descriptionKey?: string, params?: Params){
  const { message, description } = resolve(messageKey, descriptionKey, params)
  notify.info({ message, description })
}
export function warningT(messageKey: string, descriptionKey?: string, params?: Params){
  const { message, description } = resolve(messageKey, descriptionKey, params)
  notify.warning({ message, description })
}
export function errorT(messageKey: string, descriptionKey?: string, params?: Params){
  const { message, description } = resolve(messageKey, descriptionKey, params)
  notify.error({ message, description })
}
export function updateByKeyT(key: string, messageKey: string, descriptionKey?: string, params?: Params){
  const { message, description } = resolve(messageKey, descriptionKey, params)
  notify.updateByKey(key, { message, description })
}

export function successRaw(message: string, description?: string){
  notify.success({ message, description })
}
export function errorRaw(message: string, description?: string){
  notify.error({ message, description })
}
