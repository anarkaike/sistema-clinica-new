<template>
  <AppShell
    title-icon="LayoutDashboard"
    :title="t('settings.title')"
    class="card-container"
    :subtitle="t('settings.subtitle')"
    :useGridLayout="true"
    :layoutDensity="layoutDensity.density"
    :footerInfos="footerInfos"
    >

    <!-- .........:::::::::: HEADER ACTIONS - Select para navegar entre abas no mobile ::::::::::......... -->
    <template #header-actions>
      <div class="relative settings-header-select md:hidden">
        <div class="absolute inset-y-0 left-3 flex items-center gap-2 pointer-events-none">
          <Icon :name="currentTab?.icon || 'Settings'" class="w-4 h-4" />
        </div>
        <a-select v-model:value="tab" :dropdown-match-select-width="false" style="min-width: 160px" :show-arrow="true">
          <template #suffixIcon>
            <span class="text-current">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 10l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </template>
          <a-select-option v-for="t in tabs" :key="t.value" :value="t.value">
            <div class="flex items-center gap-2">
              <Icon :name="t.icon" class="w-4 h-4" />
              <span class="text-sm">{{ t.label }}</span>
            </div>
          </a-select-option>
        </a-select>
      </div>
      <div class="inline-flex items-center gap-2">
        {{ console.log('Debugging businessUnitsPage:', businessUnitsPage) }}
        {{ console.log('Debugging businessUnitsPage.businessUnitOptions:', businessUnitsPage.businessUnitOptions) }}
        <DensityPopoverButton />
        <a-select
          v-model:value="businessUnitsPage.selectedBusinessUnitId"
          :options="businessUnitsPage.businessUnitOptions"
          style="min-width: 220px"
          :placeholder="t('common.select')"
        />
        <CreateUpdateButton v-if="showSaveButton" :loading="saving" :disabled="saving" @click="onSave" />
      </div>
    </template>


    <!-- .........:::::::::: BODY CONTENT - Corpo da página SETTINGS ::::::::::......... -->
    <template #body-content>
      <div class="col-span-12 !w-full">
        <div class="hidden md:block w-full !pb-0 !mb-0 !text-center">
          <a-tabs  type="card" v-model:activeKey="tab" size="large" class="w-[calc(100%-20px)] text-center !mx-[10px]">
            <a-tab-pane v-for="t in tabs" :key="t.value" :tab="t.label" />
          </a-tabs>
        </div>
        <GeneralSettingsTab ref="generalTabRef" v-if="tab==='geral'" @save="onSave"
          :business="businessesPage.businessWithId" :businessId="businessesPage.businessId" :businessUnit="businessUnitsPage.selectedBusinessUnit"
          :loading="businessesPage.generalLoading" :saving="saving"
        />
        <CompanySettingsTab ref="companyTabRef" v-else-if="tab==='empresa'" class="space-y-6"
          :businessUnit="businessUnitsPage.selectedBusinessUnit" :saving="saving" @save="onSave"
        />
        <NotificationsSettingsTab ref="notificationsTabRef" v-else-if="tab==='notificacoes'" class="space-y-6"
          :businessUnit="businessUnitsPage.selectedBusinessUnit"
        />
        <ProceduresCategorySettingsTab  v-else-if="tab==='procedimentos'" class="space-y-6"
          :businessUnit="businessUnitsPage.selectedBusinessUnit"
        />
        <ApiKeysSettingsTab v-else-if="tab==='api'" class="space-y-6"
          :businessUnit="businessUnitsPage.selectedBusinessUnit"
        />
        <AnamnesisSettingsTab  v-else-if="tab==='anamnesis'" class="space-y-6"
          :businessUnit="businessUnitsPage.selectedBusinessUnit"
        />
      </div>
    </template>


    <template #footer-content></template>

  </AppShell>
</template>

<script setup>
import {ref, computed, watch} from 'vue'
import AppShell from '@components/layout/AppShell.vue'
import Icon from '@components/ui/Icon.vue'
import CreateUpdateButton from '@buttons/CreateUpdateButton.vue'
import * as notifyI18n from '@components/ui/notify-i18n'
import GeneralSettingsTab from './tabs/GeneralSettingsTab.vue'
import CompanySettingsTab from './tabs/CompanySettingsTab.vue'
import NotificationsSettingsTab from './tabs/NotificationsSettingsTab.vue'
import ProceduresCategorySettingsTab from './tabs/ProceduresCategorySettingsTab.vue'
import ApiKeysSettingsTab from './tabs/ApiKeysSettingsTab.vue'
import AnamnesisSettingsTab from './tabs/AnamnesisSettingsTab.vue'
import DensityPopoverButton from '@components/ui/density/DensityPopoverButton.vue'
import { useUrlParams } from '@composables/useUrlParams'

import { useSettingsPage } from '@/modules/ui/composables/useSettingsPage'

const {
  businessesPage,
  businessUnitsPage,
  context: {
    t,
    layoutDensity,
    footerInfos,
  }
} = useSettingsPage()

const tabs = [
  { label: t('settings.tabs.general'),            value: 'geral',         icon: 'Settings'      },
  { label: t('settings.tabs.company'),            value: 'empresa',       icon: 'Building'      },
  { label: t('settings.tabs.notifications'),      value: 'notificacoes',  icon: 'Bell'          },
  { label: t('settings.tabs.proceduresCategory'), value: 'procedimentos', icon: 'Scissors'      },
  { label: t('settings.tabs.apiKeys'),            value: 'api',           icon: 'KeyRound'      },
  { label: t('settings.tabs.anamnesis'),          value: 'anamnesis',     icon: 'ClipboardList' }
]
const validTabs = tabs.map(x => x.value)

// Usar useUrlParams para gerenciar o parâmetro 'tab' na URL
const tab = useUrlParams('tab', 'geral'); // 'geral' é o valor padrão

// A lógica de validação da aba ainda é necessária para garantir que o valor da URL seja válido
watch(tab, (key) => {
  if (!validTabs.includes(String(key))) {
    tab.value = 'geral'; // Redefine para 'geral' se o valor da URL for inválido
  }
});

const debugBusinessUnitOptions = computed(() => {
  console.log('Type of businessUnitsPage.businessUnitOptions:', typeof businessUnitsPage.businessUnitOptions);
  console.log('Value of businessUnitsPage.businessUnitOptions:', businessUnitsPage.businessUnitOptions);
  return businessUnitsPage.businessUnitOptions;
});

const currentTab          = computed(() => tabs.find(x => x.value === tab.value) || tabs[0])
const showSaveButton      = computed(() => tab.value !== 'procedimentos' && tab.value !== 'api')
const generalTabRef       = ref()
const companyTabRef       = ref()
const notificationsTabRef = ref()
const saving              = ref(false)

async function onSave(){
  if (saving.value) return
  saving.value = true
  try {
    if (tab.value === 'geral') {
      if (typeof generalTabRef.value?.saveAll === 'function') {
        await generalTabRef.value.saveAll()
      } else {
        const payload = typeof generalTabRef.value?.getSavePayload === 'function' ? (generalTabRef.value.getSavePayload() || {}) : {}
        localStorage.setItem('settings:gradients', JSON.stringify(payload))
      }
    } else if (tab.value === 'empresa') {
      if (typeof companyTabRef.value?.saveAll === 'function') {
        await companyTabRef.value.saveAll()
      }
    } else if (tab.value === 'notificacoes') {
      if (typeof notificationsTabRef.value?.saveAll === 'function') {
        await notificationsTabRef.value.saveAll()
      }
    }
    notifyI18n.successT('components.notifications.saved','components.notifications.savedDesc')
  } catch (err) {
    try {
      const msg = (err?.response?.data?.message) || (err?.message) || ''
      if (msg) {
        notifyI18n.errorRaw(String(msg))
      } else {
        notifyI18n.errorT('components.notifications.serverError','components.notifications.tryLater')
      }
    } catch {
      notifyI18n.errorT('components.notifications.serverError','components.notifications.tryLater')
    }
  } finally {
    saving.value = false
  }
}
</script>
<style scoped>
.settings-header-select :deep(.ant-select-selector) {
  padding-left: 28px !important;
  height: 32px !important;
}
.settings-header-select :deep(.ant-select-item-option-content) {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>

<style scoped>
:deep(.ant-tabs-tab-active) {
  background: rgba(255,255,255,0.1) !important;

  border-top-width: 1px !important;
  border-top-color: #CCC !important;

  border-left-width: 2px !important;
  border-left-color: #CCC !important;

  border-right-width: 2px !important;
  border-right-color: #CCC !important;

  margin-left: 5px !important;
  margin-right: 5px !important;
}
</style>
