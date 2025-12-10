<template>
  <AppShell>
    <div class="space-y-6">
      <PageHeader :title="t('components.catalog.title')" :subtitle="t('components.catalog.subtitle')" />
      <a-tabs tabPosition="left" v-model:activeKey="activeTab">
        <a-tab-pane key="buttons" :tab="t('components.catalog.tabs.buttons')">
          <ButtonsTab />
        </a-tab-pane>
        <a-tab-pane key="modais" :tab="t('components.catalog.tabs.modals')">
          <ModalsTab />
        </a-tab-pane>
        <a-tab-pane key="formulario" :tab="t('components.catalog.tabs.form')">
          <FormTab />
        </a-tab-pane>
        <a-tab-pane key="avatar" :tab="t('components.catalog.tabs.avatar')">
          <AvatarTab />
        </a-tab-pane>
        <a-tab-pane key="abas" :tab="t('components.catalog.tabs.tabs')">
          <TabsTab />
        </a-tab-pane>
        <a-tab-pane key="tagsbadges" :tab="t('components.catalog.tabs.tagsBadges')">
          <TagsBadgesTab />
        </a-tab-pane>
        <a-tab-pane key="notificacoes" :tab="t('components.catalog.tabs.notifications')">
          <NotificationsTab />
        </a-tab-pane>
        <a-tab-pane key="collapse" :tab="t('components.catalog.tabs.collapse')">
          <CollapseTab />
        </a-tab-pane>
        <a-tab-pane key="estatisticas" :tab="t('components.catalog.tabs.stats')">
          <CardsTab />
        </a-tab-pane>
        <a-tab-pane key="graficos" :tab="t('components.catalog.tabs.charts')">
          <GraficosTab />
        </a-tab-pane>
        <a-tab-pane key="icons" :tab="t('components.catalog.tabs.icons')">
          <IconsTab />
        </a-tab-pane>
      </a-tabs>
    </div>
  </AppShell>
</template>

<script setup>
  import { ref, onMounted, watch } from 'vue'
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'

import ButtonsTab from './ButtonsTab/ButtonsTab.vue'
import ModalsTab from './ModalsTab/ModalsTab.vue'
import FormTab from './FormTab/FormTab.vue'
import AvatarTab from './AvatarTab/AvatarTab.vue'
import TabsTab from './TabsTab/TabsTab.vue'
import TagsBadgesTab from './TagsBadgesTab/TagsBadgesTab.vue'
import NotificationsTab from './NotificationsTab/NotificationsTab.vue'
import CollapseTab from './CollapseTab/CollapseTab.vue'
import CardsTab from './CardsTab/CardsTab.vue'
import GraficosTab from './GraficosTab.vue'
import IconsTab from './IconsTab.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const activeTab = ref('buttons')
onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const t = params.get('tab')
  if (t) activeTab.value = t
})
watch(activeTab, (key) => {
  const url = new URL(window.location.href)
  url.searchParams.set('tab', key)
  window.history.replaceState({}, '', url.toString())
})
</script>
