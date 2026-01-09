<template>
  <a-tooltip
    :placement="placement"
    :mouse-enter-delay="mouseEnterDelay"
    :overlay-class-name="computedOverlayClass"
  >
    <template #title>
      <div class="profile-tooltip__content">
        <p class="profile-tooltip__title">{{ title }}</p>
        <p v-if="description" class="profile-tooltip__description">{{ description }}</p>
      </div>
    </template>
    <slot />
  </a-tooltip>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  placement: { type: String, default: 'top' },
  mouseEnterDelay: { type: Number, default: 0.25 },
  overlayClass: { type: String, default: '' }
})

const computedOverlayClass = computed(() =>
  ['profile-tooltip', props.overlayClass].filter(Boolean).join(' ').trim()
)
</script>

<style>
.profile-tooltip .ant-tooltip-inner {
  @apply bg-neutral-900/95 text-white rounded-xl shadow-2xl border border-white/10;
}
.profile-tooltip__content {
  @apply text-center leading-tight;
}
.profile-tooltip__title {
  @apply font-semibold text-xs text-white tracking-wide;
}
.profile-tooltip__description {
  @apply text-[11px] text-white/80 mt-1;
}
</style>
