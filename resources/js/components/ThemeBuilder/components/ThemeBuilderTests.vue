<template>
  <div>
    <SessionHeader title="Testes de Componentes" />
    <a-tabs v-model:activeKey="screenForm.activeTestes">
      <a-tab-pane key="buttons" tab="Botões">
        <div class="h-[calc(100vh-700px)] overflow-y-auto">
          <Buttons v-model:screenForm="screenForm" v-model:configs="configs" />
        </div>
      </a-tab-pane>
      <a-tab-pane key="cards" tab="Cards">
        <div class="h-[calc(100vh-700px)] overflow-y-auto">
          <Cards v-model:screenForm="screenForm" v-model:configs="configs" />
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>
<script setup>
import Buttons from './ButtonsTab/Buttons.vue'
import Cards from './CardsTab/Cards.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
</script>
