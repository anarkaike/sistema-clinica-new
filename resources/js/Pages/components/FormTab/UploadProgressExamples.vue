<template>
  <Card title="Upload Progress" subtitle="Envio customizado com progresso" headerIcon="Loader">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{$t('Components.FormTab.UploadProgressExamples.text.simulacao_de_progresso')}}</div>
        <a-upload v-model:fileList="files" :customRequest="customUpload">
          <a-button>{{$t('Commons.button.enviar')}}</a-button>
        </a-upload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{$t('Components.FormTab.UploadProgressExamples.text.progresso_com_multiple')}}</div>
        <a-upload v-model:fileList="files2" multiple :customRequest="customUpload">
          <a-button>{{$t('Commons.button.enviar_multiplos')}}</a-button>
        </a-upload>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const files = ref([])
const files2 = ref([])
function customUpload(options){
  let percent = 0
  const timer = setInterval(() => {
    percent += 20
    options.onProgress({ percent })
    if (percent >= 100) {
      clearInterval(timer)
      options.onSuccess({ status: 'ok' })
    }
  }, 200)
}
</script>
