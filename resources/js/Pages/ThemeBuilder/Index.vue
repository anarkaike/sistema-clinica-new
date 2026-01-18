<template>
  <Card :title="t('components.form.selectDropdown.title')" :subtitle="t('components.form.selectDropdown.subtitle')" headerIcon="ListPlus">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectDropdown.extraAction') }}</div>
        <a-select v-model:value="v1" :options="opts" style="width: 100%">
          <template #dropdownRender="{ menu }">
            <div>
              <div>{{ menu }}</div>
              <div class="p-2 border-t flex items-center gap-2">
                <FieldInput v-model="newLabel" :placeholder="t('components.form.selectDropdown.newItemPlaceholder')" />
                <a-button type="primary" @click="addItem">{{ t('components.form.selectDropdown.add') }}</a-button>
              </div>
            </div>
          </template>
        </a-select>
      </div>
      <div class="space-y-2">
        <div class="text-sm">{{ t('components.form.selectDropdown.infoContent') }}</div>
        <a-select v-model:value="v2" :options="opts" style="width: 100%">
          <template #dropdownRender="{ menu }">
            <div>
              <div class="px-2 py-1 text-xs text-neutral-500">{{ t('components.form.selectDropdown.selectItem') }}</div>
              <div>{{ menu }}</div>
              <div class="px-2 py-1 text-xs text-neutral-400">{{ t('components.form.selectDropdown.endMenu') }}</div>
            </div>
          </template>
        </a-select>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const opts = ref([ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' } ])
const v1 = ref(null)
const v2 = ref(null)
const newLabel = ref('')
function addItem(){
  if (!newLabel.value) return
  const v = newLabel.value.toLowerCase().replace(/\s+/g,'-')
  opts.value = [ ...opts.value, { label: newLabel.value, value: v } ]
  newLabel.value = ''
}
</script>
