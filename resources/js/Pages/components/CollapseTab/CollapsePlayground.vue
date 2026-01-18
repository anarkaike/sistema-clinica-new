<template>
  <Card :title="t('components.collapse.title')" :subtitle="t('components.collapse.subtitle')" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-switch v-model:checked="accordion" /><span class="ml-2 text-sm">{{ t('components.collapse.accordion') }}</span>
        <div class="mt-2">
          <a-switch v-model:checked="bordered" /><span class="ml-2 text-sm">{{ t('components.collapse.bordered') }}</span>
        </div>
        <FieldInput type="number" v-model="count" :min="1" :max="10" :placeholder="t('components.collapse.panelsPlaceholder')" />
        <a-select v-model:value="collapsibleMode" :options="collapsibleOptions" style="width: 200px" />
        <a-switch v-model:checked="useIcon" /><span class="ml-2 text-sm">{{ t('components.collapse.expandIcon') }}</span>
      </div>
      <div>
        <AntCollapseWrap v-model:activeKey="active" :accordion="accordion" :bordered="bordered" :expandIcon="useIcon ? ExpandIcon : null" :panels="panels" />
        <div class="mt-2 text-xs text-neutral-500">{{ t('components.collapse.active') }}: {{ active }}</div>
        <div class="mt-2 flex gap-2">
          <a-button @click="openAll">{{ t('components.collapse.openAll') }}</a-button>
          <a-button @click="closeAll">{{ t('components.collapse.closeAll') }}</a-button>
          <a-button @click="open23">{{ t('components.collapse.open23') }}</a-button>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import AntCollapseWrap from '@components/ui/AntCollapseWrap.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const accordion = ref(false)
const bordered = ref(true)
const count = ref(3)
const collapsibleMode = ref('')
const collapsibleOptions = [ { label: 'default', value: '' }, { label: 'header', value: 'header' }, { label: 'disabled', value: 'disabled' } ]
const active = ref(['1'])
const panels = computed(() => Array.from({ length: count.value }).map((_, i) => ({ key: String(i+1), header: `${t('components.collapse.panel')} ${i+1}`, content: `${t('components.collapse.content')} ${i+1}`, collapsible: collapsibleMode.value || undefined })))
function openAll(){ active.value = panels.value.map(p => p.key) }
function closeAll(){ active.value = [] }
function open23(){ active.value = ['2','3'] }
const ExpandIcon = { props:['isActive'], template: '<span :style="{ display:\'inline-block\', transition:\'transform .2s\', transform: isActive ? \"rotate(90deg)\" : \"rotate(0)\" }">▶</span>' }
</script>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
