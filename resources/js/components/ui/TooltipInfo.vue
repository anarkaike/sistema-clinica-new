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
    <component
      :is="block ? 'div' : 'span'"
      :class="[block ? 'w-full block' : 'inline-flex', wrapperClass]"
    >
      <slot />
    </component>
  </a-tooltip>
  </template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  placement: { type: String, default: 'top' },
  mouseEnterDelay: { type: Number, default: 0.25 },
  overlayClass: { type: String, default: '' },
  block: { type: Boolean, default: false },
  wrapperClass: { type: String, default: '' }
})

const computedOverlayClass = computed(() =>
  ['profile-tooltip', props.overlayClass].filter(Boolean).join(' ').trim()
)
</script>

<style>
.profile-tooltip .ant-tooltip-inner {
  background-color: rgba(17, 24, 39, 0.95);
  color: #fff;
  border-radius: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 15px 35px rgba(15, 23, 42, 0.35);
  padding: 0.75rem 1rem;
}

.profile-tooltip__content {
  text-align: center;
  line-height: 1.2;
}

.profile-tooltip__title {
  font-weight: 600;
  font-size: 0.75rem;
  color: #fff;
  letter-spacing: 0.08em;
}

.profile-tooltip__description {
  font-size: 0.6875rem;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 0.25rem;
}
</style>
