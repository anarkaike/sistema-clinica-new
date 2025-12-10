<template>
  <div>
    <SessionHeader title="Testes de Componentes" />
    <a-tabs v-model:activeKey="screenForm.activeJson" class="w-full">
      <a-tab-pane key="full" tab="Completo">
        <div class="overflow-y-auto h-[calc(100vh-590px)]">
          <pre>{{ formattedFullJson }}</pre>
        </div>
      </a-tab-pane>
      <a-tab-pane key="partial" tab="Parcial">
        <div class="overflow-y-auto h-[calc(100vh-590px)]">
          <pre>{{ formattedThemeJson }}</pre>
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import SessionHeader from '@components/layout/SessionHeader.vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
  default: () => ({
    activeJson: 'partial',
    activeTheme: 'light'
  })
});

const props = defineProps({
  json: {
    type: Object,
    required: true
  },
});

const formatJson = (json) => {
  if (typeof json === 'string') {
    try {
      const parsed = JSON.parse(json);
      return JSON.stringify(parsed, null, 2);
    } catch (e) {
      return json; // if it's not a valid json string, show as is
    }
  }
  return JSON.stringify(json, null, 2);
}

const formattedFullJson = computed(() => formatJson(props.json));
const formattedThemeJson = computed(() => formatJson(props.json[screenForm.value.activeTheme]));
</script>

<style scoped>
pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
}
</style>
