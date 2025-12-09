<template>
  <Card title="Validação" subtitle="Form, regras e estados" headerIcon="FileCheck">
    <FormWrapper :model="model" :rules="rules" layout="vertical">
      <a-form-item label="Nome" name="name">
        <FieldInput v-model:value="model.name" type="text" placeholder="Seu nome" />
      </a-form-item>
      <a-form-item label="Email" name="email">
        <FieldInput v-model:value="model.email" type="text" placeholder="email@exemplo.com" />
      </a-form-item>
      <a-form-item label="Idade" name="age">
        <FieldInput v-model:value="model.age" type="number" :min="0" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="submit">Enviar</a-button>
      </a-form-item>
    </FormWrapper>
  </Card>
</template>

<script setup>
import { reactive } from 'vue'
import Card from '@components/ui/Card.vue'
import FormWrapper from '@components/forms/FormWrapper.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const model = reactive({ name: '', email: '', age: null })
const rules = {
  name: [{ required: true, message: 'Informe o nome' }],
  email: [{ type: 'email', required: true, message: 'Email inválido' }],
  age: [{ type: 'number', required: true, message: 'Idade inválida' }],
}
function submit(){
  // AntD valida via form context; para demo, deixamos o envio acoplado ao botão
}
</script>
