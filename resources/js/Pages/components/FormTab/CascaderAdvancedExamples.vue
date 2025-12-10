<template>
  <Card :title="t('components.form.cascaderAdvancedTitle')" :subtitle="t('components.form.cascaderAdvancedSubtitle')" headerIcon="ListTree">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.changeOnSelect') }}</div>
        <FieldSelect v-model:value="c1" type="cascader" :cascaderOptions="opts" changeOnSelect />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.showSearchFilter') }}</div>
        <FieldSelect v-model:value="c2" type="cascader" :cascaderOptions="opts" :showSearch="{ filter }" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.displayRenderCustom') }}</div>
        <a-cascader v-model:value="c3" :options="opts" :displayRender="displayRender" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldSelect from '@components/forms/FieldSelect.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const opts = [ { label: 'Z1', value: 'z1', children: [ { label: 'Z1-A', value: 'z1a' }, { label: 'Z1-B', value: 'z1b' } ] }, { label: 'Z2', value: 'z2', children: [ { label: 'Z2-A', value: 'z2a' } ] } ]
const c1 = ref([])
const c2 = ref([])
const c3 = ref([])
function filter(inputValue, path){ return path.some(p => p.label.toLowerCase().includes(inputValue.toLowerCase())) }
function displayRender({ labels }){ return labels.join(' / ') }
</script>
