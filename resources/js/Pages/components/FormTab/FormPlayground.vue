<template>
  <Card title="Playground de Campos" subtitle="Ajuste props e visualize" headerIcon="Wrench">
    <a-tabs v-model:activeKey="tab" tabPosition="top">
      <a-tab-pane key="input" tab="Input">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <a-select v-model:value="inputType" :options="inputTypes" style="width: 200px" />
            <a-input v-model:value="inputPlaceholder" placeholder="Placeholder" />
            <div v-if="inputType==='number'" class="flex gap-2">
              <a-input-number v-model:value="inputMin" :min="0" placeholder="min" />
              <a-input-number v-model:value="inputMax" :min="0" placeholder="max" />
              <a-input-number v-model:value="inputStep" :min="1" placeholder="step" />
            </div>
          </div>
          <div class="space-y-2">
            <div class="text-sm">Preview</div>
            <FieldInput v-model:value="inputValue" :type="inputType" :placeholder="inputPlaceholder" :min="inputMin" :max="inputMax" :step="inputStep" />
          </div>
        </div>
      </a-tab-pane>
      <a-tab-pane key="select" tab="Select">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <a-select v-model:value="selectMode" :options="selectModes" style="width: 200px" />
            <a-switch v-model:checked="selectAllowClear" />
            <span class="ml-2 text-sm">allowClear</span>
            <div class="mt-2">
              <a-switch v-model:checked="selectShowSearch" />
              <span class="ml-2 text-sm">showSearch</span>
            </div>
          </div>
          <div class="space-y-2">
            <div class="text-sm">Preview</div>
            <FieldSelect v-model:value="selectValue" type="select" :options="selectOpts" :mode="selectMode" :allowClear="selectAllowClear" :showSearch="selectShowSearch" placeholder="Escolha" />
          </div>
        </div>
      </a-tab-pane>
      <a-tab-pane key="toggle" tab="Toggle">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <a-select v-model:value="toggleType" :options="toggleTypes" style="width: 200px" />
            <a-input v-model:value="toggleOn" placeholder="checked-children" />
            <a-input v-model:value="toggleOff" placeholder="un-checked-children" />
          </div>
          <div class="space-y-2">
            <div class="text-sm">Preview</div>
            <FieldToggle v-model:value="toggleValue" :type="toggleType" :checked-children="toggleOn" :un-checked-children="toggleOff" label="Aceito" />
          </div>
        </div>
      </a-tab-pane>
      <a-tab-pane key="upload" tab="Upload">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-3">
            <a-switch v-model:checked="uploadDragger" /><span class="ml-2 text-sm">dragger</span>
            <a-switch v-model:checked="uploadMultiple" class="mt-2" /><span class="ml-2 text-sm">multiple</span>
            <a-select v-model:value="uploadListType" :options="listTypes" style="width: 200px" class="mt-2" />
            <a-input v-model:value="uploadAccept" placeholder="accept (ex: image/*)" />
          </div>
          <div class="space-y-2">
            <div class="text-sm">Preview</div>
            <FieldUpload v-model:fileList="uploadFiles" :dragger="uploadDragger" :multiple="uploadMultiple" :listType="uploadListType" :accept="uploadAccept" />
          </div>
        </div>
      </a-tab-pane>
    </a-tabs>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
import FieldSelect from '@components/forms/FieldSelect.vue'
import FieldToggle from '@components/forms/FieldToggle.vue'
import FieldUpload from '@components/forms/FieldUpload.vue'

const tab = ref('input')

const inputTypes = [
  { label: 'text', value: 'text' },
  { label: 'password', value: 'password' },
  { label: 'textarea', value: 'textarea' },
  { label: 'number', value: 'number' },
  { label: 'date', value: 'date' },
  { label: 'datetime', value: 'datetime' },
  { label: 'time', value: 'time' },
]
const inputType = ref('text')
const inputPlaceholder = ref('Digite')
const inputMin = ref(0)
const inputMax = ref(100)
const inputStep = ref(1)
const inputValue = ref('')

const selectModes = [ { label: 'default', value: undefined }, { label: 'multiple', value: 'multiple' }, { label: 'tags', value: 'tags' } ]
const selectMode = ref(undefined)
const selectAllowClear = ref(true)
const selectShowSearch = ref(true)
const selectOpts = [ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' }, { label: 'Gamma', value: 'c' } ]
const selectValue = ref(null)

const toggleTypes = [ { label: 'checkbox', value: 'checkbox' }, { label: 'switch', value: 'switch' } ]
const toggleType = ref('checkbox')
const toggleOn = ref('On')
const toggleOff = ref('Off')
const toggleValue = ref(false)

const listTypes = [ { label: 'text', value: 'text' }, { label: 'picture', value: 'picture' }, { label: 'picture-card', value: 'picture-card' } ]
const uploadDragger = ref(false)
const uploadMultiple = ref(false)
const uploadListType = ref('text')
const uploadAccept = ref('')
const uploadFiles = ref([])
</script>
