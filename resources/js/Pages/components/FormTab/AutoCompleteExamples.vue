<template>
  <Card :title="t('components.form.autocomplete')" :subtitle="t('components.form.autocompleteSubtitle')" headerIcon="Search">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.basic') }}</div>
        <FieldInput v-model:value="a1" type="autocomplete" :options="opts" :placeholder="t('components.form.textPlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.manyOptions') }}</div>
        <FieldInput v-model:value="a2" type="autocomplete" :options="largeOpts" :placeholder="t('filters.searchPlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.noOptionsFree') }}</div>
        <FieldInput v-model:value="a3" type="autocomplete" :placeholder="t('components.form.typeFreely')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.disabled') }}</div>
        <FieldInput v-model:value="a4" type="autocomplete" :options="opts" :disabled="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.placeholderCustom') }}</div>
        <FieldInput v-model:value="a5" type="autocomplete" :options="opts" :placeholder="t('components.form.searchTechnologies')" />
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
const opts = [ { value: 'JavaScript' }, { value: 'Vue' }, { value: 'Zod' }, { value: 'Ant Design Vue' } ]
const largeOpts = Array.from({ length: 50 }).map((_, i) => ({ value: 'Item ' + i }))
const a1 = ref('')
const a2 = ref('')
const a3 = ref('')
const a4 = ref('')
const a5 = ref('')
</script>
