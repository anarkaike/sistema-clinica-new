<template>
  <div class="space-y-6">
    <Card :title="t('settings.notificationPrefs')" class="!w-full">
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertEmail') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertEmailDesc') }}</div>
          </div>
          <ToggleSwitch v-model="prefs.email" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertMessage') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertMessageDesc') }}</div>
          </div>
          <ToggleSwitch v-model="prefs.whatsapp" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertReminders') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertRemindersDesc') }}</div>
          </div>
          <ToggleSwitch v-model="prefs.reminders" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm">{{ t('settings.alertMarketing') }}</div>
            <div class="text-xs text-neutral-500">{{ t('settings.alertMarketingDesc') }}</div>
          </div>
          <ToggleSwitch v-model="prefs.marketing" />
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

defineProps({ businessUnit: { type: Object, default: () => null } })
const prefs = ref({ email: true, whatsapp: true, reminders: true, marketing: false })
</script>
