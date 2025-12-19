<template>
  <a-form class="ctn-service-form space-y-3" :form="form">
    <a-collapse v-model:activeKey="activeFormTab" ghost force-render accordion>
      <a-collapse-panel :key="panelKey">
        <template #header>
          <div class="text-xs/4 mt-[3px] flex justify-between items-center pr-2" :class="activeClass('1')">
            <div :key="form.name">
              <template v-if="form.name">Cadastrado Novo Procedimento "<b>{{ form.name }}</b>"</template>
              <template v-else>Novo Procedimento</template>
              
              <span>
                <CheckCircleOutlined 
                  :class="`${form.status === 'active' ? '!text-green-500' : '!text-red-500'}`" 
                  class="ml-2 w-[10px] !mr-[4px] h-[10px] relative top-[0.5px]" 
                />
                <span 
                  class="text-[10px]" 
                  :class="`${form.status === 'active' ? '!text-green-500' : '!text-red-500'}`"
                >
                  {{ form.status === 'active' ? 'Ativo' : 'Inativo' }}
                </span>
              </span>
            </div>
            <div class="flex gap-3">
              <div class="-mb-1 -mt-[5px] -mr-[10px]">
                <a-tag class="!text-[10px]">
                  Massagens e Depilação 
                </a-tag>
                <a-tag class="!text-[10px]">
                  <span class="font-normal">Preço: </span>
                  <span :class="form.price !== form.price_promotional ? 'line-through mx-1' : ''">
                    R$ <b>{{ form.price }}</b>
                  </span>
                  <span v-if="form.price !== form.price_promotional">
                    R$ <b>{{ form.price_promotional }}</b>
                  </span>
                </a-tag>
                <a-tag class="!text-[10px]">
                  {{ formatDuration(form.duration) }}
                </a-tag>
                <a-tag class="!text-[10px]" v-if="form.max_sessions || form.min_sessions">
                  <template v-if="!form.min_sessions && form.max_sessions && form.max_sessions > 1">Até umas {{ form.max_sessions }} sessões</template>
                  <template v-else-if="form.min_sessions && !form.max_sessions">Pelo menos {{ form.min_sessions }} sessões</template>
                  <template v-else-if="form.min_sessions != form.max_sessions && form.min_sessions > 1">{{ form.min_sessions }} à {{ form.max_sessions }} sessões</template>
                  <template v-else-if="form.max_sessions > 1">{{ form.max_sessions }} sessões</template>
                  <template v-else>{{ form.max_sessions }} sessão</template>
                </a-tag>
              </div>
            </div>
          </div>
        </template>
        <div class="flex flex-col md:flex-row gap-3">
          <FormField id="image" label="Imagem" type="image" v-model="form.image" imageVariant="circle" class="col-span-full" />
          <div class="flex-1 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] space-y-0 gap-3">
            <FormField class="col-span-2" id="name" label="Nome do Procedimento" type="text" v-model:value="form.name" />
            <FormField id="duration" label="Duração (em minutos)" type="text" v-model:value="form.duration" />
            <FormField id="status" label="Status" type="select" v-model:value="form.status" />
            <FormField id="price" label="Preço" type="text" v-model:value="form.price" />
            <FormField id="price_promotional" label="Preço Promocional" type="text" v-model:value="form.price_promotional" />
            <FormField id="category" label="Categoria" type="select" v-model:value="form.category_id" />
            <FormField id="is_package_only" label="Só em pacote" type="select" v-model:value="form.status" />
          </div>
        </div>
        <div class="flex-1 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] space-y-0 gap-3 mt-3">
          <FormField id="min_sessions" label="Mínimo de Sessões" type="text" v-model:value="form.min_sessions" />
          <FormField id="description" label="Descrição" class="row-span-2" type="textarea" v-model:value="form.description" :rows="4" />
          <FormField id="max_sessions" label="Previsão de Sessões" type="text" v-model:value="form.max_sessions" />
        </div>
      </a-collapse-panel>
      <a-collapse-panel key="2">
        <template #header>
          <div class="text-xs/4 mt-[3px] flex justify-between items-center pr-2" :class="activeClass('2')">
            <div class="flex-auto">Recomendações Pré e Pós Sessão</div>
            <div class="flex-auto flex justify-end -mb-[5px] -mt-[5px] -mr-[10px]">
              <a-tag tooltip="aaa" class="!text-[10px] font-normal" v-if="form.pre_service_recommendations!==''">
                <CheckOutlined color="green" />
                Recomendações Pré-Sessão
              </a-tag>
              <a-tag class="!text-[10px] font-normal" v-if="form.pos_service_recommendations!==''">
                <CheckOutlined color="green" />
                Recomendações Pós-Sessão
              </a-tag>
            </div>
          </div>
        </template>
        <div class="flex gap-5">
          <FormField 
            class="flex-1" id="pre_service_recommendations" label="Recomendações Pré-Sessão" 
            type="textarea" v-model:value="form.pre_service_recommendations" :rows="4" 
          />
          <FormField 
            class="flex-1" id="pos_service_recommendations" label="Recomendações Pós-Sessão" 
            type="textarea" v-model:value="form.pos_service_recommendations" :rows="4" 
          />
        </div>
      </a-collapse-panel>
    </a-collapse>
  </a-form>
</template>

<script lang="ts" setup>
import { useForm } from '@inertiajs/vue3'
import FormField from '@components/forms/FormField.vue'
import { useI18n } from 'vue-i18n'
import { watch, ref, Ref, computed } from 'vue'
import { Service } from '../domain/model'
import { useEditingEntity } from '@/composables/useEditingEntity'
import { formatDuration } from '@/common/utils/durationFormatter'
import { CheckOutlined, CheckCircleOutlined } from '@ant-design/icons-vue'


const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()
const panelKey = computed(() => editingEntity.value?.id || 'new')


const emit = defineEmits(['close'])
const activeFormTab: Ref<string> = ref('1')
const activeClass = (tab: string) => activeFormTab.value === tab ? 'font-bold' : ''

const initialFormValues = {
  image: null,
  name: '',
  duration: 30,
  price: 0,
  price_promotional: 0,
  max_sessions: 1,
  min_sessions: 1,
  description: '',
  category_id: null,
  status: 'active',
  session_frequency_notes: '',
  pre_service_recommendations: '',
  pos_service_recommendations: '',
}

const form          = useForm(initialFormValues)

watch(editingEntity, (service) => {
  if (service) {
    form.defaults(service as Service)
    form.reset()
  } else {
    form.defaults(initialFormValues)
    form.reset()
  }
}, { immediate: true })

watch(() => form.name, (newName) => {
  console.log('form.name updated:', newName)
})

const submit = () => {
  const options = {
    onSuccess: () => {
      emit('close')
      clearEditingEntity()
    },
  }

  if (editingEntity.value) {
    form.put(`/services/${editingEntity.value.id}`, options)
  } else {
    form.post('/services', options)
  }
}

defineExpose({
  submit
})
</script>

<style lang="scss">
.ctn-service-form {
  .ant-tabs-nav .ant-tabs-tab {
    padding: 0px 5px 5px 0px !important;
  }
  .ant-collapse-header {
    padding: 0 !important;
      padding-left: 10px !important;
      padding-top: 5px !important;
      padding-bottom:5px !important;
  }
  > .ant-collapse-content {
    
  }
  .ant-collapse-item-active {
    > .ant-collapse-header {
      background-color: rgba(0, 0, 0, 0.05);
      border: 0 !important;
      -webkit-border-top-left-radius: 5px !important;
      -webkit-border-top-right-radius: 5px !important;
      -moz-border-radius-topleft: 5px !important;
      -moz-border-radius-topright: 5px !important;
      border-top-left-radius: 5px !important;
      border-top-right-radius: 5px !important;

      -webkit-border-bottom-left-radius: 0 !important;
      -webkit-border-bottom-right-radius: 0 !important;
      -moz-border-radius-bottomleft: 0 !important;
      -moz-border-radius-bottomright: 0 !important;
      border-bottom-left-radius: 0 !important;
      border-bottom-right-radius: 0 !important;
    }
    > .ant-collapse-content {
      background-color: rgba(0, 0, 0, 0.03);
      -webkit-border-bottom-left-radius: 5px !important;
      -webkit-border-bottom-right-radius: 5px !important;
      -moz-border-radius-bottomleft: 5px !important;
      -moz-border-radius-bottomright: 5px !important;
      border-bottom-left-radius: 5px !important;
      border-bottom-right-radius: 5px !important;
    }
  }
}
</style>
