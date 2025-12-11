<template>
  <Card :title="t('components.form.choiceTitle')" :subtitle="t('components.form.choiceSubtitle')" headerIcon="CircleCheck">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.radioHorizontal') }}</div>
        <FieldChoice v-model:value="r1" type="radio" :options="opts" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.radioVertical') }}</div>
        <FieldChoice v-model:value="r2" type="radio" :options="opts" direction="vertical" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.radioButtons') }}</div>
        <FieldChoice v-model:value="r3" type="radio" :options="opts" :buttonStyle="true" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.checkboxGroup') }}</div>
        <FieldChoice v-model:value="c1" type="checkbox" :options="opts" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.checkboxGroupVertical') }}</div>
        <FieldChoice v-model:value="c2" type="checkbox" :options="opts" direction="vertical" />
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldChoice from '@components/forms/FieldChoice.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const opts = [ { label: t('components.form.optionA'), value: 'a' }, { label: t('components.form.optionB'), value: 'b', disabled: false }, { label: t('components.form.optionC'), value: 'c' } ]
const r1 = ref('a')
const r2 = ref('b')
const r3 = ref('c')
const c1 = ref(['a'])
const c2 = ref(['b','c'])
</script>
