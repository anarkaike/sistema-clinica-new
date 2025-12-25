<template>
  <a-input
    :value="formattedValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[wrapperClass, inputClass]"
    :style="inputStyle"
    @input="handleInput"
    maxlength="18"
  />
</template>

<script setup>
import { computed, watch, ref } from 'vue'

const props = defineProps({
  value: { type: String, default: '' },
  placeholder: { type: String, default: '' },
disabled: { type: Boolean, default: false },
  theme: { type: String, default: 'light' },
  inputClass: { type: String, default: '' },
  minWidth: { type: [String, Number], default: undefined },
  mask: { type: String, default: 'br' }
})

const emit = defineEmits(['update:value', 'change'])

const formattedValue = ref('')
const isUserTyping = ref(false)

const masks = {
  br: {
    apply: (v) => {
      v = (v || '').toString().replace(/\D/g, '').slice(0, 11);
      if (v.length > 10) return v.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      if (v.length > 6) return v.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
      if (v.length > 2) return v.replace(/(\d{2})(\d+)/, '($1) $2');
      return v.length ? `(${v}` : '';
    },
    unapply: (v) => (v || '').toString().replace(/\D/g, '')
  },
  br_full: {
    apply: (v) => {
      v = (v || '').toString().replace(/\D/g, '').slice(0, 13);
      if (v.length > 12) return v.replace(/(\d{2})(\d{2})(\d{5})(\d{4})/, '+$1 ($2) $3-$4');
      if (v.length > 8) return v.replace(/(\d{2})(\d{2})(\d{4})(\d{4})/, '+$1 ($2) $3-$4');
      if (v.length > 4) return v.replace(/(\d{2})(\d{2})(\d+)/, '+$1 ($2) $3');
      if (v.length > 2) return v.replace(/(\d{2})(\d+)/, '+$1 ($2');
      return v.length ? `+${v}` : '';
    },
    unapply: (v) => (v || '').toString().replace(/\D/g, '')
  }
};

const activeMask = computed(() => masks[props.mask] || masks.br);

watch(() => props.value, (newValue) => {
  if (isUserTyping.value) return;

  const unformattedNewValue = activeMask.value.unapply(newValue || '');
  const unformattedOldValue = activeMask.value.unapply(formattedValue.value);

  if (unformattedNewValue !== unformattedOldValue) {
    formattedValue.value = activeMask.value.apply(unformattedNewValue);
  }
}, { immediate: true });

const handleInput = (e) => {
  isUserTyping.value = true;
  const target = e.target;
  const unformatted = activeMask.value.unapply(target.value);
  formattedValue.value = activeMask.value.apply(unformatted);

  emit('update:value', unformatted);
  emit('change', unformatted);

  setTimeout(() => { isUserTyping.value = false }, 0);
}

const wrapperClass = computed(() => {
  const base = '!rounded-xl'
  const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
  return [base, light].filter(Boolean).join(' ')
})

const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? `${props.minWidth}px` : props.minWidth
  return { minWidth: mw }
})
</script>
