import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import Antd from 'ant-design-vue'
import AvatarMenu from '../AvatarMenu.vue'
import { i18n } from '../../../i18n'
import { useLocaleStore } from '../../../stores/locale'
import { getFormattedLanguageName } from '../../../i18n/language-names'

describe('AvatarMenu troca de idioma', () => {
  it('atualiza i18n e exibição ao alterar locale na store', async () => {
    setActivePinia(createPinia())
    const wrapper = mount(AvatarMenu, {
      props: { user: { name: 'Usuário Teste', email: 'u@t.com' } },
      global: { plugins: [Antd, i18n] }
    })
    const store = useLocaleStore()
    expect(i18n.global.locale.value).toBeTypeOf('string')
    const initial = String(i18n.global.locale.value)
    expect(initial.length).toBeGreaterThan(0)
    await store.setLocale('en-US')
    await new Promise(r => setTimeout(r, 0))
    expect(i18n.global.locale.value).toBe('en-US')
    expect(typeof document !== 'undefined' ? document.documentElement.lang : 'en').toBe('en')
    await wrapper.find('button').trigger('click')
    await new Promise(r => setTimeout(r, 0))
    expect(getFormattedLanguageName('en-US', 'en-US')).toBe('English')
  })
})
