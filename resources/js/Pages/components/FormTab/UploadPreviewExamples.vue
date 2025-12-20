<template>
  <Card :title="t('components.form.uploadPreviewTitle')" :subtitle="t('components.form.uploadPreviewSubtitle')" headerIcon="Image">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.pictureListWithPreview') }}</div>
        <a-upload v-model:fileList="files" list-type="picture" :onPreview="handlePreview">
          <a-button>{{ t('components.form.selectFile') }}</a-button>
        </a-upload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.pictureCardWithPreview') }}</div>
        <a-upload v-model:fileList="files2" list-type="picture-card" :onPreview="handlePreview">
          <div>{{$t('Commons.text.upload')}}</div>
        </a-upload>
      </div>
    </div>
    <AppModal v-model:open="previewOpen" :title="t('components.form.preview')" size="sm">
      <img :src="previewImage" alt="preview" class="max-w-full" />
      <template #footer>
        <div class="flex justify-end w-full"><a-button @click="previewOpen=false">{{ t('common.close') || $t('Commons.button.fechar') }}</a-button></div>
      </template>
    </AppModal>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import AppModal from '@components/ui/AppModal.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const files = ref([])
const files2 = ref([])
const previewOpen = ref(false)
const previewImage = ref('')
function handlePreview(file){
  previewImage.value = file?.url || file?.thumbUrl || ''
  previewOpen.value = !!previewImage.value
}
</script>
