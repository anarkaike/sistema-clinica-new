<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div>
      <span class="font-semibold">{{ t('servicePackages.items.title') }}</span>
      <span class="text-neutral-500 ml-2">
        {{ packageItemsCount }} {{ packageItemsCount === 1 ? t('servicePackages.items.item') : t('servicePackages.items.items') }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ServicePackage } from '@modules/service_packages/domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: ServicePackage
  itemsCount?: number
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const packageItemsCount = computed(() => props.itemsCount || 0)
</script>

