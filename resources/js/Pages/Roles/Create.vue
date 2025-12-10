<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="'Novo Perfil'" :subtitle="'Criar um novo perfil de acesso'" />
      <Card>
        <form @submit.prevent="onSubmit" class="space-y-4">
          <div v-if="success" class="p-3 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">{{ success }}</div>
          <div v-if="error" class="p-3 rounded bg-rose-50 border border-rose-200 text-rose-700 text-sm">{{ error }}</div>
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
          <div class="flex items-center gap-2">
            <GlobalButton :disabled="saving" type="submit" :label="'Salvar'" icon="Save" />
            <GlobalButton variant="secondary" :disabled="saving" @click="goBack" :label="'Cancelar'" icon="X" />
          </div>
        </form>
      </Card>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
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
