<template>
  <div>
    <SessionHeader title="Abas" subtitle="Variações de Tabs" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <Card title="Posições" subtitle="top/bottom/left/right" headerIcon="PanelsRight">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a-tabs v-model:activeKey="posTop" tab-position="top">
            <a-tab-pane v-for="i in 5" :key="i" :tab="`Top ${i}`">Conteúdo {{ i }}</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="posBottom" tab-position="bottom">
            <a-tab-pane v-for="i in 5" :key="i" :tab="`Bottom ${i}`">Conteúdo {{ i }}</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="posLeft" tab-position="left" :style="{ height: '200px' }">
            <a-tab-pane v-for="i in 5" :key="i" :tab="`Left ${i}`">Conteúdo {{ i }}</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="posRight" tab-position="right" :style="{ height: '200px' }">
            <a-tab-pane v-for="i in 5" :key="i" :tab="`Right ${i}`">Conteúdo {{ i }}</a-tab-pane>
          </a-tabs>
        </div>
      </Card>

      <Card title="Tamanhos" subtitle="small/default/large" headerIcon="Text">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a-tabs v-model:activeKey="sizeSmall" size="small">
            <a-tab-pane key="1" tab="Tab 1">Tab 1</a-tab-pane>
            <a-tab-pane key="2" tab="Tab 2">Tab 2</a-tab-pane>
            <a-tab-pane key="3" tab="Tab 3">Tab 3</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="sizeDefault" size="default">
            <a-tab-pane key="1" tab="Tab 1">Tab 1</a-tab-pane>
            <a-tab-pane key="2" tab="Tab 2">Tab 2</a-tab-pane>
            <a-tab-pane key="3" tab="Tab 3">Tab 3</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="sizeLarge" size="large">
            <a-tab-pane key="1" tab="Tab 1">Tab 1</a-tab-pane>
            <a-tab-pane key="2" tab="Tab 2">Tab 2</a-tab-pane>
            <a-tab-pane key="3" tab="Tab 3">Tab 3</a-tab-pane>
          </a-tabs>
        </div>
      </Card>

      <Card title="Centralizado e com ícone" subtitle="centered e #tab" headerIcon="Layout">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a-tabs v-model:activeKey="centered" centered>
            <a-tab-pane key="1" tab="Tab 1">Tab 1</a-tab-pane>
            <a-tab-pane key="2" tab="Tab 2">Tab 2</a-tab-pane>
            <a-tab-pane key="3" tab="Tab 3">Tab 3</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="iconTabs">
            <a-tab-pane key="1">
              <template #tab>
                <span>🍎 Tab 1</span>
              </template>
              Tab 1
            </a-tab-pane>
            <a-tab-pane key="2">
              <template #tab>
                <span>🤖 Tab 2</span>
              </template>
              Tab 2
            </a-tab-pane>
          </a-tabs>
        </div>
      </Card>

      <Card title="Scroll e muitas abas" subtitle="tabScroll" headerIcon="Rows">
        <div>
          <a-tabs v-model:activeKey="scrollKey" :tab-position="scrollMode" :style="{ height: '220px' }" @tabScroll="onScroll">
            <a-tab-pane v-for="i in 30" :key="i" :tab="`Tab-${i}`">Conteúdo {{ i }}</a-tab-pane>
          </a-tabs>
          <div class="mt-2 flex gap-2">
            <a-radio-group v-model:value="scrollMode">
              <a-radio-button value="top">Horizontal</a-radio-button>
              <a-radio-button value="left">Vertical</a-radio-button>
            </a-radio-group>
          </div>
        </div>
      </Card>

      <Card title="Tipos e estados" subtitle="card, disabled, animated" headerIcon="Cards">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a-tabs v-model:activeKey="typeLine" animated>
            <a-tab-pane key="1" tab="Tab 1">Tab 1</a-tab-pane>
            <a-tab-pane key="2" tab="Tab 2" disabled>Tab 2</a-tab-pane>
            <a-tab-pane key="3" tab="Tab 3">Tab 3</a-tab-pane>
          </a-tabs>
          <a-tabs v-model:activeKey="typeCard" type="card">
            <a-tab-pane key="1" tab="Tab 1">Tab 1</a-tab-pane>
            <a-tab-pane key="2" tab="Tab 2">Tab 2</a-tab-pane>
            <a-tab-pane key="3" tab="Tab 3">Tab 3</a-tab-pane>
          </a-tabs>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import { ref } from 'vue'
const posTop = ref('1')
const posBottom = ref('1')
const posLeft = ref('1')
const posRight = ref('1')
const sizeSmall = ref('1')
const sizeDefault = ref('1')
const sizeLarge = ref('1')
const centered = ref('1')
const iconTabs = ref('1')
const scrollKey = ref(1)
const scrollMode = ref('top')
function onScroll(val){ }
const typeLine = ref('1')
const typeCard = ref('1')
</script>
