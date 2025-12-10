<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="'Editar Perfil'" :subtitle="'Atualizar perfil de acesso'" />
      <Card>
        <form @submit.prevent="onSubmit" class="space-y-4" v-if="loaded">
          <Alert v-if="success" variant="success">{{ success }}</Alert>
          <Alert v-if="error" variant="error">{{ error }}</Alert>
          <div>
            <label class="block text-sm text-neutral-600">Nome do perfil</label>
            <input v-model="form.role_name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">Slug</label>
            <input v-model="form.slug" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">Descrição</label>
            <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
          </div>
          <div class="flex items-center gap-2">
            <GlobalButton :disabled="saving" type="submit" :label="'Salvar'" icon="Save" />
            <GlobalButton variant="secondary" :disabled="saving" @click="goBack" :label="'Cancelar'" icon="X" />
          </div>
        </form>
        <div v-else class="p-4 text-sm text-neutral-600">Carregando...</div>
      </Card>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import Card from '@components/ui/Card.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Alert from '@components/ui/Alert.vue'
import { reactive, ref, onMounted } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { UpdateRoleInput } from '../../modules/roles/domain/validation'
import { useUpdateRole, useRoleById } from '../../modules/roles/data/queries'

const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ role_name: '', slug: '', description: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(false)
const mutation = useUpdateRole()
const fetchQ = useRoleById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.role_name = r.role_name || ''
      form.slug = r.slug || ''
      form.description = r.description || ''
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateRoleInput.parse(form) } catch { error.value = 'Dados inválidos'; return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = 'Perfil atualizado com sucesso'
    router.visit('/roles')
  } catch { error.value = 'Falha ao salvar' } finally { saving.value = false }
}

function goBack(){ router.visit('/roles') }
</script>
