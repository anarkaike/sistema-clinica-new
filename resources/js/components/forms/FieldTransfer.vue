<template>
  <a-transfer
    v-model:targetKeys="model"
    :data-source="dataSource"
    v-bind="compProps"
  />
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  value: { type: Array, default: () => [] },
  dataSource: { type: Array, default: () => [] },
  showSearch: { type: Boolean, default: true },
  titles: { type: Array, default: () => ['Disponíveis', 'Selecionados'] },
})
const emit = defineEmits(['update:value','change'])
const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const compProps = computed(() => ({ showSearch: props.showSearch, titles: props.titles, ...attrs }))
</script>
