<template>
  <Card title="Dependências de Form" subtitle="Campos condicionais e regras dinâmicas" headerIcon="Link">
    <a-form :model="model" layout="vertical">
      <a-form-item label="Possui pet?" name="hasPet">
        <FieldToggle v-model:value="model.hasPet" type="switch" checked-children="Sim" un-checked-children="Não" />
      </a-form-item>

      <a-form-item v-if="model.hasPet" label="Nome do pet" name="petName" :rules="[{ required: true, message: 'Informe o nome do pet' }]">
        <FieldInput v-model:value="model.petName" type="text" placeholder="Ex: Rex" />
      </a-form-item>

      <a-form-item label="Idade do pet" name="petAge" :rules="petAgeRules">
        <FieldInput v-model:value="model.petAge" type="number" :min="0" :max="40" :disabled="!model.hasPet" />
      </a-form-item>
    </a-form>
  </Card>
</template>

<script setup>
import { reactive, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import FieldToggle from '@components/forms/FieldToggle.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const model = reactive({ hasPet: false, petName: '', petAge: null })
const petAgeRules = computed(() => model.hasPet ? [{ required: true, type: 'number', message: 'Informe a idade' }] : [])
</script>
