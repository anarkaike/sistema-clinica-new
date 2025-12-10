<template>
  <div>
    <SessionHeader :title="t('components.collapse.titleHeader')" :subtitle="t('components.collapse.subtitleHeader')" />
    <div class="max-h-[calc(100vh-350px)] overflow-y-auto space-y-3 pr-5">
      <CollapsePlayground />
      <Card :title="t('components.collapse.standard')" :subtitle="t('components.collapse.multipleOpen')" headerIcon="ChevronDown">
        <AntCollapseWrap v-model:activeKey="active1" :panels="panels" />
      </Card>
      <Card :title="t('components.collapse.accordionHeader')" :subtitle="t('components.collapse.onlyOneOpen')" headerIcon="AccordionHorizontal">
        <AntCollapseWrap v-model:activeKey="active2" :panels="panels" accordion />
      </Card>
      <Card :title="t('components.collapse.nested')" :subtitle="t('components.collapse.nestedInside')" headerIcon="Layers">
        <AntCollapseWrap v-model:activeKey="active3" :panels="nestedPanels" @update:activeKey="onChange" />
        <div class="text-xs text-neutral-500 mt-2">{{ t('components.collapse.active') }}: {{ active3 }}</div>
      </Card>
      <Card :title="t('components.collapse.noBorder')" :subtitle="'bordered=false'" headerIcon="BorderNone">
        <AntCollapseWrap v-model:activeKey="active4" :panels="panels" :bordered="false" />
      </Card>
      <Card :title="t('components.collapse.customIcon')" :subtitle="'expandIcon slot'" headerIcon="Play">
        <AntCollapseWrap v-model:activeKey="active5" :panels="panels" :bordered="false" :expandIcon="ExpandIcon" />
      </Card>
      <Card :title="'Collapsible'" :subtitle="'header/disabled'" headerIcon="MousePointer">
        <AntCollapseWrap v-model:activeKey="active6" :panels="[{ key:'1', header:'Header 1', content:text, collapsible:'header' }, { key:'2', header:'Header 2', content:text }, { key:'3', header:'Header 3', content:text, collapsible:'disabled' }]" />
      </Card>
      <Card :title="t('components.collapse.dynamic')" :subtitle="t('components.collapse.tenPanels')" headerIcon="List">
        <AntCollapseWrap v-model:activeKey="active7" :panels="Array.from({ length: 10 }).map((_,i)=>({ key:String(i+1), header:`Item ${i+1}`, content:`Texto ${i+1}` }))" />
      </Card>
      <Card title="Controlado" subtitle="Abrir/Fechar todos" headerIcon="Sliders">
        <div class="flex gap-2 mb-2">
          <a-button @click="openAll">{{ t('components.collapse.openAll') }}</a-button>
          <a-button @click="closeAll">{{ t('components.collapse.closeAll') }}</a-button>
          <a-button @click="openTwoThree">{{ t('components.collapse.open23') }}</a-button>
        </div>
        <AntCollapseWrap v-model:activeKey="active8" :panels="panels" />
        <div class="text-xs text-neutral-500 mt-2">{{ t('components.collapse.actives') }}: {{ active8 }}</div>
      </Card>
      <Card :title="t('components.collapse.customStyle')" :subtitle="'panel style'" headerIcon="Brush">
        <AntCollapseWrap v-model:activeKey="active9" :bordered="false" :panels="[{ key:'1', header:'Custom 1', content:text, style: customStyle }, { key:'2', header:'Custom 2', content:text, style: customStyle }, { key:'3', header:'Custom 3', content:text, style: customStyle }]" :expandIcon="ExpandIcon" />
      </Card>
      <Card :title="t('components.collapse.twoLayers')" :subtitle="t('components.collapse.doubleNested')" headerIcon="Layers">
        <AntCollapseWrap v-model:activeKey="active10" :panels="doubleNestedPanels" />
      </Card>
    </div>
  </div>
</template>

<script setup>
import SessionHeader from '@components/layout/SessionHeader.vue'
import Card from '@components/ui/Card.vue'
import AntCollapseWrap from '@components/ui/AntCollapseWrap.vue'
import CollapsePlayground from './CollapsePlayground.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const text = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.'
const panels = [
  { key: '1', header: 'Header 1', content: text },
  { key: '2', header: 'Header 2', content: text },
  { key: '3', header: 'Header 3', content: text, collapsible: 'disabled' },
]
const nestedPanels = [
  { key: '1', header: 'Header 1', content: '' },
  { key: '2', header: 'Header 2', content: text },
  { key: '3', header: 'Header 3', content: text },
]
const active1 = ref(['1'])
const active2 = ref([])
const active3 = ref([])
const active4 = ref(['1'])
const active5 = ref(['1'])
const active6 = ref(['1'])
const active7 = ref(['1'])
const active8 = ref(['1'])
const active9 = ref(['1'])
const active10 = ref([])
function onChange(key){ }
const ExpandIcon = {
  props: ['isActive'],
  template: '<span :style="{ display:\'inline-block\', transform: isActive ? \"rotate(90deg)\" : \"rotate(0)\" }">▶</span>'
}
const customStyle = 'background: #f7f7f7; border-radius: 4px; margin-bottom: 8px; border: 1px solid #ddd;'
const doubleNestedPanels = [
  { key: '1', header: 'Pai 1', content: '' },
  { key: '2', header: 'Pai 2', content: '' },
  { key: '3', header: 'Pai 3', content: '' },
]
function openAll(){ active8.value = panels.map(p => p.key) }
function closeAll(){ active8.value = [] }
function openTwoThree(){ active8.value = ['2','3'] }
</script>
