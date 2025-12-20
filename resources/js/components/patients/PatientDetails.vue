<template>
  <div class="rounded-md border border-neutral-200">
    <div class="px-3 py-2 border-b border-neutral-100">
      <Tabs :items="tabs" v-model:value="tab" />
    </div>
    <div class="p-4">
      <div v-if="tab==='dados'" class="grid grid-cols-2 gap-4 text-sm">
        <div>{{$t('Commons.text.nome_completo')}} <span class="text-neutral-800">{{ item.name }}</span></div>
        <div>CPF <span class="text-neutral-800">{{ item.cpf }}</span></div>
        <div>{{$t('Commons.text.telefone')}} <span class="text-neutral-800">{{ item.phone }}</span></div>
        <div>Email <span class="text-neutral-800">{{ item.email }}</span></div>
        <div>{{$t('Commons.label.status')}} <span class="text-neutral-800">{{ item.status }}</span></div>
      </div>
      <div v-else-if="tab==='proced'" class="text-sm">{{ item.procedimentos?.length || 0 }} procedimentos</div>
      <div v-else-if="tab==='comandas'" class="text-sm">{{ item.comandas?.length || 0 }} comandas</div>
      <div v-else-if="tab==='feedbacks'" class="text-sm">{{ item.feedbacks?.length || 0 }} feedbacks</div>
      <div v-else-if="tab==='anamnesis'" class="text-sm">{{ item.anamnesis?.length || 0 }} respostas</div>
      <div v-else-if="tab==='indicacoes'" class="text-sm">{{ item.indicacoes?.length || 0 }} indicações</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Tabs from '../ui/Tabs.vue'
defineProps({ item: Object })
const tabs = [
  { label: 'Dados Cadastrais', value: 'dados' },
  { label: 'Procedimentos', value: 'proced' },
  { label: 'Comandas', value: 'comandas' },
  { label: 'Feedbacks', value: 'feedbacks' },
  { label: 'Anamnese', value: 'anamnesis' },
  { label: 'Indicações', value: 'indicacoes' },
]
const tab = ref('dados')
</script>