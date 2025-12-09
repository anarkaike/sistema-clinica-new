import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Antd from 'ant-design-vue'
import Pagination from '../Pagination.vue'

// polyfill para ambientes de teste sem matchMedia
if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    })
  })
}

describe('Pagination (Ant Design Vue wrapper)', () => {
  it('renderiza componente de paginação', () => {
    const wrapper = mount(Pagination, {
      props: { page: 7, pages: 13, pageSize: 10 },
      global: { plugins: [Antd] }
    })
    const root = wrapper.find('.ant-pagination')
    expect(root.exists()).toBe(true)
  })

  it('navega para próxima página', async () => {
    const wrapper = mount(Pagination, {
      props: { page: 1, pages: 3, pageSize: 10 },
      global: { plugins: [Antd] }
    })
    const next = wrapper.find('.ant-pagination-next button')
    expect(next.exists()).toBe(true)
    await next.trigger('click')
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(2)
  })

  it('navega para primeira página com seta dupla', async () => {
    const wrapper = mount(Pagination, {
      props: { page: 3, pages: 10, pageSize: 10 },
      global: { plugins: [Antd] }
    })
    const firstBtn = wrapper.find('button[aria-label="Primeira"]')
    expect(firstBtn.exists()).toBe(true)
    await firstBtn.trigger('click')
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(1)
  })

  it('navega para última página com seta dupla', async () => {
    const wrapper = mount(Pagination, {
      props: { page: 1, pages: 5, pageSize: 10 },
      global: { plugins: [Antd] }
    })
    const lastBtn = wrapper.find('button[aria-label="Última"]')
    expect(lastBtn.exists()).toBe(true)
    await lastBtn.trigger('click')
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(5)
  })

  it('persiste page e pageSize na URL ao montar e ao mudar', async () => {
    window.history.replaceState(null, '', '/users?page=4&pageSize=20')
    const wrapper = mount(Pagination, {
      props: { page: 1, pages: 10, pageSize: 10, persistInUrl: true },
      global: { plugins: [Antd] }
    })
    expect(wrapper.emitted('update:page')?.[0]?.[0]).toBe(4)
    expect(wrapper.emitted('update:pageSize')?.[0]?.[0]).toBe(20)

    // muda página e verifica query
    await wrapper.setProps({ page: 4, pageSize: 20 })
    const next = wrapper.find('.ant-pagination-next button')
    await next.trigger('click')
    expect(wrapper.emitted('update:page')?.[1]?.[0]).toBe(5)
    expect(new URL(window.location.href).search).toContain('page=5')
    expect(new URL(window.location.href).search).toContain('pageSize=20')
  })
})
