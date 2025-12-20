<template>
  <GlobalButton v-bind="$attrs" :label="buttonLabel" icon="Timer" color="neutral" appearance="soft" popover caret :loading="loading">
    <template #popover>
      <div class="space-y-2">
        <div class="grid grid-cols-2 gap-2">
          <a-time-picker class="w-full" :value="startBind" :allowClear="false" format="HH:mm" @change="onStartChange" />
          <a-time-picker class="w-full" :value="endBind" :allowClear="false" format="HH:mm" @change="onEndChange" />
        </div>
        <div class="flex justify-end gap-2">
          <a-button size="middle" class="py-2 rounded-xl" @click="onClear">Limpar</a-button>
          <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="onApply">{{$t('Commons.button.aplicar')}}</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import dayjs from 'dayjs'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({ start: { type: String, default: '' }, end: { type: String, default: '' }, loading: { type: Boolean, default: false }, tooltipPlacement: { type: String, default: 'bottom' } })
const emit = defineEmits(['update:start','update:end','clear','apply'])

const pendingStart = ref(props.start || '')
const pendingEnd = ref(props.end || '')
watch(() => props.start, v => { pendingStart.value = v || pendingStart.value })
watch(() => props.end, v => { pendingEnd.value = v || pendingEnd.value })

const startBind = computed(() => pendingStart.value ? dayjs(pendingStart.value, 'HH:mm') : null)
const endBind = computed(() => pendingEnd.value ? dayjs(pendingEnd.value, 'HH:mm') : null)

function onStartChange(date){ pendingStart.value = date ? date.format('HH:mm') : pendingStart.value }
function onEndChange(date){ pendingEnd.value = date ? date.format('HH:mm') : pendingEnd.value }
function broadcastClose(){ if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('global-popover-open', { detail: `force-close-${Date.now()}` })) }
function onClear(){ pendingStart.value=''; pendingEnd.value=''; emit('update:start',''); emit('update:end',''); emit('clear'); broadcastClose() }
function onApply(){ emit('update:start', pendingStart.value || ''); emit('update:end', pendingEnd.value || ''); emit('apply'); broadcastClose() }

const buttonLabel = computed(() => {
  if (startBind.value && endBind.value) return `${startBind.value.format('HH:mm')} - ${endBind.value.format('HH:mm')}`
  if (startBind.value) return `${startBind.value.format('HH:mm')} - --:--`
  return t('time.rangeLabel')
})
</script>
