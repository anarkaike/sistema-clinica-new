import { notification } from 'ant-design-vue'

export function open(opts: any){ notification.open(opts) }
export function success(opts: any){ notification.success(opts) }
export function info(opts: any){ notification.info(opts) }
export function warning(opts: any){ notification.warning(opts) }
export function error(opts: any){ notification.error(opts) }

export function updateByKey(key: string, opts: any){ notification.open({ key, ...opts }) }
