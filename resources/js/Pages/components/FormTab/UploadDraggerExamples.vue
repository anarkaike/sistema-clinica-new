<template>
  <Card :title="t('components.form.uploadDraggerTitle')" :subtitle="t('components.form.uploadDraggerSubtitle')" headerIcon="CloudUpload">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.draggerSimple') }}</div>
        <FieldUpload v-model:fileList="d1" dragger :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.draggerMultiple') }}</div>
        <FieldUpload v-model:fileList="d2" dragger multiple :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.draggerWithAccept') }}</div>
        <FieldUpload v-model:fileList="d3" dragger accept="image/*" :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.draggerWithMaxCount') }}</div>
        <FieldUpload v-model:fileList="d4" dragger :maxCount="3" :action="'/upload'" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.draggerWithPictureList') }}</div>
        <FieldUpload v-model:fileList="d5" dragger listType="picture" :action="'/upload'" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const d1 = ref([])
const d2 = ref([])
const d3 = ref([])
const d4 = ref([])
const d5 = ref([])
</script>
