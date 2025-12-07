<template>
  <Card :title="title">
    <apexchart type="bar" :height="height" :options="computedOptions" :series="series" />
  </Card>
</template>

<script setup>
import Card from '../ui/Card.vue'
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  series: { type: Array, required: true },
  options: { type: Object, default: () => ({}) },
  height: { type: [Number, String], default: 240 }
})

const base = {
  chart: { toolbar: { show: false } }
}

const computedOptions = computed(() => ({ ...base, ...props.options }))
</script>

