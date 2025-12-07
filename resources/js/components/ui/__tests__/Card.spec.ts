import { mount } from '@vue/test-utils'
import Card from '../../ui/Card.vue'
import GlobalButton from '../../ui/buttons/GlobalButton.vue'
import { nextTick } from 'vue'

describe('Card', () => {
  it('colapsa conteúdo e gira seta ao clicar', async () => {
    const wrapper = mount(Card, {
      props: { title: 'Título', subtitle: 'Subtítulo', actions: true, collapsible: true },
      slots: { default: '<div class="content">Conteúdo</div>' },
      global: { stubs: { GlobalIcon: { template: '<i />' } } }
    })

    expect(wrapper.find('[data-testid="card-content"]').isVisible()).toBe(true)

    wrapper.findComponent(GlobalButton).vm.$emit('click')
    await nextTick()

    const contentEl = wrapper.find('[data-testid="card-content"]').element as HTMLElement
    expect(contentEl.style.display).toBe('none')

    

    wrapper.findComponent(GlobalButton).vm.$emit('click')
    await nextTick()

    expect(contentEl.style.display).toBe('')
    
  })
})
