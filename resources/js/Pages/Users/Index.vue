<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Usuários" subtitle="Gerencie o cadastro e histórico dos seus usuários">
        <template #actions>
          <CreateUpdateButton label="Novo Usuário" icon="Plus" @click="onCreateUser" />
          <GlobalButton :disabled="syncing" @click="onSyncNow" label="Sincronizar" icon="RefreshCcw" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input v-model="search" class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" placeholder="Buscar usuários por nome, email ou telefone..." />
          </div>
          <FiltersButton :categories="userFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" />
        </div>

        <ListUsers :businessId="businessId" :search="search" :page="page" :per_page="pageSize" :filters="filters" />

        <div class="flex items-center justify-between text-sm text-neutral-600">
          <div class="flex items-center gap-2">
            <span>Página {{ page }} de {{ pages }}</span>
            <span>·</span>
            <span>Itens por página:</span>
            <a-select v-model:value="pageSize" size="small" style="width: 80px">
              <a-select-option :value="5">5</a-select-option>
              <a-select-option :value="10">10</a-select-option>
              <a-select-option :value="25">25</a-select-option>
            </a-select>
          </div>
          <div class="flex items-center gap-3">
            <Pagination v-model:page="page" :pages="pages" :pageSize="pageSize" :persistInUrl="true" />
            <span class="text-xs text-neutral-500">Última sync: {{ lastSyncLabel }}</span>
          </div>
        </div>
      </Card>

    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListUsers from '../../modules/users/ui/ListUsers.vue'
import Badge from '@components/ui/Badge.vue'
import Pagination from '@components/ui/Pagination.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import DeleteConfirmButton from '@components/ui/buttons/DeleteConfirmButton.vue'
import EditButton from '@components/ui/buttons/EditButton.vue'
import Card from '@components/ui/Card.vue'

import { ref, computed, watchEffect } from 'vue'
import dayjs from 'dayjs'
import { Search, Filter } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { selectList } from '../../modules/users/catalog/selectors'
import { resyncStale } from '../../modules/users/data/queries'

const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const onCreateUser = () => {}
const filters = ref({})
const userFilterCategories = [
  { key:'status', label:'Status', icon:'BadgeCheck', type:'options', selection:'single', options:[
    { value:'ativo', label:'Ativo' },
    { value:'inativo', label:'Inativo' }
  ] },
  { key:'perfil', label:'Perfil', icon:'Users', type:'options', selection:'multiple', searchable:true, searchPlaceholder:'Buscar perfis...', options:[
    { value:'admin', label:'Administrador' },
    { value:'operador', label:'Operador' },
    { value:'recepcao', label:'Recepção' }
  ] },
  { key:'criado_em', label:'Criado em', icon:'Calendar', type:'period', title:'Período de criação' },
  { key:'hora_acesso', label:'Hora de acesso', icon:'Clock', type:'time_range', title:'Intervalo de hora de acesso' }
]
const expanded = ref({})
const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => auth?.user?.business_id || 0)
const meta = computed(() => selectList(businessId.value, { search: search.value, page: page.value, per_page: pageSize.value }).meta)
const pages = computed(() => {
  const total = meta.value?.total || 0
  const per = meta.value?.per_page || pageSize.value
  return Math.max(1, Math.ceil(total / per))
})

const lastSyncLabel = computed(() => {
  const t = meta.value?.lastSyncAt
  if (!t) return '—'
  try { return dayjs(t).format('DD/MM/YYYY HH:mm') } catch { return '—' }
})

watchEffect(() => {
  const b = businessId.value
  if (!b) return
  resyncStale(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
})

async function onSyncNow(){
  const b = businessId.value
  if (!b || syncing.value) return
  syncing.value = true
  try {
    await resyncStale(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  } finally {
    syncing.value = false
  }
}
</script>
