<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="t('settings.title')" :subtitle="t('settings.subtitle')">
        <template #actions>
          <CreateUpdateButton />
        </template>
      </PageHeader>

      <Tabs :items="tabs" v-model:value="tab">
        <div v-if="tab==='geral'" class="space-y-6">
          <Card :title="t('settings.brandIdentity')">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="text-xs text-neutral-500">{{ t('settings.corporateName') }}</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
            </div>
          </Card>
          <Card :title="t('settings.brandColors')">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ColorField :label="t('settings.color.brand')" />
              <ColorField :label="t('settings.color.primary')" />
              <ColorField :label="t('settings.color.secondary')" />
              <ColorField :label="t('settings.color.highlight')" />
              <ColorField :label="t('settings.color.textGeneral')" />
              <ColorField :label="t('settings.color.textSoft')" />
            </div>
          </Card>
          <Card :title="t('settings.brandImages')">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

              <Card :title="t('settings.brandImages')">
                <UploadBox :label="t('settings.image.logo')" />
              </Card>
              <UploadBox :label="t('settings.image.loginBackground')" />
            </div>
          </Card>
        </div>

        <div v-else-if="tab==='empresa'" class="space-y-6">
          <Card :title="t('settings.clinicInfo')">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="text-xs text-neutral-500">{{ t('settings.unitName') }}</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
              <div>
                <label class="text-xs text-neutral-500">{{ t('settings.contactEmail') }}</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
              <div>
                <label class="text-xs text-neutral-500">{{ t('settings.phone') }}</label>
                <input class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
              </div>
              <div>
                <label class="text-xs text-neutral-500">{{ t('settings.timezone') }}</label>
                <select class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm"><option>{{ t('settings.timezones.sao_paulo_utc3') }}</option></select>
              </div>
              <div class="md:col-span-2">
                <label class="text-xs text-neutral-500">{{ t('settings.address') }}</label>
                <textarea class="mt-1 w-full h-24 rounded-md border border-neutral-300 px-3 text-sm"></textarea>
              </div>
            </div>
          </Card>
          <Card :title="t('settings.openingHours')">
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

        <div v-else-if="tab==='notificacoes'" class="space-y-6">
          <Card :title="t('settings.notificationPrefs')">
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
      </Tabs>
    </div>
  </AppShell>
</template>

<script setup>
import { ref } from 'vue'
import AppShell from '@components/layout/AppShell.vue'
import Card from '@components/ui/Card.vue'
import Tabs from '@components/ui/Tabs.vue'
import ColorField from '@components/ui/ColorField.vue'
import UploadBox from '@components/ui/UploadBox.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import TimeField from '@components/ui/TimeField.vue'
import { useI18n } from 'vue-i18n'
import PageHeader from '@/components/layout/PageHeader.vue'
import CreateUpdateButton from '@/components/ui/buttons/CreateUpdateButton.vue'
const { t } = useI18n()

const tabs = [
  { label: t('settings.tabs.general'), value: 'geral' },
  { label: t('settings.tabs.company'), value: 'empresa' },
  { label: t('settings.tabs.notifications'), value: 'notificacoes' },
  { label: t('settings.tabs.proceduresCategory'), value: 'procedimentos' },
  { label: t('settings.tabs.apiKeys'), value: 'api' },
  { label: t('settings.tabs.anamnesis'), value: 'anamnesis' }
]
const tab = ref('geral')
const days = ['segunda','terça','quarta','quinta','sexta','sabado','domingo']
const closed = ref({})
const prefs = ref({ email: true, whatsapp: true, reminders: true, marketing: false })
</script>
