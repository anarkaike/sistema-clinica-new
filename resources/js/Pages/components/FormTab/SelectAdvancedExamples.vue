<template>
  <Card :title="t('components.form.selectAdvanced.title')" :subtitle="t('components.form.selectAdvanced.subtitle')" headerIcon="ListFilter">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectAdvanced.remoteFilter') }}</div>
        <a-select v-model:value="r1" showSearch :filterOption="false" :notFoundContent="loading ? t('components.form.selectAdvanced.loading') : t('components.form.selectAdvanced.none')" @search="onSearch">
          <a-select-option v-for="opt in remote" :key="opt.value" :value="opt.value">{{ opt.label }}</a-select-option>
        </a-select>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectAdvanced.errorState') }}</div>
        <FieldInput v-model:value="e1" type="text" status="error" :placeholder="t('components.form.selectAdvanced.fieldWithError')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectAdvanced.warningState') }}</div>
        <FieldInput v-model:value="w1" type="text" status="warning" :placeholder="t('components.form.selectAdvanced.fieldWithWarning')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectAdvanced.inputWithAddons') }}</div>
        <a-input v-model:value="i1" addon-before="http://" addon-after=".com" :placeholder="t('components.form.selectAdvanced.site')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectAdvanced.inputWithPrefixSuffix') }}</div>
        <a-input v-model:value="i2" allowClear :placeholder="t('components.form.selectAdvanced.value')">
          <template #prefix>R$</template>
          <template #suffix>,00</template>
        </a-input>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const r1 = ref(null)
const remote = ref([])
const loading = ref(false)
function onSearch(q){
  loading.value = true
  setTimeout(() => {
    remote.value = Array.from({ length: 5 }).map((_, i) => ({ label: `${q} ${i}`, value: `${q}-${i}` }))
    loading.value = false
  }, 400)
}
const e1 = ref('')
const w1 = ref('')
const i1 = ref('')
const i2 = ref('')
</script>
