<template>
  <div class="md:flex !space-y-5 md:!space-y-0 gap-5" v-bind="$attrs">
    <FormField 
      class="flex-1" id="pre_service_recommendations" :label="t('services.fields.preSessionRecommendations')" 
      type="textarea" v-model:value="(localForm.pre_service_recommendations ?? undefined)" :rows="4"
    />
    <FormField 
      class="flex-1" id="pos_service_recommendations" :label="t('services.fields.postSessionRecommendations')" 
      type="textarea" v-model:value="(localForm.pos_service_recommendations ?? undefined)" :rows="4"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Service } from '@modules/services/domain/model'
import FormField from '@/components/forms/FieldInput.vue'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>
