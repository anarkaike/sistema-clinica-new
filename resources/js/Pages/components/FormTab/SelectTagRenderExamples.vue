<template>
  <Card :title="t('components.form.selectTag.title')" :subtitle="t('components.form.selectTag.subtitle')" headerIcon="Tags">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectTag.multipleRender') }}</div>
        <a-select v-model:value="val" mode="multiple" :options="opts" :tagRender="tagRender" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectTag.removable') }}</div>
        <a-select v-model:value="val2" mode="tags" :options="opts" :tagRender="tagRender" style="width: 100%" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, h, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const opts = computed(() => [
  { label: t('common.alpha'), value: 'a' },
  { label: t('common.beta'), value: 'b' },
  { label: t('common.gamma'), value: 'c' }
])

const val = ref([])
const val2 = ref([])

function tagRender({ label, value, closable, onClose }){
  return h('span', { class: 'inline-flex items-center bg-blue-50 text-blue-700 border border-blue-200 rounded px-2 py-1 mr-1 mb-1' }, [
    h('span', { class: 'mr-2 text-xs' }, label),
    closable ? h('button', { class: 'text-xs', onClick: onClose }, '×') : null,
  ])
}
</script>
