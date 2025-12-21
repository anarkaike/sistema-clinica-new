<template>
  <AppShell
    title-icon="LayoutDashboard"
    :title="t('settings.title')"
    class="card-container"
    :subtitle="t('settings.subtitle')"
    :useGridLayout="true"
    :layoutDensity="mobileView"
    :footerInfos="[
      { label: t('common.footerStats.appointmentTotal', { count: 200 }), value: 'appointment_total', props: { class: '!text-blue-500 !bg-blue-80' } },
      { label: t('common.footerStats.confirmedTotal', { count: 150 }), value: 'appointment_confirmed', props: { class: '!text-green-500 !bg-green-50' } },
      { label: t('common.footerStats.noShowTotal', { count: 45 }), value: 'appointment_no-show', props: { class: '!text-amber-500 !bg-amber-50' } },
      { label: t('common.footerStats.canceledTotal', { count: 5 }), value: 'appointment_canceled', props: { class: '!text-orange-500 !bg-orange-50' } }
    ]"
    >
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
        <a-select
          v-if="showBusinessUnitSelector"
          v-model:value="selectedBusinessUnitId"
          :options="businessUnitOptions"
          style="min-width: 220px"
          :placeholder="t('common.select')"
        />
        <CreateUpdateButton v-if="showSaveButton" :loading="saving" :disabled="saving" @click="onSave" />
      </div>
    </template>
    <template #body-content>
      <div class="col-span-12 !w-full">
        <div class="w-full mb-2">
          <div class="flex flex-wrap items-center justify-between gap-5 px-3 pb-2">
            <div class="inline-flex flex items-center gap-5">
              <Icon name="User" class="w-4 h-4 text-neutral-600" />
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-400">ID</span>
                <span class="text-xs text-neutral-900">{{ auth.user?.id || '-' }}</span>
              </span>
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-400 font-bold">{{ t('entities.user.name.label') }}:</span>
                <span class="text-xs text-neutral-900 font-bold">{{ auth.user?.name || '-' }}</span>
              </span>
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-500">{{ t('entities.user.email.label') }}:</span>
                <span class="text-xs text-neutral-900">{{ auth.user?.email || '-' }}</span>
              </span>
            </div>
            <div class="inline-flex items-center gap-5">
              <Icon name="Building" class="w-4 h-4 text-neutral-600" />
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-400">ID</span>
                <span class="text-xs text-neutral-900">{{ businessId }}</span>
              </span>
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-500">{{ t('entities.business.name.label') }}:</span>
                <span class="text-xs text-neutral-900 font-bold">{{ (business?.value?.name || auth.business?.name) || '-' }}</span>
              </span>
            </div>
            <div class="inline-flex items-center gap-5">
              <Icon name="Store" class="w-4 h-4 text-neutral-600" />
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-400">ID</span>
                <span class="text-xs text-neutral-900">{{ selectedBusinessUnitId || (auth.businessUnit?.business_unit_id || '-') }}</span>
              </span>
              <span class="flex flex-col md:flex-row gap-x-1">
                <span class="text-xs text-neutral-500">{{ t('business_units.title') }}:</span>
                <span class="text-xs text-neutral-900 font-bold">{{ selectedBusinessUnit?.name || '-' }}</span>
              </span>
              <span class="flex flex-col md:flex-row gap-x-1">
                <DollarOutlined class="w-4 h-4 !text-neutral-500 -mt-[0.5px]" />
                <span class="text-xs text-neutral-500">{{$t('Commons.text.plano_ativo')}}</span>
                <span class="text-xs text-neutral-900 font-bold">{{$t('NewPages.Settings.SettingsPage.text.periodo_de_teste')}}</span>
              </span>
            </div>
          </div>
        </div>
        <div class="hidden md:block w-full !pb-0 !mb-0 !text-center">
          <a-tabs  type="card" v-model:activeKey="tab" size="large" class="w-[calc(100%-20px)] text-center !mx-[10px]">
            <a-tab-pane v-for="t in tabs" :key="t.value" :tab="t.label" />
          </a-tabs>
        </div>
        <GeneralSettingsTab
          v-if="tab==='geral'"
          :business="businessWithId"
          :businessId="businessId"
          :businessUnit="selectedBusinessUnit"
          :loading="generalLoading"
          :saving="saving"
          @save="onSave"
          ref="generalTabRef"
        />

        <div v-else-if="tab==='empresa'" class="space-y-6">
          <CompanySettingsTab
            :businessUnit="selectedBusinessUnit"
            :saving="saving"
            @save="onSave"
            ref="companyTabRef"
          />
        </div>

        <div v-else-if="tab==='notificacoes'" class="space-y-6">
          <NotificationsSettingsTab :businessUnit="selectedBusinessUnit" ref="notificationsTabRef" />
        </div>

        <div v-else-if="tab==='procedimentos'" class="space-y-6">
          <ProceduresCategorySettingsTab :businessUnit="selectedBusinessUnit" />
        </div>

        <div v-else-if="tab==='api'" class="space-y-6">
          <ApiKeysSettingsTab :businessUnit="selectedBusinessUnit" />
        </div>

        <div v-else-if="tab==='anamnesis'" class="space-y-6">
          <AnamnesisSettingsTab :businessUnit="selectedBusinessUnit" />
        </div>
      </div>
    </template>
    <template #footer-content></template>
  </AppShell>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import AppShell from '@components/layout/AppShell.vue'
import Icon from '@components/ui/Icon.vue'
import { useI18n } from 'vue-i18n'
import CreateUpdateButton from '@/components/ui/buttons/CreateUpdateButton.vue'
import * as notifyI18n from '@components/ui/notify-i18n'
import GeneralSettingsTab from './tabs/GeneralSettingsTab.vue'
import CompanySettingsTab from './tabs/CompanySettingsTab.vue'
import NotificationsSettingsTab from './tabs/NotificationsSettingsTab.vue'
import ProceduresCategorySettingsTab from './tabs/ProceduresCategorySettingsTab.vue'
import ApiKeysSettingsTab from './tabs/ApiKeysSettingsTab.vue'
import AnamnesisSettingsTab from './tabs/AnamnesisSettingsTab.vue'
import { useAuthStore } from '@/stores/auth'
import { pinia } from '@/stores'
import { useQuery } from '@tanstack/vue-query'
import { getJSON } from '@/services/http'
import { currentBusiness, currentBusinessUnit } from '@/modules/auth/domain/model'
import { autoModules } from '@/modules/auto/entities'
import { storeToRefs } from 'pinia'
import { DollarOutlined } from '@ant-design/icons-vue'
import { useLayoutDensity } from '@/composables/layoutDensity'

const { t } = useI18n()
const { density: mobileView } = useLayoutDensity('ui:settingsLayoutDensity', 'normal')

const tabs = [
  { label: t('settings.tabs.general'), value: 'geral', icon: 'Settings' },
  { label: t('settings.tabs.company'), value: 'empresa', icon: 'Building' },
  { label: t('settings.tabs.notifications'), value: 'notificacoes', icon: 'Bell' },
  { label: t('settings.tabs.proceduresCategory'), value: 'procedimentos', icon: 'Scissors' },
  { label: t('settings.tabs.apiKeys'), value: 'api', icon: 'KeyRound' },
  { label: t('settings.tabs.anamnesis'), value: 'anamnesis', icon: 'ClipboardList' }
]
const tab = ref('geral')
const validTabs = tabs.map(x => x.value)
function updateUrlTab(next) {
  try {
    const url = new URL(window.location.href)
    url.searchParams.set('tab', String(next))
    window.history.replaceState({}, '', url.toString())
  } catch {}
}
onMounted(() => {
  try {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = params.get('tab')
    if (fromUrl && validTabs.includes(fromUrl)) {
      tab.value = fromUrl
    } else {
      updateUrlTab(tab.value)
    }
  } catch {
    updateUrlTab(tab.value)
  }
})
watch(tab, (key) => {
  if (!validTabs.includes(String(key))) return
  updateUrlTab(String(key))
})
const currentTab = computed(() => tabs.find(x => x.value === tab.value) || tabs[0])
const days = ['segunda','terça','quarta','quinta','sexta','sabado','domingo']
const auth = useAuthStore(pinia)
const businessId = computed(() => currentBusiness()?.business_id || auth.business?.business_id || 0)
const initialBusinessUnitId = computed(() => currentBusinessUnit()?.business_unit_id || auth.businessUnit?.business_unit_id || 0)
const businessesCatalog = autoModules.businesses.useCatalog(pinia)
const { records: bizRecords } = storeToRefs(businessesCatalog)
onMounted(async () => {
  try { await businessesCatalog.hydrate() } catch {}
})
const buParams = ref({ page: 1, per_page: 50, search: '' })
const buQuery = useQuery({
  queryKey: ['business_units', businessId, buParams],
  queryFn: async () => {
    const res = await getJSON('/v1/business-units', { params: { business_id: businessId.value, page: buParams.value.page, limit: buParams.value.per_page, search: buParams.value.search, include: 'businessUnitHours' } })
    const rows = (res?.data || res || []).map((u) => ({ id: u?.id ?? u?.business_unit_id, ...u }))
    const meta = res?.meta || {}
    return { rows, meta }
  },
  enabled: computed(() => !!businessId.value)
})
const businessUnits = computed(() => buQuery?.data?.value?.rows || [])
const selectedBusinessUnitId = ref(initialBusinessUnitId.value)
const selectedBusinessUnit = computed(() => businessUnits.value.find((u) => Number(u.id ?? u.business_unit_id) === Number(selectedBusinessUnitId.value)) || auth.businessUnit || null)
const businessQuery = useQuery({
  queryKey: ['business', businessId],
  queryFn: async () => {
    const res = await getJSON(`/v1/businesses/${businessId.value}`)
    const entity = res?.data ?? res
    try {
      const id = Number(entity?.id ?? entity?.business_id ?? businessId.value)
      if (id) businessesCatalog.upsert({ id, ...(entity || {}) })
    } catch {}
    return entity
  },
  enabled: computed(() => !!businessId.value)
})
const generalLoading = computed(() => {
  const loading = !!(businessQuery.isLoading?.value || businessQuery.isFetching?.value)
  return loading && !businessWithId.value
})
const business = computed(() => {
  const fromStore = bizRecords.value?.get(Number(businessId.value)) || null
  return fromStore || businessQuery?.data?.value || auth.business || null
})
const businessWithId = computed(() => {
  const b = business.value || null
  if (!b) return null
  const id = (b.id ?? b.business_id)
  return id != null ? { ...b, id } : b
})
const showBusinessUnitSelector = computed(() => (businessUnits.value?.length || 0) > 1)
const businessUnitOptions = computed(() => (businessUnits.value || []).map((u) => ({ label: u.name || `#${u.id ?? u.business_unit_id}`, value: Number(u.id ?? u.business_unit_id) })))
const showSaveButton = computed(() => tab.value !== 'procedimentos' && tab.value !== 'api')
const generalTabRef = ref()
const companyTabRef = ref()
const notificationsTabRef = ref()
const saving = ref(false)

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
