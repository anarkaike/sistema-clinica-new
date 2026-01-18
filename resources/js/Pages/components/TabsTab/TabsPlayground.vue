<template>
  <Card :title="t('components.tabs.title')" :subtitle="t('components.tabs.subtitle')" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-select v-model:value="position" :options="positions" style="width: 200px" />
        <a-select v-model:value="size" :options="sizes" style="width: 200px" />
        <a-select v-model:value="type" :options="types" style="width: 200px" />
        <a-switch v-model:checked="centered" /><span class="ml-2 text-sm">{{ t('components.tabs.centered') }}</span>
        <div class="mt-2">
          <a-switch v-model:checked="animated" /><span class="ml-2 text-sm">{{ t('components.tabs.animated') }}</span>
        </div>
        <FieldInput type="number" v-model="tabsCount" :min="1" :max="10" :placeholder="t('components.tabs.count')" />
        <a-switch v-model:checked="disabledSecond" /><span class="ml-2 text-sm">{{ t('components.tabs.disableTab2') }}</span>
      </div>
      <div>
        <AntTabsWrap v-model:activeKey="active" :position="position" :size="size" :type="type" :animated="animated" :centered="centered" :style="containerStyle" :panes="Array.from({ length: tabsCount }).map((_,i)=>({ key:String(i+1), label:`${t('components.tabs.tab')} ${i+1}`, content:`${t('components.tabs.content')} ${i+1}`, disabled: disabledSecond && i===1 }))" />
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      <a-button @click="presetDashboard">{{ t('components.tabs.presetDashboard') }}</a-button>
      <a-button @click="presetCardVertical">{{ t('components.tabs.presetCardVertical') }}</a-button>
      <a-button @click="presetMuitas">{{ t('components.tabs.presetMany') }}</a-button>
      <a-button @click="presetCentered">{{ t('components.tabs.presetCentered') }}</a-button>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import AntTabsWrap from '@components/ui/AntTabsWrap.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const positions = [ { label: 'top', value: 'top' }, { label: 'bottom', value: 'bottom' }, { label: 'left', value: 'left' }, { label: 'right', value: 'right' } ]
const sizes = [ { label: 'small', value: 'small' }, { label: 'default', value: 'default' }, { label: 'large', value: 'large' } ]
const types = [ { label: 'line', value: 'line' }, { label: 'card', value: 'card' } ]
const position = ref('top')
const size = ref('default')
const type = ref('line')
const centered = ref(false)
const animated = ref(true)
const tabsCount = ref(4)
const disabledSecond = ref(false)
const active = ref('1')
const containerStyle = computed(() => (position.value === 'left' || position.value === 'right') ? { height: '220px' } : {})
function presetDashboard(){ position.value = 'top'; size.value = 'large'; type.value = 'line'; centered.value = true; animated.value = true; tabsCount.value = 4; disabledSecond.value = false }
function presetCardVertical(){ position.value = 'left'; size.value = 'default'; type.value = 'card'; centered.value = false; animated.value = true; tabsCount.value = 5; disabledSecond.value = true }
function presetMuitas(){ position.value = 'top'; size.value = 'small'; type.value = 'line'; centered.value = false; animated.value = true; tabsCount.value = 10; disabledSecond.value = false }
function presetCentered(){ position.value = 'top'; size.value = 'default'; type.value = 'line'; centered.value = true; animated.value = true; tabsCount.value = 3; disabledSecond.value = false }
</script>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
