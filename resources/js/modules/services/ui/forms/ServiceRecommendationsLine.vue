<template>
  <div class="text-xs/4 mt-[3px] flex justify-between items-center pr-2" v-bind="$attrs">
    <div class="flex-auto">Recomendações Pré e Pós Sessão</div>
    <div class="flex-auto flex justify-end -mb-[5px] -mt-[5px] -mr-[10px]">
      <a-tag tooltip="aaa" class="!text-[10px] font-normal" v-if="localForm.pre_service_recommendations!==''">
        <CheckOutlined color="green" />
        Recomendações Pré-Sessão
      </a-tag>
      <a-tag class="!text-[10px] font-normal" v-if="localForm.pos_service_recommendations!==''">
        <CheckOutlined color="green" />
        Recomendações Pós-Sessão
      </a-tag>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Service } from '../../domain/model'

const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>
