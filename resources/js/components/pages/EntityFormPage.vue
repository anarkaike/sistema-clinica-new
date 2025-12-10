<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="title" :subtitle="subtitle" />
      <Card>
        <form @submit.prevent="onSubmit" class="space-y-4">
          <Alert v-if="success" variant="success">{{ success }}</Alert>
          <Alert v-if="error" variant="error">{{ error }}</Alert>
          <slot name="fields" />
          <div class="flex items-center gap-2">
            <GlobalButton :disabled="saving" type="submit" :label="computedSubmitLabel" :icon="submitIcon" />
            <GlobalButton variant="secondary" :disabled="saving" @click="onCancel" :label="computedCancelLabel" :icon="cancelIcon" />
          </div>
        </form>
      </Card>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Alert from '@components/ui/Alert.vue'
import type { PropType } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  saving: { type: Boolean, default: false },
  success: { type: String, default: '' },
  error: { type: String, default: '' },
  submitLabel: { type: String, default: '' },
  submitIcon: { type: String, default: 'Save' },
  cancelLabel: { type: String, default: '' },
  cancelIcon: { type: String, default: 'X' },
  onSubmit: { type: Function as PropType<() => any>, required: true },
  onCancel: { type: Function as PropType<() => any>, required: true },
})
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const computedSubmitLabel = props.submitLabel || (t('common.save') as string)
const computedCancelLabel = props.cancelLabel || (t('common.cancel') as string)
</script>
