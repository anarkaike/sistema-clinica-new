<template>
  <Card title="Validação Avançada" subtitle="Validate e feedback" headerIcon="ShieldCheck">
    <a-form ref="formRef" :model="model" :rules="rules" layout="vertical">
      <a-form-item label="Usuário" name="user">
        <FieldInput v-model:value="model.user" type="text" placeholder="Usuário" />
      </a-form-item>
      <a-form-item label="Email" name="mail">
        <FieldInput v-model:value="model.mail" type="text" placeholder="email@exemplo.com" />
      </a-form-item>
      <a-form-item label="Senha" name="pass">
        <FieldInput v-model:value="model.pass" type="password" placeholder="Senha" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" @click="submit">Validar</a-button>
      </a-form-item>
    </a-form>
  </Card>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import Card from '@components/ui/Card.vue'
import FieldInput from '@components/forms/FieldInput.vue'
const formRef = ref()
const model = reactive({ user: '', mail: '', pass: '' })
const rules = {
  user: [{ required: true, message: 'Informe o usuário' }],
  mail: [{ type: 'email', required: true, message: 'Email inválido' }],
  pass: [{ required: true, min: 6, message: 'Mínimo 6 caracteres' }],
}
function submit(){
  formRef.value?.validate().then(() => message.success('Form válido')).catch(() => message.error('Corrija os erros'))
}
</script>
