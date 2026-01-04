<template>
  <div :class="['rounded-[10px] shadow-[0_1px_1px_rgba(0,0,0,0.06)]']" :style="wrapperStyle" ref="cardEl">
    <div v-if="title || subtitle || actions" :class="['px-3 py-1.5 flex items-center justify-between rounded-t-[10px] overflow-hidden relative border-b']" :style="headerStyle">
      <div>
        <div class="text-sm font-bold flex items-center gap-2">{{ title }}</div>
        <div v-if="subtitle" class="text-xs">{{ subtitle }}</div>
      </div>
      <div class="flex items-stretch gap-2">
        <slot name="actions" />
      </div>
    </div>
    <div class="px-3 py-2 content-body"><slot /></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { type Appearance } from '../../../../../../resources/js/utils/paletteEngine'

const props = defineProps({
  title: String,
  subtitle: String,
  actions: Boolean,
  variant: { type: String, default: 'neutral' },
  appearance: { type: String as () => Appearance, default: 'soft' },
  mode: { type: String as () => String, default: undefined },
  preset: { type: Object as () => any, default: undefined },
  overrideBase: { type: String, default: '' },
  overrideText: { type: String, default: '' },
  overrideBorder: { type: String, default: '' },
  overrideStart: { type: String, default: '' },
  overrideEnd: { type: String, default: '' },
  overrideAngle: { type: Number, default: undefined },
  overrideHeaderStart: { type: String, default: '' },
  overrideHeaderEnd: { type: String, default: '' },
  overrideHeaderAngle: { type: Number, default: undefined }
})

const cardEl = ref<HTMLElement | null>(null)
const wrapperStyle = computed(() => {
  const base = props.overrideBase || 'var(--card-base, #FFFFFF)'
  const text = props.overrideText || 'var(--card-text, #000000)'
  const border = props.overrideBorder || 'var(--card-border, #000000)'
  const start = props.overrideStart || 'var(--card-grad-start, var(--card-base, #FFFFFF))'
  const end = props.overrideEnd || 'var(--card-grad-end, var(--card-base, #FFFFFF))'
  const angle = props.overrideAngle !== undefined ? `${props.overrideAngle}deg` : 'var(--card-grad-angle, 0deg)'
  const styleBase: any = {
    '--card-base': 'var(--card-base)',
    '--card-text': 'var(--card-text)',
    '--card-border': 'var(--card-border)',
    '--card-grad-start': 'var(--card-grad-start)',
    '--card-grad-end': 'var(--card-grad-end)',
    '--card-grad-angle': 'var(--card-grad-angle)',
    borderColor: border,
    color: text,
    backgroundColor: base,
    backgroundImage: `linear-gradient(${angle}, ${start}, ${end})`,
    boxShadow: '0 1px 1px var(--ui-shadow, rgba(0,0,0,0))'
  }
  return styleBase
})

const headerStyle = computed(() => {
  const base = props.overrideBase || 'var(--card-header-base, var(--card-base, #FFFFFF))'
  const text = props.overrideText || 'var(--card-header-text, var(--card-text, #000000))'
  const border = props.overrideBorder || 'var(--card-header-border, var(--card-border, #000000))'
  const start = props.overrideHeaderStart || 'var(--card-header-grad-start, var(--card-header-base, var(--card-base, #FFFFFF)))'
  const end = props.overrideHeaderEnd || 'var(--card-header-grad-end, var(--card-header-base, var(--card-base, #FFFFFF)))'
  const angle = props.overrideHeaderAngle !== undefined ? `${props.overrideHeaderAngle}deg` : 'var(--card-header-grad-angle, 0deg)'
  const styleBase: any = {
    '--card-header-base': 'var(--card-header-base)',
    '--card-header-text': 'var(--card-header-text)',
    '--card-header-border': 'var(--card-header-border)',
    '--card-header-grad-start': 'var(--card-header-grad-start)',
    '--card-header-grad-end': 'var(--card-header-grad-end)',
    '--card-header-grad-angle': 'var(--card-header-grad-angle)',
    borderColor: border,
    color: text,
    backgroundColor: base,
    backgroundImage: `linear-gradient(${angle}, ${start}, ${end})`
  }
  return styleBase
})
</script>

<style scoped>
.content-body :is(h1, h2) { color: var(--ui-title, inherit); }
.content-body :is(h3, h4) { color: var(--ui-subtitle, inherit); }
.content-body b { color: var(--ui-highlight, inherit); }
.content-body :is(svg, .anticon) { color: var(--ui-icon, inherit); }
</style>
