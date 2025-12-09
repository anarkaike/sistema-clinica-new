<template>
  <Card title="Upload Before" subtitle="Validações antes do upload" headerIcon="FileWarning">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Somente imagens menores que 2MB</div>
        <a-upload v-model:fileList="f1" :beforeUpload="beforeImage" accept="image/*">
          <a-button>Selecionar</a-button>
        </a-upload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">Somente PDF</div>
        <a-upload v-model:fileList="f2" :beforeUpload="beforePdf" accept="application/pdf">
          <a-button>Selecionar</a-button>
        </a-upload>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import Card from '@components/ui/Card.vue'
const f1 = ref([])
const f2 = ref([])
function beforeImage(file){
  const okType = /^image\//.test(file.type)
  const okSize = file.size / 1024 / 1024 < 2
  if (!okType) message.error('Arquivo não é imagem')
  if (!okSize) message.error('Imagem maior que 2MB')
  return okType && okSize
}
function beforePdf(file){
  const okType = file.type === 'application/pdf'
  if (!okType) message.error('Somente PDF')
  return okType
}
</script>
