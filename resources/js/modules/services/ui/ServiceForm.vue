<template>
  <a-form class="ctn-service-form space-y-3" :form="form">
    <a-collapse v-model:activeKey="activeFormTab" ghost force-render accordion>
      <a-collapse-panel key="1">
        <template #header>
          Procedimento <b>{{ procedureName }}</b>
        </template>
        <div class="flex flex-col md:flex-row gap-3">
          <FormField id="image" label="Imagem" type="image" v-model="form.image" imageVariant="circle" class="col-span-full" />
          <div class="flex-1 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] space-y-0 gap-3">
            <FormField class="col-span-2" id="name" label="Nome do Procedimento" type="text" v-model="form.name" />
            <FormField id="duration" label="Duração (em minutos)" type="text" v-model="form.duration" />
            <FormField id="status" label="Status" type="select" v-model="form.status" />
            <FormField id="price" label="Preço" type="text" v-model="form.price" />
            <FormField id="price_promotional" label="Preço Promocional" type="text" v-model="form.price_promotional" />
            <FormField id="category" label="Categoria" type="select" v-model="form.category_id" />
            <FormField id="is_package_only" label="Só em pacote" type="select" v-model="form.status" />
          </div>
        </div>
        <div class="flex-1 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] space-y-0 gap-3 mt-3">
          <FormField id="min_sessions" label="Mínimo de Sessões" type="text" v-model="form.min_sessions" />
          <FormField id="description" label="Descrição" class="row-span-2" type="textarea" v-model="form.description" :rows="4" />
          <FormField id="max_sessions" label="Previsão de Sessões" type="text" v-model="form.max_sessions" />
        </div>
      </a-collapse-panel>
      <a-collapse-panel key="2" header="Recomendações">
        <div class="flex gap-5">
          <FormField 
            class="flex-1" id="pre_service_recommendations" label="Recomendações Pré-Sessão" 
            type="textarea" v-model="form.pre_service_recommendations" :rows="4" 
          />
          <FormField 
            class="flex-1" id="pos_service_recommendations" label="Recomendações Pós-Sessão" 
            type="textarea" v-model="form.pos_service_recommendations" :rows="4" 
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
import { watch, ref, computed } from 'vue'
import { Service } from '../domain/model'
import { useEditingEntity } from '@/composables/useEditingEntity'

const { t } = useI18n()
const { editingEntity, clearEditingEntity } = useEditingEntity()

const emit = defineEmits(['close'])

const activeFormTab = ref(1)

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

const form = useForm(initialFormValues)

const procedureName = computed(() => form.name || t('services.form.untitled_procedure'))

watch(editingEntity, (service) => {
  if (service) {
    Object.assign(form, service as Service)
  } else {
    Object.assign(form, initialFormValues)
  }
}, { immediate: true })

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
