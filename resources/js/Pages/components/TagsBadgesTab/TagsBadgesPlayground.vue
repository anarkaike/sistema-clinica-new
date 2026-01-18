<template>
  <Card :title="t('components.tags.title')" :subtitle="t('components.tags.subtitle')" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <FieldInput v-model="tagText" :placeholder="t('components.tags.tagText')" />
        <a-select v-model:value="tagColor" :options="tagColors" style="width: 200px" />
        <a-switch v-model:checked="tagClosable" /><span class="ml-2 text-sm">{{ t('components.tags.closable') }}</span>
        <div class="mt-2">
          <a-switch v-model:checked="badgeDot" /><span class="ml-2 text-sm">{{ t('components.tags.dot') }}</span>
        </div>
        <FieldInput type="number" v-model="badgeCount" :min="0" :max="500" :placeholder="t('components.tags.count')" />
        <FieldInput type="number" v-model="overflowCount" :min="0" :max="999" :placeholder="t('components.tags.overflowCount')" />
        <a-select v-model:value="badgeStatus" :options="badgeStatuses" style="width: 200px" />
      </div>
      <div class="space-y-4">
        <div class="text-sm">{{ t('components.tags.previewTag') }}</div>
        <a-tag :color="tagColor" :closable="tagClosable">{{ tagText || $t('Commons.text.tag') }}</a-tag>
        <div class="text-sm">{{ t('components.tags.previewBadge') }}</div>
        <a-badge v-if="!badgeStatus" :count="badgeDot ? undefined : badgeCount" :dot="badgeDot" :overflow-count="overflowCount">
          <a-button>{{ t('components.tags.badgeTarget') }}</a-button>
        </a-badge>
        <a-badge v-else :status="badgeStatus" :text="t('components.tags.status')" />
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      <a-button @click="presetSuccess">{{ t('components.tags.presetSuccess') }}</a-button>
      <a-button @click="presetWarning">{{ t('components.tags.presetWarningDot') }}</a-button>
      <a-button @click="presetCounter">{{ t('components.tags.presetCounter') }}</a-button>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const tagColors = [
  { label: 'default', value: undefined },
  { label: 'pink', value: 'pink' },
  { label: 'red', value: 'red' },
  { label: 'orange', value: 'orange' },
  { label: 'green', value: 'green' },
  { label: 'cyan', value: 'cyan' },
  { label: 'blue', value: 'blue' },
  { label: 'purple', value: 'purple' },
  { label: '#f50', value: '#f50' },
  { label: '#2db7f5', value: '#2db7f5' },
]
const badgeStatuses = [ { label: 'none', value: '' }, { label: 'success', value: 'success' }, { label: 'processing', value: 'processing' }, { label: 'error', value: 'error' }, { label: 'default', value: 'default' }, { label: 'warning', value: 'warning' } ]
const tagText = ref('Tag')
const tagColor = ref()
const tagClosable = ref(false)
const badgeDot = ref(false)
const badgeCount = ref(9)
const overflowCount = ref(99)
const badgeStatus = ref('')
function presetSuccess(){ tagText.value = 'Sucesso'; tagColor.value = 'green'; tagClosable.value = false; badgeStatus.value = 'success'; badgeDot.value = false; badgeCount.value = 5 }
function presetWarning(){ tagText.value = 'Aviso'; tagColor.value = 'orange'; tagClosable.value = true; badgeStatus.value = ''; badgeDot.value = true }
function presetCounter(){ tagText.value = 'Notificações'; tagColor.value = 'blue'; tagClosable.value = false; badgeStatus.value = ''; badgeDot.value = false; badgeCount.value = 120; overflowCount.value = 99 }
</script>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
