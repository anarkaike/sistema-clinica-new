<template>
  <Card :title="t('components.form.treeSelect.advancedTitle')" :subtitle="t('components.form.treeSelect.advancedSubtitle')" headerIcon="Trees">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.showLine') }}</div>
        <FieldSelect v-model:value="v1" type="tree" :treeData="tree" showLine />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.treeDefaultExpandAll') }}</div>
        <FieldSelect v-model:value="v2" type="tree" :treeData="tree" treeDefaultExpandAll />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.treeNodeFilterTitle') }}</div>
        <FieldSelect v-model:value="v3" type="tree" :treeData="tree" :showSearch="true" treeNodeFilterProp="title" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.treeSelect.dropdownStyleCustom') }}</div>
        <FieldSelect v-model:value="v4" type="tree" :treeData="tree" :dropdownStyle="{ maxHeight: '120px', overflow: 'auto' }" />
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
const v2 = ref(null)
const v3 = ref(null)
const v4 = ref(null)
</script>
