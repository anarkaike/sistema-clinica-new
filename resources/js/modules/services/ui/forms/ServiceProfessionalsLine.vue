<template>
  <div class="text-xs/4 mt-[3px] flex justify-between items-center pr-2" v-bind="$attrs">
    <div class="flex-auto">{{$t('Commons.text.profissionais')}}</div>
    <div class="flex-auto flex justify-end text-right -mb-[5px] -mt-[5px] mr-[10px] !hidden md:!block">
       {{ localForm.professionals?.map(p => p.name).join(', ') || $t('Commons.text.no_professionals') }}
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
