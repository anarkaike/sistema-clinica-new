<template>
  <a-button
    :disabled="disabled || loading"
    :class="['py-2 !rounded-[10px] font-semibold inline-flex items-center gap-2', onlyicon ? 'px-2 !gap-0 justify-center' : '']"
    :style="buttonStyleComputed"
    size="middle"
    @mouseenter="onMouse(true)"
    @mouseleave="onMouse(false)"
    @click="emit('click')"
  >
    <template #icon>
      <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" class="w-4 h-4" /></span>
    </template>
    <span v-if="!onlyicon" class="-mt-[6px] mb-[4px] -mr-[6px] font-semibold">{{ label }}</span>
    <Icon v-if="icon && iconPosition==='right'" :name="icon" class="w-4 h-4" />
    <Icon v-if="loading" name="Loader" class="w-4 h-4 animate-spin" />
  </a-button>
</template>

<script setup lang="ts">
import { computed, ref, onMounted }                                                              from 'vue'
import Icon                                                                                      from 'resources/js/components/ui/Icon.vue'
import { loadThemePreset, resolveTokenTheme, composeLinearGradient, type Appearance, type Mode } from 'resources/js/utils/paletteEngine'

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: null },
  iconPosition: { type: String, default: 'left' },
  variant: { type: String, default: 'neutral' },
  appearance: { type: String as () => Appearance, default: 'soft' },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  onlyicon: { type: Boolean, default: false },
  mode: { type: String as () => Mode, default: undefined },
  preset: { type: Object as () => any, default: undefined },
  overrideBase: { type: String, default: '' },
  overrideText: { type: String, default: '' },
  overrideBorder: { type: String, default: '' },
  overrideStart: { type: String, default: '' },
  overrideEnd: { type: String, default: '' },
  overrideAngle: { type: Number, default: undefined }
})
const emit = defineEmits(['click'])

const hovering = ref(false)
function onMouse(v: boolean){ hovering.value = v }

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

const buttonStyleComputed = computed(() => {
  const preset = (props.preset || presetRef.value)
  if (!preset) return null
  const baseOpts = { variant: props.variant, appearance: props.appearance as Appearance, target: 'button' }
  const bgBase = resolveTokenTheme('btn.bg', baseOpts, mode.value, preset) as string
  const text = resolveTokenTheme('btn.text', baseOpts, mode.value, preset) as string
  const border = resolveTokenTheme('btn.border', baseOpts, mode.value, preset) as string
  const gStartResolved = resolveTokenTheme('ui.gradient.start', baseOpts, mode.value, preset) as string
  const gEndResolved = resolveTokenTheme('ui.gradient.end', baseOpts, mode.value, preset) as string
  const gStart = props.overrideStart || gStartResolved
  const gEnd = props.overrideEnd || gEndResolved
  const angle = (props.overrideAngle ?? (props as any).gradientAngle) ?? 135
  const useOverride = !!(props.overrideBase || props.overrideText || props.overrideBorder)
  const styleBase: any = {
    color: props.overrideText || text,
    borderColor: props.overrideBorder || border
  }
  if (useOverride && props.overrideBase) {
    styleBase.backgroundColor = props.overrideBase
  } else {
    const hasGradientOverride = !!(props.overrideStart || props.overrideEnd || (props.overrideAngle !== undefined))
    const background = hasGradientOverride ? composeLinearGradient(gStart, gEnd, angle) : (props.appearance === 'soft' ? composeLinearGradient(gStartResolved, gEndResolved, angle) : bgBase)
    styleBase.backgroundImage = background
  }
  if (hovering.value) return { ...styleBase, filter: 'brightness(1.04) saturate(1.08)' }
  return styleBase
})
</script>
