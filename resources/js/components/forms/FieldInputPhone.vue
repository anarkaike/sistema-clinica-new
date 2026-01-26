<template>
  <a-input
    :id="id"
    :value="formattedValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[wrapperClass, inputClass]"
    :style="inputStyle"
    @input="handleInput"
    :maxlength="20"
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
  mask: { type: String, default: 'br' },
  id: { type: String, default: '' }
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
      if (!v) return '';

      if (v.length === 0) return '';

      // 1-2 digits: +55
      if (v.length <= 2) return `+${v}`;

      // 3-4 digits: +55 (11
      if (v.length <= 4) return `+${v.slice(0, 2)} (${v.slice(2)}`;

      // 5-12 digits: +55 (11) 9768-7167 (Landline or partial mobile)
      if (v.length < 13) {
        if (v.length <= 8) {
          return `+${v.slice(0, 2)} (${v.slice(2, 4)}) ${v.slice(4)}`;
        }
        return `+${v.slice(0, 2)} (${v.slice(2, 4)}) ${v.slice(4, 9)}-${v.slice(9)}`;
      }

      // 13 digits (Full mobile): +55 (11) 97687-7167
      if (v.length === 13) {
        return `+${v.slice(0, 2)} (${v.slice(2, 4)}) ${v.slice(4, 9)}-${v.slice(9)}`;
      }
      
      // Default fallback
      return `+${v}`;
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

const handleKeypress = (e) => {
  const charCode = (e.which) ? e.which : e.keyCode
  if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    e.preventDefault()
  }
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
