<template>
  <div class="space-y-6">
    <Card :title="t('settings.notificationPrefs')" class="!w-full">
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertEmail') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertEmailDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.email" @update:model-value="v => handleUpdate('email', v)" :loading="loadingState.email" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertMessage') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertMessageDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.whatsapp" @update:model-value="v => handleUpdate('whatsapp', v)" :loading="loadingState.whatsapp" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertReminders') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertRemindersDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.reminders" @update:model-value="v => handleUpdate('reminders', v)" :loading="loadingState.reminders" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertMarketing') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertMarketingDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.marketing" @update:model-value="v => handleUpdate('marketing', v)" :loading="loadingState.marketing" />
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, computed, watch, reactive } from 'vue'
import Card from '@components/ui/Card.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { autoModules } from '@/modules/auto/entities'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import { mapPrefsToPayload } from './notifications'
import { successT, errorT } from '@/components/ui/notify-i18n'

const props = defineProps({ businessUnit: { type: Object, default: () => null } })
const prefs = ref({ email: true, whatsapp: true, reminders: true, marketing: false })
const loadingState = reactive({ email: false, whatsapp: false, reminders: false, marketing: false })

const auth = useAuthStore(pinia)
const existingId = ref(null)
const businessId = computed(() => {
  return Number(
    auth.business?.business_id ||
    auth.user?.business_id ||
    0
  )
})
const businessUnitId = computed(() => Number(props.businessUnit?.id ?? props.businessUnit?.business_unit_id ?? 0))

watch(() => props.businessUnit, async (bu) => {
  try {
    existingId.value = null
    const id = Number(bu?.id ?? bu?.business_unit_id ?? 0)
    if (!id || !businessId.value) return
    const { items } = await autoModules.notification_settings.api.list({ business_id: businessId.value, filters: { business_unit_id: id } })
    const current = (items || [])[0] || null
    if (current) {
      existingId.value = Number(current.id || 0) || null
      prefs.value.email = !!current.email_alerts
      prefs.value.whatsapp = !!current.msg_alerts
      prefs.value.reminders = !!current.appointment_reminders
      prefs.value.marketing = !!current.marketing_emails
    }
  } catch {}
}, { immediate: true, deep: true })

async function handleUpdate(key, value) {
  loadingState[key] = true
  prefs.value[key] = value
  
  try {
    const id = businessUnitId.value
    if (!id || !businessId.value) throw new Error('No ID')
      
    const payload = mapPrefsToPayload(prefs.value, businessId.value, id)
    
    let result
    if (existingId.value) {
      result = await autoModules.notification_settings.api.update(existingId.value, payload)
    } else {
      result = await autoModules.notification_settings.api.create(payload)
      existingId.value = Number(result?.id || 0) || null
    }
    
    successT('components.notifications.saved', 'components.notifications.savedDesc')
  } catch (err) {
    console.error(err)
    errorT('components.notifications.serverError', 'components.notifications.tryLater')
  } finally {
    loadingState[key] = false
  }
}

async function saveAll() {
  const id = businessUnitId.value
  if (!id || !businessId.value) return
  const payload = mapPrefsToPayload(prefs.value, businessId.value, id)
  if (existingId.value) {
    const updated = await autoModules.notification_settings.api.update(existingId.value, payload)
    existingId.value = Number(updated?.id || existingId.value) || existingId.value
  } else {
    const created = await autoModules.notification_settings.api.create(payload)
    existingId.value = Number(created?.id || 0) || null
  }
  successT('components.notifications.saved', 'components.notifications.savedDesc')
}

defineExpose({ saveAll })
</script>
