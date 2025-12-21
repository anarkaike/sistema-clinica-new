<template>
  <div class="space-y-6">
    <div>
      <h2 class="text-xl font-semibold text-neutral-900">{{ t('settings.anamnesis.title') }}</h2>
      <p class="text-sm text-neutral-500 mt-1">{{ t('settings.anamnesis.subtitle') }}</p>
    </div>

    <Tabs :items="tabs" v-model:value="activeTab">
      <template v-if="activeTab === 'ativas'">
        <ActiveQuestionsTab :businessUnit="businessUnit" />
      </template>
      <template v-else-if="activeTab === 'globais'">
        <GlobalQuestionsTab :businessUnit="businessUnit" />
      </template>
      <template v-else-if="activeTab === 'negocio'">
        <BusinessQuestionsTab :businessUnit="businessUnit" />
      </template>
      <template v-else-if="activeTab === 'unidade'">
        <UnitQuestionsTab :businessUnit="businessUnit" />
      </template>
    </Tabs>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Tabs from '@components/ui/Tabs.vue'
import ActiveQuestionsTab from './anamnesis/ActiveQuestionsTab.vue'
import GlobalQuestionsTab from './anamnesis/GlobalQuestionsTab.vue'
import BusinessQuestionsTab from './anamnesis/BusinessQuestionsTab.vue'
import UnitQuestionsTab from './anamnesis/UnitQuestionsTab.vue'

const { t } = useI18n()

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})

const activeTab = ref('ativas')

const tabs = [
  { label: t('settings.anamnesis.tabs.active'), value: 'ativas' },
  { label: t('settings.anamnesis.tabs.global'), value: 'globais' },
  { label: t('settings.anamnesis.tabs.business'), value: 'negocio' },
  { label: t('settings.anamnesis.tabs.unit'), value: 'unidade' },
]
</script>