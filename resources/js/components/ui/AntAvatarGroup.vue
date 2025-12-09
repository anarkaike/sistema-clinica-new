<template>
  <a-avatar-group :max-count="maxCount" :max-style="maxStyle" :size="size" :shape="shape" :max-popover-trigger="maxPopoverTrigger">
    <template v-if="items && items.length">
      <AntAvatar v-for="(it, idx) in items" :key="idx" :size="it.size || size" :shape="it.shape || shape" :src="it.src" :text="it.text" :gap="it.gap" />
    </template>
    <slot v-else />
  </a-avatar-group>
</template>

<script setup>
import AntAvatar from './AntAvatar.vue'
defineProps({
  items: { type: Array, default: () => [] },
  maxCount: { type: Number, default: undefined },
  maxStyle: { type: Object, default: undefined },
  size: { type: [String, Number], default: 'default' },
  shape: { type: String, default: 'circle' },
  maxPopoverTrigger: { type: String, default: 'hover' },
})
</script>
