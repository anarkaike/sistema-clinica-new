<template>
  <AppShell>
    <div class="space-y-6">
      <PageHeader title="Catálogo de Componentes Globais" subtitle="Amostra dos elementos visuais reutilizáveis do sistema" />
      <a-tabs tabPosition="left" v-model:activeKey="activeTab">
        <a-tab-pane key="buttons" tab="Botões">
          <ButtonsTab />
        </a-tab-pane>
        <a-tab-pane key="modais" tab="Modais">
          <ModalsTab />
        </a-tab-pane>
        <a-tab-pane key="formulario" tab="Formulário">
          <FormTab />
        </a-tab-pane>
        <a-tab-pane key="avatar" tab="Avatar">
          <AvatarTab />
        </a-tab-pane>
        <a-tab-pane key="abas" tab="Abas">
          <TabsTab />
        </a-tab-pane>
        <a-tab-pane key="tagsbadges" tab="Tags & Badges">
          <TagsBadgesTab />
        </a-tab-pane>
        <a-tab-pane key="notificacoes" tab="Notificações">
          <NotificationsTab />
        </a-tab-pane>
        <a-tab-pane key="collapse" tab="Collapse">
          <CollapseTab />
        </a-tab-pane>
        <a-tab-pane key="estatisticas" tab="Estatisticas">
          <CardsTab />
        </a-tab-pane>
        <a-tab-pane key="graficos" tab="Gráficos">
          <GraficosTab />
        </a-tab-pane>
        <a-tab-pane key="icons" tab="Ícones">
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
