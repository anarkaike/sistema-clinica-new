<template>
  <Card title="Playground Tags & Badges" subtitle="Customizar" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-input v-model:value="tagText" placeholder="Texto da tag" />
        <a-select v-model:value="tagColor" :options="tagColors" style="width: 200px" />
        <a-switch v-model:checked="tagClosable" /><span class="ml-2 text-sm">closable</span>
        <div class="mt-2">
          <a-switch v-model:checked="badgeDot" /><span class="ml-2 text-sm">dot</span>
        </div>
        <a-input-number v-model:value="badgeCount" :min="0" :max="500" placeholder="count" />
        <a-input-number v-model:value="overflowCount" :min="0" :max="999" placeholder="overflowCount" />
        <a-select v-model:value="badgeStatus" :options="badgeStatuses" style="width: 200px" />
      </div>
      <div class="space-y-4">
        <div class="text-sm">Preview Tag</div>
        <a-tag :color="tagColor" :closable="tagClosable">{{ tagText || 'Tag' }}</a-tag>
        <div class="text-sm">Preview Badge</div>
        <a-badge v-if="!badgeStatus" :count="badgeDot ? undefined : badgeCount" :dot="badgeDot" :overflow-count="overflowCount">
          <a-button>Badge alvo</a-button>
        </a-badge>
        <a-badge v-else :status="badgeStatus" text="Status" />
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      <a-button @click="presetSuccess">Success</a-button>
      <a-button @click="presetWarning">Warning dot</a-button>
      <a-button @click="presetCounter">Counter 120/99</a-button>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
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
