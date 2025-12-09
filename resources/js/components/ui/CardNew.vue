<template>
  <div :class="['rounded-[10px] shadow-[0_1px_1px_rgba(0,0,0,0.06)]']" :style="wrapperStyle">
    <div v-if="title || subtitle || actions" :class="['px-3 py-1.5 flex items-center justify-between rounded-t-[10px] overflow-hidden relative border-b']" :style="headerStyle">
      <div>
        <div class="text-sm font-bold flex items-center gap-2">{{ title }}</div>
        <div v-if="subtitle" class="text-xs">{{ subtitle }}</div>
      </div>
      <div class="flex items-stretch gap-2">
        <slot name="actions" />
      </div>
    </div>
    <div class="px-3 py-2"><slot /></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { loadThemePreset, resolveTokenTheme, composeLinearGradient, type Mode, type Appearance } from '../../utils/paletteEngine'

const props = defineProps({
  title: String,
  subtitle: String,
  actions: Boolean,
  variant: { type: String, default: 'neutral' },
  appearance: { type: String as () => Appearance, default: 'soft' },
  mode: { type: String as () => Mode, default: undefined },
  preset: { type: Object as () => any, default: undefined },
  overrideBase: { type: String, default: '' },
  overrideText: { type: String, default: '' },
  overrideBorder: { type: String, default: '' }
})

const mode = ref<Mode>('light')
onMounted(() => {
  if (props.mode) { mode.value = props.mode; return }
  try {
    const el = document?.documentElement
    mode.value = (el && (el.classList.contains('dark') || el.getAttribute('data-theme') === 'dark')) ? 'dark' : 'light'
  } catch {}
})

const presetRef = ref<any>(null)
onMounted(async () => { presetRef.value = props.preset || await loadThemePreset(mode.value) })

const wrapperStyle = computed(() => {
  const preset = (props.preset || presetRef.value)
  if (!preset) return null
  const opts = { variant: props.variant, appearance: props.appearance as Appearance, target: 'ui' }
  const border = resolveTokenTheme('ui.border', opts, mode.value, preset) as string
  const start = resolveTokenTheme('ui.gradient.start', opts, mode.value, preset) as string
  const end = resolveTokenTheme('ui.gradient.end', opts, mode.value, preset) as string
  const styleBase: any = { borderColor: props.overrideBorder || border }
  if (props.overrideBase) styleBase.backgroundColor = props.overrideBase
  else styleBase.backgroundImage = composeLinearGradient(start, end, (props as any).gradientAngle ?? 35)
  return styleBase
})

const headerStyle = computed(() => {
  const preset = (props.preset || presetRef.value)
  if (!preset) return null
  const opts = { variant: props.variant, appearance: props.appearance as Appearance, target: 'card' }
  const border = resolveTokenTheme('ui.border', opts, mode.value, preset) as string
  const start = resolveTokenTheme('ui.gradient.start', opts, mode.value, preset) as string
  const end = resolveTokenTheme('ui.gradient.end', opts, mode.value, preset) as string
  const text = resolveTokenTheme('ui.text', opts, mode.value, preset) as string
  const styleBase: any = { borderColor: props.overrideBorder || border, color: props.overrideText || text }
  if (props.overrideBase) styleBase.backgroundColor = props.overrideBase
  else styleBase.backgroundImage = composeLinearGradient(start, end, (props as any).headerGradientAngle ?? 45)
  return styleBase
})
</script>
