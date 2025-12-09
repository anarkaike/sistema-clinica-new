<template>
  <div :class="directionClass">
    <component :is="isRadio ? 'a-radio-group' : 'a-checkbox-group'" v-model:value="model" v-bind="compProps">
      <template v-if="isRadio">
        <component :is="buttonStyle ? 'a-radio-button' : 'a-radio'" v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">
          {{ opt.label }}
        </component>
      </template>
      <template v-else>
        <a-checkbox v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">{{ opt.label }}</a-checkbox>
      </template>
    </component>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'radio' }, // 'radio' | 'checkbox'
  value: { type: [String, Array], default: null },
  options: { type: Array, default: () => [] },
  direction: { type: String, default: 'horizontal' }, // 'horizontal' | 'vertical'
  buttonStyle: { type: Boolean, default: false },
})
const emit = defineEmits(['update:value','change'])
const isRadio = computed(() => props.type === 'radio')
const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const compProps = computed(() => ({ ...attrs }))
const directionClass = computed(() => props.direction === 'vertical' ? 'flex flex-col gap-2' : 'flex flex-row flex-wrap gap-2')
</script>
