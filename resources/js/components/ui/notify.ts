import { notification } from 'ant-design-vue'
import { h, VNode } from 'vue'
import { i18n } from '@/i18n'
import ToastNotification from './toast/ToastNotification.vue'

// Force Z-Index for notifications
if (typeof document !== 'undefined') {
  const style = document.createElement('style')
  style.innerHTML = `
    .ant-notification { z-index: 2147483647 !important; }
    .ant-notification-notice { overflow: visible !important; }
  `
  document.head.appendChild(style)
}

// Configure global notification settings
notification.config({
  placement: 'topRight',
  duration: 4.5,
  maxCount: 5,
});

export interface NotificationOptions {
  message: string
  description?: string
  duration?: number
  placement?: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight'
  key?: string
  style?: Record<string, any>
  [key: string]: any
}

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

const fire = (type: 'success' | 'error' | 'warning' | 'info', opts: any) => {
  console.log('[Notify] Firing toast:', type, opts)
  const normalized = normalize(opts)
  // Generate a key if not provided to allow programmatic closing
  const key = normalized.key || `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  notification.open({
    key,
    duration: normalized.duration ?? 4.5,
    placement: normalized.placement || 'topRight',
    // Override default Ant Design styles to be invisible container
    style: {
      width: 'auto',
      minWidth: '350px',
      maxWidth: '450px',
      padding: 0,
      background: 'transparent',
      borderRadius: '12px',
      boxShadow: 'none',
      marginBottom: '16px',
      ...normalized.style
    },
    // Render our entire custom component in the message slot (VNode supported)
    message: h(ToastNotification, {
      type,
      message: normalized.message,
      description: normalized.description,
      onClose: () => notification.close(key)
    }),
    description: undefined,
  })
}

export function open(opts: any){ fire('info', opts) } // Default to info for generic open
export function success(opts: any){ fire('success', opts) }
export function info(opts: any){ fire('info', opts) }
export function warning(opts: any){ fire('warning', opts) }
export function error(opts: any){ fire('error', opts) }

export function updateByKey(key: string, opts: any){ 
    // Reuse the fire logic but force the key
    fire(opts.type || 'info', { ...opts, key }) 
}

export function destroy() { notification.destroy() }
export function close(key: string) { notification.close(key) }
