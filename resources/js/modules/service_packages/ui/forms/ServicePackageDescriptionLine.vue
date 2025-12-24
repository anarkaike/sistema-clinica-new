<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div>
      <span class="font-semibold">{{ t('servicePackages.fields.description') }}</span>
      <span v-if="localForm.description" class="text-neutral-500 ml-2">
        {{ localForm.description.length > 50 ? localForm.description.substring(0, 50) + '...' : localForm.description }}
      </span>
      <span v-else class="text-neutral-400 ml-2 italic">
        {{ t('servicePackages.noDescription') }}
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
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>

