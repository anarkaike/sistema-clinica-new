<template>
  <Card :title="t('components.notifications.playgroundTitle')" :subtitle="t('components.notifications.playgroundSubtitle')" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-select v-model:value="type" :options="types" style="width: 200px" />
        <a-select v-model:value="placement" :options="placements" style="width: 200px" />
        <a-select v-model:value="category" :options="categoryOptions" style="width: 240px" :placeholder="t('components.notifications.category')" />
        <a-select v-model:value="subcategory" :options="subcategoryOptions" style="width: 240px" :placeholder="t('components.notifications.subcategory')" />
        <FieldInput type="number" v-model="duration" :min="0" :max="20" :placeholder="t('components.notifications.duration')" />
        <a-switch v-model:checked="closable" /><span class="ml-2 text-sm">closable</span>
        <FieldInput v-model="bg" placeholder="background" />
        <FieldInput v-model="messageText" placeholder="message" />
        <FieldInput v-model="descText" placeholder="description" />
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.notifications.actions') }}</div>
        <a-button type="primary" @click="open">{{ t('components.notifications.open') }}</a-button>
        <a-button class="ml-2" @click="openBatch">{{ t('components.notifications.open3') }}</a-button>
      </div>
    </div>
    <div class="mt-4 flex flex-wrap gap-2">
      <a-button @click="presetSuccess">{{ t('components.notifications.presetSuccess') }}</a-button>
      <a-button @click="presetError">{{ t('components.notifications.presetError') }}</a-button>
      <a-button @click="presetInfo">{{ t('components.notifications.presetInfo') }}</a-button>
      <a-button @click="presetWarning">{{ t('components.notifications.presetWarning') }}</a-button>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import * as notify from '@components/ui/notify'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useNotificationCategoryOptions, useNotificationSubcategoryOptions } from '@modules/notifications/data/lookups'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const types = [ { label: 'open', value: 'open' }, { label: 'success', value: 'success' }, { label: 'info', value: 'info' }, { label: 'warning', value: 'warning' }, { label: 'error', value: 'error' } ]
const placements = [ { label: 'topLeft', value: 'topLeft' }, { label: 'topRight', value: 'topRight' }, { label: 'bottomLeft', value: 'bottomLeft' }, { label: 'bottomRight', value: 'bottomRight' } ]
const type = ref('open')
const placement = ref('topRight')
const category = ref('')
const subcategory = ref('')
const duration = ref(4)
const closable = ref(false)
const bg = ref('')
const messageText = ref(t('components.notifications.title'))
const descText = ref(t('components.notifications.description'))
const cats = useNotificationCategoryOptions('value')
const subs = useNotificationSubcategoryOptions('value')
const categoryOptions = computed(() => cats.data?.value || [])
const subcategoryOptions = computed(() => subs.data?.value || [])
function open(){
  const opts = { message: messageText.value, description: descText.value, placement: placement.value, duration: duration.value, closable: closable.value }
  if (bg.value) opts.style = { background: bg.value }
  const api = type.value === 'open' ? notify.open : notify[type.value]
  api(opts)
}
function openBatch(){ for (let i=1;i<=3;i++) notify.open({ message: `${messageText.value} ${i}`, description: descText.value, placement: placement.value, duration: duration.value }) }
function presetSuccess(){ type.value = 'success'; placement.value = 'topRight'; duration.value = 4; closable.value = false; bg.value = ''; messageText.value = t('components.notifications.saved'); descText.value = t('components.notifications.savedDesc') }
function presetError(){ type.value = 'error'; placement.value = 'topRight'; duration.value = 0; closable.value = true; bg.value = '#fff1f0'; messageText.value = t('components.notifications.serverError'); descText.value = t('components.notifications.tryLater') }
function presetInfo(){ type.value = 'info'; placement.value = 'bottomLeft'; duration.value = 6; closable.value = false; bg.value = ''; messageText.value = t('components.notifications.tip'); descText.value = t('components.notifications.useFilters') }
function presetWarning(){ type.value = 'warning'; placement.value = 'topLeft'; duration.value = 0; closable.value = true; bg.value = '#fffbe6'; messageText.value = t('components.notifications.warning'); descText.value = t('components.notifications.pendingConfig') }
</script>
