<template>
  <div class="space-y-6">
    <Card :title="t('settings.clinicInfo')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.unitName') }}</label>
          <input v-model="unitName" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.contactEmail') }}</label>
          <input v-model="unitEmail" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.phone') }}</label>
          <input v-model="unitPhone" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.timezone') }}</label>
          <select v-model="unitTimezone" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm"><option>{{ t('settings.timezones.sao_paulo_utc3') }}</option></select>
        </div>
        <div class="md:col-span-2">
          <label class="text-xs text-neutral-500">{{ t('settings.address') }}</label>
          <textarea v-model="unitAddress" class="mt-1 w-full h-24 rounded-md border border-neutral-300 px-3 text-sm"></textarea>
        </div>
      </div>
    </Card>
    <Card :title="t('settings.openingHours')" class="!w-full">
      <div class="flex items-center gap-2 mb-2">
        <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm">{{ t('settings.repeatHours') }}</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="d in days" :key="d" class="rounded-md border border-neutral-200 p-3">
          <div class="text-sm mb-2 capitalize">{{ t(`settings.days.${d}`) }}</div>
          <div class="grid grid-cols-2 gap-2">
            <TimeField :label="t('settings.open')" />
            <TimeField :label="t('settings.close')" />
          </div>
          <div class="mt-2 flex items-center gap-2">
            <span class="text-sm text-neutral-600">{{ t('settings.closed') }}</span>
            <ToggleSwitch v-model="closed[d]" />
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Card from '@components/ui/Card.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import TimeField from '@components/ui/TimeField.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})

const unitName = ref(props.businessUnit?.name || '')
const unitEmail = ref(props.businessUnit?.email || '')
const unitPhone = ref('')
const unitTimezone = ref(props.businessUnit?.timezone || '')
const unitAddress = ref('')
const days = ['segunda','terça','quarta','quinta','sexta','sabado','domingo']
const closed = ref({})

watch(() => props.businessUnit, (bu) => {
  unitName.value = bu?.name || ''
  unitEmail.value = bu?.email || ''
  unitTimezone.value = bu?.timezone || ''
}, { immediate: true, deep: true })
</script>
