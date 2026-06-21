<template>
  <div class="text-xs/4 mt-[3px] flex justify-between items-center pr-2" v-bind="$attrs">
    <div class="flex-auto">Recomendações Pré e Pós Sessão</div>
    <div class="flex-auto flex justify-end -mb-[5px] -mt-[5px] -mr-[10px]">
      <a-tag tooltip="aaa" class="!text-green-600 !text-[10px] font-normal" v-if="localForm.pre_service_recommendations!==''">
        <CheckOutlined class="mr-1" />
        {{$t('Commons.text.recomendacoes_pre_sessao')}}
      </a-tag>
      <a-tag class="!text-[10px] !text-green -600 font-normal" v-if="localForm.pos_service_recommendations!==''">
        <CheckOutlined class="mr-1" />
        {{$t('Commons.text.recomendacoes_pos_sessao')}}
      </a-tag>
      <a-tag 
        class="!text-[10px] !text-orange-800 font-normal !hidden md:!block" 
        v-if="localForm.pre_service_recommendations==='' || localForm.pos_service_recommendations===''"
      >
        <ExclamationCircleOutlined class="!text-orange-500 -top-[0.5px] relative mr-1" />
        <template v-if="localForm.pre_service_recommendations?.trim()==='' && localForm.pos_service_recommendations?.trim()===''">{{$t('Modules.Services.Ui.Forms.ServiceRecommendationsLine.text.sem_recomendacoes_pre_pos')}}</template>
        <template v-else-if="localForm.pre_service_recommendations?.trim()===''">{{$t('Modules.Services.Ui.Forms.ServiceRecommendationsLine.text.sem_recomendacoes_pre_sessao')}}</template>
        <template v-else>{{$t('Modules.Services.Ui.Forms.ServiceRecommendationsLine.text.sem_recomendacoes_pos_sessao')}}</template>
      </a-tag>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Service } from '@modules/services/domain/model'
import { ExclamationCircleOutlined, CheckOutlined } from '@ant-design/icons-vue'

const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>
