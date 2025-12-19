<template>
  <div class="flex items-center gap-3">
    <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300">
      {{ initials }}
    </div>
    <div class="flex-1 flex">
      <div class="flex-1">
        <div class="font-bold">
          {{ title }}
        </div>
        <div v-if="subtitle" class="text-sm text-neutral-600">
          {{ subtitle }}
        </div>
      </div>
      <slot name="content" />
      <div>
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; initials?: string }>()
</script>
