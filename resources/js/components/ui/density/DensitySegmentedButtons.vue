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
  @apply flex gap-2 flex-wrap;
}

.density-segmented__button {
  @apply flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-200 bg-white;
  @apply text-sm font-medium text-neutral-700 transition-all duration-200;
  @apply hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700;
  @apply focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2;
  @apply dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300;
  @apply dark:hover:border-violet-600 dark:hover:bg-violet-950 dark:hover:text-violet-300;
}

.density-segmented__button--active {
  @apply border-violet-500 bg-violet-100 text-violet-700 shadow-sm;
  @apply dark:border-violet-500 dark:bg-violet-950 dark:text-violet-300;
}

.density-segmented__icon {
  @apply w-4 h-4;
}

.density-segmented__label {
  @apply whitespace-nowrap;
}
</style>
