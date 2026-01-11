<template>
  <div class="density-segmented">
    <button
      v-for="option in densityOptions"
      :key="option.value"
      class="density-segmented__button"
      :class="{ 'density-segmented__button--active': isActive(option.value) }"
      @click="handleSelect(option.value)"
    >
      <Icon :name="option.icon" class="density-segmented__icon" />
      <span class="density-segmented__label">{{ t(option.labelKey) }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@components/ui/Icon.vue'
import { densityOptions, type DensitySetting } from '@stores/density'
import { useDensityContext } from '@composables/layoutDensity'

const { t } = useI18n()
const controller = useDensityContext()

const isActive = (value: DensitySetting) => {
  return controller?.setting.value === value
}

const handleSelect = (value: DensitySetting) => {
  if (controller) {
    controller.set(value)
  }
}
</script>

<style scoped>
.density-segmented {
  display: inline-flex;
  border: none;
  border-radius: 999px;
  background: transparent;
  box-shadow: none;
  overflow: hidden;
}

.density-segmented__button {
  flex: 1 1 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 110px;
  padding: 0.5rem 1rem;
  border: none;
  background-color: transparent;
  font-size: 0.85rem;
  font-weight: 600;
  color: #475467;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
  border-radius: 0;
}

.density-segmented__button:first-child {
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

.density-segmented__button:last-child {
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.density-segmented__button:not(.density-segmented__button--active) {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  color: #6b7280;
}

.density-segmented__button + .density-segmented__button {
  border-left: 1px solid #e5e7eb;
}

.density-segmented__button:focus-visible {
  outline: 2px solid rgba(124, 58, 237, 0.35);
  outline-offset: 2px;
}

.density-segmented__button--active {
  background-color: #7c3aed;
  color: #ffffff;
  border: 1px solid #7c3aed;
}

.density-segmented__icon {
  width: 1rem;
  height: 1rem;
}

.density-segmented__label {
  white-space: nowrap;
}

@media (prefers-color-scheme: dark) {
  .density-segmented {
    border: none;
    background: transparent;
    box-shadow: none;
  }

  .density-segmented__button {
    color: #cbd5f5;
  }

  .density-segmented__button + .density-segmented__button {
    border-left: 1px solid #e5e7eb;
  }

  .density-segmented__button:not(.density-segmented__button--active) {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    color: #6b7280;
  }

  .density-segmented__button--active {
    background-color: #7c3aed;
    color: #ffffff;
    border: 1px solid #7c3aed;
  }
}
</style>
