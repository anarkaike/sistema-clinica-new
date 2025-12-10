<template>
  <Card :title="t('components.form.selectTagTitle')" :subtitle="t('components.form.selectTagSubtitle')" headerIcon="Tags">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.multipleTagRender') }}</div>
        <a-select v-model:value="val" mode="multiple" :options="opts" :tagRender="tagRender" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.removableTags') }}</div>
        <a-select v-model:value="val2" mode="tags" :options="opts" :tagRender="tagRender" style="width: 100%" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, h } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const opts = [ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' }, { label: 'Gamma', value: 'c' } ]
const val = ref([])
const val2 = ref([])
function tagRender({ label, value, closable, onClose }){
  return h('span', { class: 'inline-flex items-center bg-blue-50 text-blue-700 border border-blue-200 rounded px-2 py-1 mr-1 mb-1' }, [
    h('span', { class: 'mr-2 text-xs' }, label),
    closable ? h('button', { class: 'text-xs', onClick: onClose }, '×') : null,
  ])
}
</script>
