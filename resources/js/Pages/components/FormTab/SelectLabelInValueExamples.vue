<template>
  <Card :title="t('components.form.selectLabelInValue.title')" :subtitle="t('components.form.selectLabelInValue.subtitle')" headerIcon="Tag">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectLabelInValue.single') }}</div>
        <a-select v-model:value="s1" :options="opts" labelInValue style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectLabelInValue.multiple') }}</div>
        <a-select v-model:value="s2" :options="opts" labelInValue mode="multiple" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectLabelInValue.searchLabel') }}</div>
        <a-select v-model:value="s3" :options="opts" showSearch optionFilterProp="label" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectLabelInValue.searchValue') }}</div>
        <a-select v-model:value="s4" :options="opts" showSearch optionFilterProp="value" style="width: 100%" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectLabelInValue.allowClear') }}</div>
        <a-select v-model:value="s5" :options="opts" allowClear style="width: 100%" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const opts = computed(() => [
  { label: t('common.alpha'), value: 'a' },
  { label: t('common.beta'), value: 'b' },
  { label: t('common.gamma'), value: 'c' }
])

const s1 = ref(null)
const s2 = ref([])
const s3 = ref(null)
const s4 = ref(null)
const s5 = ref(null)
</script>
