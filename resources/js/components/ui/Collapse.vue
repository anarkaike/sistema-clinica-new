<template>
  <a-collapse class="ctn-collapse" v-model:activeKey="activeKey" ghost :accordion="accordion">
    <a-collapse-panel v-for="(panel, key) in panels" :key="key" :forceRender="true" class="!border-b !border-gray-200 last:!border-b-0 pb-1 pt-1">
      <template #header>
        <component :is="panel.header" v-model="modelValue" />
      </template>
      <component :is="panel.content" v-model="modelValue" />
    </a-collapse-panel>
  </a-collapse>
</template>

<script lang="ts" setup>
import { computed, PropType } from 'vue'

const props = defineProps({
  panels: {
    type: Object as PropType<Record<string, { header: any; content: any }>>,
    required: true,
  },
  modelValue: {
    type: Object,
    required: true,
  },
  activeKey: {
    type: [String, Array] as PropType<string | string[]>,
    default: '1',
  },
  accordion: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['update:modelValue', 'update:activeKey'])

const activeKey = computed({
  get: () => props.activeKey,
  set: (value) => emit('update:activeKey', value),
})

const modelValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})
</script>


<style lang="scss">
.ctn-collapse {
  .ant-tabs-nav .ant-tabs-tab {
    padding: 0px 5px 5px 0px !important;
  }
  .ant-collapse-header {
    padding: 0 !important;
      padding-left: 10px !important;
      padding-top: 5px !important;
      padding-bottom:5px !important;
      border: 0 !important;
  }
  > .ant-collapse-content {
    
  }
  .ant-collapse-item-active {
    > .ant-collapse-header {
      background-color: rgba(0, 0, 0, 0.05);
      border: 0 !important;
      -webkit-border-top-left-radius: 5px !important;
      -webkit-border-top-right-radius: 5px !important;
      -moz-border-radius-topleft: 5px !important;
      -moz-border-radius-topright: 5px !important;
      border-top-left-radius: 5px !important;
      border-top-right-radius: 5px !important;

      -webkit-border-bottom-left-radius: 0 !important;
      -webkit-border-bottom-right-radius: 0 !important;
      -moz-border-radius-bottomleft: 0 !important;
      -moz-border-radius-bottomright: 0 !important;
      border-bottom-left-radius: 0 !important;
      border-bottom-right-radius: 0 !important;
    }
    > .ant-collapse-content {
      background-color: rgba(0, 0, 0, 0.03);
      -webkit-border-bottom-left-radius: 5px !important;
      -webkit-border-bottom-right-radius: 5px !important;
      -moz-border-radius-bottomleft: 5px !important;
      -moz-border-radius-bottomright: 5px !important;
      border-bottom-left-radius: 5px !important;
      border-bottom-right-radius: 5px !important;
    }
  }
}
</style>
