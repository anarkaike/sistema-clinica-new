<template>
  <a-popover
    trigger="click"
    placement="bottomRight"
    overlay-class-name="density-popover"
  >
    <template #content>
      <div class="density-popover__content">
        <div class="density-popover__header">
          <Icon name="LayoutGrid" class="w-4 h-4 text-violet-600" />
          <span class="density-popover__title">{{ t('common.density.title') }}</span>
        </div>
        <div class="density-popover__options">
          <button
            v-for="option in densityOptions"
            :key="option.value"
            class="density-popover__option"
            :class="{ 'density-popover__option--active': isActive(option.value) }"
            @click="handleSelect(option.value)"
          >
            <Icon :name="option.icon" class="density-popover__option-icon" />
            <div class="density-popover__option-text">
              <span class="density-popover__option-label">{{ t(option.labelKey) }}</span>
              <span class="density-popover__option-desc">{{ t(option.descriptionKey) }}</span>
            </div>
            <Icon
              v-if="isActive(option.value)"
              name="Check"
              class="density-popover__option-check"
            />
          </button>
        </div>
      </div>
    </template>
    <GlobalButton
      size="sm"
      color="neutral"
      appearance="soft"
      :icon="currentIcon"
      :label="currentLabel"
    />
  </a-popover>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@components/ui/Icon.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import { densityOptions, type DensitySetting } from '@stores/density'
import { useDensityContext } from '@composables/layoutDensity'

const { t } = useI18n()
const controller = useDensityContext()

const currentOption = computed(() => {
  return densityOptions.find(opt => opt.value === controller?.setting.value) || densityOptions[0]
})

const currentIcon = computed(() => currentOption.value.icon)
const currentLabel = computed(() => t(currentOption.value.labelKey))

const isActive = (value: DensitySetting) => {
  return controller?.setting.value === value
}

const handleSelect = (value: DensitySetting) => {
  if (controller) {
    controller.set(value)
  }
}
</script>

<style>
.density-popover .ant-popover-inner {
  padding: 0;
  border-radius: 0.75rem;
  box-shadow: 0 15px 35px rgba(15, 23, 42, 0.2);
  border: 1px solid rgba(226, 232, 240, 1);
}

.density-popover .ant-popover-inner-content {
  padding: 0;
}

@media (prefers-color-scheme: dark) {
  .density-popover .ant-popover-inner {
    border-color: #1f2937;
  }
}
</style>

<style scoped>
.density-popover__content {
  width: 18rem;
}

.density-popover__header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid rgba(226, 232, 240, 1);
}

.density-popover__title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #111827;
}

.density-popover__options {
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.density-popover__option {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: 0.5rem;
  text-align: left;
  transition: all 0.15s ease;
}

.density-popover__option:hover {
  background: #f5f3ff;
}

.density-popover__option:focus {
  outline: 2px solid #8b5cf6;
  outline-offset: 2px;
}

.density-popover__option--active {
  background: #ede9fe;
}

.density-popover__option-icon {
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.125rem;
  color: #4b5563;
  transition: color 0.15s ease;
}

.density-popover__option--active .density-popover__option-icon {
  color: #7c3aed;
}

.density-popover__option-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.density-popover__option-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #111827;
}

.density-popover__option-desc {
  font-size: 0.75rem;
  color: #6b7280;
}

.density-popover__option-check {
  width: 1rem;
  height: 1rem;
  margin-top: 0.125rem;
  color: #7c3aed;
}

@media (prefers-color-scheme: dark) {
  .density-popover__header {
    border-color: #1f2937;
  }

  .density-popover__title {
    color: #f1f5f9;
  }

  .density-popover__option {
    color: #cbd5f5;
  }

  .density-popover__option:hover {
    background: rgba(30, 27, 75, 0.5);
  }

  .density-popover__option--active {
    background: rgba(76, 29, 149, 0.5);
  }

  .density-popover__option-label {
    color: #f1f5f9;
  }

  .density-popover__option-desc {
    color: #94a3b8;
  }

  .density-popover__option-icon,
  .density-popover__option-check {
    color: #c4b5fd;
  }
}
</style>
