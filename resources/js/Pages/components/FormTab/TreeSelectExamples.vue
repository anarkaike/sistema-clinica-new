<template>
  <Card :title="t('components.form.treeSelect.title')" :subtitle="t('components.form.treeSelect.subtitle')" headerIcon="TreeDeciduous">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.basic') }}</div>
        <FieldSelect v-model:value="v1" type="tree" :treeData="tree" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.multiple') }}</div>
        <FieldSelect v-model:value="v2" type="tree" :treeData="tree" multiple />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.checkable') }}</div>
        <FieldSelect v-model:value="v3" type="tree" :treeData="tree" treeCheckable />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.search') }}</div>
        <FieldSelect v-model:value="v4" type="tree" :treeData="tree" :showSearch="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.labelInValue') }}</div>
        <FieldSelect v-model:value="v5" type="tree" :treeData="tree" labelInValue />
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
const tree = [ { title: 'Node 1', value: 'n1', children: [ { title: 'Child 1', value: 'n1-1' }, { title: 'Child 2', value: 'n1-2' } ] }, { title: 'Node 2', value: 'n2' } ]
const v1 = ref(null)
const v2 = ref([])
const v3 = ref([])
const v4 = ref(null)
const v5 = ref(null)
</script>
