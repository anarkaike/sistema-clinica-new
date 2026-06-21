<template>
 <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div :key="localForm.name ?? ''" class="relative top-[3px] md:top-0">
      <template v-if="localForm.name">
        {{ t('sales.registeredNewSale', { name: localForm.name }) }}
      </template>
      <template v-else>
        {{ t('sales.newSale') }}
      </template>
      <span class="text-[10px] relative -top-[0.5px]" :class="`${localForm.is_active ? '!text-green-500' : '!text-red-500'}`">
        <span class=" relative top-[0.3px] ml-1 relative">
          <CheckCircleOutlined v-if="localForm.is_active" class="!text-green-500 w-[10px] h-[10px]" />
          <PauseCircleOutlined v-else class="!text-red-500 w-[10px] h-[10px]" />
        </span>
        {{ localForm.is_active ? t('common.active') : t('common.inactive') }}
      </span>
    </div>

    <div class="flex gap-3 !hidden md:!block">
      <div class="-mb-1 -mt-[5px] -mr-[10px]">

        <a-tooltip :title="t('sales.tooltips.saleValue')">
          <a-tag class="!text-[10px]">
            <DollarCircleOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">{{ t('sales.fields.price') }}: </span>
            R$ <b>{{ localForm.price }}</b>
          </a-tag>
        </a-tooltip>

      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Sale } from '@modules/sales/domain/model'
import { DollarCircleOutlined, PauseCircleOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'
import { logger } from '@utils/logger'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Sale
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => {
    logger.log('SaleMainLine - localForm.is_active:', props.modelValue.is_active)
    logger.log('SaleMainLine - Component to render:', props.modelValue.is_active ? 'CheckCircleOutlined' : 'PauseCircleOutlined')
    return props.modelValue
  },
  set: (value) => emit('update:modelValue', value),
})

const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})
</script>
