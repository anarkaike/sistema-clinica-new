<template>
  <div class="text-xs/4 mt-[3px] flex justify-between items-center pr-2" v-bind="$attrs">
    <div class="flex-auto">{{$t('Commons.text.profissionais')}}</div>
    <div class="flex-auto flex justify-end text-right -mb-[5px] -mt-[5px] mr-[10px] !hidden md:!block">
      <template v-if="localForm.professionals && localForm.professionals.length > 0">
        {{ localForm.professionals.length }} {{$t('Commons.text.profissionais_associados')}}
      </template>
      <template v-else>
        {{$t('Commons.text.nenhum_profissional_associado')}}
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Sale } from '@modules/sales/domain/model'

const props = defineProps<{
  modelValue: Sale
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

</script>