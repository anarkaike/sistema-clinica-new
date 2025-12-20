<template>
  <Card title="Upload Error" subtitle="Simulação de erro no envio" headerIcon="AlertTriangle">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{$t('Commons.text.erro_simples')}}</div>
        <a-upload v-model:fileList="files" :customRequest="customError">
          <a-button>{{$t('Commons.button.enviar')}}</a-button>
        </a-upload>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{$t('Commons.text.erro_multiplo')}}</div>
        <a-upload v-model:fileList="files2" multiple :customRequest="customError">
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
function customError(options){
  setTimeout(() => {
    options.onError(new Error('Falha ao enviar'))
  }, 300)
}
</script>
