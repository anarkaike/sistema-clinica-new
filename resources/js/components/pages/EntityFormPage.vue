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
            <GlobalButton :disabled="saving" type="submit" :label="submitLabel" :icon="submitIcon" />
            <GlobalButton variant="secondary" :disabled="saving" @click="onCancel" :label="cancelLabel" :icon="cancelIcon" />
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

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  saving: { type: Boolean, default: false },
  success: { type: String, default: '' },
  error: { type: String, default: '' },
  submitLabel: { type: String, default: 'Salvar' },
  submitIcon: { type: String, default: 'Save' },
  cancelLabel: { type: String, default: 'Cancelar' },
  cancelIcon: { type: String, default: 'X' },
  onSubmit: { type: Function as PropType<() => any>, required: true },
  onCancel: { type: Function as PropType<() => any>, required: true },
})
</script>
