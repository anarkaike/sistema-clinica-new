<template>
  <div>
    <SessionHeader :title="t('components.notifications.titleHeader')" :subtitle="t('components.notifications.subtitleHeader')" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <NotificationsPlayground />
      <Card :title="t('components.notifications.types')" :subtitle="t('components.notifications.typesSubtitle')" headerIcon="Bell">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notify('success')">Success</a-button>
          <a-button @click="notify('info')">Info</a-button>
          <a-button @click="notify('warning')">Warning</a-button>
          <a-button @click="notify('error')">Error</a-button>
        </div>
      </Card>
      <Card :title="t('components.notifications.positions')" :subtitle="t('components.notifications.positionsSubtitle')" headerIcon="Layout">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyPos('topLeft')">topLeft</a-button>
          <a-button @click="notifyPos('topRight')">topRight</a-button>
          <a-button @click="notifyPos('bottomLeft')">bottomLeft</a-button>
          <a-button @click="notifyPos('bottomRight')">bottomRight</a-button>
        </div>
      </Card>
      <Card :title="t('components.notifications.duration')" :subtitle="t('components.notifications.durationSubtitle')" headerIcon="Timer">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyDuration(4)">{{ t('components.notifications.auto4s') }}</a-button>
          <a-button @click="notifyDuration(10)">{{ t('components.notifications.long10s') }}</a-button>
          <a-button @click="notifyDuration(0)">{{ t('components.notifications.noAutoClose') }}</a-button>
        </div>
      </Card>
      <Card :title="t('components.notifications.closableStyle')" :subtitle="t('components.notifications.closableStyleSubtitle')" headerIcon="Brush">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyClosable">{{ t('components.notifications.closable') }}</a-button>
          <a-button @click="notifyStyled">{{ t('components.notifications.styled') }}</a-button>
        </div>
      </Card>
      <Card :title="t('components.notifications.updateByKey')" :subtitle="t('components.notifications.updateContent')" headerIcon="RefreshCw">
        <div class="flex flex-wrap gap-2">
          <a-button @click="notifyKey">{{ t('components.notifications.open') }}</a-button>
          <a-button @click="updateKey">{{ t('components.notifications.update') }}</a-button>
        </div>
      </Card>
      <Card :title="t('components.notifications.multiple')" :subtitle="t('components.notifications.batch')" headerIcon="Layers">
        <div class="flex flex-wrap gap-2">
          <a-button @click="openBatch">{{ t('components.notifications.open5') }}</a-button>
          <a-button @click="openBatchLong">{{ t('components.notifications.open5Long') }}</a-button>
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
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
function notify(type){ notifyApi[type]({ message: type.toUpperCase(), description: t('components.notifications.messageOf', { type }) }) }
function notifyPos(pos){ notifyApi.open({ message: t('components.notifications.positionOf', { pos }), description: t('components.notifications.content'), placement: pos }) }
function notifyDuration(d){ notifyApi.open({ message: t('components.notifications.durationOf', { d }), description: t('components.notifications.content'), duration: d }) }
function notifyClosable(){ notifyApi.open({ message: t('components.notifications.closable'), description: t('components.notifications.closeableDesc'), closable: true }) }
function notifyStyled(){ notifyApi.open({ message: t('components.notifications.styled'), description: t('components.notifications.customStyle'), style: { background: '#f6ffed' } }) }
const key = 'updatable'
function notifyKey(){ notifyApi.open({ key, message: t('components.notifications.loading'), description: t('components.notifications.wait'), duration: 0 }) }
function updateKey(){ notifyApi.updateByKey(key, { message: t('components.notifications.done'), description: t('components.notifications.updated'), duration: 3 }) }
function openBatch(){ for (let i=1;i<=5;i++) notifyApi.open({ message: `N${i}`, description: t('components.notifications.batch') }) }
function openBatchLong(){ for (let i=1;i<=5;i++) notifyApi.open({ message: `L${i}`, description: t('components.notifications.long'), duration: 10 }) }
</script>
