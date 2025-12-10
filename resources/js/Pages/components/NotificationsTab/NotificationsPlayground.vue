<template>
  <Card title="Playground Notificações" subtitle="Configure e abra" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-select v-model:value="type" :options="types" style="width: 200px" />
        <a-select v-model:value="placement" :options="placements" style="width: 200px" />
        <a-select v-model:value="category" :options="categoryOptions" style="width: 240px" placeholder="Categoria" />
        <a-select v-model:value="subcategory" :options="subcategoryOptions" style="width: 240px" placeholder="Subcategoria" />
        <a-input-number v-model:value="duration" :min="0" :max="20" placeholder="duração" />
        <a-switch v-model:checked="closable" /><span class="ml-2 text-sm">closable</span>
        <a-input v-model:value="bg" placeholder="background" />
        <a-input v-model:value="messageText" placeholder="message" />
        <a-input v-model:value="descText" placeholder="description" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">Ações</div>
        <a-button type="primary" @click="open">Abrir</a-button>
        <a-button class="ml-2" @click="openBatch">Abrir 3</a-button>
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      <a-button @click="presetSuccess">Salvar sucesso</a-button>
      <a-button @click="presetError">Erro servidor</a-button>
      <a-button @click="presetInfo">Dica informativa</a-button>
      <a-button @click="presetWarning">Aviso persistente</a-button>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import * as notify from '@components/ui/notify'
import Card from '@components/ui/Card.vue'
import { useNotificationCategoryOptions, useNotificationSubcategoryOptions } from '../../../modules/notifications/data/lookups'
const types = [ { label: 'open', value: 'open' }, { label: 'success', value: 'success' }, { label: 'info', value: 'info' }, { label: 'warning', value: 'warning' }, { label: 'error', value: 'error' } ]
const placements = [ { label: 'topLeft', value: 'topLeft' }, { label: 'topRight', value: 'topRight' }, { label: 'bottomLeft', value: 'bottomLeft' }, { label: 'bottomRight', value: 'bottomRight' } ]
const type = ref('open')
const placement = ref('topRight')
const category = ref('')
const subcategory = ref('')
const duration = ref(4)
const closable = ref(false)
const bg = ref('')
const messageText = ref('Título')
const descText = ref('Descrição')
const cats = useNotificationCategoryOptions('value')
const subs = useNotificationSubcategoryOptions('value')
const categoryOptions = computed(() => cats.data?.value || [])
const subcategoryOptions = computed(() => subs.data?.value || [])
function open(){
  const opts = { message: messageText.value, description: descText.value, placement: placement.value, duration: duration.value, closable: closable.value }
  if (bg.value) opts.style = { background: bg.value }
  const api = type.value === 'open' ? notify.open : notify[type.value]
  api(opts)
}
function openBatch(){ for (let i=1;i<=3;i++) notify.open({ message: `${messageText.value} ${i}`, description: descText.value, placement: placement.value, duration: duration.value }) }
function presetSuccess(){ type.value = 'success'; placement.value = 'topRight'; duration.value = 4; closable.value = false; bg.value = ''; messageText.value = 'Salvo com sucesso'; descText.value = 'Suas alterações foram salvas' }
function presetError(){ type.value = 'error'; placement.value = 'topRight'; duration.value = 0; closable.value = true; bg.value = '#fff1f0'; messageText.value = 'Erro no servidor'; descText.value = 'Tente novamente mais tarde' }
function presetInfo(){ type.value = 'info'; placement.value = 'bottomLeft'; duration.value = 6; closable.value = false; bg.value = ''; messageText.value = 'Dica'; descText.value = 'Use filtros para refinar resultados' }
function presetWarning(){ type.value = 'warning'; placement.value = 'topLeft'; duration.value = 0; closable.value = true; bg.value = '#fffbe6'; messageText.value = 'Aviso'; descText.value = 'Configuração pendente' }
</script>
