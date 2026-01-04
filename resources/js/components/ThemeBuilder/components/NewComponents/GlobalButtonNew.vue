<template>
  <a-button
    :disabled="disabled || loading"
    :class="['py-2 !rounded-[10px] font-semibold inline-flex items-center gap-2', onlyicon ? 'px-2 !gap-0 justify-center' : '']"
    :style="buttonStyleComputed"
    size="middle"
    @mouseenter="onMouse(true)"
    @mouseleave="onMouse(false)"
    @click="emit('click')"
    ref="btnEl"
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
import { computed, ref } from 'vue'
import Icon from '../../../ui/Icon.vue'
import { type Appearance } from '../../../../../../resources/js/utils/paletteEngine'

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: null },
  iconPosition: { type: String, default: 'left' },
  variant: { type: String, default: 'neutral' },
  appearance: { type: String as () => Appearance, default: 'soft' },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  onlyicon: { type: Boolean, default: false },
  mode: { type: String as () => String, default: undefined },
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

const btnEl = ref<HTMLElement | null>(null)
const buttonStyleComputed = computed(() => {
  const base = props.overrideBase || 'var(--btn-base, #CCCCCC)'
  const text = props.overrideText || 'var(--btn-text, #000000)'
  const border = props.overrideBorder || 'var(--btn-border, #000000)'
  const start = props.overrideStart || 'var(--btn-grad-start, var(--btn-base, #CCCCCC))'
  const end = props.overrideEnd || 'var(--btn-grad-end, var(--btn-base, #CCCCCC))'
  const angle = props.overrideAngle !== undefined ? `${props.overrideAngle}deg` : 'var(--btn-grad-angle, 0deg)'
  const styleBase: any = {
    '--btn-base': 'var(--btn-base)',
    '--btn-text': 'var(--btn-text)',
    '--btn-border': 'var(--btn-border)',
    '--btn-grad-start': 'var(--btn-grad-start)',
    '--btn-grad-end': 'var(--btn-grad-end)',
    '--btn-grad-angle': 'var(--btn-grad-angle)',
    color: text,
    borderColor: border,
    backgroundColor: base,
    backgroundImage: `linear-gradient(${angle}, ${start}, ${end})`,
    boxShadow: '0 1px 1px var(--ui-shadow, rgba(0,0,0,0))'
  }
  if (hovering.value) return { ...styleBase, filter: 'brightness(1.04) saturate(1.08)' }
  return styleBase
})
</script>
