import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ChartCardScatter from '../ChartCardScatter.vue'
import ChartCardBubble from '../ChartCardBubble.vue'
import ChartCardTreemap from '../ChartCardTreemap.vue'
import ChartCardBoxPlot from '../ChartCardBoxPlot.vue'
import ChartCardTimeline from '../ChartCardTimeline.vue'

const stubs = {
  apexchart: { template: '<div />' },
  LegendPills: { template: '<div />' },
  Card: { template: '<div><slot /></div>' }
}

describe('Mount new chart cards', () => {
  it('mounts Scatter', () => {
    const w = mount(ChartCardScatter, { props: { title: 't', series: [{ name: 's', data: [[1,2],[3,4]] }] }, global: { stubs } })
    expect(w.exists()).toBe(true)
  })
  it('mounts Bubble', () => {
    const w = mount(ChartCardBubble, { props: { title: 't', series: [{ name: 's', data: [[1,2,3],[3,4,5]] }] }, global: { stubs } })
    expect(w.exists()).toBe(true)
  })
  it('mounts Treemap', () => {
    const w = mount(ChartCardTreemap, { props: { title: 't', series: [{ data: [{ x: 'A', y: 1 }] }] }, global: { stubs } })
    expect(w.exists()).toBe(true)
  })
  it('mounts BoxPlot', () => {
    const w = mount(ChartCardBoxPlot, { props: { title: 't', series: [{ data: [{ x: 'A', y: [1,2,3,4,5] }] }] }, global: { stubs } })
    expect(w.exists()).toBe(true)
  })
  it('mounts Timeline', () => {
    const w = mount(ChartCardTimeline, { props: { title: 't', series: [{ name: 'n', data: [{ x: 'R', y: [new Date(), new Date()] }] }] }, global: { stubs } })
    expect(w.exists()).toBe(true)
  })
})

