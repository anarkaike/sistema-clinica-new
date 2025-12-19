<template>
  <GlobalButton v-bind="$attrs" :label="buttonLabel" icon="Clock" color="neutral" appearance="soft" popover caret :loading="loading">
    <template #popover>
      <div class="space-y-3">
        <a-time-picker class="w-full" :value="valueDayjs" :allowClear="false" format="HH:mm" @change="onChange" @openChange="onOpenChange" />
        <div class="flex justify-end mt-2">
          <a-button size="middle" class="py-2 rounded-xl w-full" @click="onClear">Limpar</a-button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from './GlobalButton.vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
dayjs.extend(customParseFormat)
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({ value: { type: String, default: '' }, loading: { type: Boolean, default: false }, tooltipPlacement: { type: String, default: 'bottom' } })
const emit = defineEmits(['update:value','clear'])
const valueDayjs = computed(() => (typeof props.value === 'string' && props.value) ? dayjs(props.value, 'HH:mm') : null)
function onChange(date){ emit('update:value', date ? date.format('HH:mm') : '') }
function broadcastClose(){ if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('global-popover-open', { detail: `force-close-${Date.now()}` })) }
function onOpenChange(v){ if (!v) broadcastClose() }
function onClear(){ emit('update:value', ''); emit('clear'); broadcastClose() }
const buttonLabel = computed(() => (valueDayjs.value && valueDayjs.value.isValid()) ? valueDayjs.value.format('HH:mm') : t('time.selectTime'))
</script>
