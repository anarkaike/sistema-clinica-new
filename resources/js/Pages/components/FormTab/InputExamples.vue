<template>
  <Card :title="t('components.form.inputTitle')" :subtitle="t('components.form.inputSubtitle')" headerIcon="Input">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.text') }}</div>
        <FieldInput v-model:value="i1" type="text" :placeholder="t('components.form.textPlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.password') }}</div>
        <FieldInput v-model:value="i2" type="password" :placeholder="t('components.form.password')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.textarea') }}</div>
        <FieldInput v-model:value="i3" type="textarea" :rows="4" :placeholder="t('components.form.describePlaceholder')" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.number') }}</div>
        <FieldInput v-model:value="i4" type="number" :min="0" :max="100" :step="5" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.date') }}</div>
        <FieldInput v-model:value="i5" type="date" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.datetime') }}</div>
        <FieldInput v-model:value="i6" type="datetime" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.time') }}</div>
        <FieldInput v-model:value="i7" type="time" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.autocomplete') }}</div>
        <FieldInput v-model:value="i8" type="autocomplete" :options="acOpts" :placeholder="t('filters.searchPlaceholder')" />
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
const i1 = ref('')
const i2 = ref('')
const i3 = ref('')
const i4 = ref(10)
const i5 = ref(null)
const i6 = ref(null)
const i7 = ref(null)
const acOpts = [ { value: 'JavaScript' }, { value: 'Vue' }, { value: 'Ant Design Vue' } ]
const i8 = ref('')
</script>
