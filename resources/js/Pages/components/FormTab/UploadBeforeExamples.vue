<template>
  <Card :title="t('components.form.uploadBeforeTitle')" :subtitle="t('components.form.uploadBeforeSubtitle')" headerIcon="FileWarning">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.onlyImagesUnder2mb') }}</div>
        <a-upload v-model:fileList="f1" :beforeUpload="beforeImage" accept="image/*">
          <a-button>{{ t('components.form.selectFile') }}</a-button>
        </a-upload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.onlyPdf') }}</div>
        <a-upload v-model:fileList="f2" :beforeUpload="beforePdf" accept="application/pdf">
          <a-button>{{ t('components.form.selectFile') }}</a-button>
        </a-upload>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const f1 = ref([])
const f2 = ref([])
function beforeImage(file){
  const okType = /^image\//.test(file.type)
  const okSize = file.size / 1024 / 1024 < 2
  if (!okType) message.error(t('components.form.errorNotImage'))
  if (!okSize) message.error(t('components.form.errorImageTooBig'))
  return okType && okSize
}
function beforePdf(file){
  const okType = file.type === 'application/pdf'
  if (!okType) message.error(t('components.form.errorOnlyPdf'))
  return okType
}
</script>
