<template>
  <AppShell
    title-icon="LayoutDashboard"
    :title="t('users.title')"
    :subtitle="t('users.subtitle')"
    :title-page="t('users.titlePage')"
    :subtitle-page="t('users.subtitlePage')"
    class="card-container"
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
      <CreateUpdateButton :label="t('users.newUser')" icon="Plus" @click="onCreateUser" />
    </template>
    <template #body-content>
      
    </template>
    <template #footer-content>

    </template>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { useLayoutDensity } from '@/composables/layoutDensity'

const { t } = useI18n()
const { density: mobileView, toggle } = useLayoutDensity('ui:dashboardLayoutDensity', 'normal')
const onCreateUser = () => { router.visit('/users/create') }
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
