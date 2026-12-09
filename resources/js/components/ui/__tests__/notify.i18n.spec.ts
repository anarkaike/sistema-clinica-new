import { describe, it, expect, vi, beforeEach } from 'vitest'

const { successSpy, openSpy } = vi.hoisted(() => ({
  successSpy: vi.fn(),
  openSpy: vi.fn(),
}))

vi.mock('ant-design-vue', () => ({
  notification: {
    config: vi.fn(),
    close: vi.fn(),
    destroy: vi.fn(),
    success: (...args: any[]) => successSpy(...args),
    open: (...args: any[]) => openSpy(...args),
    info: vi.fn(),
    warning: vi.fn(),
    error: vi.fn()
  }
}))

import { success, open } from '../notify'
import { i18n } from '../../../i18n'

describe('notify wrapper i18n', () => {
  beforeEach(() => {
    successSpy.mockClear()
    openSpy.mockClear()
    // Garantir locale padrão
    i18n.global.locale.value = 'pt-BR'
  })

  it('traduz message e description quando são chaves i18n', () => {
    success({ message: 'components.notifications.saved', description: 'components.notifications.savedDesc' })
    expect(openSpy).toHaveBeenCalledTimes(1)
    const arg = openSpy.mock.calls[0][0].message.props
    expect(arg.message).toBe(i18n.global.t('components.notifications.saved'))
    expect(arg.description).toBe(i18n.global.t('components.notifications.savedDesc'))
  })

  it('mantém texto quando não é chave i18n', () => {
    open({ message: 'Texto livre', description: 'Descrição livre' })
    const arg = openSpy.mock.calls[0][0].message.props
    expect(arg.message).toBe('Texto livre')
    expect(arg.description).toBe('Descrição livre')
  })
})

