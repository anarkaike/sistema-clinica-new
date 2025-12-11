<template>
  <Card :title="t('components.form.cascader.title')" :subtitle="t('components.form.cascader.subtitle')" headerIcon="Hierarchy">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.cascader.basic') }}</div>
        <FieldSelect v-model:value="c1" type="cascader" :cascaderOptions="opts" :placeholder="t('components.form.select.placeholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.cascader.withSearch') }}</div>
        <FieldSelect v-model:value="c2" type="cascader" :cascaderOptions="opts" :placeholder="t('components.form.formLayout.search')" :showSearch="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.cascader.disabled') }}</div>
        <FieldSelect v-model:value="c3" type="cascader" :cascaderOptions="opts" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.cascader.clear') }}</div>
        <FieldSelect v-model:value="c4" type="cascader" :cascaderOptions="opts" :allowClear="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.cascader.expandOnHover') }}</div>
        <FieldSelect v-model:value="c5" type="cascader" :cascaderOptions="opts" expandTrigger="hover" />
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
const opts = [
  { label: 'Z1', value: 'z1', children: [ { label: 'Z1-A', value: 'z1a' }, { label: 'Z1-B', value: 'z1b' } ] },
  { label: 'Z2', value: 'z2', children: [ { label: 'Z2-A', value: 'z2a' } ] },
]
const c1 = ref([])
const c2 = ref([])
const c3 = ref([])
const c4 = ref([])
const c5 = ref([])
</script>
