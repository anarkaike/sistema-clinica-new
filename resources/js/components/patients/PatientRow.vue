<template>
  <div class="flex items-start gap-3">
    <div class="h-10 w-10 rounded-full bg-violet-500 text-white flex items-center justify-center">{{ initials }}</div>
    <div class="flex-1">
      <div class="flex items-center gap-2">
        <div class="font-medium">{{ item.name }}</div>
        <Badge variant="neutral">{{ item.status }}</Badge>
      </div>
      <div class="text-sm text-neutral-600">
        <div>{{ item.email }}</div>
        <div>{{ item.phone }}</div>
      </div>
    </div>
    <div class="flex flex-col gap-2 items-end">
      <div class="text-sm font-medium">R$ {{ item.spent }}</div>
      <div class="flex items-center gap-2">
        <button class="text-sm">{{$t('Commons.button.editar')}}</button>
        <button class="text-sm">{{$t('Commons.button.ver')}}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Badge from '../ui/Badge.vue'
const props = defineProps({ item: Object })
const initials = computed(() => {
  const p = props.item?.name?.split(' ') || ['P','D']
  return (p[0][0] + (p[1]?.[0]||'')).toUpperCase()
})
</script>