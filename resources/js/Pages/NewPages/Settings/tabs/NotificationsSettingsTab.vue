<template>
  <div class="space-y-6">
    <Card :title="t('settings.notificationPrefs')" class="!w-full">
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertEmail') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertEmailDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.email" @update:model-value="v => handleBooleanUpdate('email', v)" :loading="loadingState.email" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertMessage') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertMessageDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.whatsapp" @update:model-value="v => handleBooleanUpdate('whatsapp', v)" :loading="loadingState.whatsapp" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertReminders') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertRemindersDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.reminders" @update:model-value="v => handleBooleanUpdate('reminders', v)" :loading="loadingState.reminders" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertMarketing') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertMarketingDesc') }}</div>
          </div>
          <ToggleSwitch :model-value="prefs.marketing" @update:model-value="v => handleBooleanUpdate('marketing', v)" :loading="loadingState.marketing" />
        </div>
      </div>
    </Card>

    <Card :title="t('settings.notificationMatrix')" class="!w-full">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-neutral-200 text-sm">
          <thead>
            <tr>
              <th class="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500">
                {{ t('settings.notificationEvent') }}
              </th>
              <th v-for="channel in CHANNELS" :key="channel" class="px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-neutral-500">
                {{ channelLabel(channel) }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-neutral-100">
            <tr v-for="event in NOTIFICATION_EVENTS" :key="event.key">
              <td class="px-3 py-3">
                <div class="font-medium text-neutral-800">{{ event.label }}</div>
                <div class="text-xs text-neutral-500">
                  {{ event.key }}
                </div>
              </td>
              <td v-for="channel in CHANNELS" :key="channel" class="px-3 py-3 text-center">
                <ToggleSwitch
                  size="sm"
                  :model-value="channelPrefs[channel][event.key]"
                  @update:model-value="(value) => handleChannelToggle(channel, event.key, value)"
                  :loading="channelLoading(channel, event.key)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import { ref, computed, watch, reactive } from 'vue'
import Card from '@components/ui/Card.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { autoModules } from '@modules/auto/entities'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import {
  mapPrefsToPayload,
  CHANNELS,
  NOTIFICATION_EVENTS,
  mergeChannelPrefs,
  buildEmptyChannelPrefs,
  type ChannelKey,
} from './notifications'
import { successT, errorT } from '@/components/ui/notify-i18n'

const props = defineProps({ businessUnit: { type: Object, default: () => null } })
const prefs = ref({ email: true, whatsapp: true, reminders: true, marketing: false })
const loadingState = reactive({ email: false, whatsapp: false, reminders: false, marketing: false })
const channelPrefs = ref(mergeChannelPrefs())
const channelLoadingState = reactive(buildChannelLoadingState())

const auth = useAuthStore(pinia)
const existingId = ref<number | null>(null)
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

function buildChannelLoadingState() {
  const state: Record<ChannelKey, Record<string, boolean>> = {} as any
  CHANNELS.forEach((channel) => {
    state[channel] = {}
    NOTIFICATION_EVENTS.forEach((event) => {
      state[channel][event.key] = false
    })
  })
  return state
}

function channelLoading(channel: ChannelKey, eventKey: string) {
  return channelLoadingState[channel][eventKey]
}

async function handleBooleanUpdate(key, value) {
  loadingState[key] = true
  prefs.value[key] = value
  await persistSettings()
  loadingState[key] = false
}

async function handleChannelToggle(channel: ChannelKey, eventKey: string, value: boolean) {
  channelPrefs.value[channel][eventKey] = value
  channelLoadingState[channel][eventKey] = true
  await persistSettings()
  channelLoadingState[channel][eventKey] = false
}

async function persistSettings() {
  try {
    const id = businessUnitId.value
    if (!id || !businessId.value) throw new Error('No ID')

    const payload = mapPrefsToPayload(prefs.value, channelPrefs.value, businessId.value, id)

    let result
    if (existingId.value) {
      result = await autoModules.notification_settings.api.update(existingId.value, payload)
    } else {
      result = await autoModules.notification_settings.api.create(payload)
      existingId.value = Number(result?.id || 0) || null
    }

    successT('components.notifications.saved', 'components.notifications.savedDesc')
  } catch (err) {
    logger.error(err)
    errorT('components.notifications.serverError', 'components.notifications.tryLater')
  }
}

async function saveAll() {
  await persistSettings()
}

function channelLabel(channel: ChannelKey) {
  return {
    email: t('settings.channelEmail'),
    whatsapp: t('settings.channelWhatsapp'),
    push: t('settings.channelPush'),
  }[channel]
}

defineExpose({ saveAll })
</script>
