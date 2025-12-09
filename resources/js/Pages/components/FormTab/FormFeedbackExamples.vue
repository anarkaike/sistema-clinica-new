<template>
  <Card title="Feedback do Form" subtitle="help e validateStatus" headerIcon="Info">
    <a-form :model="model" layout="vertical">
      <a-form-item label="Usuário" :validateStatus="userStatus" :help="userHelp">
        <a-input v-model:value="model.user" placeholder="Usuário" />
      </a-form-item>
      <a-form-item label="Email" :validateStatus="emailStatus" :help="emailHelp">
        <a-input v-model:value="model.email" placeholder="email@exemplo.com" />
      </a-form-item>
    </a-form>
  </Card>
</template>

<script setup>
import { reactive, computed } from 'vue'
import Card from '@components/ui/Card.vue'
const model = reactive({ user: '', email: '' })
const userStatus = computed(() => model.user.length < 3 ? 'error' : 'success')
const userHelp = computed(() => model.user.length < 3 ? 'Mínimo 3 caracteres' : 'Ok')
const emailStatus = computed(() => (/^[^@]+@[^@]+\.[^@]+$/.test(model.email) ? 'success' : 'warning'))
const emailHelp = computed(() => (/^[^@]+@[^@]+\.[^@]+$/.test(model.email) ? 'Ok' : 'Formato de email sugerido: nome@domínio'))
</script>
