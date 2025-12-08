<template>
  <AppShell>
    <div class="space-y-6">
      <PageHeader title="Catálogo de Componentes Globais" subtitle="Amostra dos elementos visuais reutilizáveis do sistema" />
      <a-tabs tabPosition="left" v-model:activeKey="activeTab">
        <a-tab-pane key="buttons" tab="Botões">
          <ButtonsTab />
        </a-tab-pane>
        <a-tab-pane key="estatisticas" tab="Estatisticas">
          <EstatisticasTab />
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
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import ButtonsTab from './ButtonsTab.vue'
import GraficosTab from './GraficosTab.vue'
import EstatisticasTab from './EstatisticasTab.vue'
import IconsTab from './IconsTab.vue'
import { ref, onMounted, watch } from 'vue'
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
