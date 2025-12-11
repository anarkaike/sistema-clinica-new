<template>
  <Card :title="t('components.form.transfer.title')" :subtitle="t('components.form.transfer.subtitle')" headerIcon="ArrowsLeftRight">
    <div class="space-y-2">
      <FieldTransfer v-model:value="t1" :dataSource="ds" :titles="[t('components.form.transfer.source'), t('components.form.transfer.target')]" :showSearch="true" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">{{ t('components.form.transfer.disabledItems') }}</div>
      <FieldTransfer v-model:value="t2" :dataSource="dsDisabled" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">{{ t('components.form.transfer.noSearch') }}</div>
      <FieldTransfer v-model:value="t3" :dataSource="ds" :showSearch="false" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">{{ t('components.form.transfer.manyItems') }}</div>
      <FieldTransfer v-model:value="t4" :dataSource="largeDs" />
    </div>
    <div class="space-y-2 mt-4">
      <div class="text-sm">{{ t('components.form.transfer.customTitles') }}</div>
      <FieldTransfer v-model:value="t5" :dataSource="ds" :titles="[t('components.form.transfer.available'), t('components.form.transfer.selected')]" />
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldTransfer from '@components/forms/FieldTransfer.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const ds = Array.from({ length: 10 }).map((_, i) => ({ key: String(i), title: `Item ${i}` }))
const dsDisabled = ds.map((x, i) => ({ ...x, disabled: i % 3 === 0 }))
const largeDs = Array.from({ length: 30 }).map((_, i) => ({ key: `L${i}`, title: `Long ${i}` }))
const t1 = ref(['1','2'])
const t2 = ref([])
const t3 = ref([])
const t4 = ref([])
const t5 = ref([])
</script>
