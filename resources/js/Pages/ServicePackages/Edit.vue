<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="'Editar Pacote'" :subtitle="'Atualizar pacote de serviços'" />
      <Card>
        <form @submit.prevent="onSubmit" class="space-y-4" v-if="loaded">
          <Alert v-if="success" variant="success">{{ success }}</Alert>
          <Alert v-if="error" variant="error">{{ error }}</Alert>
          <div>
            <label class="block text-sm text-neutral-600">Nome</label>
            <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">Descrição</label>
            <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-sm text-neutral-600">Preço Total</label>
              <input v-model.number="form.total_price" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
            </div>
            <div>
              <label class="block text-sm text-neutral-600">Desconto</label>
              <input v-model.number="form.discount_amount" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
            </div>
          </div>
          <div>
            <label class="block text-sm text-neutral-600">Ativo</label>
            <input type="checkbox" v-model="form.is_active" />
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
import { UpdateServicePackageInput } from '../../modules/service_packages/domain/validation'
import { useUpdateServicePackage, useServicePackageById } from '../../modules/service_packages/data/queries'

const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ name: '', description: '', total_price: 0, discount_amount: 0, is_active: true })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(true)
const mutation = useUpdateServicePackage()
const fetchQ = useServicePackageById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.name = r.name || ''
      form.description = r.description || ''
      form.total_price = r.total_price ?? 0
      form.discount_amount = r.discount_amount ?? 0
      form.is_active = !!r.is_active
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateServicePackageInput.parse(form) } catch { error.value = 'Dados inválidos'; return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = 'Pacote atualizado com sucesso'
    router.visit('/service-packages')
  } catch { error.value = 'Falha ao salvar' } finally { saving.value = false }
}

function goBack(){ router.visit('/service-packages') }
</script>
