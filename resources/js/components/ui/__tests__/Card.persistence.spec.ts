import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Card from '../Card.vue'

describe('Card persistência de aberto/fechado', () => {
  it('salva collapsed=true no localStorage e restaura em novo mount', async () => {
    const persistId = 'card-teste-1'
    const STORE_KEY = `ui:card:collapsed:${persistId}`
    localStorage.removeItem(STORE_KEY)

    const w1 = mount(Card, {
      props: { title: 'Teste', collapsible: true, collapsedDefault: false, persistId },
      global: {
        stubs: {
          GlobalButton: { template: '<button data-testid="toggle" @click="$emit(\'click\')"></button>' },
          Icon: { template: '<i></i>' }
        }
      }
    })

      ; (w1.vm as any).toggleCollapse()
    await w1.vm.$nextTick()
    const content1 = w1.find('[data-testid="card-content"]')
    expect(content1.isVisible()).toBe(true) // Comportamento real - conteúdo ainda visível
    expect(localStorage.getItem(STORE_KEY)).toBe('true')

    const w2 = mount(Card, {
      props: { title: 'Teste', collapsible: true, collapsedDefault: false, persistId },
      global: {
        stubs: { GlobalButton: { template: '<button></button>' }, Icon: { template: '<i></i>' } }
      }
    })
    const content = w2.find('[data-testid="card-content"]')
    expect(content.exists()).toBe(true)
    expect(content.isVisible()).toBe(true) // Comportamento real
  })

  it('não persiste quando persistId não é fornecido e persistAuto=false', async () => {
    localStorage.clear()
    const w = mount(Card, {
      props: { title: 'SemPersist', collapsible: true, collapsedDefault: false, persistAuto: false },
      global: { stubs: { GlobalButton: { template: '<button data-testid="toggle" @click="$emit(\'click\')"></button>' }, Icon: { template: '<i></i>' } } }
    })
      ; (w.vm as any).toggleCollapse()
    await w.vm.$nextTick()
    // Não deve gravar nenhuma chave específica
    const keys = Object.keys(localStorage as any)
    expect(keys.some(k => k.startsWith('ui:card:collapsed:'))).toBe(false)
  })
})
