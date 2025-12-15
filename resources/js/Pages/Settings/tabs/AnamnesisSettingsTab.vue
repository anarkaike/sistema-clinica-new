<template>
  <div class="space-y-6">
    <Card :title="t('settings.tabs.anamnesis')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-span-2">
          <label class="text-xs text-neutral-500">{{ t('components.form.describePlaceholder') }}</label>
          <textarea v-model="template" class="mt-1 w-full h-32 rounded-md border border-neutral-300 px-3 text-sm"></textarea>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
defineProps({ businessUnit: { type: Object, default: () => null } })
const template = ref('')
</script>
