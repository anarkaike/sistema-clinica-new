<template>
  <div class="md:flex !space-y-5 md:!space-y-0 gap-5" v-bind="$attrs">
    <FormField 
      class="flex-1" id="pre_sale_recommendations" :label="t('sales.fields.preSaleRecommendations')" 
      type="textarea" v-model:value="(localForm.pre_sale_recommendations ?? undefined)" :rows="4"
    />
    <FormField 
      class="flex-1" id="pos_sale_recommendations" :label="t('sales.fields.postSaleRecommendations')" 
      type="textarea" v-model:value="(localForm.pos_sale_recommendations ?? undefined)" :rows="4"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Sale } from '@modules/sales/domain/model'
import FormField from '@/components/forms/FieldInput.vue'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Sale
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>