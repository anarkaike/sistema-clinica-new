<template>
  <div>
    <div class="flex flex-col gap-3">
      <FormField
        id="title"
        data-cy="doc-form-title"
        :label="t('docs.fields.title')"
        type="text"
        v-model:value="localForm.title"
        :placeholder="t('docs.fields.titlePlaceholder')"
        required
      />
      
      <FormField
        id="excerpt"
        data-cy="doc-form-excerpt"
        :label="t('docs.fields.excerpt')"
        type="textarea"
        v-model:value="(localForm.excerpt ?? undefined)"
        :placeholder="t('docs.fields.excerptPlaceholder')"
        :rows="3"
        :maxlength="500"
        show-count
      />
      
      <FormField
        id="content"
        data-cy="doc-form-content"
        :label="t('docs.fields.content')"
        type="richtext"
        v-model:value="(localForm.content ?? undefined)"
        :placeholder="t('docs.fields.contentPlaceholder')"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Doc } from '../../domain/model'

const { t } = useI18n()

const props = defineProps<{
  modelValue: Partial<Doc>
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>





