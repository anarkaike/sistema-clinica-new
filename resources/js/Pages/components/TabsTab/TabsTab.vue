<template>
  <div>
    <SessionHeader title="Abas" subtitle="Variações de Tabs" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <TabsPlayground />
      <Card title="Posições" subtitle="top/bottom/left/right" headerIcon="PanelsRight">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AntTabsWrap v-model:activeKey="posTop" position="top" :panes="makePanes('Top')" />
          <AntTabsWrap v-model:activeKey="posBottom" position="bottom" :panes="makePanes('Bottom')" />
          <AntTabsWrap v-model:activeKey="posLeft" position="left" :panes="makePanes('Left')" :style="{ height: '200px' }" />
          <AntTabsWrap v-model:activeKey="posRight" position="right" :panes="makePanes('Right')" :style="{ height: '200px' }" />
        </div>
      </Card>

      <Card title="Tamanhos" subtitle="small/default/large" headerIcon="Text">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AntTabsWrap v-model:activeKey="sizeSmall" size="small" :panes="makePanes('Tab')" />
          <AntTabsWrap v-model:activeKey="sizeDefault" size="default" :panes="makePanes('Tab')" />
          <AntTabsWrap v-model:activeKey="sizeLarge" size="large" :panes="makePanes('Tab')" />
        </div>
      </Card>

      <Card title="Centralizado e com ícone" subtitle="centered e #tab" headerIcon="Layout">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AntTabsWrap v-model:activeKey="centered" centered :panes="makePanes('Tab')" />
          <AntTabsWrap v-model:activeKey="iconTabs" :panes="[{ key:'1', label:'🍎 Tab 1', content:'Tab 1' }, { key:'2', label:'🤖 Tab 2', content:'Tab 2' }]" />
        </div>
      </Card>

      <Card title="Scroll e muitas abas" subtitle="tabScroll" headerIcon="Rows">
        <div>
          <AntTabsWrap v-model:activeKey="scrollKey" :position="scrollMode" :style="{ height: '220px' }" :panes="makeManyPanes(30)" />
          <div class="mt-2 flex gap-2">
            <a-radio-group v-model:value="scrollMode">
              <a-radio-button value="top">{{$t('Commons.button.horizontal')}}</a-radio-button>
              <a-radio-button value="left">{{$t('Commons.button.vertical')}}</a-radio-button>
            </a-radio-group>
          </div>
        </div>
      </Card>

      <Card title="Tipos e estados" subtitle="card, disabled, animated" headerIcon="Cards">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AntTabsWrap v-model:activeKey="typeLine" :panes="[{ key:'1', label:'Tab 1', content:'Tab 1' }, { key:'2', label:'Tab 2', content:'Tab 2', disabled:true }, { key:'3', label:'Tab 3', content:'Tab 3' }]" />
          <AntTabsWrap v-model:activeKey="typeCard" type="card" :panes="[{ key:'1', label:'Tab 1', content:'Tab 1' }, { key:'2', label:'Tab 2', content:'Tab 2' }, { key:'3', label:'Tab 3', content:'Tab 3' }]" />
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import { ref } from 'vue'
import AntTabsWrap from '@components/ui/AntTabsWrap.vue'
import TabsPlayground from './TabsPlayground.vue'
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
function makePanes(prefix){ return Array.from({ length: 5 }).map((_, i) => ({ key: String(i+1), label: `${prefix} ${i+1}`, content: `Conteúdo ${i+1}` })) }
function makeManyPanes(n){ return Array.from({ length: n }).map((_, i) => ({ key: String(i+1), label: `Tab-${i+1}`, content: `Conteúdo ${i+1}` })) }
</script>
