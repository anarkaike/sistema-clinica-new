<template>
  <div>
    <SessionHeader title="Notificações" subtitle="Tipos, posição e duração" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <NotificationsPlayground />
      <Card title="Tipos" subtitle="success, info, warning, error" headerIcon="Bell">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notify('success')">Success</a-button>
          <a-button @click="notify('info')">Info</a-button>
          <a-button @click="notify('warning')">Warning</a-button>
          <a-button @click="notify('error')">Error</a-button>
        </div>
      </Card>
      <Card title="Posições" subtitle="topLeft/topRight/bottomLeft/bottomRight" headerIcon="Layout">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyPos('topLeft')">topLeft</a-button>
          <a-button @click="notifyPos('topRight')">topRight</a-button>
          <a-button @click="notifyPos('bottomLeft')">bottomLeft</a-button>
          <a-button @click="notifyPos('bottomRight')">bottomRight</a-button>
        </div>
      </Card>
      <Card title="Duração" subtitle="auto/long/infinite" headerIcon="Timer">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyDuration(4)">Auto (4s)</a-button>
          <a-button @click="notifyDuration(10)">Longa (10s)</a-button>
          <a-button @click="notifyDuration(0)">Sem auto close</a-button>
        </div>
      </Card>
      <Card title="Closable e estilo" subtitle="closable e style" headerIcon="Brush">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyClosable">Closable</a-button>
          <a-button @click="notifyStyled">Estilizada</a-button>
        </div>
      </Card>
      <Card title="Atualização por chave" subtitle="update content" headerIcon="RefreshCw">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyKey">Abrir</a-button>
          <a-button @click="updateKey">Atualizar</a-button>
        </div>
      </Card>
      <Card title="Múltiplas" subtitle="Lotes" headerIcon="Layers">
        <div class="flex flex-wrap gap-2">
          <a-button @click="openBatch">Abrir 5</a-button>
          <a-button @click="openBatchLong">Abrir 5 longas</a-button>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import * as notifyApi from '@components/ui/notify'
import NotificationsPlayground from './NotificationsPlayground.vue'
function notify(type){ notifyApi[type]({ message: type.toUpperCase(), description: `Mensagem de ${type}` }) }
function notifyPos(pos){ notifyApi.open({ message: `Posição ${pos}`, description: 'Conteúdo', placement: pos }) }
function notifyDuration(d){ notifyApi.open({ message: `Duração ${d}`, description: 'Conteúdo', duration: d }) }
function notifyClosable(){ notifyApi.open({ message: 'Closable', description: 'Fechável', closable: true }) }
function notifyStyled(){ notifyApi.open({ message: 'Estilo', description: 'Custom style', style: { background: '#f6ffed' } }) }
const key = 'updatable'
function notifyKey(){ notifyApi.open({ key, message: 'Carregando', description: 'Aguarde...', duration: 0 }) }
function updateKey(){ notifyApi.updateByKey(key, { message: 'Concluído', description: 'Atualizado', duration: 3 }) }
function openBatch(){ for (let i=1;i<=5;i++) notifyApi.open({ message: `N${i}`, description: 'Batch' }) }
function openBatchLong(){ for (let i=1;i<=5;i++) notifyApi.open({ message: `L${i}`, description: 'Long', duration: 10 }) }
</script>
