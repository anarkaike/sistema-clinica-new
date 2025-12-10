<template>
  <EntityFormPage
    :title="'Novo Perfil'"
    :subtitle="'Criar um novo perfil de acesso'"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">Nome do perfil</label>
        <input v-model="form.role_name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" placeholder="Admin" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">Slug</label>
        <input v-model="form.slug" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" placeholder="admin" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">Descrição</label>
        <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3" placeholder="Permissões administrativas"></textarea>
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreateRoleInput } from '../../modules/roles/domain/validation'
import { useCreateRole } from '../../modules/roles/data/queries'

const form = reactive({ role_name: '', slug: '', description: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateRole()

async function onSubmit(){
  error.value = ''
  try {
    CreateRoleInput.parse(form)
  } catch (e: any) {
    error.value = 'Dados inválidos'
    return
  }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = 'Perfil criado com sucesso'
    router.visit('/roles')
  } catch (e: any) {
    error.value = 'Falha ao salvar'
  } finally {
    saving.value = false
  }
}

function goBack(){ router.visit('/roles') }
 </script>
