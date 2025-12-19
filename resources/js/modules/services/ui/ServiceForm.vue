<template>
  <a-form class="ctn-service-form grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4" :form="form">
    <FormField id="name" :label="t('services.form.name')" type="text" v-model="form.name" />
    <FormField id="duration" :label="t('services.form.duration')" type="text" v-model="form.duration" />

    <div class="row-span-2 col-span-1 !space-y-4">
      <FormField id="price" :label="t('services.form.price')" type="text" v-model="form.price" />
      <FormField id="price_promotional" :label="t('services.form.price_promotional')" type="text" v-model="form.price_promotional" />
    </div>

    <div class="row-span-2 col-span-1 !space-y-4">
      <FormField id="max_sessions" :label="t('services.form.max_sessions')" type="text" v-model="form.max_sessions" />
      <FormField id="min_sessions" :label="t('services.form.min_sessions')" type="text" v-model="form.min_sessions" />
    </div>

    <FormField id="description" :label="t('services.form.description')" type="textarea" class="row-span-2 col-span-1" v-model="form.description" />

    <FormField id="category" :label="t('services.form.category')" type="select" v-model="form.category_id" />
    <FormField id="status" :label="t('services.form.status')" type="text" v-model="form.status" />
  </a-form>
</template>

<script lang="ts" setup>
import { useForm } from '@inertiajs/vue3'
import FormField from '@components/forms/FormField.vue'
import { useI18n } from 'vue-i18n'
import { defineProps, defineEmits, watch, defineExpose } from 'vue'
import { Service } from '../data/services.types'

const { t } = useI18n()

const props = defineProps<{
  service: Service | null
}>()

const emit = defineEmits(['close'])

const form = useForm({
  name: '',
  duration: 30,
  price: 0,
  price_promotional: 0,
  max_sessions: 1,
  min_sessions: 1,
  description: '',
  category_id: null,
  status: 'active',
})

watch(() => props.service, (service) => {
  if (service) {
    form.defaults(service)
    form.reset()
  } else {
    form.reset()
  }
}, { immediate: true })

const submit = () => {
  const options = {
    onSuccess: () => emit('close'),
  }

  if (props.service) {
    form.put(`/services/${props.service.id}`, options)
  } else {
    form.post('/services', options)
  }
}

defineExpose({
  submit
})
</script>

<style lang="scss">
#ctn-service-form {

}
</style>
