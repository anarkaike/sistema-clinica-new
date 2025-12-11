<template>
  <Card :title="t('components.form.select.title')" :subtitle="t('components.form.select.subtitle')" headerIcon="ListChecks">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.select.simple') }}</div>
        <FieldSelect v-model:value="s1" type="select" :options="opts" :placeholder="t('components.form.select.placeholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.select.multiple') }}</div>
        <FieldSelect v-model:value="s2" type="select" :options="opts" mode="multiple" :placeholder="t('components.form.select.multiPlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.select.tags') }}</div>
        <FieldSelect v-model:value="s3" type="select" :options="opts" mode="tags" :placeholder="t('components.form.select.tagsPlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.select.tree') }}</div>
        <FieldSelect v-model:value="s4" type="tree" :treeData="tree" :placeholder="t('components.form.select.treePlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.select.cascader') }}</div>
        <FieldSelect v-model:value="s5" type="cascader" :cascaderOptions="casc" :placeholder="t('components.form.select.cascaderPlaceholder')" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldSelect from '@components/forms/FieldSelect.vue'
import { useUserStatusOptions } from '../../../modules/users/data/lookups'
import { useServiceStatusOptions } from '../../../modules/services/data/lookups'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const userStatus = useUserStatusOptions('value')
const serviceStatus = useServiceStatusOptions('id')
const opts = computed(() => userStatus.data?.value || [])
const tree = [ { title: 'Node 1', value: 'n1', children: [ { title: 'Child 1', value: 'n1-1' } ] } ]
const casc = [ { label: 'Z1', value: 'z1', children: [ { label: 'Z1-A', value: 'z1a' } ] } ]
const s1 = ref(null)
const s2 = ref([])
const s3 = ref([])
const s4 = ref(null)
const s5 = ref([])
</script>
