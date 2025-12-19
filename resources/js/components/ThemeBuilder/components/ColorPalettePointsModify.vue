<template>
  <a-popover v-model:open="visible" :title="t('theme.gradient.customizeFromBase')" trigger="click">
    <template #content>
      <div class="flex items-center mb-2">
        <span class="mr-2 w-[100px] text-right">{{ t('theme.gradient.baseColor') }}</span>
        <div class="flex-1 h-4 rounded" :style="{ backgroundColor: baseColorLocal }"></div>
      </div>
      <div class="mb-3">
        <div class="text-xs font-semibold">{{ t('theme.gradient.brightness') || 'Brilho' }}</div>
        <div class="flex items-center">
          <a-slider id="brightness" class="mx-2 flex-1" color="primary" :min="-1" :max="1" :step="0.01" v-model:value="brightAxis" />
          <span class="w-[60px] text-right">{{ (brightAxis * 100).toFixed(0) }}%</span>
        </div>
      </div>
      <div class="mb-3">
        <div class="text-xs font-semibold">{{ t('theme.gradient.saturation') || 'Saturação' }}</div>
        <div class="flex items-center">
          <a-slider id="saturation" class="mx-2 flex-1" color="primary" :min="-1" :max="1" :step="0.01" v-model:value="satAxis" />
          <span class="w-[60px] text-right">{{ (satAxis * 100).toFixed(0) }}%</span>
        </div>
      </div>
      <div class="flex items-center">
        <span class="mr-2 w-[100px] text-right">{{ t('theme.gradient.result') }}</span>
        <div class="flex-1 h-4 rounded" :style="{ backgroundColor: resultLocal }"></div>
      </div>
    </template>
    {{ label }}
  </a-popover>
  <div class="hidden">
    <span id="darken"></span>
    <span id="lighten"></span>
    <span id="saturate"></span>
    <span id="desaturate"></span>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { lightenHex, darkenHex, saturateHex, desaturateHex } from '../../../utils/color'

const { t } = useI18n()

const props = defineProps({
  baseColor: { type: String, default: '#ff0000' },
  modifySettings: { type: [Array, Object], default: () => ({ darken: 0, lighten: 0, saturate: 0, desaturate: 0 }) },
  resultColor: { type: String, default: '' },
  label: { type: String, default: 'Fundo:' }
})

const emit = defineEmits(['update:baseColor', 'update:modifySettings', 'update:resultColor'])

const visible = ref(false)

function parseToMods(ms){
  if (Array.isArray(ms)){
    const get = (op) => Number((ms.find(x => x?.op === op)?.amount) || 0)
    return { darken: get('darken'), lighten: get('lighten'), saturate: get('saturate'), desaturate: get('desaturate') }
  }
  return {
    darken: Number(ms?.darken || 0),
    lighten: Number(ms?.lighten || 0),
    saturate: Number(ms?.saturate || 0),
    desaturate: Number(ms?.desaturate || 0)
  }
}
const mods = reactive(parseToMods(props.modifySettings))
const brightAxis = ref(mods.lighten ? mods.lighten : (mods.darken ? -mods.darken : 0))
const satAxis = ref(mods.saturate ? mods.saturate : (mods.desaturate ? -mods.desaturate : 0))

const baseColorLocal = computed(() => props.baseColor || '#ff0000')

const resultLocal = computed(() => {
  let out = baseColorLocal.value
  if (brightAxis.value < 0) out = darkenHex(out, Math.abs(brightAxis.value))
  else if (brightAxis.value > 0) out = lightenHex(out, brightAxis.value)
  if (satAxis.value < 0) out = desaturateHex(out, Math.abs(satAxis.value))
  else if (satAxis.value > 0) out = saturateHex(out, satAxis.value)
  return out
})

function axesToOps(){
  const ops = []
  if (brightAxis.value < 0) ops.push({ op: 'darken', amount: Math.abs(brightAxis.value) })
  else if (brightAxis.value > 0) ops.push({ op: 'lighten', amount: brightAxis.value })
  if (satAxis.value < 0) ops.push({ op: 'desaturate', amount: Math.abs(satAxis.value) })
  else if (satAxis.value > 0) ops.push({ op: 'saturate', amount: satAxis.value })
  return ops
}
watch([brightAxis, satAxis], () => {
  emit('update:modifySettings', axesToOps())
  emit('update:resultColor', resultLocal.value)
}, { immediate: true })

watch(() => props.modifySettings, (v) => {
  const next = parseToMods(v)
  brightAxis.value = next.lighten ? next.lighten : (next.darken ? -next.darken : 0)
  satAxis.value = next.saturate ? next.saturate : (next.desaturate ? -next.desaturate : 0)
}, { deep: true })

watch(() => props.baseColor, () => {
  emit('update:resultColor', resultLocal.value)
}, { immediate: true })
</script>
