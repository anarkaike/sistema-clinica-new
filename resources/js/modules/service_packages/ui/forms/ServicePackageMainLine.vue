<template>
  <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div :key="localForm.name" class="relative top-[3px] md:top-0">
      <template v-if="localForm.name">
        {{ t('servicePackages.registeredNewPackage', { name: localForm.name }) }}
      </template>
      <template v-else>
        {{ t('servicePackages.newPackage') }}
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
        <a-tooltip :title="t('servicePackages.tooltips.packageValue')">
          <a-tag class="!text-[10px]">
            <DollarCircleOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">{{ t('servicePackages.fields.totalPrice') }}: </span>
            <span>R$ <b>{{ localForm.total_price?.toFixed(2) || '0.00' }}</b></span>
          </a-tag>
        </a-tooltip>

        <a-tooltip :title="t('servicePackages.tooltips.discountAmount')">
          <a-tag class="!text-[10px]" v-if="localForm.discount_amount > 0">
            <PercentageOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">{{ t('servicePackages.fields.discount') }}: </span>
            <span>R$ <b>{{ localForm.discount_amount?.toFixed(2) || '0.00' }}</b></span>
          </a-tag>
        </a-tooltip>

        <a-tooltip :title="t('servicePackages.tooltips.itemsCount')">
          <a-tag class="!text-[10px]" v-if="localForm.items_count">
            <MenuOutlined class="relative scale-120 !-ml-[0px] !-mr-[1px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">{{ t('servicePackages.fields.items') }}: </span>
            <span><b>{{ localForm.items_count }}</b></span>
          </a-tag>
        </a-tooltip>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ServicePackage } from '../../domain/model'
import { MenuOutlined, DollarCircleOutlined, PercentageOutlined, PauseCircleOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'

const { t } = useI18n()

const props = defineProps<{
  modelValue: ServicePackage
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const displayStatus = computed({
  get: () => (localForm.value.is_active ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})
</script>

