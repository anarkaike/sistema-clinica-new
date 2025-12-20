<template>
 <div class="text-xs/4 flex justify-between items-center pr-2" v-bind="$attrs">
    <div :key="localForm.name" class="relative top-[3px] md:top-0">
      <template v-if="localForm.name">
        Cadastrado Novo Procedimento "<b>{{ localForm.name }}</b>"
      </template>
      <template v-else>
        Novo Procedimento
      </template>
      <span class="text-[10px] relative -top-[0.5px]" :class="`${localForm.is_active ? '!text-green-500' : '!text-red-500'}`">
        <span class=" relative top-[0.3px] ml-1 relative">
          <CheckCircleOutlined v-if="localForm.is_active" class="!text-green-500 w-[10px] h-[10px]" />
          <PauseCircleOutlined v-else class="!text-red-500 w-[10px] h-[10px]" />
        </span>
        {{ localForm.is_active ? 'Ativo' : 'Inativo' }}
      </span>
    </div>

    <a-tag class="!text-[10px] !hidden md:!block">
        <SketchOutlined class="relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
        Massagens e Depilação 
    </a-tag>

    <div class="flex gap-3 !hidden md:!block">
      <div class="-mb-1 -mt-[5px] -mr-[10px]">

        <a-tooltip title="Valor do procedimento">
          <a-tag class="!text-[10px]">
            <DollarCircleOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
            <span class="font-normal">Preço: </span>
            <span :class="localForm.price !== localForm.price_promotional ? 'line-through mx-1' : ''">
              R$ <b>{{ localForm.price }}</b>
            </span>
            <span v-if="localForm.price !== localForm.price_promotional">
            R$ <b>{{ localForm.price_promotional }}</b>
            </span>
          </a-tag>
        </a-tooltip>

        <a-tooltip title="Duração do Procedimento">
          <a-tag class="!text-[10px]">
              <FieldTimeOutlined class=" relative scale-150 !-ml-[2px] -my-[5px] mr-1 !text-slate-500" />
              {{ formatDuration(localForm.duration_minutes) }}
          </a-tag>
        </a-tooltip>

        <a-tooltip title="Quantidades de Sessões Recomendadas/Previstas para o Tratamento">
          <a-tag class="!text-[10px]" v-if="localForm.max_sessions || localForm.min_sessions">
              <template v-if="!localForm.min_sessions && localForm.max_sessions && localForm.max_sessions > 1">Até umas {{ localForm.max_sessions }} sessões</template>
              <template v-else-if="localForm.min_sessions && !localForm.max_sessions">Pelo menos {{ localForm.min_sessions }} sessões</template>
              <template v-else-if="localForm.min_sessions != localForm.max_sessions && localForm.min_sessions > 1">{{ localForm.min_sessions }} à {{ localForm.max_sessions }} sessões</template>
              <template v-else-if="localForm.max_sessions > 1">{{ localForm.max_sessions }} sessões</template>
              <template v-else>{{ localForm.max_sessions }} sessão</template>
          </a-tag>
        </a-tooltip>

        <a-tooltip title="Procedimento adicional para pacotes de tratamento">
          <a-tag class="!text-[10px]">
            <MenuOutlined class="relative scale-120 !-ml-[0px] !-mr-[1px] -my-[5px] mr-1 !text-slate-500" />
          </a-tag>
        </a-tooltip>

      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { Service } from '../../domain/model'
import { formatDuration } from '@/common/utils/durationFormatter'
import { MenuOutlined, SketchOutlined, DollarCircleOutlined, FieldTimeOutlined, PauseCircleOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'

const props = defineProps<{
  modelValue: Service
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => {
    console.log('ServiceMainLine - localForm.is_active:', props.modelValue.is_active)
    console.log('ServiceMainLine - Component to render:', props.modelValue.is_active ? 'CheckCircleOutlined' : 'PauseCircleOutlined')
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

const displayIsPackageOnly = computed({
  get: () => (localForm.value.is_package_only ? 'true' : 'false'),
  set: (value) => {
    localForm.value.is_package_only = value === 'true'
  },
})
</script>
